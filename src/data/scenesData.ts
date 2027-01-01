export interface SceneConfig {
  id: string;
  index: number;
  label: string;
  shortLabel: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  hasOverlayPanel: boolean;
}

export const SCENES: SceneConfig[] = [
  {
    id: 'opening',
    index: 0,
    label: '01 · Township Reveal',
    shortLabel: 'Reveal',
    eyebrow: 'A Proposed SaaS Concept by Albiorix Technology',
    headline: 'Imagine a Society Where Everything Just Works.',
    subtitle: 'One Platform. Complete Community Intelligence.',
    cameraPos: [38, 28, 46],
    cameraTarget: [0, 3, -2],
    hasOverlayPanel: false,
  },
  {
    id: 'gate',
    index: 1,
    label: '02 · Smart Gate Demo',
    shortLabel: 'Smart Gate',
    eyebrow: 'Signature Interactive Scenario · Demo Simulation',
    headline: 'Your Society Gate. Now Intelligent.',
    subtitle: 'ANPR verification, live approvals, sliding gate & boom barrier synchronized with parking.',
    cameraPos: [-2.5, 6.2, 31.5],
    cameraTarget: [0, 2.2, 16.5],
    hasOverlayPanel: true,
  },
  {
    id: 'delivery-demo',
    index: 2,
    label: '03 · Food Delivery Demo',
    shortLabel: 'Delivery',
    eyebrow: 'Interactive Delivery Flow · Demo Simulation',
    headline: 'Every Delivery. Smartly Connected.',
    subtitle: 'From Gate Arrival to Resident Notification.',
    cameraPos: [7.8, 4.2, 29.0],
    cameraTarget: [1.6, 1.8, 19.2],
    hasOverlayPanel: true,
  },
  {
    id: 'hardware-demo',
    index: 3,
    label: '04 · Vehicle & Hardware Demo',
    shortLabel: 'HW Demo',
    eyebrow: 'RFID · ANPR · Boom Barrier · Parking Sensors · Demo Simulation',
    headline: 'Smart Vehicle & Parking Hardware.',
    subtitle: '100 Car (C-001–C-100) + 100 Bike (B-001–B-100) slots synchronized with live hardware simulation.',
    cameraPos: [14, 15, 29],
    cameraTarget: [8, 1.5, 4],
    hasOverlayPanel: true,
  },
  {
    id: 'staff-demo',
    index: 4,
    label: '05 · Domestic Staff & Maid Mgmt',
    shortLabel: 'Staff Mgmt',
    eyebrow: 'Event-Based Attendance · Privacy First · Demo Simulation',
    headline: 'Trusted Staff. Verified Every Morning.',
    subtitle: 'Track domestic help gate entries, authorized flat visits, and attendance without invasive GPS tracking.',
    cameraPos: [-10, 8.5, 26],
    cameraTarget: [-3, 2, 12],
    hasOverlayPanel: true,
  },
  {
    id: 'parking',
    index: 5,
    label: '06 · Smart Parking',
    shortLabel: 'Parking',
    eyebrow: 'Live 3D Slot Visualization · 200 Slots (Demo)',
    headline: 'Know Exactly How Much Parking Is Available.',
    subtitle: 'Every slot synchronized across the 3D deck, main gate LED display, and admin dashboard.',
    cameraPos: [26, 22, 16],
    cameraTarget: [19, 0.5, -2],
    hasOverlayPanel: true,
  },
  {
    id: 'resident-app',
    index: 6,
    label: '07 · Resident Mobile App',
    shortLabel: 'Mobile App',
    eyebrow: 'Interactive Concept Prototype',
    headline: 'Your Entire Society. In Your Pocket.',
    subtitle: 'Approvals, maintenance, bills, parking, amenities, and community updates in one serene app.',
    cameraPos: [-24, 15, 22],
    cameraTarget: [-8, 5, -6],
    hasOverlayPanel: true,
  },
  {
    id: 'maintenance',
    index: 7,
    label: '08 · Smart Maintenance',
    shortLabel: 'Maintenance',
    eyebrow: 'Ticket Lifecycle & Asset Care',
    headline: 'From Complaints to Complete Resolution.',
    subtitle: 'Track plumbing requests, staff SLAs, and recurring building safety inspections centrally.',
    cameraPos: [-18, 19, -22],
    cameraTarget: [-4, 6, -10],
    hasOverlayPanel: true,
  },
  {
    id: 'finance',
    index: 8,
    label: '09 · Finance & Transparency',
    shortLabel: 'Finance',
    eyebrow: 'Illustrative Society Ledger',
    headline: 'Every Rupee. Accountable and Visible.',
    subtitle: 'Real-time maintenance collection, vendor payouts, emergency reserves, and digital receipts.',
    cameraPos: [14, 16, -24],
    cameraTarget: [0, 4, -8],
    hasOverlayPanel: true,
  },
  {
    id: 'security',
    index: 9,
    label: '10 · Security & Visitors',
    shortLabel: 'Security',
    eyebrow: 'Guard Tablet Experience · Demo',
    headline: 'Safer Communities Through Smarter Entry.',
    subtitle: 'QR/OTP passes, domestic help attendance, cabs, deliveries, and instant emergency alerts.',
    cameraPos: [10, 5.2, 26.5],
    cameraTarget: [0, 2.1, 17],
    hasOverlayPanel: true,
  },
  {
    id: 'amenities',
    index: 10,
    label: '11 · Amenities & Community',
    shortLabel: 'Amenities',
    eyebrow: 'Interactive 3D Clubhouse Zone',
    headline: 'More Than a Society. A Connected Community.',
    subtitle: 'Reserve the clubhouse, party hall, gym, pool, or sports courts with conflict-free calendars.',
    cameraPos: [-32, 14, 11],
    cameraTarget: [-19, 1.5, 4],
    hasOverlayPanel: true,
  },
  {
    id: 'ecosystem',
    index: 11,
    label: '12 · User Ecosystem',
    shortLabel: 'Roles',
    eyebrow: 'Multi-Role Access Architecture',
    headline: 'One Platform. Every Stakeholder Connected.',
    subtitle: 'Click any role in the society hierarchy to inspect responsibilities and permissions.',
    cameraPos: [0, 32, 36],
    cameraTarget: [0, 2, -4],
    hasOverlayPanel: true,
  },
  {
    id: 'differentiation',
    index: 12,
    label: '13 · Market Differentiation',
    shortLabel: 'Compare',
    eyebrow: 'Honest Positioning & Opportunity',
    headline: 'Beyond Traditional Society Management.',
    subtitle: 'Acknowledging established market leaders while framing SmartSociety 360’s proposed edge.',
    cameraPos: [28, 19, -20],
    cameraTarget: [0, 4, -2],
    hasOverlayPanel: true,
  },
  {
    id: 'architecture',
    index: 13,
    label: '14 · Technical Architecture',
    shortLabel: 'Tech Arch',
    eyebrow: 'Multi-Tenant SaaS Foundation',
    headline: 'Built to Scale Across Communities.',
    subtitle: 'Independent tenant isolation, modular core services, and hardware-ready integration layers.',
    cameraPos: [-30, 24, -18],
    cameraTarget: [0, 3, -2],
    hasOverlayPanel: true,
  },
  {
    id: 'business-model',
    index: 14,
    label: '15 · Business Model',
    shortLabel: 'Revenue',
    eyebrow: 'Illustrative SaaS Economics',
    headline: 'An Opportunity to Build a Recurring SaaS Business.',
    subtitle: 'Explore subscription assumptions and model MRR/ARR across societies and flat counts.',
    cameraPos: [22, 14, 30],
    cameraTarget: [4, 4, 0],
    hasOverlayPanel: true,
  },
  {
    id: 'roadmap',
    index: 15,
    label: '16 · Product Roadmap',
    shortLabel: 'Roadmap',
    eyebrow: 'Phased Execution Strategy',
    headline: 'From Validation to Scalable Township Platform.',
    subtitle: 'A disciplined six-phase rollout minimizing technical risk and hardware dependency.',
    cameraPos: [-16, 20, 30],
    cameraTarget: [0, 4, 0],
    hasOverlayPanel: true,
  },
  {
    id: 'finale',
    index: 16,
    label: '17 · Final Vision',
    shortLabel: 'Vision',
    eyebrow: 'Albiorix Technology · Product Concept Pitch',
    headline: 'One Society. One Intelligent Ecosystem.',
    subtitle: 'Beyond Society Management. Into Intelligent Living.',
    cameraPos: [30, 17, 36],
    cameraTarget: [0, 2.5, 4],
    hasOverlayPanel: false,
  },
];

export interface RoleNode {
  id: string;
  title: string;
  group: string;
  summary: string;
  responsibilities: string[];
  permissions: string[];
  children?: RoleNode[];
}

export const ROLE_TREE: RoleNode = {
  id: 'society',
  title: 'SOCIETY',
  group: 'Tenant Root',
  summary: 'Isolated multi-tenant community instance with its own branding, policies, parking layout, and financial books.',
  responsibilities: [
    'Houses all towers, flats, common assets, and parking zones',
    'Defines society bylaws, approval workflows, and billing cycles',
    'Maintains independent audit trail and role-based access control',
  ],
  permissions: ['Tenant Isolation', 'Policy Engine', 'Audit Logging', 'Custom Branding'],
  children: [
    {
      id: 'committee',
      title: 'Management Committee',
      group: 'Governance',
      summary: 'Elected residents overseeing society operations, budgets, policies, and escalations.',
      responsibilities: ['Strategic governance', 'Annual budget approvals', 'Vendor empanelment'],
      permissions: ['Executive Dashboard', 'Full Reports', 'Policy Configuration'],
      children: [
        {
          id: 'chairman',
          title: 'Chairman',
          group: 'Committee',
          summary: 'Primary escalation authority and community spokesperson overseeing governance health.',
          responsibilities: ['Approve high-value work orders', 'Chair AGM/committee meetings', 'Oversee security & SLA health'],
          permissions: ['Approve > ₹25k Expenses', 'Broadcast Announcements', 'Audit Log Read'],
        },
        {
          id: 'secretary',
          title: 'Secretary',
          group: 'Committee',
          summary: 'Drives day-to-day administration, resident notices, bylaws, and amenity policies.',
          responsibilities: ['Publish notices & polls', 'Coordinate facility team', 'Manage resident onboarding'],
          permissions: ['Manage Notices & Polls', 'Flat & Resident CRUD', 'Amenity Rules'],
        },
        {
          id: 'treasurer',
          title: 'Treasurer',
          group: 'Committee',
          summary: 'Responsible for maintenance collections, vendor payouts, emergency fund, and transparency.',
          responsibilities: ['Monitor dues & defaulters', 'Approve vendor invoices', 'Publish monthly income/expense'],
          permissions: ['Finance Ledger Write', 'Receipt & Billing Engine', 'Bank Reconciliation'],
        },
      ],
    },
    {
      id: 'residents',
      title: 'Residents',
      group: 'Community',
      summary: 'Flat owners and tenants interacting through the SmartSociety 360 mobile app.',
      responsibilities: ['Approve/reject visitors', 'Pay maintenance dues', 'Report issues & book amenities'],
      permissions: ['My Flat & Parking', 'Visitor Approvals', 'Complaints & Bookings'],
      children: [
        {
          id: 'owners',
          title: 'Flat Owners',
          group: 'Residents',
          summary: 'Verified property owners with voting rights, financial visibility, and tenant management.',
          responsibilities: ['Maintain society dues', 'Vote in AGM & polls', 'Manage tenant lease details'],
          permissions: ['Society Poll Voting', 'Finance Summary View', 'Parking Allocation View'],
        },
        {
          id: 'tenants',
          title: 'Tenants',
          group: 'Residents',
          summary: 'Authorized occupants with day-to-day access to security, deliveries, and amenities.',
          responsibilities: ['Pre-approve guests & deliveries', 'Raise maintenance tickets', 'Follow community rules'],
          permissions: ['Visitor/Delivery Approval', 'Ticket Filing', 'Amenity Booking'],
        },
      ],
    },
    {
      id: 'security',
      title: 'Security Team',
      group: 'Gate Operations',
      summary: 'Frontline gate personnel equipped with a simplified tablet interface and live LED sync.',
      responsibilities: ['Verify visitor credentials', 'Trigger approved gate access', 'Log deliveries & staff'],
      permissions: ['Guard Tablet Mode', 'Gate Event Logging', 'SOS Alert Trigger'],
      children: [
        {
          id: 'guards',
          title: 'Gate Guards',
          group: 'Security',
          summary: 'Operate entry/exit lanes, verify OTP/QR codes, and route unknown visitor requests.',
          responsibilities: ['Capture visitor & plate details', 'Send resident approval pings', 'Track domestic help check-ins'],
          permissions: ['Entry/Exit Capture', 'OTP/QR Scan', 'Emergency Intercom'],
        },
        {
          id: 'supervisor',
          title: 'Security Supervisor',
          group: 'Security',
          summary: 'Monitors shift handovers, patrol logs, parking anomalies, and gate response times.',
          responsibilities: ['Manage guard shifts', 'Audit exception entries', 'Coordinate emergency drills'],
          permissions: ['Shift & Roster Admin', 'Full Entry History', 'Incident Reports'],
        },
      ],
    },
    {
      id: 'facility',
      title: 'Facility Team',
      group: 'Operations',
      summary: 'Technical and housekeeping staff keeping lifts, pumps, electricals, and gardens running.',
      responsibilities: ['Execute maintenance tickets', 'Follow preventive schedules', 'Update resolution proofs'],
      permissions: ['Work Order Queue', 'Asset Checklist', 'Completion Upload'],
      children: [
        {
          id: 'maintenance-staff',
          title: 'Maintenance Staff',
          group: 'Facility',
          summary: 'Electricians, plumbers, and technicians resolving resident and common-area tickets.',
          responsibilities: ['Accept assigned tickets', 'Complete work within SLA', 'Log parts/materials used'],
          permissions: ['Task Accept/Complete', 'SLA Timer View', 'Photo Proof Upload'],
        },
        {
          id: 'housekeeping',
          title: 'Housekeeping',
          group: 'Facility',
          summary: 'Sanitation, waste management, and landscaping teams following daily checklists.',
          responsibilities: ['Complete zone cleaning checklists', 'Report fixture damage', 'Maintain garden schedules'],
          permissions: ['Daily Zone Checklist', 'Issue Flagging', 'Attendance Check-in'],
        },
      ],
    },
    {
      id: 'vendors',
      title: 'Vendors',
      group: 'External Partners',
      summary: 'Empaneled AMCs and contractors providing lift, generator, CCTV, and fire safety services.',
      responsibilities: ['Honor AMC schedules', 'Submit digital invoices', 'Maintain service compliance'],
      permissions: ['Scoped Work Orders', 'Invoice Submission', 'Gate Pass Request'],
      children: [
        {
          id: 'service-providers',
          title: 'Approved Service Providers',
          group: 'Vendors',
          summary: 'Long-term AMC partners (lifts, DG sets, fire safety, STPs, water pumps).',
          responsibilities: ['Execute scheduled servicing', 'Upload compliance certificates', 'Track warranty renewals'],
          permissions: ['AMC Schedule Access', 'Compliance Upload', 'Payment Status View'],
        },
        {
          id: 'contractors',
          title: 'Contractors',
          group: 'Vendors',
          summary: 'Project-based civil, painting, solar, or waterproofing contractors with time-bound access.',
          responsibilities: ['Check in workers at gate', 'Meet milestone deadlines', 'Adhere to quiet hours'],
          permissions: ['Time-Bound Gate Pass', 'Milestone Updates', 'Work Permit View'],
        },
      ],
    },
  ],
};

export interface ComparisonRow {
  capability: string;
  mygate: 'standard' | 'some' | 'opportunity';
  nobrokerhood: 'standard' | 'some' | 'opportunity';
  smartsociety: 'proposed' | 'future';
  note: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: 'Visitor, Cab & Delivery Approvals',
    mygate: 'standard',
    nobrokerhood: 'standard',
    smartsociety: 'proposed',
    note: 'Core table-stakes workflow enhanced with seamless 3D gate telemetry.',
  },
  {
    capability: 'Connected 3D Smart Parking Experience',
    mygate: 'opportunity',
    nobrokerhood: 'opportunity',
    smartsociety: 'proposed',
    note: 'Interactive visual slot map linked across guard tablet, resident app & gate board.',
  },
  {
    capability: 'Main Gate Live LED Parking Availability',
    mygate: 'opportunity',
    nobrokerhood: 'opportunity',
    smartsociety: 'proposed',
    note: 'Driven by verified entry/exit events, sensors, or camera-based validation.',
  },
  {
    capability: 'Unified Resident, Security & Admin Suite',
    mygate: 'standard',
    nobrokerhood: 'standard',
    smartsociety: 'proposed',
    note: 'Designed from day one around a single shared state engine.',
  },
  {
    capability: 'Building Asset & Preventive Maintenance',
    mygate: 'some',
    nobrokerhood: 'some',
    smartsociety: 'proposed',
    note: 'Lift, DG, fire, CCTV, and water pump lifecycles paired with resident tickets.',
  },
  {
    capability: 'Society Expense & Receipt Transparency',
    mygate: 'standard',
    nobrokerhood: 'standard',
    smartsociety: 'proposed',
    note: 'Clear rupee-by-rupee ledger connecting resident dues to vendor payouts.',
  },
  {
    capability: 'Configurable Automation Workflows',
    mygate: 'some',
    nobrokerhood: 'some',
    smartsociety: 'proposed',
    note: 'Custom SLA escalation rules, VIP/delivery policies, and committee approvals.',
  },
  {
    capability: 'Hardware-Ready Integration Architecture',
    mygate: 'some',
    nobrokerhood: 'some',
    smartsociety: 'future',
    note: 'ANPR, RFID, boom barriers & sensors proposed for Phase 4 compatibility validation.',
  },
];

export interface MaintenanceTicket {
  id: string;
  title: string;
  flat: string;
  category: 'Plumbing' | 'Electrical' | 'Lift' | 'Civil' | 'Security';
  status: 'Pending' | 'In Progress' | 'Resolved';
  assignee: string;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
}

export const INITIAL_TICKETS: MaintenanceTicket[] = [
  { id: 'T-4082', title: 'Kitchen sink drainage leak', flat: 'A-402', category: 'Plumbing', status: 'In Progress', assignee: 'Ramesh K. (Plumber)', deadline: 'Today, 5:00 PM', priority: 'High' },
  { id: 'T-4081', title: 'Corridor LED flickering (Floor 7)', flat: 'B-701', category: 'Electrical', status: 'Pending', assignee: 'Unassigned', deadline: 'Tomorrow, 11:00 AM', priority: 'Medium' },
  { id: 'T-4079', title: 'Intercom handset audio static', flat: 'C-204', category: 'Security', status: 'In Progress', assignee: 'Vikram S. (Tech)', deadline: 'Today, 6:30 PM', priority: 'Low' },
  { id: 'T-4076', title: 'Master bath shower pressure drop', flat: 'A-904', category: 'Plumbing', status: 'Resolved', assignee: 'Ramesh K. (Plumber)', deadline: 'Completed', priority: 'Medium' },
  { id: 'T-4073', title: 'Balcony railing touch-up paint', flat: 'B-303', category: 'Civil', status: 'Resolved', assignee: 'Suresh M. (Civil)', deadline: 'Completed', priority: 'Low' },
  { id: 'T-4071', title: 'Service lift door sensor delay', flat: 'Tower A', category: 'Lift', status: 'Resolved', assignee: 'AMC Partner', deadline: 'Completed', priority: 'High' },
];

export const RECURRING_ASSETS = [
  { name: 'Lift Servicing (6 Elevators)', cycle: 'Monthly', nextDue: '12 Jan 2027', status: 'On Track', vendor: 'ElevCare AMC' },
  { name: 'DG Generator Load Test', cycle: 'Quarterly', nextDue: '19 Jan 2027', status: 'Scheduled', vendor: 'PowerGrid Services' },
  { name: 'Fire Safety & Hydrant Check', cycle: 'Quarterly', nextDue: '28 Jan 2027', status: 'Scheduled', vendor: 'SafeShield Fire' },
  { name: 'CCTV & NVR Health Audit', cycle: 'Monthly', nextDue: '08 Jan 2027', status: 'Due Soon', vendor: 'OpticGuard Systems' },
  { name: 'Water Pump & STP Calibration', cycle: 'Bi-Weekly', nextDue: '04 Jan 2027', status: 'On Track', vendor: 'AquaPure Ops' },
  { name: 'Housekeeping & Lawn Audit', cycle: 'Daily', nextDue: 'Today, 7:00 PM', status: 'Active', vendor: 'In-House Team' },
];

export const AMENITIES = [
  {
    id: 'clubhouse',
    name: 'Grand Clubhouse Lounge',
    capacity: '40 guests',
    hours: '7:00 AM – 10:30 PM',
    fee: '₹0 (Resident Pass)',
    description: 'Double-height lounge with reading deck, co-working nooks, and garden terrace.',
    slots: [
      { time: '09:00 AM – 11:00 AM', status: 'Available' },
      { time: '11:30 AM – 01:30 PM', status: 'Booked (A-302)' },
      { time: '04:00 PM – 06:00 PM', status: 'Available' },
      { time: '07:00 PM – 09:30 PM', status: 'Booked (B-804)' },
    ],
  },
  {
    id: 'party-hall',
    name: 'Terrace Party Hall',
    capacity: '120 guests',
    hours: '10:00 AM – 11:00 PM',
    fee: '₹5,000 / slot',
    description: 'Private banquet pavilion with catering pantry, acoustic ceiling, and lawn spillover.',
    slots: [
      { time: '11:00 AM – 03:00 PM', status: 'Available' },
      { time: '05:00 PM – 10:30 PM', status: 'Booked (C-501)' },
    ],
  },
  {
    id: 'gym',
    name: 'Fitness Studio & Yoga Deck',
    capacity: '25 members',
    hours: '5:30 AM – 10:00 PM',
    fee: '₹0 (Included)',
    description: 'Strength zone, cardio bay facing the courtyard, and open-air morning yoga deck.',
    slots: [
      { time: '06:00 AM – 07:30 AM', status: '18 / 25 Active' },
      { time: '07:30 AM – 09:00 AM', status: '12 / 25 Active' },
      { time: '06:00 PM – 07:30 PM', status: 'Available' },
    ],
  },
  {
    id: 'pool',
    name: 'Infinity Swimming Pool',
    capacity: '20 swimmers',
    hours: '6:00 AM – 9:00 PM',
    fee: '₹0 (Included)',
    description: 'Temperature-moderated lap pool with shallow kids zone and poolside cabanas.',
    slots: [
      { time: '06:30 AM – 08:00 AM', status: 'Available' },
      { time: '04:30 PM – 06:00 PM', status: 'Kids Coaching' },
      { time: '06:30 PM – 08:00 PM', status: 'Available' },
    ],
  },
  {
    id: 'court',
    name: 'Multi-Sport Courts',
    capacity: '8 players',
    hours: '6:00 AM – 10:00 PM',
    fee: '₹0 (1 hr/day)',
    description: 'Floodlit pickleball and badminton courts with shock-absorbing acrylic surfaces.',
    slots: [
      { time: '06:00 AM – 07:00 AM', status: 'Booked (A-101)' },
      { time: '07:00 AM – 08:00 AM', status: 'Available' },
      { time: '07:00 PM – 08:00 PM', status: 'Booked (B-602)' },
      { time: '08:00 PM – 09:00 PM', status: 'Available' },
    ],
  },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 1',
    title: 'Discovery & Validation',
    window: 'Months 1–2',
    badge: 'Research',
    items: [
      'Interviews with 15–20 residential society committees',
      'Audit existing workflows, pain points & billing habits',
      'Validate pricing tiers & willingness to pay',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'MVP Platform Build',
    window: 'Months 3–6',
    badge: 'Core Build',
    items: [
      'Resident App, Security Tablet App & Admin Dashboard',
      'Visitor Management & Maintenance Ticket Engine',
      'Manual Parking Tracking & Live Gate Display Simulation',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Community Pilots',
    window: 'Months 7–8',
    badge: 'Field Test',
    items: [
      'Deploy in 3–5 partner residential communities',
      'Collect guard usability & resident adoption telemetry',
      'Refine onboarding, billing receipts & SLA alerts',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Hardware Integrations',
    window: 'Months 9–12',
    badge: 'IoT Ready',
    items: [
      'Compatibility validation for ANPR cameras & RFID tags',
      'Boom barrier controller & relay integration layer',
      'Parking sensor & LED board real-time telemetry',
    ],
  },
  {
    phase: 'Phase 5',
    title: 'Analytics & Automation',
    window: 'Months 13–15',
    badge: 'Intelligence',
    items: [
      'Predictive maintenance alerts for lifts, pumps & DG sets',
      'Peak parking demand & visitor pattern analytics',
      'Configurable rule-based society automation',
    ],
  },
  {
    phase: 'Phase 6',
    title: 'Commercial Scaling',
    window: 'Month 16+',
    badge: 'Growth',
    items: [
      'Multi-city partner network & builder tie-ups',
      'Enterprise township tier & custom integrations',
      'Marketplace for verified AMC & home service vendors',
    ],
  },
];
