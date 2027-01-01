# SMARTSOCIETY 360

> **"Beyond Society Management. Into Intelligent Living."**  
> A Proposed SaaS Product Concept by **Albiorix Technology**

An immersive, cinematic **3D interactive HTML presentation** built with **React**, **Three.js / React Three Fiber**, **Drei**, **Tailwind CSS**, and **Lucide Icons**. Instead of a static slide deck, management explores a living 3D luxury residential township with real-time synchronized systems across 14 interactive chapters.

> **Disclaimer:** All resident profiles, vehicle registrations, parking counts, financial ledgers, revenue projections, and hardware integrations (ANPR, RFID, boom barriers, sensors, payment gateways) are **illustrative demo simulations** running locally in the browser. No external APIs or physical security hardware are connected.

---

## Project Structure

```text
smartsociety-360/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── data/
    │   └── scenesData.ts         # 14 scenes, camera rigs, roles, matrix, tickets, amenities, roadmap
    ├── store/
    │   └── societyStore.tsx      # Shared live state: 200 parking slots, gate scenarios, lighting, logs
    ├── utils/
    │   └── sound.ts              # Procedural Web Audio API sound engine (mute toggleable)
    └── components/
        ├── PresentationHUD.tsx   # Executive HUD, top bar, lighting toggle, nav dock & chapter drawer
        ├── scene/
        │   ├── TownshipWorld.tsx     # R3F Canvas, lighting rig (Day/Dusk/Evening), ambient traffic, CameraRig
        │   ├── TownshipBuildings.tsx # Residential towers, clubhouse, pool, courts, fountain & trees
        │   ├── SmartGate.tsx         # Security cabin, guard, ANPR cone, sliding gate, boom barrier & LED board
        │   ├── ParkingDeck.tsx       # 200 interactive clickable 3D slots across 4 zones
        │   └── Vehicles.tsx          # Sculpted sedan, SUV, and delivery van models
        └── panels/
            ├── GatePanel.tsx             # Scenarios A/B/C, live stepper, Approve/Reject & audit log
            ├── ParkingPanel.tsx          # Consistent counts (200/142/58/12), zone filter & slot inspector
            ├── ResidentAppPanel.tsx      # Smartphone mockup with 12 clickable modules
            ├── MaintenancePanel.tsx      # Plumbing workflow & recurring building asset care
            ├── FinancePanel.tsx          # Ledger, income/expense chart & payment-to-receipt flow
            ├── SecurityPanel.tsx         # Guard tablet, verified vs held entries & SOS alert
            ├── AmenitiesPanel.tsx        # Clubhouse booking calendar & community poll
            ├── EcosystemPanel.tsx        # Interactive multi-role hierarchy tree
            ├── DifferentiationPanel.tsx  # Fair comparison matrix (MyGate, NoBrokerHood)
            ├── ArchitecturePanel.tsx     # Multi-tenant layered SaaS blueprint
            ├── BusinessModelPanel.tsx    # Interactive MRR/ARR revenue calculator
            └── RoadmapPanel.tsx          # 6-phase rollout strategy
```

---

## How to Run Locally

```bash
cd "C:\Users\Albiorix Technology\.gemini\antigravity\scratch\smartsociety-360"
npm install
npm run dev
```

Then open the displayed local URL (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

---

## Presentation Controls

- **Keyboard:** `←` / `→` arrow keys (or `PageUp` / `PageDown`) to move between chapters.
- **3D Exploration:** Drag anywhere on the canvas to orbit and scroll to zoom into towers, the Smart Gate, parking deck, or clubhouse.
- **Lighting:** Switch smoothly between **Day**, **Dusk**, and **Evening** architectural lighting in the top bar.
- **Sound:** Mute / unmute subtle procedural audio cues (ANPR scan, gate servo, approvals).
- **Fullscreen:** Click the maximize button in the top-right corner for executive boardroom projection.
- **Reset Demo:** Click **Reset** in the top bar at any time to restore baseline counts (`200 total · 142 occupied · 58 available`).
