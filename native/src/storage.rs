//! An opt-in file transport. One writer, independent readers. No watcher or polling loop.
use crate::Appearance;
use std::{
    fs,
    io::{self, Read, Write},
    path::Path,
};
const MAX: u64 = 8192;

pub fn read(path: &Path) -> io::Result<Appearance> {
    let mut data = String::new();
    fs::File::open(path)?
        .take(MAX + 1)
        .read_to_string(&mut data)?;
    if data.len() > MAX as usize {
        return Err(io::Error::new(
            io::ErrorKind::InvalidData,
            "Theme exceeds 8 KiB",
        ));
    }
    Appearance::parse(&data).map_err(|e| io::Error::new(io::ErrorKind::InvalidData, e))
}
/// Uses a sibling temporary file and atomic replacement. Parent is selected by the host.
pub fn write(path: &Path, appearance: Appearance) -> io::Result<()> {
    appearance
        .validate()
        .map_err(|e| io::Error::new(io::ErrorKind::InvalidInput, e))?;
    let stamp = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_err(io::Error::other)?
        .as_nanos();
    let tmp = path.with_file_name(format!(".appearance-{}-{}.tmp", std::process::id(), stamp));
    let mut f = fs::OpenOptions::new()
        .create_new(true)
        .write(true)
        .open(&tmp)?;
    let res = (|| -> io::Result<()> {
        serde_json::to_writer_pretty(&mut f, &appearance)?;
        f.write_all(b"\n")?;
        f.sync_all()?;
        drop(f);
        fs::rename(&tmp, path)
    })();
    match res {
        Ok(()) => Ok(()),
        Err(e) => match fs::remove_file(&tmp) {
            Ok(()) => Err(e),
            Err(clean) => Err(io::Error::other(format!(
                "{e}. Cannot remove temporary file: {clean}"
            ))),
        },
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn round_trip_and_failed_update() {
        let p = std::env::temp_dir().join(format!(
            "wskit-appearance-test-{}-{}",
            std::process::id(),
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        fs::create_dir(&p).unwrap();
        let target = p.join("appearance.json");
        write(&target, Appearance::default()).unwrap();
        let mut v = read(&target).unwrap();
        v.blur = 20;
        write(&target, v).unwrap();
        assert_eq!(read(&target).unwrap(), v);
        assert!(write(&target, Appearance { version: 2, ..v }).is_err());
        assert_eq!(read(&target).unwrap(), v);
        fs::write(&target, vec![b' '; 8200]).unwrap();
        assert_eq!(
            read(&target).unwrap_err().kind(),
            io::ErrorKind::InvalidData
        );
        fs::remove_file(target).unwrap();
        fs::remove_dir(p).unwrap();
    }
}
