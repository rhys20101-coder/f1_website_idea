const teamsGrid = document.querySelector("#teams-grid");
const teamsList = window.teamsData;

function toTeamQuery(name) {
  return encodeURIComponent(name);
}

teamsGrid.innerHTML = teamsList
  .map(
    (team) => `
      <article class="team-card" style="--team-accent: ${team.color}; --card-glow: linear-gradient(160deg, ${team.color}26, rgba(255,255,255,0.03));">
        <div class="team-card-inner">
          <div class="team-logo-wrap">
            <img class="team-logo" src="${team.logo}" alt="${team.name} logo" />
          </div>
          <div class="team-top">
            <a class="team-card-header" href="team.html?team=${toTeamQuery(team.name)}">
              <h3 class="team-name">${team.name}</h3>
              <p class="team-tag">${team.tag}</p>
            </a>
            <span class="pill">${team.drivers.length} drivers</span>
          </div>
          <p class="team-meta">${team.base}<br />${team.championshipCount}</p>
          <p class="team-meta">${team.snapshot}</p>
        </div>
      </article>
    `
  )
  .join("");
