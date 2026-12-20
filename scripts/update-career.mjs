import fs from 'node:fs/promises';
import path from 'node:path';

const CAREER_PATH = path.resolve('public/data/career.json');
const API_BASE = 'https://api.jolpi.ca/ergast/f1';

// Соответствие твоих кодов из career.json к driverId в Ergast/Jolpica
const CODE_TO_DRIVER_ID = {
  ANT: 'antonelli',
  RUS: 'russell',
  NOR: 'norris',
  PIA: 'piastri',
  LEC: 'leclerc',
  HAM: 'hamilton',
  VER: 'max_verstappen',
  HAD: 'hadjar',
  LAW: 'lawson',
  LIN: 'lindblad',
  GAS: 'gasly',
  COL: 'colapinto',
  ALO: 'alonso',
  STR: 'stroll',
  SAI: 'sainz',
  ALB: 'albon',
  HUL: 'hulkenberg',
  BOR: 'bortoleto',
  OCO: 'ocon',
  BEA: 'bearman',
  PER: 'perez',
  BOT: 'bottas',
};

async function fetchAllPages(buildUrl, pickArray) {
  const limit = 100;
  let offset = 0;
  const all = [];

  while (true) {
    const res = await fetch(buildUrl(limit, offset));
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${buildUrl(limit, offset)}`);
    const json = await res.json();
    const mrData = json.MRData;
    const chunk = pickArray(mrData) || [];
    all.push(...chunk);

    const total = Number(mrData.total || 0);
    offset += chunk.length;
    if (chunk.length === 0 || offset >= total) break;
  }
  return all;
}

const current = JSON.parse(await fs.readFile(CAREER_PATH, 'utf8'));
const drivers = { ...(current.drivers || {}) };

for (const [code, prev] of Object.entries(drivers)) {
  const driverId = CODE_TO_DRIVER_ID[code];
  if (!driverId) continue;

  try {
    const races = await fetchAllPages(
      (limit, offset) => `${API_BASE}/drivers/${driverId}/results.json?limit=${limit}&offset=${offset}`,
      (mr) => mr.RaceTable?.Races
    );

    let careerGPs = 0;
    let careerPoints = 0;
    let wins = 0;
    let podiums = 0;
    let debut = prev.debut || '—';

    if (races.length > 0) {
      const first = races[0];
      debut = `${first.season} ${first.RaceName}`;
    }

    for (const race of races) {
      const r = race.Results?.[0];
      if (!r) continue;
      careerGPs += 1;
      careerPoints += Number(r.points || 0);
      const pos = Number(r.position || 0);
      if (pos === 1) wins += 1;
      if (pos >= 1 && pos <= 3) podiums += 1;
    }

    const poles = await fetchAllPages(
      (limit, offset) => `${API_BASE}/drivers/${driverId}/qualifying/1.json?limit=${limit}&offset=${offset}`,
      (mr) => mr.RaceTable?.Races
    );

    drivers[code] = {
      ...prev,
      careerGPs,
      careerPoints: Number(careerPoints.toFixed(1)),
      wins,
      podiums,
      poles: poles.length,
      debut,
    };
  } catch (err) {
    console.warn(`Skip ${code} (${driverId}):`, err.message);
  }
}

const next = {
  updatedAt: new Date().toISOString().slice(0, 10),
  source: 'jolpica-f1',
  drivers,
};

await fs.writeFile(CAREER_PATH, JSON.stringify(next, null, 2) + '\n', 'utf8');
