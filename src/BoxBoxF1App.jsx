import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Flag,
  Calendar,
  Trophy,
  BarChart3,
  Grid,
  X,
  CloudSun,
  CheckCircle2,
  Circle,
  Sparkles,
  Users,
  Layers,
  ArrowLeftRight,
} from 'lucide-react';
import { DRIVERS_2026 } from './data/drivers2026';
import DriverAvatar from './components/DriverAvatar';

/**
 * Ошибка-граница для безопасного рендера предпросмотра
 */
class PreviewErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Неизвестная ошибка рендера',
    };
  }

  componentDidCatch(error) {
    if (this.props.onError) {
      this.props.onError(error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-3xl bg-zinc-950 border border-rose-500/40 p-6 space-y-4">
            <div className="text-rose-400 font-black uppercase text-xs tracking-wider">
              Ошибка предпросмотра
            </div>
            <div className="text-sm text-zinc-200 font-mono break-words">
              {this.state.errorMessage}
            </div>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2 rounded-xl bg-white text-black font-bold text-xs"
            >
              Повторить рендер
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const TEAM_COLORS = {
  mercedes: '#00d2be',
  mclaren: '#ff8000',
  ferrari: '#e10600',
  redbull: '#3671c6',
  astonmartin: '#229971',
  alpine: '#0093cc',
  williams: '#64c4ff',
  racingbulls: '#6692ff',
  haas: '#b6babd',
  audi: '#e11d48',
  cadillac: '#eab308',
};

const DRIVERS = [
  {
    id: 'ant',
    name: 'Kimi Antonelli',
    code: 'ANT',
    number: 12,
    teamId: 'mercedes',
    teamName: 'Mercedes',
    flag: '🇮🇹',
    country: 'Italy',
    birthDate: '25 Aug 2006',
    debut: '2025 Australian GP',
    firstWin: '2026 Chinese GP',
    titles: 0,
    wins: 6,
    podiums: 11,
    poles: 6,
    dnfs: 1,
    careerGPs: 34,
    careerPoints: 354,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/A/ANDANT01_Andrea_Kimi_Antonelli/andant01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/mercedes.png',
  },
  {
    id: 'rus',
    name: 'George Russell',
    code: 'RUS',
    number: 63,
    teamId: 'mercedes',
    teamName: 'Mercedes',
    flag: '🇬🇧',
    country: 'United Kingdom',
    birthDate: '15 Feb 1998',
    debut: '2019 Australian GP',
    firstWin: '2022 São Paulo GP',
    titles: 0,
    wins: 7,
    podiums: 23,
    poles: 7,
    dnfs: 0,
    careerGPs: 152,
    careerPoints: 1020,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/G/GEORUS01_George_Russell/georus01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/mercedes.png',
  },
  {
    id: 'nor',
    name: 'Lando Norris',
    code: 'NOR',
    number: 4,
    teamId: 'mclaren',
    teamName: 'McLaren',
    flag: '🇬🇧',
    country: 'United Kingdom',
    birthDate: '13 Nov 1999',
    debut: '2019 Australian GP',
    firstWin: '2024 Miami GP',
    titles: 0,
    wins: 6,
    podiums: 32,
    poles: 10,
    dnfs: 1,
    careerGPs: 150,
    careerPoints: 1210,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LANNOR01_Lando_Norris/lannor01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/mclaren.png',
  },
  {
    id: 'pia',
    name: 'Oscar Piastri',
    code: 'PIA',
    number: 81,
    teamId: 'mclaren',
    teamName: 'McLaren',
    flag: '🇦🇺',
    country: 'Australia',
    birthDate: '06 Apr 2001',
    debut: '2023 Bahrain GP',
    firstWin: '2024 Hungarian GP',
    titles: 0,
    wins: 5,
    podiums: 16,
    poles: 4,
    dnfs: 1,
    careerGPs: 68,
    careerPoints: 615,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/O/OSCPIA01_Oscar_Piastri/oscpia01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/mclaren.png',
  },
  {
    id: 'lec',
    name: 'Charles Leclerc',
    code: 'LEC',
    number: 16,
    teamId: 'ferrari',
    teamName: 'Ferrari',
    flag: '🇲🇨',
    country: 'Monaco',
    birthDate: '16 Oct 1997',
    debut: '2018 Australian GP',
    firstWin: '2019 Belgian GP',
    titles: 0,
    wins: 9,
    podiums: 45,
    poles: 27,
    dnfs: 2,
    careerGPs: 171,
    careerPoints: 1580,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/C/CHALEC01_Charles_Leclerc/chalec01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/ferrari.png',
  },
  {
    id: 'ham',
    name: 'Lewis Hamilton',
    code: 'HAM',
    number: 44,
    teamId: 'ferrari',
    teamName: 'Ferrari',
    flag: '🇬🇧',
    country: 'United Kingdom',
    birthDate: '07 Jan 1985',
    debut: '2007 Australian GP',
    firstWin: '2007 Canadian GP',
    titles: 7,
    wins: 105,
    podiums: 204,
    poles: 104,
    dnfs: 1,
    careerGPs: 378,
    careerPoints: 4920,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/ferrari.png',
  },
  {
    id: 'ver',
    name: 'Max Verstappen',
    code: 'VER',
    number: 3,
    teamId: 'redbull',
    teamName: 'Red Bull Racing',
    flag: '🇳🇱',
    country: 'Netherlands',
    birthDate: '30 Sep 1997',
    debut: '2015 Australian GP',
    firstWin: '2016 Spanish GP',
    titles: 4,
    wins: 64,
    podiums: 114,
    poles: 41,
    dnfs: 1,
    careerGPs: 231,
    careerPoints: 3180,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/redbullracing.png',
  },
  {
    id: 'had',
    name: 'Isack Hadjar',
    code: 'HAD',
    number: 6,
    teamId: 'redbull',
    teamName: 'Red Bull Racing',
    flag: '🇫🇷',
    country: 'France',
    birthDate: '28 Sep 2004',
    debut: '2025 Australian GP',
    firstWin: '—',
    titles: 0,
    wins: 0,
    podiums: 2,
    poles: 0,
    dnfs: 2,
    careerGPs: 44,
    careerPoints: 148,
    photo: null,
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/redbullracing.png',
  },
  {
    id: 'alo',
    name: 'Fernando Alonso',
    code: 'ALO',
    number: 14,
    teamId: 'astonmartin',
    teamName: 'Aston Martin',
    flag: '🇪🇸',
    country: 'Spain',
    birthDate: '29 Jul 1981',
    debut: '2001 Australian GP',
    firstWin: '2003 Hungarian GP',
    titles: 2,
    wins: 32,
    podiums: 106,
    poles: 22,
    dnfs: 2,
    careerGPs: 424,
    careerPoints: 2390,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/F/FERALO01_Fernando_Alonso/feralo01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/astonmartin.png',
  },
  {
    id: 'sai',
    name: 'Carlos Sainz',
    code: 'SAI',
    number: 55,
    teamId: 'williams',
    teamName: 'Williams',
    flag: '🇪🇸',
    country: 'Spain',
    birthDate: '01 Sep 1994',
    debut: '2015 Australian GP',
    firstWin: '2022 British GP',
    titles: 0,
    wins: 4,
    podiums: 28,
    poles: 6,
    dnfs: 1,
    careerGPs: 228,
    careerPoints: 1365,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/C/CARSAI01_Carlos_Sainz/carsai01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/williams.png',
  },
  {
    id: 'law',
    name: 'Liam Lawson',
    code: 'LAW',
    number: 30,
    teamId: 'racingbulls',
    teamName: 'Racing Bulls',
    flag: '🇳🇿',
    country: 'New Zealand',
    birthDate: '11 Feb 2002',
    debut: '2023 Dutch GP',
    firstWin: '—',
    titles: 0,
    wins: 0,
    podiums: 0,
    poles: 0,
    dnfs: 2,
    careerGPs: 55,
    careerPoints: 96,
    photo:
      'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LIALAW01_Liam_Lawson/lialaw01.png',
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/rb.png',
  },
  {
    id: 'lin',
    name: 'Arvid Lindblad',
    code: 'LIN',
    number: 41,
    teamId: 'racingbulls',
    teamName: 'Racing Bulls',
    flag: '🇬🇧',
    country: 'United Kingdom',
    birthDate: '08 Aug 2007',
    debut: '2026 Australian GP',
    firstWin: '—',
    titles: 0,
    wins: 0,
    podiums: 0,
    poles: 0,
    dnfs: 3,
    careerGPs: 22,
    careerPoints: 28,
    photo: null,
    car:
      'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/rb.png',
  },
];

const TEAMS = [
  {
    id: 'mercedes',
    name: 'Mercedes',
    code: 'MER',
    chassis: 'F1 W17',
    powerUnit: 'Mercedes',
    principal: 'Toto Wolff',
    drivers: 'RUS · ANT',
    debut: '1954 French GP',
    constructorsTitles: 9,
    driversTitles: 10,
    base: 'Brackley, UK',
    careerGPs: 352,
    careerPoints: 8895,
    wins: 135,
    podiums: 222,
    poles: 149,
    fastestLaps: 117,
  },
  {
    id: 'mclaren',
    name: 'McLaren',
    code: 'MCL',
    chassis: 'MCL40',
    powerUnit: 'Mercedes',
    principal: 'Andrea Stella',
    drivers: 'NOR · PIA',
    debut: '1966 Monaco GP',
    constructorsTitles: 9,
    driversTitles: 12,
    base: 'Woking, UK',
    careerGPs: 980,
    careerPoints: 7120,
    wins: 192,
    podiums: 525,
    poles: 168,
    fastestLaps: 175,
  },
  {
    id: 'ferrari',
    name: 'Ferrari',
    code: 'FER',
    chassis: 'SF-26',
    powerUnit: 'Ferrari',
    principal: 'Fred Vasseur',
    drivers: 'LEC · HAM',
    debut: '1950 Monaco GP',
    constructorsTitles: 16,
    driversTitles: 15,
    base: 'Maranello, IT',
    careerGPs: 1110,
    careerPoints: 9980,
    wins: 249,
    podiums: 830,
    poles: 254,
    fastestLaps: 263,
  },
  {
    id: 'redbull',
    name: 'Red Bull Racing',
    code: 'RBR',
    chassis: 'RB22',
    powerUnit: 'Red Bull Ford',
    principal: 'Christian Horner',
    drivers: 'VER · HAD',
    debut: '2005 Australian GP',
    constructorsTitles: 6,
    driversTitles: 8,
    base: 'Milton Keynes, UK',
    careerGPs: 410,
    careerPoints: 8050,
    wins: 124,
    podiums: 290,
    poles: 105,
    fastestLaps: 99,
  },
  {
    id: 'racingbulls',
    name: 'Racing Bulls',
    code: 'VCARB',
    chassis: 'VCARB 03',
    powerUnit: 'Red Bull Ford',
    principal: 'Laurent Mekies',
    drivers: 'LAW · LIN',
    debut: '2006 Australian GP',
    constructorsTitles: 0,
    driversTitles: 0,
    base: 'Faenza, IT',
    careerGPs: 390,
    careerPoints: 710,
    wins: 2,
    podiums: 5,
    poles: 1,
    fastestLaps: 4,
  },
  {
    id: 'astonmartin',
    name: 'Aston Martin',
    code: 'AMR',
    chassis: 'AMR26',
    powerUnit: 'Honda',
    principal: 'Andy Cowell',
    drivers: 'ALO · STR',
    debut: '2018 Australian GP',
    constructorsTitles: 0,
    driversTitles: 0,
    base: 'Silverstone, UK',
    careerGPs: 165,
    careerPoints: 1090,
    wins: 0,
    podiums: 9,
    poles: 0,
    fastestLaps: 3,
  },
  {
    id: 'williams',
    name: 'Williams',
    code: 'WIL',
    chassis: 'FW48',
    powerUnit: 'Mercedes',
    principal: 'James Vowles',
    drivers: 'SAI · ALB',
    debut: '1977 Spanish GP',
    constructorsTitles: 9,
    driversTitles: 7,
    base: 'Grove, UK',
    careerGPs: 865,
    careerPoints: 3650,
    wins: 114,
    podiums: 313,
    poles: 128,
    fastestLaps: 133,
  },
];

const TRACKS = [
  {
    round: 1,
    code: 'AUS',
    name: 'Australian GP',
    circuit: 'Albert Park Circuit',
    dates: '06–08 мар.',
    completed: true,
    laps: 58,
    turns: 14,
    lengthKm: '5,278',
    maxSpeed: '334,0',
    elevation: '10,40',
    color: '#10b981',
    layoutPath:
      'M 22 68 C 14 48, 34 22, 66 24 C 92 26, 104 42, 126 30 C 146 19, 166 34, 160 58 C 154 80, 128 88, 104 76 C 84 66, 68 88, 42 84 C 30 82, 26 76, 22 68 Z',
    drsPath: 'M 104 26 L 138 24 M 48 84 L 106 84',
    sectors: [
      { label: 'S1', detail: 'T1–T6 · Шикана' },
      { label: 'S2', detail: 'T7–T10 · DRS' },
      { label: 'S3', detail: 'T11–T14 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт 04:30', status: 'done' },
      { session: 'Quali', time: 'Сб 08:00', status: 'done' },
      { session: 'Race', time: 'Вс 07:00', status: 'done' },
    ],
    weather: '24°C · Солнечно · 0% дождь',
    stints: ['M → H (22 л.)', 'S → M → H (2-stop)'],
    winner: 'ANT',
    podium: ['ANT', 'RUS', 'NOR'],
    pole: 'RUS',
    telemetry: {
      speedA: [295, 318, 220, 326, 175, 334, 240, 312],
      speedB: [292, 312, 228, 321, 182, 329, 236, 308],
      throttleA: [100, 95, 40, 100, 25, 100, 65, 92],
      brakeA: [0, 0, 80, 0, 95, 0, 45, 0],
    },
  },
  {
    round: 2,
    code: 'CHN',
    name: 'Chinese GP',
    circuit: 'Shanghai International Circuit',
    dates: '13–15 мар.',
    completed: true,
    laps: 56,
    turns: 16,
    lengthKm: '5,451',
    maxSpeed: '338,5',
    elevation: '14,20',
    color: '#f59e0b',
    layoutPath:
      'M 24 72 C 18 44, 48 20, 82 22 C 118 24, 152 20, 162 42 C 170 60, 148 72, 126 62 C 102 52, 92 84, 62 86 C 40 87, 29 82, 24 72 Z',
    drsPath: 'M 86 22 L 154 24 M 45 86 L 112 84',
    sectors: [
      { label: 'S1', detail: 'T1–T4 · Улитка' },
      { label: 'S2', detail: 'T5–T13 · Связки' },
      { label: 'S3', detail: 'T14–T16 · DRS' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт 06:30', status: 'done' },
      { session: 'Quali', time: 'Сб 10:00', status: 'done' },
      { session: 'Race', time: 'Вс 09:00', status: 'done' },
    ],
    weather: '21°C · Облачно · 10% дождь',
    stints: ['M → H (28 л.)', 'S → H (30 л.)'],
    winner: 'ANT',
    podium: ['ANT', 'LEC', 'PIA'],
    pole: 'ANT',
    telemetry: {
      speedA: [302, 328, 195, 338, 160, 324, 255, 319],
      speedB: [298, 321, 204, 332, 168, 320, 250, 314],
      throttleA: [100, 98, 35, 100, 18, 96, 72, 95],
      brakeA: [0, 0, 88, 0, 100, 0, 30, 0],
    },
  },
  {
    round: 3,
    code: 'JPN',
    name: 'Japanese GP',
    circuit: 'Suzuka Circuit',
    dates: '27–29 мар.',
    completed: true,
    laps: 53,
    turns: 18,
    lengthKm: '5,807',
    maxSpeed: '331,2',
    elevation: '42,60',
    color: '#ec4899',
    layoutPath:
      'M 20 62 C 30 30, 62 20, 96 36 C 118 46, 136 22, 158 34 C 172 42, 164 68, 136 68 C 114 68, 108 54, 88 64 C 66 75, 48 92, 24 84 Z',
    drsPath: 'M 32 84 L 138 84',
    sectors: [
      { label: 'S1', detail: 'T1–T7 · Esses' },
      { label: 'S2', detail: 'T8–T14 · Degner' },
      { label: 'S3', detail: 'T15–T18 · 130R' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт 05:30', status: 'done' },
      { session: 'Quali', time: 'Сб 09:00', status: 'done' },
      { session: 'Race', time: 'Вс 08:00', status: 'done' },
    ],
    weather: '19°C · Переменно · 25% дождь',
    stints: ['S → M → H (2-stop)', 'M → H (26 л.)'],
    winner: 'VER',
    podium: ['VER', 'ANT', 'RUS'],
    pole: 'VER',
    telemetry: {
      speedA: [288, 305, 255, 315, 210, 331, 260, 304],
      speedB: [284, 301, 249, 312, 206, 327, 256, 299],
      throttleA: [95, 88, 70, 96, 52, 100, 78, 90],
      brakeA: [0, 10, 35, 0, 62, 0, 22, 5],
    },
  },
  {
    round: 21,
    code: 'LVG',
    name: 'Las Vegas GP',
    circuit: 'Las Vegas Strip Circuit',
    dates: '20–22 нояб.',
    completed: false,
    laps: 50,
    turns: 17,
    lengthKm: '6,201',
    maxSpeed: '346,0',
    elevation: '16,90',
    color: '#a855f7',
    layoutPath:
      'M 28 20 L 154 20 L 158 58 L 122 64 L 118 90 L 34 90 L 30 52 L 62 46 Z',
    drsPath: 'M 154 20 L 158 58 M 34 90 L 30 52',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · Strip DRS' },
      { label: 'S2', detail: 'T6–T12 · Sphere' },
      { label: 'S3', detail: 'T13–T17 · Прямая' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт 03:30', status: 'live' },
      { session: 'Quali', time: 'Сб 07:00', status: 'next' },
      { session: 'Race', time: 'Вс 07:00', status: 'next' },
    ],
    weather: '13°C · Ясно · 0% дождь',
    stints: ['M → H (25 л.)', 'H → M (24 л.)'],
    winner: '—',
    podium: ['RUS', 'VER', 'LEC'],
    pole: 'RUS',
    telemetry: {
      speedA: [315, 344, 150, 346, 175, 339, 210, 335],
      speedB: [310, 338, 158, 341, 180, 334, 205, 330],
      throttleA: [100, 100, 15, 100, 22, 100, 48, 98],
      brakeA: [0, 0, 100, 0, 92, 0, 60, 0],
    },
  },
  {
    round: 22,
    code: 'QAT',
    name: 'Qatar GP',
    circuit: 'Lusail International Circuit',
    dates: '27–29 нояб.',
    completed: false,
    laps: 57,
    turns: 16,
    lengthKm: '5,419',
    maxSpeed: '336,4',
    elevation: '12,10',
    color: '#9f1239',
    layoutPath:
      'M 26 78 L 146 78 C 164 78, 168 50, 146 38 C 122 25, 108 52, 86 44 C 62 35, 52 20, 32 32 C 18 42, 16 68, 26 78 Z',
    drsPath: 'M 26 78 L 146 78',
    sectors: [
      { label: 'S1', detail: 'T1–T6 · Главная DRS' },
      { label: 'S2', detail: 'T7–T11 · Быстрые' },
      { label: 'S3', detail: 'T12–T16 · Финиш' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Сб 17:00', status: 'next' },
      { session: 'Quali', time: 'Сб 21:00', status: 'next' },
      { session: 'Race', time: 'Вс 19:00', status: 'next' },
    ],
    weather: '26°C · Сухо · 0% дождь',
    stints: ['S → M → M (2-stop)', 'M → H (29 л.)'],
    winner: '—',
    podium: ['PIA', 'NOR', 'ANT'],
    pole: 'PIA',
    telemetry: {
      speedA: [305, 326, 245, 336, 220, 330, 270, 322],
      speedB: [301, 322, 240, 331, 216, 325, 265, 317],
      throttleA: [100, 96, 68, 100, 55, 98, 82, 95],
      brakeA: [0, 0, 38, 0, 54, 0, 18, 0],
    },
  },
  {
    round: 23,
    code: 'ABU',
    name: 'Abu Dhabi GP',
    circuit: 'Yas Marina Circuit',
    dates: '04–06 дек.',
    completed: false,
    laps: 58,
    turns: 16,
    lengthKm: '5,281',
    maxSpeed: '339,8',
    elevation: '8,50',
    color: '#06b6d4',
    layoutPath:
      'M 24 68 L 138 68 C 158 68, 164 46, 144 36 L 106 36 L 94 20 L 44 20 C 26 20, 18 44, 24 68 Z',
    drsPath: 'M 38 68 L 134 68 M 52 20 L 92 20',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · Шпилька' },
      { label: 'S2', detail: 'T6–T9 · DRS' },
      { label: 'S3', detail: 'T10–T16 · Отель' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт 12:30', status: 'next' },
      { session: 'Quali', time: 'Сб 17:00', status: 'next' },
      { session: 'Race', time: 'Вс 16:00', status: 'next' },
    ],
    weather: '25°C · Вечер · 0% дождь',
    stints: ['M → H (30 л.)', 'S → H (32 л.)'],
    winner: '—',
    podium: ['LEC', 'NOR', 'RUS'],
    pole: 'LEC',
    telemetry: {
      speedA: [308, 335, 185, 340, 168, 328, 232, 325],
      speedB: [304, 330, 192, 334, 174, 323, 228, 320],
      throttleA: [100, 99, 28, 100, 20, 97, 60, 96],
      brakeA: [0, 0, 84, 0, 96, 0, 46, 0],
    },
  },
];

const SEASON_POINTS = {
  ant: 204,
  rus: 192,
  nor: 178,
  lec: 165,
  ver: 158,
  pia: 149,
  ham: 122,
  had: 88,
  sai: 64,
  alo: 52,
  law: 41,
  lin: 28,
};

const TEAM_POINTS = {
  mercedes: 736,
  mclaren: 580,
  ferrari: 512,
  redbull: 446,
  williams: 134,
  astonmartin: 98,
  racingbulls: 69,
};

const MATRIX_POSITIONS = {
  ant: [1, 1, 2, 2, 1, 3],
  rus: [2, 4, 3, 1, 4, 3],
  nor: [3, 5, 4, 4, 2, 2],
  lec: [4, 2, 5, 3, 5, 1],
  ver: [5, 6, 1, 2, 6, 4],
  pia: [6, 3, 6, 5, 1, 5],
  ham: [7, 7, 7, 6, 7, 6],
  had: [8, 8, 8, 7, 8, 7],
  sai: [9, 9, 9, 8, 9, 8],
  alo: [10, 10, 10, 9, 10, 9],
  law: [11, 12, 11, 11, 11, 12],
  lin: [13, 14, 15, 13, 14, 15],
};

const BINGO_ITEMS = [
  'Safety Car до 10 круга',
  'Пит-стоп < 2.1с',
  'Обгон в последнем повороте',
  'VSC из-за обломков',
  'Быстрейший круг на последнем круге',
  'Андеркат сработал на 100%',
  'Радио-спор в боксах',
  'Подиум вне топ-3 команд',
  'Штраф +5 сек за треклимиты',
];

const FRIENDS_PICKS = [
  { name: 'Аня', pick: 'ANT', pole: 'RUS', pts: 184 },
  { name: 'Макс', pick: 'NOR', pole: 'NOR', pts: 171 },
  { name: 'Лера', pick: 'LEC', pole: 'LEC', pts: 166 },
];

function SafeImage({ src, alt, className, fallback }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return fallback || null;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function DriverPortraitVisual({ driver, accent = '#10b981', compact = false }) {
  const code = driver?.code || 'F1';
  const number = driver?.number || '';

  return (
    <SafeImage
      src={driver?.photo}
      alt={driver?.name || code}
      className={
        compact
          ? 'w-9 h-9 rounded-xl object-cover object-top bg-zinc-900 border border-white/15 shrink-0'
          : 'w-28 h-36 object-cover object-top rounded-2xl border border-white/20 bg-zinc-900 shrink-0'
      }
      fallback={
        <div
          className={
            compact
              ? 'w-9 h-9 rounded-xl border border-white/20 flex items-center justify-center text-[10px] font-black text-white shrink-0'
              : 'w-28 h-36 rounded-2xl border border-white/20 p-3 flex flex-col justify-between text-white shrink-0'
          }
          style={{
            background: `linear-gradient(155deg, ${accent}dd 0%, #18181b 65%, #09090b 100%)`,
          }}
        >
          {!compact && (
            <div className="flex items-center justify-between text-[10px] font-black opacity-85">
              <span>F1</span>
              <span>#{number}</span>
            </div>
          )}
          <div className={compact ? 'leading-none' : 'text-center'}>
            <div className={compact ? 'text-[10px]' : 'text-2xl font-black tracking-tight'}>
              {code}
            </div>
            {!compact && (
              <div className="text-[10px] text-white/75 truncate mt-0.5">
                {driver?.name}
              </div>
            )}
          </div>
          {!compact && <div className="h-1.5 rounded-full bg-white/70" />}
        </div>
      }
    />
  );
}

function TeamCarVisual({ team, accent = '#00d2be', compact = false }) {
  const chassis = team?.chassis || 'F1';
  const driverCar = DRIVERS.find((d) => d.teamId === team?.id)?.car;

  return (
    <SafeImage
      src={driverCar}
      alt={team?.name || chassis}
      className={
        compact
          ? 'w-14 h-9 object-contain rounded-xl bg-zinc-950 border border-white/15 px-1 shrink-0'
          : 'w-28 h-36 object-contain rounded-2xl border border-white/20 bg-zinc-950 p-2 shrink-0'
      }
      fallback={
        <div
          className={
            compact
              ? 'w-14 h-9 rounded-xl border border-white/20 px-1.5 flex items-center justify-center relative overflow-hidden shrink-0'
              : 'w-28 h-36 rounded-2xl border border-white/20 p-2.5 flex flex-col justify-between relative overflow-hidden shrink-0'
          }
          style={{
            background: `linear-gradient(135deg, ${accent}55 0%, #09090b 85%)`,
          }}
        >
          {!compact && (
            <div className="flex items-center justify-between text-[9px] font-black text-white/85">
              <span>{team?.code || 'F1'}</span>
              <span>{chassis}</span>
            </div>
          )}
          <div className="text-[10px] font-black text-white tracking-wider truncate">
            {chassis}
          </div>
          {!compact && (
            <div className="text-[10px] font-bold text-white/75 truncate">
              {team?.name}
            </div>
          )}
        </div>
      }
    />
  );
}

function Track3DExtruded({ track, size = 'md' }) {
  const heightClass = size === 'lg' ? 'h-48' : 'h-28';
  const mainPath =
    track.layoutPath ||
    'M 28 76 C 18 42, 48 18, 86 24 C 118 29, 134 16, 152 34 C 166 48, 154 84, 122 86 C 98 88, 88 64, 66 70 C 48 75, 38 92, 28 76 Z';
  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl border border-white/15 overflow-hidden flex items-center justify-between px-4`}
      style={{
        background: `radial-gradient(circle at 75% 25%, ${track.color}66 0%, #18181b 55%, #09090b 100%)`,
      }}
    >
      <div className="space-y-1.5 z-10 max-w-[52%]">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-black/60 border border-white/15 text-[10px] font-black uppercase text-white">
          <Flag className="w-3 h-3" style={{ color: track.color }} />
          {track.code} · R{track.round}
        </div>
        <div className="text-sm font-black text-white leading-tight">
          {track.circuit}
        </div>
        <div className="text-[11px] text-white/75">
          {track.lengthKm} км · {track.turns} пов. · {track.laps} кр.
        </div>
        <div className="flex flex-wrap gap-1 pt-0.5">
          {(track.sectors || []).map((sec) => (
            <span
              key={sec.label}
              className="px-1.5 py-0.5 rounded-md bg-black/65 border border-cyan-400/40 text-[9px] font-black text-cyan-200"
            >
              {sec.label}
            </span>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 184 110"
        className={size === 'lg' ? 'w-48 h-36 shrink-0' : 'w-32 h-24 shrink-0'}
        aria-label={`Схема ${track.name}`}
      >
        <path
          d={mainPath}
          fill="none"
          stroke="#000000"
          strokeWidth="13"
          strokeLinejoin="round"
          transform="translate(0, 6)"
          opacity="0.6"
        />
        <path
          d={mainPath}
          fill="none"
          stroke={track.color}
          strokeWidth="8.5"
          strokeLinejoin="round"
        />
        {track.drsPath && (
          <path
            d={track.drsPath}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
}

function TelemetryChart({ label, seriesA, seriesB, colorA, colorB, codeA, codeB }) {
  const maxVal = Math.max(...seriesA, ...seriesB, 1);
  return (
    <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-zinc-200">{label}</span>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="flex items-center gap-1" style={{ color: colorA }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colorA }} />
            {codeA}
          </span>
          <span className="flex items-center gap-1" style={{ color: colorB }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colorB }} />
            {codeB}
          </span>
        </div>
      </div>
      <div className="h-28 flex items-end gap-1.5 pt-2">
        {seriesA.map((valA, i) => {
          const valB = seriesB[i] || 0;
          const hA = Math.max(10, Math.round((valA / maxVal) * 100));
          const hB = Math.max(10, Math.round((valB / maxVal) * 100));
          return (
            <div key={i} className="flex-1 h-full flex items-end gap-0.5">
              <div
                className="flex-1 rounded-t-md transition-all"
                style={{ height: `${hA}%`, backgroundColor: colorA }}
                title={`${codeA}: ${valA}`}
              />
              <div
                className="flex-1 rounded-t-md transition-all opacity-80"
                style={{ height: `${hB}%`, backgroundColor: colorB }}
                title={`${codeB}: ${valB}`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getMatrixCellStyle(pos) {
  if (pos === 1) {
    return 'bg-amber-400 text-black font-black border-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.35)]';
  }
  if (pos === 2) {
    return 'bg-zinc-200 text-black font-black border-white';
  }
  if (pos === 3) {
    return 'bg-amber-700 text-white font-black border-amber-500';
  }
  if (pos >= 4 && pos <= 10) {
    return 'bg-emerald-500/25 text-emerald-300 font-bold border-emerald-400/40';
  }
  return 'bg-zinc-900/70 text-zinc-400 border-zinc-800';
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [calendarMode, setCalendarMode] = useState('upcoming');
  const [standingsTab, setStandingsTab] = useState('drivers');
  const [selectedTrackRound, setSelectedTrackRound] = useState(null);
  const [trackModalTab, setTrackModalTab] = useState('overview');
  const [selectedDriverId, setSelectedDriverId] = useState(null);
  const [driverModalScope, setDriverModalScope] = useState('season');
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [teamModalScope, setTeamModalScope] = useState('season');
  const [compareA, setCompareA] = useState('ant');
  const [compareB, setCompareB] = useState('nor');
  const [pickemWinner, setPickemWinner] = useState('ant');
  const [pickemPole, setPickemPole] = useState('rus');
  const [bingoChecked, setBingoChecked] = useState([0, 2]);
  const [activeWidgetIdx, setActiveWidgetIdx] = useState(0);
  const [widgetTopMode, setWidgetTopMode] = useState('drivers');
  const [themeMode, setThemeMode] = useState('neon');
  const [secondsLeft, setSecondsLeft] = useState(2 * 86400 + 5 * 3600 + 34 * 60 + 19);

  const carouselRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const upcomingTracks = useMemo(() => TRACKS.filter((t) => !t.completed), []);
  const pastTracks = useMemo(() => TRACKS.filter((t) => t.completed), []);
  const nextTrack = upcomingTracks[0] || TRACKS[0];

  const driverStandings = useMemo(
    () =>
      [...DRIVERS]
        .map((d) => ({ ...d, points: SEASON_POINTS[d.id] || 0 }))
        .sort((a, b) => b.points - a.points),
    []
  );

  const teamStandings = useMemo(
    () =>
      [...TEAMS]
        .map((t) => ({ ...t, points: TEAM_POINTS[t.id] || 0 }))
        .sort((a, b) => b.points - a.points),
    []
  );

  const favoriteSlides = useMemo(() => {
    const favDrivers = [
      DRIVERS.find((d) => d.id === 'ant') || DRIVERS[0],
      DRIVERS.find((d) => d.id === 'nor') || DRIVERS[1],
    ];
    const favTeam = TEAMS[0];
    return [
      { kind: 'driver', item: favDrivers[0] },
      { kind: 'driver', item: favDrivers[1] },
      { kind: 'team', item: favTeam },
    ];
  }, []);

  const selectedTrack = useMemo(
    () => TRACKS.find((t) => t.round === selectedTrackRound) || null,
    [selectedTrackRound]
  );

  const selectedDriver = useMemo(
    () => DRIVERS.find((d) => d.id === selectedDriverId) || null,
    [selectedDriverId]
  );

  const selectedTeam = useMemo(
    () => TEAMS.find((t) => t.id === selectedTeamId) || null,
    [selectedTeamId]
  );

  const driverA = DRIVERS.find((d) => d.id === compareA) || DRIVERS[0];
  const driverB = DRIVERS.find((d) => d.id === compareB) || DRIVERS[1];

  const toggleBingo = (idx) => {
    setBingoChecked((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  return (
    <PreviewErrorBoundary>
      <div
        className={`min-h-screen text-white pb-24 selection:bg-emerald-400 selection:text-black ${
          themeMode === 'pitwall'
            ? 'bg-gradient-to-b from-slate-950 via-zinc-950 to-black'
            : 'bg-black'
        }`}
      >
        <header className="sticky top-0 z-30 backdrop-blur-xl bg-black/80 border-b border-white/10 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-500 text-black flex items-center justify-center font-black text-xs shadow">
              AH
            </div>
            <div>
              <div className="text-sm font-black tracking-tight leading-none">
                Apex Hunter
              </div>
              <div className="text-[10px] text-zinc-400">
                F1 Season 2026 · {themeMode === 'pitwall' ? 'Pitwall' : 'Neon'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setThemeMode((prev) => (prev === 'neon' ? 'pitwall' : 'neon'))
              }
              className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold text-zinc-200 hover:bg-white/15 transition"
            >
              {themeMode === 'neon' ? 'Pitwall' : 'Neon'}
            </button>
            <div className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-bold text-emerald-300">
              {nextTrack.code} · R{nextTrack.round}
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 pt-4 space-y-5">
          {activeTab === 'home' && (
            <div className="space-y-5">
              <section className="space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-black uppercase tracking-wider text-zinc-400">
                    Избранное · Свайп
                  </h2>
                  <span className="text-[10px] text-zinc-500">2 пилота + 1 команда</span>
                </div>
                <div
                  ref={carouselRef}
                  className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1"
                >
                  {favoriteSlides.map((slide) => {
                    if (slide.kind === 'driver') {
                      const d = slide.item;
                      const accent = TEAM_COLORS[d.teamId] || '#10b981';
                      const rank =
                        driverStandings.findIndex((x) => x.id === d.id) + 1;
                      return (
                        <button
                          key={`fav-d-${d.id}`}
                          type="button"
                          onClick={() => {
                            setSelectedDriverId(d.id);
                            setDriverModalScope('season');
                          }}
                          className="snap-start shrink-0 w-[86%] sm:w-[320px] rounded-3xl border border-white/15 p-4 text-left flex items-center justify-between gap-3 relative overflow-hidden"
                          style={{
                            background: `linear-gradient(135deg, ${accent}55 0%, #18181b 55%, #09090b 100%)`,
                          }}
                        >
                          <div className="space-y-1.5 min-w-0">
                            <div className="text-[10px] font-black uppercase tracking-wider text-white/80">
                              P{rank} · {d.teamName}
                            </div>
                            <div className="text-xl font-black truncate">{d.name}</div>
                            <div className="text-xs text-white/75">
                              {d.flag} #{d.number} · {SEASON_POINTS[d.id] || 0} ПТС
                            </div>
                          </div>
                          <DriverPortraitVisual driver={d} accent={accent} />
                        </button>
                      );
                    }

                    const tm = slide.item;
                    const accent = TEAM_COLORS[tm.id] || '#00d2be';
                    const rank =
                      teamStandings.findIndex((x) => x.id === tm.id) + 1;
                    return (
                      <button
                        key={`fav-t-${tm.id}`}
                        type="button"
                        onClick={() => {
                          setSelectedTeamId(tm.id);
                          setTeamModalScope('season');
                        }}
                        className="snap-start shrink-0 w-[86%] sm:w-[320px] rounded-3xl border border-white/15 p-4 text-left flex items-center justify-between gap-3 relative overflow-hidden"
                        style={{
                          background: `linear-gradient(135deg, ${accent}55 0%, #18181b 55%, #09090b 100%)`,
                        }}
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="text-[10px] font-black uppercase tracking-wider text-white/80">
                            P{rank} · {tm.chassis}
                          </div>
                          <div className="text-xl font-black truncate">{tm.name}</div>
                          <div className="text-xs text-white/75">
                            {tm.drivers} · {TEAM_POINTS[tm.id] || 0} ПТС
                          </div>
                        </div>
                        <TeamCarVisual team={tm} accent={accent} />
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Bright Live Tracking Card */}
              <section className="rounded-3xl bg-gradient-to-br from-emerald-500/30 via-cyan-500/20 to-zinc-950 border border-emerald-400/50 p-4 space-y-3 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-200">
                      Live Tracking · {nextTrack.name}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-black text-white">
                    {String(days).padStart(2, '0')}d {String(hours).padStart(2, '0')}h{' '}
                    {String(mins).padStart(2, '0')}m {String(secs).padStart(2, '0')}s
                  </span>
                </div>
                <Track3DExtruded track={nextTrack} size="md" />
              </section>

              {/* Bright Pick'em Card + Friends Mini-League */}
              <section className="rounded-3xl bg-gradient-to-br from-amber-500/25 via-rose-500/15 to-zinc-950 border border-amber-400/40 p-4 space-y-3.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <h3 className="text-sm font-black uppercase tracking-wider text-amber-200">
                      Pick’em · {nextTrack.code}
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-amber-300">
                    Победа: {DRIVERS.find((d) => d.id === pickemWinner)?.code} · Поул:{' '}
                    {DRIVERS.find((d) => d.id === pickemPole)?.code}
                  </span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {DRIVERS.slice(0, 6).map((d) => {
                    const active = pickemWinner === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setPickemWinner(d.id)}
                        className={`rounded-2xl px-2.5 py-2 text-xs font-black border transition ${
                          active
                            ? 'bg-amber-300 text-black border-amber-100 shadow-[0_0_16px_rgba(252,211,77,0.45)]'
                            : 'bg-black/50 text-zinc-200 border-white/10 hover:border-white/30'
                        }`}
                      >
                        {d.code}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2 flex-wrap text-[11px]">
                  <span className="text-amber-200/80 font-bold">Поул:</span>
                  {['rus', 'ant', 'nor', 'lec'].map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPickemPole(id)}
                      className={`px-2.5 py-1 rounded-xl font-black border ${
                        pickemPole === id
                          ? 'bg-cyan-300 text-black border-cyan-100'
                          : 'bg-black/50 text-zinc-300 border-white/10'
                      }`}
                    >
                      {id.toUpperCase()}
                    </button>
                  ))}
                </div>
                <div className="pt-2 border-t border-white/10 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-black text-zinc-300">
                    <Users className="w-3.5 h-3.5 text-amber-300" />
                    Очки друзей
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {FRIENDS_PICKS.map((fr) => (
                      <div
                        key={fr.name}
                        className="rounded-2xl bg-black/55 border border-white/10 px-3 py-2"
                      >
                        <div className="font-black text-white">{fr.name}</div>
                        <div className="text-[10px] text-zinc-400">
                          {fr.pick} · {fr.pts} pts
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Live Weekend Timeline */}
              <section className="rounded-3xl bg-zinc-950 border border-white/10 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-zinc-300">
                    Таймлайн уикенда · {nextTrack.name}
                  </span>
                  <span className="text-[10px] text-cyan-300 font-bold">
                    DRS зоны подсвечены
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {(nextTrack.schedule || []).map((item) => (
                    <div
                      key={item.session}
                      className={`rounded-2xl p-2.5 border ${
                        item.status === 'live'
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                          : 'bg-zinc-900/80 border-white/10 text-zinc-300'
                      }`}
                    >
                      <div className="font-black">{item.session}</div>
                      <div className="text-[10px] text-zinc-400">{item.time}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCalendarMode('upcoming')}
                  className={`flex-1 py-2.5 rounded-2xl text-xs font-black border transition ${
                    calendarMode === 'upcoming'
                      ? 'bg-white text-black border-white'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                  }`}
                >
                  Предстоящие ({upcomingTracks.length})
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarMode('past')}
                  className={`flex-1 py-2.5 rounded-2xl text-xs font-black border transition ${
                    calendarMode === 'past'
                      ? 'bg-white text-black border-white'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                  }`}
                >
                  Прошедшие ({pastTracks.length})
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(calendarMode === 'upcoming' ? upcomingTracks : pastTracks).map(
                  (tr) => (
                    <button
                      key={tr.round}
                      type="button"
                      onClick={() => {
                        setSelectedTrackRound(tr.round);
                        setTrackModalTab('overview');
                      }}
                      className="text-left rounded-3xl bg-zinc-950 border border-zinc-800 hover:border-white/30 p-3.5 space-y-2.5 transition"
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-black">
                          R{tr.round} · {tr.name}
                        </div>
                        <span className="text-[11px] text-zinc-400">{tr.dates}</span>
                      </div>
                      <Track3DExtruded track={tr} size="md" />
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {activeTab === 'standings' && (
            <div className="space-y-4">
              <div className="flex gap-2">
                {[
                  { id: 'drivers', label: 'Личный зачёт' },
                  { id: 'constructors', label: 'Кубок конструкторов' },
                  { id: 'matrix', label: 'Матрица позиций' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStandingsTab(tab.id)}
                    className={`flex-1 py-2.5 rounded-2xl text-xs font-black border transition ${
                      standingsTab === tab.id
                        ? 'bg-white text-black border-white'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {standingsTab === 'drivers' && (
                <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-3 space-y-2">
                  {driverStandings.map((d, idx) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setSelectedDriverId(d.id);
                        setDriverModalScope('season');
                      }}
                      className="w-full text-left flex items-center justify-between py-2 px-3 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900 transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-black text-zinc-400 w-5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <DriverPortraitVisual
                          driver={d}
                          accent={TEAM_COLORS[d.teamId] || '#10b981'}
                          compact
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">{d.name}</div>
                          <div className="text-[10px] text-zinc-400">
                            {d.flag} #{d.number} · {d.teamName}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm font-black">{d.points} pts</div>
                    </button>
                  ))}
                </div>
              )}

              {standingsTab === 'constructors' && (
                <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-3 space-y-2">
                  {teamStandings.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setSelectedTeamId(t.id);
                        setTeamModalScope('season');
                      }}
                      className="w-full text-left flex items-center justify-between py-2 px-3 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900 transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-black text-zinc-400 w-5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <TeamCarVisual
                          team={t}
                          accent={TEAM_COLORS[t.id] || '#00d2be'}
                          compact
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">{t.name}</div>
                          <div className="text-[10px] text-zinc-400">
                            {t.chassis} · {t.drivers}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm font-black">{t.points} pts</div>
                    </button>
                  ))}
                </div>
              )}

              {standingsTab === 'matrix' && (
                <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-3 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-400">
                        <th className="py-2 pr-3 sticky left-0 bg-zinc-950">Пилот</th>
                        {TRACKS.map((tr) => (
                          <th key={tr.round} className="py-2 px-2 text-center font-black">
                            {tr.code}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {driverStandings.map((d) => {
                        const row = MATRIX_POSITIONS[d.id] || [11, 12, 13, 14, 15, 16];
                        return (
                          <tr key={d.id} className="border-b border-zinc-900/80">
                            <td className="py-2 pr-3 font-bold sticky left-0 bg-zinc-950 whitespace-nowrap">
                              {d.code}
                            </td>
                            {row.map((pos, i) => (
                              <td key={i} className="py-1.5 px-1 text-center">
                                <span
                                  className={`inline-flex items-center justify-center w-7 h-7 rounded-lg border text-[11px] ${getMatrixCellStyle(
                                    pos
                                  )}`}
                                >
                                  P{pos}
                                </span>
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'bingo' && (
            <div className="space-y-4">
              <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black">Race Bingo</h2>
                  <p className="text-xs text-zinc-400">
                    Отмечай события по ходу Гран-при
                  </p>
                </div>
                <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-black">
                  {bingoChecked.length} / {BINGO_ITEMS.length}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {BINGO_ITEMS.map((text, idx) => {
                  const checked = bingoChecked.includes(idx);
                  return (
                    <button
                      key={text}
                      type="button"
                      onClick={() => toggleBingo(idx)}
                      className={`rounded-2xl p-3 min-h-[104px] border text-left flex flex-col justify-between transition ${
                        checked
                          ? 'bg-emerald-500/20 border-emerald-400 text-white'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-zinc-600 shrink-0" />
                      )}
                      <span className="text-[11px] font-bold leading-snug">
                        {text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="space-y-5">
              <section className="rounded-3xl bg-zinc-950 border border-zinc-800 p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <ArrowLeftRight className="w-4 h-4 text-emerald-400" />
                  <h2 className="text-sm font-black uppercase tracking-wider">
                    Сравнение пилотов (H2H)
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={compareA}
                    onChange={(e) => setCompareA(e.target.value)}
                    className="rounded-2xl bg-zinc-900 border border-zinc-700 px-3 py-2 text-xs font-bold"
                  >
                    {DRIVERS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.code})
                      </option>
                    ))}
                  </select>
                  <select
                    value={compareB}
                    onChange={(e) => setCompareB(e.target.value)}
                    className="rounded-2xl bg-zinc-900 border border-zinc-700 px-3 py-2 text-xs font-bold"
                  >
                    {DRIVERS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[driverA, driverB].map((d) => (
                    <div
                      key={d.id}
                      className="rounded-2xl bg-black border border-white/10 p-3 flex items-center gap-3"
                    >
                      <DriverPortraitVisual
                        driver={d}
                        accent={TEAM_COLORS[d.teamId] || '#10b981'}
                        compact
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-black truncate">{d.name}</div>
                        <div className="text-[11px] text-emerald-400 font-bold">
                          {SEASON_POINTS[d.id] || 0} ПТС
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-xs">
                  {[
                    {
                      lbl: 'Очки сезона',
                      a: SEASON_POINTS[driverA.id] || 0,
                      b: SEASON_POINTS[driverB.id] || 0,
                    },
                    { lbl: 'Победы (карьера)', a: driverA.wins, b: driverB.wins },
                    { lbl: 'Подиумы (карьера)', a: driverA.podiums, b: driverB.podiums },
                    { lbl: 'Поулы (карьера)', a: driverA.poles, b: driverB.poles },
                  ].map((row) => (
                    <div
                      key={row.lbl}
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-900/70"
                    >
                      <span className="font-black text-emerald-300">{row.a}</span>
                      <span className="text-zinc-400">{row.lbl}</span>
                      <span className="font-black text-sky-300">{row.b}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl bg-zinc-950 border border-zinc-800 p-4 space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-400" />
                    <h2 className="text-sm font-black uppercase tracking-wider">
                      Виджеты KWGT
                    </h2>
                  </div>
                  <div className="flex gap-1.5">
                    {[0, 1, 2, 3].map((idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveWidgetIdx(idx)}
                        className={`px-3 py-1 rounded-xl text-xs font-black border ${
                          activeWidgetIdx === idx
                            ? 'bg-amber-300 text-black border-amber-100'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                        }`}
                      >
                        #{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {activeWidgetIdx === 0 && (
                  <div className="rounded-3xl bg-black border border-white/10 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-black text-emerald-400">
                        Countdown + Track
                      </span>
                      <span className="text-xs font-mono text-zinc-300">
                        {String(days).padStart(2, '0')}d {String(hours).padStart(2, '0')}h
                      </span>
                    </div>
                    <Track3DExtruded track={nextTrack} size="md" />
                  </div>
                )}

                {activeWidgetIdx === 1 && (
                  <div className="rounded-3xl bg-black border border-white/10 p-4 space-y-2">
                    <div className="text-[10px] uppercase font-black text-sky-400">
                      Weekend Schedule
                    </div>
                    {['FP1 · Пт 15:30', 'Quali · Сб 17:00', 'Race · Вс 16:00'].map(
                      (s) => (
                        <div
                          key={s}
                          className="px-3 py-2 rounded-xl bg-zinc-900 text-xs font-bold"
                        >
                          {s}
                        </div>
                      )
                    )}
                  </div>
                )}

                {activeWidgetIdx === 2 && (
                  <div className="rounded-3xl bg-black border border-white/10 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-black text-amber-400">
                        Full Standings Widget
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => setWidgetTopMode('drivers')}
                          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                            widgetTopMode === 'drivers'
                              ? 'bg-white text-black'
                              : 'bg-zinc-900 text-zinc-400'
                          }`}
                        >
                          Пилоты
                        </button>
                        <button
                          type="button"
                          onClick={() => setWidgetTopMode('teams')}
                          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                            widgetTopMode === 'teams'
                              ? 'bg-white text-black'
                              : 'bg-zinc-900 text-zinc-400'
                          }`}
                        >
                          Команды
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      {(widgetTopMode === 'drivers'
                        ? driverStandings.slice(0, 5)
                        : teamStandings.slice(0, 5)
                      ).map((row, idx) => (
                        <div
                          key={row.id}
                          className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-zinc-900/80 text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-zinc-400 font-black w-4">
                              {idx + 1}
                            </span>
                            {widgetTopMode === 'drivers' ? (
                              <DriverPortraitVisual
                                driver={row}
                                accent={TEAM_COLORS[row.teamId] || '#10b981'}
                                compact
                              />
                            ) : (
                              <TeamCarVisual
                                team={row}
                                accent={TEAM_COLORS[row.id] || '#00d2be'}
                                compact
                              />
                            )}
                            <span className="font-bold truncate">{row.name}</span>
                          </div>
                          <span className="font-black text-emerald-400 shrink-0">
                            {row.points} ПТС
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeWidgetIdx === 3 && (
                  <div className="grid grid-cols-1 gap-3">
                    <div className="rounded-3xl bg-black border border-white/10 p-4 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase text-amber-400 font-black">
                          Favorite Driver (Single)
                        </div>
                        <div className="text-lg font-black">
                          {driverA.name} #{driverA.number}
                        </div>
                        <div className="text-xs text-zinc-400">
                          {SEASON_POINTS[driverA.id] || 0} ПТС · {driverA.wins} побед
                        </div>
                      </div>
                      <DriverPortraitVisual
                        driver={driverA}
                        accent={TEAM_COLORS[driverA.teamId] || '#f59e0b'}
                        compact
                      />
                    </div>
                    <div className="rounded-3xl bg-black border border-white/10 p-4 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase text-rose-400 font-black">
                          Favorite Constructor (Single)
                        </div>
                        <div className="text-lg font-black">
                          {TEAMS[0].name} · {TEAMS[0].chassis}
                        </div>
                        <div className="text-xs text-zinc-400">
                          {TEAM_POINTS[TEAMS[0].id] || 0} ПТС · {TEAMS[0].drivers}
                        </div>
                      </div>
                      <TeamCarVisual
                        team={TEAMS[0]}
                        accent={TEAM_COLORS[TEAMS[0].id] || '#00d2be'}
                        compact
                      />
                    </div>
                  </div>
                )}
              </section>
            </div>
          )}
        </main>

        <nav className="fixed bottom-0 inset-x-0 z-30 backdrop-blur-xl bg-black/85 border-t border-white/10">
          <div className="max-w-3xl mx-auto grid grid-cols-5 py-2">
            {[
              { id: 'home', label: 'Главная', icon: Flag },
              { id: 'calendar', label: 'Этапы', icon: Calendar },
              { id: 'standings', label: 'Зачёты', icon: Trophy },
              { id: 'bingo', label: 'Бинго', icon: Grid },
              { id: 'data', label: 'Данные', icon: BarChart3 },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center gap-1 py-1 text-[10px] font-bold transition ${
                    active ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {selectedTrack && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-3">
            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-950 border border-white/15 p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase font-black text-zinc-400">
                    Round {selectedTrack.round} · {selectedTrack.dates}
                  </div>
                  <h3 className="text-xl font-black">{selectedTrack.name}</h3>
                  <div className="text-xs text-zinc-400">{selectedTrack.circuit}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTrackRound(null)}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <Track3DExtruded track={selectedTrack} size="lg" />

              <div className="flex gap-2">
                {[
                  { id: 'overview', label: 'Обзор и шины' },
                  { id: 'results', label: 'Результаты' },
                  { id: 'telemetry', label: 'Телеметрия' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTrackModalTab(t.id)}
                    className={`flex-1 py-2 rounded-xl text-xs font-black border ${
                      trackModalTab === t.id
                        ? 'bg-white text-black border-white'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {trackModalTab === 'overview' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div className="rounded-2xl bg-zinc-900 p-3">
                      <div className="text-zinc-400">Длина</div>
                      <div className="font-black text-sm">{selectedTrack.lengthKm} км</div>
                    </div>
                    <div className="rounded-2xl bg-zinc-900 p-3">
                      <div className="text-zinc-400">Круги</div>
                      <div className="font-black text-sm">{selectedTrack.laps}</div>
                    </div>
                    <div className="rounded-2xl bg-zinc-900 p-3">
                      <div className="text-zinc-400">Макс. скорость</div>
                      <div className="font-black text-sm">{selectedTrack.maxSpeed} км/ч</div>
                    </div>
                    <div className="rounded-2xl bg-zinc-900 p-3">
                      <div className="text-zinc-400">Перепад</div>
                      <div className="font-black text-sm">{selectedTrack.elevation} м</div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900/80 border border-white/10 p-3.5 flex items-center gap-2.5 text-xs">
                    <CloudSun className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{selectedTrack.weather}</span>
                  </div>
                  <div className="rounded-2xl bg-zinc-900/80 border border-white/10 p-3.5 space-y-1.5 text-xs">
                    <div className="font-black text-zinc-300">Шинные стратегии</div>
                    {selectedTrack.stints.map((st) => (
                      <div key={st} className="text-zinc-400">
                        • {st}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {trackModalTab === 'results' && (
                <div className="rounded-2xl bg-zinc-900/80 border border-white/10 p-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Поул-позиция</span>
                    <span className="font-black">{selectedTrack.pole}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Победитель</span>
                    <span className="font-black text-amber-300">{selectedTrack.winner}</span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                    <span className="text-zinc-400">Топ-3</span>
                    <span className="font-black">
                      {selectedTrack.podium.join(' · ')}
                    </span>
                  </div>
                </div>
              )}

              {trackModalTab === 'telemetry' && (
                <div className="space-y-3">
                  <TelemetryChart
                    label="Скорость (км/ч)"
                    seriesA={selectedTrack.telemetry.speedA}
                    seriesB={selectedTrack.telemetry.speedB}
                    colorA="#00d2be"
                    colorB="#ff8000"
                    codeA="ANT"
                    codeB="NOR"
                  />
                  <TelemetryChart
                    label="Газ / Тормоз (%)"
                    seriesA={selectedTrack.telemetry.throttleA}
                    seriesB={selectedTrack.telemetry.brakeA}
                    colorA="#10b981"
                    colorB="#f43f5e"
                    codeA="GAS"
                    codeB="BRK"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {selectedDriver && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-3">
            <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-950 border border-white/15 p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <DriverPortraitVisual
                    driver={selectedDriver}
                    accent={TEAM_COLORS[selectedDriver.teamId] || '#10b981'}
                    compact
                  />
                  <div>
                    <h3 className="text-lg font-black">{selectedDriver.name}</h3>
                    <div className="text-xs text-zinc-400">
                      {selectedDriver.flag} #{selectedDriver.number} · {selectedDriver.teamName}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDriverId(null)}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDriverModalScope('season')}
                  className={`flex-1 py-2 rounded-xl text-xs font-black border ${
                    driverModalScope === 'season'
                      ? 'bg-white text-black border-white'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                  }`}
                >
                  2026 сезон
                </button>
                <button
                  type="button"
                  onClick={() => setDriverModalScope('career')}
                  className={`flex-1 py-2 rounded-xl text-xs font-black border ${
                    driverModalScope === 'career'
                      ? 'bg-white text-black border-white'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                  }`}
                >
                  За всё время
                </button>
              </div>

              {driverModalScope === 'season' ? (
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Очки</div>
                    <div className="text-xl font-black text-emerald-400">
                      {SEASON_POINTS[selectedDriver.id] || 0}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Позиция</div>
                    <div className="text-xl font-black">
                      P{driverStandings.findIndex((x) => x.id === selectedDriver.id) + 1}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Победы (карьера)</div>
                    <div className="text-xl font-black">{selectedDriver.wins}</div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Сходы (DNF)</div>
                    <div className="text-xl font-black">{selectedDriver.dnfs}</div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Гран-при</div>
                    <div className="text-xl font-black">{selectedDriver.careerGPs}</div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Очки</div>
                    <div className="text-xl font-black text-emerald-400">
                      {selectedDriver.careerPoints}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Подиумы</div>
                    <div className="text-xl font-black">{selectedDriver.podiums}</div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Поулы</div>
                    <div className="text-xl font-black">{selectedDriver.poles}</div>
                  </div>
                </div>
              )}

              <div className="rounded-2xl bg-zinc-900/70 p-3.5 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Команда</span>
                  <span className="font-bold">{selectedDriver.teamName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Номер и код</span>
                  <span className="font-bold">
                    #{selectedDriver.number} · {selectedDriver.code}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Страна</span>
                  <span className="font-bold">
                    {selectedDriver.flag} {selectedDriver.country}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Дебют</span>
                  <span className="font-bold">{selectedDriver.debut}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedTeam && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-3">
            <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-950 border border-white/15 p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <TeamCarVisual
                    team={selectedTeam}
                    accent={TEAM_COLORS[selectedTeam.id] || '#00d2be'}
                    compact
                  />
                  <div>
                    <h3 className="text-lg font-black">{selectedTeam.name}</h3>
                    <div className="text-xs text-zinc-400">
                      {selectedTeam.chassis} · {selectedTeam.powerUnit}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTeamId(null)}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTeamModalScope('season')}
                  className={`flex-1 py-2 rounded-xl text-xs font-black border ${
                    teamModalScope === 'season'
                      ? 'bg-white text-black border-white'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                  }`}
                >
                  2026 сезон
                </button>
                <button
                  type="button"
                  onClick={() => setTeamModalScope('career')}
                  className={`flex-1 py-2 rounded-xl text-xs font-black border ${
                    teamModalScope === 'career'
                      ? 'bg-white text-black border-white'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                  }`}
                >
                  За всё время
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-2xl bg-zinc-900 p-3">
                  <div className="text-zinc-400">Очки</div>
                  <div className="text-xl font-black text-emerald-400">
                    {teamModalScope === 'season'
                      ? TEAM_POINTS[selectedTeam.id] || 0
                      : selectedTeam.careerPoints}
                  </div>
                </div>
                <div className="rounded-2xl bg-zinc-900 p-3">
                  <div className="text-zinc-400">Победы</div>
                  <div className="text-xl font-black">{selectedTeam.wins}</div>
                </div>
                <div className="rounded-2xl bg-zinc-900 p-3">
                  <div className="text-zinc-400">Подиумы</div>
                  <div className="text-xl font-black">{selectedTeam.podiums}</div>
                </div>
                <div className="rounded-2xl bg-zinc-900 p-3">
                  <div className="text-zinc-400">Поулы</div>
                  <div className="text-xl font-black">{selectedTeam.poles}</div>
                </div>
              </div>

              <div className="rounded-2xl bg-zinc-900/70 p-3.5 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Пилоты</span>
                  <span className="font-bold">{selectedTeam.drivers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Руководитель</span>
                  <span className="font-bold">{selectedTeam.principal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">База</span>
                  <span className="font-bold">{selectedTeam.base}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Кубки конструкторов</span>
                  <span className="font-bold">{selectedTeam.constructorsTitles}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PreviewErrorBoundary>
  );
}
