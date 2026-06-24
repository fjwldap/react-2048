export const SIZE = 4;

let nextId = 1;

function newTile(value) {
  return { id: nextId++, value, isNew: true, isMerged: false };
}

export function emptyGrid() {
  return Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
}

export function getEmptyCells(grid) {
  const cells = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (grid[r][c] === 0) cells.push([r, c]);
    }
  }
  return cells;
}

export function addRandomTile(grid) {
  const empties = getEmptyCells(grid);
  if (empties.length === 0) return grid;
  const [r, c] = empties[Math.floor(Math.random() * empties.length)];
  const next = grid.map((row) => row.slice());
  next[r][c] = newTile(Math.random() < 0.9 ? 2 : 4);
  return next;
}

export function slideAndMerge(line) {
  const filtered = line.filter((v) => v !== 0);
  const result = [];
  let gained = 0;
  let won = false;
  let i = 0;
  while (i < filtered.length) {
    if (i + 1 < filtered.length && filtered[i].value === filtered[i + 1].value) {
      const mergedValue = filtered[i].value * 2;
      result.push({ id: nextId++, value: mergedValue, isNew: false, isMerged: true });
      gained += mergedValue;
      if (mergedValue === 2048) won = true;
      i += 2;
    } else {
      result.push({ ...filtered[i], isNew: false, isMerged: false });
      i += 1;
    }
  }
  while (result.length < SIZE) result.push(0);
  return { line: result, gained, won };
}

function getColumn(grid, c) {
  return grid.map((row) => row[c]);
}

function setColumn(grid, c, col) {
  const next = grid.map((row) => row.slice());
  for (let r = 0; r < SIZE; r++) next[r][c] = col[r];
  return next;
}

function sameLayout(a, b) {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const av = a[r][c] === 0 ? 0 : a[r][c].value;
      const bv = b[r][c] === 0 ? 0 : b[r][c].value;
      if (av !== bv) return false;
    }
  }
  return true;
}

export function moveGrid(grid, direction) {
  let next = grid.map((row) => row.slice());
  let totalGained = 0;
  let won = false;

  if (direction === "left") {
    for (let r = 0; r < SIZE; r++) {
      const res = slideAndMerge(next[r]);
      next[r] = res.line;
      totalGained += res.gained;
      if (res.won) won = true;
    }
  } else if (direction === "right") {
    for (let r = 0; r < SIZE; r++) {
      const res = slideAndMerge(next[r].slice().reverse());
      next[r] = res.line.reverse();
      totalGained += res.gained;
      if (res.won) won = true;
    }
  } else if (direction === "up") {
    for (let c = 0; c < SIZE; c++) {
      const res = slideAndMerge(getColumn(next, c));
      next = setColumn(next, c, res.line);
      totalGained += res.gained;
      if (res.won) won = true;
    }
  } else if (direction === "down") {
    for (let c = 0; c < SIZE; c++) {
      const res = slideAndMerge(getColumn(next, c).reverse());
      next = setColumn(next, c, res.line.reverse());
      totalGained += res.gained;
      if (res.won) won = true;
    }
  }

  return { grid: next, gained: totalGained, won, changed: !sameLayout(grid, next) };
}

export function canMove(grid) {
  if (getEmptyCells(grid).length > 0) return true;
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const v = grid[r][c].value;
      if (c + 1 < SIZE && grid[r][c + 1].value === v) return true;
      if (r + 1 < SIZE && grid[r + 1][c].value === v) return true;
    }
  }
  return false;
}

export function makeInitialGrid() {
  let grid = emptyGrid();
  grid = addRandomTile(grid);
  grid = addRandomTile(grid);
  return grid;
}
