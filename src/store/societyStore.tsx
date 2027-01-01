import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { soundEngine } from '../utils/sound';
import { SCENES } from '../data/scenesData';

export type ParkingStatus = 'vacant' | 'occupied' | 'reserved' | 'unavailable';
export type ParkingZoneId = 'P1' | 'P2' | 'PD' | 'VZ';
export type VehicleCategory = 'Car' | 'Bike';
export type HardwareKey =
  | 'entryRfid'
  | 'exitRfid'
  | 'anprCamera'
  | 'boomBarrier'
  | 'parkingSensors'
  | 'cctv'
  | 'networkGateway';

export interface HardwareStatusMap {
  entryRfid: 'online' | 'offline';
  exitRfid: 'online' | 'offline';
  anprCamera: 'online' | 'offline';
  boomBarrier: 'online' | 'offline';
  parkingSensors: 'online' | 'offline';
  cctv: 'online' | 'offline';
  networkGateway: 'online' | 'offline';
}

export type HwDemoMode = 'idle' | 'car-entry' | 'bike-entry' | 'car-exit' | 'bike-exit' | 'unauthorized';
export type HwDemoStage =
  | 'idle'
  | 'approaching'
  | 'scanning'
  | 'manual-required'
  | 'verified'
  | 'denied'
  | 'entering'
  | 'parking'
  | 'parked'
  | 'exiting'
  | 'exited';

export interface HwDemoState {
  mode: HwDemoMode;
  stage: HwDemoStage;
  vehicleType: 'car' | 'bike';
  plate: string;
  rfidTag: string;
  ownerName: string;
  flatNumber: string;
  slotId: string | null;
  message: string;
  sensorPing: boolean;
  hardwareFailureActive: boolean;
  manualOverridePending: boolean;
  lastUpdated: string;
}

export interface WrongParkingAlert {
  active: boolean;
  slotId: string;
  ownerName: string;
  ownerFlat: string;
  ownerPlate: string;
  intruderPlate: string;
  intruderInfo: string;
  timestamp: string;
  status: 'idle' | 'detected' | 'security-dispatched' | 'resolved';
  message: string;
}

export type StaffRole = 'Maid' | 'Cook' | 'Cleaner' | 'Driver' | 'Nanny' | 'Other';
export type StaffVerification = 'verified' | 'pending' | 'revoked' | 'expired';
export type StaffAttendance = 'not-arrived' | 'inside' | 'exited';

export interface StaffProfile {
  id: string;
  name: string;
  role: StaffRole;
  mobile: string;
  initials: string;
  avatarColor: string;
  verificationStatus: StaffVerification;
  authorizedFlats: string[];
  shift: string;
  attendanceStatus: StaffAttendance;
  entryTime?: string;
  exitTime?: string;
  consentSigned: boolean;
}

export interface FlatVisitRecord {
  flat: string;
  residentName: string;
  status: 'pending' | 'in-progress' | 'completed';
  arrivalTime?: string;
  departureTime?: string;
}

export interface StaffVisitLog {
  id: string;
  staffId: string;
  staffName: string;
  event: string;
  flat?: string;
  time: string;
}

export type LightingMode = 'day' | 'dusk' | 'evening';
export type GateState = 'closed' | 'opening' | 'open' | 'closing';
export type GateScenario = 'idle' | 'preapproved' | 'request' | 'delivery';
export type DeliveryType = 'food' | 'grocery' | 'courier' | 'cab' | 'guest';
export type DeliveryStatus = 'arrived' | 'awaiting' | 'approved' | 'rejected' | 'completed';

export interface DeliveryDemoState {
  type: DeliveryType;
  partnerName: string;
  mobile: string;
  vehicleNumber: string;
  flatNumber: string;
  status: DeliveryStatus;
  step: number; // 0=arrived, 1=registered/awaiting, 2=approved/entering, 3=completed, -1=rejected
  residentNote: string;
}

const DELIVERY_PRESETS: Record<DeliveryType, { name: string; mobile: string; vehicle: string; flat: string }> = {
  food: { name: 'Rahul', mobile: '98XXX X4120', vehicle: 'GJ-01-FD-4820', flat: 'B-1204' },
  grocery: { name: 'Suresh', mobile: '98XXX X7312', vehicle: 'GJ-01-GR-2190', flat: 'A-604' },
  courier: { name: 'Amit', mobile: '97XXX X8850', vehicle: 'GJ-01-CR-6632', flat: 'C-301' },
  cab: { name: 'Vikram (Cab)', mobile: '99XXX X1904', vehicle: 'GJ-01-TA-3319', flat: 'B-802' },
  guest: { name: 'Meera Guest', mobile: '98XXX X5511', vehicle: 'MH-02-SM-9012', flat: 'A-804' },
};

export interface ParkingSlot {
  id: string;
  zone: ParkingZoneId;
  zoneName: string;
  category: VehicleCategory;
  row: number;
  col: number;
  status: ParkingStatus;
  flatNumber?: string;
  vehicleNumber?: string;
  ownerType: 'Resident' | 'Visitor' | 'EV' | 'Service';
  reservedNote?: string;
}

export interface GateLogEntry {
  id: string;
  timestamp: string;
  vehicleNumber: string;
  visitorName: string;
  type: 'Pre-Approved' | 'Visitor Request' | 'Delivery' | 'Exit';
  flat: string;
  decision: 'Approved' | 'Rejected' | 'Exited';
  assignedSlot?: string;
}

export interface ActiveVehicle {
  plate: string;
  name: string;
  type: 'Pre-Approved' | 'Visitor Request' | 'Delivery';
  hostFlat: string;
  purpose: string;
  vehicleStyle: 'sedan' | 'suv' | 'van';
  color: string;
  anprStatus: 'idle' | 'scanning' | 'matched' | 'unknown';
  assignedSlot?: string;
}

const ZONE_META: Record<ParkingZoneId, { name: string; prefix: string }> = {
  P1: { name: 'Tower A · Level P1', prefix: 'A' },
  P2: { name: 'Tower B · Level P2', prefix: 'B' },
  PD: { name: 'Podium Deck', prefix: 'P' },
  VZ: { name: 'Visitor Zone', prefix: 'V' },
};

const STATE_CODES = ['GJ-01', 'GJ-05', 'MH-02', 'KA-01'];
const LETTERS = ['HK', 'RJ', 'SM', 'DP', 'AK', 'BT', 'NV', 'PR'];

function generateInitialSlots(): ParkingSlot[] {
  const slots: ParkingSlot[] = [];

  // Exact 200-slot split:
  // - 100 Car slots: C-001 to C-100 (zones P1: C-001..C-050, P2: C-051..C-100)
  // - 100 Two-Wheeler / Bike slots: B-001 to B-100 (zones PD: B-001..B-050, VZ: B-051..B-100)
  // Baseline totals: 138 occupied, 46 available (green), 12 reserved (amber), 4 unavailable (grey) = 200
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const makeGroup = (category: VehicleCategory, prefix: 'C' | 'B', occCount: number, resCount: number, unavailCount: number) => {
    const indices = Array.from({ length: 100 }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const occSet = new Set(indices.slice(0, occCount));
    const resSet = new Set(indices.slice(occCount, occCount + resCount));
    const unavailSet = new Set(indices.slice(occCount + resCount, occCount + resCount + unavailCount));

    for (let i = 0; i < 100; i++) {
      const num = String(i + 1).padStart(3, '0');
      const id = `${prefix}-${num}`;
      const zone: ParkingZoneId =
        category === 'Car' ? (i < 50 ? 'P1' : 'P2') : i < 50 ? 'PD' : 'VZ';
      const localIdx = i % 50;
      const row = Math.floor(localIdx / 10);
      const col = localIdx % 10;
      const status: ParkingStatus = occSet.has(i)
        ? 'occupied'
        : resSet.has(i)
        ? 'reserved'
        : unavailSet.has(i)
        ? 'unavailable'
        : 'vacant';
      const tower = ['A', 'B', 'C'][Math.floor(rand() * 3)];
      const floor = Math.floor(rand() * 12) + 1;
      const unit = String(Math.floor(rand() * 4) + 1).padStart(2, '0');
      const flatNumber =
        status === 'unavailable'
          ? 'Maintenance'
          : `${tower}-${floor}${unit}`;
      const vehicleNumber =
        status === 'occupied'
          ? `${STATE_CODES[Math.floor(rand() * STATE_CODES.length)]}-${LETTERS[Math.floor(rand() * LETTERS.length)]}-${1000 + Math.floor(rand() * 8999)}`
          : undefined;

      slots.push({
        id,
        zone,
        zoneName:
          category === 'Car'
            ? i < 50
              ? 'Car Zone · North (C-001–C-050)'
              : 'Car Zone · South (C-051–C-100)'
            : i < 50
            ? 'Two-Wheeler · Deck A (B-001–B-050)'
            : 'Two-Wheeler · Deck B (B-051–B-100)',
        category,
        row,
        col,
        status,
        flatNumber,
        vehicleNumber,
        ownerType: category === 'Car' ? (i % 14 === 0 ? 'EV' : 'Resident') : i >= 75 ? 'Visitor' : 'Resident',
        reservedNote:
          status === 'reserved'
            ? `Reserved · ${category === 'Car' ? 'EV / Senior Resident' : 'VIP / Accessible'}`
            : undefined,
      });
    }
  };

  makeGroup('Car', 'C', 74, 6, 2);   // 74 occ, 18 avail, 6 res, 2 unavail = 100
  makeGroup('Bike', 'B', 68, 6, 2);  // 68 occ, 24 avail, 6 res, 2 unavail = 100
  // Combined: 142 occupied, 42 free + 12 reserved = 54 open + 4 unavailable = 200 total!
  return slots;
}

const INITIAL_LOGS: GateLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '13:42:18',
    vehicleNumber: 'GJ-01-HK-4821',
    visitorName: 'Meera Shah (Resident)',
    type: 'Pre-Approved',
    flat: 'A-604',
    decision: 'Approved',
    assignedSlot: 'A-12',
  },
  {
    id: 'log-2',
    timestamp: '13:36:05',
    vehicleNumber: 'GJ-01-DL-9034',
    visitorName: 'FreshKart Courier',
    type: 'Delivery',
    flat: 'B-203',
    decision: 'Approved',
    assignedSlot: 'V-08',
  },
  {
    id: 'log-3',
    timestamp: '13:21:49',
    vehicleNumber: 'MH-02-RJ-1190',
    visitorName: 'Unverified Sales Visit',
    type: 'Visitor Request',
    flat: 'C-501',
    decision: 'Rejected',
  },
];

function nowTimeStr() {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

interface SocietyContextValue {
  sceneIndex: number;
  setSceneIndex: (index: number) => void;
  nextScene: () => void;
  prevScene: () => void;
  lighting: LightingMode;
  setLighting: (mode: LightingMode) => void;
  muted: boolean;
  toggleMute: () => void;
  // Parking state
  slots: ParkingSlot[];
  selectedSlotId: string | null;
  setSelectedSlotId: (id: string | null) => void;
  zoneFilter: ParkingZoneId | 'ALL';
  setZoneFilter: (z: ParkingZoneId | 'ALL') => void;
  parkingStats: {
    total: number;
    occupied: number;
    vacantAvailable: number; // vacant + reserved (58 initially)
    unassignedVacant: number; // strictly green (46 initially)
    reserved: number; // gold (12 initially)
    unavailable: number;
    visitorAvailable: number;
  };
  toggleSlotStatus: (id: string, status: ParkingStatus) => void;
  // Gate state
  gateState: GateState;
  scenario: GateScenario;
  scenarioStep: number;
  vehicleProgress: number; // 0 = far approach, 0.45 = at gate/ANPR, 1.0 = entered inside
  activeVehicle: ActiveVehicle;
  pendingApproval: boolean;
  gateMessage: string;
  gateLogs: GateLogEntry[];
  runScenario: (scenario: Exclude<GateScenario, 'idle'>) => void;
  decideVisitorApproval: (approved: boolean) => void;
  simulateVehicleExit: () => void;
  resetDemo: () => void;
  lastEnteredSlot: string | null;
  // Shared Food & Multi-Type Delivery Demo state
  delivery: DeliveryDemoState;
  setDeliveryType: (type: DeliveryType) => void;
  updateDeliveryField: (field: 'partnerName' | 'mobile' | 'vehicleNumber' | 'flatNumber', value: string) => void;
  registerDelivery: () => void;
  approveDelivery: () => void;
  rejectDelivery: () => void;
  completeDelivery: () => void;
  resetDelivery: () => void;
  // Smart Vehicle & Parking Hardware Demo
  hardware: HardwareStatusMap;
  hwDemo: HwDemoState;
  carStats: { total: number; occupied: number; available: number; reserved: number; unavailable: number };
  bikeStats: { total: number; occupied: number; available: number; reserved: number; unavailable: number };
  simulateCarEntry: () => void;
  simulateBikeEntry: () => void;
  simulateCarExit: () => void;
  simulateBikeExit: () => void;
  simulateUnauthorizedVehicle: () => void;
  toggleHardwareFailure: () => void;
  toggleHardwareDevice: (key: HardwareKey) => void;
  confirmManualHardwareVerify: (approved: boolean) => void;
  resetHardwareDemo: () => void;
  // Wrong / Unauthorized Parking Alert for Slot Owner
  wrongParkingAlert: WrongParkingAlert;
  simulateWrongParking: () => void;
  dispatchSecurityForWrongParking: () => void;
  resolveWrongParking: () => void;
  // Domestic Staff & Maid Management
  staffList: StaffProfile[];
  maidVisits: FlatVisitRecord[];
  staffLogs: StaffVisitLog[];
  staffMessage: string;
  simulateMaidEntry: () => void;
  simulateFlatVisit: (flat: string) => void;
  completeCurrentMaidVisit: () => void;
  moveToNextMaidFlat: () => void;
  simulateMaidExit: () => void;
  toggleRevokeMaidAccess: () => void;
  addStaffProfile: (profile: { name: string; role: StaffRole; mobile: string; flat: string }) => void;
  resetStaffDemo: () => void;
}

const DEFAULT_VEHICLE: ActiveVehicle = {
  plate: 'GJ-01-SM-2027',
  name: 'Aarav Patel',
  type: 'Pre-Approved',
  hostFlat: 'A-804',
  purpose: 'Family Guest Visit',
  vehicleStyle: 'suv',
  color: '#F5F1E9',
  anprStatus: 'idle',
};

const SocietyContext = createContext<SocietyContextValue | null>(null);

export const SocietyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sceneIndex, setSceneIndexRaw] = useState(0);
  const [lighting, setLighting] = useState<LightingMode>('day');
  const [muted, setMuted] = useState(false);

  const [slots, setSlots] = useState<ParkingSlot[]>(() => generateInitialSlots());
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [zoneFilter, setZoneFilter] = useState<ParkingZoneId | 'ALL'>('ALL');

  const [gateState, setGateState] = useState<GateState>('closed');
  const [scenario, setScenario] = useState<GateScenario>('idle');
  const [scenarioStep, setScenarioStep] = useState(0);
  const [vehicleProgress, setVehicleProgress] = useState(0.18);
  const [activeVehicle, setActiveVehicle] = useState<ActiveVehicle>(DEFAULT_VEHICLE);
  const [pendingApproval, setPendingApproval] = useState(false);
  const [gateMessage, setGateMessage] = useState('Gate closed. Select a demo scenario to begin.');
  const [gateLogs, setGateLogs] = useState<GateLogEntry[]>(INITIAL_LOGS);
  const [lastEnteredSlot, setLastEnteredSlot] = useState<string | null>(null);

  const [delivery, setDelivery] = useState<DeliveryDemoState>({
    type: 'food',
    partnerName: DELIVERY_PRESETS.food.name,
    mobile: DELIVERY_PRESETS.food.mobile,
    vehicleNumber: DELIVERY_PRESETS.food.vehicle,
    flatNumber: DELIVERY_PRESETS.food.flat,
    status: 'arrived',
    step: 0,
    residentNote: 'Delivery partner stopped at main gate. Register to alert resident.',
  });

  const ONLINE_HARDWARE: HardwareStatusMap = {
    entryRfid: 'online',
    exitRfid: 'online',
    anprCamera: 'online',
    boomBarrier: 'online',
    parkingSensors: 'online',
    cctv: 'online',
    networkGateway: 'online',
  };

  const [hardware, setHardware] = useState<HardwareStatusMap>(ONLINE_HARDWARE);
  const [hwDemo, setHwDemo] = useState<HwDemoState>({
    mode: 'idle',
    stage: 'idle',
    vehicleType: 'car',
    plate: 'GJ-01-CA-8420',
    rfidTag: 'RFID-C8420',
    ownerName: 'Priya Mehta',
    flatNumber: 'A-804',
    slotId: null,
    message: 'All 7 hardware devices online. Select a simulation control below.',
    sensorPing: false,
    hardwareFailureActive: false,
    manualOverridePending: false,
    lastUpdated: nowTimeStr(),
  });

  const [wrongParkingAlert, setWrongParkingAlert] = useState<WrongParkingAlert>({
    active: false,
    slotId: 'C-012',
    ownerName: 'Ananya Sharma',
    ownerFlat: 'A-804',
    ownerPlate: 'GJ-01-SM-2027',
    intruderPlate: 'GJ-05-ZZ-7812',
    intruderInfo: 'Unregistered Visitor Vehicle',
    timestamp: '',
    status: 'idle',
    message: 'No unauthorized parking detected.',
  });

  const INITIAL_STAFF: StaffProfile[] = [
    {
      id: 'STF-101',
      name: 'Sunita Patel',
      role: 'Maid',
      mobile: '98XXX X2410',
      initials: 'SP',
      avatarColor: '#E65D42',
      verificationStatus: 'verified',
      authorizedFlats: ['A-101', 'A-203', 'B-105'],
      shift: 'Morning · 7:00 AM – 12:00 PM',
      attendanceStatus: 'not-arrived',
      consentSigned: true,
    },
    {
      id: 'STF-102',
      name: 'Ramesh Solanki',
      role: 'Driver',
      mobile: '97XXX X8821',
      initials: 'RS',
      avatarColor: '#E9A23B',
      verificationStatus: 'verified',
      authorizedFlats: ['A-804', 'B-502'],
      shift: 'Full Day · 8:00 AM – 7:00 PM',
      attendanceStatus: 'inside',
      entryTime: '08:06:12',
      consentSigned: true,
    },
    {
      id: 'STF-103',
      name: 'Rekha Devi',
      role: 'Cook',
      mobile: '99XXX X1044',
      initials: 'RD',
      avatarColor: '#3FA67A',
      verificationStatus: 'verified',
      authorizedFlats: ['A-203', 'C-301'],
      shift: 'Morning · 6:30 AM – 11:00 AM',
      attendanceStatus: 'exited',
      entryTime: '06:34:08',
      exitTime: '10:52:19',
      consentSigned: true,
    },
    {
      id: 'STF-104',
      name: 'Kavita Parmar',
      role: 'Nanny',
      mobile: '98XXX X5512',
      initials: 'KP',
      avatarColor: '#737A76',
      verificationStatus: 'verified',
      authorizedFlats: ['B-105'],
      shift: 'Day · 9:00 AM – 5:00 PM',
      attendanceStatus: 'inside',
      entryTime: '09:04:41',
      consentSigned: true,
    },
    {
      id: 'STF-105',
      name: 'Mahesh Kumar',
      role: 'Cleaner',
      mobile: '96XXX X3902',
      initials: 'MK',
      avatarColor: '#E65D42',
      verificationStatus: 'pending',
      authorizedFlats: ['C-404'],
      shift: 'Morning · 8:00 AM – 1:00 PM',
      attendanceStatus: 'not-arrived',
      consentSigned: true,
    },
    {
      id: 'STF-106',
      name: 'Dinesh Verma',
      role: 'Other',
      mobile: '95XXX X7780',
      initials: 'DV',
      avatarColor: '#5C6560',
      verificationStatus: 'expired',
      authorizedFlats: ['A-502'],
      shift: 'On-Call · Car Wash',
      attendanceStatus: 'not-arrived',
      consentSigned: false,
    },
  ];

  const INITIAL_MAID_VISITS: FlatVisitRecord[] = [
    { flat: 'A-101', residentName: 'Desai Family', status: 'pending' },
    { flat: 'A-203', residentName: 'Kulkarni Family', status: 'pending' },
    { flat: 'B-105', residentName: 'Verma Family', status: 'pending' },
  ];

  const [staffList, setStaffList] = useState<StaffProfile[]>(INITIAL_STAFF);
  const [maidVisits, setMaidVisits] = useState<FlatVisitRecord[]>(INITIAL_MAID_VISITS);
  const [staffLogs, setStaffLogs] = useState<StaffVisitLog[]>([
    { id: 'sl-1', staffId: 'STF-102', staffName: 'Ramesh Solanki', event: 'Society Entry Verified', time: '08:06:12' },
    { id: 'sl-2', staffId: 'STF-104', staffName: 'Kavita Parmar', event: 'Flat B-105 Check-In', flat: 'B-105', time: '09:07:15' },
    { id: 'sl-3', staffId: 'STF-103', staffName: 'Rekha Devi', event: 'Society Exit Recorded', time: '10:52:19' },
  ]);
  const [staffMessage, setStaffMessage] = useState('Morning shift ready. Click “Simulate Maid Entry” to start Sunita Patel’s scenario.');

  const timersRef = useRef<number[]>([]);
  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  useEffect(() => () => clearTimers(), []);

  const setSceneIndex = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(SCENES.length - 1, idx));
    setSceneIndexRaw(clamped);
    soundEngine.playTransition();
  }, []);

  const nextScene = useCallback(() => {
    setSceneIndexRaw((prev) => {
      const n = Math.min(SCENES.length - 1, prev + 1);
      if (n !== prev) soundEngine.playTransition();
      return n;
    });
  }, []);

  const prevScene = useCallback(() => {
    setSceneIndexRaw((prev) => {
      const n = Math.max(0, prev - 1);
      if (n !== prev) soundEngine.playTransition();
      return n;
    });
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      if (!next) soundEngine.playClick();
      return next;
    });
  }, []);

  const parkingStats = React.useMemo(() => {
    let occupied = 0;
    let unassignedVacant = 0;
    let reserved = 0;
    let unavailable = 0;
    let visitorAvailable = 0;
    slots.forEach((s) => {
      if (s.status === 'occupied') occupied++;
      else if (s.status === 'vacant') {
        unassignedVacant++;
        if (s.zone === 'VZ') visitorAvailable++;
      } else if (s.status === 'reserved') {
        reserved++;
        if (s.zone === 'VZ') visitorAvailable++;
      } else unavailable++;
    });
    return {
      total: slots.length,
      occupied,
      vacantAvailable: unassignedVacant + reserved,
      unassignedVacant,
      reserved,
      unavailable,
      visitorAvailable,
    };
  }, [slots]);

  const carStats = React.useMemo(() => {
    const cars = slots.filter((s) => s.category === 'Car');
    return {
      total: cars.length,
      occupied: cars.filter((s) => s.status === 'occupied').length,
      available: cars.filter((s) => s.status === 'vacant').length,
      reserved: cars.filter((s) => s.status === 'reserved').length,
      unavailable: cars.filter((s) => s.status === 'unavailable').length,
    };
  }, [slots]);

  const bikeStats = React.useMemo(() => {
    const bikes = slots.filter((s) => s.category === 'Bike');
    return {
      total: bikes.length,
      occupied: bikes.filter((s) => s.status === 'occupied').length,
      available: bikes.filter((s) => s.status === 'vacant').length,
      reserved: bikes.filter((s) => s.status === 'reserved').length,
      unavailable: bikes.filter((s) => s.status === 'unavailable').length,
    };
  }, [slots]);

  const toggleSlotStatus = useCallback((id: string, status: ParkingStatus) => {
    soundEngine.playClick();
    setSlots((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status,
              vehicleNumber: status === 'occupied' ? s.vehicleNumber || 'GJ-01-DM-4040' : undefined,
              flatNumber: status === 'occupied' ? s.flatNumber || 'Demo Allocation' : s.zone === 'VZ' ? undefined : s.flatNumber,
            }
          : s
      )
    );
  }, []);

  // Occupy a free visitor slot when an approved demo vehicle enters
  const assignNextFreeSlot = useCallback((vehicle: ActiveVehicle): string | undefined => {
    let assigned: string | undefined;
    setSlots((prev) => {
      const idx = prev.findIndex((s) => s.zone === 'VZ' && s.status === 'vacant');
      const fallbackIdx = idx !== -1 ? idx : prev.findIndex((s) => s.status === 'vacant');
      if (fallbackIdx === -1) return prev;
      assigned = prev[fallbackIdx].id;
      const copy = [...prev];
      copy[fallbackIdx] = {
        ...copy[fallbackIdx],
        status: 'occupied',
        flatNumber: `Guest · ${vehicle.hostFlat}`,
        vehicleNumber: vehicle.plate,
      };
      return copy;
    });
    if (assigned) setLastEnteredSlot(assigned);
    return assigned;
  }, []);

  const openGateAndDriveIn = useCallback(
    (vehicle: ActiveVehicle, logType: GateLogEntry['type'], finalStep: number) => {
      setGateState('opening');
      soundEngine.playGateServo();
      setGateMessage('Access verified — boom barrier & sliding gate opening.');
      setScenarioStep(finalStep - 2);

      later(() => {
        setGateState('open');
        setVehicleProgress(1.0);
        setScenarioStep(finalStep - 1);
        setGateMessage(`${vehicle.plate} entering society — LED display & slot inventory updating.`);
      }, 1050);

      later(() => {
        let chosenSlot = 'V-14';
        setSlots((prev) => {
          const idx = prev.findIndex((s) => s.zone === 'VZ' && s.status === 'vacant');
          const fallbackIdx = idx !== -1 ? idx : prev.findIndex((s) => s.status === 'vacant');
          if (fallbackIdx === -1) return prev;
          chosenSlot = prev[fallbackIdx].id;
          const copy = [...prev];
          copy[fallbackIdx] = {
            ...copy[fallbackIdx],
            status: 'occupied',
            flatNumber: `Guest · ${vehicle.hostFlat}`,
            vehicleNumber: vehicle.plate,
          };
          return copy;
        });
        setLastEnteredSlot(chosenSlot);
        setGateLogs((prev) => [
          {
            id: `log-${Date.now()}`,
            timestamp: nowTimeStr(),
            vehicleNumber: vehicle.plate,
            visitorName: vehicle.name,
            type: logType,
            flat: vehicle.hostFlat,
            decision: 'Approved',
            assignedSlot: chosenSlot,
          },
          ...prev.slice(0, 14),
        ]);
        setScenarioStep(finalStep);
        setGateMessage(`Entry logged · Slot ${chosenSlot} assigned · Gate securing.`);
        setGateState('closing');
      }, 3100);

      later(() => {
        setGateState('closed');
      }, 4500);
    },
    []
  );

  const runScenario = useCallback(
    (nextScenario: Exclude<GateScenario, 'idle'>) => {
      clearTimers();
      setPendingApproval(false);
      setGateState('closed');
      setScenario(nextScenario);
      setScenarioStep(1);
      setVehicleProgress(0.06);
      soundEngine.playClick();

      if (nextScenario === 'preapproved') {
        const v: ActiveVehicle = {
          plate: 'GJ-01-SM-2027',
          name: 'Aarav Patel',
          type: 'Pre-Approved',
          hostFlat: 'A-804',
          purpose: 'Pre-Approved Family Guest',
          vehicleStyle: 'suv',
          color: '#F5F1E9',
          anprStatus: 'idle',
        };
        setActiveVehicle(v);
        setGateMessage('Scenario A: Pre-approved visitor approaching main gate...');

        later(() => {
          setVehicleProgress(0.42);
          setActiveVehicle((prev) => ({ ...prev, anprStatus: 'scanning' }));
          setScenarioStep(2);
          soundEngine.playScan();
          setGateMessage('ANPR camera scanning license plate GJ-01-SM-2027...');
        }, 650);

        later(() => {
          setActiveVehicle((prev) => ({ ...prev, anprStatus: 'matched' }));
          setScenarioStep(3);
          soundEngine.playApprove();
          setGateMessage('Pre-approved pass matched for Flat A-804. Verifying parking...');
        }, 1900);

        later(() => {
          setScenarioStep(4);
          openGateAndDriveIn(v, 'Pre-Approved', 7);
        }, 2900);
      } else if (nextScenario === 'request') {
        const v: ActiveVehicle = {
          plate: 'MH-02-KV-7741',
          name: 'Rohan Desai',
          type: 'Visitor Request',
          hostFlat: 'B-502',
          purpose: 'Unscheduled Business Meeting',
          vehicleStyle: 'sedan',
          color: '#2B3A35',
          anprStatus: 'idle',
        };
        setActiveVehicle(v);
        setGateMessage('Scenario B: Unknown vehicle approaching visitor lane...');

        later(() => {
          setVehicleProgress(0.42);
          setActiveVehicle((prev) => ({ ...prev, anprStatus: 'scanning' }));
          setScenarioStep(2);
          soundEngine.playScan();
          setGateMessage('Plate not found in resident/pre-approved registry.');
        }, 650);

        later(() => {
          setActiveVehicle((prev) => ({ ...prev, anprStatus: 'unknown' }));
          setScenarioStep(3);
          setPendingApproval(true);
          setGateMessage('Awaiting resident decision for Flat B-502. Click Approve or Reject.');
        }, 1850);
      } else if (nextScenario === 'delivery') {
        const v: ActiveVehicle = {
          plate: 'GJ-01-DL-5520',
          name: 'UrbanDrop Express',
          type: 'Delivery',
          hostFlat: 'C-301',
          purpose: 'Parcel Delivery · OTP Verified',
          vehicleStyle: 'van',
          color: '#E65D42',
          anprStatus: 'idle',
        };
        setActiveVehicle(v);
        setGateMessage('Scenario C: Delivery vehicle arriving at gate...');

        later(() => {
          setVehicleProgress(0.42);
          setActiveVehicle((prev) => ({ ...prev, anprStatus: 'scanning' }));
          setScenarioStep(2);
          soundEngine.playScan();
          setGateMessage('Guard logging courier ID & package details...');
        }, 650);

        later(() => {
          setActiveVehicle((prev) => ({ ...prev, anprStatus: 'matched' }));
          setScenarioStep(3);
          soundEngine.playApprove();
          setGateMessage('Resident C-301 notified — Drop-off approved (15-min pass).');
        }, 1900);

        later(() => {
          openGateAndDriveIn(v, 'Delivery', 6);
        }, 2800);
      }
    },
    [openGateAndDriveIn]
  );

  const decideVisitorApproval = useCallback(
    (approved: boolean) => {
      if (!pendingApproval) return;
      setPendingApproval(false);
      if (approved) {
        soundEngine.playApprove();
        setActiveVehicle((prev) => ({ ...prev, anprStatus: 'matched' }));
        setGateMessage('Resident B-502 APPROVED entry. Opening barrier & gate...');
        setScenarioStep(4);
        later(() => {
          openGateAndDriveIn(activeVehicle, 'Visitor Request', 7);
        }, 400);
      } else {
        soundEngine.playReject();
        setGateState('closed');
        setScenarioStep(5);
        setGateMessage('Resident B-502 REJECTED entry. Gate remains closed. Logged.');
        setGateLogs((prev) => [
          {
            id: `log-${Date.now()}`,
            timestamp: nowTimeStr(),
            vehicleNumber: activeVehicle.plate,
            visitorName: activeVehicle.name,
            type: 'Visitor Request',
            flat: activeVehicle.hostFlat,
            decision: 'Rejected',
          },
          ...prev.slice(0, 14),
        ]);
      }
    },
    [pendingApproval, activeVehicle, openGateAndDriveIn]
  );

  const simulateVehicleExit = useCallback(() => {
    soundEngine.playClick();
    let freedSlot: string | undefined;
    let freedPlate = 'GJ-01-XX-0000';
    setSlots((prev) => {
      // Prefer freeing lastEnteredSlot, else any occupied visitor slot, else any occupied slot
      let idx = lastEnteredSlot ? prev.findIndex((s) => s.id === lastEnteredSlot && s.status === 'occupied') : -1;
      if (idx === -1) idx = prev.findIndex((s) => s.zone === 'VZ' && s.status === 'occupied');
      if (idx === -1) idx = prev.findIndex((s) => s.status === 'occupied');
      if (idx === -1) return prev;
      freedSlot = prev[idx].id;
      freedPlate = prev[idx].vehicleNumber || freedPlate;
      const copy = [...prev];
      copy[idx] = {
        ...copy[idx],
        status: 'vacant',
        vehicleNumber: undefined,
        flatNumber: copy[idx].zone === 'VZ' ? undefined : copy[idx].flatNumber,
      };
      return copy;
    });
    if (freedSlot) {
      setLastEnteredSlot(null);
      setGateLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          timestamp: nowTimeStr(),
          vehicleNumber: freedPlate,
          visitorName: 'Departing Vehicle',
          type: 'Exit',
          flat: `Slot ${freedSlot}`,
          decision: 'Exited',
          assignedSlot: freedSlot,
        },
        ...prev.slice(0, 14),
      ]);
      setGateMessage(`Vehicle exited · Slot ${freedSlot} freed · LED board updated.`);
      soundEngine.playGateServo();
      setGateState('opening');
      later(() => setGateState('open'), 800);
      later(() => setGateState('closing'), 2200);
      later(() => setGateState('closed'), 3200);
    }
  }, [lastEnteredSlot]);

  const setDeliveryType = useCallback((type: DeliveryType) => {
    soundEngine.playClick();
    const p = DELIVERY_PRESETS[type];
    setGateState('closed');
    setDelivery({
      type,
      partnerName: p.name,
      mobile: p.mobile,
      vehicleNumber: p.vehicle,
      flatNumber: p.flat,
      status: 'arrived',
      step: 0,
      residentNote: 'Arrived at closed main gate. Ready for guard registration.',
    });
  }, []);

  const updateDeliveryField = useCallback(
    (field: 'partnerName' | 'mobile' | 'vehicleNumber' | 'flatNumber', value: string) => {
      setDelivery((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const registerDelivery = useCallback(() => {
    soundEngine.playScan();
    setDelivery((prev) => ({
      ...prev,
      status: 'awaiting',
      step: 1,
      residentNote: `Notification sent to Flat ${prev.flatNumber}. Awaiting resident decision.`,
    }));
    setGateMessage('Delivery registered — resident approval notification sent.');
  }, []);

  const approveDelivery = useCallback(() => {
    clearTimers();
    soundEngine.playApprove();
    setDelivery((prev) => {
      const label =
        prev.type === 'food'
          ? 'Food Delivery'
          : prev.type === 'grocery'
          ? 'Grocery Delivery'
          : prev.type === 'courier'
          ? 'Courier / Parcel'
          : prev.type === 'cab'
          ? 'Cab Entry'
          : 'Guest Visit';
      setGateLogs((logs) => [
        {
          id: `del-${Date.now()}`,
          timestamp: nowTimeStr(),
          vehicleNumber: prev.vehicleNumber,
          visitorName: `${prev.partnerName} (${label})`,
          type: prev.type === 'guest' ? 'Visitor Request' : 'Delivery',
          flat: prev.flatNumber,
          decision: 'Approved',
        },
        ...logs.slice(0, 14),
      ]);
      return {
        ...prev,
        status: 'approved',
        step: 2,
        residentNote: `APPROVED by Flat ${prev.flatNumber}. Gate & boom barrier opening — scooter entering society.`,
      };
    });
    setGateState('opening');
    soundEngine.playGateServo();
    setGateMessage('Delivery approved — gate & boom barrier opening.');
    later(() => setGateState('open'), 950);
    later(() => setGateState('closing'), 4800);
    later(() => setGateState('closed'), 6100);
  }, []);

  const rejectDelivery = useCallback(() => {
    clearTimers();
    soundEngine.playReject();
    setGateState('closed');
    setDelivery((prev) => {
      const label =
        prev.type === 'food'
          ? 'Food Delivery'
          : prev.type === 'grocery'
          ? 'Grocery Delivery'
          : prev.type === 'courier'
          ? 'Courier / Parcel'
          : prev.type === 'cab'
          ? 'Cab Entry'
          : 'Guest Visit';
      setGateLogs((logs) => [
        {
          id: `del-rej-${Date.now()}`,
          timestamp: nowTimeStr(),
          vehicleNumber: prev.vehicleNumber,
          visitorName: `${prev.partnerName} (${label})`,
          type: prev.type === 'guest' ? 'Visitor Request' : 'Delivery',
          flat: prev.flatNumber,
          decision: 'Rejected',
        },
        ...logs.slice(0, 14),
      ]);
      return {
        ...prev,
        status: 'rejected',
        step: -1,
        residentNote: `REJECTED by Flat ${prev.flatNumber}. Gate remains closed. Logged in security dashboard.`,
      };
    });
    setGateMessage('Delivery entry rejected by resident. Gate remains closed.');
  }, []);

  const completeDelivery = useCallback(() => {
    soundEngine.playApprove();
    setDelivery((prev) => {
      setGateLogs((logs) => [
        {
          id: `del-done-${Date.now()}`,
          timestamp: nowTimeStr(),
          vehicleNumber: prev.vehicleNumber,
          visitorName: `${prev.partnerName} · Delivered`,
          type: 'Delivery',
          flat: prev.flatNumber,
          decision: 'Exited',
        },
        ...logs.slice(0, 14),
      ]);
      return {
        ...prev,
        status: 'completed',
        step: 3,
        residentNote: `Delivery Entry Completed for Flat ${prev.flatNumber}. Resident & security dashboard updated.`,
      };
    });
    setGateMessage('Delivery completed and recorded in security dashboard.');
  }, []);

  const resetDelivery = useCallback(() => {
    clearTimers();
    soundEngine.playClick();
    setGateState('closed');
    setDelivery({
      type: 'food',
      partnerName: DELIVERY_PRESETS.food.name,
      mobile: DELIVERY_PRESETS.food.mobile,
      vehicleNumber: DELIVERY_PRESETS.food.vehicle,
      flatNumber: DELIVERY_PRESETS.food.flat,
      status: 'arrived',
      step: 0,
      residentNote: 'Delivery partner stopped at main gate. Register to alert resident.',
    });
    setGateMessage('Delivery demo reset to arrival state.');
  }, []);

  const toggleHardwareDevice = useCallback((key: HardwareKey) => {
    soundEngine.playClick();
    setHardware((prev) => {
      const nextStatus = prev[key] === 'online' ? 'offline' : 'online';
      const updated = { ...prev, [key]: nextStatus };
      const anyOffline = Object.values(updated).some((v) => v === 'offline');
      setHwDemo((d) => ({
        ...d,
        hardwareFailureActive: anyOffline,
        message: anyOffline
          ? `Hardware warning: ${key} is OFFLINE. Manual guard verification enabled.`
          : 'All hardware devices restored online.',
        lastUpdated: nowTimeStr(),
      }));
      return updated;
    });
  }, []);

  const toggleHardwareFailure = useCallback(() => {
    soundEngine.playReject();
    setHardware((prev) => {
      const turningOnFailure = prev.entryRfid === 'online';
      const updated: HardwareStatusMap = turningOnFailure
        ? { ...prev, entryRfid: 'offline', networkGateway: 'offline' }
        : { ...ONLINE_HARDWARE };
      setHwDemo((d) => ({
        ...d,
        hardwareFailureActive: turningOnFailure,
        manualOverridePending: false,
        message: turningOnFailure
          ? 'FAULT SIMULATION: Entry RFID Reader & Network Gateway OFFLINE. Switch to manual guard verification.'
          : 'Hardware & Network Gateway restored online. Automated entry active.',
        lastUpdated: nowTimeStr(),
      }));
      return updated;
    });
  }, []);

  const completeAuthorizedEntry = useCallback(
    (vehicleType: 'car' | 'bike', plate: string, ownerName: string, flatNumber: string, rfidTag: string) => {
      const targetCat: VehicleCategory = vehicleType === 'car' ? 'Car' : 'Bike';
      let chosenSlot = vehicleType === 'car' ? 'C-074' : 'B-068';
      const availableSlot = slots.find((s) => s.category === targetCat && s.status === 'vacant');
      if (availableSlot) chosenSlot = availableSlot.id;

      setHwDemo((prev) => ({
        ...prev,
        stage: 'verified',
        slotId: chosenSlot,
        manualOverridePending: false,
        message: `Authorized (${ownerName} · ${flatNumber}). Allocated ${chosenSlot}. Opening boom barrier...`,
        lastUpdated: nowTimeStr(),
      }));
      setGateState('opening');
      soundEngine.playApprove();
      soundEngine.playGateServo();

      later(() => {
        setGateState('open');
        setHwDemo((prev) => ({
          ...prev,
          stage: 'entering',
          message: `${vehicleType === 'car' ? 'Car' : 'Motorcycle'} entering society lane → heading to ${chosenSlot}...`,
          lastUpdated: nowTimeStr(),
        }));
      }, 950);

      later(() => {
        setHwDemo((prev) => ({
          ...prev,
          stage: 'parking',
          sensorPing: true,
          message: `Parking sensor at ${chosenSlot} detecting occupancy...`,
          lastUpdated: nowTimeStr(),
        }));
        soundEngine.playScan();
      }, 2800);

      later(() => {
        setSlots((prev) =>
          prev.map((s) =>
            s.id === chosenSlot
              ? { ...s, status: 'occupied', vehicleNumber: plate, flatNumber }
              : s
          )
        );
        setSelectedSlotId(chosenSlot);
        setLastEnteredSlot(chosenSlot);
        setGateLogs((logs) => [
          {
            id: `hw-${Date.now()}`,
            timestamp: nowTimeStr(),
            vehicleNumber: plate,
            visitorName: `${ownerName} (${rfidTag})`,
            type: 'Pre-Approved',
            flat: flatNumber,
            decision: 'Approved',
            assignedSlot: chosenSlot,
          },
          ...logs.slice(0, 14),
        ]);
        setGateState('closing');
        setHwDemo((prev) => ({
          ...prev,
          stage: 'parked',
          sensorPing: false,
          message: `${chosenSlot} changed Green → Red. Resident App, Security & Admin synced!`,
          lastUpdated: nowTimeStr(),
        }));
      }, 4200);

      later(() => {
        setGateState('closed');
      }, 5400);
    },
    [slots]
  );

  const simulateCarEntry = useCallback(() => {
    clearTimers();
    soundEngine.playClick();
    const plate = 'GJ-01-CA-8420';
    const rfidTag = 'RFID-C8420';
    const ownerName = 'Priya Mehta';
    const flatNumber = 'A-804';
    const offline = hardware.entryRfid === 'offline' || hardware.networkGateway === 'offline';

    setHwDemo({
      mode: 'car-entry',
      stage: 'approaching',
      vehicleType: 'car',
      plate,
      rfidTag,
      ownerName,
      flatNumber,
      slotId: null,
      message: 'Car approaching society entrance lane...',
      sensorPing: false,
      hardwareFailureActive: offline,
      manualOverridePending: false,
      lastUpdated: nowTimeStr(),
    });

    later(() => {
      soundEngine.playScan();
      if (offline) {
        setHwDemo((prev) => ({
          ...prev,
          stage: 'manual-required',
          manualOverridePending: true,
          message: 'RFID / Network OFFLINE! Guard must manually verify car GJ-01-CA-8420.',
          lastUpdated: nowTimeStr(),
        }));
      } else {
        setHwDemo((prev) => ({
          ...prev,
          stage: 'scanning',
          message: 'Scanning RFID-C8420 & ANPR plate GJ-01-CA-8420 against resident database...',
          lastUpdated: nowTimeStr(),
        }));
        later(() => completeAuthorizedEntry('car', plate, ownerName, flatNumber, rfidTag), 1300);
      }
    }, 850);
  }, [hardware, completeAuthorizedEntry]);

  const simulateBikeEntry = useCallback(() => {
    clearTimers();
    soundEngine.playClick();
    const plate = 'GJ-01-BK-3109';
    const rfidTag = 'RFID-B3109';
    const ownerName = 'Karan Joshi';
    const flatNumber = 'B-402';
    const offline = hardware.entryRfid === 'offline' || hardware.networkGateway === 'offline';

    setHwDemo({
      mode: 'bike-entry',
      stage: 'approaching',
      vehicleType: 'bike',
      plate,
      rfidTag,
      ownerName,
      flatNumber,
      slotId: null,
      message: 'Motorcycle approaching two-wheeler entry lane...',
      sensorPing: false,
      hardwareFailureActive: offline,
      manualOverridePending: false,
      lastUpdated: nowTimeStr(),
    });

    later(() => {
      soundEngine.playScan();
      if (offline) {
        setHwDemo((prev) => ({
          ...prev,
          stage: 'manual-required',
          manualOverridePending: true,
          message: 'RFID / Network OFFLINE! Guard must manually verify bike GJ-01-BK-3109.',
          lastUpdated: nowTimeStr(),
        }));
      } else {
        setHwDemo((prev) => ({
          ...prev,
          stage: 'scanning',
          message: 'Detecting RFID-B3109 & verifying registered flat B-402...',
          lastUpdated: nowTimeStr(),
        }));
        later(() => completeAuthorizedEntry('bike', plate, ownerName, flatNumber, rfidTag), 1200);
      }
    }, 850);
  }, [hardware, completeAuthorizedEntry]);

  const confirmManualHardwareVerify = useCallback(
    (approved: boolean) => {
      if (!hwDemo.manualOverridePending) return;
      if (approved) {
        completeAuthorizedEntry(hwDemo.vehicleType, hwDemo.plate, hwDemo.ownerName, hwDemo.flatNumber, 'MANUAL-GUARD');
      } else {
        soundEngine.playReject();
        setGateState('closed');
        setHwDemo((prev) => ({
          ...prev,
          stage: 'denied',
          manualOverridePending: false,
          message: `Manual guard check DENIED entry for ${prev.plate}. Gate remains closed.`,
          lastUpdated: nowTimeStr(),
        }));
        setGateLogs((logs) => [
          {
            id: `hw-rej-${Date.now()}`,
            timestamp: nowTimeStr(),
            vehicleNumber: hwDemo.plate,
            visitorName: `${hwDemo.ownerName} (Manual Hold)`,
            type: 'Visitor Request',
            flat: hwDemo.flatNumber,
            decision: 'Rejected',
          },
          ...logs.slice(0, 14),
        ]);
      }
    },
    [hwDemo, completeAuthorizedEntry]
  );

  const simulateCategoryExit = useCallback(
    (cat: VehicleCategory) => {
      clearTimers();
      soundEngine.playClick();
      const occ = slots.find((s) => s.category === cat && s.status === 'occupied');
      if (!occ) {
        setHwDemo((prev) => ({
          ...prev,
          message: `No occupied ${cat.toLowerCase()} slots available to exit.`,
          lastUpdated: nowTimeStr(),
        }));
        return;
      }
      const plate = occ.vehicleNumber || (cat === 'Car' ? 'GJ-01-CA-1000' : 'GJ-01-BK-2000');
      setGateState('opening');
      soundEngine.playGateServo();
      setHwDemo({
        mode: cat === 'Car' ? 'car-exit' : 'bike-exit',
        stage: 'exiting',
        vehicleType: cat === 'Car' ? 'car' : 'bike',
        plate,
        rfidTag: cat === 'Car' ? 'EXIT-CAR' : 'EXIT-BIKE',
        ownerName: occ.flatNumber || 'Resident',
        flatNumber: occ.flatNumber || 'A-101',
        slotId: occ.id,
        message: `${cat} departing ${occ.id} → Exit RFID verified. Barrier opening...`,
        sensorPing: true,
        hardwareFailureActive: hardware.exitRfid === 'offline',
        manualOverridePending: false,
        lastUpdated: nowTimeStr(),
      });

      later(() => {
        setGateState('open');
        setSlots((prev) =>
          prev.map((s) => (s.id === occ.id ? { ...s, status: 'vacant', vehicleNumber: undefined } : s))
        );
        setSelectedSlotId(occ.id);
        setGateLogs((logs) => [
          {
            id: `hw-exit-${Date.now()}`,
            timestamp: nowTimeStr(),
            vehicleNumber: plate,
            visitorName: `${cat} Exit`,
            type: 'Exit',
            flat: `${occ.id} Freed`,
            decision: 'Exited',
            assignedSlot: occ.id,
          },
          ...logs.slice(0, 14),
        ]);
        setHwDemo((prev) => ({
          ...prev,
          stage: 'exited',
          sensorPing: false,
          message: `${occ.id} changed Red → Green. All dashboards synchronized!`,
          lastUpdated: nowTimeStr(),
        }));
      }, 1500);

      later(() => setGateState('closing'), 2800);
      later(() => setGateState('closed'), 3900);
    },
    [slots, hardware.exitRfid]
  );

  const simulateCarExit = useCallback(() => simulateCategoryExit('Car'), [simulateCategoryExit]);
  const simulateBikeExit = useCallback(() => simulateCategoryExit('Bike'), [simulateCategoryExit]);

  const simulateUnauthorizedVehicle = useCallback(() => {
    clearTimers();
    soundEngine.playScan();
    setGateState('closed');
    setHwDemo({
      mode: 'unauthorized',
      stage: 'approaching',
      vehicleType: 'car',
      plate: 'MH-04-XX-9999',
      rfidTag: 'UNKNOWN TAG',
      ownerName: 'Unregistered Vehicle',
      flatNumber: 'None',
      slotId: null,
      message: 'Unknown vehicle approaching main gate. Scanning RFID & ANPR...',
      sensorPing: false,
      hardwareFailureActive: hardware.entryRfid === 'offline',
      manualOverridePending: false,
      lastUpdated: nowTimeStr(),
    });

    later(() => {
      soundEngine.playReject();
      setGateState('closed');
      setHwDemo((prev) => ({
        ...prev,
        stage: 'denied',
        message: 'ALERT: Unauthorized plate MH-04-XX-9999! Gate kept CLOSED. Security alerted.',
        lastUpdated: nowTimeStr(),
      }));
      setGateLogs((logs) => [
        {
          id: `hw-unauth-${Date.now()}`,
          timestamp: nowTimeStr(),
          vehicleNumber: 'MH-04-XX-9999',
          visitorName: 'Unauthorized Vehicle',
          type: 'Visitor Request',
          flat: 'Unregistered',
          decision: 'Rejected',
        },
        ...logs.slice(0, 14),
      ]);
    }, 1500);
  }, [hardware.entryRfid]);

  const simulateWrongParking = useCallback(() => {
    soundEngine.playReject();
    const targetSlot =
      slots.find((s) => s.category === 'Car' && s.status === 'reserved') ||
      slots.find((s) => s.id === 'C-012') ||
      slots[0];
    const ts = nowTimeStr();
    const ownerFlat = targetSlot?.flatNumber || 'A-804';
    const slotId = targetSlot?.id || 'C-012';
    const intruderPlate = 'GJ-05-ZZ-7812';

    setSelectedSlotId(slotId);
    setWrongParkingAlert({
      active: true,
      slotId,
      ownerName: 'Ananya Sharma',
      ownerFlat,
      ownerPlate: 'GJ-01-SM-2027',
      intruderPlate,
      intruderInfo: 'Unauthorized / Wrong-Slot Vehicle',
      timestamp: ts,
      status: 'detected',
      message: `ALERT: Unknown vehicle (${intruderPlate}) parked in your allocated slot ${slotId}!`,
    });
    setHwDemo((prev) => ({
      ...prev,
      slotId,
      sensorPing: true,
      message: `WRONG PARKING ALERT at ${slotId}! Owner (Flat ${ownerFlat}) notified instantly.`,
      lastUpdated: ts,
    }));
    setGateLogs((logs) => [
      {
        id: `wp-${Date.now()}`,
        timestamp: ts,
        vehicleNumber: intruderPlate,
        visitorName: `Wrong Parking @ ${slotId} (Owner Alerted)`,
        type: 'Visitor Request',
        flat: ownerFlat,
        decision: 'Rejected',
        assignedSlot: slotId,
      },
      ...logs.slice(0, 14),
    ]);
  }, [slots]);

  const dispatchSecurityForWrongParking = useCallback(() => {
    soundEngine.playScan();
    setWrongParkingAlert((prev) => ({
      ...prev,
      status: 'security-dispatched',
      message: `Security guard dispatched to ${prev.slotId} to relocate vehicle ${prev.intruderPlate}.`,
    }));
    setHwDemo((prev) => ({
      ...prev,
      message: `Security guard en route to ${wrongParkingAlert.slotId} for wrong parking resolution.`,
      lastUpdated: nowTimeStr(),
    }));
  }, [wrongParkingAlert.slotId]);

  const resolveWrongParking = useCallback(() => {
    soundEngine.playApprove();
    const ts = nowTimeStr();
    setWrongParkingAlert((prev) => ({
      ...prev,
      active: false,
      status: 'resolved',
      timestamp: ts,
      message: `Slot ${prev.slotId} is now CLEAR! Owner (Flat ${prev.ownerFlat}) notified.`,
    }));
    setHwDemo((prev) => ({
      ...prev,
      sensorPing: false,
      message: `Wrong parking resolved at ${wrongParkingAlert.slotId}. Slot restored to owner.`,
      lastUpdated: ts,
    }));
    setGateLogs((logs) => [
      {
        id: `wp-res-${Date.now()}`,
        timestamp: ts,
        vehicleNumber: wrongParkingAlert.intruderPlate,
        visitorName: `Slot ${wrongParkingAlert.slotId} Cleared`,
        type: 'Exit',
        flat: wrongParkingAlert.ownerFlat,
        decision: 'Exited',
        assignedSlot: wrongParkingAlert.slotId,
      },
      ...logs.slice(0, 14),
    ]);
  }, [wrongParkingAlert.slotId, wrongParkingAlert.intruderPlate, wrongParkingAlert.ownerFlat]);

  const simulateMaidEntry = useCallback(() => {
    const sunita = staffList.find((s) => s.id === 'STF-101');
    if (sunita?.verificationStatus === 'revoked') {
      soundEngine.playReject();
      setStaffMessage('ACCESS DENIED: Sunita Patel (STF-101) access is currently REVOKED.');
      setStaffLogs((prev) => [
        { id: `sl-${Date.now()}`, staffId: 'STF-101', staffName: 'Sunita Patel', event: 'Entry Blocked (Revoked Access)', time: nowTimeStr() },
        ...prev.slice(0, 14),
      ]);
      return;
    }
    const ts = nowTimeStr();
    soundEngine.playApprove();
    setStaffList((prev) =>
      prev.map((s) =>
        s.id === 'STF-101' ? { ...s, attendanceStatus: 'inside', entryTime: ts, exitTime: undefined } : s
      )
    );
    setStaffLogs((prev) => [
      { id: `sl-${Date.now()}`, staffId: 'STF-101', staffName: 'Sunita Patel', event: 'Gate Entry Verified (Authorized: A-101, A-203, B-105)', time: ts },
      ...prev.slice(0, 14),
    ]);
    setGateLogs((logs) => [
      {
        id: `stf-in-${Date.now()}`,
        timestamp: ts,
        vehicleNumber: 'STAFF-PASS',
        visitorName: 'Sunita Patel (Maid · STF-101)',
        type: 'Pre-Approved',
        flat: 'A-101, A-203, B-105',
        decision: 'Approved',
      },
      ...logs.slice(0, 14),
    ]);
    setStaffMessage(`Sunita Patel verified at main gate at ${ts}. Ready for authorized flat visits.`);
  }, [staffList]);

  const simulateFlatVisit = useCallback((flat: string) => {
    const ts = nowTimeStr();
    soundEngine.playScan();
    setStaffList((prev) =>
      prev.map((s) =>
        s.id === 'STF-101' && s.attendanceStatus === 'not-arrived'
          ? { ...s, attendanceStatus: 'inside', entryTime: ts }
          : s
      )
    );
    setMaidVisits((prev) =>
      prev.map((v) => {
        if (v.flat === flat) return { ...v, status: 'in-progress', arrivalTime: v.arrivalTime || ts };
        if (v.status === 'in-progress') return { ...v, status: 'completed', departureTime: ts };
        return v;
      })
    );
    setStaffLogs((prev) => [
      { id: `sl-${Date.now()}`, staffId: 'STF-101', staffName: 'Sunita Patel', event: `Arrived at Flat ${flat} (Resident Notified)`, flat, time: ts },
      ...prev.slice(0, 14),
    ]);
    setStaffMessage(`Visit started at Flat ${flat} (${ts}). Only Flat ${flat} resident received arrival alert.`);
  }, []);

  const completeCurrentMaidVisit = useCallback(() => {
    const ts = nowTimeStr();
    let completedFlat = '';
    setMaidVisits((prev) =>
      prev.map((v) => {
        if (v.status === 'in-progress') {
          completedFlat = v.flat;
          return { ...v, status: 'completed', departureTime: ts };
        }
        return v;
      })
    );
    if (completedFlat) {
      soundEngine.playApprove();
      setStaffLogs((prev) => [
        { id: `sl-${Date.now()}`, staffId: 'STF-101', staffName: 'Sunita Patel', event: `Completed Visit at Flat ${completedFlat}`, flat: completedFlat, time: ts },
        ...prev.slice(0, 14),
      ]);
      setStaffMessage(`Flat ${completedFlat} visit completed at ${ts}. Ready for next flat or exit.`);
    } else {
      setStaffMessage('No active in-progress flat visit. Click a flat visit button first.');
    }
  }, []);

  const moveToNextMaidFlat = useCallback(() => {
    const next = maidVisits.find((v) => v.status === 'pending');
    if (next) {
      simulateFlatVisit(next.flat);
    } else {
      completeCurrentMaidVisit();
      setStaffMessage('All 3 authorized flat visits complete! Ready to simulate society exit.');
    }
  }, [maidVisits, simulateFlatVisit, completeCurrentMaidVisit]);

  const simulateMaidExit = useCallback(() => {
    const ts = nowTimeStr();
    soundEngine.playClick();
    setMaidVisits((prev) =>
      prev.map((v) => (v.status === 'in-progress' ? { ...v, status: 'completed', departureTime: ts } : v))
    );
    setStaffList((prev) =>
      prev.map((s) => (s.id === 'STF-101' ? { ...s, attendanceStatus: 'exited', exitTime: ts } : s))
    );
    setStaffLogs((prev) => [
      { id: `sl-${Date.now()}`, staffId: 'STF-101', staffName: 'Sunita Patel', event: 'Society Exit · Attendance Session Closed', time: ts },
      ...prev.slice(0, 14),
    ]);
    setGateLogs((logs) => [
      {
        id: `stf-out-${Date.now()}`,
        timestamp: ts,
        vehicleNumber: 'STAFF-PASS',
        visitorName: 'Sunita Patel (Maid Exit)',
        type: 'Exit',
        flat: 'Attendance Closed',
        decision: 'Exited',
      },
      ...logs.slice(0, 14),
    ]);
    setStaffMessage(`Sunita Patel exited society at ${ts}. Attendance session closed across all dashboards.`);
  }, []);

  const toggleRevokeMaidAccess = useCallback(() => {
    soundEngine.playReject();
    setStaffList((prev) =>
      prev.map((s) => {
        if (s.id !== 'STF-101') return s;
        const nextVer: StaffVerification = s.verificationStatus === 'revoked' ? 'verified' : 'revoked';
        setStaffMessage(
          nextVer === 'revoked'
            ? 'Sunita Patel (STF-101) access REVOKED. Security gate will block entry.'
            : 'Sunita Patel (STF-101) access RESTORED to Verified.'
        );
        return { ...s, verificationStatus: nextVer };
      })
    );
  }, []);

  const addStaffProfile = useCallback(
    (profile: { name: string; role: StaffRole; mobile: string; flat: string }) => {
      if (!profile.name.trim()) return;
      const id = `STF-${107 + staffList.length}`;
      const initials = profile.name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      soundEngine.playApprove();
      setStaffList((prev) => [
        ...prev,
        {
          id,
          name: profile.name.trim(),
          role: profile.role,
          mobile: profile.mobile || '98XXX X0000',
          initials: initials || 'ST',
          avatarColor: '#E9A23B',
          verificationStatus: 'verified',
          authorizedFlats: [profile.flat || 'A-101'],
          shift: 'Morning · 8:00 AM – 12:00 PM',
          attendanceStatus: 'not-arrived',
          consentSigned: true,
        },
      ]);
      setStaffMessage(`Registered ${profile.name} (${profile.role}) for Flat ${profile.flat || 'A-101'}.`);
    },
    [staffList.length]
  );

  const resetStaffDemo = useCallback(() => {
    soundEngine.playClick();
    setStaffList(INITIAL_STAFF);
    setMaidVisits(INITIAL_MAID_VISITS);
    setStaffLogs([
      { id: 'sl-1', staffId: 'STF-102', staffName: 'Ramesh Solanki', event: 'Society Entry Verified', time: '08:06:12' },
      { id: 'sl-2', staffId: 'STF-104', staffName: 'Kavita Parmar', event: 'Flat B-105 Check-In', flat: 'B-105', time: '09:07:15' },
      { id: 'sl-3', staffId: 'STF-103', staffName: 'Rekha Devi', event: 'Society Exit Recorded', time: '10:52:19' },
    ]);
    setStaffMessage('Staff demo reset. Ready for Sunita Patel’s morning entry scenario.');
  }, []);

  const resetHardwareDemo = useCallback(() => {
    clearTimers();
    soundEngine.playClick();
    setSlots(generateInitialSlots());
    setHardware(ONLINE_HARDWARE);
    setGateState('closed');
    setSelectedSlotId(null);
    setWrongParkingAlert({
      active: false,
      slotId: 'C-012',
      ownerName: 'Ananya Sharma',
      ownerFlat: 'A-804',
      ownerPlate: 'GJ-01-SM-2027',
      intruderPlate: 'GJ-05-ZZ-7812',
      intruderInfo: 'Unregistered Visitor Vehicle',
      timestamp: '',
      status: 'idle',
      message: 'No unauthorized parking detected.',
    });
    setHwDemo({
      mode: 'idle',
      stage: 'idle',
      vehicleType: 'car',
      plate: 'GJ-01-CA-8420',
      rfidTag: 'RFID-C8420',
      ownerName: 'Priya Mehta',
      flatNumber: 'A-804',
      slotId: null,
      message: 'Demo reset: 100 Car + 100 Bike slots restored. All 7 devices online.',
      sensorPing: false,
      hardwareFailureActive: false,
      manualOverridePending: false,
      lastUpdated: nowTimeStr(),
    });
  }, []);

  const resetDemo = useCallback(() => {
    clearTimers();
    soundEngine.playClick();
    setSlots(generateInitialSlots());
    setSelectedSlotId(null);
    setZoneFilter('ALL');
    setGateState('closed');
    setScenario('idle');
    setScenarioStep(0);
    setVehicleProgress(0.18);
    setActiveVehicle(DEFAULT_VEHICLE);
    setPendingApproval(false);
    setGateMessage('Demo reset to baseline: 200 total, 142 occupied, 58 available.');
    setGateLogs(INITIAL_LOGS);
    setLastEnteredSlot(null);
    setDelivery({
      type: 'food',
      partnerName: DELIVERY_PRESETS.food.name,
      mobile: DELIVERY_PRESETS.food.mobile,
      vehicleNumber: DELIVERY_PRESETS.food.vehicle,
      flatNumber: DELIVERY_PRESETS.food.flat,
      status: 'arrived',
      step: 0,
      residentNote: 'Delivery partner stopped at main gate. Register to alert resident.',
    });
  }, []);

  return (
    <SocietyContext.Provider
      value={{
        sceneIndex,
        setSceneIndex,
        nextScene,
        prevScene,
        lighting,
        setLighting,
        muted,
        toggleMute,
        slots,
        selectedSlotId,
        setSelectedSlotId,
        zoneFilter,
        setZoneFilter,
        parkingStats,
        toggleSlotStatus,
        gateState,
        scenario,
        scenarioStep,
        vehicleProgress,
        activeVehicle,
        pendingApproval,
        gateMessage,
        gateLogs,
        runScenario,
        decideVisitorApproval,
        simulateVehicleExit,
        resetDemo,
        lastEnteredSlot,
        delivery,
        setDeliveryType,
        updateDeliveryField,
        registerDelivery,
        approveDelivery,
        rejectDelivery,
        completeDelivery,
        resetDelivery,
        hardware,
        hwDemo,
        carStats,
        bikeStats,
        simulateCarEntry,
        simulateBikeEntry,
        simulateCarExit,
        simulateBikeExit,
        simulateUnauthorizedVehicle,
        toggleHardwareFailure,
        toggleHardwareDevice,
        confirmManualHardwareVerify,
        resetHardwareDemo,
        wrongParkingAlert,
        simulateWrongParking,
        dispatchSecurityForWrongParking,
        resolveWrongParking,
        staffList,
        maidVisits,
        staffLogs,
        staffMessage,
        simulateMaidEntry,
        simulateFlatVisit,
        completeCurrentMaidVisit,
        moveToNextMaidFlat,
        simulateMaidExit,
        toggleRevokeMaidAccess,
        addStaffProfile,
        resetStaffDemo,
      }}
    >
      {children}
    </SocietyContext.Provider>
  );
};

export function useSociety() {
  const ctx = useContext(SocietyContext);
  if (!ctx) throw new Error('useSociety must be used inside SocietyProvider');
  return ctx;
}
