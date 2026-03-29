const teamProfileRoot = document.querySelector("#team-profile");
const teamParams = new URLSearchParams(window.location.search);
const requestedTeam = teamParams.get("team");
const teamData = window.teamsData;

function findTeamProfile(name) {
  return teamData.find((team) => team.name.toLowerCase() === name.toLowerCase()) || null;
}

function renderTeamNotFound() {
  document.title = "Team Not Found";
  teamProfileRoot.innerHTML = `
    <div class="driver-not-found">
      <p class="driver-kicker">Team profile</p>
      <h1 class="team-heading">Team not found</h1>
      <p class="team-subtitle">That team link does not match the current grid data.</p>
    </div>
  `;
}

function toDriverQuery(name) {
  return encodeURIComponent(name);
}

if (!requestedTeam) {
  renderTeamNotFound();
} else {
  const team = findTeamProfile(requestedTeam);

  if (!team) {
    renderTeamNotFound();
  } else {
    document.title = `${team.name} | F1 Team Profile`;

    teamProfileRoot.innerHTML = `
      <section style="--team-accent: ${team.color};">
        <p class="driver-kicker">${team.tag}</p>
        <div class="team-title">
          <div class="team-badge">
            <img src="${team.logo}" alt="${team.name} logo" />
          </div>
          <div>
            <h1 class="team-heading">${team.name}</h1>
            <p class="team-subtitle">${team.base}</p>
          </div>
        </div>

        <div class="team-panels">
          <article class="driver-panel">
            <h2>Team Snapshot</h2>
            <p>${team.snapshot}</p>
            <p style="margin-top: 1rem;">
              Based in ${team.base}, ${team.name} brings a ${team.tag.toLowerCase()} identity to the
              2026 grid and fields a ${team.drivers.length}-driver race lineup. This profile also
              highlights ${team.championshipCount}, giving a clearer sense of where the team sits
              between its historical reputation and its current competitive project.
            </p>
          </article>

          <aside class="driver-facts">
            <div class="driver-fact">
              <strong>Base</strong>
              <span>${team.base}</span>
            </div>
            <div class="driver-fact">
              <strong>Status</strong>
              <span>${team.tag}</span>
            </div>
            <div class="driver-fact">
              <strong>Grid Size</strong>
              <span>${team.drivers.length} drivers</span>
            </div>
            <div class="driver-fact">
              <strong>Team Note</strong>
              <span>${team.championshipCount}</span>
            </div>
          </aside>
        </div>

        <article class="driver-panel">
          <h2>Team History</h2>
          <p>${team.history}</p>
        </article>

        <article class="driver-panel">
          <h2>Legacy</h2>
          <p>${team.legacy}</p>
        </article>

        <article class="driver-panel">
          <h2>Driver Lineup</h2>
          <div class="team-drivers">
            ${team.drivers
              .map(
                (driver) => `
                  <a class="team-driver-link" href="driver.html?driver=${toDriverQuery(driver.name)}">
                    <div class="driver-number">${driver.number}</div>
                    <p class="team-driver-copy">
                      <strong>${driver.name}</strong>
                      <span>${driver.role} | ${driver.nationality}</span>
                    </p>
                  </a>
                `
              )
              .join("")}
          </div>
        </article>
      </section>
    `;
  }
}
