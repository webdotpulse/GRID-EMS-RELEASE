<p align="center">
  <a href="README.md"><img alt="🇬🇧 English" src="https://img.shields.io/badge/🇬🇧_English-Active-0284c7?style=for-the-badge" /></a>
  <a href="README.nl.md"><img alt="🇳🇱 Nederlands (README.nl.md)" src="https://img.shields.io/badge/🇳🇱_Nederlands-README.nl.md-475569?style=for-the-badge" /></a>
  <a href="README.fr.md"><img alt="🇫🇷 Français (README.fr.md)" src="https://img.shields.io/badge/🇫🇷_Français-README.fr.md-475569?style=for-the-badge" /></a>
</p>

<p align="center">
  <strong>🇬🇧 English</strong> &nbsp;|&nbsp; <a href="README.nl.md">🇳🇱 Nederlands (<code>README.nl.md</code>)</a> &nbsp;|&nbsp; <a href="README.fr.md">🇫🇷 Français (<code>README.fr.md</code>)</a>
</p>

<h1 align="center">⚡ GEMS (Grid Energy Management System)</h1>

<p align="center">A lightweight, highly responsive, fully UI-driven Energy Management System (EMS) optimized for Raspberry Pi to monitor, control, automate, and optimize residential solar, battery, EV charging, and grid energy ecosystems.</p>

<p align="center">
  <a href="https://go.dev/"><img alt="Go Version" src="https://img.shields.io/badge/Go-1.24+-00ADD8?style=for-the-badge&logo=go&logoColor=white" /></a>
  <a href="https://vuejs.org/"><img alt="Vue 3" src="https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white" /></a>
  <a href="https://www.sqlite.org/"><img alt="SQLite" src="https://img.shields.io/badge/SQLite-WAL%20Mode-003B57?style=for-the-badge&logo=sqlite&logoColor=white" /></a>
  <a href="https://www.raspberrypi.com/"><img alt="Target Platform" src="https://img.shields.io/badge/Platform-Raspberry%20Pi%205%20%2F%20ARM64-C51A4A?style=for-the-badge&logo=raspberrypi&logoColor=white" /></a>
  <a href="https://openchargealliance.org/"><img alt="OCPP Protocol" src="https://img.shields.io/badge/OCPP-1.6--J-FF6F00?style=for-the-badge&logo=socketdotio&logoColor=white" /></a>
  <img alt="License" src="https://img.shields.io/badge/License-Proprietary-0284c7?style=for-the-badge" />
</p>

<p align="center">
  <a href="manuals/gems-installer-manual.pdf"><img alt="Installer Manual PDF" src="https://img.shields.io/badge/📕_Installer_Manual-PDF_(8.2MB)-0284c7?style=for-the-badge" /></a>
  <a href="manuals/gems-user-manual.pdf"><img alt="User Manual PDF" src="https://img.shields.io/badge/📗_User_Manual-PDF_(8.2MB)-10b981?style=for-the-badge" /></a>
  <a href="docs/GRID-EMS-Return-On-Investment.pdf"><img alt="Return on Investment Brochure PDF" src="https://img.shields.io/badge/📈_ROI_Brochure-PDF_(2.0MB)-f59e0b?style=for-the-badge" /></a>
  <a href="docs/GRID-EMS-Strategy-Guide.pdf"><img alt="Optimal Strategy Guide PDF" src="https://img.shields.io/badge/🧭_Strategy_Guide-PDF_(2.7MB)-059669?style=for-the-badge" /></a>
  <a href="manuals/gems-server-connection-manual.pdf"><img alt="Server Manual PDF" src="https://img.shields.io/badge/☁️_Server_Manual-PDF_(1.1MB)-0284c7?style=for-the-badge" /></a>
  <a href="manuals/gems-p1-meter-manual.pdf"><img alt="P1 Meter Manual PDF" src="https://img.shields.io/badge/⚡_P1_Meter_Manual-PDF_(1.5MB)-10b981?style=for-the-badge" /></a>
  <a href="manuals/gems-supported-hardware-manual.pdf"><img alt="Hardware Reference PDF" src="https://img.shields.io/badge/🔌_Hardware_Reference-PDF_(4.6MB)-0284c7?style=for-the-badge" /></a>
  <a href="manuals/gems-fleet-dlb-manual.pdf"><img alt="EV Fleet & DLB Manual PDF" src="https://img.shields.io/badge/🚗_Fleet_DLB_Manual-PDF_(2.5MB)-10b981?style=for-the-badge" /></a>
  <a href="manuals/gems-solis-easyway-manual.pdf"><img alt="Solis & Easyway UNIV5200 Manual PDF" src="https://img.shields.io/badge/🔋_Solis_%26_UNIV5200-PDF_(3.9MB)-ea580c?style=for-the-badge" /></a>
  <a href="manuals/gems-huawei-manual.pdf"><img alt="Huawei & FusionSolar Manual PDF" src="https://img.shields.io/badge/☀️_Huawei_Manual-PDF_(3.9MB)-dc2626?style=for-the-badge" /></a>
  <a href="manuals/gems-enerlution-manual.pdf"><img alt="Enerlution Hybrid & Storage Manual PDF" src="https://img.shields.io/badge/⚡_Enerlution_Manual-PDF_(3.3MB)-0d9488?style=for-the-badge" /></a>
  <a href="manuals/index.html"><img alt="Documentation Hub" src="https://img.shields.io/badge/💻_Documentation-Hub-8b5cf6?style=for-the-badge" /></a>
</p>

## Key Features

- **Hardware Target**: Deeply optimized for Raspberry Pi (Debian/Linux ARM64). CPU information is intentionally excluded from the UI to maintain a lightweight system profile. The system uses the release tag (`git describe --tags --always`) as its build number.
- **Monolithic Architecture**: A cohesive monolith featuring a Go (Golang) backend acting as a unified API and web server, paired with a modern Vue 3 Single Page Application (SPA).
- **GRID-EMS-SERVER Cloud Integration**: Outbound-only TLS 1.3 mirroring to the central cloud platform (`https://ems.newenergygrid.com`). Supports periodic high-frequency telemetry ingestion, remote command dispatch (`set_strategy_mode`, `set_battery_mode`, `throttle_ev_charger`, `set_relay`), cryptographic device secret authentication, and zero-inbound-port security.
- **Minimal SD Card Wear**: Utilizes a highly tuned local SQLite database configured with Write-Ahead Logging (WAL) mode and batched, in-memory transactional writes.
- **Fully UI-Driven**: Zero YAML configuration required. Add, configure, and remove hardware devices entirely through an intuitive frontend UI (available in English, Dutch, and French).
- **187 Registered Hardware Templates**: Native support for 181 physical hardware templates (plus 6 built-in simulation profiles) covering Solar Inverters, Home Batteries (BESS), EV Chargers (Modbus TCP/RTU, OCPP 1.6-J, EEBUS SHIP/SPINE, Local REST), P1, EEBUS & Modbus Smart Meters, Linear Solar Diverters, 4-State SG-Ready & EEBUS Heat Pumps, Smart Relays, and Certified Installer UI Custom Modbus Profiles.
- **Native EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0`) Smart Grid & Local Device Control**: Full Customer Energy Manager (CEM) stack with persistent ECDSA X.509 / SKI identity, mDNS discovery, DSO Smart Meter Gateway control (`CS-LPC` §14a EnWG consumption dimming with failsafe + `CS-LPP` PV feed-in curtailment), local EEBUS wallbox control (`OPEV` / `OSCEV` / `EVCC` / `EVCEM`), heat pump curtailment (`EG-LPC` / `MA-MPC`), and grid connection point monitoring (`MA-MGCP`).
- **Preferred Reference Hardware Platforms**: Per system architecture guidelines, **RAEDIAN** (NEO, NEX, and Gemini series) is established as the primary reference template for EV Charging Stations and dynamic load balancing, and **Solis** (S5/S6 Hybrid series and Solis Retrofit series) is established as the primary reference template for hybrid solar inverters and battery energy storage.
- **Straight-Through OCPP Smart Forwarder (Proxy) for External Billing & DLB**: Bidirectional straight-through OCPP 1.6-J proxy engine enabling charging stations (such as Raedian and OCPP 1.6-J wallboxes) to connect directly to external CPO billing platforms and employer reimbursement services. GEMS transparently pipelines all OCPP messages while simultaneously snooping meter values, socket status notifications, and transaction events to execute autonomous 1-second Dynamic Load Balancing (DLB). Edge-resilient: if internet connectivity drops, local edge load balancing continues uninterrupted to protect site physical electrical infrastructure.
- **Autonomous EV Fleet Cluster & Dynamic Load Balancing (DLB) (Optional Module)**: Multi-station fleet management supporting clusters of up to **256 charging stations** over OCPP 1.6-J (and up to 64 stations over Modbus TCP on Raspberry Pi 5; configurable default ceiling from 32 up to 256) under a shared electrical ceiling with three operational strategies (`Equal Share`, `Priority Queue` across five tiers `VIP > High > Normal > Low > Solar Only`, and `Solar First`), zero-touch auto-onboarding, and a dedicated multi-bay Fleet Cockpit view. Can be activated or deactivated as an optional module under Settings &rarr; Devices so standard residential setups remain uncluttered.
- **Dynamic Site Optimization Strategies**:
  - *Eco Mode*: Maximizes self-consumption of solar energy and prioritizes local storage over grid feed-in.
  - *Flanders Mode (Predictive Peak Shaving & Monthly Peak Tracking)*: Continuously tracks 15-minute rolling average grid import in SQLite. Proactively throttles EV chargers and discharges home batteries to keep the projected quarter peak under `capacity_peak_limit_kw`. Uses year-aware Flemish VNR *Capaciteitstarief* rates (`2026`: `€53.39/kW/yr`, `2027+`: `€57.74/kW/yr` excl. VAT, plus optional custom `capacity_tariff_kw_year` `20–150 €/kW/yr` and 6% VAT) for invoice-accurate peak savings, features a **Smart Adaptive Ceiling** that maximizes charging speed without extra capacity charges, and protects legacy Flemish solar systems with **Groenestroomcertificaten (GSC)** value protection presets (€90–€450/MWh).
  - *Netherlands Mode (Smart Saldering, Post-2027 Feed-In Rules & Zero-Export)*: Per-phase `3×25A` main-fuse protection and zero-export curtailment logic (`min_profitable_export_price`), with statutory 2026/2027 excl.-VAT *Energiebelasting* presets (`€0.09161` / `€0.08802/kWh`), optional post-saldering *terugleverkosten* (`fixed_feed_in_cost_kwh`), and 2027–2029 `>= 50%` bare-supply export floor advisories.
  - *Dynamic Battery Arbitrage & Negative-Price Solar Headroom*: Integrates 15-minute (`15m`) or clock-hour averaged (`60m`) EPEX Spot Day-Ahead prices, toggleable dual-orientation roof tilt/azimuth solar forecasting (`solar_forecast_enabled`) with automatic roof-shading calibration, configurable SoC bounds (`min_battery_soc` `0%–80%`, `max_battery_soc` `50%–100%`), and de-polluted Weekday/Weekend household load learning to schedule optimal 24-hour battery charging and discharging—including morning **Solar Headroom Hold (`solar_hold`)** that exports profitably in the morning so empty battery capacity absorbs negative-price afternoon solar before inverter curtailment is needed.
  - *Charger-Side EV Departure Target (`+kWh by HH:MM`, Zero Vehicle APIs)*: Optional per-wallbox energy target and departure deadline (tracked strictly from the EV charger's own energy meter on stations such as **RAEDIAN**) that allocates solar surplus and lowest-cost 15-minute windows while respecting main-breaker and Flanders capacity-peak ceilings.
  - *4-State Dual-Relay SG-Ready & Thermal Pre-Heating*: Binds two relay channels (or local REST) into a 4-state SG-Ready heat pump controller (`Lockout`, `Normal`, `Solar/Cheap Recommended`, `Forced Boost`) alongside thermostat comfort pre-heating and last-resort peak shedding.
- **Read-Only Local Integration Surface (MQTT & Modbus TCP)**: Optional zero-dependency outbound MQTT v3.1.1 publisher (with one-click Home Assistant MQTT Auto-Discovery) and opt-in LAN-only Read-Only Modbus TCP server (`FC03`/`FC04`, rejecting external writes) under **Settings &rarr; Network**—exposing live power, phase currents/voltages, kWh counters, and P1 M-Bus Gas (`m³`) & Water (`m³`) indices.
- **Automatic P1 M-Bus Gas (`m³`) & Water (`m³` / `L`) Utility Sub-Metering**: Automatically decodes M-Bus gas (`0-n:24.1.0(003)`, including Belgian `24.2.3`) and drinking water (`0-n:24.1.0(007)`) channels on DSMR / Belgian e-MUCS P1 smart meters (plus HomeWizard, YouLess, ESPHome, and Custom Modbus counters), surfacing daily/monthly/yearly consumption, meter indices, historical charts, PDF report lines, and 1:1 `GRID-EMS-SERVER` telemetry.
- **Benelux 2026/2027 Energy Market, Wallonia 7d/7 Bihoraire & Regional DNO Presets**: Native calculation models for Vattenfall Nederland FlexPrijs, Eneco Dynamic, Frank Energie, TotalEnergies Pixel Dynamic, Mega Smart/Cosy Dynamic, Bolt Dynamisch, Engie Dynamic / Flextime, Luminus Dynamic, Ecopower, Dats 24, Octa+, Trevion, Aspiravi, and Belgian Dual-Tariff (including the mandatory **Wallonia 7d/7 Classic Bihoraire** schedule: Off-Peak `22:00–07:00` & `11:00–17:00`, Peak `07:00–11:00` & `17:00–22:00` Mon–Sun, strictly isolated from Flanders/Brussels/NL), with 2026/2027 DNO presets for Flanders (Fluvius), Brussels (SIBELGA), Wallonia (ORES & RESA flat or CWaPE `Tarif Impact` `ECO`/`MEDIUM`/`PIC`), year-aware Belgian federal special excise (`2026`: `€0.0422/kWh`; `2027+`: `€0.0392/kWh` excl. 6% VAT), Belgian **Synergrid C10/11 Plug & Play `800 W` AC battery cap**, and Dutch *Energiebelasting* (`21%` BTW).
- **Live 24-Hour Effective Tariff Curve Visualizer**: Interactive `15m` / `60m` stacked cost breakdown displaying wholesale spot, supplier markup, DNO network tariffs (including Wallonia `ECO`/`MEDIUM`/`PIC` and 7d/7 Bihoraire midday off-peak bands), excise & VAT, dynamic solar injection price, and negative price curtailment warnings.
- **SunSpec 700-Series (`Models 701 & 704`) DER Compliance**: Automatic fallback discovery for SunSpec Model 701 (DER AC measurement) and Model 704 (active power curtailment `WMaxLimPct` and reactive power `VarSet` dispatch) alongside Model 101–103 / 123 / 124 for IEEE 1547, EN 50549, and Synergrid C10/11 inverters with zero-EEPROM-wear deadman refresh pacing.
- **EV Charger Integration (Preferred Modbus TCP & Native OCPP 1.6-J)**: Direct local control supporting sub-second dynamic current throttling (0A pause & 6A–32A) for Flanders peak shaving and solar matching. **Modbus TCP** is preferred for instantaneous response and allows chargers to remain connected to cloud CPO / split-billing platforms (employer reimbursement backends) over OCPP simultaneously. Alternatively, a built-in native **OCPP 1.6-J** WebSocket server (`ws://<ems-ip>:8887/<ChargePointID>` and `ws://<ems-ip>:8080/api/ocpp/<ChargePointID>`) is available for standalone and proxy chargers.
- **Subnet Network Scanner**: Zero-dependency local network scanner leveraging localized MAC OUI maps to instantly discover and identify supported hardware on your network.
- **Interactive Energy Flow Chart**: Hero element on the dashboard showing active power flow between Grid, Solar, Battery, and Chargers. Clicking any node opens dedicated historical charts and detailed metrics.
- **Reporting & Data Exporting**: Export structured technical logs (`.txt`) via Logger UI and visual energy reports (Daily, Weekly, Monthly, Yearly) in PDF format.
- **Manual & OTA Software Updates & EU CRA (`2024/2847`) Compliance**: Ed25519-signed online OTA updates and offline `.deb` uploads via **Settings &rarr; System Info**, CycloneDX 1.5 SBOM release artifacts, minimum 5-year signed security update support lifecycle (through at least `2031-12-31`), and RFC 9116 coordinated 24h/72h vulnerability handling (`/.well-known/security.txt`).
- **Notifications & Webhook Alerts**: Webhook alerting logic for system errors, consecutive polling failures, and capacity thresholds.

---

## 📸 User Interface Showcase

### ⚡ Dashboard & Live Power Flow
| Desktop PowerFlow Dashboard | Mobile Responsive View |
| :---: | :---: |
| ![Dashboard](screenshots/dashboard.png) | ![Mobile Dashboard](screenshots/dashboard_mobile.png) |

### 🚗 EV Fleet Cluster & Dynamic Load Balancing (Optional Module)
| Multi-Station Fleet Cockpit | Fleet Arbitration & Dynamic Limits |
| :---: | :---: |
| ![Fleet Cockpit](screenshots/fleet_dashboard.png) | ![Fleet Settings](screenshots/fleet_settings_modal.png) |

### 🔍 Click-to-Reveal Historical Modals
| Solar Production & Curtailment | Battery Telemetry & State-of-Charge |
| :---: | :---: |
| ![Solar Modal](screenshots/dashboard_modal_solar.png) | ![Battery Modal](screenshots/dashboard_modal_battery.png) |

| Grid Import/Export & Capacity Peak | EV Charger History & Setpoint |
| :---: | :---: |
| ![Grid Modal](screenshots/dashboard_modal_grid.png) | ![Charger Modal](screenshots/dashboard_modal_charger.png) |

### ⚙️ Strategy & Dynamic Optimization
| Flanders Peak Shaving & Capacity Limits | Multi-Strategy Operational Modes |
| :---: | :---: |
| ![Strategy Tab](screenshots/settings_strategy.png) | ![Strategy Modes](screenshots/settings_strategy_modes.png) |

### 💶 Dynamic Energy Contract & 24h Tariff Curve
| Supplier Contract & Tax Formulas | 24h Interactive Tariff Breakdown Visualizer |
| :---: | :---: |
| ![Contract Tab](screenshots/settings_contract.png) | ![Tariff Visualizer](screenshots/settings_contract_tariffs.png) |

### 🔌 Device Management & Template Wizards
| Configured Devices Management | Add Device Category Wizard |
| :---: | :---: |
| ![Devices Tab](screenshots/settings_devices.png) | ![Add Device Wizard](screenshots/settings_devices_add_modal.png) |

| Inverter Modbus TCP Configuration | Smart Meter P1 Serial/Network Form |
| :---: | :---: |
| ![Inverter Form](screenshots/settings_devices_inverter_form.png) | ![Meter Form](screenshots/settings_devices_meter_form.png) |

| EV Charger Setup (Modbus TCP & OCPP) | Smart Relays & Automation Rules |
| :---: | :---: |
| ![Charger Form](screenshots/settings_devices_charger_form.png) | ![Relays Rules](screenshots/settings_relays_rules.png) |

### 🛠️ Diagnostics, System Info, Webhook Alerts & Central Cloud
| Subnet Hardware Scanner | Real-Time Diagnostics Logger |
| :---: | :---: |
| ![Network Scanner](screenshots/scanner.png) | ![Logger](screenshots/logger.png) |

| System Identity, Backups & Signed OTA Updates | Webhook Alerts & Automated Reports |
| :---: | :---: |
| ![System Info Tab](screenshots/settings_system_info.png) | ![Notifications Tab](screenshots/settings_notifications.png) |

| Central Cloud Server (GRID-EMS-SERVER) | |
| :---: | :---: |
| ![Cloud Settings](screenshots/settings_cloud.png) | |

---

## 🔌 Supported Devices & Step-by-Step Onboarding

GEMS includes **178 native hardware templates** (plus 6 built-in simulation profiles — **184 total**). Adding a device requires 4 simple steps in the web UI:

1. **Scan Subnet**: Go to **Scanner** in the sidebar to discover your device IP and MAC vendor.
2. **Prepare Hardware**: Enable Modbus TCP in your inverter dongle (e.g. Solis S5/S6 Hybrid, Huawei SDongleA, SMA Speedwire, SolarEdge SetApp), enable Modbus TCP in your EV charger (preferred for sub-second throttling & CPO billing coexistence, e.g. RAEDIAN NEO/NEX/Gemini) or configure the charger's OCPP Server URL (`ws://<GEMS-IP>:8887/<ID>`), or toggle *Local API* in your smart meter/Shelly app.
3. **Add Device in UI**: Navigate to **Settings &rarr; Devices &rarr; + Add Device**, select the category, choose the template, and enter the IP/serial parameters.
4. **Verify Telemetry**: Verify that the device card displays <span style="color:#10b981; font-weight:bold;">● Online</span> and watch real-time energy flow on the Dashboard.

### Quick Reference Matrix

| Category | Supported Brands & Templates | Primary Protocols | Key Setup Parameters |
| :--- | :--- | :--- | :--- |
| **Solar & Hybrid Inverters** *(41 templates)* | **Solis (Primary Reference)**, Huawei SUN2000, SMA Sunny Boy/Tripower, Fronius Gen24/Symo, GoodWe, Growatt, SolarEdge, SolaX, SofarSolar, Sungrow, Victron GX, Deye, Sunsynk, FoxESS, SAJ, Senergy, Sigenergy, Enerlution, Alpha ESS, Anker, Afore, Marstek, LG ESS, Enphase, ABB / Fimer, Autarco, Chisage ESS, Delta, HYXiPOWER, KACO blueplanet, KSTAR BluE, Solinteg, Solplanet, KOSTAL Plenticore, FENECON FEMS, Hoymiles DTU, APsystems EZ1-M | Modbus TCP/RTU (Port 502 / 1502), SunSpec M123/M124, Local REST | Host IP, Port, Modbus Slave ID (e.g. `1` or `126`), Rated kW |
| **Dedicated Battery Energy Storage (BESS)** *(20 templates)* | **Solis Retrofit & Easyway BESS (Primary Reference)**, Sessy, VARTA Pulse/Element, Zendure SolarFlow, Tesla Powerwall Gateway, Sonnen, Solarwatt, Siemens Junelight, Pylontech US/Force, Dyness, Duracell Energy, Elecnova C&I, Enerlution BESS, Goneo, Mastervolt MLI Ultra, Power Sonic C&I, Poweroad, Sinexcel PWS, Socomec SUNSYS, Sunwoda AtSmart | Modbus TCP, SunSpec, Local HTTPS/REST | Host IP, Port, Modbus Slave ID, Usable Capacity (kWh) |
| **EV Charging Stations & Wallboxes** *(61 templates)* | **Modbus TCP / RS485 (Preferred & Sub-Second DLB)**: **RAEDIAN NEO / NEX / Gemini (Primary Reference)**, KEBA P30/P40, Webasto Live/Next, Peblar, Phoenix Contact Charx / EV-CC, Veton, Alfen Eve, Mennekes AMTRON, ABB Terra AC, SolarEdge Home EVSE, ABL, Sigenergy, GoodWe HCA, Enovates, ETEK, Etrel, Hardy Barth cPµ1/cPµ2, Heidelberg Energy Control / Amperfied, Sungrow AC011E/AC22E, FoxESS Wallbox, SolaX EV Charger, Vestel EVC04.<br>**OCPP 1.6-J (Straight-Through Proxy & CSMS)**: Huawei FusionCharge, EVBox Elvi/Livo, Schneider EVlink, Siemens VersiCharge, Elli/VW ID. Charger, Alpitronic, Autel, Hager, BMW, Mercedes, Porsche, Fronius Wattpilot, Teltonika TeltoCharge, Wallbox Pulsar Plus, Kempower, Generic External CPO Charger.<br>**REST / Local & Cloud**: go-e Charger Gemini, WARP Charger 2/3, openWB Pro, cFos Power Brain, SmartEVSE, MyEnergi Zappi, Easee, Zaptec, Volt Time Source, Wallbox Cloud, Generic REST Load Gateway | Modbus TCP/RTU (Port 502 / RS485, Preferred for sub-second throttling & external billing coexistence), Straight-Through OCPP Proxy, Native OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`), HTTP REST | Host IP & Modbus Slave ID (for Modbus) or ChargePoint ID (for OCPP), Charge Mode |
| **Grid & Smart Meters** *(40 templates)* | Fluvius / DSMR P1 Serial & Network, HomeWizard Wi-Fi P1, Shelly 3EM / Pro 3EM / Gen3 3EM-63T, Eastron (SDM120/230/630/72D/X96), Chint DTSU666, Carlo Gavazzi (EM112/340/540/24), ABB (A43/B23), Schneider Acti9, Siemens PAC2200, SMA Energy Meter 2.0, KOSTAL KSEM, Huawei EMMA-A02, Fronius Smart Meter IP, Tasmota SML IR, Socomec, WAGO 879, Eltako, Finder, Inepro, Lovato, Acrel, ESPHome, Loxone, Niko, Accuenergy Acuvim/AcuRev, Algodue, Hager, Janitza UMG, Kamstrup, Landis+Gyr, Phoenix Contact EMpro, Weidmüller, YouLess LS120 | Serial DSMR, Modbus TCP/RTU, Local REST, UDP | Serial Port (`/dev/ttyUSB0`) & Baud (`115200`), or Host IP & Port |
| **Smart Relays, Diverters & Heat Pumps** *(12 templates)* | Shelly Plus 1PM / Pro 1PM, Shelly Plus 1 / Pro 1, Shelly Plus 2PM / Pro 2PM, Tasmota Smart Relay, my-PV AC•THOR / AC ELWA 2 Linear Diverter, Askoma ASKOHEAT+ PV Heater, Stiebel Eltron ISG, NIBE S-Series, Daikin Altherma HomeHub, SG-Ready Heat Pump Boost, Modbus Digital I/O Relay, Generic HTTP Relay | Local Gen 2 REST, HTTP JSON, Modbus TCP | Host IP, Port `80` / `502`, Excess Solar Threshold (W) or Spot Price Floor (€) |

> 📖 **Full Step-by-Step Manuals for Every Device**: See the interactive [Device Reference Manual](manuals/devices.html), [Supported_devices.md](Supported_devices.md), or [docs/user_manual.md](docs/user_manual.md).

---

## 🛠️ Official Reference Hardware

GEMS is designed, tested, and validated on the following reference hardware:

| Component | Hardware Specification | Standard / Requirement |
| :--- | :--- | :--- |
| **System Controller & Base** | **Raspberry Pi 5 Reference Hardware**<br>• Raspberry Pi 5 (4GB or 8GB RAM)<br>• Official 27W USB-C PD Power Supply (5V / 5A)<br>• Aluminum Enclosure with Active Cooler<br>• M.2 NVMe PCIe HAT / Base & 16-pin FPC cable<br>• MicroSD Card (for initial bootloader setup) | Recommended reference hardware platform |
| **Internal High-Speed Storage** | **128GB+ M.2 NVMe SSD**<br>• Form Factor: M.2 2280 (or 2230/2242) M-Key<br>• Interface: PCIe Gen 3.0 / Gen 2.0 x4 NVMe<br>• High endurance, low power consumption<br>• Read: up to 1,600+ MB/s / Write: up to 600+ MB/s | Solid-state NVMe storage for zero wear & sub-second latency |

> 📖 **Full Hardware Specifications & Pinouts**: See [docs/hardware_reference.md](docs/hardware_reference.md).

---

## ⚡ Connecting to a Grid Operator Smart Meter (P1 Port & DIY Cable Guide)

GEMS reads real-time grid import, injection, voltage, and phase currents directly from your grid operator's smart meter (e.g., Fluvius in Belgium, Enexis/Liander/Stedin in the Netherlands, or any DSMR 5.0.2 / e-MUCS v1.4 compliant meter).

### 🛠️ What You Need (Bill of Materials)
- **USB-to-UART Serial Dongle**: FTDI FT232R (preferred) or CP2102.
- **RJ11 (6P4C) or RJ12 (6P6C) Telephone Cable**: Standard 4-wire or 6-wire flat telephone cable.
- **Signal Inverter**: The P1 port uses open-collector inverted logic (0V = 1, 5V = 0).
  - *Hardware Inversion*: 1x BC547 NPN transistor, 1x 1kΩ resistor, 1x 10kΩ resistor.
  - *Software Inversion (FTDI only)*: FT232R configured via `ftdi_eeprom` with `invert_rxd=true`.

### 📌 P1 Port Pinout Mapping
| RJ12 Pin | RJ11 Wire | Function | GEMS / USB Connection |
| :---: | :---: | :--- | :--- |
| **Pin 1** | *N/A* | +5V Power Supply | Not needed (Raspberry Pi powers the USB dongle) |
| **Pin 2** | Wire 1 | Data Request (RTS) | Connect to USB +5V (activates continuous data streaming) |
| **Pin 3** | Wire 2 | Data Ground (GND) | Connect to USB GND |
| **Pin 4** | Wire 3 | Not Connected (NC) | Unused |
| **Pin 5** | Wire 4 | Data Line (TxD) | Inverted signal to USB RXD |
| **Pin 6** | *N/A* | Power Ground (GND) | Tied to Pin 3 / USB GND |

> 📖 **Complete Step-by-Step DIY Assembly Guide**: For full circuit schematics, breadboard layouts, multimeter safety checks, Fluvius port activation, and testing commands, read the dedicated **[P1 Meter Manual (PDF)](manuals/gems-p1-meter-manual.pdf)**, **[Interactive P1 Web Guide](manuals/p1-meter.html)**, or **[Markdown P1 Manual](docs/p1_port_manual.md)**.

---

## ⚡ NVMe SSD Bootloader Setup (Enabling NVMe Storage & Boot)

When using a brand-new Raspberry Pi 5 with an NVMe HAT and an M.2 NVMe SSD, the board's factory EEPROM is set to boot exclusively from SD card (`BOOT_ORDER=0xf41`) and does not probe PCIe storage.

### 🌟 3-Minute Quick Fix (Using Raspberry Pi Imager)
1. Insert a MicroSD card into your computer.
2. Open **[Raspberry Pi Imager](https://www.raspberrypi.com/software/)** &rarr; Choose Device: **Raspberry Pi 5** &rarr; Choose OS: **Misc utility images** &rarr; **Bootloader** &rarr; **NVMe/PCIe Boot**.
3. Choose your MicroSD card and click **Write**.
4. Assemble the M.2 NVMe SSD onto the Pi 5 NVMe HAT, insert the MicroSD card, and connect the official 27W power supply.
5. In ~5 seconds, the ACT LED flashes rapidly and the HDMI screen turns **solid green**, confirming the EEPROM is updated (`BOOT_ORDER=0xf461`, `PCIE_PROBE=1`).
6. Unplug power, remove the MicroSD card, and flash `gems-os-image.img.xz` directly to the NVMe SSD (or see [docs/nvme_boot_guide.md](docs/nvme_boot_guide.md) to flash from terminal).
7. Power on without the SD card—the system boots from the NVMe SSD in under 8 seconds!

> 📖 **Detailed NVMe Troubleshooting & Diagnostics**: See [docs/nvme_boot_guide.md](docs/nvme_boot_guide.md).

---

## Deployment & Installation

GEMS is primarily deployed via automated GitHub release artifacts: a pre-configured custom Raspberry Pi OS image and a Debian (`.deb`) package.

### Option A: Custom Raspberry Pi OS Image (Recommended)

The easiest way to deploy GEMS is flashing the pre-built custom Raspberry Pi OS Lite (Bookworm ARM64) image onto an SD card or NVMe SSD.

1. Download `gems-os-image.img.xz` from the latest GitHub release tag (`v*`).
2. Flash the `.img.xz` archive directly using [BalenaEtcher](https://etcher.balena.io/) or [Raspberry Pi Imager](https://www.raspberrypi.com/software/).
3. Insert the media into your Raspberry Pi and boot.

**Out-of-the-Box Setup**:
- **Hostname**: `ems` (accessible at `http://ems` or `http://ems.local`).
- **Nginx Reverse Proxy**: Pre-configured with SSL and WebSocket/SSE proxy support routing to GEMS on port 8080.
- **Kiosk Desktop**: Minimal Wayland desktop (`wayfire`) running under the unprivileged `gems-kiosk` account, autostarting Chromium in kiosk mode targeting `http://127.0.0.1`.
- **Cockpit Web Terminal**: Web-based terminal and system administration available on `https://ems.local:9090` (restricted to authorized installer credentials).
- **Raspberry Pi Connect**: Pre-installed for supervised remote support screen sharing when paired by an authorized installer (unattended auto-accept disabled by default).
- **NVMe Ready**: `dtparam=pciex1` and `dtparam=pciex1_gen=2` pre-configured out-of-the-box.

---

### Option B: Install via Debian Package (.deb)

If you have an existing Debian/Ubuntu ARM64 installation on your Raspberry Pi:

1. Download the latest `gems_*_arm64.deb` package from the release assets.
2. Install the package:
   ```bash
   sudo dpkg -i gems_*_arm64.deb
   sudo apt-get install -f # resolve any missing runtime dependencies
   ```

The package automatically creates a restricted `gems` system user (with `dialout` serial access for P1 and RS485 adapters), installs the appliance service and compiled frontend to `/opt/gems`, and enables and starts `gems.service` via systemd.

---

## Documentation Library

| Guide | Languages / Downloads | Description |
| :--- | :---: | :--- |
| 📈 **[Return on Investment (ROI) Brochure (PDF)](docs/GRID-EMS-Return-On-Investment.pdf)** | [🇬🇧 EN](docs/GRID-EMS-Return-On-Investment.pdf) · [🇳🇱 NL](docs/nl/GRID-EMS-Return-On-Investment-nl.pdf) · [🇫🇷 FR](docs/fr/GRID-EMS-Return-On-Investment-fr.pdf) | **Executive & homeowner ROI brochure** (Quantified payback analysis, solar self-consumption uplift, Flemish capacity tariff savings, dynamic EPEX battery arbitrage, and GSC value protection) |
| 🧭 **[Optimal Strategy Guide — Per Country & Installation (PDF)](docs/GRID-EMS-Strategy-Guide.pdf)** | [🇬🇧 EN](docs/GRID-EMS-Strategy-Guide.pdf) · [🇳🇱 NL](docs/nl/GRID-EMS-Strategy-Guide-nl.pdf) · [🇫🇷 FR](docs/fr/GRID-EMS-Strategy-Guide-fr.pdf) | **Visual 4-page strategy selection playbook** (10-second decision flow, Country × Contract matrix across Flanders, Wallonia, Brussels, Netherlands, Germany & Luxembourg, all 6 1-Click UI presets, residential/all-electric blueprints, EV Fleet DLB modes, and 5-minute commissioning checklist) |
| 📕 **[Installer & Commissioning Manual (PDF)](manuals/gems-installer-manual.pdf)** | [🇬🇧 EN](manuals/gems-installer-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-installer-manual-nl.pdf) · [🇫🇷 FR](manuals/fr/gems-installer-manual-fr.pdf) | **Official printable PDF guide for installers** (Hardware BOM, NVMe setup, onboarding 184 registered device templates, grid limits, Flanders peak shaving, GSC protection, and webhook alerts) |
| 📗 **[Homeowner & User Manual (PDF)](manuals/gems-user-manual.pdf)** | [🇬🇧 EN](manuals/gems-user-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-user-manual-nl.pdf) · [🇫🇷 FR](manuals/fr/gems-user-manual-fr.pdf) | **Official printable PDF guide for end-users** (PowerFlow hero diagram, click-to-reveal modals, EV charging modes, 24h tariff visualizer, smart relays, and PDF reports) |
| ☁️ **[GRID-EMS-SERVER Connection Manual (PDF)](manuals/gems-server-connection-manual.pdf)** | [🇬🇧 EN](manuals/gems-server-connection-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-server-connection-manual-nl.pdf) · [🇫🇷 FR](manuals/fr/gems-server-connection-manual-fr.pdf) | **Official printable PDF guide for cloud & fleet integration** (Outbound TLS 1.3 architecture, hardware token pairing, JSON telemetry ingestion, and remote commands) |
| ⚡ **[P1 Smart Meter & DIY Cable Manual (PDF)](manuals/gems-p1-meter-manual.pdf)** | [🇬🇧 EN](manuals/gems-p1-meter-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-p1-meter-manual-nl.pdf) · [🇫🇷 FR](manuals/fr/gems-p1-meter-manual-fr.pdf) | **Official printable PDF guide for smart meters** (Fluvius/DSMR standard, RJ12/RJ11 pinouts, DIY USB cable assembly with BC547/FTDI, port activation, and GEMS onboarding) |
| 🔌 **[Supported Hardware & Devices Manual (PDF)](manuals/gems-supported-hardware-manual.pdf)** | [🇬🇧 EN](manuals/gems-supported-hardware-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-supported-hardware-manual-nl.pdf) · [🇫🇷 FR](manuals/fr/gems-supported-hardware-manual-fr.pdf) | **Official printable PDF reference for supported devices** (Complete technical register specifications, telemetry parameters, controllable setpoints, and integration wiring for inverters, batteries, EV chargers, smart meters, and relays) |
| ⚡ **[EV Fleet Cluster & Dynamic Load Balancing Manual (PDF)](manuals/gems-fleet-dlb-manual.pdf)** | [🇬🇧 EN](manuals/gems-fleet-dlb-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-fleet-dlb-manual-nl.pdf) · [🇫🇷 FR](manuals/fr/gems-fleet-dlb-manual-fr.pdf) | **Official printable PDF guide for multi-bay EV charging & DLB** (Autonomous edge load balancing, IEC 61851 6A threshold, per-phase fuse defense, solar surplus harvesting, and straight-through OCPP proxying) |
| 🔋 **[Solis Retrofit / Hybrid & Easyway UNIV5200 Manual (PDF)](manuals/gems-solis-easyway-manual.pdf)** | [🇬🇧 EN](manuals/gems-solis-easyway-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-solis-easyway-manual-nl.pdf) · [🇫🇷 FR](manuals/fr/gems-solis-easyway-manual-fr.pdf) | **Official printable PDF guide for Solis & Easyway UNIV5200** (Step-by-step DC parallel & busbar wiring, isolated CAN RJ45 pinouts, binary ADD DIP switches, Eastron `SDM72D-M` & `SDM630-M` smart meter wiring & setup, soft-start pre-charge sequence, SolisCloud App Bluetooth parameters, and optimal GEMS Hybrid vs. Retrofit recipes) |
| ☀️ **[Huawei SUN2000, LUNA2000 & FusionSolar Manual (PDF)](manuals/gems-huawei-manual.pdf)** | [🇬🇧 EN](manuals/gems-huawei-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-huawei-manual-nl.pdf) · [🇫🇷 FR](manuals/fr/gems-huawei-manual-fr.pdf) | **Official printable PDF guide for Huawei & FusionSolar** (Step-by-step FusionSolar App installer configuration for SDongleA-05, EMMA-A02, LUNA2000 battery parameters, RS-485 pinouts, and optimal GEMS regional & battery recipes) |
| ⚡ **[Enerlution Hybrid Inverters & Battery Storage Manual (PDF)](manuals/gems-enerlution-manual.pdf)** | [🇬🇧 EN](manuals/gems-enerlution-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-enerlution-manual-nl.pdf) · [🇫🇷 FR](manuals/fr/gems-enerlution-manual-fr.pdf) | **Official printable PDF guide for Enerlution Inverters & Storage** (Complete 51.2V LV parallel & HV stackable battery wiring, CAN RJ45 pinouts, cold DIP switch addressing, DTSU666/SDM630 meter terminals, Enerlution App commissioning, and 1-Watt GEMS solar curtailment) |
| 💻 [Interactive HTML Documentation Hub](manuals/index.html) | [🇬🇧 EN](manuals/index.html) · [🇳🇱 NL](manuals/nl/index.html) · [🇫🇷 FR](manuals/fr/index.html) | Rich web documentation suite with full-text search (open in browser) |
| 🛠️ [Interactive Installer Manual (HTML)](manuals/gems-installer-manual.html) | [🇬🇧 EN](manuals/gems-installer-manual.html) · [🇳🇱 NL](manuals/nl/gems-installer-manual-nl.html) · [🇫🇷 FR](manuals/fr/gems-installer-manual-fr.html) | Comprehensive field commissioning guide with high-res screenshots and hardware wiring |
| 🏠 [Interactive User Manual (HTML)](manuals/gems-user-manual.html) | [🇬🇧 EN](manuals/gems-user-manual.html) · [🇳🇱 NL](manuals/nl/gems-user-manual-nl.html) · [🇫🇷 FR](manuals/fr/gems-user-manual-fr.html) | Illustrated homeowner operations manual with interactive modals and tariff breakdown |
| ⚡ [Interactive EV Fleet Cluster & DLB Manual (HTML)](manuals/gems-fleet-dlb-manual.html) | [🇬🇧 EN](manuals/gems-fleet-dlb-manual.html) · [🇳🇱 NL](manuals/nl/gems-fleet-dlb-manual-nl.html) · [🇫🇷 FR](manuals/fr/gems-fleet-dlb-manual-fr.html) | Comprehensive guide for multi-bay charging clusters, DLB modes, and straight-through OCPP proxying |
| 🔋 [Interactive Solis & Easyway UNIV5200 Guide (HTML)](manuals/solis.html) | [🇬🇧 EN](manuals/solis.html) · [🇳🇱 NL](manuals/nl/solis.html) · [🇫🇷 FR](manuals/fr/solis.html) | Dedicated Solis Retrofit/Hybrid, Easyway UNIV5200 battery wiring, SolisCloud App, and GEMS optimization guide |
| ☀️ [Interactive Huawei & FusionSolar Guide (HTML)](manuals/huawei.html) | [🇬🇧 EN](manuals/huawei.html) · [🇳🇱 NL](manuals/nl/huawei.html) · [🇫🇷 FR](manuals/fr/huawei.html) | Dedicated Huawei SUN2000, LUNA2000, SDongleA-05, EMMA-A02, and GEMS optimization guide |
| ⚡ [Interactive Enerlution Hybrid & Storage Guide (HTML)](manuals/enerlution.html) | [🇬🇧 EN](manuals/enerlution.html) · [🇳🇱 NL](manuals/nl/enerlution.html) · [🇫🇷 FR](manuals/fr/enerlution.html) | Dedicated Enerlution HY/HYTH inverters, LFPWall/Roller/GroundHV battery wiring, Enerlution App, and GEMS optimization guide |
| ☁️ [Interactive Cloud Server Manual (HTML)](manuals/cloud-server.html) | [🇬🇧 EN](manuals/cloud-server.html) · [🇳🇱 NL](manuals/nl/cloud-server.html) · [🇫🇷 FR](manuals/fr/cloud-server.html) | Web guide for connecting edge GEMS units to central GRID-EMS-SERVER |
| ⚡ [Interactive P1 Meter & DIY Cable Guide (HTML)](manuals/p1-meter.html) | [🇬🇧 EN](manuals/p1-meter.html) · [🇳🇱 NL](manuals/nl/p1-meter.html) · [🇫🇷 FR](manuals/fr/p1-meter.html) | Complete step-by-step DIY guide with electrical diagrams and component shopping list |
| 🔌 [Interactive Supported Hardware Manual (HTML)](manuals/gems-supported-hardware-manual.html) | [🇬🇧 EN](manuals/gems-supported-hardware-manual.html) · [🇳🇱 NL](manuals/nl/gems-supported-hardware-manual-nl.html) · [🇫🇷 FR](manuals/fr/gems-supported-hardware-manual-fr.html) | Comprehensive hardware directory covering supported device templates with search and filtering |
| 🔌 [Device Manuals & Templates](manuals/devices.html) | [🇬🇧 EN](manuals/devices.html) · [🇳🇱 NL](manuals/nl/devices.html) · [🇫🇷 FR](manuals/fr/devices.html) | Complete step-by-step guides for supported hardware templates |
| 📋 [Supported Devices Reference (Markdown)](Supported_devices.md) | [🇬🇧 EN](Supported_devices.md) · [🇳🇱 NL](Supported_devices.nl.md) · [🇫🇷 FR](Supported_devices.fr.md) | Complete register-level hardware specification for all 168 native profiles |
