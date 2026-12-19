import { AircraftCard } from '../types';

export const INITIAL_CARDS: AircraftCard[] = [
  {
    id: 'b738-fr',
    code: '#001',
    model: 'Boeing 737-800',
    airline: 'Ryanair',
    category: 'Narrow-Body',
    rarity: 'COMMON',
    fleetCountLabel: '400+ in flotta',
    history: 'Cavallo di battaglia del corto-medio raggio europeo, con configurazione ad alta densità.',
    imageUrl: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=900&q=80',
    unlocked: true,
    logs: [
      {
        id: 'log-1',
        flightNumber: 'FR 1234',
        route: 'BGY → MUC',
        date: '2026-12-10',
        registration: 'EI-DCL',
        verified: true,
        rating: 4,
        reviewNote: 'Puntuale, sedile standard ma onesto.'
      }
    ]
  },
  {
    id: 'b738-airmali',
    code: '#002',
    model: 'Boeing 737-800',
    airline: 'Air Mali',
    category: 'Narrow-Body',
    rarity: 'MYTHIC',
    fleetCountLabel: 'Storico / Fuori catalogo',
    history: 'Combinazione celebrativa/collezionistica: Air Mali ha cessato le operazioni nel 2012.',
    imageUrl: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=900&q=80',
    unlocked: false,
    logs: []
  },
  {
    id: 'a320neo-lh',
    code: '#003',
    model: 'Airbus A320neo',
    airline: 'Lufthansa',
    category: 'Narrow-Body',
    rarity: 'UNCOMMON',
    fleetCountLabel: '30+ in flotta',
    history: 'Motori GTF più silenziosi e consumi ridotti rispetto alla prima generazione A320.',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80',
    unlocked: true,
    logs: [
      {
        id: 'log-2',
        flightNumber: 'LH 1858',
        route: 'MUC → MXP',
        date: '2026-11-24',
        registration: 'D-AINC',
        verified: true,
        rating: 5,
        reviewNote: 'Cabina molto silenziosa in decollo.'
      }
    ]
  },
  {
    id: 'a320neo-ity',
    code: '#004',
    model: 'Airbus A320neo',
    airline: 'ITA Airways',
    category: 'Narrow-Body',
    rarity: 'RARE',
    fleetCountLabel: 'Livrea dedicata',
    history: 'Uno dei modelli più recenti della flotta di lungo/medio raggio della compagnia.',
    imageUrl: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?auto=format&fit=crop&w=900&q=80',
    unlocked: false,
    logs: []
  }
];
