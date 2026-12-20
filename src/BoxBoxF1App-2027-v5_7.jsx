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
import DriverAvatar, { resolvePublicAsset } from './components/DriverAvatar';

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

const THEMES = {
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian',
    rootClass: 'bg-black text-white',
    headerClass: 'backdrop-blur-xl bg-black/80 border-b border-white/10',
    navClass: 'backdrop-blur-xl bg-black/85 border-t border-white/10',
    surfaceClass: 'bg-zinc-950 border-zinc-800',
    pillActiveClass: 'bg-white text-black border-white',
  },
  carbon: {
    id: 'carbon',
    label: 'Carbon',
    rootClass: 'bg-gradient-to-b from-zinc-900 via-zinc-950 to-black text-zinc-50',
    headerClass: 'backdrop-blur-xl bg-zinc-950/85 border-b border-amber-400/20',
    navClass: 'backdrop-blur-xl bg-zinc-950/90 border-t border-amber-400/20',
    surfaceClass: 'bg-zinc-900/90 border-zinc-700/80',
    pillActiveClass: 'bg-amber-300 text-black border-amber-200',
  },
  telemetry: {
    id: 'telemetry',
    label: 'Telemetry',
    rootClass: 'bg-gradient-to-b from-slate-950 via-[#07111a] to-black text-slate-50',
    headerClass: 'backdrop-blur-xl bg-slate-950/85 border-b border-cyan-400/25',
    navClass: 'backdrop-blur-xl bg-slate-950/90 border-t border-cyan-400/25',
    surfaceClass: 'bg-slate-950/90 border-cyan-500/25',
    pillActiveClass: 'bg-cyan-300 text-slate-950 border-cyan-200',
  },
};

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
const DRIVERS = DRIVERS_2026;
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
  {
    id: 'alpine',
    name: 'Alpine',
    code: 'ALP',
    chassis: 'A526',
    powerUnit: 'Mercedes',
    principal: 'Oliver Oakes',
    drivers: 'GAS · COL',
    debut: '2021 Bahrain GP',
    constructorsTitles: 0,
    driversTitles: 0,
    base: 'Enstone, UK',
    careerGPs: 139,
    careerPoints: 602,
    wins: 1,
    podiums: 6,
    poles: 0,
    fastestLaps: 1,
  },
  {
    id: 'haas',
    name: 'Haas',
    code: 'HAA',
    chassis: 'VF-26',
    powerUnit: 'Ferrari',
    principal: 'Ayao Komatsu',
    drivers: 'OCO · BEA',
    debut: '2016 Australian GP',
    constructorsTitles: 0,
    driversTitles: 0,
    base: 'Kannapolis, US',
    careerGPs: 239,
    careerPoints: 342,
    wins: 0,
    podiums: 0,
    poles: 1,
    fastestLaps: 2,
  },
  {
    id: 'audi',
    name: 'Audi',
    code: 'AUD',
    chassis: 'R26',
    powerUnit: 'Audi',
    principal: 'Mattia Binotto',
    drivers: 'HUL · BOR',
    debut: '2026 Australian GP',
    constructorsTitles: 0,
    driversTitles: 0,
    base: 'Hinwil, CH',
    careerGPs: 0,
    careerPoints: 0,
    wins: 0,
    podiums: 0,
    poles: 0,
    fastestLaps: 0,
  },
  {
    id: 'cadillac',
    name: 'Cadillac',
    code: 'CAD',
    chassis: 'MAC-26',
    powerUnit: 'Ferrari',
    principal: 'Graeme Lowdon',
    drivers: 'PER · BOT',
    debut: '2026 Australian GP',
    constructorsTitles: 0,
    driversTitles: 0,
    base: 'Silverstone, UK',
    careerGPs: 0,
    careerPoints: 0,
    wins: 0,
    podiums: 0,
    poles: 0,
    fastestLaps: 0,
  },
];

const TRACKS = [
  {
    round: 1,
    code: 'BHR',
    imageKey: 'bahrain-sakhir',
    name: 'Bahrain GP',
    circuit: 'Bahrain International Circuit',
    dates: '12–14 мар.',
    season: 2027,
    completed: false,
    laps: 57,
    turns: 15,
    lengthKm: '5,412',
    maxSpeed: '335,0',
    elevation: '7,20',
    color: '#ef4444',
    layoutPath: 'M 24 76 L 138 76 C 158 76, 166 56, 148 44 L 116 44 L 134 22 L 54 22 C 32 22, 20 46, 24 76 Z',
    drsPath: 'M 34 76 L 136 76 M 62 22 L 122 22',
    sectors: [
      { label: 'S1', detail: 'T1–T4 · DRS' },
      { label: 'S2', detail: 'T5–T10 · Связки' },
      { label: 'S3', detail: 'T11–T15 · Финиш' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'next' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [300, 325, 175, 335, 165, 322, 225, 315],
      speedB: [296, 320, 180, 330, 170, 318, 220, 310],
      throttleA: [100, 96, 25, 100, 20, 96, 58, 92],
      brakeA: [0, 0, 88, 0, 95, 0, 48, 0],
    },
  },
  {
    round: 2,
    code: 'SAU',
    imageKey: 'saudi-jeddah',
    name: 'Saudi Arabian GP',
    circuit: 'Jeddah Corniche Circuit',
    dates: '19–21 мар.',
    season: 2027,
    completed: false,
    laps: 50,
    turns: 27,
    lengthKm: '6,174',
    maxSpeed: '348,0',
    elevation: '4,50',
    color: '#14b8a6',
    layoutPath: 'M 22 82 C 26 48, 46 24, 84 26 C 122 28, 152 36, 162 64 C 168 80, 134 86, 104 74 C 78 64, 58 88, 22 82 Z',
    drsPath: 'M 46 34 L 118 32 M 94 74 L 152 72',
    sectors: [
      { label: 'S1', detail: 'T1–T9 · Уличная' },
      { label: 'S2', detail: 'T10–T18 · Быстрые' },
      { label: 'S3', detail: 'T19–T27 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [318, 342, 230, 348, 210, 336, 260, 332],
      speedB: [314, 337, 235, 343, 215, 332, 255, 327],
      throttleA: [100, 99, 60, 100, 48, 98, 76, 96],
      brakeA: [0, 0, 45, 0, 60, 0, 25, 0],
    },
  },
  {
    round: 3,
    code: 'AUS',
    imageKey: 'australia-melbourne',
    name: 'Australian GP',
    circuit: 'Albert Park Circuit',
    dates: '02–04 апр.',
    season: 2027,
    completed: false,
    laps: 58,
    turns: 14,
    lengthKm: '5,278',
    maxSpeed: '334,0',
    elevation: '10,40',
    color: '#10b981',
    layoutPath: 'M 22 68 C 14 48, 34 22, 66 24 C 92 26, 104 42, 126 30 C 146 19, 166 34, 160 58 C 154 80, 128 88, 104 76 C 84 66, 68 88, 42 84 C 30 82, 26 76, 22 68 Z',
    drsPath: 'M 104 26 L 138 24 M 48 84 L 106 84',
    sectors: [
      { label: 'S1', detail: 'T1–T6 · Шикана' },
      { label: 'S2', detail: 'T7–T10 · DRS' },
      { label: 'S3', detail: 'T11–T14 · Финиш' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [295, 318, 220, 326, 175, 334, 240, 312],
      speedB: [292, 312, 228, 321, 182, 329, 236, 308],
      throttleA: [100, 95, 40, 100, 25, 100, 65, 92],
      brakeA: [0, 0, 80, 0, 95, 0, 45, 0],
    },
  },
  {
    round: 4,
    code: 'JPN',
    imageKey: 'japan-suzuka',
    name: 'Japanese GP',
    circuit: 'Suzuka Circuit',
    dates: '09–11 апр.',
    season: 2027,
    completed: false,
    laps: 53,
    turns: 18,
    lengthKm: '5,807',
    maxSpeed: '331,2',
    elevation: '42,60',
    color: '#ec4899',
    layoutPath: 'M 20 62 C 30 30, 62 20, 96 36 C 118 46, 136 22, 158 34 C 172 42, 164 68, 136 68 C 114 68, 108 54, 88 64 C 66 75, 48 92, 24 84 Z',
    drsPath: 'M 32 84 L 138 84',
    sectors: [
      { label: 'S1', detail: 'T1–T7 · Esses' },
      { label: 'S2', detail: 'T8–T14 · Degner' },
      { label: 'S3', detail: 'T15–T18 · 130R' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [288, 305, 255, 315, 210, 331, 260, 304],
      speedB: [284, 301, 249, 312, 206, 327, 256, 299],
      throttleA: [95, 88, 70, 96, 52, 100, 78, 90],
      brakeA: [0, 10, 35, 0, 62, 0, 22, 5],
    },
  },
  {
    round: 5,
    code: 'CHN',
    imageKey: 'china-shanghai',
    name: 'Chinese GP',
    circuit: 'Shanghai International Circuit',
    dates: '16–18 апр.',
    season: 2027,
    completed: false,
    laps: 56,
    turns: 16,
    lengthKm: '5,451',
    maxSpeed: '338,5',
    elevation: '14,20',
    color: '#f59e0b',
    layoutPath: 'M 24 72 C 18 44, 48 20, 82 22 C 118 24, 152 20, 162 42 C 170 60, 148 72, 126 62 C 102 52, 92 84, 62 86 C 40 87, 29 82, 24 72 Z',
    drsPath: 'M 86 22 L 154 24 M 45 86 L 112 84',
    sectors: [
      { label: 'S1', detail: 'T1–T4 · Улитка' },
      { label: 'S2', detail: 'T5–T13 · Связки' },
      { label: 'S3', detail: 'T14–T16 · DRS' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [302, 328, 195, 338, 160, 324, 255, 319],
      speedB: [298, 321, 204, 332, 168, 320, 250, 314],
      throttleA: [100, 98, 35, 100, 18, 96, 72, 95],
      brakeA: [0, 0, 88, 0, 100, 0, 30, 0],
    },
  },
  {
    round: 6,
    code: 'MIA',
    imageKey: 'miami-gp',
    name: 'Miami GP',
    circuit: 'Miami International Autodrome',
    dates: '30 апр.–02 мая',
    season: 2027,
    completed: false,
    laps: 57,
    turns: 19,
    lengthKm: '5,412',
    maxSpeed: '342,0',
    elevation: '3,10',
    color: '#38bdf8',
    layoutPath: 'M 24 72 L 146 72 C 164 72, 166 44, 142 36 L 96 36 L 114 20 L 42 20 C 22 20, 18 52, 24 72 Z',
    drsPath: 'M 36 72 L 140 72 M 56 20 L 106 20',
    sectors: [
      { label: 'S1', detail: 'T1–T8 · DRS' },
      { label: 'S2', detail: 'T9–T16 · Шикана' },
      { label: 'S3', detail: 'T17–T19 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [312, 336, 190, 342, 175, 326, 232, 322],
      speedB: [308, 331, 196, 337, 180, 322, 228, 318],
      throttleA: [100, 97, 32, 100, 24, 96, 62, 94],
      brakeA: [0, 0, 82, 0, 90, 0, 42, 0],
    },
  },
  {
    round: 7,
    code: 'CAN',
    imageKey: 'canada-montreal',
    name: 'Canadian GP',
    circuit: 'Circuit Gilles Villeneuve',
    dates: '21–23 мая',
    season: 2027,
    completed: false,
    laps: 70,
    turns: 14,
    lengthKm: '4,361',
    maxSpeed: '340,5',
    elevation: '6,40',
    color: '#f43f5e',
    layoutPath: 'M 22 62 C 26 36, 56 26, 96 28 C 134 30, 162 36, 160 58 C 158 76, 124 78, 92 72 C 58 66, 34 84, 22 62 Z',
    drsPath: 'M 42 28 L 136 30 M 54 74 L 138 74',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · DRS' },
      { label: 'S2', detail: 'T6–T10 · Шпилька' },
      { label: 'S3', detail: 'T11–T14 · Стена' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [314, 338, 160, 340, 150, 328, 210, 324],
      speedB: [310, 333, 166, 335, 156, 324, 206, 319],
      throttleA: [100, 98, 20, 100, 16, 97, 50, 95],
      brakeA: [0, 0, 94, 0, 98, 0, 56, 0],
    },
  },
  {
    round: 8,
    code: 'MON',
    imageKey: 'monaco-mc',
    name: 'Monaco GP',
    circuit: 'Circuit de Monaco',
    dates: '04–06 июн.',
    season: 2027,
    completed: false,
    laps: 78,
    turns: 19,
    lengthKm: '3,337',
    maxSpeed: '295,0',
    elevation: '42,00',
    color: '#fb7185',
    layoutPath: 'M 28 74 L 54 28 L 112 24 L 156 48 L 146 82 L 92 84 L 68 64 Z',
    drsPath: 'M 42 74 L 128 76',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · Казино' },
      { label: 'S2', detail: 'T6–T12 · Тоннель' },
      { label: 'S3', detail: 'T13–T19 · Бассейн' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [240, 275, 110, 295, 95, 282, 145, 260],
      speedB: [236, 270, 116, 290, 102, 278, 140, 255],
      throttleA: [82, 92, 12, 100, 10, 94, 30, 84],
      brakeA: [12, 0, 100, 0, 100, 0, 78, 8],
    },
  },
  {
    round: 9,
    code: 'POR',
    imageKey: 'portugal-algarve',
    name: 'Portuguese GP',
    circuit: 'Autódromo Internacional do Algarve',
    dates: '18–20 июн.',
    season: 2027,
    completed: false,
    laps: 66,
    turns: 15,
    lengthKm: '4,653',
    maxSpeed: '336,0',
    elevation: '64,00',
    color: '#22c55e',
    layoutPath: 'M 24 72 C 20 42, 50 20, 90 22 C 132 24, 162 38, 158 64 C 154 84, 114 86, 82 76 C 56 68, 36 84, 24 72 Z',
    drsPath: 'M 42 76 L 136 76',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · DRS' },
      { label: 'S2', detail: 'T6–T11 · Связки' },
      { label: 'S3', detail: 'T12–T16 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [302, 326, 195, 336, 185, 324, 240, 318],
      speedB: [298, 322, 200, 331, 190, 320, 236, 314],
      throttleA: [100, 96, 38, 100, 30, 96, 68, 94],
      brakeA: [0, 0, 76, 0, 84, 0, 36, 0],
    },
  },
  {
    round: 10,
    code: 'GBR',
    imageKey: 'uk-silverstone',
    name: 'British GP',
    circuit: 'Silverstone Circuit',
    dates: '02–04 июл.',
    season: 2027,
    completed: false,
    laps: 52,
    turns: 18,
    lengthKm: '5,891',
    maxSpeed: '338,0',
    elevation: '15,30',
    color: '#60a5fa',
    layoutPath: 'M 22 72 L 146 72 C 166 72, 166 44, 140 34 L 96 34 L 68 20 L 28 32 Z',
    drsPath: 'M 40 72 L 140 72 M 86 34 L 136 34',
    sectors: [
      { label: 'S1', detail: 'T1–T6 · Abbey' },
      { label: 'S2', detail: 'T7–T14 · Maggotts' },
      { label: 'S3', detail: 'T15–T18 · Stowe' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [305, 330, 245, 338, 220, 332, 265, 324],
      speedB: [301, 326, 240, 334, 216, 328, 260, 320],
      throttleA: [100, 97, 68, 100, 56, 98, 78, 95],
      brakeA: [0, 0, 38, 0, 52, 0, 20, 0],
    },
  },
  {
    round: 11,
    code: 'AUT',
    imageKey: 'austria-spielberg',
    name: 'Austrian GP',
    circuit: 'Red Bull Ring',
    dates: '09–11 июл.',
    season: 2027,
    completed: false,
    laps: 71,
    turns: 10,
    lengthKm: '4,318',
    maxSpeed: '332,0',
    elevation: '65,00',
    color: '#e11d48',
    layoutPath: 'M 26 78 L 144 78 L 158 46 L 116 24 L 44 26 L 26 52 Z',
    drsPath: 'M 42 78 L 138 78 M 56 26 L 110 24',
    sectors: [
      { label: 'S1', detail: 'T1–T3 · DRS' },
      { label: 'S2', detail: 'T4–T7 · Подъём' },
      { label: 'S3', detail: 'T8–T10 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [298, 324, 155, 332, 170, 320, 215, 316],
      speedB: [294, 320, 162, 328, 175, 316, 210, 312],
      throttleA: [100, 96, 18, 100, 24, 95, 54, 93],
      brakeA: [0, 0, 92, 0, 88, 0, 52, 0],
    },
  },
  {
    round: 12,
    code: 'BEL',
    imageKey: 'belgium-spa',
    name: 'Belgian GP',
    circuit: 'Circuit de Spa-Francorchamps',
    dates: '23–25 июл.',
    season: 2027,
    completed: false,
    laps: 44,
    turns: 19,
    lengthKm: '7,004',
    maxSpeed: '349,0',
    elevation: '102,20',
    color: '#eab308',
    layoutPath: 'M 22 80 L 58 34 L 98 46 L 146 24 L 164 56 L 124 84 L 46 84 Z',
    drsPath: 'M 98 46 L 144 26 M 52 84 L 120 84',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · Eau Rouge' },
      { label: 'S2', detail: 'T6–T15 · Pouhon' },
      { label: 'S3', detail: 'T16–T19 · Bus Stop' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [316, 344, 215, 349, 175, 336, 235, 330],
      speedB: [312, 339, 220, 344, 180, 332, 230, 326],
      throttleA: [100, 99, 48, 100, 26, 98, 64, 96],
      brakeA: [0, 0, 62, 0, 88, 0, 42, 0],
    },
  },
  {
    round: 13,
    code: 'HUN',
    imageKey: 'hungary-budapest',
    name: 'Hungarian GP',
    circuit: 'Hungaroring',
    dates: '30 июл.–01 авг.',
    season: 2027,
    completed: false,
    laps: 70,
    turns: 14,
    lengthKm: '4,381',
    maxSpeed: '318,0',
    elevation: '28,00',
    color: '#a855f7',
    layoutPath: 'M 26 74 C 22 44, 48 22, 86 24 C 126 26, 160 36, 158 62 C 156 82, 118 86, 84 78 C 56 72, 38 86, 26 74 Z',
    drsPath: 'M 42 78 L 132 78',
    sectors: [
      { label: 'S1', detail: 'T1–T4 · DRS' },
      { label: 'S2', detail: 'T5–T11 · Связки' },
      { label: 'S3', detail: 'T12–T14 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [284, 308, 175, 318, 160, 304, 210, 300],
      speedB: [280, 304, 180, 314, 166, 300, 206, 296],
      throttleA: [96, 92, 28, 100, 22, 92, 54, 90],
      brakeA: [4, 8, 84, 0, 92, 4, 52, 6],
    },
  },
  {
    round: 14,
    code: 'ITA',
    imageKey: 'italy-monza',
    name: 'Italian GP',
    circuit: 'Autodromo Nazionale Monza',
    dates: '03–05 сен.',
    season: 2027,
    completed: false,
    laps: 53,
    turns: 11,
    lengthKm: '5,793',
    maxSpeed: '356,0',
    elevation: '12,00',
    color: '#22c55e',
    layoutPath: 'M 22 66 L 154 66 C 166 66, 166 36, 144 30 L 42 30 C 20 30, 16 66, 22 66 Z',
    drsPath: 'M 38 66 L 146 66 M 44 30 L 142 30',
    sectors: [
      { label: 'S1', detail: 'T1–T3 · Шикана' },
      { label: 'S2', detail: 'T4–T7 · Lesmo' },
      { label: 'S3', detail: 'T8–T11 · Parabolica' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [326, 352, 165, 356, 180, 344, 225, 340],
      speedB: [322, 347, 172, 351, 185, 340, 220, 336],
      throttleA: [100, 100, 22, 100, 28, 99, 58, 98],
      brakeA: [0, 0, 92, 0, 88, 0, 48, 0],
    },
  },
  {
    round: 15,
    code: 'ESP',
    imageKey: 'spain-madrid',
    name: 'Spanish GP',
    circuit: 'Madring (Madrid)',
    dates: '10–12 сен.',
    season: 2027,
    completed: false,
    laps: 57,
    turns: 22,
    lengthKm: '5,474',
    maxSpeed: '336,0',
    elevation: '25,00',
    color: '#f97316',
    layoutPath: 'M 24 76 L 146 76 C 164 76, 166 48, 144 38 L 96 38 L 76 22 L 34 24 C 20 26, 18 58, 24 76 Z',
    drsPath: 'M 38 76 L 140 76',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · DRS' },
      { label: 'S2', detail: 'T6–T9 · Быстрые' },
      { label: 'S3', detail: 'T10–T14 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [302, 326, 195, 336, 185, 324, 240, 318],
      speedB: [298, 322, 200, 331, 190, 320, 236, 314],
      throttleA: [100, 96, 38, 100, 30, 96, 68, 94],
      brakeA: [0, 0, 76, 0, 84, 0, 36, 0],
    },
  },
  {
    round: 16,
    code: 'AZE',
    imageKey: 'azerbaijan-baku',
    name: 'Azerbaijan GP',
    circuit: 'Baku City Circuit',
    dates: '24–26 сен.',
    season: 2027,
    completed: false,
    laps: 51,
    turns: 20,
    lengthKm: '6,003',
    maxSpeed: '351,0',
    elevation: '28,00',
    color: '#0ea5e9',
    layoutPath: 'M 22 76 L 154 76 L 158 34 L 96 34 L 84 56 L 34 56 Z',
    drsPath: 'M 38 76 L 150 76',
    sectors: [
      { label: 'S1', detail: 'T1–T7 · Старый город' },
      { label: 'S2', detail: 'T8–T16 · Крепость' },
      { label: 'S3', detail: 'T17–T20 · Прямая' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [320, 348, 155, 351, 165, 336, 215, 332],
      speedB: [316, 343, 162, 346, 170, 332, 210, 328],
      throttleA: [100, 99, 18, 100, 22, 98, 54, 96],
      brakeA: [0, 0, 94, 0, 92, 0, 52, 0],
    },
  },
  {
    round: 17,
    code: 'TUR',
    imageKey: 'turkey-istanbul',
    name: 'Turkish GP',
    circuit: 'Istanbul Park',
    dates: '01–03 окт.',
    season: 2027,
    completed: false,
    laps: 58,
    turns: 14,
    lengthKm: '5,338',
    maxSpeed: '342,0',
    elevation: '58,00',
    color: '#ef4444',
    layoutPath: 'M 24 72 C 20 42, 50 20, 90 22 C 132 24, 162 38, 158 64 C 154 84, 114 86, 82 76 C 56 68, 36 84, 24 72 Z',
    drsPath: 'M 42 76 L 136 76',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · DRS' },
      { label: 'S2', detail: 'T6–T11 · Связки' },
      { label: 'S3', detail: 'T12–T16 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [302, 326, 195, 336, 185, 324, 240, 318],
      speedB: [298, 322, 200, 331, 190, 320, 236, 314],
      throttleA: [100, 96, 38, 100, 30, 96, 68, 94],
      brakeA: [0, 0, 76, 0, 84, 0, 36, 0],
    },
  },
  {
    round: 18,
    code: 'SGP',
    imageKey: 'singapore-marina-bay',
    name: 'Singapore GP',
    circuit: 'Marina Bay Street Circuit',
    dates: '08–10 окт.',
    season: 2027,
    completed: false,
    laps: 62,
    turns: 19,
    lengthKm: '4,940',
    maxSpeed: '316,0',
    elevation: '18,00',
    color: '#c084fc',
    layoutPath: 'M 26 74 L 146 74 C 162 74, 162 46, 138 38 L 96 38 L 76 22 L 32 28 Z',
    drsPath: 'M 42 74 L 136 74',
    sectors: [
      { label: 'S1', detail: 'T1–T6 · Ночь' },
      { label: 'S2', detail: 'T7–T13 · Мост' },
      { label: 'S3', detail: 'T14–T19 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [282, 306, 165, 316, 155, 302, 205, 298],
      speedB: [278, 302, 170, 312, 160, 298, 200, 294],
      throttleA: [96, 92, 24, 100, 18, 92, 50, 90],
      brakeA: [4, 8, 88, 0, 94, 4, 56, 6],
    },
  },
  {
    round: 19,
    code: 'USA',
    imageKey: 'usa-austin',
    name: 'United States GP',
    circuit: 'Circuit of the Americas',
    dates: '22–24 окт.',
    season: 2027,
    completed: false,
    laps: 56,
    turns: 20,
    lengthKm: '5,513',
    maxSpeed: '338,0',
    elevation: '41,00',
    color: '#3b82f6',
    layoutPath: 'M 22 76 L 62 28 L 122 32 L 160 54 L 138 82 L 72 80 Z',
    drsPath: 'M 44 78 L 136 78 M 78 30 L 126 32',
    sectors: [
      { label: 'S1', detail: 'T1–T6 · Подъём' },
      { label: 'S2', detail: 'T7–T15 · Связки' },
      { label: 'S3', detail: 'T16–T20 · DRS' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [306, 330, 180, 338, 170, 326, 224, 320],
      speedB: [302, 326, 186, 334, 176, 322, 220, 316],
      throttleA: [100, 97, 30, 100, 24, 96, 60, 94],
      brakeA: [0, 0, 84, 0, 90, 0, 46, 0],
    },
  },
  {
    round: 20,
    code: 'MEX',
    imageKey: 'mexico-cdmx',
    name: 'Mexico City GP',
    circuit: 'Autódromo Hermanos Rodríguez',
    dates: '29–31 окт.',
    season: 2027,
    completed: false,
    laps: 71,
    turns: 17,
    lengthKm: '4,304',
    maxSpeed: '354,0',
    elevation: '45,00',
    color: '#10b981',
    layoutPath: 'M 24 74 L 146 74 C 162 74, 162 46, 136 36 L 96 36 L 74 22 L 32 28 Z',
    drsPath: 'M 40 74 L 140 74',
    sectors: [
      { label: 'S1', detail: 'T1–T4 · DRS' },
      { label: 'S2', detail: 'T5–T11 · Стадион' },
      { label: 'S3', detail: 'T12–T17 · Финиш' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [324, 348, 165, 354, 175, 338, 220, 334],
      speedB: [320, 344, 172, 349, 180, 334, 216, 330],
      throttleA: [100, 99, 22, 100, 26, 98, 56, 96],
      brakeA: [0, 0, 90, 0, 88, 0, 48, 0],
    },
  },
  {
    round: 21,
    code: 'SAP',
    imageKey: 'brazil-interlagos',
    name: 'São Paulo GP',
    circuit: 'Autódromo José Carlos Pace',
    dates: '05–07 нояб.',
    season: 2027,
    completed: false,
    laps: 71,
    turns: 15,
    lengthKm: '4,309',
    maxSpeed: '338,0',
    elevation: '48,00',
    color: '#84cc16',
    layoutPath: 'M 24 76 L 146 76 C 162 76, 162 46, 138 36 L 92 36 L 68 20 L 30 28 Z',
    drsPath: 'M 40 76 L 138 76',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · Senna S' },
      { label: 'S2', detail: 'T6–T11 · Подъём' },
      { label: 'S3', detail: 'T12–T15 · Финиш' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [306, 330, 178, 338, 172, 324, 222, 318],
      speedB: [302, 326, 184, 334, 178, 320, 218, 314],
      throttleA: [100, 97, 28, 100, 24, 96, 58, 94],
      brakeA: [0, 0, 86, 0, 90, 0, 48, 0],
    },
  },
  {
    round: 22,
    code: 'LVG',
    imageKey: 'las-vegas-strip',
    name: 'Las Vegas GP',
    circuit: 'Las Vegas Strip Circuit',
    dates: '18–20 нояб.',
    season: 2027,
    completed: false,
    laps: 50,
    turns: 17,
    lengthKm: '6,201',
    maxSpeed: '346,0',
    elevation: '16,90',
    color: '#a855f7',
    layoutPath: 'M 28 20 L 154 20 L 158 58 L 122 64 L 118 90 L 34 90 L 30 52 L 62 46 Z',
    drsPath: 'M 154 20 L 158 58 M 34 90 L 30 52',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · Strip DRS' },
      { label: 'S2', detail: 'T6–T12 · Sphere' },
      { label: 'S3', detail: 'T13–T17 · Прямая' },
    ],
    schedule: [
      { session: 'FP1', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [315, 344, 150, 346, 175, 339, 210, 335],
      speedB: [310, 338, 158, 341, 180, 334, 205, 330],
      throttleA: [100, 100, 15, 100, 22, 100, 48, 98],
      brakeA: [0, 0, 100, 0, 92, 0, 60, 0],
    },
  },
  {
    round: 23,
    code: 'QAT',
    imageKey: 'qatar-lusail',
    name: 'Qatar GP',
    circuit: 'Lusail International Circuit',
    dates: '03–05 дек.',
    season: 2027,
    completed: false,
    laps: 57,
    turns: 16,
    lengthKm: '5,419',
    maxSpeed: '336,4',
    elevation: '12,10',
    color: '#9f1239',
    layoutPath: 'M 26 78 L 146 78 C 164 78, 168 50, 146 38 C 122 25, 108 52, 86 44 C 62 35, 52 20, 32 32 C 18 42, 16 68, 26 78 Z',
    drsPath: 'M 26 78 L 146 78',
    sectors: [
      { label: 'S1', detail: 'T1–T6 · Главная DRS' },
      { label: 'S2', detail: 'T7–T11 · Быстрые' },
      { label: 'S3', detail: 'T12–T16 · Финиш' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
    telemetry: {
      speedA: [305, 326, 245, 336, 220, 330, 270, 322],
      speedB: [301, 322, 240, 331, 216, 325, 265, 317],
      throttleA: [100, 96, 68, 100, 55, 98, 82, 95],
      brakeA: [0, 0, 38, 0, 54, 0, 18, 0],
    },
  },
  {
    round: 24,
    code: 'ABU',
    imageKey: 'abu-dhabi-yas',
    name: 'Abu Dhabi GP',
    circuit: 'Yas Marina Circuit',
    dates: '10–12 дек.',
    season: 2027,
    completed: false,
    laps: 58,
    turns: 16,
    lengthKm: '5,281',
    maxSpeed: '339,8',
    elevation: '8,50',
    color: '#06b6d4',
    layoutPath: 'M 24 68 L 138 68 C 158 68, 164 46, 144 36 L 106 36 L 94 20 L 44 20 C 26 20, 18 44, 24 68 Z',
    drsPath: 'M 38 68 L 134 68 M 52 20 L 92 20',
    sectors: [
      { label: 'S1', detail: 'T1–T5 · Шпилька' },
      { label: 'S2', detail: 'T6–T9 · DRS' },
      { label: 'S3', detail: 'T10–T16 · Отель' },
    ],
    schedule: [
      { session: 'Sprint', time: 'Пт', status: 'upcoming' },
      { session: 'Quali', time: 'Сб', status: 'upcoming' },
      { session: 'Race', time: 'Вс', status: 'upcoming' },
    ],
    weather: 'TBD · Прогноз 2027',
    stints: ['M → H', 'S → M → H'],
    winner: '—',
    podium: ['—', '—', '—'],
    pole: '—',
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
  alpine: 89,
  haas: 0,
  audi: 0,
  cadillac: 0,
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
const SEASON_POINTS_BY_ID = Object.fromEntries(
  Object.entries(SEASON_POINTS).map(([k, v]) => [k.toUpperCase(), v])
);

const MATRIX_POSITIONS_BY_ID = Object.fromEntries(
  Object.entries(MATRIX_POSITIONS).map(([k, v]) => [k.toUpperCase(), v])
);

const F1_POINTS_TABLE = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

function normalizeSeasonData(raw, tracks, drivers, teams) {
  if (!raw || typeof raw !== 'object') return null;

  const driverByKey = new Map();
  drivers.forEach((d) => {
    if (d.id) driverByKey.set(String(d.id).toLowerCase(), d.code || d.id.toUpperCase());
    if (d.code) driverByKey.set(String(d.code).toUpperCase(), String(d.code).toUpperCase());
  });

  const teamByKey = new Map();
  teams.forEach((t) => {
    if (t.id) teamByKey.set(String(t.id).toLowerCase(), t.id);
    if (t.code) teamByKey.set(String(t.code).toUpperCase(), t.id);
    if (t.name) teamByKey.set(String(t.name).toLowerCase(), t.id);
  });

  const matrix = {};
  const winners = { ...(raw.winners || {}) };
  const driverPoints = { ...(raw.driverPoints || {}) };
  const teamPoints = { ...(raw.teamPoints || {}) };

  // Seed from explicit raw.matrix if provided
  if (raw.matrix && typeof raw.matrix === 'object') {
    Object.entries(raw.matrix).forEach(([k, arr]) => {
      const code = driverByKey.get(String(k).toLowerCase()) || driverByKey.get(String(k).toUpperCase()) || String(k).toUpperCase();
      matrix[code] = Array.isArray(arr) ? [...arr] : [];
    });
  }

  // Autonomous ingestion from results / races / rounds arrays
  const raceList = Array.isArray(raw.results)
    ? raw.results
    : Array.isArray(raw.races)
    ? raw.races
    : Array.isArray(raw.rounds)
    ? raw.rounds
    : [];

  const computedDriverPts = {};
  const computedTeamPts = {};

  raceList.forEach((race, rIdx) => {
    const roundNum =
      Number(race?.round) ||
      (race?.code
        ? tracks.find((t) => t.code === String(race.code).toUpperCase())?.round
        : null) ||
      rIdx + 1;
    const trackObj = tracks.find((t) => t.round === roundNum) || tracks[rIdx];
    const trackCode = String(race?.code || trackObj?.code || `R${roundNum}`).toUpperCase();

    const entries = Array.isArray(race?.classifications)
      ? race.classifications
      : Array.isArray(race?.standings)
      ? race.standings
      : Array.isArray(race?.positions)
      ? race.positions.map((drv, i) => ({ driver: drv, position: i + 1 }))
      : [];

    entries.forEach((entry, eIdx) => {
      const rawDrv = typeof entry === 'string' ? entry : entry?.driver || entry?.code || entry?.id;
      if (!rawDrv) return;
      const code =
        driverByKey.get(String(rawDrv).toLowerCase()) ||
        driverByKey.get(String(rawDrv).toUpperCase()) ||
        String(rawDrv).toUpperCase();

      const posVal =
        typeof entry === 'object' && entry?.position !== undefined
          ? entry.position
          : typeof entry === 'object' && entry?.pos !== undefined
          ? entry.pos
          : eIdx + 1;

      if (!matrix[code]) matrix[code] = Array(tracks.length).fill(null);
      matrix[code][roundNum - 1] = posVal;

      const numericPos = typeof posVal === 'number' ? posVal : Number(String(posVal).replace(/^P/i, ''));
      const pts =
        typeof entry === 'object' && typeof entry?.points === 'number'
          ? entry.points
          : Number.isFinite(numericPos) && numericPos >= 1 && numericPos <= 10
          ? F1_POINTS_TABLE[numericPos - 1]
          : 0;

      if (numericPos === 1 && !winners[trackCode]) {
        winners[trackCode] = code;
      }

      computedDriverPts[code] = (computedDriverPts[code] || 0) + pts;

      const drvObj = drivers.find(
        (d) => String(d.code).toUpperCase() === code || String(d.id).toUpperCase() === code
      );
      const tId =
        teamByKey.get(String(entry?.teamId || entry?.team || '').toLowerCase()) ||
        teamByKey.get(String(entry?.team || '').toUpperCase()) ||
        drvObj?.teamId;
      if (tId) {
        computedTeamPts[tId] = (computedTeamPts[tId] || 0) + pts;
      }
    });
  });

  if (raceList.length > 0) {
    Object.entries(computedDriverPts).forEach(([code, pts]) => {
      if (driverPoints[code] === undefined) driverPoints[code] = pts;
    });
    Object.entries(computedTeamPts).forEach(([tId, pts]) => {
      if (teamPoints[tId] === undefined) teamPoints[tId] = pts;
    });
  }

  return {
    ...raw,
    matrix,
    winners,
    driverPoints,
    teamPoints,
  };
}


const getDriverTeamId = (driver) =>
  driver?.teamId ||
  TEAMS.find((t) => t.name.toLowerCase() === String(driver?.team || '').toLowerCase())?.id ||
  'mercedes';

const getDriverTeamName = (driver) => driver?.teamName || driver?.team || 'F1 Team';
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

const TEAM_CAR_ASSETS = {
  mercedes: '/cars/mercedes.jpg',
  mclaren: '/cars/mclaren.jpg',
  ferrari: '/cars/ferrari.jpg',
  redbull: '/cars/redbull.jpg',
  racingbulls: '/cars/racingbulls.jpg',
  astonmartin: '/cars/astonmartin.jpg',
  williams: '/cars/williams.jpg',
  alpine: '/cars/alpine.jpg',
  haas: '/cars/haas.jpg',
  audi: '/cars/audi.jpg',
  cadillac: '/cars/cadillac.jpg',
};

function TeamCarVisual({ team, accent = '#00d2be', compact = false }) {
  const chassis = team?.code || team?.chassis || 'F1';
  const driverCar = DRIVERS.find((d) => d.teamId === team?.id)?.car;
  const teamCarSrc = resolvePublicAsset(
    team?.car || TEAM_CAR_ASSETS[team?.id] || driverCar || ''
  );

  return (
    <SafeImage
      src={teamCarSrc}
      alt={team?.name || chassis}
      className={
        compact
          ? 'w-16 h-9 object-contain rounded-xl bg-zinc-950 border border-white/15 px-1 shrink-0'
          : 'w-32 h-36 object-contain rounded-2xl border border-white/20 bg-zinc-950 p-2 shrink-0'
      }
      fallback={
        <div
          className={
            compact
              ? 'w-16 h-9 rounded-xl border border-white/20 px-1.5 flex items-center justify-center relative overflow-hidden shrink-0'
              : 'w-32 h-36 rounded-2xl border border-white/20 p-2.5 flex flex-col justify-between relative overflow-hidden shrink-0'
          }
          style={{
            background: `linear-gradient(135deg, ${accent}66 0%, #09090b 85%)`,
          }}
        >
          <svg viewBox="0 0 120 44" className="w-full h-full" aria-hidden="true">
            <path
              d="M10 30 L28 24 L56 22 L84 18 L108 20 L114 26 L104 31 L22 32 Z"
              fill={accent}
              opacity="0.9"
            />
            <circle cx="30" cy="32" r="6" fill="#09090b" stroke="#e4e4e7" strokeWidth="2" />
            <circle cx="94" cy="32" r="6" fill="#09090b" stroke="#e4e4e7" strokeWidth="2" />
          </svg>
        </div>
      }
    />
  );
}

const TRACK_IMAGES_BY_KEY = {
  'bahrain-sakhir': '/tracks/bahrain.jpg',
  'saudi-jeddah': '/tracks/saudia-arabia.jpg',
  'australia-melbourne': '/tracks/australia.jpg',
  'japan-suzuka': '/tracks/japan.jpg',
  'china-shanghai': '/tracks/china.jpg',
  'miami-gp': '/tracks/miami.jpg',
  'emilia-romagna-imola': '/tracks/emilia-romagna.jpg',
  'monaco-mc': '/tracks/monaco.jpg',
  'spain-barcelona': '/tracks/barselona.jpg',
  'portugal-algarve': '/tracks/portugal.jpg',
  'turkey-istanbul': '/tracks/turkey.jpg',
  'spain-madrid': '/tracks/madrid.jpg',
  'canada-montreal': '/tracks/canada.jpg',
  'austria-spielberg': '/tracks/austria.jpg',
  'uk-silverstone': '/tracks/united-kingdom.jpg',
  'belgium-spa': '/tracks/belgium.jpg',
  'hungary-budapest': '/tracks/hungary.jpg',
  'netherlands-zandvoort': '/tracks/netherlands.jpg',
  'italy-monza': '/tracks/italy.jpg',
  'azerbaijan-baku': '/tracks/azerbaijan.jpg',
  'singapore-marina-bay': '/tracks/singapore.jpg',
  'usa-austin': '/tracks/usa.jpg',
  'mexico-cdmx': '/tracks/mexico.jpg',
  'brazil-interlagos': '/tracks/brazil.jpg',
  'las-vegas-strip': '/tracks/las-vegas.jpg',
  'qatar-lusail': '/tracks/qatar.jpg',
  'abu-dhabi-yas': '/tracks/abu-dhabi.jpg',
};

const TRACK_IMAGES_BY_CODE = {
  BHR: '/tracks/bahrain.jpg',
  SAU: '/tracks/saudia-arabia.jpg',
  AUS: '/tracks/australia.jpg',
  JPN: '/tracks/japan.jpg',
  CHN: '/tracks/china.jpg',
  MIA: '/tracks/miami.jpg',
  MON: '/tracks/monaco.jpg',
  ESP: '/tracks/madrid.jpg',
  CAN: '/tracks/canada.jpg',
  AUT: '/tracks/austria.jpg',
  GBR: '/tracks/united-kingdom.jpg',
  BEL: '/tracks/belgium.jpg',
  HUN: '/tracks/hungary.jpg',
  NED: '/tracks/netherlands.jpg',
  ITA: '/tracks/italy.jpg',
  AZE: '/tracks/azerbaijan.jpg',
  SGP: '/tracks/singapore.jpg',
  USA: '/tracks/usa.jpg',
  MEX: '/tracks/mexico.jpg',
  SAP: '/tracks/brazil.jpg',
  LVG: '/tracks/las-vegas.jpg',
  QAT: '/tracks/qatar.jpg',
  ABU: '/tracks/abu-dhabi.jpg',
};

function resolveTrackImage(track) {
  if (!track) return '';
  const byId = track.id && TRACK_IMAGES_BY_KEY[track.id];
  const byKey = track.imageKey && TRACK_IMAGES_BY_KEY[track.imageKey];
  const bySlug = track.circuitSlug && TRACK_IMAGES_BY_KEY[track.circuitSlug];
  const byCode = track.code && TRACK_IMAGES_BY_CODE[track.code];
  return resolvePublicAsset(track.trackImage || byId || byKey || bySlug || byCode || '');
}

function Track3DExtruded({ track, size = 'md', showPhoto = false }) {
  const heightClass = size === 'lg' ? 'h-56' : 'h-32';
  const imgSrc = resolveTrackImage(track);
  const mainPath =
    track.layoutPath ||
    'M 28 76 C 18 42, 48 18, 86 24 C 118 29, 134 16, 152 34 C 166 48, 154 84, 122 86 C 98 88, 88 64, 66 70 C 48 75, 38 92, 28 76 Z';
  const gradId = `drs-glow-${track.code}-${track.round}`;
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    setPhotoFailed(false);
  }, [imgSrc]);

  const usePhoto = Boolean(showPhoto && imgSrc && !photoFailed);

  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl border border-white/15 overflow-hidden flex items-center justify-between px-4`}
      style={{
        background: `radial-gradient(circle at 82% 28%, ${track.color}44 0%, #111318 58%, #07080b 100%)`,
      }}
    >
      <div className="space-y-1.5 z-10 max-w-[54%]">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-black/70 border border-white/15 text-[10px] font-black uppercase text-white">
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
          <span className="px-1.5 py-0.5 rounded-md bg-cyan-500/20 border border-cyan-400/60 text-[9px] font-black text-cyan-200">
            DRS 3D
          </span>
          {(track.sectors || []).map((sec) => (
            <span
              key={sec.label}
              className="px-1.5 py-0.5 rounded-md bg-black/70 border border-white/15 text-[9px] font-black text-zinc-200"
            >
              {sec.label}
            </span>
          ))}
        </div>
      </div>

      {usePhoto ? (
        <img
          src={imgSrc}
          alt={`Схема трассы ${track.name}`}
          onError={() => setPhotoFailed(true)}
          className={
            size === 'lg'
              ? 'w-52 h-40 object-contain rounded-xl bg-zinc-950/90 border border-white/15 p-2 shrink-0'
              : 'w-36 h-24 object-contain rounded-xl bg-zinc-950/90 border border-white/15 p-1.5 shrink-0'
          }
        />
      ) : (
        <svg
          viewBox="0 0 184 114"
          className={
            size === 'lg'
              ? 'w-56 h-44 shrink-0 drop-shadow-[0_14px_20px_rgba(0,0,0,0.85)]'
              : 'w-36 h-24 shrink-0 drop-shadow-[0_8px_14px_rgba(0,0,0,0.75)]'
          }
          aria-label={`3D схема ${track.name}`}
        >
          <defs>
            <filter id={gradId} x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {[11, 7, 3.5].map((offset, i) => (
            <path
              key={offset}
              d={mainPath}
              fill="none"
              stroke="#050608"
              strokeWidth="11"
              strokeLinejoin="round"
              strokeLinecap="round"
              transform={`translate(0, ${offset})`}
              opacity={0.4 + i * 0.22}
            />
          ))}
          <path
            d={mainPath}
            fill="none"
            stroke={track.color}
            strokeWidth="8.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d={mainPath}
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity="0.45"
          />
          {track.drsPath && (
            <g filter={`url(#${gradId})`}>
              <path
                d={track.drsPath}
                fill="none"
                stroke="#22d3ee"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d={track.drsPath}
                fill="none"
                stroke="#67e8f9"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="8 4"
              />
              <text
                x="92"
                y="15"
                textAnchor="middle"
                fill="#67e8f9"
                fontSize="8.5"
                fontWeight="900"
                letterSpacing="0.8"
              >
                DRS
              </text>
            </g>
          )}
          <g transform="translate(28, 76)">
            <circle r="5" fill="#10b981" stroke="#09090b" strokeWidth="1.5" />
            <rect x="6" y="-7" width="22" height="13" rx="3" fill="#09090b" stroke="#10b981" strokeWidth="1" />
            <text x="17" y="2.5" textAnchor="middle" fill="#a7f3d0" fontSize="7.5" fontWeight="900">
              S/F
            </text>
          </g>
        </svg>
      )}
    </div>
  );
}

function TelemetryChart({ label, seriesA, seriesB, colorA, colorB, codeA, codeB }) {
  const maxVal = Math.max(...seriesA, ...seriesB, 1);
  return (
    <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="font-bold text-zinc-200">{label}</span>
          <span className="px-1.5 py-0.5 rounded-md bg-white/5 border border-white/10 font-mono text-[10px] text-zinc-300">
            MAX {maxVal}
          </span>
        </div>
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
            <div key={i} className="flex-1 h-full flex flex-col justify-end gap-1">
              <div className="flex-1 flex items-end gap-0.5">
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
              <div className="text-[9px] font-mono text-zinc-500 text-center">
                {TELEMETRY_LABELS[i] || `S${i + 1}`}
              </div>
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
  const [themeId, setThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem('apex_theme');
      return saved && THEMES[saved] ? saved : 'obsidian';
    } catch {
      return 'obsidian';
    }
  });
  const theme = THEMES[themeId] || THEMES.obsidian;

  useEffect(() => {
    try {
      localStorage.setItem('apex_theme', themeId);
    } catch {}
  }, [themeId]);

  const [activeTab, setActiveTab] = useState('home');
  const [calendarMode, setCalendarMode] = useState('upcoming');
  const [calendarSeason, setCalendarSeason] = useState('2026');
  const [standingsTab, setStandingsTab] = useState('drivers');
  const [standingsSeason, setStandingsSeason] = useState('2026');
  const [selectedTrackRound, setSelectedTrackRound] = useState(null);
  const [trackModalTab, setTrackModalTab] = useState('overview');
  const [selectedDriverId, setSelectedDriverId] = useState(null);
  const [driverModalScope, setDriverModalScope] = useState('season');
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [teamModalScope, setTeamModalScope] = useState('season');
  const [compareA, setCompareA] = useState('ANT');
  const [compareB, setCompareB] = useState('NOR');
  const [pickemWinner, setPickemWinner] = useState(() => {
    try {
      return localStorage.getItem('apex_pickem_winner') || 'ANT';
    } catch {
      return 'ANT';
    }
  });
  const [pickemPole, setPickemPole] = useState(() => {
    try {
      return localStorage.getItem('apex_pickem_pole') || 'RUS';
    } catch {
      return 'RUS';
    }
  });
  const [bingoChecked, setBingoChecked] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('apex_bingo_checked') || 'null');
      return Array.isArray(saved) ? saved : [0, 2];
    } catch {
      return [0, 2];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('apex_pickem_winner', pickemWinner);
    } catch {}
  }, [pickemWinner]);

  useEffect(() => {
    try {
      localStorage.setItem('apex_pickem_pole', pickemPole);
    } catch {}
  }, [pickemPole]);

  useEffect(() => {
    try {
      localStorage.setItem('apex_bingo_checked', JSON.stringify(bingoChecked));
    } catch {}
  }, [bingoChecked]);
  const [activeWidgetIdx, setActiveWidgetIdx] = useState(0);
  const [widgetTopMode, setWidgetTopMode] = useState('drivers');
  const [secondsLeft, setSecondsLeft] = useState(2 * 86400 + 5 * 3600 + 34 * 60 + 19);
  const carouselRef = useRef(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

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

  const WINNERS_2026 = {
    AUS: 'ANT', CHN: 'ANT', JPN: 'RUS', BHR: 'RUS', SAU: 'ANT', MIA: 'LEC',
    CAN: 'VER', MON: 'LEC', POR: 'NOR', GBR: 'RUS', AUT: 'VER', BEL: 'ANT',
    HUN: 'PIA', ITA: 'LEC', ESP: 'ANT', AZE: 'VER', TUR: 'NOR', SGP: 'ANT',
    USA: 'VER', MEX: 'LEC', SAP: 'ANT', LVG: 'VER', QAT: 'NOR', ABU: 'ANT',
  };
  const [seasonData, setSeasonData] = useState(null);
  const [careerData, setCareerData] = useState(null);
  const archive2026Tracks = useMemo(
    () =>
      TRACKS.map((t, i) => ({
        ...t,
        completed: true,
        season: 2026,
        winner: seasonData?.winners?.[t.code] || WINNERS_2026[t.code] || t.winner || '—',
        round: t.round || i + 1,
      })),
    [seasonData]
  );
  const activeCalendarTracks = calendarSeason === '2026' ? archive2026Tracks : TRACKS;
  const upcomingTracks = useMemo(
    () => activeCalendarTracks.filter((t) => !t.completed),
    [activeCalendarTracks]
  );
  const pastTracks = useMemo(
    () => activeCalendarTracks.filter((t) => t.completed),
    [activeCalendarTracks]
  );
  const isSeasonFinished = upcomingTracks.length === 0;
  const nextTrack = upcomingTracks[0] || TRACKS[TRACKS.length - 1];

useEffect(() => {
  let cancelled = false;

  fetch(`${import.meta.env.BASE_URL}data/season2026.json`, { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!cancelled && data) {
        setSeasonData(normalizeSeasonData(data, TRACKS, DRIVERS, TEAMS));
      }
    })
    .catch(() => {});

  fetch(resolvePublicAsset('data/career.json'), { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!cancelled && data) setCareerData(data);
    })
    .catch(() => {});

  return () => {
    cancelled = true;
  };
}, []);

const driverStandings2026 = useMemo(
  () =>
    [...DRIVERS]
      .map((d) => ({
        ...d,
        points:
          seasonData?.driverPoints?.[d.code] ??
          seasonData?.driverPoints?.[d.id] ??
          SEASON_POINTS_BY_ID[String(d.code || '').toUpperCase()] ??
          SEASON_POINTS[d.id] ??
          d.points ??
          0,
      }))
      .sort((a, b) => (b.points ?? 0) - (a.points ?? 0)),
  [seasonData]
);

const teamStandings2026 = useMemo(
  () =>
    [...TEAMS]
      .map((t) => ({
        ...t,
        points: seasonData?.teamPoints?.[t.id] ?? TEAM_POINTS[t.id] ?? 0,
      }))
      .sort((a, b) => b.points - a.points),
  [seasonData]
);

const driverStandings2027 = useMemo(
  () =>
    [...DRIVERS]
      .map((d) => ({
        ...d,
        points: 0,
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  []
);

const teamStandings2027 = useMemo(
  () =>
    [...TEAMS]
      .map((t) => ({
        ...t,
        points: 0,
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  []
);

const driverStandings = standingsSeason === '2026' ? driverStandings2026 : driverStandings2027;
const teamStandings = standingsSeason === '2026' ? teamStandings2026 : teamStandings2027;
const [favPickerOpen, setFavPickerOpen] = useState(false);
const [favDriverIds, setFavDriverIds] = useState(() => {
  try {
    const saved = JSON.parse(localStorage.getItem('apex_fav_drivers') || 'null');
    return Array.isArray(saved) && saved.length ? saved : DRIVERS_2026.slice(0, 2).map((d) => d.id);
  } catch {
    return DRIVERS_2026.slice(0, 2).map((d) => d.id);
  }
});
const [favTeamId, setFavTeamId] = useState(() => {
  try {
    return localStorage.getItem('apex_fav_team') || TEAMS[0]?.id || 'mercedes';
  } catch {
    return TEAMS[0]?.id || 'mercedes';
  }
});
  useEffect(() => {
  try {
    localStorage.setItem('apex_fav_drivers', JSON.stringify(favDriverIds));
  } catch {}
}, [favDriverIds]);

useEffect(() => {
  try {
    localStorage.setItem('apex_fav_team', favTeamId);
  } catch {}
}, [favTeamId]);
  const favoriteSlides = useMemo(() => {
    const pickedDrivers = (favDriverIds || [])
      .map((id) => DRIVERS.find((d) => d.id === id))
      .filter(Boolean);

    const fallbackDrivers = pickedDrivers.length
      ? pickedDrivers
      : DRIVERS.slice(0, 2);

    const favTeam = TEAMS.find((t) => t.id === favTeamId) || TEAMS[0];

    return [
      ...fallbackDrivers.map((item) => ({ kind: 'driver', item })),
      ...(favTeam ? [{ kind: 'team', item: favTeam }] : []),
    ];
  }, [favDriverIds, favTeamId]);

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
const careerStats = useMemo(() => {
  if (!selectedDriver) return null;
  const key = String(selectedDriver.code || selectedDriver.id || '').toUpperCase();
const raw = careerData?.drivers?.[key] ?? careerData?.drivers?.[selectedDriver.id] ?? {};
  return {
    gps: raw.careerGPs ?? raw.gps ?? raw.starts ?? selectedDriver.careerGPs ?? null,
    points: raw.careerPoints ?? raw.points ?? selectedDriver.careerPoints ?? null,
    podiums: raw.podiums ?? selectedDriver.podiums ?? null,
    poles: raw.poles ?? selectedDriver.poles ?? null,
    wins: raw.wins ?? selectedDriver.wins ?? null,
    country: raw.country ?? selectedDriver.country ?? '—',
    debut: raw.debut ?? selectedDriver.debut ?? '—',
  };
}, [careerData, selectedDriver]);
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
        className={`min-h-screen ${theme.rootClass} pb-32 selection:bg-emerald-400 selection:text-black`}
      >
        <header className={`sticky top-0 z-30 ${theme.headerClass} px-4 py-3 flex items-center justify-between gap-2`}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-500 text-black flex items-center justify-center font-black text-xs shadow">
              AH
            </div>
            <div>
              <div className="text-sm font-black tracking-tight leading-none">
                Apex Hunter
              </div>
              <div className="text-[10px] text-zinc-400">
                F1 Season 2027
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            <div className="flex items-center rounded-full bg-white/5 border border-white/10 p-0.5">
              {Object.values(THEMES).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                    themeId === t.id
                      ? 'bg-white text-black'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-bold text-emerald-300">
              {isSeasonFinished ? 'Сезон 2026 завершён' : `${nextTrack.code} · R${nextTrack.round}`}
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 pt-4 space-y-5">
          {activeTab === 'home' && (
            <div className="space-y-5">
              <section className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-black uppercase tracking-wider text-zinc-400">
                    Избранное · Свайп
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-500">
                      {favDriverIds.length} {favDriverIds.length === 1 ? 'пилот' : 'пилота'} + {favTeamId ? 1 : 0} команда
                    </span>
                    <button
                      type="button"
                      onClick={() => setFavPickerOpen(true)}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/10"
                    >
                      Выбрать
                    </button>
                  </div>
                </div>
                <div
                  ref={carouselRef}
                  onScroll={(e) => {
                    const el = e.currentTarget;
                    const step = Math.max(1, el.clientWidth * 0.88);
                    const idx = Math.min(
                      Math.max(0, favoriteSlides.length - 1),
                      Math.round(el.scrollLeft / step)
                    );
                    setActiveSlideIdx(idx);
                  }}
                  className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1"
                >
                  {favoriteSlides.map((slide) => {
                    if (slide.kind === 'driver') {
                      const d = slide.item;
                      const teamId = getDriverTeamId(d);
                      const accent = TEAM_COLORS[getDriverTeamId(d)] || '#10b981';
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
                              P{rank} · {getDriverTeamName(d)}
                            </div>
                            <div className="text-xl font-black truncate">{d.name}</div>
                            <div className="text-xs text-white/75">
                              {d.flag} #{d.number} · {driverStandings.find((x) => x.id === d.id)?.points ?? d.points ?? 0} ПТС
                            </div>
                          </div>
                          <DriverAvatar driver={{ ...d, color: accent }} size={96} />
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
                            {tm.drivers} · {teamStandings.find((x) => x.id === tm.id)?.points ?? 0} ПТС
                          </div>
                        </div>
                        <TeamCarVisual team={tm} accent={accent} />
                      </button>
                    );
                  })}
                </div>
                {favoriteSlides.length > 1 && (
                  <div className="flex items-center justify-center gap-1.5 pt-1">
                    {favoriteSlides.map((slide, idx) => {
                      const dotColor =
                        slide.kind === 'driver'
                          ? TEAM_COLORS[getDriverTeamId(slide.item)] || '#10b981'
                          : TEAM_COLORS[slide.item.id] || '#00d2be';
                      const isCurrent = activeSlideIdx === idx;
                      return (
                        <button
                          key={`dot-${idx}`}
                          type="button"
                          aria-label={`Карточка ${idx + 1}`}
                          onClick={() => {
                            setActiveSlideIdx(idx);
                            const el = carouselRef.current;
                            if (el) {
                              el.scrollTo({
                                left: idx * Math.min(332, el.clientWidth * 0.88),
                                behavior: 'smooth',
                              });
                            }
                          }}
                          className={`h-1.5 rounded-full transition-all ${
                            isCurrent ? 'w-6' : 'w-2 opacity-40 hover:opacity-75'
                          }`}
                          style={{ backgroundColor: dotColor }}
                        />
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Bright Live Tracking Card */}
              <section className="rounded-3xl bg-gradient-to-br from-emerald-500/30 via-cyan-500/20 to-zinc-950 border border-emerald-400/50 p-4 space-y-3 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${isSeasonFinished ? 'bg-zinc-400' : 'bg-emerald-400 animate-pulse'}`} />
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-200">
                      {isSeasonFinished ? `Финал сезона · ${nextTrack.name}` : `Live Tracking · ${nextTrack.name}`}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-black text-white">
                    {isSeasonFinished
                      ? 'DONE'
                      : `${String(days).padStart(2, '0')}d ${String(hours).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`}
                  </span>
                </div>
                <Track3DExtruded track={nextTrack} size="md" />
              </section>

              {/* Bright Pick'em Card + Friends Mini-League */}
              <section className="rounded-3xl bg-gradient-to-br from-amber-500/25 via-rose-500/15 to-zinc-950 border border-amber-400/40 p-4 space-y-3.5">
                <div className="flex items-start justify-between gap-2 flex-wrap">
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
                  {['RUS', 'ANT', 'NOR', 'LEC'].map((id) => (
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
                {[
                  { id: '2026', label: '2026 (архив + победители)' },
                  { id: '2027', label: '2027 (календарь)' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCalendarSeason(s.id)}
                    className={`flex-1 py-2 rounded-2xl text-xs font-black border transition ${
                      calendarSeason === s.id
                        ? 'bg-emerald-400 text-black border-emerald-200'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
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
                      {calendarSeason === '2026' && (
                        <div className="text-[11px] text-amber-300 font-bold">
                          Победитель: {tr.winner || '—'}
                        </div>
                      )}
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
                  { id: '2027', label: '2027 год (0 pts)' },
                  { id: '2026', label: '2026 год (итоги)' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStandingsSeason(s.id)}
                    className={`flex-1 py-2.5 rounded-2xl text-xs font-black border transition ${
                      standingsSeason === s.id
                        ? 'bg-emerald-400 text-black border-emerald-200'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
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
                  <div className="px-2 py-1 text-[11px] text-zinc-400 flex items-center justify-between">
                    <span>
                      {standingsSeason === '2027'
                        ? 'Сезон 2027: старт не дан, у всех пилотов 0 очков'
                        : 'Сезон 2026: архив завершённого чемпионата'}
                    </span>
                    <span className="font-mono text-zinc-500">{standingsSeason}</span>
                  </div>
                  {driverStandings.map((d, idx) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setSelectedDriverId(d.id);
                        setDriverModalScope('season');
                      }}
                      className="w-full text-left flex items-center justify-between py-2 px-3 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900 transition border-l-4"
                      style={{ borderLeftColor: TEAM_COLORS[d.teamId] || '#10b981' }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-black text-zinc-400 w-5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <DriverAvatar
                          driver={{ ...d, color: TEAM_COLORS[d.teamId] || '#10b981' }}
                          size={38}
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">{d.name}</div>
                          <div className="text-[10px] text-zinc-400">
                            {d.flag} #{d.number} · {d.teamName}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-black">{d.points} pts</div>
                        {standingsSeason === '2027' && (
                          <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                            PRE-SEASON
                          </div>
                        )}
                      </div>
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
                      className="w-full text-left flex items-center justify-between py-2 px-3 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900 transition border-l-4"
                      style={{ borderLeftColor: TEAM_COLORS[t.id] || '#00d2be' }}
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
                      <div className="text-right">
                        <div className="text-sm font-black">{t.points} pts</div>
                        {standingsSeason === '2027' && (
                          <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                            PRE-SEASON
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {standingsTab === 'matrix' && (
                <div className="space-y-3">
                  <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-3.5 flex items-center justify-between gap-3 flex-wrap">
                    <div className="space-y-0.5">
                      <div className="text-xs font-black uppercase tracking-wider text-white">
                        Авто-матрица этапов
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        Подтягивается из <span className="font-mono text-emerald-300">data/season2026.json</span> (поддерживает <span className="font-mono">matrix</span> и <span className="font-mono">results/races</span>) — правка JSX не нужна
                      </div>
                    </div>
                    <label className="px-3 py-1.5 rounded-xl bg-emerald-400 text-black font-black text-[11px] cursor-pointer hover:bg-emerald-300 transition">
                      Загрузить JSON
                      <input
                        type="file"
                        accept="application/json,.json"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = () => {
                            try {
                              const parsed = JSON.parse(String(reader.result || 'null'));
                              if (parsed) {
                                setSeasonData(normalizeSeasonData(parsed, TRACKS, DRIVERS, TEAMS));
                              }
                            } catch {}
                          };
                          reader.readAsText(file);
                        }}
                      />
                    </label>
                  </div>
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
                        const codeKey = String(d.code || d.id || '').toUpperCase();
                        const row =
                          seasonData?.matrix?.[codeKey] ||
                          seasonData?.matrix?.[d.id] ||
                          MATRIX_POSITIONS_BY_ID[codeKey] ||
                          [];
                        return (
                          <tr key={d.id} className="border-b border-zinc-900/80">
                            <td className="py-2 pr-3 font-bold sticky left-0 bg-zinc-950 whitespace-nowrap">
                              {d.code}
                            </td>
                            {TRACKS.map((tr) => {
                              const pos = row[tr.round - 1];
                              const hasPos = pos !== undefined && pos !== null && pos !== '';
                              return (
                                <td key={tr.round} className="py-1.5 px-1 text-center">
                                  {hasPos ? (
                                    <span
                                      className={`inline-flex items-center justify-center w-7 h-7 rounded-lg border text-[11px] ${
                                        typeof pos === 'number'
                                          ? getMatrixCellStyle(pos)
                                          : 'bg-zinc-900/70 text-zinc-400 border-zinc-800'
                                      }`}
                                    >
                                      {typeof pos === 'number' ? `P${pos}` : pos}
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-zinc-900 bg-zinc-950 text-zinc-600 text-[11px]">
                                      —
                                    </span>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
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
              <section className="rounded-3xl bg-zinc-950 border border-zinc-800 p-4 flex items-center justify-between gap-3 flex-wrap">
                <div className="space-y-0.5">
                  <div className="text-xs font-black uppercase tracking-wider text-zinc-300">
                    Статус ассетов и данных
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    Локальные JSON с fallback на встроенные таблицы
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span
                    className={`px-2.5 py-1 rounded-xl border ${
                      seasonData
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                    }`}
                  >
                    season2026: {seasonData ? 'JSON' : 'FALLBACK'}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-xl border ${
                      careerData
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                    }`}
                  >
                    career: {careerData ? 'JSON' : 'FALLBACK'}
                  </span>
                </div>
              </section>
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
                        accent={TEAM_COLORS[getDriverTeamId(d)] || '#10b981'}
                        compact
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-black truncate">{d.name}</div>
                        <div className="text-[11px] text-emerald-400 font-bold">
                          {driverStandings.find((x) => x.id === d.id)?.points ?? d.points ?? 0} ПТС
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-xs">
                  {[
                    {
                      lbl: 'Очки сезона',
                      a: driverStandings.find((x) => x.id === driverA.id)?.points ?? driverA.points ?? 0,
b: driverStandings.find((x) => x.id === driverB.id)?.points ?? driverB.points ?? 0,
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
                    {(nextTrack.schedule || []).map((s) => (
  <div
    key={s.session}
    className="px-3 py-2 rounded-xl bg-zinc-900 text-xs font-bold flex items-center justify-between"
  >
    <span>{s.session}</span>
    <span className="text-zinc-400">{s.time}</span>
  </div>
))}
                    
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
                                accent={TEAM_COLORS[getDriverTeamId(row)] || '#10b981'}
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
                          {driverStandings.find((x) => x.id === driverA.id)?.points ?? driverA.points ?? 0} ПТС · {driverA.wins} побед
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
                          {teamStandings.find((x) => x.id === TEAMS[0].id)?.points ?? 0} ПТС · {TEAMS[0].drivers}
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

        <nav className={`fixed bottom-0 inset-x-0 z-30 ${theme.navClass}`}>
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
                  {standingsSeason} сезон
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
                      {driverStandings.find((x) => x.id === selectedDriver.id)?.points ?? selectedDriver.points ?? 0}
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
                    <div className="text-xl font-black">{careerStats?.wins ?? selectedDriver.wins ?? '—'}</div>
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
                    <div className="text-xl font-black">{careerStats?.gps ?? '—'}</div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Очки</div>
                    <div className="text-xl font-black text-emerald-400">
                      {careerStats?.points ?? '—'}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Подиумы</div>
                    <div className="text-xl font-black">{careerStats?.podiums ?? '—'}</div>
                  </div>
                  <div className="rounded-2xl bg-zinc-900 p-3">
                    <div className="text-zinc-400">Поулы</div>
                    <div className="text-xl font-black">{careerStats?.poles ?? '—'}</div>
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
    {selectedDriver.flag} {careerStats?.country ?? selectedDriver.country ?? '—'}
  </span>
</div>
<div className="flex justify-between">
  <span className="text-zinc-400">Дебют</span>
  <span className="font-bold">
    {careerStats?.debut ?? selectedDriver.debut ?? '—'}
  </span>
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
                  {standingsSeason} сезон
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
  ? teamStandings.find((x) => x.id === selectedTeam.id)?.points ?? 0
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
        
        {favPickerOpen && (
  <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3">
    <div className="w-full max-w-md rounded-3xl bg-zinc-950 border border-white/15 p-4 space-y-4 max-h-[85vh] overflow-y-auto">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black uppercase tracking-wider text-white">
          Избранное: пилоты и команда
        </h3>
        <button
          type="button"
          onClick={() => setFavPickerOpen(false)}
          className="p-1.5 rounded-full bg-white/10 text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-2">
        <div className="text-xs text-zinc-400">Пилоты (выбери до 2–3):</div>
        <div className="grid grid-cols-2 gap-2">
          {DRIVERS_2026.map((d) => {
            const active = favDriverIds.includes(d.id);
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setFavDriverIds((prev) => {
                    const next = prev.includes(d.id)
                      ? prev.filter((x) => x !== d.id)
                      : [...prev.slice(-2), d.id];
                    
                    return next;
                  });
                }}
                className={`flex items-center gap-2 p-2 rounded-2xl border text-left text-xs ${
                  active
                    ? 'border-emerald-400/70 bg-emerald-500/15 text-white'
                    : 'border-white/10 bg-white/5 text-zinc-300'
                }`}
              >
                <DriverAvatar driver={d} size={32} />
                <div className="min-w-0">
                  <div className="font-bold truncate">{d.code || d.name}</div>
                  <div className="text-[10px] text-zinc-400 truncate">#{d.number}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs text-zinc-400">Любимая команда:</div>
        <div className="grid grid-cols-2 gap-2">
          {TEAMS.map((t) => {
            const active = favTeamId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setFavTeamId(t.id)}
                className={`p-2.5 rounded-2xl border text-left text-xs font-bold ${
                  active
                    ? 'border-emerald-400/70 bg-emerald-500/15 text-white'
                    : 'border-white/10 bg-white/5 text-zinc-300'
                }`}
              >
                {t.name}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setFavPickerOpen(false)}
        className="w-full py-2.5 rounded-2xl bg-white text-black font-black text-xs uppercase tracking-wider"
      >
        Готово
      </button>
    </div>
  </div>
)}
      </div>
    </PreviewErrorBoundary>
  );
}
