import { useState, useRef } from "react";
import {
  ArrowDownToLine,
  Import,
  Plus,
  RotateCcw,
  Check,
  Folder,
  Search,
  Layers,
  Settings,
  AudioLines,
  LayoutGrid,
  Trash2,
} from "lucide-react";
import arctic from "../examples/presets/arctic-glass.wskit-preset.json" with { type: "json" };
import {
  Button,
  IconButton,
  Dialog,
  TextField,
  Toolbar,
  Toggle,
  SettingsRow,
  attributes,
  system,
  sameSettings,
  studioVersion,
  createPreset,
  previewPreset,
  commitPreset,
  undoPreset,
  openLibrary,
  parsePreset,
  parseTheme,
  defaults,
  supportsPreset,
  manifestLimit,
  addPreset,
  type PresetLibrary,
  type PresetState,
  type PresetSection,
  type PresetManifest,
} from "../src/index.js";
export const store = "wskit.design.library.v1";
const { theme, layout, profile } = parsePreset(arctic);
const base = { theme, layout, profile };
const stock = [
  parsePreset(arctic),
  createPreset("focus", "Графит", {
    theme: {
      ...defaults,
      preset: "graphite",
      density: "compact",
      accent: "blue",
    },
    layout: {
      panel: "left",
      launcher: "left",
      dock: "bottom",
      wallpaper: "dusk",
      widgets: ["clock", "system"],
    },
    profile: { name: "Фокус", behavior: "quiet" },
  }),
  createPreset("porcelain", "Светлый день", {
    theme: { ...defaults, preset: "porcelain", accent: "rose", radius: 8 },
    layout: {
      panel: "bottom",
      launcher: "center",
      dock: "none",
      wallpaper: "linen",
      widgets: ["media", "clock"],
    },
    profile: { name: "Студия", behavior: "studio" },
  }),
  createPreset("night", "Полночь", {
    theme: { ...defaults, preset: "oled", accent: "violet" },
    layout: {
      panel: "hidden",
      launcher: "top",
      dock: "right",
      wallpaper: "midnight",
      widgets: [],
    },
    profile: { name: "Игры", behavior: "game" },
  }),
];
export function initialLibrary(): { lib: PresetLibrary; error: string } {
  const lib: PresetLibrary = {
    version: 1,
    current: {
      ...base,
      theme: { ...defaults },
      layout: { ...layout, panel: "bottom" },
    },
    items: stock,
  };
  try {
    const raw = localStorage.getItem(store);
    if (raw) return { lib: openLibrary(raw), error: "" };
    const old = localStorage.getItem("wskit.design.v1");
    if (old) lib.current.theme = parseTheme(old);
    return { lib, error: "" };
  } catch {
    return {
      lib,
      error:
        "Локальные данные недоступны. Изменения действуют в этой вкладке. Сохраните копию в файл.",
    };
  }
}
const accents = {
  auto: "авто",
  aqua: "мята",
  blue: "сапфир",
  violet: "ирис",
  amber: "янтарь",
  rose: "роза",
};
const position = {
  top: "сверху",
  left: "слева",
  bottom: "снизу",
  right: "справа",
  hidden: "скрыта",
  center: "по центру",
  none: "нет",
};
const behaviors = {
  work: "Работа",
  game: "Игры",
  studio: "Студия",
  quiet: "Тишина",
  custom: "Свой режим",
};
const widgetNames = {
  clock: "Часы",
  media: "Плеер",
  system: "Система",
  weather: "Погода",
  workspaces: "Столы",
};
function Sample({ state }: { state: PresetState }) {
  const { layout: l, theme: t, profile: p } = state;
  return (
    <div
      className={"scene mini-" + t.preset}
      {...attributes(t)}
      data-wall={l.wallpaper}
      aria-hidden="true"
    >
      <svg
        className="hills"
        viewBox="0 0 640 240"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="455" cy="74" r="44" fill="currentColor" opacity=".72" />
        <path
          fill="currentColor"
          opacity=".32"
          d="M0 164 129 82 164 99 253 36 380 155 528 68 640 125V245H0Z"
        />
        <path
          fill="currentColor"
          opacity=".38"
          d="M0 97 64 77 176 163 252 126 316 154 466 105 552 138 640 76V245H0Z"
        />
        <path
          fill="currentColor"
          opacity=".64"
          d="M0 129 172 214 252 186 332 194 497 148 582 110 640 119V245H0Z"
        />
      </svg>
      {l.panel !== "hidden" && (
        <div className="scene-bar" data-at={l.panel}>
          <LayoutGrid />
          <i />
          {l.widgets?.map((id) => (
            <span key={id}>{id === "clock" ? "10∶24" : widgetNames[id]}</span>
          ))}
        </div>
      )}
      {l.launcher !== "hidden" && (
        <div className="scene-launch" data-at={l.launcher}>
          <strong>
            <Search />
            {p.name}
          </strong>
          <div>
            <Folder />
            <Settings />
            <AudioLines />
            <Layers />
          </div>
        </div>
      )}
      {l.dock && l.dock !== "none" && (
        <div className="scene-dock" data-at={l.dock}>
          <Folder />
          <Settings />
          <AudioLines />
        </div>
      )}
    </div>
  );
}
function download(m: PresetManifest) {
  const anchor = document.createElement("a");
  anchor.href = URL.createObjectURL(
    new Blob([JSON.stringify(m, null, 2)], { type: "application/json" }),
  );
  anchor.download = m.id + ".wskit-preset.json";
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
}
export function Library({
  lib,
  save,
}: {
  lib: PresetLibrary;
  save: (l: PresetLibrary) => void;
}) {
  const [id, pick] = useState(lib.items[0]?.id),
    [selected, select] = useState<PresetSection[]>(["theme"]),
    [message, say] = useState(""),
    [dialog, show] = useState(""),
    [name, setName] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const item = lib.items.find((m) => m.id === id) ?? lib.items[0];
  const compatible = !!item && supportsPreset(item, studioVersion);
  const next =
    compatible && selected.length
      ? previewPreset(lib, item.id, selected)
      : lib.current;
  const changed = !sameSettings(next, lib.current);
  function choose(id: string) {
    pick(id);
    select(["theme"]);
    say("");
  }
  function insert(input: unknown) {
    const next = addPreset(lib, input);
    save(next);
    choose(next.items.at(-1)!.id);
    show("");
    say("Пресет добавлен в библиотеку.");
  }
  async function load(f: File) {
    try {
      if (f.size > manifestLimit) throw Error("Максимальный размер — 16 КиБ.");
      insert(await f.text());
    } catch (e) {
      say(
        e instanceof SyntaxError
          ? "Файл не читается. Выберите пресет в формате JSON."
          : (e as Error).message,
      );
    }
  }
  const captions: Record<PresetSection, string> = {
    theme: "Оформление",
    layout: "Раскладка",
    profile: "Профиль",
  };
  const summary = (state: PresetState) => ({
    theme:
      system.presets[state.theme.preset].name +
      " · " +
      accents[state.theme.accent] +
      " · " +
      (state.theme.density === "compact" ? "компактная" : "обычная") +
      " плотность",
    layout:
      "Панель " +
      position[state.layout.panel] +
      " · меню " +
      (state.layout.launcher === "hidden"
        ? "скрыто"
        : position[state.layout.launcher]) +
      (state.layout.dock && state.layout.dock !== "none"
        ? " · док " + position[state.layout.dock]
        : ""),
    profile:
      state.profile.name === behaviors[state.profile.behavior]
        ? state.profile.name
        : state.profile.name + " · " + behaviors[state.profile.behavior],
  });
  return (
    <>
      <div className="library">
        <div className="lib-side">
          <div
            className="lib-list"
            role="radiogroup"
            aria-label="Локальные пресеты"
          >
            {lib.items.map((m) => (
              <label key={m.id} className="lib-item">
                <input
                  type="radio"
                  name="library"
                  value={m.id}
                  checked={m === item}
                  onChange={() => choose(m.id)}
                />
                <span className={"mini mini-" + m.theme.preset}>
                  <i />
                </span>
                <span>{m.name}</span>
                {m === item && <Check aria-hidden="true" />}
              </label>
            ))}
          </div>
          <div className="lib-manage">
            <Button
              onClick={() => {
                setName("");
                show("save");
              }}
            >
              <Plus />
              Сохранить текущий
            </Button>
            <Button onClick={() => file.current?.click()}>
              <Import />
              Добавить из файла
            </Button>
            <input
              type="file"
              hidden
              ref={file}
              accept=".json,application/json"
              onChange={(e) => {
                const f = e.currentTarget.files?.[0];
                if (f) void load(f);
                e.currentTarget.value = "";
              }}
            />
          </div>
        </div>
        <div className="lib-detail">
          {item ? (
            <>
              <div className="lib-title">
                <h2>{item.name}</h2>
                <Toolbar label="Файл пресета">
                  <IconButton
                    label="Скачать пресет"
                    title="Скачать пресет"
                    onClick={() => download(item)}
                  >
                    <ArrowDownToLine />
                  </IconButton>
                  <IconButton
                    label="Удалить из библиотеки"
                    title="Удалить из библиотеки"
                    onClick={() => show("delete")}
                  >
                    <Trash2 />
                  </IconButton>
                </Toolbar>
              </div>
              <Sample state={next} />
              {compatible ? (
                <div className="lib-options">
                  {(["theme", "layout", "profile"] as const).map((k) => (
                    <SettingsRow
                      key={k}
                      label={captions[k]}
                      hint={summary(item)[k]}
                      htmlFor={"lib-" + k}
                    >
                      <Toggle
                        id={"lib-" + k}
                        checked={selected.includes(k)}
                        onChange={() => {
                          say("");
                          select(
                            selected.includes(k)
                              ? selected.filter((s) => s !== k)
                              : [...selected, k],
                          );
                        }}
                      />
                    </SettingsRow>
                  ))}
                </div>
              ) : (
                <p role="alert">
                  Пресет несовместим со студией. Требуется поддержка wskit
                  версии {item.compatibility.minWskitVersion} или выше.
                </p>
              )}
            </>
          ) : (
            <p>
              Пока нет пресетов. Сохраните текущее оформление или добавьте файл.
            </p>
          )}
          <Toolbar label="Изменения студии">
            {item && (
              <Button
                variant="primary"
                disabled={!compatible || !changed}
                onClick={() => {
                  save(commitPreset(lib, item.id, selected));
                  say(
                    "Применено в студии. Вы можете отменить последнее применение.",
                  );
                }}
              >
                Применить выбранное
              </Button>
            )}
            {lib.undo && (
              <Button
                onClick={() => {
                  save(undoPreset(lib));
                  say("Прежние параметры восстановлены.");
                  select([]);
                }}
              >
                <RotateCcw />
                Отменить применение
              </Button>
            )}
          </Toolbar>
          <p className="lib-note" role="status">
            {message ||
              (compatible &&
                (!selected.length
                  ? "Выберите, что применить."
                  : !changed
                    ? "Выбранные параметры уже действуют."
                    : "Предпросмотр учитывает только отмеченные разделы."))}
          </p>
        </div>
      </div>
      <Dialog
        title="Сохранить текущие настройки"
        open={dialog === "save"}
        onClose={() => show("")}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            try {
              insert(
                createPreset(
                  "local-" + crypto.randomUUID(),
                  name.trim(),
                  lib.current,
                ),
              );
            } catch (e) {
              say((e as Error).message);
              show("");
            }
          }}
        >
          <label htmlFor="snapshot">Название пресета</label>
          <TextField
            id="snapshot"
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Toolbar label="Сохранение">
            <Button onClick={() => show("")}>Отмена</Button>
            <Button
              disabled={name.trim().length < 2}
              type="submit"
              variant="primary"
            >
              Сохранить
            </Button>
          </Toolbar>
        </form>
      </Dialog>
      <Dialog
        title="Удалить пресет из библиотеки?"
        open={dialog === "delete"}
        onClose={() => show("")}
      >
        <p>«{item?.name}» исчезнет из списка. Текущие параметры сохранятся.</p>
        <Toolbar label="Удаление">
          <Button onClick={() => show("")}>Отмена</Button>
          <Button
            variant="danger"
            onClick={() => {
              const items = lib.items.filter((m) => m !== item);
              save({ ...lib, items });
              choose(items[0]?.id ?? "");
              show("");
            }}
          >
            Удалить
          </Button>
        </Toolbar>
      </Dialog>
    </>
  );
}
