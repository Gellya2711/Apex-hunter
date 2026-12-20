import fs from 'node:fs/promises';
import path from 'node:path';

const CAREER_PATH = path.resolve('public/data/career.json');
const API_BASE = 'https://api.jolpi.ca/ergast/f1';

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
const CAREER_FALLBACKS = {
  LIN: {
    careerGPs: 0,
    careerPoints: 0,
    wins: 0,
    podiums: 0,
    poles: 0,
    debut: '2026 Australian Grand Prix',
  },
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJsonWithRetry(url, retries = 4) {
  let lastErr = new Error(`Failed to fetch ${url}`);
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'ApexHunterF1Bot/1.0 (GitHub Actions)' },
      });
      if (res.status === 429) {
        lastErr = new Error(`HTTP 429 for ${url}`);
        await sleep(2500 * attempt);
        continue;
      }
      if (!res.ok) {
        lastErr = new Error(`HTTP ${res.status} for ${url}`);
        await sleep(1200 * attempt);
        continue;
      }
      return await res.json();
    } catch (err) {
      lastErr = err instanceof Error ? err : new Error(String(err));
      await sleep(1400 * attempt);
    }
  }
  throw lastErr;
}

async function fetchAllPages(buildUrl, pickArray) {
  const limit = 100;
  let offset = 0;
  const all = [];

  while (true) {
    const json = await fetchJsonWithRetry(buildUrl(limit, offset));
    const mrData = json?.MRData || {};
    const chunk = pickArray(mrData) || [];
    all.push(...chunk);

    const total = Number(mrData.total || 0);
    offset += chunk.length;
    if (chunk.length === 0 || offset >= total) break;
    await sleep(350);
  }
  return all;
}

const rawCurrent = await fs.readFile(CAREER_PATH, 'utf8');
const current = JSON.parse(rawCurrent);
const drivers = { ...(current.drivers || {}) };

let updatedCount = 0;

for (const [code, prev] of Object.entries(drivers)) {
  const driverId = CODE_TO_DRIVER_ID[code];
    if (races.length === 0) {
      const fb = CAREER_FALLBACKS[code];
      if (fb) {
        drivers[code] = {
          ...prev,
          careerGPs: prev?.careerGPs ?? fb.careerGPs,
          careerPoints: prev?.careerPoints ?? fb.careerPoints,
          wins: prev?.wins ?? fb.wins,
          podiums: prev?.podiums ?? fb.podiums,
          poles: prev?.poles ?? fb.poles,
          debut: prev?.debut && prev.debut !== '—' ? prev.debut : fb.debut,
        };
        updatedCount += 1;
      }
      console.warn(`Empty results for ${code} (${driverId}), using fallback/previous`);
      continue;
    }

  try {
    const races = await fetchAllPages(
      (limit, offset) =>
        `${API_BASE}/drivers/${driverId}/results.json?limit=${limit}&offset=${offset}`,
      (mr) => mr.RaceTable?.Races
    );

    if (races.length === 0) {
      console.warn(`Empty results for ${code} (${driverId}), keeping previous`);
      continue;
    }

    let careerGPs = 0;
    let careerPoints = 0;
    let wins = 0;
    let podiums = 0;

    const first = races[0];
    const debut =
      prev?.debut && prev.debut !== '—'
        ? prev.debut
        : `${first.season} ${first.raceName || first.RaceName || ''}`.trim();

    for (const race of races) {
      const r = race.Results?.[0];
      if (!r) continue;
      careerGPs += 1;
      careerPoints += Number(r.points || 0);
      const pos = Number(r.position || 0);
      if (pos === 1) wins += 1;
      if (pos >= 1 && pos <= 3) podiums += 1;
    }

    const polesRaces = await fetchAllPages(
      (limit, offset) =>
        `${API_BASE}/drivers/${driverId}/qualifying/1.json?limit=${limit}&offset=${offset}`,
      (mr) => mr.RaceTable?.Races
    );

    drivers[code] = {
      ...prev,
      careerGPs,
      careerPoints: Number(careerPoints.toFixed(1)),
      wins,
      podiums,
      poles: polesRaces.length,
      debut,
    };
    updatedCount += 1;
    console.log(
      `OK ${code}: GPs=${careerGPs}, pts=${drivers[code].careerPoints}, wins=${wins}, pod=${podiums}, poles=${polesRaces.length}`
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`Skip ${code} (${driverId}): ${msg}`);
  }

  await sleep(1000);
}

if (updatedCount === 0) {
  throw new Error('Zero drivers updated from Jolpica; aborting write to avoid wiping career.json');
}

const next = {
  updatedAt: new Date().toISOString().slice(0, 10),
  source: 'jolpica-f1',
  drivers,
};

await fs.writeFile(CAREER_PATH, JSON.stringify(next, null, 2) + '\n', 'utf8');
console.log(`Updated ${updatedCount} drivers in ${CAREER_PATH}`); 
