const DRIVER_PHOTOS_2026 = {
  ANT: '/drivers/antonelli.jpg',
  RUS: '/drivers/russel.jpg',
  NOR: '/drivers/norris.jpg',
  PIA: '/drivers/piastri.jpg',
  LEC: '/drivers/leclerc.jpg',
  HAM: '/drivers/hamilton.jpg',
  VER: '/drivers/verstappen.jpg',
  HAD: '/drivers/hadjar.jpg',
  GAS: '/drivers/gasly.jpg',
  COL: '/drivers/colapinto.jpg',
  ALO: '/drivers/alonso.jpg',
  STR: '/drivers/stroll.jpg',
  ALB: '/drivers/albon.jpg',
  SAI: '/drivers/sainz.jpg',
  BOR: '/drivers/bortoleto.jpg',
  HUL: '/drivers/hulkenberg.jpg',
  BEA: '/drivers/bearman.jpg',
  OCO: '/drivers/ocon.jpg',
  BOT: '/drivers/bottas.jpg',
  PER: '/drivers/peres.jpg',
  LIN: '/drivers/linbland.jpg',
  LAW: '/drivers/lawson.jpg',
  
};

export const DRIVERS_2026 = [
  { id: 'ANT', code: 'ANT', name: 'Kimi Antonelli', number: 12, team: 'Mercedes', flag: '🇮🇹', color: '#00D2BE', points: 204 },
  { id: 'RUS', code: 'RUS', name: 'George Russell', number: 63, team: 'Mercedes', flag: '🇬🇧', color: '#00D2BE', points: 192 },
  { id: 'NOR', code: 'NOR', name: 'Lando Norris', number: 1, team: 'McLaren', flag: '🇬🇧', color: '#FF8000', points: 188 },
  { id: 'PIA', code: 'PIA', name: 'Oscar Piastri', number: 81, team: 'McLaren', flag: '🇦🇺', color: '#FF8000', points: 179 },
  { id: 'LEC', code: 'LEC', name: 'Charles Leclerc', number: 16, team: 'Ferrari', flag: '🇲🇨', color: '#E8002D', points: 171 },
  { id: 'HAM', code: 'HAM', name: 'Lewis Hamilton', number: 44, team: 'Ferrari', flag: '🇬🇧', color: '#E8002D', points: 164 },
  { id: 'VER', code: 'VER', name: 'Max Verstappen', number: 3, team: 'Red Bull Racing', flag: '🇳🇱', color: '#3671C6', points: 158 },
  { id: 'HAD', code: 'HAD', name: 'Isack Hadjar', number: 6, team: 'Red Bull Racing', flag: '🇫🇷', color: '#3671C6', points: 96 },
  { id: 'LAW', code: 'LAW', name: 'Liam Lawson', number: 30, team: 'Racing Bulls', flag: '🇳🇿', color: '#6692FF', points: 54 },
  { id: 'LIN', code: 'LIN', name: 'Arvid Lindblad', number: 41, team: 'Racing Bulls', flag: '🇬🇧', color: '#6692FF', points: 39 },
  { id: 'GAS', code: 'GAS', name: 'Pierre Gasly', number: 10, team: 'Alpine', flag: '🇫🇷', color: '#FF87BC', points: 51 },
  { id: 'COL', code: 'COL', name: 'Franco Colapinto', number: 43, team: 'Alpine', flag: '🇦🇷', color: '#FF87BC', points: 42 },
  { id: 'ALO', code: 'ALO', name: 'Fernando Alonso', number: 14, team: 'Aston Martin', flag: '🇪🇸', color: '#229971', points: 74 },
  { id: 'STR', code: 'STR', name: 'Lance Stroll', number: 18, team: 'Aston Martin', flag: '🇨🇦', color: '#229971', points: 42 },
  { id: 'SAI', code: 'SAI', name: 'Carlos Sainz', number: 55, team: 'Williams', flag: '🇪🇸', color: '#64C4FF', points: 68 },
  { id: 'ALB', code: 'ALB', name: 'Alex Albon', number: 23, team: 'Williams', flag: '🇹🇭', color: '#64C4FF', points: 54 },
  { id: 'HUL', code: 'HUL', name: 'Nico Hulkenberg', number: 27, team: 'Audi', flag: '🇩🇪', color: '#F50537', points: 29 },
  { id: 'BOR', code: 'BOR', name: 'Gabriel Bortoleto', number: 5, team: 'Audi', flag: '🇧🇷', color: '#F50537', points: 18 },
  { id: 'OCO', code: 'OCO', name: 'Esteban Ocon', number: 31, team: 'Haas', flag: '🇫🇷', color: '#B6BABD', points: 26 },
  { id: 'BEA', code: 'BEA', name: 'Oliver Bearman', number: 87, team: 'Haas', flag: '🇬🇧', color: '#B6BABD', points: 21 },
  { id: 'PER', code: 'PER', name: 'Sergio Perez', number: 11, team: 'Cadillac', flag: '🇲🇽', color: '#C0C0C0', points: 15 },
  { id: 'BOT', code: 'BOT', name: 'Valtteri Bottas', number: 77, team: 'Cadillac', flag: '🇫🇮', color: '#C0C0C0', points: 12 },
].
  map((driver) => {
  const key = String(driver.code || driver.id || '').toUpperCase();
  return {
    ...driver,
    photo: DRIVER_PHOTOS_2026[key] || '',
  };
});
