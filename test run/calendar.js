const raceCalendar = window.raceCalendarData;

const calendarGrid = document.querySelector("#calendar-grid");

function getTimeZoneOffsetMs(date, timeZone) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  });

  const parts = formatter.formatToParts(date);
  const map = Object.fromEntries(parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
  const asUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(map.hour),
    Number(map.minute),
    Number(map.second)
  );

  return asUtc - date.getTime();
}

function zonedDateToUtc(dateString, timeString, timeZone) {
  const [year, month, day] = dateString.split("-").map(Number);
  const [hour, minute] = timeString.split(":").map(Number);
  const utcGuess = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
  const firstOffset = getTimeZoneOffsetMs(utcGuess, timeZone);
  let corrected = new Date(utcGuess.getTime() - firstOffset);
  const secondOffset = getTimeZoneOffsetMs(corrected, timeZone);

  if (firstOffset !== secondOffset) {
    corrected = new Date(utcGuess.getTime() - secondOffset);
  }

  return corrected;
}

function formatUkTime(dateString, timeString, timeZone) {
  const date = zonedDateToUtc(dateString, timeString, timeZone);

  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(date);
}

function renderSession(label, dateString, timeString, timeZone) {
  if (!dateString || !timeString) {
    return `<span>${label}: No Sprint</span>`;
  }

  return `<span>${label}: ${formatUkTime(dateString, timeString, timeZone)} UK</span>`;
}

calendarGrid.innerHTML = raceCalendar
  .map(
    (race) => `
      <article class="calendar-card">
        <div class="calendar-card-top">
          <p class="calendar-round">Round ${race.round}</p>
          <h3 class="calendar-race">${race.grandPrix}</h3>
        </div>
        <div class="calendar-card-body">
          <p class="calendar-meta">
            <strong>${race.venue}</strong><br />
            ${race.dates}
          </p>
          <p class="calendar-meta">
            Track qualifying: ${race.qualifyingTime}<br />
            Track race: ${race.raceTime}<br />
            ${race.sprint ? `Track sprint: ${race.sprintTime}` : "Track sprint: No Sprint"}
          </p>
          <div class="calendar-pill-row">
            <span class="calendar-pill">${race.continent}</span>
            <span class="calendar-pill">${race.sprint ? "Sprint weekend" : "Standard weekend"}</span>
            <span class="calendar-pill">UK times below</span>
          </div>
          <div class="calendar-pill-row">
            ${renderSession("Sprint", race.sprintDate, race.sprintTime, race.timeZone)}
            ${renderSession("Qualifying", race.qualifyingDate, race.qualifyingTime, race.timeZone)}
            ${renderSession("Race", race.raceDate, race.raceTime, race.timeZone)}
          </div>
        </div>
      </article>
    `
  )
  .join("");
