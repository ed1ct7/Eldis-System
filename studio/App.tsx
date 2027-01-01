import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  SwatchBook,
  Blocks,
  PanelsTopLeft,
  ScanEye,
  Monitor,
  Columns3,
  ShieldCheck,
  ArrowDownToLine,
  Import,
  Check,
  RotateCcw,
  ChevronRight,
  Box,
  BookOpen,
  Layers,
  FileText,
  Plus,
} from "lucide-react";
import {
  system,
  defaults,
  parseTheme,
  resolve,
  contrast,
  ThemeRoot,
  Button,
  IconButton,
  SettingsSection,
  SettingsRow,
  TextField,
  Select,
  Toggle,
  Sidebar,
  NavItem,
  ApplicationRow,
  ShortStatus,
  Toolbar,
  Segmented,
  Dialog,
  DataTable,
  DisclosureMenu,
  type Appearance,
  type Accent,
  type Preset,
} from "../src/index.js";
import { Library, initialLibrary, store } from "./Library.js";
import { studioVersion, type PresetLibrary } from "../src/index.js";
const options = [
  ["Оформление", SwatchBook],
  ["Компоненты", Blocks],
  ["Макеты", PanelsTopLeft],
  ["Доступность", ScanEye],
  ["wskit", Monitor],
  ["Linqtab", Columns3],
  ["TunDeck", ShieldCheck],
  ["Правила", BookOpen],
  ["Библиотека", Layers],
] as const;
const accentNames = {
  auto: "По теме",
  aqua: "Мята",
  violet: "Ирис",
  blue: "Сапфир",
  rose: "Роза",
  amber: "Янтарь",
};
const presetIds = Object.keys(system.presets) as Preset[];
const accentIds = Object.keys(accentNames) as Accent[];
const modes = [
  { id: "normal", label: "Обычная" },
  { id: "compact", label: "Компактная" },
] as const;
const names = ["Панель задач", "Рабочее пространство", "Подключение"];
const examples = [
  [
    ["Размещение", "Монитор", "Основной", "Второй", "Все мониторы"],
    ["Режим панели", "С резервом места", "Плавающая"],
    ["Поведение", "Показывать часы", "Скрывать в профиле «Игра»"],
  ],
  [
    ["Задачи", "Начальный экран", "Мои задачи", "Доска", "Входящие"],
    ["Открытие задачи", "В боковой панели", "В отдельном окне"],
    ["Уведомления", "Сообщать об упоминаниях", "Напоминать о сроках"],
  ],
  [
    ["При запуске", "Профиль", "Последний", "Рабочий", "Домашний"],
    ["Окно приложения", "В трее", "На рабочем столе"],
    ["Уведомления", "Показывать смену статуса", "Сообщать о потере связи"],
  ],
];
const dimensions = [
  { id: "0", label: "0" },
  { id: "4", label: "4" },
  { id: "6", label: "6" },
  { id: "8", label: "8" },
];
const row = (
  label: string,
  values: string[],
  value: string,
  change: (v: string) => void,
  id: string,
) => (
  <SettingsRow label={label} htmlFor={id} key={id}>
    <Select
      id={id}
      value={value}
      onChange={(e) => change(e.currentTarget.value)}
    >
      {values.map((v) => (
        <option key={v}>{v}</option>
      ))}
    </Select>
  </SettingsRow>
);
function Mark() {
  return (
    <svg viewBox="0 0 42 42" className="mark" aria-hidden="true">
      <path
        d="M5 10 14 33 21 16 28 33 37 10"
        stroke="currentColor"
        strokeWidth="5.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function Wallpaper() {
  return (
    <svg
      viewBox="0 0 1440 940"
      preserveAspectRatio="xMidYMid slice"
      className="art"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wash" x1="0" x2="1" y1=".1" y2=".8">
          <stop stopColor="#0d3652" />
          <stop offset=".44" stopColor="#1f7994" />
          <stop offset="1" stopColor="#192242" />
        </linearGradient>
        <linearGradient id="band" x1="0" y1=".9" x2=".92" y2=".04">
          <stop stopColor="#296f93" />
          <stop offset=".34" stopColor="#52dacb" />
          <stop offset=".64" stopColor="#7088ed" />
          <stop offset="1" stopColor="#bfacf9" />
        </linearGradient>
        <linearGradient id="edge" x1="0" y1="0" x2=".2" y2="1">
          <stop stopColor="#b0fff6" />
          <stop offset=".29" stopColor="#549eca" />
          <stop offset=".55" stopColor="#204f80" />
          <stop offset="1" stopColor="#392f62" />
        </linearGradient>
      </defs>
      <rect width="1440" height="940" fill="url(#wash)" />
      <path
        d="M-100 400Q180 -40 1150 -76L520 -90Q120 28 -90 264Z"
        fill="url(#band)"
        opacity=".72"
      />
      <path
        d="M-120 650C255 525 192 230 605 164S1100 360 1500-132L1510 1000H-90Z"
        fill="url(#band)"
      />
      <path
        d="M-80 169C120 112 218 290 333 250S658 32 892-124"
        fill="none"
        stroke="url(#band)"
        strokeWidth="88"
        opacity=".8"
      />
      <path
        d="M-40 708C400 257 220 450 860 280S1350-42 1500-170L1520 970H-120Z"
        fill="url(#edge)"
      />
      <path
        d="M-100 794Q344 330 895 445T1530 133L1570 1040H-160Z"
        fill="url(#wash)"
        opacity=".92"
      />
      <path
        d="M-50 952C355 770 225 498 733 581S1174 1034 1521 570L1570 994H-120Z"
        fill="url(#band)"
        opacity=".8"
      />
      <path
        d="M-180 1230Q102 586 734 731T1560 487L1580 1020H-190Z"
        fill="url(#edge)"
      />
      {Array.from({ length: 44 }, (_, i) => (
        <path
          key={i}
          d={
            "M-40 " +
            (674 + i * 7) +
            " C270 " +
            (579 + i * 3) +
            " 186 " +
            (195 + i * 9) +
            " 631 " +
            (167 + i * 6) +
            " S1125 " +
            (382 + i * 12) +
            " 1580 " +
            (-265 + i * 14)
          }
          stroke="#e9fdff"
          opacity=".16"
          strokeWidth=".9"
          fill="none"
        />
      ))}
    </svg>
  );
}
function Miniature({ id }: { id: Preset }) {
  return (
    <span className={"mini mini-" + id} aria-hidden="true">
      <span className="mini-window">
        <i />
        <span className="mini-page">
          <b />
          <b />
          <span />
          <span />
          <em />
        </span>
      </span>
    </span>
  );
}
type Edit = (patch: Partial<Appearance>) => void;
function AppearancePage({ t, set }: { t: Appearance; set: Edit }) {
  const resolved = resolve(t);
  const p = resolved.palette;
  const supportsGlass = resolved.surfaceStyle === "glass" || p.glass;
  return (
    <>
      <div
        className="preset-list"
        role="radiogroup"
        aria-label="Пресет оформления"
      >
        {presetIds.map((id) => (
          <label key={id} className="preset">
            <input
              type="radio"
              name="presets"
              checked={t.preset === id}
              value={id}
              onChange={() => set({ preset: id, accent: "auto" })}
            />
            <Miniature id={id} />
            <span className="preset-name">
              {system.presets[id].name}
              {t.preset === id && <Check size={15} />}
            </span>
          </label>
        ))}
      </div>
      <SettingsSection title="Внешний вид">
        <SettingsRow
          label="Акцентный цвет"
          hint={
            t.preset === "contrast"
              ? "Задан контрастной темой"
              : accentNames[t.accent]
          }
        >
          <div
            className="swatches"
            role="radiogroup"
            aria-label="Акцентный цвет"
          >
            {accentIds.map((a) => (
              <label
                key={a}
                className={"swatch swatch-" + a}
                style={
                  {
                    "--sample":
                      system.accents[a === "auto" ? p.defaultAccent : a][
                        p.light ? "light" : "dark"
                      ],
                  } as React.CSSProperties
                }
              >
                <input
                  type="radio"
                  name="accent"
                  disabled={t.preset === "contrast"}
                  checked={a === t.accent}
                  aria-label={accentNames[a]}
                  onChange={() => set({ accent: a })}
                />
                <span>
                  {a === t.accent && <Check size={14} strokeWidth={3} />}
                </span>
              </label>
            ))}
          </div>
        </SettingsRow>
        <SettingsRow
          label="Плотность"
          hint="Высота элементов и расстояние между строками"
        >
          <Segmented
            label="Плотность"
            value={t.density}
            items={modes}
            onChange={(density) => set({ density })}
          />
        </SettingsRow>
        <SettingsRow
          label="Скругление элементов"
          hint="Кнопки, поля и списки · в логических пикселях"
        >
          <Segmented
            label="Скругление"
            items={dimensions}
            value={String(t.radius)}
            onChange={(r) => set({ radius: Number(r) as Appearance["radius"] })}
          />
        </SettingsRow>
      </SettingsSection>
      <SettingsSection title="Материал и движение">
        <SettingsRow
          label="Матовое стекло"
          hint={
            supportsGlass
              ? "Только навигация и шапка окна"
              : "Доступно в пресете «Стекло» или при surfaceStyle = glass"
          }
          htmlFor="glass"
        >
          <Toggle
            id="glass"
            disabled={!supportsGlass}
            checked={supportsGlass && t.transparency}
            onChange={(e) => set({ transparency: e.target.checked })}
          />
        </SettingsRow>
        {supportsGlass && t.transparency && (
          <SettingsRow label="Размытие" htmlFor="blur">
            <div className="slider">
              <input
                id="blur"
                type="range"
                min="0"
                max="48"
                step="1"
                value={t.blur}
                onChange={(e) => set({ blur: e.currentTarget.valueAsNumber })}
              />
              <output htmlFor="blur">{t.blur} px</output>
            </div>
          </SettingsRow>
        )}
        <SettingsRow
          label="Плавные переходы"
          hint="Системная настройка уменьшения движения имеет приоритет"
          htmlFor="motion"
        >
          <Toggle
            id="motion"
            checked={t.motion && t.preset !== "contrast"}
            disabled={t.preset === "contrast"}
            onChange={(e) => set({ motion: e.currentTarget.checked })}
          />
        </SettingsRow>
      </SettingsSection>
    </>
  );
}
function Components({ setInfo }: { setInfo: (text: string) => void }) {
  const [q, setQ] = useState(""),
    [mode, setMode] = useState("Все"),
    [toggle, setToggle] = useState(true),
    [dialog, setDialog] = useState(false),
    [busy, setBusy] = useState(false),
    [text, setText] = useState("");
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => {
      setBusy(false);
      setInfo("Действие выполнено");
    }, 750);
    return () => clearTimeout(timer);
  }, [busy, setInfo]);
  const run = () => setBusy(true);
  const items = ["Главный экран", "Избранное", "Архив"];
  return (
    <>
      <SettingsSection title="Кнопки и состояния">
        <Toolbar label="Действия">
          <Button variant="primary" onClick={() => setDialog(true)}>
            Сохранить
          </Button>
          <Button onClick={run} busy={busy}>
            {busy ? "Проверка…" : "Проверить"}
          </Button>
          <Button variant="ghost" onClick={() => setInfo("Изменения отменены")}>
            Отмена
          </Button>
          <Button disabled>Недоступно</Button>
          <IconButton
            label="Добавить"
            onClick={() => setInfo("Элемент добавлен")}
          >
            <Plus />
          </IconButton>
        </Toolbar>
      </SettingsSection>
      <SettingsSection title="Поля и выбор">
        <SettingsRow
          label="Название"
          htmlFor="title-example"
          hint={text.length > 22 ? "Не более 22 символов" : "До 22 символов"}
        >
          <TextField
            id="title-example"
            placeholder="Например, Работа"
            aria-invalid={text.length > 22}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </SettingsRow>
        {row(
          "Начальная страница",
          items,
          items.includes(mode) ? mode : items[0],
          setMode,
          "mode-example",
        )}
        <SettingsRow label="Показывать подсказки" htmlFor="hint-example">
          <Toggle
            id="hint-example"
            checked={toggle}
            onChange={(e) => setToggle(e.target.checked)}
          />
        </SettingsRow>
      </SettingsSection>
      <SettingsSection title="Панель инструментов и таблица">
        <Toolbar label="Поиск и действия">
          <TextField
            type="search"
            value={q}
            placeholder="Поиск по названию"
            aria-label="Поиск по названию"
            onChange={(e) => setQ(e.target.value)}
          />
          <DisclosureMenu
            label="Действия"
            items={[
              { label: "Показать архив", action: () => setQ("Архив") },
              { label: "Очистить фильтр", action: () => setQ("") },
            ]}
          />
        </Toolbar>
        <DataTable
          label="Разделы"
          columns={["Раздел", "Вид", "Доступ"]}
          empty="Ничего не найдено"
          rows={items
            .filter((s) => s.toLowerCase().includes(q.trim().toLowerCase()))
            .map((x) => ({
              id: x,
              cells: [
                x,
                x === "Архив" ? "Таблица" : "Список",
                x === "Архив" ? "Чтение" : "Редактирование",
              ],
            }))}
        />
      </SettingsSection>
      <Dialog
        title="Сохранить пример?"
        open={dialog}
        onClose={() => setDialog(false)}
      >
        <p>Действие относится только к каталогу компонентов.</p>
        <Toolbar label="Подтверждение">
          <Button onClick={() => setDialog(false)}>Отмена</Button>
          <Button
            variant="primary"
            onClick={() => {
              setDialog(false);
              setInfo("Пример сохранён");
            }}
          >
            Сохранить
          </Button>
        </Toolbar>
      </Dialog>
    </>
  );
}
function AppPage({ index }: { index: number }) {
  const section = examples[index];
  const [v, set] = useState([section[0][2], section[1][1]]);
  const [on, setOn] = useState([true, index !== 1]);
  return (
    <>
      <SettingsSection title={section[0][0]}>
        {row(
          section[0][1],
          section[0].slice(2),
          v[0],
          (t) => set([t, v[1]]),
          "app-main-" + index,
        )}
        {row(
          section[1][0],
          section[1].slice(1),
          v[1],
          (t) => set([v[0], t]),
          "app-secondary-" + index,
        )}
      </SettingsSection>
      <SettingsSection title={section[2][0]}>
        {section[2].slice(1).map((label, i) => (
          <SettingsRow
            label={label}
            key={label}
            htmlFor={"toggle-" + index + "-" + i}
          >
            <Toggle
              id={"toggle-" + index + "-" + i}
              checked={on[i]}
              onChange={(e) =>
                setOn(on.map((x, j) => (j === i ? e.target.checked : x)))
              }
            />
          </SettingsRow>
        ))}
      </SettingsSection>
      <p className="footnote">
        <Box size={16} />
        Локальный пример. Изменения не затрагивают приложение.
      </p>
    </>
  );
}
const applications = [
  { name: "Проводник", icon: PanelsTopLeft, pinned: true },
  { name: "Блокнот", icon: FileText, pinned: true },
  { name: "Монитор ресурсов", icon: Monitor, pinned: true },
  {
    name: "Редактор локальной групповой политики",
    icon: BookOpen,
    pinned: false,
  },
];
function ApplicationPicker() {
  const [query, search] = useState("");
  const [selected, select] = useState(applications[0].name);
  const results = applications.filter(({ name }) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <SettingsSection title="Выбор приложения">
      <Toolbar label="Поиск и закреплённые приложения">
        <TextField
          type="search"
          aria-label="Поиск приложений"
          placeholder="Поиск приложений"
          value={query}
          onChange={(e) => search(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") search("");
            if (e.key === "Enter" && results.length === 1)
              select(results[0].name);
          }}
        />
        <DisclosureMenu
          label="Закреплённые"
          items={applications
            .filter((app) => app.pinned)
            .map(({ name }) => ({
              label: name,
              action: () => {
                search("");
                select(name);
              },
            }))}
        />
      </Toolbar>
      <div role="group" aria-label="Результаты поиска">
        {results.map(({ name, icon: Icon }) => (
          <ApplicationRow
            key={name}
            name={name}
            icon={<Icon />}
            selected={name === selected}
            onSelect={() => select(name)}
          />
        ))}
        {!results.length && (
          <p role="status">
            Ничего не найдено.{" "}
            <Button onClick={() => search("")}>Очистить поиск</Button>
          </p>
        )}
      </div>
      <ShortStatus
        state="success"
        message={`Выбрано приложение «${selected}»`}
      />
    </SettingsSection>
  );
}
function Layouts() {
  const [layout, set] = useState("list"),
    [selected, pick] = useState(0),
    [filter, search] = useState("");
  const files = [
    "Цвет и материалы",
    "Сетка и размеры",
    "Состояния кнопок",
    "Типографика",
  ];
  const items = files
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => s.toLowerCase().includes(filter.toLowerCase().trim()));
  const detail = (
    <div className="detail">
      <FileText size={22} />
      <h2>{files[selected]}</h2>
      <p>
        {
          [
            "Подберите акцент и проверьте контраст текста на рабочих поверхностях.",
            "Для связанных действий используйте общий интервал. Между секциями оставляйте больше места.",
            "Учтите наведение, нажатие, фокус, ожидание и недоступность.",
            "Для основного текста выберите 14, для подписей 12, для заголовков секций 16.",
          ][selected]
        }
      </p>
    </div>
  );
  return (
    <>
      <SettingsSection title="Структура экрана">
        <Segmented
          label="Тип макета"
          value={layout}
          onChange={set}
          items={[
            { id: "list", label: "Список и детали" },
            { id: "table", label: "Таблица" },
            { id: "search", label: "Поиск" },
            { id: "apps", label: "Приложения" },
          ]}
        />
      </SettingsSection>
      {layout === "apps" ? (
        <ApplicationPicker />
      ) : (
        <div className="layout-sample">
          <TextField
            placeholder="Поиск раздела"
            type="search"
            aria-label="Поиск раздела"
            value={filter}
            onChange={(e) => search(e.target.value)}
          />
          {layout === "table" ? (
            <DataTable
              label="Материалы"
              columns={["Название", "Категория"]}
              empty="Нет совпадений"
              rows={items.map(({ s, i }) => ({
                id: s,
                cells: [s, i === 2 ? "Компоненты" : "Основы"],
              }))}
            />
          ) : (
            <div className={"explorer " + layout}>
              <Sidebar label="Результаты">
                {items.map(({ s, i }) => (
                  <NavItem
                    current={i === selected}
                    key={s}
                    onClick={() => pick(i)}
                  >
                    <FileText />
                    {s}
                    <ChevronRight />
                  </NavItem>
                ))}
                {items.length === 0 && <p>Нет совпадений</p>}
              </Sidebar>
              {items.some((r) => r.i === selected) && detail}
            </div>
          )}
        </div>
      )}
    </>
  );
}
function Reports({ theme }: { theme: Appearance }) {
  const { palette: p, accent, onAccent, metrics } = resolve(theme);
  const pairs: [string, string, string, number][] = [
    ["Текст на фоне", p.text, p.canvas, 4.5],
    ["Подписи на фоне", p.sub, p.canvas, 4.5],
    ["Текст на кнопке", onAccent, accent, 4.5],
    ["Фокус на фоне", accent, p.canvas, 3],
    ["Граница поля", p.outline, p.canvas, 3],
    ["Ошибка на фоне", p.danger, p.canvas, 4.5],
  ];
  return (
    <>
      <SettingsSection title="Контраст цветов">
        <DataTable
          label="Коэффициенты WCAG"
          columns={["Пара", "Контраст", "Минимум", "Итог"]}
          empty=""
          rows={pairs.map(([label, fg, bg, min]) => {
            const x = contrast(fg, bg);
            return {
              id: label,
              cells: [
                label,
                x.toFixed(2) + "∶1",
                min + "∶1",
                x >= min ? "Пройдено" : "Ошибка",
              ],
            };
          })}
        />
      </SettingsSection>
      <SettingsSection title="Геометрия">
        <SettingsRow label="Высота кнопки и поля">
          {metrics.control} DIP
        </SettingsRow>
        <SettingsRow label="Высота строки от">{metrics.row} DIP</SettingsRow>
        <SettingsRow label="Радиус Direct2D">{theme.radius} DIP</SettingsRow>
        <SettingsRow label="Диаметр эллипса GDI при 150%">
          {theme.radius * 3} px
        </SettingsRow>
      </SettingsSection>
      <p className="footnote">
        Расчёт для сплошных цветов темы. Системный контраст и реальный фон окна
        проверяются отдельно.
      </p>
    </>
  );
}
function Guide() {
  return (
    <>
      {[
        [
          "Композиция",
          "Сначала выберите задачу и главный объект. Для настроек используйте плоские секции. Для повторяющихся записей выбирайте строки, для сравнения — таблицу. Карточка нужна самостоятельному объекту.",
        ],
        [
          "Геометрия",
          "Кнопки, списки и поля одной строки получают общие высоту и радиус. Для расстояний используйте шкалу 4, 8, 12, 16, 24, 32, 48. Круглая форма оправдана у переключателей и образцов цвета.",
        ],
        [
          "Стекло",
          "Полупрозрачны только навигация и шапка. Основное содержимое, поля и текстовые диалоги остаются непрозрачными. При отключении эффектов сохраняйте структуру.",
        ],
        [
          "Использование темы",
          "Выберите параметры и нажмите «Скачать тему». Полученный JSON подходит для адаптеров React и Rust. Кнопка «Импорт» читает файл локально и проверяет его до применения.",
        ],
        [
          "Проверка",
          "Пройдите главный сценарий с клавиатуры, увеличьте масштаб до 200%, проверьте компактный режим и контрастную тему. Подробные правила разработки находятся в DESIGN.md.",
        ],
      ].map(([title, text]) => (
        <SettingsSection title={title} key={title}>
          <p className="prose">{text}</p>
        </SettingsSection>
      ))}
    </>
  );
}
function Studio() {
  const [page, go] = useState(location.hash === "#library" ? 8 : 0),
    [notice, announce] = useState(""),
    [confirm, ask] = useState(false);
  const [boot] = useState(initialLibrary);
  const [lib, update] = useState(boot.lib),
    [warning, warn] = useState(boot.error);
  const theme = lib.current.theme;
  function save(next: PresetLibrary) {
    update(next);
    if (boot.error) return;
    try {
      localStorage.setItem(store, JSON.stringify(next));
      warn("");
    } catch {
      warn(
        "Сохранение недоступно. Изменения действуют в этой вкладке. Скачайте копию пресета.",
      );
    }
  }
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => announce(""), 3200);
    return () => clearTimeout(id);
  }, [notice]);
  function change(patch: Partial<Appearance>) {
    const next = parseTheme({ ...theme, ...patch });
    save({
      ...lib,
      current: { ...lib.current, theme: next },
      undo: lib.undo?.selected.includes("theme") ? undefined : lib.undo,
    });
    announce("Тема изменена");
  }
  async function read(file: File) {
    try {
      if (file.size > 8192) throw Error("Файл больше 8 КБ");
      const next = parseTheme(await file.text());
      change(next);
      announce("Тема импортирована");
    } catch {
      announce("Ошибка импорта. Проверьте JSON темы версии 1.");
    }
  }
  function download() {
    const link = document.createElement("a");
    link.download = "appearance.json";
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(theme, null, 2)], { type: "application/json" }),
    );
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    announce("Тема экспортирована");
  }
  function navigate(i: number) {
    go(i);
    if (i === 8 || location.hash === "#library")
      history.replaceState(
        null,
        "",
        i === 8 ? "#library" : location.href.split("#")[0],
      );
    announce("");
  }
  const section = (i: number) => {
    const [title, Icon] = options[i];
    return (
      <NavItem key={i} current={i === page} onClick={() => navigate(i)}>
        <Icon />
        {title}
      </NavItem>
    );
  };
  return (
    <ThemeRoot theme={theme}>
      <div className="desk">
        <Wallpaper />
        <div className="shell">
          <aside className="ws-chrome rail">
            <div className="brand">
              <Mark />
              wskit <span>Design</span>
            </div>
            <div className="mobile-menu">
              <Select
                aria-label="Раздел"
                value={page}
                onChange={(e) => navigate(+e.currentTarget.value)}
              >
                {[0, 8, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <option key={i} value={i}>
                    {options[i][0]}
                  </option>
                ))}
              </Select>
            </div>
            <Sidebar label="Разделы">
              <div className="caption">Система</div>
              {[0, 8, 1, 2, 3].map(section)}
              <div className="caption">Примеры</div>
              {[4, 5, 6].map(section)}
              <div className="end">{section(7)}</div>
            </Sidebar>
            <div className="version">
              wskit Design <span>v{studioVersion}</span>
            </div>
          </aside>
          <div className="workspace">
            <header className="ws-chrome head">
              <div className="location">
                <Layers size={16} />
                <span>{page >= 4 && page <= 6 ? "Примеры" : "Система"}</span>
                <ChevronRight size={14} />
                <strong>{options[page][0]}</strong>
              </div>
              {page === 8 ? (
                <span className="lib-mode">Локально · только в студии</span>
              ) : (
                <Toolbar label="Управление темой">
                  <IconButton
                    label="Сбросить тему"
                    title="Сбросить тему"
                    onClick={() => ask(true)}
                  >
                    <RotateCcw />
                  </IconButton>
                  <Button onClick={() => input.current?.click()}>
                    <Import />
                    Импорт
                  </Button>
                  <input
                    hidden
                    type="file"
                    accept=".json,application/json"
                    ref={input}
                    onChange={(e) => {
                      const f = e.currentTarget.files?.[0];
                      if (f) void read(f);
                      e.currentTarget.value = "";
                    }}
                  />
                  <Button variant="primary" onClick={download}>
                    <ArrowDownToLine />
                    Скачать тему
                  </Button>
                </Toolbar>
              )}
            </header>
            <main className="ws-content">
              <div className="inner">
                <h1>
                  {page >= 4 && page <= 6 ? names[page - 4] : options[page][0]}
                </h1>
                <p className="intro">
                  {
                    [
                      "Одна тема для всех приложений. Изменения видны сразу.",
                      "Проверьте состояния, навигацию с клавиатуры и поведение полей.",
                      "Один набор данных в разных представлениях.",
                      "Контраст и размеры элементов для выбранной темы.",
                      "wskit  /  Настройки панели",
                      "Linqtab  /  Настройки проекта",
                      "TunDeck  /  Настройки клиента",
                      "Базовые принципы для разработки интерфейсов.",
                      "Выберите пресет и отметьте, какие настройки перенести.",
                    ][page]
                  }
                </p>
                {page === 0 && <AppearancePage t={theme} set={change} />}
                {page === 1 && <Components setInfo={announce} />}
                {page === 2 && <Layouts />}
                {page === 3 && <Reports theme={theme} />}
                {[4, 5, 6].map((p, i) => (
                  <div key={p} hidden={page !== p}>
                    <AppPage index={i} />
                  </div>
                ))}
                {page === 7 && <Guide />}
                {warning && <p role="alert">{warning}</p>}
                {page === 8 && <Library lib={lib} save={save} />}
              </div>
            </main>
          </div>
        </div>
        <div
          role="status"
          aria-live="polite"
          className={
            notice.startsWith("Ошибка") ? "feedback error" : "feedback"
          }
        >
          {notice}
        </div>
      </div>
      <Dialog
        title="Вернуть исходное оформление?"
        open={confirm}
        onClose={() => ask(false)}
      >
        <p>
          Применится пресет «Стекло» с обычной плотностью. Экспортированные
          файлы сохранятся.
        </p>
        <Toolbar label="Действие">
          <Button onClick={() => ask(false)}>Отмена</Button>
          <Button
            variant="primary"
            onClick={() => {
              change({ ...defaults });
              ask(false);
            }}
          >
            Сбросить
          </Button>
        </Toolbar>
      </Dialog>
    </ThemeRoot>
  );
}
createRoot(document.getElementById("root")!).render(<Studio />);
