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
async function fetchAllPages(baseUrl, pageSize = 100) {
  const items = [];
  let offset = 0;

  while (true) {
    const sep = baseUrl.includes('?') ? '&' : '?';
    const data = await fetchJson(`${baseUrl}${sep}limit=${pageSize}&offset=${offset}`);
    const mrData = data?.MRData ?? {};
    const total = Number(mrData.total ?? 0);

    const raceTableRaces = mrData?.RaceTable?.Races;
    const standingsLists = mrData?.StandingsTable?.StandingsLists;

    if (Array.isArray(raceTableRaces)) {
      items.push(...raceTableRaces);
      offset += raceTableRaces.length;
      if (raceTableRaces.length === 0 || offset >= total) break;
    } else if (Array.isArray(standingsLists)) {
      items.push(...standingsLists);
      offset += standingsLists.length;
      if (standingsLists.length === 0 || offset >= total) break;
    } else {
      break;
    }
  }

  return items;
}

function buildCareerMapFromRaces(races, mode) {
  // mode: 'results' | 'qualifying'
  const byCode = new Map();

  for (const race of races) {
    const entries = mode === 'qualifying' ? race?.QualifyingResults : race?.Results;
    if (!Array.isArray(entries)) continue;

    for (const r of entries) {
      const apiId = String(r?.Driver?.driverId || '').toLowerCase();
      const apiCode = String(r?.Driver?.code || '').toUpperCase();
      const code = DRIVER_CODE_MAP[apiCode]
        ? apiCode
        : Object.entries(DRIVER_CODE_MAP).find(([, id]) => id === apiId)?.[0];
      if (!code) continue;

      const cur = byCode.get(code) ?? {
        careerGPs: 0,
        careerPoints: 0,
        wins: 0,
        podiums: 0,
        poles: 0,
        nationality: r?.Driver?.nationality || null,
        firstSeason: race?.season || null,
        firstRaceName: race?.raceName || null,
      };

      const pos = Number(r?.position);
      if (mode === 'results') {
        cur.careerGPs += 1;
        const pts = Number(r?.points);
        if (Number.isFinite(pts)) cur.careerPoints += pts;
        if (pos === 1) cur.wins += 1;
        if (pos >= 1 && pos <= 3) cur.podiums += 1;
      } else if (mode === 'qualifying' && pos === 1) {
        cur.poles += 1;
      }

      if (race?.season && (!cur.firstSeason || String(race.season) < String(cur.firstSeason))) {
        cur.firstSeason = race.season;
        cur.firstRaceName = race.raceName || cur.firstRaceName;
      }

      byCode.set(code, cur);
    }
  }

  return byCode;
}

async function updateCareerData(existingCareer, nowDate) {
  const prevDrivers = existingCareer?.drivers ?? {};
  const nextDrivers = { ...prevDrivers };

  const codes = Object.keys(DRIVER_CODE_MAP);

  // Тянем результаты и поулы по каждому пилоту из справочника (если API не отвечает по конкретному — не падаем)
  for (const code of codes) {
    const driverId = DRIVER_CODE_MAP[code];
    const prev = prevDrivers[code] ?? {};

    let resultsRaces = [];
    let qualiRaces = [];
    try {
      resultsRaces = await fetchAllPages(
        `https://api.jolpi.ca/ergast/f1/drivers/${driverId}/results.json`,
        100
      );
      qualiRaces = await fetchAllPages(
        `https://api.jolpi.ca/ergast/f1/drivers/${driverId}/qualifying.json`,
        100
      );
    } catch {
      // Оставляем прошлые данные, если по пилоту ошибка API
      nextDrivers[code] = {
        careerGPs: prev.careerGPs ?? null,
        careerPoints: prev.careerPoints ?? null,
        wins: prev.wins ?? null,
        podiums: prev.podiums ?? null,
        poles: prev.poles ?? null,
        country: prev.country ?? '—',
        debut: prev.debut ?? '—',
      };
      continue;
    }

    const resAgg = buildCareerMapFromRaces(resultsRaces, 'results').get(code);
    const qualAgg = buildCareerMapFromRaces(qualiRaces, 'qualifying').get(code);

    const debutAuto =
      resAgg?.firstSeason && resAgg?.firstRaceName
        ? `${resAgg.firstSeason} ${resAgg.firstRaceName}`
        : null;

    nextDrivers[code] = {
      careerGPs: resAgg?.careerGPs ?? prev.careerGPs ?? null,
      careerPoints: resAgg?.careerPoints ?? prev.careerPoints ?? null,
      wins: resAgg?.wins ?? prev.wins ?? null,
      podiums: resAgg?.podiums ?? prev.podiums ?? null,
      poles: qualAgg?.poles ?? prev.poles ?? null,
      country: prev.country || resAgg?.nationality || '—',
      debut: prev.debut && prev.debut !== '—' ? prev.debut : debutAuto ?? '—',
    };
  }

  return {
    ...existingCareer,
    updatedAt: nowDate,
    source: 'jolpi.ca/ergast/f1 (career auto)',
    drivers: nextDrivers,
  };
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
