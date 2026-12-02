"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Makassar", // WITA (UTC+8), the time zone in Bali
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/** Live local time in Bali. Renders a placeholder on the server. */
export default function BaliClock() {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "--:--",
  );

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time}
    </span>
  );
}
