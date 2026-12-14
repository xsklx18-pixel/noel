export type CourseLanguage = "english" | "japanese" | "korean" | "chinese";

export type CourseLevel = {
  id: string;
  /** messages key under courses.tracks.<lang>.* and courses.levels.* */
  levelKey: "beginner1" | "beginner2" | "prep";
  comingSoon?: boolean;
};

export type Course = {
  id: CourseLanguage;
  accentClass: string;
  accentHex: string;
  levels: CourseLevel[];
};

export const courses: Course[] = [
  {
    id: "english",
    accentClass: "border-course-english/40 bg-course-english/10",
    accentHex: "#3B82F6",
    levels: [
      { id: "en-b1", levelKey: "beginner1" },
      { id: "en-b2", levelKey: "beginner2" },
      { id: "en-prep", levelKey: "prep", comingSoon: true },
    ],
  },
  {
    id: "japanese",
    accentClass: "border-course-japanese/40 bg-course-japanese/10",
    accentHex: "#EC4899",
    levels: [
      { id: "ja-b1", levelKey: "beginner1" },
      { id: "ja-b2", levelKey: "beginner2" },
      { id: "ja-prep", levelKey: "prep", comingSoon: true },
    ],
  },
  {
    id: "korean",
    accentClass: "border-course-korean/40 bg-course-korean/10",
    accentHex: "#34D399",
    levels: [
      { id: "ko-b1", levelKey: "beginner1" },
      { id: "ko-b2", levelKey: "beginner2" },
      { id: "ko-prep", levelKey: "prep", comingSoon: true },
    ],
  },
  {
    id: "chinese",
    accentClass: "border-course-chinese/40 bg-course-chinese/10",
    accentHex: "#EF4444",
    levels: [
      { id: "zh-b1", levelKey: "beginner1" },
      { id: "zh-b2", levelKey: "beginner2" },
      { id: "zh-prep", levelKey: "prep", comingSoon: true },
    ],
  },
];

export const siteConfig = {
  name: "Noel",
  contactEmail: "hello@noel.school",
  telegramUrl: "https://t.me/noel_school",
  /** Stripe Checkout URL or stub — wire when STRIPE_PAYMENT_LINK is set */
  stripePaymentEnv: "NEXT_PUBLIC_STRIPE_PAYMENT_LINK",
  bybitUsdtHandle: "@noel_school_pay",
} as const;
