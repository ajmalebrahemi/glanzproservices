export const BUSINESS_TIME_ZONE = "Europe/Berlin";

const OPEN_MINUTES = 8 * 60;
const CLOSE_MINUTES = 18 * 60;

type BerlinClock = {
  weekday: string;
  minutes: number;
  date: string;
};

export function berlinClock(date: Date): BerlinClock {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS_TIME_ZONE,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  let hour = Number(value("hour"));
  if (hour === 24) {
    hour = 0;
  }
  const minute = Number(value("minute"));

  return {
    weekday: value("weekday"),
    minutes: hour * 60 + minute,
    date: `${value("year")}-${value("month")}-${value("day")}`,
  };
}

export function isOpenAt(date: Date): boolean {
  const clock = berlinClock(date);
  if (clock.weekday === "Sun") {
    return false;
  }
  return clock.minutes >= OPEN_MINUTES && clock.minutes < CLOSE_MINUTES;
}

export function berlinDateISO(date: Date): string {
  return berlinClock(date).date;
}
