const driversGrid = document.querySelector("#drivers-grid");
const flattenedDrivers = window.teamsData.flatMap((team) =>
  team.drivers.map((driver) => ({ ...driver, teamName: team.name, teamColor: team.color }))
);

function toDriverQuery(name) {
  return encodeURIComponent(name);
}

driversGrid.innerHTML = flattenedDrivers
  .map(
    (driver) => `
      <article class="team-card" style="--team-accent: ${driver.teamColor}; --card-glow: linear-gradient(160deg, ${driver.teamColor}26, rgba(255,255,255,0.03));">
        <div class="team-card-inner">
          <div class="driver">
            <div class="driver-number">${driver.number}</div>
            <div>
              <p class="driver-name">${driver.name}</p>
              <p class="driver-role">${driver.teamName}</p>
            </div>
          </div>
          <p class="team-meta">${driver.role}<br />${driver.nationality}</p>
          <p class="team-meta">${driver.bio}</p>
          <p style="margin-top: 1rem;"><a class="official-link" href="driver.html?driver=${toDriverQuery(driver.name)}">Open profile</a></p>
        </div>
      </article>
    `
  )
  .join("");
