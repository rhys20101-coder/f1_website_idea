const driverStandings = [
  { position: 1, name: "George Russell", team: "Mercedes", points: 51 },
  { position: 2, name: "Kimi Antonelli", team: "Mercedes", points: 47 },
  { position: 3, name: "Charles Leclerc", team: "Ferrari", points: 34 },
  { position: 4, name: "Lewis Hamilton", team: "Ferrari", points: 33 },
  { position: 5, name: "Oliver Bearman", team: "Haas F1 Team", points: 17 },
  { position: 6, name: "Lando Norris", team: "McLaren", points: 15 },
  { position: 7, name: "Pierre Gasly", team: "Alpine", points: 9 },
  { position: 8, name: "Max Verstappen", team: "Red Bull Racing", points: 8 },
  { position: 9, name: "Liam Lawson", team: "Racing Bulls", points: 8 },
  { position: 10, name: "Arvid Lindblad", team: "Racing Bulls", points: 4 },
  { position: 11, name: "Isack Hadjar", team: "Red Bull Racing", points: 4 },
  { position: 12, name: "Oscar Piastri", team: "McLaren", points: 3 },
  { position: 13, name: "Carlos Sainz", team: "Williams", points: 2 },
  { position: 14, name: "Gabriel Bortoleto", team: "Audi", points: 2 },
  { position: 15, name: "Franco Colapinto", team: "Alpine", points: 1 },
  { position: 16, name: "Esteban Ocon", team: "Haas F1 Team", points: 0 },
  { position: 17, name: "Nico Hulkenberg", team: "Audi", points: 0 },
  { position: 18, name: "Alexander Albon", team: "Williams", points: 0 },
  { position: 19, name: "Valtteri Bottas", team: "Cadillac", points: 0 },
  { position: 20, name: "Sergio Perez", team: "Cadillac", points: 0 },
  { position: 21, name: "Fernando Alonso", team: "Aston Martin", points: 0 },
  { position: 22, name: "Lance Stroll", team: "Aston Martin", points: 0 }
];

const teamStandings = [
  { position: 1, name: "Mercedes", points: 98 },
  { position: 2, name: "Ferrari", points: 67 },
  { position: 3, name: "McLaren", points: 18 },
  { position: 4, name: "Haas F1 Team", points: 17 },
  { position: 5, name: "Red Bull Racing", points: 12 },
  { position: 6, name: "Racing Bulls", points: 12 },
  { position: 7, name: "Alpine", points: 10 },
  { position: 8, name: "Audi", points: 2 },
  { position: 9, name: "Williams", points: 2 },
  { position: 10, name: "Cadillac", points: 0 },
  { position: 11, name: "Aston Martin", points: 0 }
];

function renderStandingsCard(entry, label) {
  return `
    <article class="team-card">
      <div class="team-card-inner">
        <div class="team-top">
          <div>
            <h3 class="team-name">P${entry.position}</h3>
            <p class="team-tag">${label}</p>
          </div>
          <span class="pill">${entry.points} pts</span>
        </div>
        <p class="team-meta"><strong>${entry.name}</strong></p>
        ${entry.team ? `<p class="team-meta">${entry.team}</p>` : ""}
      </div>
    </article>
  `;
}

document.querySelector("#driver-standings").innerHTML = driverStandings
  .map((entry) => renderStandingsCard(entry, "Driver"))
  .join("");

document.querySelector("#team-standings").innerHTML = teamStandings
  .map((entry) => renderStandingsCard(entry, "Team"))
  .join("");
