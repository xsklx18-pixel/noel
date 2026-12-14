/**
 * Convert a Moscow wall-clock time (HH:mm) on a reference weekday
 * into Seoul and UTC display strings.
 * Moscow is UTC+3 year-round (no DST). Seoul is UTC+9 year-round.
 */
export function convertFromMoscow(moscowTime: string): {
  moscow: string;
  seoul: string;
  utc: string;
} {
  const [h, m] = moscowTime.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) {
    return { moscow: moscowTime, seoul: "—", utc: "—" };
  }

  const moscowMinutes = h * 60 + m;
  const utcMinutes = ((moscowMinutes - 3 * 60) % (24 * 60) + 24 * 60) % (24 * 60);
  const seoulMinutes = (utcMinutes + 9 * 60) % (24 * 60);

  return {
    moscow: formatMinutes(moscowMinutes),
    seoul: formatMinutes(seoulMinutes),
    utc: formatMinutes(utcMinutes),
  };
}

function formatMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}
