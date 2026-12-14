export type Teacher = {
  id: string;
  /** Key under messages.teachers.people.* */
  nameKey: string;
  languages: Array<"english" | "japanese" | "korean" | "chinese">;
  /** Path under /public — placeholder SVG until real photos are added */
  photo: string;
  /** Bio key under messages.teachers.people.* */
  bioKey: string;
};

/**
 * Multi-teacher roster. Add or edit entries here; copy lives in messages/*.json.
 */
export const teachers: Teacher[] = [
  {
    id: "maya",
    nameKey: "people.maya.name",
    languages: ["english"],
    photo: "/teachers/placeholder-1.svg",
    bioKey: "people.maya.bio",
  },
  {
    id: "yuki",
    nameKey: "people.yuki.name",
    languages: ["japanese"],
    photo: "/teachers/placeholder-2.svg",
    bioKey: "people.yuki.bio",
  },
  {
    id: "jiwoo",
    nameKey: "people.jiwoo.name",
    languages: ["korean"],
    photo: "/teachers/placeholder-3.svg",
    bioKey: "people.jiwoo.bio",
  },
  {
    id: "lin",
    nameKey: "people.lin.name",
    languages: ["chinese"],
    photo: "/teachers/placeholder-4.svg",
    bioKey: "people.lin.bio",
  },
];
