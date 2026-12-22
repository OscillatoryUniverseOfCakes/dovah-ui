import "./styles.css";
const MONTHS = [
  "Morning Star",
  "Sun's Dawn",
  "First Seed",
  "Rain's Hand",
  "Second Seed",
  "Mid Year",
  "Sun's Height",
  "Last Seed",
  "Hearthfire",
  "Frostfall",
  "Sun's Dusk",
  "Evening Star",
] as const;

const WEEKDAYS = [
  "Morndas",
  "Tirdas",
  "Middas",
  "Turdas",
  "Fredas",
  "Loredas",
  "Sundas",
] as const;

function ordinal(n: number): string {
  if (n % 100 >= 11 && n % 100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Format a Date as a Tamrielic journal line:
 *
 *   Tirdas, 7:44 AM, 19th of Last Seed, 4E 201
 */
export function formatTamrielDate(
  date: Date,
  era = 201
): string {
  const weekday = WEEKDAYS[(date.getDay() + 6) % 7]; // Monday-first → Morndas = Monday
  const month = MONTHS[date.getMonth()];
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${weekday}, ${time}, ${ordinal(date.getDate())} of ${month}, 4E ${era}`;
}

/** Tamrielic weekday short form, e.g. "Tirdas". */
export function tamrielWeekday(date: Date): string {
  return WEEKDAYS[(date.getDay() + 6) % 7];
}

/** Tamrielic month name, e.g. "Last Seed". */
export function tamrielMonth(date: Date): string {
  return MONTHS[date.getMonth()];
}

/** "HH:MM" 24h clock, e.g. "04:04" */
export function tamrielClock(date: Date, hour12 = false): string {
  if (hour12) {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  }
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

/**
 * Tamrielic calendar — format dates the way journals do.
 *
 *   <TamrielDate date={new Date()} />
 *   // Tirdas, 7:44 AM, 19th of Last Seed, 4E 201
 */
export function TamrielDate({ date, era = 201 }: { date: Date; era?: number }) {
  return <time className="dov-date" dateTime={date.toISOString()}>{formatTamrielDate(date, era)}</time>;
}