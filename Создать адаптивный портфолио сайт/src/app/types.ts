export interface Project {
  id: number;
  title: string;
  description: string;
  client: string;
  goal: string;
  timeline: string;
  slides: string[];
}

export interface SiteSettings {
  ownerName: string;
  navItems: string[];
}

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 0,
    title: "3D Коммуникации",
    description:
      "Набор 3D иконок для МТС для коммуникаций с пользователями и донесения важной информации в интернете. Проект включает полный цикл разработки — от концепции до финальных ассетов.",
    client: "МТС Telecom",
    goal: "Создание набора 3D иконок для цифровых коммуникаций",
    timeline: "2 месяца / 2024",
    slides: [
      "https://images.unsplash.com/photo-1764601842171-3d6fba7c3830?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      "https://images.unsplash.com/photo-1657925426569-ad97ff77fe4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
    ],
  },
  {
    id: 1,
    title: "UI/UX Дизайн",
    description:
      "Разработка пользовательского интерфейса для торговой платформы. Создан комплексный дизайн-системы с тёмной темой, включая компоненты, иконки и паттерны взаимодействия.",
    client: "FinTech Startup",
    goal: "Редизайн торговой платформы с нуля",
    timeline: "4 месяца / 2023",
    slides: [
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      "https://images.unsplash.com/photo-1697292866717-0b20bd310268?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
    ],
  },
  {
    id: 2,
    title: "Brand Identity",
    description:
      "Разработка фирменного стиля для креативного агентства. Включает логотип, типографику, цветовую палитру, брендбук и все визуальные коммуникации бренда.",
    client: "Creative Agency",
    goal: "Создание полноценного фирменного стиля",
    timeline: "3 месяца / 2024",
    slides: [
      "https://images.unsplash.com/photo-1760386129108-d17b9cdfc4fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      "https://images.unsplash.com/photo-1764737740462-2a310c7b2c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
    ],
  },
];

export const DEFAULT_SETTINGS: SiteSettings = {
  ownerName: "Gonchar Yurii Portfolio",
  navItems: ["Файл", "Правка", "Создать", "Выбор", "Помощь"],
};

// ─── localStorage helpers ─────────────────────────────────────────────────────
const STORAGE_KEY_PROJECTS = "portfolio_projects";
const STORAGE_KEY_SETTINGS = "portfolio_settings";
const STORAGE_KEY_AUTH = "portfolio_admin_authed";

export function loadProjects(): Project[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROJECTS);
    if (raw) return JSON.parse(raw) as Project[];
  } catch {}
  return DEFAULT_PROJECTS;
}

export function saveProjects(projects: Project[]) {
  localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
}

export function loadSettings(): SiteSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (raw) return JSON.parse(raw) as SiteSettings;
  } catch {}
  return DEFAULT_SETTINGS;
}

export function saveSettings(settings: SiteSettings) {
  localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
}

export function isAdminAuthed(): boolean {
  return localStorage.getItem(STORAGE_KEY_AUTH) === "true";
}

export function setAdminAuthed(v: boolean) {
  if (v) localStorage.setItem(STORAGE_KEY_AUTH, "true");
  else localStorage.removeItem(STORAGE_KEY_AUTH);
}

// Hardcoded credentials (replace before production!)
export const ADMIN_LOGIN = "admin";
export const ADMIN_PASSWORD = "portfolio2024";
