import fs from 'node:fs/promises';
import path from 'node:path';

const SEASON_PATH = path.resolve('public/data/season2026.json');
const CAREER_PATH = path.resolve('public/data/career.json');

const DRIVER_CODE_MAP = {
  ANT: 'antonelli',
  RUS: 'russell',
  NOR: 'norris',
  PIA: 'piastri',
  LEC: 'leclerc',
  HAM: 'hamilton',
  VER: 'verstappen',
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

const TEAM_ID_MAP = {
  mercedes: 'mercedes',
  mclaren: 'mclaren',
  ferrari: 'ferrari',
  red_bull: 'redbull',
  rb: 'racingbulls',
  aston_martin: 'astonmartin',
  williams: 'williams',
  alpine: 'alpine',
  haas: 'haas',
  audi: 'audi',
  cadillac: 'cadillac',
};

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'ApexHunter-Updater/1.0' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function readJsonSafe(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function main() {
  const nowDate = new Date().toISOString().slice(0, 10);

  const [driverStandingsJson, constructorStandingsJson] = await Promise.all([
    fetchJson('https://api.jolpi.ca/ergast/f1/2026/driverstandings.json'),
    fetchJson('https://api.jolpi.ca/ergast/f1/2026/constructorstandings.json'),
  ]);

  const driverList =
    driverStandingsJson?.MRData?.StandingsTable?.StandingsLists?.[0]?.DriverStandings ?? [];
  const constructorList =
    constructorStandingsJson?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings ?? [];

  const driverPoints = Object.fromEntries(
    Object.keys(DRIVER_CODE_MAP).map((code) => [code, null])
  );

  for (const entry of driverList) {
    const apiId = String(entry?.Driver?.driverId || '').toLowerCase();
    const apiCode = String(entry?.Driver?.code || '').toUpperCase();
    const matchedCode =
      DRIVER_CODE_MAP[apiCode]
        ? apiCode
        : Object.entries(DRIVER_CODE_MAP).find(([, id]) => id === apiId)?.[0];

    if (matchedCode) {
      const pts = Number(entry?.points);
      driverPoints[matchedCode] = Number.isFinite(pts) ? pts : null;
    }
  }

  const teamPoints = Object.fromEntries(
    Object.values(TEAM_ID_MAP).map((id) => [id, null])
  );

  for (const entry of constructorList) {
    const apiTeamId = String(entry?.Constructor?.constructorId || '').toLowerCase();
    const mappedId = TEAM_ID_MAP[apiTeamId];
    if (mappedId) {
      const pts = Number(entry?.points);
      teamPoints[mappedId] = Number.isFinite(pts) ? pts : null;
    }
  }

  const seasonPayload = {
    updatedAt: nowDate,
    source: 'jolpi.ca/ergast/f1/2026',
    driverPoints,
    teamPoints,
  };

  await fs.mkdir(path.dirname(SEASON_PATH), { recursive: true });
  await fs.writeFile(SEASON_PATH, JSON.stringify(seasonPayload, null, 2) + '\n', 'utf8');

  const existingCareer = await readJsonSafe(CAREER_PATH, {
    updatedAt: nowDate,
    source: 'manual-or-external-export',
    drivers: {},
  });

  const nextCareer = {
    ...existingCareer,
    updatedAt: nowDate,
  };

  await fs.writeFile(CAREER_PATH, JSON.stringify(nextCareer, null, 2) + '\n', 'utf8');
  console.log('Updated F1 data files for', nowDate);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
