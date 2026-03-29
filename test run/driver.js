const profileRoot = document.querySelector("#driver-profile");
const params = new URLSearchParams(window.location.search);
const requestedDriver = params.get("driver");
const teams = window.teamsData;

function findDriverProfile(name) {
  for (const team of teams) {
    const match = team.drivers.find((driver) => driver.name.toLowerCase() === name.toLowerCase());
    if (match) {
      return { team, driver: match };
    }
  }

  return null;
}

function renderNotFound() {
  document.title = "Driver Not Found";
  profileRoot.innerHTML = `
    <div class="driver-not-found">
      <p class="driver-kicker">Driver profile</p>
      <h1 class="driver-heading">Driver not found</h1>
      <p class="driver-subtitle">That driver link does not match the current grid data.</p>
    </div>
  `;
}

if (!requestedDriver) {
  renderNotFound();
} else {
  const profile = findDriverProfile(requestedDriver);

  if (!profile) {
    renderNotFound();
  } else {
    const { team, driver } = profile;
    document.title = `${driver.name} | F1 Driver Profile`;

    profileRoot.innerHTML = `
      <section style="--team-accent: ${team.color};">
        <p class="driver-kicker">${team.name} driver</p>
        <div class="driver-hero-layout">
          <div class="driver-photo-frame">
            <img class="driver-photo" src="${driver.image}" alt="${driver.name} official Formula 1 portrait" />
          </div>
          <div>
            <div class="driver-title">
              <div class="driver-badge">${driver.number}</div>
              <div>
                <h1 class="driver-heading">${driver.name}</h1>
                <p class="driver-subtitle">${driver.role} for ${team.name}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="driver-panels">
          <article class="driver-panel">
            <h2>About</h2>
            <p>${driver.bio}</p>
            <p style="margin-top: 1rem;">
              ${driver.about} Driving car number ${driver.number} for ${team.name}, ${driver.name}
              is listed here as a ${driver.role.toLowerCase()} and represents ${driver.nationality}
              talent on the 2026 Formula 1 grid.
            </p>
          </article>

          <aside class="driver-facts">
            <div class="driver-fact">
              <strong>Team</strong>
              <span>${team.name}</span>
            </div>
            <div class="driver-fact">
              <strong>Car Number</strong>
              <span>${driver.number}</span>
            </div>
            <div class="driver-fact">
              <strong>Nationality</strong>
              <span>${driver.nationality}</span>
            </div>
            <div class="driver-fact">
              <strong>Team Base</strong>
              <span>${team.base}</span>
            </div>
            <div class="driver-fact">
              <strong>Team Note</strong>
              <span>${team.championshipCount}</span>
            </div>
          </aside>
        </div>

        <article class="driver-panel">
          <h2>Career History</h2>
          <p>${driver.history}</p>
        </article>

        <article class="driver-panel">
          <h2>Profile Highlights</h2>
          <p>${driver.highlights}</p>
        </article>
      </section>
    `;
  }
}
