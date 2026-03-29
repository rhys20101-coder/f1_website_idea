const teams = window.teamsData;

const teamGrid = document.querySelector("#team-grid");
const searchInput = document.querySelector("#search-input");
const toggles = Array.from(document.querySelectorAll(".toggle"));
const resultsCopy = document.querySelector("#results-copy");
const teamCount = document.querySelector("#team-count");
const driverCount = document.querySelector("#driver-count");
const countdownDays = document.querySelector("#countdown-days");
const countdownHours = document.querySelector("#countdown-hours");
const countdownMinutes = document.querySelector("#countdown-minutes");
const countdownSeconds = document.querySelector("#countdown-seconds");
const countdownStatus = document.querySelector("#countdown-status");
const nextRaceTitle = document.querySelector(".next-race-copy h2");
const nextRaceText = document.querySelector(".next-race-copy .hero-text");
const nextRaceMeta = document.querySelector(".next-race-meta");

let activeFilter = "all";
let activeQuery = "";

teamCount.textContent = teams.length.toString();
driverCount.textContent = teams.reduce((sum, team) => sum + team.drivers.length, 0).toString();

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

function formatUkDateTime(dateString, timeString, timeZone) {
  const date = zonedDateToUtc(dateString, timeString, timeZone);

  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(date);
}

function formatUkTimeShort(dateString, timeString, timeZone) {
  const date = zonedDateToUtc(dateString, timeString, timeZone);

  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(date);
}

function getNextRace() {
  const now = new Date();
  const calendar = window.raceCalendarData || [];

  return calendar.find((race) => zonedDateToUtc(race.raceDate, race.raceTime, race.timeZone).getTime() > now.getTime()) || null;
}

const upcomingRace = getNextRace();
const nextRaceStart = upcomingRace
  ? zonedDateToUtc(upcomingRace.raceDate, upcomingRace.raceTime, upcomingRace.timeZone)
  : null;

if (upcomingRace && nextRaceTitle && nextRaceText && nextRaceMeta) {
  nextRaceTitle.textContent = upcomingRace.grandPrix;
  nextRaceText.innerHTML = `Round ${upcomingRace.round} of the 2026 season takes Formula 1 to ${upcomingRace.circuit}, with the race starting at <strong>${formatUkTimeShort(upcomingRace.raceDate, upcomingRace.raceTime, upcomingRace.timeZone)} UK time</strong> on ${formatUkDateTime(upcomingRace.raceDate, upcomingRace.raceTime, upcomingRace.timeZone)}.`;
  nextRaceMeta.innerHTML = `
    <span class="calendar-pill">${upcomingRace.circuit}</span>
    <span class="calendar-pill">${upcomingRace.dates}</span>
    <span class="calendar-pill">${formatUkTimeShort(upcomingRace.raceDate, upcomingRace.raceTime, upcomingRace.timeZone)} UK</span>
  `;
}

function updateCountdown() {
  if (!countdownDays || !nextRaceStart) {
    return;
  }

  const now = new Date();
  const diff = nextRaceStart.getTime() - now.getTime();

  if (diff <= 0) {
    countdownDays.textContent = "00";
    countdownHours.textContent = "00";
    countdownMinutes.textContent = "00";
    countdownSeconds.textContent = "00";
    countdownStatus.textContent = "The Japanese Grand Prix is live or has already started.";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  countdownDays.textContent = String(days).padStart(2, "0");
  countdownHours.textContent = String(hours).padStart(2, "0");
  countdownMinutes.textContent = String(minutes).padStart(2, "0");
  countdownSeconds.textContent = String(seconds).padStart(2, "0");
  countdownStatus.textContent = "Live countdown to the race start";
}

function formatResultsCopy(filteredTeams) {
  if (!filteredTeams.length) {
    return "No matching teams right now";
  }

  if (activeQuery) {
    return `Showing ${filteredTeams.length} result${filteredTeams.length === 1 ? "" : "s"} for "${activeQuery}"`;
  }

  if (activeFilter === "all") {
    return "Showing all teams";
  }

  const names = {
    "front-runners": "front runners",
    iconic: "iconic teams",
    "new-era": "new-era squads"
  };

  return `Showing ${names[activeFilter]}`;
}

function matchesFilter(team) {
  if (activeFilter === "all") {
    return true;
  }

  return team.filterTags.includes(activeFilter);
}

function matchesQuery(team) {
  if (!activeQuery) {
    return true;
  }

  const needle = activeQuery.toLowerCase();
  const driverMatch = team.drivers.some((driver) => driver.name.toLowerCase().includes(needle));

  return (
    team.name.toLowerCase().includes(needle) ||
    team.base.toLowerCase().includes(needle) ||
    team.tag.toLowerCase().includes(needle) ||
    driverMatch
  );
}

function toDriverQuery(name) {
  return encodeURIComponent(name);
}

function toTeamQuery(name) {
  return encodeURIComponent(name);
}

function renderCards() {
  const filteredTeams = teams.filter((team) => matchesFilter(team) && matchesQuery(team));
  resultsCopy.textContent = formatResultsCopy(filteredTeams);

  if (!filteredTeams.length) {
    teamGrid.innerHTML = `
      <div class="empty-state">
        No team or driver matched that search. Try a different team name or clear the filter.
      </div>
    `;
    return;
  }

  teamGrid.innerHTML = filteredTeams
    .map(
      (team) => `
        <article class="team-card" style="--team-accent: ${team.color}; --card-glow: linear-gradient(160deg, ${team.color}26, rgba(255,255,255,0.03));">
          <div class="team-card-inner">
            <div class="team-logo-wrap">
              <img class="team-logo" src="${team.logo}" alt="${team.name} logo" />
            </div>
            <div class="team-top">
              <a class="team-card-header" href="team.html?team=${toTeamQuery(team.name)}" aria-label="View ${team.name} page">
                <h3 class="team-name">${team.name}</h3>
                <p class="team-tag">${team.tag}</p>
              </a>
              <span class="pill">${team.drivers.length} drivers</span>
            </div>

            <p class="team-meta">
              ${team.base}<br />
              ${team.championshipCount}
            </p>

            <div class="driver-list">
              ${team.drivers
                .map(
                  (driver) => `
                    <a class="driver" href="driver.html?driver=${toDriverQuery(driver.name)}" aria-label="View ${driver.name} profile">
                      <div class="driver-number">${driver.number}</div>
                      <div>
                        <p class="driver-name">${driver.name}</p>
                        <p class="driver-role">${driver.role}</p>
                      </div>
                    </a>
                  `
                )
                .join("")}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

searchInput.addEventListener("input", (event) => {
  activeQuery = event.target.value.trim();
  renderCards();
});

toggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    activeFilter = toggle.dataset.filter;
    toggles.forEach((button) => button.classList.remove("is-active"));
    toggle.classList.add("is-active");
    renderCards();
  });
});

renderCards();
updateCountdown();
setInterval(updateCountdown, 1000);
