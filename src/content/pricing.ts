export const pricing = {
  currency: "USD",
  amount: 250,
  lessonsPerCycle: 10,
  maxStudentsPerGroup: 7,
  /** Display helpers — change amount above to update site-wide */
  get formatted() {
    return `$${this.amount}`;
  },
  get perLesson() {
    return Math.round((this.amount / this.lessonsPerCycle) * 100) / 100;
  },
} as const;

export type Pricing = typeof pricing;
