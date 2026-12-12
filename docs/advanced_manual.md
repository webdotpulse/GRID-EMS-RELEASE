# 📖 GEMS - Advanced Operational Manual

> 🌐 **Language / Taal / Langue / Sprache:** **English** | [Nederlands](nl/advanced_manual.md) | [Français](fr/advanced_manual.md) | [Deutsch](de/advanced_manual.md)

Welcome to the **GEMS Advanced Operational Manual**. This document provides an exhaustive, step-by-step guide explaining how every feature, configuration setting, regional strategy, automation rule, dynamic contract engine, and diagnostic tool in GEMS functions.

> [!TIP]
> **Download Official Field Manuals (PDF):**
> - 📕 **[GEMS Installer & Commissioning Manual (PDF)](../manuals/gems-installer-manual.pdf)** (5.7 MB)
> - 📗 **[GEMS Homeowner & User Manual (PDF)](../manuals/gems-user-manual.pdf)** (3.5 MB)
> - ☁️ **[GEMS GRID-EMS-SERVER Connection Manual (PDF)](../manuals/gems-server-connection-manual.pdf)** (1.1 MB)
> - 💻 **[Interactive Documentation Hub](../manuals/index.html)**


---

## 📑 Table of Contents
1. [Architecture & System Overview](#1-architecture--system-overview)
2. [Dashboard & Hero Energy Flow Monitor](#2-dashboard--hero-energy-flow-monitor)
3. [Regional Strategy Engine](#3-regional-strategy-engine)
4. [Smart Relay & SG-Ready Automation](#4-smart-relay--sg-ready-automation)
5. [Dynamic Tariffs & Contract Calculations](#5-dynamic-tariffs--contract-calculations)
6. [Device Management & Modbus Diagnostics](#6-device-management--modbus-diagnostics)
7. [Native OCPP EV Charging Server](#7-native-ocpp-ev-charging-server)
8. [System Maintenance, Logs & Updates](#8-system-maintenance-logs--updates)

---

## 1. Architecture & System Overview

GEMS (Grid Energy Management System by New Energy Grid & The Charge Grid) is engineered for minimal memory consumption and high responsiveness on the GEMS Controller.

```mermaid
graph TD
    subgraph UI ["GEMS Web Interface"]
        PowerFlow["Hero PowerFlow Diagram"]
        DashGauge["Peak Supervision & Monthly History"]
        TariffVis["24-Hour Tariff Curve Visualizer"]
        SettingsUI["UI Configuration & Relay Rules"]
        LogsUI["Real-time Logger"]
    end

    subgraph Controller ["GEMS Local Edge Controller"]
        Poller["Device Coordinator (260 Registered Templates)"]
        Strategy["Regional Optimization Engine"]
        Pricing["EPEX Spot & Regional Contracts"]
        Storage["Local Time-Series History"]
    end

    Poller -->|Real-Time Telemetry| UI
    Pricing -->|24h Tariffs & Breakdown| UI
    Strategy -->|Dynamic Setpoints| Poller
    Poller -->|Batched Intervals| Storage
```

> [!NOTE]
---

## 2. Dashboard & Hero Energy Flow Monitor

The **Dashboard** is the primary monitoring screen of GEMS.

| Desktop PowerFlow Dashboard | Mobile Responsive View |
| :---: | :---: |
| ![Dashboard Hero](../screenshots/dashboard.png) | ![Mobile Dashboard](../screenshots/dashboard_mobile.png) |

### 2.1 Hero Interactive Power Flow Chart
* **Dynamic Node Rendering:** Grid, Solar Inverter, Battery Storage, EV Charger, and Smart Relays are displayed **only** if configured and active.
* **Animated Power Vectors:** Moving particle lines indicate real-time direction and velocity of energy flow.
* **Click-to-Reveal History Modal:** Clicking any node (e.g. Grid, Battery, Solar, EV Charger) opens a high-resolution historical chart modal with energy totals, self-consumption ratios, and date range filters (Day, Week, Month, Year).

| Battery Telemetry Modal | Solar Production Modal |
| :---: | :---: |
| ![Battery History Modal](../screenshots/dashboard_modal_battery.png) | ![Solar History Modal](../screenshots/dashboard_modal_solar.png) |

| Grid Import/Export Modal | EV Charger History Modal |
| :---: | :---: |
| ![Grid History Modal](../screenshots/dashboard_modal_grid.png) | ![Charger Modal](../screenshots/dashboard_modal_charger.png) |

### 2.2 Flanders Quarter-Hour Peak Demand Monitor (`capaciteitstarief`)
* **Ground-Truth OBIS 1.6.0 Ingestion:** Ingests the digital meter's current quarter-hourly maximum demand reading.
* **Projected Quarter Peak Supervision:** Continuously projects the expected 15-minute average demand across each billing quarter-hour window based on elapsed energy and instantaneous grid draw.
* **Monthly Peak Tracking & Smart Adaptive Ceiling:** GEMS tracks the true monthly peak locally. If an unavoidable domestic peak is incurred during the month, the ceiling dynamically elevates to allow maximum charging speed without exceeding that peak.
* **Status Badges:**
  * **NORMAL (Green):** Projected peak $<80\%$ of contract limit (`capacity_peak_limit_kw`).
  * **WARNING (Amber):** Projected peak between $80\%$ and $99\%$ of contract limit.
  * **THROTTLED (Red):** Projected peak $\ge 100\%$ of contract limit; active throttling engaged.

### 2.3 Visual PDF Energy Report Exporter
* Generates downloadable PDF reports directly from the Dashboard.
* Options for **Last Week**, **Last Month**, **Last 12 Months**, and **All Time** summary metrics.

---

## 3. Regional Strategy Engine

Select your active operational strategy under **Settings &rarr; Site Optimization**:

| Strategy Settings Overview | Operational Strategy Modes |
| :---: | :---: |
| ![Strategy Settings Tab](../screenshots/settings_strategy.png) | ![Strategy Modes](../screenshots/settings_strategy_modes.png) |

```mermaid
flowchart TD
    Start["Control Loop (Every 1s)"] --> ReadState["Read Grid, Solar, Battery & EV State"]
    ReadState --> ModeCheck{"Strategy Mode?"}

    ModeCheck -->|Eco| EcoMode["Prioritize Solar Excess -> Battery -> EV Charger"]
    ModeCheck -->|Flanders| FlandersMode["Check 15-min Projected Peak vs Adaptive Limit"]
    ModeCheck -->|Netherlands| NLMode["Check Dynamic Price vs MinProfitableExport"]

    FlandersMode -->|Peak Overshoot Risk| Throttling["Step Down EV Charger (16A -> 10A -> 6A -> 0A) & Discharge Battery"]
    NLMode -->|Price < MinProfitableExport| Curtailment["Curtail Inverter Active Power Output"]
```

### 3.1 Eco Strategy (`eco`)
* Maximizes solar self-consumption.
* Directs excess solar power first to home battery storage, then to EV chargers, and lastly to thermal/smart relays.

### 3.2 Flanders Peak Shaving Strategy (`flanders`)
* Designed for Belgium (Flanders) capacity tariff regulations.
* Monitors the 15-minute rolling average grid import.
* Dynamically throttles EV chargers and commands battery discharge when total household demand threatens to push the quarter-hourly peak above `capacity_peak_limit_kw`.
* Enforces `peak_shaving_buffer_w` and gradual `peak_shaving_rampup_w` when demand stabilizes.

### 3.3 Netherlands Smart Saldering & Zero-Export (`netherlands`)
* Addresses Dutch grid congestion and feed-in penalty fees.
* **Smart Saldering Sub-Setting:** Evaluates real-time EPEX spot prices against `min_profitable_export_price` (and optional annual export bracket caps *Terugleverstaffel*).
* When injection prices fall below the threshold (or go negative), the strategy curtails solar inverter active power to match household consumption, eliminating unprofitable grid feed-in.

### 3.4 Germany Grid Code, §14a EnWG, *Solarspitzengesetz* & VDE-AR-N 4105 (`country: DE`)
* **§14a EnWG BNetzA BK6-22-300 *EMS-Steuerung* (`steuve_mode: "ems"` vs `"direct"`):** Guarantees `4.2 kW` minimum grid import scaled by the statutory BNetzA simultaneity factor (*Gleichzeitigkeitsfaktor*, `GZF`) across `n` registered controllable loads (*SteuVE*), offsets the grid cap in real time with local rooftop PV surplus so solar continues charging EVs and batteries unimpeded, and commands SG-Ready heat pumps into **State 1 (*EVU-Sperre*)** upon EEBUS `CS-LPC` or **FNN Steuerbox** (`fnn_steuerbox`) dimming signals.
* **February 2025 *Solarspitzengesetz* (§9 & §51 EEG):** Caps net grid export at `60%` of installed PV `kWp` (`de_eeg_60pct_cap_enabled`) after sinking surplus into local batteries, EVs, and heat pumps, and sets negative EPEX Spot DE-LU feed-in remuneration to `€0.00/kWh` with automatic local sinking/curtailment (`de_solarspitzen_neg_curtail`).
* **VDE-AR-N 4105 *Schieflastbegrenzung* (`de_schieflast_limit_enabled`):** Limits single-phase EV chargers and single-phase storage inverters to `≤ 4.6 kVA` (`20.0 A`) asymmetrical phase unbalance on 3-phase connections.

### 3.5 Dynamic Price Arbitrage & Battery Wear Modeling
* Calculates optimal battery charging windows using Day-Ahead EPEX spot prices.
* **Battery Degradation Wear Cost:** Factors configured battery cycle wear costs ($€/\text{kWh}$) into arbitrage spread calculations, ensuring a discharge cycle is executed only when price spreads exceed battery degradation costs.

### 3.6 3-Phase Phase-Aware Load Balancing
* Monitors per-phase currents ($L_1, L_2, L_3$) from 3-phase P1, German SML/D0 IR, or Modbus smart meters.
* Enforces `phase_limit_amps` (e.g., $25\text{A}$ per phase). If any single phase nears the breaker limit, EV chargers are immediately throttled regardless of total aggregate 3-phase power.

---

## 4. Smart Relay & SG-Ready Automation

Configure automated switching rules for domestic hot water boilers, heat pumps, and heavy appliances in **Settings &rarr; Relays**.

| Smart Relays Management | Relay Automation Rules |
| :---: | :---: |
| ![Smart Relays & Switches](../screenshots/settings_relays.png) | ![Relay Rules](../screenshots/settings_relays_rules.png) |

### 4.1 Automation Rule Parameters
* **Condition Types:**
  * `solar_export_exceeds`: Triggers when solar excess exported to the grid exceeds `threshold_watts`.
  * `grid_import_below`: Triggers when grid import falls below `threshold_watts`.
  * `price_below`: Triggers when dynamic electricity spot price drops below configured price.
* **Anti-Short-Cycling Safety Timers:**
  * `min_run_time_seconds`: Forces the relay to stay ON for a minimum duration once activated, preventing rapid cycling damage to compressors or contactors.
  * `min_off_time_seconds`: Forces the relay to remain OFF for a minimum rest duration before reactivation.

### 4.2 SG-Ready Heat Pump Operating Modes
GEMS maps relay contactor states to standard SG-Ready heat pump inputs:
1. **Mode 1 (Grid Lockout / EVU-Sperre):** Forces heat pump OFF during extreme peak periods.
2. **Mode 2 (Normal Operation):** Operates under internal thermostat schedules.
3. **Mode 3 (Solar Excess Recommended):** Increases temperature setpoints to store excess thermal energy.
4. **Mode 4 (Forced Warm-up):** Maximizes thermal storage during negative or zero-cost price windows.

---

## 5. Dynamic Tariffs & Contract Calculations

GEMS calculates real-time effective energy pricing by applying regional tax and provider formulas to raw Day-Ahead EPEX spot prices.

| Energy Contract Configuration | 24-Hour Tariff Visualizer Curve |
| :---: | :---: |
| ![Energy Contract Tab](../screenshots/settings_contract.png) | ![Tariff Visualizer](../screenshots/settings_contract_tariffs.png) |

### 5.1 Supported Regional Provider Presets
* **`Dynamic-DE` (§41a EnWG EPEX Spot DE-LU — Germany):** Presets for Tibber Deutschland, Ostrom SimplyDynamic, Octopus Energy Germany, Rabot Charge, aWATTar DE, and E.ON / Vattenfall / EnBW Dynamic DE with 2026 statutory levies, **`19% MwSt`**, and flat or **§14a EnWG Modul 3 time-variable *Netzentgelte*** (`NT` `00:00–06:00` & `11:00–15:00`, `ST`, `HT` `17:00–21:00`).
* **Vattenfall Nederland FlexPrijs, Eneco Dynamic & Frank Energie (NL):** EPEX Spot NL (`15m`/`60m`) + statutory 2026/2027 *Energiebelasting* + `21%` BTW.
* **TotalEnergies Pixel Dynamic (BE):** EPEX Spot BE + multiplier + markup + base subscription fee.
* **Mega Smart / Cosy Dynamic (BE):** Configurable consumption multiplier, retail markup, and injection fees.
* **Bolt Dynamisch (BE):** 100% local green dynamic contract with pass-through spot pricing.
* **Engie Dynamic & Flextime (BE):** Spot pass-through and multi-tier time-of-use markups.
* **Luminus, Eneco, Frank Energie, Ecopower, Dats 24, Octa+, Trevion, Aspiravi:** Regional Belgian formulas.
* **Belgian Dual-Tariff (Piek/Dal):** Standard peak/off-peak rates (including mandatory 7d/7 Walloon Classic Bihoraire) with 6% BTW and DNO presets.
* **Enovos (Luxembourg):** Dynamic pricing with Creos distribution fees.

### 5.2 Live 24-Hour Effective Tariff Curve Visualizer
The embedded visualizer breaks down electricity costs into 4 stacked components for every quarter-hour / hour:
1. **Raw EPEX Spot Wholesale**
2. **Supplier Markup & Base Fee**
3. **DNO Grid & Transmission (Fluvius / ORES / RESA / SIBELGA / German *Netzentgelte* incl. §14a Modul 3 `NT`/`ST`/`HT`)**
4. **Statutory Taxes & Regional VAT (`6%` BE / `21%` NL / `19%` DE)**
Plus an overlaid stepped curve of **Solar Injection Return** with automated **Negative Price Curtailment Warnings**.

---

## 6. Device Management & Modbus Diagnostics

Manage all system hardware from **Settings &rarr; Devices**.

| Configured Devices Management | Add Device Wizard |
| :---: | :---: |
| ![Devices Management Tab](../screenshots/settings_devices.png) | ![Add Device Modal](../screenshots/settings_devices_add_modal.png) |

### 6.1 Serial Bus & Network Scanner
* Click **Scanner** in the sidebar to discover both physical USB / RS-485 serial hardware and IP endpoints across your local subnet.
* **Serial Port & RS-485 Bus Discovery:** Automatically detects DSMR / e-MUCS P1 smart meters, German mME / iMSys USB optical SML/D0 IR read-heads (`sml_usb_ir`), and RS-485 Modbus RTU inverters, EV chargers, and energy meters (including baud rate, parity, Slave ID, and persistent `/dev/serial/by-id/*` paths), with one-click **+ Configure** prefill and an **Advanced RS-485 Bus Sweep** for custom multi-drop Slave ID ranges.
* **Local Subnet Scanner:** Automatically recognizes the GEMS controller itself (`THIS GEMS CONTROLLER`) and discovers solar inverters, home batteries, smart meters, smart relays, and EV chargers across the local network—even when connected via generic Wi-Fi/Ethernet dongles.

![Hardware Scanner](../screenshots/scanner.png)

### 6.2 Device Reachability Probe
* Click **Test Connection** inside any device dialog.
* Executes an immediate LAN/serial reachability probe, measuring round-trip latency ($ms$) and confirming connectivity before saving settings.

---

## 7. EV Charging: Modbus TCP & Native OCPP Server

### 7.1 Modbus TCP Fieldbus Control (Recommended & Preferred)
**Modbus TCP is the preferred connection option for EV chargers**:
* **Sub-Second Response:** Modbus registers allow GEMS to read phase currents and write amperage limits (6A to 32A) immediately without WebSocket latency, essential for reactive Flanders capacity peak shaving and real-time solar curtailment tracking.
* **CPO / Split-Billing Coexistence:** If your charger connects to an employer billing reimbursement platform or commercial CPO via OCPP, GEMS controls charging power locally over Modbus TCP *without disconnecting or interfering with your cloud billing service*.

```mermaid
sequenceDiagram
    participant EVSE as EV Charger (Raedian / Alfen / Keba / Mennekes / ABB)
    participant GEMS as GEMS Local Fieldbus Controller
    participant Logic as GEMS Optimization Engine
    participant CPO as External CPO CSMS (Optional)

    Note over EVSE,CPO: OCPP Connection to External CPO Platform (Unchanged)
    loop Every 1s - 5s
        GEMS->>EVSE: Read Holding/Input Registers (Active Power, Currents L1/L2/L3)
        EVSE-->>GEMS: Telemetry Data
        GEMS->>Logic: Aggregate Grid + Solar + Storage + EV State
        Logic->>GEMS: Calculate Capacity Ceiling or Solar Surplus Amps
        GEMS->>EVSE: Write Holding Register (Current Limit Amps: 6A - 32A)
    end
```

### 7.2 Native OCPP 1.6-J Server & Optional CSMS Pass-Through Proxy
For chargers without Modbus TCP, GEMS includes an embedded, zero-dependency **OCPP 1.6-J Server** (`ws://<pi-ip>:8887/<ChargePointID>` and `ws://<pi-ip>:8080/api/ocpp/<ChargePointID>`):

```mermaid
sequenceDiagram
    participant EVSE as EV Charger (Raedian / Wallbox / Huawei / Generic OCPP)
    participant GEMS as GEMS Native OCPP Server
    participant Logic as GEMS Optimization Engine

    EVSE->>GEMS: WebSocket Connect (ws://<pi-ip>:8887/<ChargePointID>)
    GEMS->>EVSE: BootNotification Response (Accepted)
    loop Every 5s
        EVSE->>GEMS: StatusNotification / MeterValues (Power W, Current A)
        GEMS->>Logic: Aggregate Site Telemetry
        Logic->>GEMS: Calculate Safe Current Setpoint
        GEMS->>EVSE: SetChargingProfile (Amps Limit)
    end
```

> [!IMPORTANT]
> **Local-First Autonomy & Optional CPO Coexistence:** EV chargers communicate directly with the local GEMS appliance over LAN Modbus TCP or LAN WebSockets so charging and Dynamic Load Balancing continue uninterrupted during internet outages. When external CPO reimbursement is required on OCPP-only wallboxes, the optional **Straight-Through OCPP Proxy** forwards upstream CSMS traffic while enforcing local site current limits at the edge.

---

## 8. System Maintenance, Logs & Updates

| System Identity & Signed Updates | Webhook Alerts & Reporting |
| :---: | :---: |
| ![System Info Tab](../screenshots/settings_system_info.png) | ![Notifications Tab](../screenshots/settings_notifications.png) |

### 8.1 Real-Time Logger & Technical Export
* View live system logs filtered by severity (`INFO`, `WARN`, `ERROR`, `DEBUG`).
* Export full technical diagnostic logs via structured `.txt` download.

![Diagnostics Logger](../screenshots/logger.png)

### 8.2 Signed Over-The-Air & Offline System Updates
* Navigate to **Settings &rarr; System Info** to check for official signed release tags or upload an offline signed firmware update file.
* Click **Install Update** to verify the cryptographic Ed25519 signature and SHA-256 package digest before updating seamlessly without losing local database settings.

---
*Manual Version 9.78.0 — GEMS Documentation Team*
