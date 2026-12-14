export type TimeSlot = {
  id: string;
  /** Weekday label key under messages schedule.days.* */
  dayKey: "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
  /** Clock time in Moscow (Europe/Moscow) — source of truth for display */
  moscowTime: string;
  language: "english" | "japanese" | "korean" | "chinese" | "any";
  level: "beginner1" | "beginner2" | "prep";
};

/**
 * Group slots shown with Moscow / Seoul / UTC conversions on the site.
 * Edit this file to change the public schedule.
 */
export const scheduleSlots: TimeSlot[] = [
  {
    id: "en-b1-mon-1900",
    dayKey: "mon",
    moscowTime: "19:00",
    language: "english",
    level: "beginner1",
  },
  {
    id: "en-b2-wed-1900",
    dayKey: "wed",
    moscowTime: "19:00",
    language: "english",
    level: "beginner2",
  },
  {
    id: "ja-b1-tue-1800",
    dayKey: "tue",
    moscowTime: "18:00",
    language: "japanese",
    level: "beginner1",
  },
  {
    id: "ko-b1-thu-2000",
    dayKey: "thu",
    moscowTime: "20:00",
    language: "korean",
    level: "beginner1",
  },
  {
    id: "zh-b1-sat-1100",
    dayKey: "sat",
    moscowTime: "11:00",
    language: "chinese",
    level: "beginner1",
  },
  {
    id: "any-trial-sun-1500",
    dayKey: "sun",
    moscowTime: "15:00",
    language: "any",
    level: "beginner1",
  },
];
