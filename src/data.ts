export const img = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const srcSet = (id: number, widths = [480, 800, 1200, 1600]) =>
  widths.map((w) => `${img(id, w)} ${w}w`).join(", ");

/* ------------------------------------------------------------------ */
/*  Медиацентр колледжа Университета Вернадского                       */
/*  Настройки по умолчанию. Контент редактируется в панели управления. */
/* ------------------------------------------------------------------ */

export const NAV = [
  { id: "about", label: "О медиацентре" },
  { id: "team", label: "Наша команда" },
  { id: "news", label: "Новости" },
  { id: "gallery", label: "Галерея" },
  { id: "join", label: "Присоединиться" },
  { id: "contacts", label: "Контакты" },
] as const;

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface FactItem {
  value: number;
  suffix: string;
  label: string;
  note: string;
}

// Реальная стартовая статистика. Остальное заполняется администратором.
export const HERO_STATS: StatItem[] = [
  { value: 2025, suffix: "", label: "год создания" },
  { value: 1, suffix: "", label: "официальное сообщество ВКонтакте" },
];

export const MARQUEE = [
  "Фотосъёмка",
  "Видеосъёмка",
  "Репортажи",
  "Социальные сети",
  "Мероприятия",
  "Интервью",
  "Дизайн",
  "Истории студентов",
];

export const ABOUT_FACTS: FactItem[] = [
  { value: 2025, suffix: "", label: "год создания", note: "Медиацентр колледжа Университета Вернадского" },
  { value: 1, suffix: "", label: "сообщество ВКонтакте", note: "Официальная группа колледжа — @sporgunh" },
];

export const VALUES = [
  {
    title: "Достоверность",
    text: "Проверяем факты и отвечаем за каждую публикацию медиацентра колледжа.",
  },
  {
    title: "Живой язык",
    text: "Рассказываем о жизни колледжа просто, интересно и по-человечески.",
  },
  {
    title: "Скорость",
    text: "Оперативно освещаем события и делимся новостями в сообществе ВКонтакте.",
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  badge: string;
  bio: string;
  photo: string;
  vacancy?: boolean;
}

// Реальные участники (указаны пользователем). Фото и описания добавляются в панели.
export const TEAM_DEFAULT: TeamMember[] = [
  {
    id: "arina",
    name: "Бакунц Арина",
    role: "Пресс-секретарь медиацентра",
    badge: "Руководитель",
    bio: "",
    photo: "",
  },
  {
    id: "samir",
    name: "Гамидов Самир",
    role: "Заместитель пресс-секретаря медиацентра",
    badge: "Заместитель",
    bio: "",
    photo: "",
  },
];

export const GALLERY_CATEGORIES = ["Все", "Мероприятия", "Съёмки", "Команда", "Колледж"] as const;

export const JOIN_STEPS = [
  { n: "01", title: "Оставьте заявку", text: "Напишите, чем хотите заниматься в медиацентре." },
  { n: "02", title: "Покажите работы", text: "Если есть фото, видео или тексты — прикрепите ссылку." },
  { n: "03", title: "Познакомимся", text: "Обсудим задачи, формат работы и ближайшие проекты." },
  { n: "04", title: "Начнём работать", text: "Присоединяйтесь к съёмкам и публикациям колледжа." },
];

export const TOPICS = [
  "Общий вопрос",
  "Съёмка мероприятия",
  "Публикация / новость",
  "Сотрудничество",
  "Вступление в команду",
];

export interface NewsItem {
  id: number;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: number;
}

// Новости публикуются в сообществе ВКонтакте. Заготовленные записи удалены.
export const NEWS: NewsItem[] = [];

export const VK_DEFAULT = {
  url: "https://vk.ru/sporgunh",
  groupId: "236694902",
  title: "Колледж Университета Вернадского",
  handle: "@sporgunh",
};

export const CONTACTS_DEFAULT = {
  address: "",
  phone: "",
  email: "",
  hours: "Пн–Пт: 9:00–18:00",
  telegram: "",
};
