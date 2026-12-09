const playerRows = document.querySelector('#player-rows');
const searchInput = document.querySelector('#search');
const teamFilter = document.querySelector('#team-filter');
const resultCount = document.querySelector('#result-count');
const playerHover = document.querySelector('#player-hover');
const teams = [...new Set(data.map((player) => player.team))].sort();

for (const team of teams) {
  const option = document.createElement('option');
  option.value = team;
  option.textContent = team;
  teamFilter.append(option);
}

function renderPlayers() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedTeam = teamFilter.value;
  const matches = data.filter((player) => {
    const matchesQuery = `${player.name} ${player.team}`.toLocaleLowerCase().includes(query);
    return matchesQuery && (selectedTeam === 'all' || player.team === selectedTeam);
  });

  const fragment = document.createDocumentFragment();
  for (const player of matches) {
    const row = document.createElement('tr');
    for (const value of [player.name, player.team, player.points, player.rebounds, player.assists]) {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    }
    fragment.append(row);
  }
  playerRows.replaceChildren(fragment);
  resultCount.textContent = `${matches.length} players`;
}

searchInput.addEventListener('input', renderPlayers);
teamFilter.addEventListener('change', renderPlayers);
playerRows.addEventListener('mouseover', (event) => {
  const row = event.target.closest('tr');
  if (row && playerRows.contains(row)) playerHover.textContent = `Player: ${row.cells[0].textContent}`;
});
document.querySelector('#dark-mode-toggle').addEventListener('click', (event) => {
  const isDark = document.body.classList.toggle('dark-mode');
  event.currentTarget.setAttribute('aria-pressed', String(isDark));
});

renderPlayers();
