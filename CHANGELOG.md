# Changelog

All notable changes to the GEMS (Grid Energy Management System) project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> [!NOTE]
> **Privacy & Security Notice:** Changelog entries focus exclusively on user-facing features, improvements, and operational changes. Technical credentials, internal server endpoints, sensitive cryptographic keys, and vulnerability reproduction details are strictly excluded to protect user installations.

---

## [Unreleased]

---

## [v9.85.2] - 2026-12-19

### Changed
- **Unified Material Design 3 Date & Time Picker (`GRID-EMS-SERVER` Lockstep):**
  - Replaced inconsistent browser-native date, time, and timestamp inputs across the Dashboard, EV Departure scheduling, Strategy Advisor, Smart Relays, Tariff Rules, and Configuration Profiles with a unified Material Design 3 picker featuring a 24-hour continuous-swipe clock dial, Monday-first calendar with Year selection, keyboard text-input mode, and full light/dark/high-contrast theme parity across EN, NL, FR, and DE.

---

## [v9.85.1] - 2026-12-18

### Fixed
- **Flanders 3-Phase EV Charging Stability, Solis Low-SoC Battery Maintenance & Offline Charger Diagnostics:**
  - Stabilized 3-phase EV charging in **Charge Now** mode under Flemish capacity tariff ceilings by using smoother proportional current reductions on minor ceiling touches, respecting the configured peak-shaving ramp-up deadband while actively capped, and preventing lagging charger power readings after step-downs from inflating available headroom.
  - Eliminated repeated error log flooding when a local EV charger (such as **Alfen NG9xx**) is temporarily unreachable or undergoing automatic IP relocation, while preserving immediate setpoint dispatch the moment the charger reconnects.
  - Prevented false uncommanded grid-charging warnings and active hold commands during normal low-power BMS cell-protection maintenance charging at the `10%` reserve floor on hybrid battery inverters (such as **Solis**).
  - Added a brief post-reboot local network bring-up grace window so transient `network is unreachable` polls immediately after firmware updates or power restarts do not falsely flag local chargers as degraded in communication health diagnostics.

---

## [v9.85.0] - 2026-12-17

### Added
- **GSL Energy All-in-One Hybrid Storage (`gsl_energy_aio`), Hopewind Commercial String Inverters (`hopewind_inverter`) & Quadrilingual GSL Energy Manual (`GRID-EMS-SERVER` Lockstep):**
  - Added a dedicated local Modbus RTU / TCP hardware template for **GSL Energy All-in-One Hybrid Inverters & LiFePO4 Storage** (including `GSL48-5.5K-20KWH` 5.5 kW / 20 kWh 15S 48 V systems and `GSL-H` hybrid series), providing real-time PV, battery SoC, grid/load telemetry, and automated peak-shaving & tariff-driven charge/discharge control.
  - Added a dedicated local Modbus RTU / TCP hardware template for **Hopewind Commercial & Utility String Inverters** (including the 385 kW `HSHV385K-G02` with `PLC03` / HopeComBox plant logger fallback and SunSpec fallback), supporting high-capacity PV telemetry above 327 kW, active power curtailment (`0–100%`), and reactive power setpoint control.
  - Added a complete quadrilingual (**EN / NL / FR / DE**) installation, wiring, LCD commissioning, and GEMS optimization manual for the **GSL Energy All-in-One Hybrid Inverter & LiFePO4 Storage Unit** (`GSL48-5.5K-20KWH`), including critical 15S (`48.0 V`) LiFePO4 battery voltage guardrails, PV/AC-In/EPS wiring diagrams, and isolated RS-485 pinouts.

### Fixed
- **SMA Sunny Tripower CORE1 & Multi-MPPT String PV Telemetry Accuracy:**
  - Improved solar power readout for pure-PV multi-MPPT **SMA Sunny Tripower** string inverters (such as the 6-MPPT **Sunny Tripower CORE1 `STP 50-40` / `STP 50-41`** and 3-MPPT **Tripower X**) so GEMS reads total aggregate AC generation across all MPPT strings instead of summing only the first two DC trackers, while preserving dedicated DC tracker summation on hybrid battery inverters such as **Sunny Tripower Smart Energy**.

---

## [v9.84.2] - 2026-12-17

### Security
- **Deep-Dive Appliance Privilege Boundaries, LAN Access Control & TLS Chain Hardening (`GRID-EMS-SERVER` Lockstep):**
  - Hardened Debian appliance packaging, service startup units, certificate initialization sandboxing, firmware update staging, and database pre-upgrade backups so the core binary and static web assets remain strictly root-owned and unmodifiable by the unprivileged runtime account, and removed broad network-manager sudoers rules superseded by the dedicated host helper.
  - Required Installer authentication on local **RFID Allowlist** and **EV Charging Session** read/export endpoints, added rate limiting and caching to local diagnostic probe and geocoding routes, verified local TLS leaf-to-CA signature chains on startup, preserved active authentication load counters on PIN rotation, stopped on-demand support SSH daemons cleanly when closing tunnels, and enforced strict input validation across fleet, relay, battery-cost, and network rollback endpoints.

### Fixed
- **Deep-Dive Safety, Real-Time Telemetry, Optimizer, Hardware Drivers & Web UI Hardening (`GRID-EMS-SERVER` Lockstep):**
  - Strengthened real-time electrical protection so urgent battery discharge stops execute immediately during per-phase export breaker overloads, active DSO/IEC-104 curtailment, and EV-dump holds; added full main-breaker, DSO/§14a, and meter-failsafe guardrails to Installer Commissioning active load tests and inverter restoration; and prevented non-phase-switching EV chargers from entering false phase-switch cooldown stalls or over-drawing current.
  - Eliminated telemetry lag on network-attached **P1 Smart Meters** by draining buffered 1 Hz telegrams on every poll cycle, corrected **SMA Energy Meter** Modbus fallback to read true grid PCC phase currents and export energy, and fixed **Huawei**, **EEBUS**, **SML v1.04**, **Shelly Pro EM**, **SG-Ready**, **Smappee MQTTS**, **IEC-104**, and **Custom Modbus** hardware drivers for clean curtailment release, disconnect energy resets, reconnect recovery, and safe relay transitions.
  - Hardened **OCPP Proxy** offline transaction synchronization so completed charging sessions are reliably preserved across mid-session and dual connectivity outages, fixed dual-socket OCPP session energy attribution and reset-to-zero charger baselines, fixed **Energy Sharing Cluster** 15-minute boundary conservation, and protected **BACnet/IP** parsing on 32-bit appliances.
  - Fixed **Winter Fallback** target SoC latching when configured at `100%` or above `MaxBatterySoc`, enabled Belgian **`flex_be`** Super-Dal battery charging, added **EDF Tempo Red** shedding to thermostat-controlled heat pumps, enforced the **Dutch Annual Export Cap** in `Eco` mode, restored **Dynamic Forecast** heat-pump thermal preheat and battery-only retrofit weather forecasting, closed remaining 600-second heat-pump compressor anti-short-cycle gaps, improved **What-If Contract Comparison** for direct dynamic suppliers and generic dynamic tariffs, and aligned **Custom Modbus JSON** imports with the web builder.
  - Fixed **`amd64` OTA Firmware Updates** architecture selection and verification, improved **Cloud Telemetry** reporting of measured heat-pump power and non-dynamic retail tariffs, ensured blocked remote commands report accurate failure status, kept multi-connector EV modes synchronized, serialized commissioning report uploads, and reduced Raspberry Pi SD-card overhead by caching timezones, schedules, and one-time schema checks.
  - Aligned **Mobile Dashboard** self-sufficiency percentages with the desktop dashboard, hydrated **What-If Replay** defaults from active site tariffs, clamped default 25 A **EV Fleet** and fuse-downgrade limits cleanly in **Strategy Advisor** and **Settings**, prevented empty numeric fields from breaking contract previews or saves, fixed desktop viewport resize lockout when closing the mobile sidebar, and debounced tariff visualizer previews.

---

## [v9.84.0] - 2026-12-17

### Security
- **Appliance Factory Reset, OCPP 2.0.1 Authorization, Local Host Helper & Diagnostic Scrubbing (`GRID-EMS-SERVER` Lockstep):**
  - Expanded **Factory Reset** to remove stored local RFID allowlists, EV charging session logs, and pre-reset database backup snapshots so decommissioned or transferred controllers leave no prior site data behind.
  - Strengthened local **OCPP 2.0.1** RFID allowlist enforcement for anonymous and updated charging transactions, hardened local host-helper access checks and remote support tunnel host verification, restricted outbound cloud redirects to the configured server origin over HTTPS, and enhanced diagnostic log and hardware fixture redaction.
- **EU CRA Appliance Hardening, Process Sandboxing & Local Log Redaction (`GRID-EMS-SERVER` Lockstep):**
  - Removed default factory operating-system passwords and disabled SSH by default on newly provisioned Raspberry Pi and ODROID-M1S appliance images so remote support access activates strictly on demand while preserving existing configurations during upgrades.
  - Isolated privileged appliance actions behind a dedicated least-privilege host helper so the core energy management service runs inside a strict systemd sandbox, added automatic credential redaction to local diagnostic log views and exports, and added German (`de`) to the appliance's `security.txt` preferred languages.

### Added
- **Rolling 36-Hour Battery Optimizer, EV & Heat-Pump Co-Optimization, ISO 15118-20 & Extended EEBUS Use Cases:**
  - Extended the dynamic battery planner from a fixed 24-hour window to a rolling **24h–36h (up to 48h)** horizon as soon as next-day wholesale electricity prices publish, with smooth 15-minute linearly interpolated solar forecasts, planner-scheduled battery-to-grid export arbitrage above configured export thresholds, and load co-optimization for scheduled EV departures and heat-pump thermal preheat windows.
  - Added standards-based **OCPP 2.0.1 / ISO 15118-20 `NotifyEVChargingNeeds`** intake and multi-period charging schedule dispatch so compatible EV chargers automatically communicate target SoC, energy needs, and departure times over the charging cable (zero external vehicle cloud logins required), and expanded local **EEBUS** support with **CEVC** (Coordinated EV Charging), **VABD** (Battery Visualization), and **VAPD** (Photovoltaic Visualization).
- **Opt-In Bidirectional Local MQTT Control, Commercial BACnet/IP Client, `amd64` Appliance Packages & Hardware Fixture Export (`GRID-EMS-SERVER` Lockstep):**
  - Added an opt-in **Allow Local MQTT Commands** setting (off by default) enabling safe local Home Assistant and home-automation controls for EV charging mode, battery control mode, and smart relays strictly subordinate to main-breaker, DSO, and battery SoC safety rails, alongside enriched MQTT telemetry (cable EV SoC, heat pump power, active VPP state, and DSO power cap).
  - Added commercial building integration readiness with a lightweight **BACnet/IP** UDP client for HVAC/BMS points, signed **`amd64` Debian appliance packages** alongside `arm64` for industrial x86_64 gateways, and a PII-redacted **Hardware Register Fixture Export** (`?format=fixture`) to help installers verify new device models without exposing site network details.
- **Local RFID Allowlist & Read-Only EV Session `kWh` Attribution CSV (`GRID-EMS-SERVER` Lockstep):**
  - Added local **RFID Allowlist** authorization for OCPP 1.6-J and 2.0.1 charging stations directly on the edge controller (with optional enforcement to block unrecognized RFID tags when operating without an external CPO backend, and one-click synchronization from the cloud portal).
  - Added automatic physical **EV Charging Session Logging** across OCPP and supported Modbus wallboxes, recording delivered `kWh`, RFID tag label, and solar/grid/battery supply share percentages, with one-click read-only **CSV export** for employer reimbursement or external CPO reporting (no payment or invoicing data).
- **Cloud-Backed European Day-Ahead Market Price Fallback (`GRID-EMS-SERVER` Lockstep):**
  - Added automatic fallback to central cloud-cached European day-ahead wholesale prices (covering `BE`, `NL`, `DE-LU`, `FR`, `AT`, and `CH` with CHF conversion) whenever public zero-key feeds are temporarily unreachable, keeping dynamic tariff optimization resilient without per-device API credentials.
- **Installer-Only Edge Controller Health Diagnostics (`GRID-EMS-SERVER` Lockstep):**
  - Added an Installer-PIN-protected **Controller Health Diagnostics** panel inside the Commissioning & Diagnostics view reporting SoC temperature, power-supply undervoltage and thermal-throttling indicators, available memory, free storage space, and database storage size (kept strictly hidden from homeowner views) while reporting periodic health status to the cloud fleet portal for proactive installer alerts.

### Changed
- **Faster Edge Web Interface Startup via Route Splitting & On-Demand Translations:**
  - Optimized the local web dashboard to load secondary views and non-active interface languages on demand, cutting the initial startup JavaScript download by over 85% for snappier responsiveness on mobile devices and Raspberry Pi browsers.
- **Faster Offline Boot, Raspberry Pi Flash-Wear Protection & Self-Healing Database Recovery:**
  - Decoupled controller startup from external network availability so local main-breaker protection, smart-meter polling, and energy flows start immediately on power-up even without internet access.
  - Enabled volatile in-memory system logging on Raspberry Pi appliance images to minimize SD-card flash wear, streamlined database startup version checks, and added automated verified rolling database snapshots with automatic recovery if unexpected power loss corrupts the active database.

### Fixed
- **Post-Wave Reliability, Optimizer Accuracy, EV Protocols & Dashboard Resilience (`GRID-EMS-SERVER` Lockstep):**
  - Improved **Dynamic Forecast** battery arbitrage so Flanders solar production certificates (GSC) no longer distort battery export profitability, enabled automatic execution of planned battery-to-grid export windows above the configured export price threshold, excluded AC-coupled retrofit batteries from hybrid PV inverter capacity estimates, and aligned month-rollover capacity-tariff headroom checks across forecast and EV departure schedules.
  - Improved **Modbus & OCPP EV Charging Session Attribution** so completed charging sessions are reliably saved when wallbox energy counters reset or settle slowly after unplugging, and calculated session solar/grid/battery shares across the full energy-weighted charging duration rather than at the moment of unplugging.
  - Improved **OCPP 1.6-J / 2.0.1**, **ISO 15118-20**, **EEBUS**, **BACnet/IP**, and **Local MQTT** interoperability: harmonized OCPP 1.6-J smart-charging profiles and OCPP 2.0.1 schedule dispatch, preserved manual EV departure times alongside cable-reported charging needs, ignored expired departure deadlines, fixed routed BACnet/IP setpoint writes and object-ID parsing, kept EEBUS consumption and production failsafe timers independent, and aligned local MQTT EV mode commands with live charger controls and safety limits.
  - Improved **SQLite Self-Healing Recovery & Appliance Startup**: ensured automatic database recovery runs before startup checks abort if power loss damages the beginning of the active database, checked available storage space prior to creating rolling backups, and improved systemd host-helper permissions and local diagnostics log access on packaged Raspberry Pi and `amd64` installations.
  - Aligned **Local Web UI Tariff Previews** across Germany (**§14a EnWG Modul 3** grid fees), Luxembourg (**Enovos Dynamic** `8%` VAT), France & Switzerland (standing-fee VAT treatment), and VAT-deductible commercial sites (`business_net`), and added automatic recovery for interrupted lazy-loaded views and rapid interface language switches.

---

## [v9.83.3] - 2026-12-16

### Changed
- **Alfen NG9xx Driver Display Name (`GRID-EMS-SERVER` Lockstep):**
  - Renamed the existing Alfen Modbus TCP charger driver display name from **Alfen Charger** to **Alfen NG9xx** across device setup, hardware catalogs, and quadrilingual hardware manuals to clearly distinguish NG9xx Eve Single / Eve Double models from upcoming Alfen generations while preserving full compatibility with existing installations.

---

## [v9.83.2] - 2026-12-16

### Fixed
- **Meter-Equipped Hybrid Battery PV Charging During Peak-Tariff Hold & Zero-Export Configuration Clarity (`GRID-EMS-SERVER` Lockstep):**
  - Fixed an issue in **Dynamic Forecast** mode where hybrid inverters with their own wired grid meter (such as **Solis** and **Huawei**) could remain locked in an active `0 W` battery hold during pre-peak `"hold"` slots even when surplus solar PV was exporting to the grid, preventing excess solar power from charging the battery while capacity was available. GEMS now cleanly releases the active hold to native Self-Use whenever live PV surplus is detected (while still blocking premature discharge on net import deficits and preserving explicit morning `solar_hold` headroom reservation).
  - Clarified **Allowed Grid Export (kW)** and **Base Export Price Threshold** guidance across the Settings UI (EN/NL/FR/DE) and quadrilingual user/installer manuals so `0 kW` is clearly identified as unlimited fuse capacity and strict `0 W` Zero-Export setup (`Active Inverter Curtailment` with threshold `999` or via the **Strategy Advisor**) is immediately clear.

---

## [v9.83.1] - 2026-12-16

### Fixed
- **Dual-Socket EV Charger Stability (Alfen Eve Double & RAEDIAN Gemini) & Faster Telemetry Sync:**
  - Eliminated repeated 30-second current throttling, 60-second restart/pause cycles, and plug-in ramp drops on auto-detected dual-socket **Alfen Eve Double** and **RAEDIAN Gemini** wallboxes under **Flanders Capacity Tariff** ceilings, accounting for charger meter reporting lag during startup and vehicle plug-in while still throttling immediately for genuine household loads and main-breaker protection.
  - Improved dual-socket load sharing on **Alfen Eve Double** stations so actively charging vehicles receive priority below `12 A`, finished or idle plugged-in vehicles automatically yield surplus capacity to an actively charging partner after a short grace period while keeping a `6 A` ready signal for instant wake-up, and mixed per-socket charge modes (such as Socket 1 on `Eco`/`Solar Only` and Socket 2 on `Charge Now`) remain strictly isolated.
  - Added dual-socket split hysteresis near the `12 A` boundary, accurate per-phase Main Breaker Protection for phase-rotated dual-socket wallboxes (preventing false battery throttling or spurious step-downs), reduced idle Modbus setpoint churn when no vehicle is plugged in, eliminated brief home-battery hold flickers when an EV pauses, and hardened dual-socket polling timeouts and error recovery so transient glitches never reset the second socket's state.

---

## [v9.83.0] - 2026-12-15

### Added
- **Annual & All-Time Estimated Savings Cloud Synchronization (`GRID-EMS-SERVER` Lockstep):**
  - Extended cloud telemetry synchronization to report verified **Year-to-Date** and **All-Time (Lifetime)** estimated GRID-EMS financial savings alongside daily and monthly totals, giving homeowners and multi-site operators full historical savings parity in the cloud portal—including savings recorded locally prior to cloud pairing.

---

## [v9.82.3] - 2026-12-15

### Fixed
- **Round-2 Deep-Dive Hardening — Electrical Safety, Protocols, Pricing, Hardware Drivers & Dashboard Accuracy (`GRID-EMS-SERVER` Lockstep):**
  - Strengthened **Main Breaker**, **German VDE-AR-N 4105 Schieflast**, **§14a EnWG / EEBUS**, and **Fleet Load Balancing** protection for 2-phase EV onboard chargers, Belgian `3×230 V` delta single-phase charging, autonomous Self-Use hybrid batteries, offline/read-only chargers, and configured grid-import ceilings.
  - Resolved PV curtailment deadlocks on hybrid inverters during active battery discharge, improved smooth setpoint ramp filtering against wrong-way overshoot on sudden target drops, stabilized VPP discharge pacing on mixed-speed meters, and corrected clear-sky 7-day solar health alignment and temperature-derating accuracy.
  - Hardened **OCPP 1.6-J / 2.0.1**, **EEBUS LPC/LPP**, **IEC 60870-5-104**, **DSO Modbus**, **Energy Sharing Cluster**, and **LocalBus / MQTT** integrations for accurate line-to-line voltage and 3×230 V delta power math, clean EV unplug resets, failsafe timer recovery, non-operational test-frame isolation, and continuous 15-minute energy reconciliation.
  - Corrected negative retail-price solar self-consumption savings, `business_net` (0% VAT) handling across all tariff modes, French **EDF Tempo** annual standing-charge VAT calculation and autumn DST day transitions, German **§14a Modul 3** grid-fee isolation, What-If benchmark isolation, Austrian catalog defaults, and Dashboard daily/monthly energy conservation charts.
  - Improved hardware driver reliability and recovery across **SMA**, **Solis**, **Huawei**, **RAEDIAN Gemini**, **Linky TIC**, **Austrian/Swiss DLMS**, and **Custom Modbus** devices, preserved historical telemetry across backup restores, protected locally configured alert webhooks across cloud settings updates, and ensured Swiss (`CHF`) currency display consistency across advisors and replay views.

---

## [v9.82.2] - 2026-12-15

### Security
- **Appliance Update, Network Validation & Remote Access Hardening (`GRID-EMS-SERVER` Lockstep):**
  - Hardened firmware update staging, device and outbound network target validation, local administrative rate limits, WebSocket connection caps, and EEBUS grid-operator curtailment peer authorization.
  - Excluded alert webhook URLs from remote settings snapshots and scrubbed sensitive authentication tokens from forwarded diagnostic logs.

### Fixed
- **Main Breaker Safety, Flanders Peak Shaving, Multi-Market Pricing, Forecasting, Protocols & Stability (`GRID-EMS-SERVER` Lockstep):**
  - Strengthened per-phase **Main Breaker Protection** so single-phase EV chargers and batteries without an explicit phase assignment can no longer mask live overloads on other phases, added accurate `230 W/A` current scaling for 3×230V delta two-wire battery connections (`L1-L2`, `L2-L3`, `L3-L1`), and hardened current-direction inference against reactive loads and asymmetric 3×230V delta loads.
  - Improved **Flanders Capacity Tariff** EV peak shaving to cap planned EV charging against remaining 15-minute grid headroom, prevent rapid start/stop contactor cycling via pause cooldown hysteresis, keep `"eco"` mode inside the configured ramp-up deadband, and enforce the 1st-of-month 15-minute grace window on smart-meter monthly peak registers.
  - Excluded solar production certificates (GSC) from battery arbitrage export valuation so batteries do not discharge prematurely during low-price hours, excluded offline or faulted devices from live dashboard power totals, and improved **VDE-AR-N 4105** phase-imbalance protection, **BNetzA §14a** multi-heat-pump and priority EV dimming, automatic 1P/3P solar phase switching, fleet equal-share solar redistribution, VPP charging stability, and multi-rule smart relay control.
  - Preserved explicit `0%` VAT for German VAT-deductible commercial (`business_net`) dynamic contracts, Flemish capacity tariffs, and Dutch export floors; converted Swiss (`CH`) day-ahead spot prices from EUR to CHF using a cached daily ECB reference exchange rate with an automatic fallback feed; corrected Austrian default dynamic markup to avoid double VAT; and aligned default tariff timezones automatically by country.
  - Improved **EDF Tempo** calendar reliability so manual today-color overrides never alter unlogged historical days and promoted Red days persist cleanly across the `06:00` rollover during temporary internet outages.
  - Improved **Savings Reports**, **What-If Simulations**, and **Solar Forecasting** accuracy: lifted 62-day cutoffs on annual/lifetime Flanders peak shaving and smart EV savings, included dedicated PV production submeters in hourly rollups, eliminated negative-price EV double-counting, hydrated Belgian/Luxembourg dynamic defaults in What-If comparisons, added per-inverter AC clipping, weather irradiance hour alignment, solar cell temperature derating, and live unrolled export tracking for Dutch annual export caps.
  - Resolved retried cloud commands being marked failed after already executing, improved OCPP smart-charging proxy protection and OCPP 2.0.1 meter scaling, fixed Energy Sharing Cluster keepalive refreshes and ramp-rate progression, improved dual-socket Alfen and custom Modbus safety clamping, chunked historical database pruning for Raspberry Pi SD-card reliability, restored the live solar curtailment indicator on Power Flow, and prevented background refreshes from overwriting unsaved Settings edits.

---

## [v9.82.1] - 2026-12-15

### Fixed
- **Battery Charge Stability, Meterless Active 0 W Hold, Post-Upgrade Preset Preservation & Boot Resilience (`GRID-EMS-SERVER` Lockstep):**
  - Fixed a control-loop race on meterless AC retrofit batteries (such as **Solis** AC-coupled storage) where fast smart-meter updates immediately after engaging an active `0 W` hold could be misinterpreted as solar surplus and repeatedly release the hold back into uncommanded grid charging.
  - Eliminated periodic grid force-charging oscillations under **Main Breaker Protection** and **Flanders Capacity Tariff** ceilings caused by fast smart-meter readings updating ahead of slower inverter telemetry during battery power ramp-up, while preserving instant safety throttling on real phase overloads.
  - Fixed annual maintenance cleanup of grid voltage diagnostic events so historical records older than 365 days prune cleanly without errors.
  - Automatically preserved existing energy supplier presets during firmware upgrades so post-update cloud synchronization does not clear the active supplier preset.
  - Improved post-reboot startup reliability by waiting for local network readiness before launching the controller service, suppressing transient startup meter/charger/solar-forecast noise while interfaces initialize, and avoiding redundant permission warnings on optional web ports when running behind the local web proxy.

---

## [v9.82.0] - 2026-12-15

### Added
- **Unified 7-Market Contract & Supplier Preset Catalog (`BE` / `NL` / `DE` / `LU` / `FR` / `AT` / `CH`, `GRID-EMS-SERVER` Lockstep):**
  - Added dedicated **Luxembourg (`Dynamic-LU`)** tariff wizard support with verified **8% VAT**, **Enovos Dynamic** preset, and **Creos 2026** volumetric grid-fee presets (`€0.0510/kWh` excl. VAT).
  - Added a global **Customer Segment & VAT** selector (**Private / Residential**, **Business (Commercial VAT)**, and **Business — Net (0% VAT deductible)**) across all seven supported European markets, preserving explicit `0%` VAT optimization for VAT-deductible commercial sites.
  - Added optional **custom 6-rate EDF Tempo tariff editing** (Bleu / Blanc / Rouge HC & HP rates) directly in the Contract configurator alongside official EDF reference presets, plus full dynamic formula editors and regional DNO presets for **France** (Enedis TURPE 7), **Austria** (aWATTar AT, smartENERGY, Spotty, oekostrom, Wiener Netze, Netz NÖ), and **Switzerland** (`CHF`, `8.1% MwSt`, EKZ, BKW, ewz, Groupe E, CKW).
  - Added native support for **negative solar feed-in deductions (export bonuses)** on dynamic tariffs (such as Zonneplan's `-€0.0100/kWh` *Zonnebonus* in the Netherlands).

### Changed
- **Reconciled 2026 Energy Supplier Presets & Clean Structural Contract Modes (`GRID-EMS-SERVER` Lockstep):**
  - Standardized all contract wizards, supplier presets, DNO presets, and both Edge and Cloud Strategy Advisors on a single synchronized 2026 tariff catalog across Belgium, the Netherlands, Germany, Luxembourg, France, Austria, and Switzerland while retaining full backwards compatibility for existing legacy direct-supplier profiles.
  - Updated Wallonia and Brussels flat DNO presets (**ORES**, **RESA**, **Sibelga** 2026/2027) to include Belgian federal excise levies consistently alongside Flemish Fluvius presets, and ensured switching away from hourly (`60m`) supplier presets automatically restores quarter-hour (`15m`) spot settlement when appropriate.

### Fixed
- **Offline Scheduling for Fixed/TOU Markets, Luxembourg VAT & Address Country Detection (`GRID-EMS-SERVER` Lockstep):**
  - Fixed a scheduling issue where spot-independent contracts (**EDF Tempo**, **France Heures Creuses / Pleines**, and **Swiss HT/NT Dual Tariff**) could stall autonomous battery optimization if external day-ahead spot feeds were temporarily unavailable.
  - Corrected Luxembourg default VAT (`8%`) across live pricing, savings, and What-If simulations, anchored postal address country detection to the final address segment so Belgian streets containing foreign country names (such as *Rue de France* or *Avenue de Suisse*) are no longer misclassified, removed Belgian-only contract options from the Dutch Strategy Advisor, and fixed live tariff preview parity across all seven European markets.
  - Added strict validation rejecting unknown contract types and out-of-range formula inputs on API saves while preserving backwards compatibility with existing installations.

---

## [v9.81.6] - 2026-12-14

### Fixed
- **Belgian Dynamic Tariff Presets, Fluvius 2026 Regional DNO Rates & Direct Supplier Formula Sync (`GRID-EMS-SERVER` Lockstep):**
  - Updated the built-in **Luminus Dynamic** preset to reflect the April 2026 Flemish residential tariff terms (including spot multiplier `1.019`, supplier markup with green power & CHP certificate fees `€0.0343/kWh` excl. VAT, annual standing fee `€70.75/yr` excl. VAT, solar feed-in deduction `€0.0127/kWh`, and hourly `60m` `Belpex H` settlement).
  - Added official 2026 regional **Fluvius** DNO presets for all eight Flemish grid areas (Antwerpen, Halle-Vilvoorde, Imewo, Kempen, Limburg, Midden-Vlaanderen, West, and Zenne-Dijle) pre-filling accurate volumetric distribution tariffs plus federal levies and regional capacity tariff rates.
  - Fixed direct supplier dynamic contract profiles (such as **Luminus Dynamic**, **Eneco Dynamic**, and **Engie Dynamic**) so formula adjustments saved from the cloud portal—including solar feed-in deductions—are applied accurately on the edge controller and displayed consistently in the local contract configurator.
  - Hardened local Contract settings persistence so typing into the **Injection Markup Deduction** or other dynamic formula inputs synchronizes immediately without losing direct supplier profile bindings on subsequent saves.
- **Verified 15-Minute Peak-Shaving Savings & Cloud Synchronization (`GRID-EMS-SERVER` Lockstep):**
  - Updated cloud telemetry synchronization for Flemish installations to report the verified 15-minute averaged counterfactual unshaved peak and monthly peak-shaving savings breakdown alongside total monthly savings, ensuring cloud dashboards reflect exact 15-minute peak-shaving performance without inflation from brief load spikes.

---

## [v9.81.5] - 2026-12-14

### Fixed
- **Solar Forecast Post-Reboot Recovery & Cloud Synchronization (`GRID-EMS-SERVER` Lockstep):**
  - Fixed an issue where starting up before the local network interface finished initializing could delay 24-hour solar PV forecast retrieval for 5 minutes and hold back cloud forecast updates for up to 15 minutes after an OTA firmware reboot.
  - Reduced the retry backoff for transient startup network unavailability, automatically reset solar forecast retry timers as soon as cloud connectivity comes online, avoided pushing empty solar curves during transient outages, and skipped solar forecast syncing when solar forecasting is disabled on battery-only sites.

---

## [v9.81.4] - 2026-12-14

### Fixed
- **Automatic Edge Hardware Platform Model Reporting (`GRID-EMS-SERVER` Lockstep):**
  - Updated cloud registration and configuration sync to report the controller's actual detected hardware board and architecture (such as `Hardkernel ODROID-M1S (linux/arm64)`, `Raspberry Pi 4 Model B Rev 1.5 (linux/arm64)`, or `Raspberry Pi 5 Model B Rev 1.1 (linux/arm64)`) instead of a static generic placeholder, ensuring the cloud fleet inventory always displays authentic hardware models automatically.

---

## [v9.81.3] - 2026-12-14

### Fixed
- **RAEDIAN NEO / NEX & Gemini Dual-Socket Modbus Control & Status Accuracy (Protocol V0.8):**
  - Updated **RAEDIAN Gemini** load management to control the station's whole-EVSE aggregate current limit (`0–64 A` in `1 A` steps) instead of splitting and writing an unsupported secondary current register, preventing dual-socket installations from inadvertently shutting off the second socket under moderate budgets.
  - Isolated per-socket Start/Stop controls on **RAEDIAN Gemini** so turning one socket `Off` stops only that socket without interrupting charging on the sibling socket.
  - Corrected IEC 61851 charging-state and cable-lock detection on **RAEDIAN NEO / NEX / Gemini** so plugged-in, waiting, paused, and actively charging vehicles report accurate live connection and socket status across dashboards and dynamic load balancing.
  - Prevented single-socket **RAEDIAN NEO / NEX** wallboxes from being misclassified as dual-socket **Gemini** units during automatic discovery, removed the inaccurate 1P/3P phase-switch capability flag from RAEDIAN discovery results, and updated RAEDIAN setup hints and quadrilingual (`EN` / `NL` / `FR` / `DE`) hardware manuals.

---

## [v9.81.2] - 2026-12-14

### Fixed
- **Alfen Eve Unplugged Socket Idle Status:**
  - Fixed an issue on **Alfen Eve Single/Double** chargers where a healthy, unplugged socket waiting in Alfen's standard Idle State (`E`) or operative standby was displayed as `Fault` on the Power Flow dashboard; GEMS now cross-checks the socket's live **Availability** state so healthy unplugged sockets display `Idle` while genuinely inoperative/faulted sockets continue to report `Fault`.

---

## [v9.81.1] - 2026-12-14

### Fixed
- **Commissioning CT Polarity & Phase-Mapping Step Reliability:**
  - Automatically holds hybrid home batteries (and sibling storage units) at `0 W` during Step 6 (**CT Polarity & Phase-Mapping Check**) and restores autonomous operation afterward so Self-Use battery discharge/charge compensation no longer masks EV or battery grid-meter step responses.
  - Replaced the fixed short EV pause/resume sleep with live EV power settle detection (waiting for clean `0 W` pause before baselining and up to `15 s` with early exit for slow-waking vehicles to ramp up to `+6.0 A`), averaged post-step grid readings over `2 s`, and added clear diagnostics when a plugged-in EV stays at `0 W` (e.g. full battery or in-car schedule).

---

## [v9.81.0] - 2026-12-14

### Added
- **Alfen Eve Double Automatic 2-Channel Detection & Unified Multi-Channel Power Flow (`GRID-EMS-SERVER` Lockstep):**
  - Selecting the **Alfen Charger** Modbus TCP template on Unit ID `1` now automatically detects **Alfen Eve Double** dual-socket stations and exposes both sockets individually for live monitoring and per-socket mode control, while keeping existing manual two-device Unit ID `1` + Unit ID `2` setups cleanly separated without double-counting.
  - Upgraded the local **Power Flow** view so multi-channel and multi-charger installations (including 2- to 4-bay EV Fleet setups) display live per-channel status, power, and mode directly in an integrated split-bay card with per-channel modal controls.

### Fixed
- **EV Fleet `ECO` Mode Solar Respect & Home Battery Drain Protection:**
  - Fixed an issue where enabling EV Fleet Dynamic Load Balancing (`Equal Share`, `Priority`, or `FIFO`) caused chargers set to `ECO` mode to draw unmanaged grid power outside scheduled departure or cheapest dynamic-tariff windows, and prevented low/zero solar readings from triggering phantom solar-surplus charging.
  - Strengthened the home battery discharge guard so active EV charging without sufficient solar surplus holds hybrid home batteries at `0 W` instead of draining stored battery energy into the vehicle (unless peak shaving, forced discharge, or an active VPP event requires battery discharge).
  - Fixed multi-charger telemetry synchronization and per-channel mode switching so all channels of dual-socket and multi-device EV setups remain visible and individually controllable across both local and cloud dashboards, and stale dual-channel layouts clear cleanly when reverted to a single charger.

---

## [v9.80.0] - 2026-12-14

### Added
- **Industrial Headless ARM64 Appliance Image (`ODROID-M1S`) & Onboard Hardware UART Auto-Discovery:**
  - Added official support and automated release packaging for a headless Debian 13 (`arm64`) **Hardkernel ODROID-M1S** edge appliance image (`gems-os-image-odroid-m1s.img.xz`) sharing the unified signed `arm64` `.deb` OTA update stream, wired-only Ethernet hardening, automatic first-boot storage expansion, hardware watchdog supervision, and flash wear protection tailored for soldered eMMC storage.
  - Extended automatic serial port discovery to detect active non-console onboard `/dev/ttyS*` hardware UARTs alongside USB P1/RS-485 adapters and existing expansion HAT UARTs, while automatically excluding active system serial consoles and unbacked virtual ports.

---

## [v9.79.1] - 2026-12-13

### Fixed
- **Post-Update Cloud Firmware Synchronization & Debian Package OTA Compatibility (`GRID-EMS-SERVER` Lockstep):**
  - Included the active firmware build version in cloud configuration synchronization checks so updated edge controllers immediately refresh their reported system firmware information in the central cloud portal after an upgrade.
  - Changed optional utility tools (`curl`, `sqlite3`) in Debian release packages from strict dependencies to recommendations and added a fallback health probe during updates so OTA upgrades install cleanly on existing field appliances without unnecessary package rollbacks.

---

## [v9.79.0] - 2026-12-13

### Changed
- **Unified GRID Suite Material Design 3 Theme, Contrast Tiers & Accessibility Upgrade (`EN` / `NL` / `FR` / `DE`):**
  - Aligned the local edge Web UI with the unified GRID Suite visual identity across Light Mint and Deep Pine-Obsidian Dark themes using a five-tier tonal surface hierarchy and WCAG 2.2 AA/AAA-verified color contrast for primary controls, KPI cards, and status indicators.
  - Added user-selectable **Standard**, **Medium**, and **High Contrast** display tiers in the top navigation bar (automatically honoring OS high-contrast preferences via `prefers-contrast: more`), alongside a keyboard theme shortcut (`Alt+Shift+D`).
  - Improved keyboard, screen-reader, and touch ergonomics with a **Skip to main content** link, `Escape`-key mobile drawer dismissal, live connection status announcements with non-color icon cues, `48×48dp` coarse touch targets, pill active indicators across the collapsed desktop rail and mobile bottom bar, and automatic `prefers-reduced-motion` animation reduction.

---

## [v9.78.2] - 2026-12-13

### Fixed
- **Autonomous Control Loop, Benelux Tariff Accuracy & Field Protocol Resilience:**
  - Hardened per-phase main-breaker protection across 1-phase low-voltage sag conditions, Belgian `3x230V` delta line-to-line phase wirings (`L1-L2`, `L2-L3`, `L3-L1`), and multi-charger stale-meter fallback budgets so multiple EV chargers share a single site-wide safe current budget on grid-meter loss or graceful shutdown while strictly enforcing the IEC 61851-1 `6.0 A` minimum.
  - Prevented lagged P1 smart-meter quarter-peak (`OBIS 1.4.0`) and monthly-peak (`OBIS 1.6.0`) frames at midnight on the 1st of a month from spiking the new quarter or carrying last month's peak into the new billing month, and prevented peak-shaving battery discharge from exporting to the grid when net grid import is already zero.
  - Strengthened 1P/3P EV charger phase-switching contactor protection with per-phase residual current monitoring during the 20-second `0 A` cooldown, deterministic 3-minute anti-chattering hysteresis, explicit unsupported-hardware reporting on generic Modbus and EEBUS chargers, and OCPP 2.0.1 `TxProfile` transaction alignment.
  - Hardened USB-to-RJ12 P1 serial hotplug recovery and timeout handling, added Luxembourg Creos Smarty AES-128-GCM decryption support, fixed IPv6 Modbus TCP host framing, corrected Austrian `dynamic_at` VAT calculation (`20%`), excluded PV-production sub-meters from grid-meter totals, and removed default external public DNS presets so edge controllers boot and operate 100% locally without WAN or external DNS connectivity.
  - Improved cloud sync security and OTA reliability with TLS 1.3 minimum transport encryption, randomized reconnect backoff jitter, deterministic offline replay keys, command replay/expiry protection, pinned target-version canary OTA installation, improved database backup/rollback ordering during `.deb` updates, and WCAG 2.2 AA UI contrast refinements.

---

## [v9.78.1] - 2026-12-12

### Added
- **26 New Local European Modbus Hardware Templates (`260` Registered Templates — `254` Physical Profiles + Simulation, `GRID-EMS-SERVER` Lockstep):**
  - **Batteries & Rack BMSs (`experimental`):** Added **EcoFlow PowerOcean** (`ecoflow_powerocean`, bidirectional storage & curtailment control), **BLUETTI EnergyPro / Balco** (`bluetti_storage`), **Ferroamp EnergyHub & EnergyBank** (`ferroamp_energyhub`, bidirectional DC nanogrid storage & curtailment control), **JK BMS (Jikong V1.1)** (`jk_bms`), **Seplos BMS 3.0** (`seplos_bms`), **PACE BMS** (`pace_bms`), and **Felicity Solar LiFePO4** (`felicity_battery`).
  - **Inverters & Commercial Multi-Circuit Metering (`experimental`):** Added **Ingeteam INGECON SUN** (`ingeteam_inverter`), **KOSTAL PIKO CI** (`kostal_piko_ci`, SunSpec commercial array monitoring), **Luxpower LXP-LB** (`luxpower_inverter`), **Megarevo R / REVO** (`megarevo_inverter`), and **Accuenergy AcuRev 2100 / 4100 Multi-Circuit Submeter** (`accuenergy_multicircuit`).
  - **Heat Pumps, HVAC Gateways & Industrial I/O Relays (`experimental`):** Added **Panasonic Aquarea** (`panasonic_aquarea`), **Weishaupt WEM / Aeroblock / Biblock** (`weishaupt_heatpump`, respecting the 5-register read limit with PV surplus signaling and DHW push), **Lambda EU08L–EU15L** (`lambda_heatpump`, E-Manager surplus signaling with automatic keepalive), **Thermia Genesis / Calibra / Atlas** (`thermia_heatpump`), **HMS Intesis AC / HVAC Modbus Gateways** (`intesis_hvac_gateway`), and **Industrial Modbus I/O Relays** (`industrial_modbus_io`, supporting Advantech ADAM, Moxa ioLogik, Brainboxes, and Waveshare coil modules).
  - **Local Modbus EV Chargers (`experimental`):** Added **Victron EVCS / NS** (`victron_evcs`, with 1P/3P phase switching), **Schneider Electric EVlink Pro AC** (`schneider_evlink_modbus`, automatic watchdog lifebit), **Siemens VersiCharge Gen 3** (`siemens_versicharge_modbus`), **DEFA Power** (`defa_power_charger`, automatic keepalive), **VOOL** (`vool_charger`, 1P/3P bitmask switching), **Compleo SOLO / DUO** (`compleo_solo_charger`), **DaheimLaden Smart / Touch / PRO** (`daheimladen_charger`, 1P/3P switching), and **KATHREIN KWB-AC40 / AC60** (`kathrein_charger`, 1P/3P relay matrix switching).

### Fixed
- **Core Controller Reliability, EV/Battery SoC Isolation, Geocode & Security Hardening:**
  - Isolated EV charger cable-reported State of Charge (`%`) from home battery storage telemetry, historical analytics, and dynamic battery forecasts so connected EVs never skew home battery metrics; preserved cable-reported ISO 15118 EV SoC across paused/idle OCPP charging states (`SuspendedEV`, `SuspendedEVSE`, `Finishing`, `Preparing`) until the vehicle unplugs or the transaction ends.
  - Enabled EDF Tempo live day-color status reads for standard homeowner dashboard views while keeping manual refresh cooldown bypass restricted to Installer Mode; resolved automatic offline/online geocoding country and region mapping for France (`FR`), Austria (`AT`), and Switzerland (`CH`).
  - Strengthened local installer authentication against concurrent burst attempts, bounded authentication failure tracking memory, prevented premature update-lock contention during firmware upload parsing, preserved multi-connector EV charging modes and relay deadline schedules across configuration backups/restores, and improved error handling when cloud telemetry diagnostics are triggered without an active cloud pairing.
- **Hardware Driver, Modbus TCP Addressing & Local Discovery Refinements:**
  - Preserved Modbus TCP Unit IDs `248`–`255` (including `255` defaults on **Bender** and **Veton** chargers) and Unit ID `0` on supported gateways (`huawei_smartlogger`, `kathrein_charger`, and Custom Modbus) while keeping serial RS-485 RTU addressing within `1`–`247`, and added `8N2` two-stop-bit RS-485 support (including **Panasonic Aquarea**).
  - Hardened **Atmoce BESS**, **EcoFlow PowerOcean**, **Ferroamp EnergyHub**, and the newly added European Modbus EV chargers with safe curtailment release, finite setpoint validation, safe-shutdown handlers, and RFID readout support; refined **Smappee Genius Flex Local MQTTS** URL/port parsing, TLS liveness recovery, and PV meter-role reporting; added automatic **AcuRev 2100/4100** detection with signed phase currents, **Panasonic Aquarea** sentinel filtering, **Austrian/Swiss DLMS** unit scaling consistency, and **OCPP** EV SoC capability reporting on Tier-1 DC/AC chargers.
  - Extended **Custom Modbus** profiles and the **1-Click Modbus Connect JSON Importer** with 64-bit register decoding (`int64`/`uint64`/`float64`), 32-bit watchdog encoding, `MW`/`mW` and `MWh`/`mWh` unit scaling accuracy, solar/EV power mappings, and smarter primary-register selection.
  - Expanded the local network scanner with TCP port `5021` (**Octave BESS**), multi-Unit-ID SunSpec probing (`1`, `71`, `3`, `2`, `255`), faster HTTP device fingerprinting, and accurate hardware OUI classification.
- **Web UI, Translations, OTA Verification & Documentation Parity:**
  - Exposed **Battery Round-Trip Efficiency (%)** and **Battery Max C-Rate** controls in **Settings -> Strategy**, fixed numeric field defaults and empty-input formatting in Contract/Settings views, allowed homeowners to apply signed OTA updates from **System Info** without a conflicting UI lock, updated the Cockpit terminal link to HTTPS, and completed quadrilingual (`EN` / `NL` / `FR` / `DE`) translation parity across UI labels.
  - Added post-boot firmware verification and automatic rollback support for Web UI `.deb` updates, automated CycloneDX SBOM generation inside release packages, tightened system helper permissions, and repaired quadrilingual (`EN` / `NL` / `FR` / `DE`) hardware compatibility documentation so all `254` physical hardware profiles (`260` total registered templates) render completely across manuals, device overviews, and interactive guides.

---

## [v9.78.0] - 2026-12-12

### Added
- **26 New Local European Modbus Hardware Templates (`260` Registered Templates — `245` Physical Profiles + Simulation, `GRID-EMS-SERVER` Lockstep):**
  - **Batteries & Rack BMSs (`experimental`):** Added **EcoFlow PowerOcean** (`ecoflow_powerocean`, bidirectional storage & curtailment control), **BLUETTI EnergyPro / Balco** (`bluetti_storage`), **Ferroamp EnergyHub & EnergyBank** (`ferroamp_energyhub`, bidirectional DC nanogrid storage & curtailment control), **JK BMS (Jikong V1.1)** (`jk_bms`), **Seplos BMS 3.0** (`seplos_bms`), **PACE BMS** (`pace_bms`), and **Felicity Solar LiFePO4** (`felicity_battery`).
  - **Inverters & Commercial Multi-Circuit Metering (`experimental`):** Added **Ingeteam INGECON SUN** (`ingeteam_inverter`), **KOSTAL PIKO CI** (`kostal_piko_ci`, SunSpec commercial array monitoring), **Luxpower LXP-LB** (`luxpower_inverter`), **Megarevo R / REVO** (`megarevo_inverter`), and **Accuenergy AcuRev 2100 / 4100 Multi-Circuit Submeter** (`accuenergy_multicircuit`).
  - **Heat Pumps, HVAC Gateways & Industrial I/O Relays (`experimental`):** Added **Panasonic Aquarea** (`panasonic_aquarea`), **Weishaupt WEM / Aeroblock / Biblock** (`weishaupt_heatpump`, respecting the 5-register read limit with PV surplus signaling and DHW push), **Lambda EU08L–EU15L** (`lambda_heatpump`, E-Manager surplus signaling with automatic keepalive), **Thermia Genesis / Calibra / Atlas** (`thermia_heatpump`), **HMS Intesis AC / HVAC Modbus Gateways** (`intesis_hvac_gateway`), and **Industrial Modbus I/O Relays** (`industrial_modbus_io`, supporting Advantech ADAM, Moxa ioLogik, Brainboxes, and Waveshare coil modules).
  - **Local Modbus EV Chargers (`experimental`):** Added **Victron EVCS / NS** (`victron_evcs`, with 1P/3P phase switching), **Schneider Electric EVlink Pro AC** (`schneider_evlink_modbus`, automatic watchdog lifebit), **Siemens VersiCharge Gen 3** (`siemens_versicharge_modbus`), **DEFA Power** (`defa_power_charger`, automatic keepalive), **VOOL** (`vool_charger`, 1P/3P bitmask switching), **Compleo SOLO / DUO** (`compleo_solo_charger`), **DaheimLaden Smart / Touch / PRO** (`daheimladen_charger`, 1P/3P switching), and **KATHREIN KWB-AC40 / AC60** (`kathrein_charger`, 1P/3P relay matrix switching).
- **Modbus Connect JSON Auto-Importer & Installer Commissioning Hints (`EN` / `NL` / `FR` / `DE`, `GRID-EMS-SERVER` Lockstep):**
  - **1-Click Modbus Connect JSON Import:** The Custom Modbus Profile Builder now automatically recognizes and converts **Modbus Connect (`spec_version: 1`)** JSON device definitions into ready-to-use GEMS telemetry, control, and watchdog mappings while pre-filling TCP port, Unit ID, and RS-485 serial defaults.
  - **Per-Template Commissioning Hints:** Selecting a hardware template in **Settings -> Devices** now displays concise installer commissioning guidance (default port, Unit ID, required vendor menu settings, and hardware-specific notes) directly inside the Add and Edit Device modals.
- **Standards-Based Local ISO 15118 EV SoC Telemetry & Target-SoC Departure Charging (`EN` / `NL` / `FR` / `DE`, `GRID-EMS-SERVER` Lockstep):**
  - **Local Cable-Reported EV Battery SoC (Zero Cloud Car APIs):** GEMS now reads live EV battery State of Charge (`%`) directly over the charging cable whenever reported by the vehicle and charger, supporting **OCPP 1.6-J & OCPP 2.0.1** (`SoC` / `EVRESSSOC` across **RAEDIAN NEX**, **RAEDIAN Gemini Pro**, **Prodrive Peblar**, and **Alfen Eve**), **Phoenix Contact CHARX SEC-3050 / SEC-3150** (and **Veton** / **Blitzpower** CHARX-based stations over Modbus TCP), **EEBUS (`CEM-EVSOC`)**, **Spelsberg Wallbox Smart Pro**, and **Smappee Genius Flex**. Cable SoC clears automatically upon unplugging to prevent stale readings between vehicles, and vehicle connection detection has been enhanced for **Peblar**, **Alfen**, **CHARX**, and **OCPP** chargers.
  - **Target-SoC Departure Scheduling with Graceful `+kWh` Fallback:** Set a **Target EV SoC (%)** and optional **EV Battery Capacity (kWh)** alongside your **Departure Time (HH:MM)** directly in the **PowerFlow EV Charger** modal or **Settings -> Devices**. When live cable-reported EV SoC is present, GEMS stops charging automatically once the target SoC is reached and schedules solar surplus and the cheapest peak-safe 15-minute tariff slots before departure; when a vehicle does not report SoC over the cable, GEMS falls back smoothly to your `+kWh` session target or standard Eco mode.
  - **Live EV SoC Badges & Multi-Socket Support:** Live EV SoC percentages appear directly on single- and dual-socket EV charger cards, inside the EV modal header and progress bar, and in Fleet DLB bay summaries.

### Changed
- **Upgraded Existing EV Charger & Hybrid Storage Modbus Drivers (ISO 15118, Multi-Connector & Hardware Quirks):**
  - **Bender CC612 / CC613 & MENNEKES AMTRON (`bender_charger`):** Added live CP state detection, local cable-reported **ISO 15118 EV SoC** telemetry (including MENNEKES protocol ≥ 1.6 support), EVCCID, and RFID tag readouts for Target-SoC departure charging.
  - **Alpitronic Hypercharger (`alpitronic_charger`, HYC50–400 DC):** Added live connector status, **ISO 15118 EV SoC** (`0.01%` precision), EVCCID, RFID tags, and automatic vehicle minimum/maximum DC power floor protection during peak-shaving throttling.
  - **Phoenix Contact CHARX SEC-3050 / SEC-3150 (`phoenix_contact_evcc`, `phoenix_charger`, `veton_charger`, `blitzpower_charger`):** Added automatic multi-connector discovery and per-socket control across `1000 * n` connector blocks, synchronized charging-enable actuation alongside current limits, and EVCCID / RFID session readouts.
  - **Anker SOLIX, Marstek Venus E Gen 3 & SolarEdge Storage:** Added official **Anker SOLIX Solarbank Max AC** input-register telemetry with legacy fallback, high-precision `0.1%` SoC preference and safe power-cap restoration on **Marstek Venus E Gen 3**, and explicit power-control commit confirmation on **SolarEdge** inverters.

---

## [v9.77.2] - 2026-12-12

### Changed
- **Full Quadrilingual Documentation, Brochures, Social Kit & PDF Refresh (`EN` / `NL` / `FR` / `DE`):** Updated all user guides, installer/hardware manuals, visual client & partner brochures, quick-start/ROI/strategy guides, device overview PDFs, and social media assets to reflect all `260` registered templates (`254` physical profiles across 5 hardware categories), European market expansion (`BE`, `NL`, `LU`, `DE`, `FR`, `AT`, `CH`), Belgian DSO telecontrol (`IEC 60870-5-104` & `Modbus TCP`), and automated release-asset packaging for all 60 PDFs.

---

## [v9.77.1] - 2026-12-11

### Fixed
- **Belgian DSO Telecontrol (IEC 60870-5-104 & Modbus TCP) Reliability & Compliance:**
  - Prevented routine Modbus TCP `FC16` batch writes or IEC 104 non-tripped release confirmations (`Trip = 0`) from clearing active curtailment, import ceilings, or firm fallback limits, and resolved edge cases around link-loss fallback activation, configuration reloads, reactive-power telemetry masking, sentinel register boundaries, and concurrent RTU socket handling.
  - Preserved SG-Ready heat pump load shedding when a DSO emergency trip and import limit are active concurrently, excluded offline EV chargers from Belgian DSO base-load estimation, enforced Belgian DSO import ceilings inside multi-site Energy Sharing Cluster commands, and ensured Belgian DSO presets and Firm Fallback Power remain accessible for Modbus-only installations.
  - Improved the DSO Strategy UI with protocol-specific Modbus status badges, localized simulation button and confirmation labels, dedicated feedback placement per protocol, horizontal scroll support on the live validation trace, accurate chronological trace sorting, and safe saving when numeric fields are cleared.
  - Hardened installer access controls on the DSO validation report export, redacted live RTU trace details when Installer Mode is locked, and added brute-force rate limiting on local VPP dispatch endpoints.
- **VPP Attribution, Cycle Tracking & Industrial eMUCS-A1 Metering:**
  - Separated local peak-shaving battery discharge from external VPP delivery and daily cycle counters, preserved daily VPP cycle history across NTP clock adjustments, cleared VPP daily ledger data on factory reset, and prevented stale release commands from canceling a newer active VPP dispatch.
  - Improved industrial **Fluvius eMUCS-A1** smart meter parsing to avoid double-counting reactive energy registers, fall back cleanly when individual tariff counters read zero, apply exact unit scaling (`W` / `kW` / `MW`), and preserve original meter manufacturer identification on non-Fluvius AMR headers.

---

## [v9.77.0] - 2026-12-11

### Added
- **Belgian DSO Telecontrol & Certification Readiness Pack (`EN` / `NL` / `FR` / `DE`, `BE`-Isolated, `GRID-EMS-SERVER` Lockstep):**
  - **One-Click Belgian DSO Profiles, Flexible Offtake Limiting & Firm Link-Loss Fallback:** Added instant preset buttons for **Fluvius Netflex**, **Fluvius Fall-Back Flex**, **ORES ST09**, **RESA**, and **Sibelga** under **Settings -> Strategy**, alongside IEC 60870-5-104 flexible offtake/import power limiting (`IOA 5004`, merged strictest-cap-wins across EV chargers and battery grid charging) and a configurable firm link-loss fallback ceiling (`kW`) that safely holds production and import limits if the grid operator RTU connection drops (while preserving automatic release when set to `0 kW`).
  - **Opt-In DSO Telecontrol Modbus TCP Controlled Station:** Added a dedicated Modbus TCP slave interface (default port `2502`, fail-closed IP/CIDR allowlist) for Belgian grid operator RTUs communicating over Modbus TCP instead of IEC 104—supporting production limits, import ceilings, reactive power `Q`, emergency trip, watchdog fallback, and live plant telemetry echo, merged seamlessly with IEC 104 under strictest-cap-wins arbitration.
  - **Live DSO Validation Trace & Downloadable Certification Report:** Installers can now simulate import limits alongside trip, production curtailment, and reactive `Q` tests, monitor a real-time 100-entry command/acknowledgment trace in the UI, and export a machine-readable JSON validation report to support formal DSO commissioning sign-off.
  - **Fluvius Industrial AMR (`eMUCS-A1`) Smart Meter Support:** Expanded native P1/USB serial telegram parsing and auto-discovery to recognize industrial Belgian **Fluvius eMUCS-A1** AMR meters (including total active energy counters `1-0:1.8.0`/`2.8.0` and per-phase reactive power registers without double-counting residential meters).
- **VPP Partner & Grid-Balancing Readiness Pack (`EN` / `NL` / `FR` / `DE`, `GRID-EMS-SERVER` Lockstep):**
  - **Automatic Fast Cloud Sync & Daily Battery Cycle Protection:** Enabling the opt-in **External Aggregator / VPP Flexibility Envelope** now automatically accelerates cloud command synchronization to `≤ 2 s` for responsive external BRP/BSP dispatch, enforces an optional daily battery wear ceiling (`Max Daily Cycles`) that safely halts external VPP charge/discharge once reached while preserving autonomous local optimization, and displays live daily delivered `kWh` and cycle usage directly in **Settings -> Strategy**.

---

## [v9.76.0] - 2026-12-11

### Added
- **Remote Local Installer PIN Reset (`GRID-EMS-SERVER` Lockstep):** Cloud-paired controllers now support remotely resetting a forgotten local Certified Installer PIN/password via authorized installer or administrator staff in **GRID-EMS-SERVER** without wiping site configuration or telemetry history. Only a strong one-way digest is accepted (plaintext values and blank/weak values are rejected), and applying a reset immediately revokes all active local installer browser sessions and clears failed-attempt lockout timers.

---

## [v9.75.0] - 2026-12-11

### Added
- **15 New Local Hardware Templates — 14 Modbus Drivers + Smappee Genius Flex Local MQTTS Meter (`234` Registered Templates — `228` Physical + `6` Simulation, `GRID-EMS-SERVER` Lockstep):**
  - **Energy Meter (Local MQTTS — Port `443`):** Added **Smappee Genius Flex Energy Meter** (`smappee_genius_flex_mqtt`, zero-dependency TLS MQTT v3.1.1 subscriber on `metering/#` with 5-second push cadence, per-phase currents and voltages, cumulative import/export energy, PV production meter role support, automatic reconnect backoff, and stale-telemetry detection; flagged `experimental` pending live hardware sign-off).
  - **EV Charging Stations (Modbus TCP — Local LAN Control):** Added **Smappee Genius Flex EV Line** (`smappee_genius_flex`, default TCP port `5020`, supporting both AC current limits and DC power limits plus cable-reported DC EV SoC without cloud rate limits), **Spelsberg Wallbox Smart Pro** (`spelsberg_charger`, TCP port `502`, full per-phase current/voltage telemetry, firmware readout, and local ISO 15118 EV battery SoC), and **PCE EV11.3 Wallbox** (`pce_ev11_charger`, TCP port `502`, milliamp current control with 1-phase/3-phase encoding when automatic phase switching is enabled and automatic heartbeat keep-alive).
  - **AC Battery & Microinverter Storage (Modbus TCP):** Added **Atmoce M-Gateway / M-ELV AC Battery & Microinverter** (`atmoce_bess`, TCP port `502`, live PV/battery/optional site-meter power, SoC, dynamic charge/discharge power limits, charge/discharge/hold dispatch, and PV active-power curtailment).
  - **Heat Pumps (Modbus TCP / RTU — Local Thermal & SG-Ready Style Control):** Added **iDM Navigator 2.0** (`idm_heatpump`, electrical power readout and deduplicated write protection), **Alpha Innotec / Novelan Luxtronik 2.0** (`alpha_innotec_heatpump`), **Samsung EHS MIM-B19N / MIM-B19NT** (`samsung_ehs_heatpump`, automatic `9600 8E1` serial default), **Hoval TopTronic E** (`hoval_heatpump`), **Kermi x-change / x-center pro** (`kermi_heatpump`, automatic Unit ID `40` and `38400 8N1` serial default), **OCHSNER Air Falcon / Hawk OTS >= V3.0** (`ochsner_ots_heatpump`), **M-TEC WPD / WPS / WPL / WPLK** (`mtec_heatpump`, preserving the active system operating mode across lockouts), **KNV Greenline IO7** (`knv_greenline_heatpump`, automatic Unit ID `241` default), **Gree Versati** (`gree_versati_heatpump`), and **ThermannPro** (`thermannpro_heatpump`). All 14 Modbus profiles are initially flagged `experimental` pending final commissioning validation on physical hardware.

### Changed
- **NIBE S-Series Heat Pump Firmware `4.7.5+` / `4.13.12+` Controls (also KNV Topline S):** Extended `nibe_heatpump` with native 4-state SG-Ready dispatch via Holding register `6008` (with live status readback on Input register `1911` and graceful fallback to legacy Holding registers `697` / `47` on older firmware), optional external electrical power limiting (`2741` enable + `6007` in `0.1 kW` steps), and safe shutdown restoration.

---

## [v9.74.0] - 2026-12-11

### Changed
- **Octave Energy Commercial BESS Driver (SunSpec Model `65301` on Port `5021`):** Updated the `octave_bess` integration (`Octave Circular`, `One`, `One Plus`) to match Octave's official local SunSpec Modbus table on TCP port `5021` (auto-filled when selecting the template), adding dynamic BMS charge/discharge power limits, active-power charge/discharge/hold control, reactive-power dispatch, optional Model `65303` site-meter power readout, a 3-second recommended polling interval with automatic watchdog keep-alive (within Octave's 10-second timeout), and safe reversion to default control on shutdown. Kept in `experimental` status pending final commissioning verification on live hardware.

---

## [v9.73.0] - 2026-12-11

### Added
- **Expanded Local LAN & mDNS Auto-Discovery:** The built-in network scanner now recognizes **Chargee Sparky / Flint P1** meters (via `_chargee_p1._tcp` mDNS and local HTTP identification separate from HomeWizard), classifies **Shelly Gen2/Gen3** read-only power meters (`SPPM-`, `S3PM-`, `SNPM-`) as meters and **Shelly Pro 2 / Pro 3** modules as dry-contact relays, and detects **Fronius Ohmpilot**, **Huawei SmartLogger** (Unit ID `0`), and **Solar-Log** gateways on the local network.
- **Output Channel Selector & Solar API Device ID Controls:** Multi-channel local Shelly templates (`shelly_plus_2pm`, `shelly_pro_2`, `shelly_pm_meter`) now offer a dedicated output/meter channel selector (`Channel 1–3`) in device settings, **Fronius Ohmpilot** and **Fronius Smart Meter IP** expose a `0–247` Solar API Device ID field, and **Alpitronic** chargers display a connector bay `1–8` guidance note.
- **Addressing Defaults, Overview Matrix & Responsiveness Improvements:** Preserved Modbus Unit ID `0` without resetting it to `1` for controllers that require it (such as **Huawei SmartLogger**), auto-filled template-specific default Unit IDs when switching hardware profiles, aligned the Strategy Advisor's non-curtailable indicator list with newly added monitor-only templates, updated all four quadrilingual (`EN` / `NL` / `FR` / `DE`) printable device overview matrices to include all `213` physical hardware profiles, and prevented reconnect waits from stalling live status reads on experimental battery profiles.

---

## [v9.72.0] - 2026-12-11

### Added
- **21 New Local-Only Hardware Templates (`219` Registered Templates — `213` Physical + `6` Simulation, `GRID-EMS-SERVER` Lockstep):**
  - **Commercial PV Plant Controllers:** Added **Huawei SmartLogger 3000A / 1000A** (`huawei_smartlogger`, local Modbus TCP with logical unit ID `0` default and safe dynamic active-power curtailment), **SMA Data Manager M** (`sma_data_manager`, EDMM-10 Modbus TCP with SunSpec and SMA Modbus readout plus volatile SunSpec Model 123/704 curtailment), and **Solar-Log Base / 300 / 1200 / 2000** (`solarlog_gateway`, read-only Modbus TCP plant telemetry).
  - **Commercial & Hybrid Energy Storage (BESS):** Added verified **Pixii PowerShaper BESS** (`pixii_powershaper`, SunSpec TCP discovery with Model 103/701 telemetry, dynamic power limits, and Model 124 storage control). Added read-only `experimental` monitoring profiles (`monitor_only`, zero unverified control writes) for **Tesvolt TS / TPS / E-Series** (`tesvolt_bess`), **Kehua Tech iStoragE / BCS** (`kehua_bess`), **ATESS HPS / PCS** (`atess_bess`), **Octave Energy** (`octave_bess`), **iWell Cube / Mega** (`iwell_bess`), **Hoymiles HiOne** (`hoymiles_hione`), and **Hoymiles HoyUltra** (`hoymiles_hoyultra`).
  - **EV Charging Stations (100% Local OCPP 1.6-J — Zero Cloud Polling):** Added **Ratio io6 / iO6 Pro MID / Solar** (`ratio_io6_charger`), **EVChargeKing / ETAPpro** (`evchargeking_charger`), **Wallbox Supernova DC** (`wallbox_supernova`), and **Zerova DS / DQ / DZ DC** (`zerova_dc_charger`), plus an `experimental` local OCPP 1.6-J pass-through profile for **Smappee EV Line** (`smappee_charger`, for units with local CSMS endpoint allowlisting enabled).
  - **Residential & Retrofit Expansion:** Added **Fronius Ohmpilot** (`fronius_ohmpilot`, read-only local Solar API v1 power, consumed energy, and tank temperature), **Shelly Pro 2 / Pro 3** (`shelly_pro_2`, potential-free multi-channel dry-contact relay), **Shelly PM1 / Plus PM Mini / Pro PM** (`shelly_pm_meter`, dedicated read-only sub-meter that cannot switch off the monitored load), **Schneider Electric PowerTag Energy** (`schneider_powertag`, Panel Server / Smartlink wireless sensors with direct watt scaling and virtual unit ID `100` default), and **Chargee Sparky / Flint P1** (`chargee_sparky_p1`, local Wi-Fi P1 HTTP JSON meter with raw DSMR telegram fallback and serial number discovery).
- **Existing Hardware Driver Reliability Enhancements:**
  - Enabled multi-channel selection on **Shelly Plus 2PM / Pro 2PM** (`shelly_plus_2pm`, keeping existing single/default installations mapped to channel 1) and clarified its switched-output label to distinguish it from dry-contact relays.
  - Enabled connector bay selection (`1–8`, defaulting to connector `1`) on **Alpitronic Hypercharger** installations.
  - Added invalid measurement (`NaN`/`Inf`) and energy-counter sentinel protection for **Schneider Electric** meters so radio dropouts or uninitialized counters cannot cause false zero-load readings or inflated energy totals.
  - Added setpoint write deduplication and non-blocking lock handling on **KSTAR BluE** hybrid inverters (retaining `experimental` status pending physical hardware validation) and improved local HTTP connection reuse for **HomeWizard** P1 meters.

---

## [v9.71.2] - 2026-12-10

### Security
- **Connection Validation, Credential Hygiene & Local Safeguards:** Hardened cloud connectivity testing for alternate destinations, preserved device identity settings during remote configuration updates, required verified host keys with stricter connectivity checks on on-demand remote support tunnels, prevented sensitive parameters from appearing in diagnostic logs, tightened numeric, schedule, serial-interface, archive, and network validation rules, cleared remaining operational state cleanly during factory resets, and prevented unverified redirects or mismatched serial relocations during local network discovery.

### Fixed
- **Comprehensive Production Reliability, Control-Loop Safety & European Tariff Hardening (`GRID-EMS` & `GRID-EMS-SERVER` Lockstep):**
  - **Main-Breaker, Phase-Unbalance & Grid-Meter Protection:** Ensured stale, frozen, or non-numeric smart-meter readings are consistently excluded across main-breaker protection, German VDE-AR-N 4105 phase-unbalance limits, EV fleet load balancing, and export curtailment so secondary integrated meters take over cleanly. Accounted for active battery discharge stopping or reversing to charging inside main-breaker load projections, improved unsigned RMS phase-current polarity detection during asymmetric export, handled 2-phase EV onboard chargers and 3×230 V delta single-phase wiring accurately, ignored offline device readings when calculating live site totals and flexibility headroom, and stamped meter freshness on poll completion to prevent false meter-offline failsafes on slower Modbus links.
  - **Flanders Capacity Peak, EV Charging, Curtailment & Flexibility Precision:** Aligned Flemish OBIS `1-0:1.4.0` quarter-energy accumulation with the fixed 15-minute utility block and site-local timezone rollover rules so completed quarter peaks are always credited to the correct calendar month. Fixed overnight departure-scheduled EV charging so it is no longer stepped down to `6 A` during zero-surplus ticks or briefly paused near quarter-hour transitions, prevented solar-export double-counting during negative-price absorption while keeping active grid force-charge commands intact, guarded automatic battery arbitrage against discharging into negative export prices, stabilized flexibility `hold` commands and 1P↔3P phase switching (enforcing contiguous zero-current dwell before switching), enforced German §9 EEG 60% and Dutch annual export ceilings on flexibility discharges, refined EV fleet `equal_share` and `solar_only` budgeting, subtracted non-curtailable PV output during active curtailment, and decoupled external weather/solar forecast refreshes from the live control loop so internet outages never delay local protection.
  - **24-Hour Planning, Tariff Math, Diagnostics & Reporting Accuracy:** Fixed **EDF Tempo** `06:00` `Europe/Paris` day rollovers across daylight-saving transitions, refreshed cached Tempo colors cleanly at `06:00` (with graceful tomorrow-to-today carryover during temporary outages), respected manual tomorrow-only overrides, and activated default overnight Red-day pre-charging consistently. Upgraded the 24-hour dynamic battery optimizer to start 15-minute plans on the active quarter-hour using continuous piecewise-linear state interpolation, distributed forecast solar proportionally when AC-coupled PV-only inverters are paired alongside hybrids, preserved higher-resolution quarter-hour spot slots during feed refreshes, improved Belgian renewable-share outage handling and caching, applied strict year-aware Dutch energy tax and `FR`/`AT`/`CH` defaults plus balanced EV timing accounting in savings calculations, improved What-If contract and negative-price curtailment comparisons, eliminated triple-counted energy losses on three-phase overvoltage trips while delivering immediate trip alerts, rendered PDF reports in site-local chronological order with dynamic chart sizing and local currency codes (`EUR` / `CHF`), and prevented raw history pruning if hourly aggregation fails.
  - **Hardware Driver, Protocol & Support-Tunnel Fixes:** Corrected DC power register mapping and phase concurrency safety on **Fronius** and **ABB/Fimer** inverters, signed 16-bit grid power decoding and zero-reading fallthrough on **Deye**, fallback AC phase register mapping and grid polarity on **GoodWe**, hybrid AC-vs-PV separation and unimplemented sentinel filtering on **SolarEdge**, **ABB/Fimer**, **Delta**, **Sungrow**, **Enerlution**, and **SofarSolar**, active power limit scaling and BMS keepalive coordination on **SMA**, ongoing **Sigenergy** DC charger modulation and external-meter energy yield, signed RMS current reporting and strict frame validation on **Enedis Linky TIC**, optical **SML**, and Austrian/Swiss **DLMS** meters, reactive zero-offset on **Alpha ESS**, fallback power units on **go-e**, dual-connector error propagation and caching on **RAEDIAN Gemini**, HTTP body lifetime and resume handling on **Easee**, **Zaptec**, and **Wallbox**, `MaxChargeCurrentA` clamping across EV chargers, **SolaX** and **Sonnen** battery command error handling, and break-before-make switching on dual-relay **SG-Ready** heat pumps. Improved **OCPP** unit scaling, total-energy selection, local cable `SoC` ingestion, dual-socket stop safety, proxy 3×230 V delta current ceilings, and safety-profile preservation; kept **IEC 60870-5-104** emergency trips latched across periodic setpoint updates; fixed **EEBUS** nominal power calculation on single-phase and 230 V delta connections; hardened local **Modbus TCP** and **MQTT** stability; and fixed remote support tunnel port-forwarding activation.
  - **Local Web Interface, Onboarding & Currency Support (`EN` / `NL` / `FR` / `DE`):** Enabled saving three-decimal statutory VAT rates (including Swiss `8.1%`), ensured **Dynamic-FR**, **Dynamic-AT**, and **Dynamic-CH** wizard markups are applied cleanly without stale contract overrides, added `FR`/`AT`/`CH` onboarding in the **Commissioning Wizard**, fixed light-mode contrast in the live **Logger** console, added missing **EDF Tempo** dashboard badge translations across all four languages, displayed dynamic site currency symbols (`CHF`, `€`, `£`, `$`) across dashboards and tools, safeguarded Settings saves until initial configuration finishes loading (preserving unsaved device edits on errors), delayed firmware update status polling until upload acceptance, aligned frontend tariff previews and country isolation with the controller engine, eliminated polling and WebSocket reconnect edge cases, and added Escape-key dismissal across configuration dialogs.
  - **Standing-Charge Separation, EDF Tempo History, Deye HV/LV Auto-Detection & Physical Energy Sharing:** Separated fixed annual electricity standing charges from marginal per-kWh dynamic energy rates across both the controller engine and contract preview while accounting for standing fees pro-rata inside What-If contract and battery comparisons; recorded resolved daily **EDF Tempo** day colors locally (writing only when a date's color is newly learned or updated to minimize storage wear) with calendar-weighted averages for older unrecorded dates during multi-day savings and What-If replays; added automatic high-voltage vs. low-voltage battery bank detection on **Deye** hybrid inverters for accurate voltage, power, and charge/discharge current scaling; and aligned internal energy-sharing coordinator utilities strictly to physical energy and power metrics (`W` / `kWh`) with formula-safe CSV exports and safe ramp-down clamping.

---

## [v9.71.0] - 2026-12-08

### Added
- **European Market Expansion — France (`FR`), Austria (`AT`) & Switzerland (`CH`) Readiness (`EN` / `NL` / `FR` / `DE`, `GRID-EMS-SERVER` Lockstep):**
  - **France (`FR`) — Enedis Linky TIC Smart Meters & EDF Tempo Automation:** Added native verified drivers for **Enedis Linky TIC** USB serial meters (`linky_tic_serial`, supporting *Mode Historique* `1200 7E1` & *Mode Standard* `9600 7E1` with Enedis checksum validation) and LAN TCP / local HTTP JSON gateways (`linky_tic_network`). Added full **EDF Tarif Bleu Option Tempo** (`Bleu / Blanc / Rouge`) automation with live Linky TIC `PTEC` / `DEMAIN` / `STGE` priority, zero-key public RTE calendar caching (in memory — zero extra SD-card writes), accurate `06:00–06:00` Tempo day boundaries, automatic overnight off-peak (`22:00–06:00`) battery pre-charging before Red days, automatic Red Peak (`06:00–22:00`) non-solar EV eco and SG-Ready heat-pump load shedding (with 10-minute compressor hysteresis), and a live Tempo status pill on the Dashboard.
  - **France (`FR`) — Custom Enedis *Heures Creuses / Pleines* (`france_hchp`), `Dynamic-FR` & CACSI Zero-Export:** Added configurable multi-window Enedis *Heures Creuses* schedules (1–4 slots supporting both classic overnight windows and CRE midday solar off-peak slots such as `01:30–07:00, 12:30–15:00` and `02:00–07:00, 14:00–17:00`), **Dynamic-FR** (EPEX Spot FR with `20%` TVA), and strict preservation of French **CACSI** `0 W` zero-export limits.
  - **Austria (`AT`) & Switzerland (`CH`) — Encrypted Smart Meter DLMS/COSEM & Regional Tariff Wizards:** Added native verified drivers for encrypted Austrian and Swiss utility customer-interface smart meters over USB serial P1/M-Bus (`austria_smartmeter_serial`) and LAN TCP / local HTTP JSON gateways (`austria_smartmeter_network`) supporting local AES-128 decryption (`198` total verified templates). Promoted **Austria (`AT`, `20%` USt, `Europe/Vienna`, EPEX AT)** with one-click presets (**aWATTar AT**, **smartENERGY**, **Spotty**, **oekostrom**) and **Switzerland (`CH`, `8.1%` MwSt, `Europe/Zurich`, auto `CHF` currency, EPEX CH)** with **VSE/AES HT/NT** dual-tariff scheduling and Swiss utility presets (**EKZ**, **BKW**, **ewz**, **Groupe E / Romande**, **CKW / Primeo**), strictly isolated per country across Settings and **Strategy Advisor**.
- **Single-Source-of-Truth Cloud/Edge Configuration Contract:** Added a unified site-settings schema and automated cross-system verification ensuring every configuration option, validation bound, and telemetry status indicator remains 100% synchronized between local **GEMS** controllers and **GRID-EMS-SERVER** portals across upgrades.

### Changed
- **Improved Control Engine Maintainability & Reliability:** Reorganized the local energy strategy engine into cleaner domain-focused modules (safety rails, solar curtailment, EV charging, smart relays, regional rules, and decision explanations) with zero change to on-site control behavior, improving long-term stability and test coverage.

---

## [v9.70.0] - 2026-12-08

### Security
- **Platform & Communication Hardening:** Tightened local session and reverse-proxy handling, remote support destination checks, certificate file updates, report download headers, remote command deduplication, notification delivery limits, and redaction of sensitive fields inside command logs.

### Added
- **Visual Quadrilingual End-Client & Installer Product Brochures (`EN` / `NL` / `FR` / `DE`):**
  - Published two dedicated, print-ready 4-page A4 glossy brochures across English, Dutch, French, and German—the **GEMS Homeowner & End-Client Brochure** (`docs/{,nl/,fr/,de/}GRID-EMS-Client-Brochure*.pdf`) explaining solar self-consumption, dynamic tariffs, EV charging, and local privacy in clear everyday language, and the **GEMS Installer & Commercial Partner Brochure** (`docs/{,nl/,fr/,de/}GRID-EMS-Installer-Brochure*.pdf`) covering 15–30 minute commissioning, 194 verified hardware templates (**Solis**, **Raedian**, smart meters, heat pumps), automated verification reports, Fleet DLB up to 256 bays, and optional white-label **GRID-EMS-SERVER** management—linked from all READMEs, interactive documentation hub pages, and release packages.
- **Ready-to-Post Quadrilingual Social Media Marketing Kit (`social-media-kit/`, `EN` / `NL` / `FR` / `DE`):**
  - Added a standalone, offline-ready HTML marketing kit (`social-media-kit/`) with dedicated pages for **LinkedIn**, **Instagram**, and **Facebook** featuring 24 bespoke visual graphics and 96 localized, editable posts across English, Dutch, French, and German—complete with one-click copy buttons for captions, hashtags, full posts, accessibility alt text, and image copy/download.

### Fixed
- **Tariff, Savings, What-If Replay & Forecasting Accuracy (`GRID-EMS` & `GRID-EMS-SERVER` Lockstep):**
  - Preserved saved supplier tariff formulas reliably across Belgium, the Netherlands, Luxembourg, and Germany (eliminating accidental resets on empty custom contract objects and adding full country/region reset consistency when switching countries).
  - Improved negative-spot feed-in calculations, overnight time-of-use weekday transitions, daylight-saving boundary handling, 15-minute spot-price completeness checks, and Belgian grid renewable-mix caching.
  - Refined historical savings attribution (capping negative-price EV savings to actual direct solar charging, preserving recently completed hourly periods, and aligning Flemish peak-shaving baselines), realistic What-If contract/battery replay without simultaneous charge/discharge, and deterministic multi-battery forecasting with accurate cost projections.
- **Energy Control, Fleet DLB, Grid Compliance & Protocol Reliability:**
  - Enforced strict precedence for local electrical limits, Flemish capacity peak shaving, and grid-operator curtailment (**IEC 60870-5-104**, **EEBUS `CS-LPC`/`CS-LPP`**, German **§14a EnWG**, and **§9 / §51 EEG**) across all operating modes and optional VPP flexibility envelopes.
  - Added clean automatic fallback from offline standalone grid meters to online hybrid CT meters, refined VDE-AR-N 4105 single-phase asymmetry tracking and per-phase export protection, eliminated low-power switching chatter in EV Fleet Cluster DLB while skipping read-only wallboxes, and improved multi-battery cheap-hour charging allocation.
  - Strengthened OCPP 1.6-J/2.0.1 smart charging arbitration, EEBUS EV charger safety-limit sequencing, non-blocking IEC 60870-5-104 messaging, MQTT local-bus lifecycle stability, and device polling reliability with reduced SQLite write churn.
- **Web UI, Tariff Visualizer & Brochure Synchronization:**
  - Fixed the 24-hour Tariff Visualizer so purchase, injection, and net curves no longer stack artificially and negative spot price bars render faithfully.
  - Added explicit Luxembourg (`LU`) contract selection, aligned Fleet Bulk Add wallbox template options (**Raedian**), improved modal/menu accessibility and keyboard navigation, fixed single-line sidebar release-badge alignment, and ensured clean installer lock-mode transitions.
  - Updated methodology VAT notes, chart axis scaling, and hardware profile counts (`194` templates) across the quadrilingual **ROI**, **Quick Start**, and **Strategy Guide** brochures, updated hardware manuals and CI German-locale verification, and refreshed all captured edge and fleet screenshots.

---

## [v9.69.0] - 2026-12-07

### Added
- **Automatic First-Time Strategy Advisor Backup Profile (`Strategy Advisor` & `GRID-EMS-SERVER` Lockstep):**
  - The first time you apply a configuration with the **Strategy Advisor** on a controller that has no saved profiles yet, **GEMS** now automatically saves a named, dated **Settings Profile** capturing your newly applied strategy and device settings—so homeowners and installers always have a clean baseline they can revisit or restore later without extra steps. Repeat runs never create duplicate profiles, and a clear confirmation notice displays the saved profile name, date, and a shortcut to **View Saved Profiles**.
- **German Market Readiness (DE 100%) — Regulatory Compliance, Tariff Suite, DACH Hardware & Full German Localization (`EN` / `NL` / `FR` / `DE`, `GRID-EMS-SERVER` Lockstep):**
  - **§14a EnWG BNetzA `BK6-22-300` *EMS-Steuerung* (`Settings -> Strategy`):** Added selectable **EMS-Steuerung** (`steuve_mode = ems`) vs. **Direktsteuerung** (`direct`) and registered controllable consumer count (`steuve_count`, `1–32`). In EMS mode, **GEMS** computes the statutory BNetzA simultaneity-adjusted minimum grid allowance (*Gleichzeitigkeitsfaktor*, `GZF`), offsets live rooftop PV surplus above regular household demand directly onto the controllable power budget, and coordinates EV chargers (**Raedian**), storage (**Solis**), and all **SG-Ready** heat pumps (including automatic **State 1 / EVU-Sperre** during dimming and **State 2** restoration on release).
  - ***Solarspitzengesetz* (§9 & §51 EEG 2025) Solar Protection:** Added two Germany-isolated switches: **§9 EEG 60% Feed-In Limit** (dynamically caps net grid export at `60%` of installed PV peak `kWp` after diverting excess into EVs and home battery) and **§51 EEG Negative-Spot Zero Remuneration & PV Curtailment** (sets statutory EEG feed-in remuneration to `€0.00/kWh` during negative EPEX Spot `DE-LU` intervals and prioritizes local absorption or inverter curtailment), while preserving strict `0 W` Zero-Export (*Nulleinspeisung*) support on German installations.
  - **VDE-AR-N 4105 Phase Unbalance Protection (*Schieflastbegrenzung* ≤ 4.6 kVA / 20 A):** Added an opt-in 3-phase unbalance limiter for German sites clamping single-phase EV chargers and single-phase storage systems to `≤ 20.0 A` (`≤ 4.6 kVA`) asymmetry.
  - **`Dynamic-DE` Tariff Wizard (§41a EnWG), `19% MwSt` & §14a EnWG Modul 3 Time-Variable *Netzentgelte* (`Settings -> Contract`):** Added the dedicated **Dynamic-DE** EPEX Spot `DE-LU` wizard featuring `19% MwSt` (`0.19`), 2026 statutory German levy presets (`€0.06656/kWh` pure levies / `€0.15556/kWh` flat all-in excl. MwSt), one-click German supplier presets (**Tibber DE**, **Ostrom**, **Octopus Energy DE**, **Rabot Charge**, **aWATTar DE**), and **§14a EnWG Modul 3** time-variable grid-fee bands (**NT** `00:00–06:00` & `11:00–15:00`, **ST**, **HT** `17:00–21:00`) with regional presets (Westnetz, Bayernwerk, Netze BW) and automated pre-peak thermal heat-pump pre-heating.
  - **7 New Verified German Hardware Templates (`194` Total Templates):** Added native drivers for **German mME / iMSys Optical IR Smart Meters** (`sml_usb_ir`, binary SML with CRC-16 frame validation & IEC 62056-21 D0 OBIS, auto-defaulting to `9600` bps), **FNN Steuerbox / Ripple Control Receiver** (`fnn_steuerbox`, §14a dimming & 4-stage §9 EEG relays), **E3/DC S10 Hauskraftwerk** (`e3dc_hauskraftwerk`, read-only Simple-Mode Modbus TCP telemetry), **RCT Power Storage DC/AC** (`rct_power`, native port `8899`), **SENEC.Home V2.1 / V3 / P4** (`senec_home`, local HTTPS port `443`), **Viessmann Vitocal** (`viessmann_heatpump`), and **Vaillant aroTHERM plus / Bosch Compress** (`vaillant_heatpump`).
  - **Enhanced German Strategy Advisor & End-User Clarity (`EN` / `NL` / `FR` / `DE`):** Added German dynamic supplier presets (**Tibber DE**, **Ostrom**, **Octopus Energy DE**, **Rabot Charge**, **aWATTar DE**, **E.ON Dynamic DE**), standard German SLS breaker presets (`3×35 A`, `3×50 A`, `3×63 A`, `3×25 A`), full §14a EnWG Modul 3 / Solarspitzengesetz / VDE-AR-N 4105 toggles inside **Strategy Advisor** (preserving active Modul 3 tariffs across runs), clearer manual/test override labeling on §14a dimming switches (so automatic grid operator signals work cleanly without accidental 24/7 dimming), cumulative phase-balance protection for multiple single-phase EV chargers and batteries, compressor short-cycle hysteresis during §14a EMS heat-pump dimming, and quadrilingual labels across the German contract wizard, tariff chart (`NT`/`HT` colors), and Commissioning Wizard.
  - **Full Quadrilingual (`EN` / `NL` / `FR` / `DE`) Web UI, Documentation & PDF Field Manuals:** Added a complete German (`DE`) interface translation across the entire Vue frontend and Commissioning Wizard, expanded every README, hardware catalog, Markdown guide, interactive HTML manual hub, and compiled PDF manual/brochure (**Field Manuals**, **Quick Start Guide**, **Strategy Guide**, **ROI Brochure**, and **Device Overview**) to four languages (`EN` / `NL` / `FR` / `DE`).

---

## [v9.68.0] - 2026-12-03

### Added
- **Cloud-Synced Role Visibility Enforcement (`GRID-EMS-SERVER` Lockstep):**
  - **Automatic Homeowner View Synchronization:** Paired **GEMS** controllers now automatically synchronize the **User (Client)** visibility profile configured by Superadministrators in **GRID-EMS-SERVER** (**Management -> Role Visibility**), hiding disabled views (**Strategy Advisor**, **EV Fleet**, **Logger**, **Settings**, and homeowner **Devices** / **System Info** tabs) from local desktop and mobile navigation whenever local Installer Mode is locked while keeping the live **PowerFlow Dashboard** always accessible.
  - **Guaranteed On-Site Technician Unlock & SD-Card Protection:** Entering the local Installer PIN immediately restores full on-site access (reachable via a discreet top-bar lock button even when **Settings** is hidden from homeowners). The synced visibility profile is cached in memory, persisted locally only when the policy changes, and automatically restored to full defaults upon cloud disconnection.
- **Live Location Weather & Ambient Living Sky inside PowerFlow (`Dashboard`, Mobile View & `GRID-EMS-SERVER` Lockstep):**
  - **Subtle Living Sky Atmosphere & Borderless Top-Left Weather Readout:** The Interactive PowerFlow Matrix now reflects real-time weather conditions for your configured site location across both light and dark themes—pairing a gentle top-edge ambient sky tint (clear sun, partly cloudy, overcast, rain, snow, storm, or clear night) with a clean, borderless vector weather stamp in the open top-left quadrant.
  - **Responsive Desktop & Mobile Design (`EN` / `NL` / `FR`):** Desktop displays temperature, localized condition, city/locality, cloud cover (`%`), and daytime solar irradiance (`W/m²`) or nighttime wind speed (`km/h`), while mobile viewports automatically collapse into a compact icon, temperature, and short condition label with zero overlap over energy nodes. Clicking the readout opens the 24-hour Solar Forecast, and the indicator hides cleanly when offline or unconfigured.
  - **Zero-Key Caching & Edge-to-Cloud Parity:** Weather observations are cached in memory for 15 minutes (zero additional SD-card writes on Raspberry Pi) and synchronized automatically to **GRID-EMS-SERVER** for 1:1 visual parity across desktop and mobile cloud dashboards.

---

## [v9.67.0] - 2026-11-30

### Added
- **Smart Per-Protocol Polling Profiles, Connection Tier Badges & Live Communication Health Advisor (`Settings -> Devices`, Debug Modal, Commissioning Suite & `GRID-EMS-SERVER` Lockstep):**
  - **Connection Tier Ranking & Smart Defaults:** Every supported hardware template now displays a clear **Connection Tier Badge** (**Tier 1 · Real-Time Push** for P1 USB, OCPP WebSocket & EEBUS; **Tier 2 · Wired Local** for RS-485 & Ethernet Modbus/REST on **Solis**, **Raedian**, and DIN meters; **Tier 3 · Wi-Fi / Dongle**; **Tier 4 · Cloud API**) and automatically pre-fills the optimal polling interval (`1–2 s` for wired grid meters, `2–5 s` for wired inverters/batteries/chargers, `8–10 s` for single-socket Wi-Fi dongles, and `≥ 15 s` for Cloud APIs).
  - **Inline Polling Guardrails:** Adding or editing a device now displays the recommended interval with a one-click reset button and warns immediately if a main grid meter is configured slower than `5 s` (reducing overload protection and peak shaving accuracy) or if a device is set below its safe minimum (preventing socket timeouts and backoff dropouts).
  - **Live Communication Health & Latency Advisor:** Device cards, the Device Debug probe, and the Commissioning Test Suite now continuously track rolling response latency (`ms`), success rate, and timeout counts in memory (with zero extra SD-card writes), surfacing **Optimal / Degraded / Unstable** status pills and actionable interval or wired-connection advice synchronized with **GRID-EMS-SERVER**.
  - **Trilingual Field Documentation (`EN` / `NL` / `FR`):** Updated Installer, User, Hardware Reference, and Web Hub manuals and recompiled all trilingual PDFs with a dedicated **Connection Protocol Ranking & Recommended Polling Intervals** guide and refreshed UI screenshots.

---

## [v9.66.0] - 2026-11-30

### Added
- **Local Configuration Change Detection & Cloud 1-Click Rollback Lockstep (`GRID-EMS-SERVER` Lockstep):**
  - Local GEMS controllers now distinguish manual on-site configuration edits (site settings, tariffs, battery/relay rules, fleet limits, backup/profile restores, and hardware edits) from routine cloud synchronizations and everyday EV charging mode toggles, enabling **GRID-EMS-SERVER** to alert certified installers/administrators with exact parameter diffs and restore previous configurations or Known-Good Baselines in one click.

---

## [v9.65.3] - 2026-11-30

### Added
- **Visual Trilingual GEMS Quick Start Guide PDF (`docs/GRID-EMS-Quick-Start-Guide.pdf`, `docs/nl/GRID-EMS-Quick-Start-Guide-nl.pdf` & `docs/fr/GRID-EMS-Quick-Start-Guide-fr.pdf`):**
  - Published a clean, illustrated 4-page **GEMS Quick Start Guide** (*Van Uitpakken tot Actief Energiebeheer* / *From Unboxing to Active Energy Management* / *Du Déballage à la Gestion Active de l'Énergie*) across English, Dutch, and French featuring box contents, a 5-point site pre-check, a custom plug-and-play connection diagram, guided `http://ems.local` commissioning screenshots, 1-tap QR cloud pairing, and a printable handover checklist.

### Changed
- **Streamlined Commercial Trilingual Manuals & Documentation (`EN` / `NL` / `FR`, `GRID-EMS-SERVER` & Website Lockstep):** Simplified all English, Dutch, and French customer, installer, P1 meter, Fleet DLB, hardware, and Cloud Portal manuals and documentation hub pages into clean, easy-to-follow commercial product guides focused on plug-and-play commissioning, web UI workflows, and everyday operation—removing low-level internal hardware assembly, system administration, and infrastructure setup material across all compiled PDFs and web guides.

---

## [v9.65.2] - 2026-11-30

### Fixed
- **Flanders Peak-Shaving Resilience with Read-Only Wallboxes, Meterless AC-Retrofit 0 W Hold Stability & Outage Log Consolidation (`GRID-EMS` & `GRID-EMS-SERVER` Lockstep):**
  - **Battery Peak Shaving & Main-Breaker Priority Alongside Read-Only EV Wallboxes (`Raedian Gemini`):** Excluded EV chargers operating in read-only HTTPS telemetry fallback mode from virtual load-shedding budgets during Flemish capacity tariff peak shaving and per-phase main-breaker protection, ensuring connected battery storage immediately throttles grid charging or discharges to shave peaks rather than assuming an uncontrollable wallbox reduced its draw.
  - **Continuous Active `0 W` Hold for Meterless AC-Coupled Retrofit Batteries (`Solis`):** Kept active `0 W` standby hold latched on meterless AC-coupled retrofit storage systems once uncommanded grid charging is blocked (instead of releasing back to inverter-native Self-Use every 15 minutes), while still releasing immediately whenever solar surplus, scheduled cheap charging, discharge demand, or low-SoC BMS recovery occurs; also escalated hold windows on repeat re-triggers and aligned retry pacing with inverter write deduplication.
  - **Rate-Limited Outage, Failsafe & Main-Breaker Logging + Extended Solar Forecast Timeout:** Rate-limited repeated grid-meter failsafe warnings, per-phase battery main-breaker throttle jitter logs, and prolonged device-outage poll errors into clean initial + periodic summary notices with recovery confirmation (while deduplicating redundant driver connection-failure lines and redundant same-amp EV change logs), and increased external solar forecast request timeouts to prevent transient cloud forecast timeouts on slower residential connections.

---

## [v9.65.1] - 2026-11-29

### Changed
- **Immediate Post-Release Public Changelog Notification:** Official **GEMS** firmware releases now notify the **New Energy Grid** public release notes immediately after version tagging completes so newly published versions appear promptly alongside **GRID-EMS-SERVER** updates.

---

## [v9.65.0] - 2026-11-29

### Added
- **Historical What-If Replay Simulator (`Strategy Advisor` -> `Wizard | What-If Replay`):**
  - Added a **What-If Replay** mode directly alongside the **Strategy Advisor** wizard across English, Dutch, and French—allowing homeowners and installers to replay 30 or 90 days of local energy history against **Fixed**, **Dual (Peak/Off-Peak)**, and **Dynamic (EPEX)** contracts, compare capacity tariff peak ceilings, and simulate hypothetical battery storage sizes with estimated annual savings and payback years.
- **Deadline-Driven Smart Relay Scheduling (`Settings -> Smart Relays`):**
  - Added the **Cheapest Hours by Deadline** automation rule (`Target Runtime` in minutes + `Daily Deadline` time) so boilers, pool pumps, and thermal loads automatically run during the cheapest upcoming dynamic tariff slots before the daily deadline while strictly honoring minimum run/off and heat-pump compressor protection timers.
- **EN 50160 Grid Voltage Quality Diagnostics, PV/Battery Health & Operational Observability (`/api/diagnostics/grid-quality`, `/healthz`, `/metrics`):**
  - Added automatic per-phase **EN 50160 (>253 V)** grid overvoltage tracking with >255 V solar inverter trip correlation, lost-yield estimation, webhook alerting, and one-click DSO-ready CSV export, alongside 7-day solar PV yield health ratios, 30-day battery round-trip efficiency (%), cumulative battery Equivalent Full Cycles (EFC), cloud telemetry reporting, and lightweight operational health/metrics endpoints.
- **Commissioning Step 6 — Automated CT-Clamp Polarity & Phase-Mapping Verification (`Installer Verification Suite`):**
  - Added an automated Step 6 cross-check for **Battery** and **EV Charger** commissioning runs that verifies grid meter polarity and single-phase wiring alignment using a brief, safe load step and includes results directly in the Commissioning PDF certificate.
- **Edge OTA Auto-Rollback & Resilient Cloud Sync v2:**
  - Enhanced on-device package upgrades with automatic pre-upgrade package preservation, atomic database backups, 60-second post-upgrade health checks, and automatic rollback recovery if a new release fails to start cleanly.
  - Upgraded cloud synchronization with durable remote command idempotency and retryable acknowledgments across restarts, batched offline telemetry replay (up to 50 snapshots per sync with seamless legacy fallback), opt-in payload compression, faster responsive frontend loading via lazy-loaded Settings tabs, and adaptive WebSocket reconnection with reduced background polling.

---

## [v9.64.0] - 2026-11-29

### Added
- **Full EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0`) Smart Grid & Local Device Control (`Settings -> Strategy`, `Devices` & `GRID-EMS-SERVER` Lockstep):**
  - **DSO / Smart Meter Gateway Control (`CS-LPC` & `CS-LPP`):** **GEMS** now operates as a compliant Customer Energy Manager (CEM) with persistent ECDSA X.509 certificate identity and Subject Key Identifier (SKI) pairing across all European regions (with dedicated Germany **§14a EnWG** guidance). Incoming grid-operator **Limitation of Power Consumption (`LPC`)** signals, heartbeat-loss failsafe ceilings (default `4.2 kW`, configurable `2h–24h` minimum duration), and **Limitation of Power Production (`LPP`)** feed-in curtailment commands are automatically enforced across EV chargers, battery grid charging, heat pumps, PV inverters, and VPP flexibility envelopes.
  - **Local EEBUS Device Templates (`eebus_evse`, `eebus_heatpump`, `eebus_meter`):** Added three verified native EEBUS templates supporting **EEBUS EV Chargers** (`OPEV` overload protection, `OSCEV` solar-surplus self-consumption optimization, `EVCC` / `EVCEM` / `EVSECC` telemetry), **EEBUS Heat Pumps & Controllable Loads** (`EG-LPC` curtailment mapped to SG-Ready states + `MA-MPC` power monitoring), and **EEBUS Smart Meters / SMGWs** (`MA-MGCP` / `MA-MPC` grid connection point measurements).
  - **mDNS Peer Discovery, SKI Trust Management & Commissioning Simulator (`EN` / `NL` / `FR`):** Added a dedicated **EEBUS Smart Grid & Device Control** panel in **Settings → Strategy** featuring one-click local SKI copy, live mDNS LAN discovery, explicit SKI pair/unpair controls, an optional commissioning auto-accept switch, and an installer **LPC / LPP / Failsafe Commissioning Simulator**, paired with an SKI quick-picker in **Settings → Devices**.

---

## [v9.63.0] - 2026-11-28

### Changed
- **256-Station EV Fleet Cluster Capacity, UI Bay Ceiling & Standard Connection Limit (`gems.service`, `Devices`, `Manuals`):** Increased the standard system file-descriptor limit (`LimitNOFILE=4096:65536`) in the packaged `gems.service` unit, raised the EV charger bay number selector in **Settings -> Devices** from `1–64` to `1–256`, and updated all English, Dutch, and French field manuals, Strategy Guide PDFs, and README descriptions to clearly reflect support for clusters of up to **256 OCPP 1.6-J charging stations** (and up to 64 Modbus TCP stations on Raspberry Pi 5).

---

## [v9.62.0] - 2026-11-26

### Added
- **2027 Benelux Regulatory, Synergrid C10/11, SunSpec 700-Series & EU CRA (`2024/2847`) Readiness Suite (`Strategy`, `Contract`, `Devices`, `System Info` & `GRID-EMS-SERVER` Lockstep):**
  - **Wallonia Mandatory 7d/7 Classic Bihoraire Schedule (`BE` + `wallonia` Only):** Dual-tariff (`belgium_dual_tariff`) and peak/off-peak fixed contracts on Walloon installations now automatically enforce the mandatory CWaPE / ORES / RESA **7-days/week Bihoraire** time-of-use windows (**Off-Peak:** `22:00–07:00` and `11:00–17:00`; **Peak:** `07:00–11:00` and `17:00–22:00`, Monday through Sunday) consistently across live pricing, the 24-Hour Tariff Visualizer, Smart EV slot selection, 24-Hour Dynamic Battery Forecasting, and savings calculations—while keeping Flanders, Brussels, the Netherlands, and all other regions strictly on their existing weekday/weekend schedules.
  - **Flanders 2026/2027 VNR `Capaciteitstarief`, Configurable Peak Rate & Year-Aware Belgian Excise:** Upgraded Flemish peak-shaving savings calculations to use the year-aware statutory **Vlaamse Nutsregulator (VNR)** average (`2026`: `€53.39/kW/yr`; `2027+`: `€57.74/kW/yr` excl. VAT) with automatic residential `6%` VAT alignment so reported savings match Fluvius bills; added an optional Flanders-only **Capacity Tariff Rate (`€/kW/yr` excl. VAT)** field (`0` = automatic VNR average, or custom `20.0–150.0 €/kW/yr`, strictly isolated outside Flanders); and exposed year-aware **2026 (`€0.0422/kWh`) vs. 2027 (`€0.0392/kWh`)** Belgian federal special excise and Fluvius / ORES / RESA / Sibelga DNO presets without overwriting custom saved tax values.
  - **Belgian Synergrid C10/11 Plug & Play Storage (`800 W` AC Cap) Guardrail (`BE` Only):** Added an optional per-device **Synergrid C10/11 Plug & Play `800 W` AC Cap** toggle on battery, hybrid, and retrofit storage devices (such as **Solis** storage) on Belgian sites that strictly clamps bidirectional AC charge and discharge setpoints to `800 W` (`800 VA`), accompanied by localized English, Dutch, and French commissioning guidance on Synergrid C10/26 homologation and mandatory 30-day DSO notification above `800 VA`.
  - **SunSpec 700-Series (`Models 701 & 704`) DER Discovery & Control Support:** Extended SunSpec inverter drivers and hardware discovery with automatic fallback to **Model 701** (DER AC measurement when legacy Models `101–103` are absent) and **Model 704** (active power curtailment and reactive power dispatch when Model `123` is absent) for IEEE 1547 / EN 50549 / Synergrid C10/11 compliance while preserving zero-EEPROM-wear refresh pacing.
  - **EU Cyber Resilience Act (CRA `2024/2847`) Support-Lifecycle Metadata (`/.well-known/security.txt` & `Settings -> System Info`):** Updated the coordinated vulnerability disclosure endpoint and localized **Security & Firmware Support Policy** card to explicitly state **New Energy Grid**'s minimum 5-year signed security update support lifecycle (through at least `2031-12-31`) and coordinated 24-hour early-warning / 72-hour vulnerability notification commitment under Regulation (EU) 2024/2847, while keeping hardware CPU/RAM/disk load metrics excluded.

---

## [v9.61.0] - 2026-11-25

### Changed
- **Unified GRID Suite App Icons, Favicons, PWA Icons & Brand Emblems (`GRID-EMS-SERVER` Lockstep):** Updated the local controller's vector favicon, multi-size browser favicons, iOS Apple Touch icon, Android adaptive/maskable PWA icons, Web App Manifest, and in-app brand emblems to the unified **GRID** emerald-to-aqua (`#00b87c` → `#54a8c7`) rounded icon with a crisp white energy bolt—matching **GRID-EMS-SERVER** and the broader **New Energy Grid** application suite on desktop tabs and mobile home screens.

---

## [v9.60.0] - 2026-11-25

### Added
- **Automatic Pre-Pairing Hardware Check-In & Remote Authorization Lock (`Settings -> Cloud Server` & `GRID-EMS-SERVER` Lockstep):**
  - **Privacy-Safe Pre-Pairing Phone-Home (`EN` / `NL` / `FR`):** **GEMS** controllers now automatically send a lightweight, privacy-safe hardware check-in to **GRID-EMS-SERVER** as soon as internet connectivity is available—even before cloud pairing—reporting firmware version, hardware identity verification, and an anonymized summary of configured equipment types (**Solis** inverters/batteries, **Raedian** EV chargers, meters, heat pumps) with zero personal homeowner data or local credentials.
  - **Remote Optimization Lock & Instant Re-Check:** When a Superadmin locks or disables an unauthorized or cloned unit on **GRID-EMS-SERVER**, the controller transitions connected equipment into safe passive mode, halts autonomous optimization and manual control overrides, persists the lock safely across restarts, and displays a clear trilingual **Optimization Locked** banner with a **Re-check Authorization** button so newly approved units resume operation immediately.

---

## [v9.59.0] - 2026-11-25

### Added
- **Independent Primary String / MPPT 1 Peak (`kWp`) Configuration on Solar & Hybrid Inverters (`Settings -> Devices -> Inverter` & `GRID-EMS-SERVER` Lockstep):**
  - **Decoupled AC Inverter Rating (`kW`) vs. DC Panel Peak (`kWp`) (`EN` / `NL` / `FR`):** Added an explicit **Primary String / MPPT 1 Peak (`kWp`)** field inside **PV Array Geometry & Dual-MPPT Orientation** across English, Dutch, and French. Installers and homeowners can now keep **Rated Power (`kW`)** at the inverter's physical AC nameplate (for example, `5.0 kW` on a **Solis** hybrid inverter so active curtailment percentages and battery AC charge/discharge headroom remain exact) while entering the true connected DC solar panel capacity (for example, `3.5 kWp` single-array or `2.0 kWp` + `1.5 kWp` dual-MPPT) for immediate Day-1 solar forecasting accuracy. Leaving **MPPT 1 Peak (`kWp`)** at `0` automatically matches **Rated Power (`kW`)** for seamless backwards compatibility.

---

## [v9.58.0] - 2026-11-25

### Added
- **Weather-Forecasted SG-Ready Thermal Pre-Heating (`Settings -> Strategy`, `Solar Forecast` & `GRID-EMS-SERVER` Lockstep):**
  - **Proactive Cold-Snap Heat Pump Buffering (`EN` / `NL` / `FR`):** Added **Weather-Aware SG-Ready Thermal Pre-Heating** with a configurable **Cold-Snap Outdoor Temperature Threshold (`-15°C` to `+15°C`, default `2.0°C`)** in **Settings → Strategy** and synchronized 1:1 with **GRID-EMS-SERVER**. Whenever the 12-hour Open-Meteo `temperature_2m` forecast predicts an outdoor cold snap and solar surplus or cheap dynamic tariff hours are available, **GEMS** automatically commands 4-state **SG-Ready** heat pumps into **State 3 (Solar / Thermal Boost)** ahead of freezing evening conditions—strictly subordinate to main-breaker and Flanders capacity peak limits.
  - **24-Hour Outdoor Temperature (`°C`) Overlay:** Added the live 24-hour Open-Meteo outdoor temperature curve directly inside the **Solar 24h Forecast** modal across English, Dutch, and French.
- **Sub-Device Fault Watchdog Reporting, Multi-Site Physical Energy Sharing Sync & Local LAN PWA Installability (`Cloud Server`, `Dashboard` & `GRID-EMS-SERVER` Lockstep):**
  - **Granular Sub-Device & P1 Meter Failsafe Cloud Reporting:** Extended cloud telemetry frames with live P1/grid meter failsafe status and per-device communication fault indicators so **GRID-EMS-SERVER** immediately notifies homeowners and installers if an individual inverter, wallbox, or meter drops offline (and automatically confirms recovery) even while the **GEMS** controller itself remains online.
  - **Cloud Multi-Site Physical Energy Sharing Synchronization:** Added seamless synchronization of optional **Multi-Site Physical Energy Sharing** cluster membership and active participation status from **GRID-EMS-SERVER** for multi-building installations within the same organization and bidding zone (strictly physical `Wh` energy balancing, zero billing or token settlement).
  - **Standalone Local LAN Web App Manifest (`PWA`) & Pre-Release CI Verification Gate:** Added a native Web App Manifest so homeowners can install local **GEMS** (`http://ems.local`) as a full-screen standalone smartphone or tablet app, and gated automated firmware release tagging behind mandatory backend test and frontend build verification.

---

## [v9.57.0] - 2026-11-23

### Added
- **Netherlands 2027 Post-Saldering & Zero-Injection Readiness Suite (`Strategy Advisor`, `Contract`, `Strategy`, `Hardware` & `GRID-EMS-SERVER` Lockstep):**
  - **Annual Export Bracket Cap (*Terugleverstaffel*, kWh/yr — `NL` Only):** Added an optional calendar-year grid export cap in **Settings → Energy Contract** and the **Strategy Advisor** (with quick staffel presets `1,000` / `2,000` / `3,000` / `4,000 kWh/yr` and live year-to-date export progress). Once cumulative export reaches your configured supplier bracket ceiling, **GEMS** automatically transitions into strict `0 W` Zero-Export until 1 January to prevent jumping into a higher supplier feed-in fee tier.
  - **Upgraded Country & Installation Strategy Advisor (`EN` / `NL` / `FR`):** Expanded the Dutch Post-Saldering contract step to support all four feed-in policies (**Strict 0 W Zero Export**, **Annual Export Cap / *Terugleverstaffel***, **Per-kWh *Terugleverkosten* Guard**, and **Dynamic EPEX NL / Uncurtailed**), automatically applies the **2027 Dutch statutory energy tax (`€0.08802/kWh` excl. BTW)**, auto-detects controllable PV inverters (such as **Solis**) vs. monitor-only PV gateways, and surfaces clear advisories when native gateway export limiting is needed or when a solar-only Post-Saldering installation would benefit from battery storage or daytime load shifting.
  - **Automatic Inverter Curtailment Readiness & Smart Defaults:** Newly added curtailment-capable PV inverters now automatically default to **Allow Curtailment** enabled on Dutch installations or when Active Inverter Curtailment is active, **Settings → Strategy** warns if active curtailment is enabled without a permitted/controllable PV inverter, and Cloud **Strategy Advisor** plans automatically enable curtailment permission on controllable inverters without touching monitor-only PV devices.
  - **Hardened Closed-Loop Zero-Export Curtailment & Cloud ROI Reporting:** Eliminated curtailment pauses near full battery state-of-charge (`95–99%` BMS Constant-Voltage taper), skipped offline batteries and unplugged/full EV chargers when calculating residual PV export to curtail, treated break-even `€0.00/kWh` net fixed-contract export under Dutch *terugleverkosten* as unprofitable, and synced live Zero-Export curtailment indicators to **GRID-EMS-SERVER** so curtailed solar savings are accurately credited on Dutch fixed contracts.

---

## [v9.56.2] - 2026-11-23

### Fixed
- **Dynamic Contract Formula Priority, Huawei SDongle Busy Recovery, Cumulative Wallbox Session Reset & Solis S6 Model Recognition (`GRID-EMS` & `GRID-EMS-SERVER` Lockstep):**
  - **Wizard-Configured Dynamic Contract Priority:** Ensured installations with legacy `dynamic` contract records automatically apply their saved supplier contract formula (markup, fixed base fee, taxes, and VAT) instead of falling back to an outdated flat markup, synchronized with the **GRID-EMS-SERVER** portal settings view.
  - **Huawei `SDongleA-05` Busy & Timeout Dispatch Resilience:** Upgraded **Huawei** `SUN2000` + `LUNA2000` battery dispatch commands to absorb multi-frame `SDongleA-05` busy windows and chained busy-to-timeout hiccups cleanly without logging spurious control-loop errors or disabling supported registers, while reducing redundant period refresh writes.
  - **Automatic EV Session Energy Reset on Cumulative-Counter Wallboxes (`Raedian`):** Detected physical vehicle plug-in transitions on Modbus and HTTPS wallboxes (including **Raedian Gemini**) so per-session delivered energy (`kWh`) resets cleanly to `0` at the start of every new charging session and never drifts while unplugged.
  - **Extended Solis Polling Headroom & `S6 1P LV Hybrid` Model Identification:** Expanded Modbus poll timeout headroom for **Solis** hybrid and AC-coupled retrofit storage systems to prevent isolated timeout blips under heavy control-loop activity, and mapped **Solis S6 1P LV Hybrid** (`3 kW`, `3.6 kW`, `5 kW`, and `6 kW`) hardware model codes to clear human-readable labels.

---

## [v9.56.0] - 2026-11-23

### Added
- **Unified Dual-Socket EV Charger Card in the Interactive Power Flow Matrix (`Dashboard` & `GRID-EMS-SERVER` Lockstep):**
  - **Integrated `#1` | `#2` Split-Bay Station Card (`EN` / `NL` / `FR`):** Dual-socket EV chargers such as the **RAEDIAN Gemini** (connected via Modbus TCP/HTTPS or OCPP) now render as a single unified pedestal card on the Interactive Power Flow Matrix—displaying combined station power fed by one blue energy stream alongside an integrated two-socket split strip showing live per-socket status dots (`Charging`, `Plugged`, `Waiting`, `Idle`, `Off`, `Fault`), live socket power, and active mode badges across desktop and mobile screens.
  - **Independent Per-Socket Charge Modes & Auto-Collapse:** Clicking the station header opens the combined EV overview, while clicking Socket `#1` or `#2` jumps directly into that socket's controls (`Off`, `PV Only`, `Eco`, `Fast`) without affecting the sibling socket's mode or charging budget; single-socket hardware variants automatically remain compact single-socket cards.

---

## [v9.55.1] - 2026-11-23

### Fixed
- **OCPP 1.6-J Proxy Fuse Arbitration, IEC 60870-5-104 Telecontrol Ramping, Commercial `>100 kW` Curtailment & Control-Loop Reliability:**
  - **OCPP 1.6-J Upstream CPO Proxy Safety Hardening:** Enforced strict local main-breaker priority whenever proxying EV chargers to external CPO billing platforms by capping external CPO profile stack levels below GEMS's local safety ceiling, preventing profile ID collisions, blocking 1-phase Watt-limit phase inflation, and waiting for charger `ClearChargingProfile` acknowledgments before re-asserting local limits (with an automatic fallback timer).
  - **Flanders 15-Minute Capacity Peak Accuracy at 1 Hz P1 Polling:** Preserved the complete 15-minute quarter sample history under 1-second P1 smart meter polling so projected quarter peaks and completed monthly peak records remain accurate even on meters without native OBIS `1.4.0` quarter-peak fields.
  - **Persistent Battery State-of-Charge (`SoC`) History & Non-Blocking External Feeds:** Stored 1-minute averaged battery State of Charge (`battery_soc`) in local history so restart/offline SoC recovery, 24-hour battery planning, and zero-export solar-sufficiency checks work reliably, and decoupled Belgian renewable-share fetches and outbound webhook alerts from control and polling locks so internet or DNS outages can never stall local energy control.
  - **DSO IEC 60870-5-104 Multi-Step Recovery & Commercial `>100 kW` Curtailment Support:** Fixed active power curtailment tracking so inverters step back up cleanly when DSO telecontrol relaxes curtailment (e.g., `0% → 30% → 60%`), serialized concurrent IEC-104 I-frame sequence numbering and added multi-object setpoint ASDU support, and updated 21 inverter drivers plus the automated commissioning test restore path to honor inverter rated capacities above `100 kW`.
  - **Fleet `Solar First` VIP Priority, Aggregate EnWG §14a Dimming & Regional Ceiling Precedence:** Restored grid-backup priority for `VIP` bays in Fleet `Solar First` mode, enforced German EnWG §14a dimming across the combined site EV + battery charging load, and ensured Flanders capacity peak shaving and EnWG §14a ceilings always take precedence over cloud cluster boost overrides.
  - **Inverter & Wallbox Driver Reliability (`Huawei`, `Raedian`, `GoodWe`, `Alpha ESS`, `SofarSolar`, `SolarEdge`, `SMA`):** Serialized Huawei 5-minute watchdog refreshes against battery stop commands so stopped batteries are never re-armed, prevented **Raedian Gemini** chargers on shared RS-485 buses from probing or modifying adjacent wallbox addresses, reset SMA curtailment state cleanly on reconnect, and added driver-side write deduplication across **GoodWe**, **Alpha ESS**, **SofarSolar**, **SolarEdge 3-Phase**, and **Raedian** wallboxes to protect hardware EEPROM longevity.
  - **Mobile Dashboard, Commissioning Wizard & Installer Verification UI Polish:** Fixed the missing `Solar` savings label on the Mobile Dashboard across English, Dutch, and French, aligned **Commissioning Wizard** country/region values (`BE` lowercase regions + `NL`, `DE`, `LU`, and `Other`) with site settings, cancelled in-flight status polls cleanly when leaving the **Commissioning & Hardware Verification** tab, and restricted client-side API header handling strictly to local GEMS `/api/` requests.

---

## [v9.55.0] - 2026-11-23

### Added
- **Guided Step-by-Step Country & Installation Strategy Advisor (`Sidebar -> Strategy Advisor` & `GRID-EMS-SERVER` Lockstep):**
  - **Automatic Location-Based Country, Region, Timezone & Solar Coordinate Detection (`EN` / `NL` / `FR`):** Added a dedicated **Strategy Advisor** page in the main navigation across English, Dutch, and French that automatically detects the installation **Country** (`Belgium`, `Netherlands`, `Germany`, `Luxembourg`, or `Other / International`), **Regional Grid Operator** (`Flanders / Fluvius`, `Wallonia / ORES-RESA`, `Brussels / Sibelga`, `Netherlands`, `Germany`, `Luxembourg`), **Time Zone**, and **Open-Meteo Solar Coordinates** directly from the entered street address or postal code + city (both online and offline).
  - **4-Step Guided Questionnaire & 1-Click Apply:** Walks homeowners and certified installers step by step through **Location → Physical Grid & Regional DSO Rules → Electricity Contract → On-Site Equipment** (auto-seeded from connected **Solis** inverters/batteries, **Raedian** EV wallboxes, SG-Ready heat pumps, and EV Fleet clusters) with a live Strategy Blueprint preview, applying all optimal site parameters and matching hardware flags (active inverter curtailment, daily EV mode & departure target) in a single click.

### Changed
- **Decluttered Strategy Settings Tab (`Settings -> Strategy` & `GRID-EMS-SERVER` Lockstep):** Replaced the 6-card preset grid inside **Settings -> Strategy** with a compact banner linking directly to the dedicated **Strategy Advisor** page so advanced parameter cards remain clean and uncluttered while guided 1-click setup stays one click away.

---

## [v9.54.2] - 2026-11-22

### Added
- **Official Trilingual Optimal Strategy Guide PDF Playbook (`docs/GRID-EMS-Strategy-Guide.pdf`, `docs/nl/GRID-EMS-Strategy-Guide-nl.pdf` & `docs/fr/GRID-EMS-Strategy-Guide-fr.pdf`):**
  - **4-Page Country & Installation Strategy Selection Playbook (`EN` / `NL` / `FR`):** Published a visual 4-page printable PDF strategy guide across English, Dutch, and French featuring a 10-second 3-step decision flow, a complete Country × Electricity Contract matrix (covering Belgium — Flanders `Fluvius`, Wallonia `ORES / RESA Tarif Impact`, Brussels `Sibelga`, the Netherlands `3×25A` & *terugleverkosten*, Germany `§14a EnWG` & Luxembourg, and France / Austria / international sites), a side-by-side reference of all 6 core **Strategy Advisor Blueprints**, 6 residential & all-electric hardware blueprints (**Solis** hybrid/retrofit storage, **Raedian** EV wallboxes, and 4-state **SG-Ready** heat pumps), commercial EV Fleet DLB & C&I telecontrol/VPP recipes, and a 5-minute commissioning checklist.

---

## [v9.54.1] - 2026-11-22

### Added
- **Multi-Source Zero-Key Day-Ahead Spot Tariff, Solar Forecast & Grid Renewable Fallbacks (`Tariffs`, `Solar Forecast` & `GRID-EMS-SERVER` Lockstep):**
  - **Automatic European 15-Minute SDAC Day-Ahead Redundancy (`BE`, `NL`, `DE-LU`, `FR`, `AT`):** Expanded automatic Day-Ahead spot price ingestion behind **Fraunhofer ISE Energy-Charts** with the official **Nord Pool Day-Ahead Data Portal** (`15-minute` SDAC quarter-hour wholesale resolution across Belgium, the Netherlands, Germany/Luxembourg, France, and Austria), **Frank Energie** (`15-minute` bare wholesale spot fallback for `NL`), **EnergyZero** (`NL`), and **aWATTar** (`DE-LU` and `AT`)—requiring zero API keys, zero subscriptions, and zero manual setup while preserving strict per-country bidding-zone isolation and wholesale price accuracy (`excl. VAT & taxes`).
  - **Quarter-Hour Missing-Slot Self-Healing & Solar / Green-Share Fallbacks:** Automatically backfilled individual missing `15-minute` Day-Ahead price slots whenever a primary feed reports partial intra-hour gaps, added **Forecast.Solar** as an automatic zero-key solar production forecast fallback when **Open-Meteo** is temporarily unreachable, and added **Fraunhofer Energy-Charts** grid renewable share fallback during **Elia Open Data** maintenance windows.

### Fixed
- **Winter / Low-Solar Battery Fallback Safeguard Against Optimistic Weather Forecasts & Mid-Charge Hysteresis (`Strategy`, `Dynamic 24h Forecast` & `GRID-EMS-SERVER` Lockstep):**
  - **Trailing 24-Hour Solar Recharge Verification:** Updated **Winter / Low-Solar Grid-Charge Fallback** across both live control execution and the **Dynamic 24h Forecast** planner so that whenever actual trailing 24-hour usable solar recharge (`battery_charge_solar_kwh + grid_export_kwh`) fell short of the energy needed to reach the configured **Fallback Target SoC** (e.g. due to uncalibrated roof orientation, winter low-angle shading, snow on panels, or daytime household/EV loads), **GEMS** activates fallback charging during the cheapest tariff hours instead of skipping it on an optimistic weather forecast—while remaining idle whenever trailing solar recharge (or zero-export full-SoC solar charging) confirms sufficient solar yield.
  - **Continuous Mid-Charge Forecast Hysteresis (`Trigger SoC -> Target SoC`):** Preserved active **Winter Fallback** charging across 15-minute **Dynamic 24h Forecast** recalculations once triggered until the configured **Target SoC** is reached, and avoided throttling active Winter Fallback top-ups down to small midday solar-surplus trickles.
- **Solis S5/S6 Hybrid & AC-Retrofit (`S6-EA1P` / `RAI`) Full-Power Battery Discharge, Ver3.4 Native Remote Dispatch & Meter-Isolated Backflow Protection (`solis_hybrid`, `solis_retrofit`, `solis_retrofit_battery` & `GRID-EMS-SERVER` Lockstep):**
  - **Automatic Unclamping of Meterless Backflow/Meter-FailSafe, Stuck AC Output Limits & Low DC Current Ceilings:** Resolved an issue where **Solis** S5/S6 Hybrid and single-phase AC-Coupled Retrofit (`S6-EA1P` / `RAI`) inverters could remain stuck discharging only `~45–55 W` (`~0.8–1.0 A` internal DC draw, `0 W` AC output) despite high battery State of Charge (`90%+`). Automatically cleared conflicting internal `Backflow / Meter-FailSafe` clamps **strictly on installations where no smart meter is wired to the Solis inverter** (preserving `100%` of native hardware `Self-Use` tracking and meter-backed feed-in limits whenever a smart meter is connected to the Solis `Meter` port), released stuck `< 10%` AC output limit gates when curtailment is inactive, and raised abnormally low `< 500 W` battery charge/discharge current ceilings once per connection with zero repetitive flash wear.
  - **Native Solis Ver3.4 Remote Dispatch Support & Reliable Remote-Control Setpoint Latching:** Added automatic support for **Solis** Ver3.4 volatile RAM Remote Dispatch across single-phase and three-phase inverters, updated legacy Remote Control mode-switch sequencing so forced charge and discharge setpoints always latch reliably on mode entry, and expanded **Hardware Debug Probes** to display live Backflow, Output Limit, DC Current Limit, and Ver3.4 Remote Dispatch diagnostics.
- **Solis Backup/EPS Port Load Accounting & Idle Hybrid Standby Home Load Reconciliation (`PowerFlow`, `Dashboard` & `GRID-EMS-SERVER` Lockstep):**
  - **Solis `AC-BACKUP` / EPS Port Load Inclusion:** Included live **Solis** (and OEM **Autarco**) Backup/EPS output port load power in net household consumption across standby, solar generation, battery discharge, and grid-charging states so critical circuits wired to the inverter's Backup port are always reflected in **Home Load**.
  - **1:1 Grid Import & Home Load Match During Battery Standby:** Included hybrid inverter AC standby self-consumption in **Home Load** whenever **Solar PV** and **Battery** are both idle (`0 W` / `Standby`, e.g. at the minimum SoC reserve floor), eliminating the gap between **Grid Import** and **Home Load** on the live Power Flow Matrix while still excluding battery rectifier losses during active grid charging.

---

## [v9.54.0] - 2026-11-22

### Added
- **Named & Dated Reusable Settings Profiles (`Settings -> Saved Profiles`, `System Info` & `GRID-EMS-SERVER` Lockstep):**
  - **Save, Name, Date & Reuse Complete Configurations Locally and in the Cloud (`EN` / `NL` / `FR`):** Added a **Saved Profiles** manager in the **Settings** header bar and **System Info** backup card across English, Dutch, and French—allowing installers and homeowners to save all site settings, connected hardware devices, smart relay rules, and battery cost schedules under a custom **Profile Name** and **Save Date**, reuse any saved profile in one click (preserving cloud pairing and masked credentials, with an optional toggle to include or skip hardware devices & relay rules), import/export portable `.json` profiles interchangeable with **GRID-EMS-SERVER**, and receive full profile restores dispatched from the Cloud Portal.

### Changed
- **Power Flow Matrix Watt (`W`) Precision Under `1 kW`, Dedicated Battery Status Line & High-Contrast EV Blue / Grid Black Palette (`PowerFlow`, `Dashboard` & `GRID-EMS-SERVER` Lockstep):**
  - **Automatic Watt (`W`) Display Below `1 kW` & `5 W` Low-Light Solar PV Threshold:** Power Flow Matrix node readings whose absolute value is below `1 kW` now display in whole Watts (e.g. `154 W` instead of `0.15 kW`), transitioning to `kW` from `1.00 kW` upward, and the **Solar PV** node and animated solar streams now honor the `5 W` inverter standby threshold so low-light generation (e.g. `14 W`) displays accurately instead of showing `0 W`.
  - **Dedicated Battery Status Line (`EN` / `NL` / `FR`):** Displayed the live battery state (`Charging`, `Discharging`, or `Standby`) on its own separate line above the battery model label in the Power Flow Matrix **Battery** card across English, Dutch, and French.
  - **Distinct EV Charger Blue & Utility Grid Black Color Coding:** Styled the **EV Charger** (**Raedian**) node, dedicated EV power stream, and EV KPI/analytics visuals in a clear **Blue** (`#2563eb`), and styled the **Utility Grid** node, grid power lines, and analytics grid import bars/curves in high-contrast **Black** (`#111827`, automatically adapting in dark mode).

### Fixed
- **Day-Ahead Bidding-Zone Isolation, Wi-Fi Modbus Dongle Self-Recovery, Solis S6 / Retrofit Power-Limit Unclamping & Automatic Contract/Coordinate Self-Healing (`GRID-EMS` & `GRID-EMS-SERVER` Lockstep):**
  - **Quiet Pre-`15:00 CET` Day-Ahead Publication Window & Bidding-Zone Provider Filtering:** Restricted Dutch-only fallback providers (`EnergyZero`) strictly to Dutch (`NL`) bidding-zone queries so Belgian (`BE`) and German/Luxembourg (`DE-LU`) installations never emit spurious cross-border fallback warnings, and treated pending tomorrow Day-Ahead curves prior to `15:00` local exchange publication time as normal `DEBUG` status whenever today's 24-hour curve is already complete.
  - **Automatic Wi-Fi Modbus Dongle Frame Recovery & Single-Line Error Consolidation (`Solis`, `Huawei` & `Raedian`):** Automatically flushed, settled, reconnected, and retried once whenever a Wi-Fi Modbus TCP stick returns an out-of-sync frame (`bad unit id` / `bad transaction id`), added a one-shot retry for transient **Huawei** `SDongleA-05` upload-window register timeouts, and consolidated duplicate driver + control-loop failure messages into a single clear `ERROR` entry.
  - **Solis S6 / AC Retrofit Charge & Discharge Power-Limit Unclamping & Live Register Diagnostics:** Verified and raised **Solis** holding registers `43130` (*Battery Charge Limit Power*) and `43131` (*Battery Discharge Limit Power*) up to rated inverter power once per connection whenever Remote Control charge/discharge is engaged—preventing low commissioning limit values from clamping battery output around `~50 W` during peak hours—and exposed live storage-mode, Remote Control, SoC-floor, and BMS current-limit registers in **Hardware Debug Probes** and rate-limited sustained under-discharge warnings.
  - **Dynamic Contract Metadata Hygiene, Auto-Geocoding & `DEBUG` Log Auto-Expiry:** Kept supplier name, contract title, and import/injection spot data sources (`epex_be`, `epex_nl`, `epex_de_lu`, `energyzero`) synchronized when switching between Belgian and Dutch supplier presets, automatically geocoded non-Brussels site addresses still carrying default coordinates (with an offline country-centroid fallback) on save and startup self-heal, enforced global log-level filtering on ring-buffer and standard output streams, and automatically reverted `DEBUG` logging back to `INFO` on service restart and after 24 hours.

---

## [v9.52.0] - 2026-11-22

### Added
- **Cloud-Proxied Over-The-Air (OTA) Firmware Delivery & Private Release Repository Support (`Settings -> System Info`, `OTA_UPDATE` & `GRID-EMS-SERVER` Lockstep):**
  - **Zero-Token Edge Firmware Relay via `GRID-EMS-SERVER`:** Paired **GEMS** controllers now check for new releases and download official `SHA256SUMS`, `.sig`, and `.deb` update packages directly through **GRID-EMS-SERVER** using their existing hardware pairing credentials—allowing `GRID-EMS-RELEASE` to be made private without ever storing GitHub tokens on customer hardware, while retaining automatic direct GitHub API asset fallback and mandatory local SHA-256 + Ed25519 signature verification prior to installation.

---

## [v9.51.0] - 2026-11-22

### Added
- **Live Solis Inverter Firmware, Hardware Model, Serial Number & BMS Profile Badges (`Settings -> Connected Devices`, `Debug` & `GRID-EMS-SERVER` Lockstep):**
  - **Automatic Solis Component Identification:** Automatically detected and displayed the hardware model, inverter serial number, **Inverter** DSP/HMI firmware version (matching the SolisCloud / LCD software version format), and configured **BMS** battery profile (such as `Lithium Battery LV` vs. `PYLON_LV`) across **Solis** S5/S6 Hybrid, AC-Coupled Retrofit (`RAI` / `S6-EA1P`), and Grid-Tied String inverters in English, Dutch, and French—so installers can verify firmware prerequisites and immediately spot misconfigured `PYLON_LV` battery profiles (e.g. on **Easyway** `UNIV5200` stacks) both on site and remotely.
  - **Direct Device Card Firmware & BMS Badges (`Solis` & `Huawei`):** Surfaced detected **Model**, **Inverter**, **BMS** (**Solis**), **Dongle / EMMA**, and **Battery** (**Huawei**) badges directly on **Settings -> Connected Devices** cards in addition to the **Debug** probe view and **GRID-EMS-SERVER** Cloud Portal.

---

## [v9.50.0] - 2026-11-22

### Changed
- **Unified Minimal Pro Interface & New Energy Grid Lime-Emerald-Teal Brand Design (`GRID-EMS` & `GRID-EMS-SERVER` Lockstep):**
  - **Frosted & Botanical Navigation Chrome (`EN` / `NL` / `FR`):** Refreshed the desktop and mobile navigation shell with grouped **Overview** and **Management** sections, the **New Energy Grid** Lime-Emerald-Teal lightning emblem, active right-edge indicator pills, and seamless Light and Botanical Dark theme transitions across English, Dutch, and French.
  - **Interactive Power Flow Matrix, Pastel KPI Cards & Cohesive Brand Accents:** Redesigned the live **Interactive Power Flow Matrix** with elevated **Grid**, **Solar PV** (**Solis**), **Battery** (with circular SoC ring), **Appliance / SG-Ready**, and **EV Charger** (**Raedian**) pill cards plus a circular **Home Load** hub (`100% Solar Fed` / local autonomy indicator) on the multi-bus layout so animated flow streams connect all possible node combinations (`Solar -> Home / EV / Battery / Grid`, `Battery -> Home / EV / Grid`, `Grid -> Home / EV / Battery`, and `Home -> Appliance`), paired with a unified `Live Flow` / `24h` forecast toolbar, soft-tinted KPI cards, and deep-teal **Commissioning & Hardware Verification** banners.

---

## [v9.49.2] - 2026-11-21

### Fixed
- **Uncommanded Solis Grid-Charge Prevention, Storage Mode Conflict Cleanup & Peak-Hour Self-Use Override:**
  - **Automatic Solis Storage Mode Conflict Cleanup (`Time-of-Use`, `Backup Reserve` & `Feed-in Priority`):** Cleared conflicting internal **Solis** `Time-of-Use`, `Backup Reserve`, and `Feed-in Priority` mode bits once per connection on startup and mode transitions (while preserving `Off-Grid EPS` and `Battery Wake-Up` flags with zero repetitive flash wear) so residual SolisCloud schedules or reserve modes cannot trigger full-power grid charging when `Self-Use` is restored.
  - **Immediate P1 Self-Use Discharge Override & Active `0 W` Uncommanded Grid-Charge Blocking:** Scoped battery charge-hold anti-oscillation strictly to **GEMS**-commanded or genuine solar-surplus charging so uncommanded inverter AC grid draw never blocks P1 load-following discharge during expensive tariff hours, and automatically engaged an active `0 W` Remote Control hold (`Uncommanded Grid Charge Blocked`) whenever a battery at or above `10%` SoC draws uncommanded grid power while grid charging is disallowed (preserving `< 10%` SoC BMS low-voltage cell protection and releasing immediately on solar surplus or scheduled off-peak charging).

---

## [v9.49.1] - 2026-11-21

### Fixed
- **Automatic Local OpenSSH Service Activation for Reverse SSH Support Tunnels (`ssh.service` & OTA Package Provisioning):** Enabled the local OpenSSH daemon (`ssh.service`) by default across custom Raspberry Pi OS appliance images (with unique per-unit host key generation on first boot), automatic `.deb` OTA firmware upgrades, and on-demand support tunnel startup so Superadmin `OPEN_SSH_TUNNEL` requests connect reliably without manual service activation.

---

## [v9.49.0] - 2026-11-21

### Added
- **On-Demand Ephemeral Reverse SSH Support Tunnel (`OPEN_SSH_TUNNEL` / `CLOSE_SSH_TUNNEL` — `GRID-EMS-SERVER` Lockstep):**
  - **Outbound NAT-Friendly Support Access:** Added support for Superadmin-initiated, time-bounded (`5–120 min`) outbound reverse SSH support sessions to **GRID-EMS-SERVER** without opening inbound router ports on site, using single-use Ed25519 keys, pinned server host-key verification, automatic reconnect across brief ISP drops within the active window, immediate revocation on `CLOSE_SSH_TUNNEL` or service stop, and automatic redaction of ephemeral key material in local command logs.

---

## [v9.48.0] - 2026-11-21

### Added
- **Automatic LAN Hardware IP Self-Healing (`MAC` + `Hardware Serial`) & Live Cloud Local IP Recovery:**
  - **Automatic DHCP IP Relocation for Local LAN Hardware:** Learned and persisted the Layer-2 MAC address and hardware serial number of connected LAN devices (inverters, smart meters, smart relays, and **Raedian** EV wallboxes) during normal operation, and automatically relocated unreachable LAN devices onto their new DHCP IPv4 address after verifying device protocol telemetry and serial identity—while skipping active Modbus TCP dongles (**Solis** and **Huawei**) so ongoing polling is never disturbed.
  - **Live Controller `ip_local` Cloud Synchronization:** Detected local DHCP IP renewals on the **GEMS** controller itself and immediately refreshed the reported local LAN IP address in **GRID-EMS-SERVER** across both live telemetry and configuration snapshots while maintaining uninterrupted outbound cloud connectivity.

### Fixed
- **Active `0 W` Hybrid Battery Hold During Grid EV Charging, Dutch EPEX Day-Ahead `null`-Slot Backfill & Self-Healing, Offline Battery SoC Preservation, High-SoC Huawei Taper Handling & Cloud Log Deduplication:**
  - **Dutch (`NL`) Day-Ahead EPEX `null`-Slot Filtering, `EnergyZero` Gap Backfill & Startup Self-Healing:** Prevented upstream `null` price entries from Fraunhofer `Energy-Charts` (`bzn=NL`) from being decoded as `0.00 €/MWh` and overwriting valid intraday Day-Ahead curves with flat tax-only bars, automatically backfilled any missing Dutch clock hours from `EnergyZero` (expanding hourly fallback slots seamlessly across 15-minute intervals), added one-shot startup self-healing and bidding-zone-switch re-fetching (`BE` ↔ `NL` ↔ `DE-LU`), and immediately pushed refreshed 24-hour forecast curves to **GRID-EMS-SERVER**.
  - **Active `0 W` Battery Hold on Meter-Equipped Hybrid Inverters (`Solis` & `Huawei`):** Engaged an explicit `0 W` remote-control hold (`43135=1, 43136=0, 43129=0` on **Solis** Hybrid/Retrofit and `47247=0, 47100=1` on meter-equipped **Huawei** inverters) whenever **GEMS** holds a battery during managed grid EV charging (`Now` or cheapest-tariff `Eco` on **Raedian** wallboxes), solar-hold windows, or explicit `Hold` rules—preventing the inverter's internal meter loop from draining the home battery into the EV or triggering low-SoC BMS emergency grid recharges, while ensuring uncommanded BMS grid draw is never subtracted from main-breaker phase protection.
  - **Offline Battery SoC Telemetry Preservation & Quiet Disconnected State:** Preserved the last known valid Battery State of Charge (`SoC %`) across temporary LAN dropouts and poller reconnections so 24-hour charts and CSV exports never drop to `0%`, and skipped force-charge and main-breaker throttling dispatches for unreachable battery gateways until connectivity is restored.
  - **Fast Safety Export-Trim Recovery & High-SoC (`97–99%`) BMS Taper Tracking (`Huawei`):** Allowed urgent battery discharge step-down and `0 W` stop commands to retry after a brief 3-second bus settle following a transient `SDongleA-05` Wi-Fi timeout so household load drops never leave a battery exporting to the grid, and detected constant-voltage (CV) BMS charge saturation above `97%` SoC (with 15-second downward pacing during solar export) to eliminate rapid force-charge setpoint swings near full charge.
  - **Region-Aware Peak Logging, Duplicate-Free Cloud Log Streaming & Resilient `Raedian Gemini` Startup:** Scoped Flanders capacity-peak log labels strictly to Flemish (`BE`) installations, added a ring-buffer high-water timestamp and serialized batch flushing (synchronized with **GRID-EMS-SERVER**) so re-enabled `STREAM_LOGS` sessions never duplicate historical `INFO` lines, and absorbed 1–2 isolated Wi-Fi Modbus TCP startup timeouts on **RAEDIAN Gemini** wallboxes via HTTPS telemetry without locking out port `502` control or logging false WebConfig setup warnings.

---

## [v9.47.4] - 2026-11-20

### Fixed
- **P1-Driven Huawei Battery Discharge Stability, Flanders Quarter-End Grid-Charge Clamping, Single-Socket Raedian Gemini Control & Startup Warmup Telemetry:**
  - **Steady P1-Driven Battery Discharge on Slow Modbus Gateways:** Eliminated rapid 2–4 second battery discharge setpoint oscillation and Modbus timeout bursts on hybrid installations without an internal inverter power sensor (such as **Huawei** `SUN2000` + `LUNA2000` over `SDongleA-05` paired with a 1-second P1 smart meter), waiting for both the grid meter and battery gateway to refresh and decoupling inverter control writes from live telemetry polling while retaining instant step-down whenever grid export occurs.
  - **Flanders End-of-Quarter Grid-Charge Headroom Cap:** Capped instantaneous battery grid-charge power to the active 15-minute capacity threshold during the final minute of each clock quarter (`:14`, `:29`, `:44`, `:59`) so accumulated sub-threshold quarter headroom never triggers short high-current grid spikes on top of active household or EV loads.
  - **Single-Socket Raedian Gemini Current Control:** Avoided sending Connector 2 current-limit writes (`33056`) to single-socket **Raedian** Gemini wallboxes before or after connector discovery.
  - **Clean Post-Restart Cloud Telemetry Warmup:** Waited briefly on controller startup/OTA restart for configured meter, inverter, and battery pollers to complete their initial read before pushing the first cloud snapshot (synchronized with **GRID-EMS-SERVER**), preventing transient all-zero / `0%` Battery SoC dips in 24-hour telemetry charts and CSV exports.

---

## [v9.47.3] - 2026-11-20

### Fixed
- **Solis Hybrid Active Power Curtailment (`43052` / `43070`), Unsupported-Register Circuit Breaker & LAN Scan Dongle Protection:**
  - **Native Solis Hybrid Curtailment Registers:** Added automatic dual-map active power curtailment support across **Solis** S5/S6 Hybrid (`43052` `0.01%` power limit and `43070` limit switch) and Grid-Tied String (`3051` / `3052`) inverters so negative-price solar curtailment and automated commissioning tests succeed natively on Solis Hybrid installations without `illegal data address` rejections.
  - **Unsupported-Register Circuit Breaker & Non-Blocking Telemetry Polling:** Added a firmware register circuit breaker across the Solis driver and curtailment controller to prevent repeated 2-second Modbus retries and log flooding on read-only or unsupported inverter firmwares, and decoupled Solis control write locks from live grid-meter and battery polling so slow Wi-Fi responses cannot trigger false meter-offline failsafes.
  - **Zero-Probe LAN Scanner Protection for Active Modbus Dongles:** Updated the local network hardware scanner to skip all TCP port, HTTP/TLS, and unicast discovery probes against IP addresses already managed via Modbus TCP, preventing single-chip Wi-Fi sticks (**Solis** and **Huawei**) from exhausting socket memory during manual device scans.

---

## [v9.47.2] - 2026-11-19

### Fixed
- **Version-Scoped Firmware Release Notes & Per-Version Changelog History:** Scoped official firmware release notes strictly to the changes introduced in each individual release rather than repeating cumulative entries from earlier versions, removed duplicate auto-generated commit summaries from release pages, and preserved dedicated per-version sections across `CHANGELOG.md`.

---

## [v9.47.1] - 2026-11-19

### Fixed
- **SolisCloud Commissioning Battery Model (`Lithium Battery LV`) in the Solis & Easyway `UNIV5200` Manual (`EN` / `NL` / `FR` PDF, Web & Markdown):** Corrected the **Solis Retrofit / Hybrid Inverters & Easyway 5200 (`UNIV5200`) Battery Guide** across English, Dutch, and French (`manuals/gems-solis-easyway-manual*.pdf`, `manuals/gems-solis-easyway-manual*.html`, `manuals/solis.html`, `manuals/{nl,fr}/solis.html`, and `docs/{,nl/,fr/}solis_easyway_manual.md`) to specify **Model `Lithium Battery LV`** under `Storage Energy Set -> Battery Select` in the **SolisCloud** commissioning tool and explicitly warn against selecting `PYLON LV`, which does not establish CAN BMS communication with the Easyway `UNIV5200` battery.

---

## [v9.47.0] - 2026-11-19

### Added
- **External Aggregator / VPP Flexibility Dispatch Envelope (`Settings -> Strategy`, Local REST & `GRID-EMS-SERVER` Cloud Relay Lockstep):** Added an opt-in **External Aggregator / VPP Flexibility Envelope (BRP/BSP)** across English, Dutch, and French enabling licensed external BRP/BSP flexibility aggregators to dispatch time-bounded charge, discharge, and standby hold setpoints (`±kW` / `±W` with mandatory `15s–900s` deadman lease auto-expiration) over stateless constant-time Bearer token authentication while keeping **GRID-EMS** as the authoritative local safety arbiter:
  - **7-Layer Local Hardware & Tariff Safety Clamping:** Automatically clamps every external flexibility request inside configured **Max Envelope Power (`kW`)**, **Protected Reserve SoC (`%`)** floor and **Max VPP Charge SoC (`%`)** ceiling, live **Solis** / hybrid BMS `CCL`/`DCL` and C-rate envelopes, per-phase main-breaker current protection (`3×25A` / `1×25A`), DSO `IEC 60870-5-104` emergency trip/curtailment and German `§14a EnWG` dimming precedence, **Raedian** charger-side EV departure catch-up priority, grid-meter-offline `0 W` failsafe, and—strictly on Flemish (`BE` + `flanders`) sites—automatic **15-Minute Capacity Peak (`Capaciteitstarief`) Shielding** with an optional peak-override toggle.
  - **Live Safety Clamp Telemetry & One-Click Compliance Testing:** Added a CSPRNG Bearer token generator, real-time envelope telemetry (`Requested Setpoint`, `Clamped Setpoint`, `Active Safety Rail`, and `Available Charge / Discharge Headroom`), and one-click `5m` compliance test controls in **Settings -> Strategy**, synchronized 1:1 with **GRID-EMS-SERVER** without transmitting raw tokens in settings snapshots; also hardened emergency battery discharge stop latency so DSO `IEC 60870-5-104` trips and meter-offline failsafes halt battery discharge immediately without hold-window delay.
- **Belgian DSO Telecontrol (`IEC 60870-5-104`) Reactive Power (`Q`) Dispatch, Multi-Inverter C&I Curtailment & Time-Tagged RTU Interoperability (`Settings -> Strategy` & `GRID-EMS-SERVER` Lockstep):** Upgraded embedded Belgian DSO telecontrol (`Fluvius`, `ORES`, and `RESA`) across English, Dutch, and French:
  - **Closed-Loop Reactive Power (`Q` / `kVAr` / `%`) Dispatch (`IOA 5003`):** Added end-to-end reactive power setpoint reception (`ASDU 48/49/50` and `CP56Time2a` time-tagged `ASDU 61/62/63`, with hardware-truthful capability gating and Select-Before-Execute) and proportional multi-inverter `VAr` dispatch across **Solis**, **Huawei**, **Sungrow**, **SMA**, **Fronius**, **SolarEdge**, **KOSTAL**, **ABB / FIMER**, **Delta**, **KACO**, and **Custom Modbus** (`reactive_power_setpoint_var` / `reactive_power_setpoint_pct`) inverters.
  - **Proportional Multi-Inverter Plant Curtailment & `> 100 kW` C&I Scaling:** Distributed DSO active power ceilings proportionally by rated kW across multi-inverter commercial plants (supporting `> 100 kW` / multi-hundred-kVA installations without clipping unconstrained release at `100 kW`), clamped forced battery grid-export discharge within active DSO injection limits, and halted both battery charging and discharging during emergency trips (`ASDU 45` / `58`).
  - **Live `P / Q / U` Cyclic Telemetry, Deactivation (`COT 8`), Custom IOA Mapping & Zero-Drop Reloads:** Wired live smart-meter/inverter reactive power (`kVAr`) and grid voltage (`V`) with `QDS` validity flags into cyclic (`COT 1`) and spontaneous (`COT 3`) RTU telemetry, added command deactivation (`COT 8` -> `COT 9`), exposed collapsible 24-bit **Custom DSO IOA Signal Mapping** (`5001–5003` & `1001–1003`) and `+2.0 kVAr` simulation controls in **Settings -> Strategy**, and preserved active RTU TCP sessions and latched setpoints across local and cloud configuration updates.

---

## [v9.46.0] - 2026-11-19

### Added
- **P1 M-Bus Gas (`m³`) & Water (`m³` / `L`) Utility Sub-Metering (`Dashboard`, `Grid Modal`, `PDF Reports`, `Local MQTT/Modbus` & `GRID-EMS-SERVER` Lockstep):** Added automatic end-to-end Gas and Water utility consumption tracking across English, Dutch, and French:
  - **DSMR / Belgian e-MUCS P1 & Smart Meter Decoding:** Automatically extracts M-Bus natural gas (`0-n:24.1.0(003)` with DSMR `24.2.1`, Belgian temperature-compensated `24.2.3`, and legacy DSMR 2.2 `24.3.0`) and drinking water (`0-n:24.1.0(007)` / `006` / `022`) channels across serial and network P1 meters (`p1_serial`, `p1_network`), alongside HomeWizard P1/Watermeter (`external[]` & `total_liter_m3`), YouLess `LS120`, ESPHome smart meters, and Custom Modbus Smart Meter registers (`gas_m3`, `water_m3`).
  - **Dashboard, PowerFlow & Grid Modal Analytics:** Automatically displays **Utility Sub-Meters (P1 M-Bus)** cards on the Dashboard (desktop & mobile), quick-launch badges under the Grid node in PowerFlow, and interactive `1h` / `24h` / `7d` / `30d` Gas (`m³`) and Water (`m³` & `L`) consumption charts inside the **Grid History** modal whenever a gas or water meter reports—remaining hidden on electricity-only sites.
  - **Historical Rollups, PDF Reports, Local Bus & Cloud Sync:** Persists zero-spike hourly utility consumption rollups in SQLite WAL, includes Gas and Water consumption and meter indices in printable PDF performance reports, publishes `gas_meter_m3` and `water_meter_m3` over outbound MQTT (with Home Assistant Auto-Discovery) and Read-Only Modbus TCP (`44`–`47`), and synchronizes live/daily Gas and Water telemetry 1:1 with **GRID-EMS-SERVER**.

---

## [v9.45.1] - 2026-11-19

### Fixed
- **Battery Self-Consumption Export Prevention & Read-Only EV Wallbox Isolation (`BESS`, `EV Chargers` & `raedian_gemini`):** Resolved an issue where sudden drops in household demand during active **Huawei** or **Solis** battery discharging could temporarily export power to the grid and sustain battery discharge when paired with an idle or read-only **Raedian** wallbox. Battery-sourced grid export is no longer treated as solar surplus for EV charging or smart-relay triggers, unenergized or unplugged EV wallboxes no longer reserve solar surplus away from home battery charging or block battery self-consumption, and **RAEDIAN Gemini** stations operating in read-only HTTPS telemetry mode (*Load management with EMS* disabled in WebConfig) pause current-modulation keepalives cleanly without repetitive idle log warnings until Modbus TCP control is enabled.

---

## [v9.45.0] - 2026-11-19

### Added
- **Direct & Scheduled `23:59` Cloud OTA Firmware Update Synchronization (`OTA_UPDATE` & `GRID-EMS-SERVER` Lockstep):** Synchronized the local Cloud Manager with **GRID-EMS-SERVER**'s direct and `23:59` night-window `OTA_UPDATE` scheduling (`execution_mode: direct | scheduled`), streaming verbose 15-minute installation diagnostics and recording explicit direct vs. scheduled `23:59` execution acknowledgments in Cloud Command Audit Logs.

---

## [v9.44.1] - 2026-11-19

### Fixed
- **P1 Smart Meter 1 Hz Stream Resilience, Discharge Anti-Chatter & Single-Phase Storage Fuse Protection (`p1_serial`, `p1_network`, `solis_retrofit` & `DLB`):** Ensured USB/serial DSMR P1 smart meters drain incoming 1 Hz telegram streams continuously without serial buffer buildup, stripped idle-gap UART framing noise ahead of telegram headers, and added immediate next-frame retry recovery on transient CRC glitches so isolated line noise does not trigger grid-meter failsafe pauses. Added discharge deadband and mode-transition dwell guards while accounting for uncommanded inverter discharge reductions across meter-settling windows to eliminate rapid start/stop battery oscillation during low-load solar export, and enabled automatic single-phase (`230 V`) main-breaker current scaling with deduplicated overload logging for single-phase **Solis** Retrofit storage units configured with `Auto / Default` phase wiring on 3-phase grids.

---

## [v9.44.0] - 2026-11-18

### Added
- **Huawei Dongle, Inverter & Battery Firmware Version Telemetry & Cloud Synchronization (`huawei_inverter`, `huawei_emma` & `GRID-EMS-SERVER` Lockstep):** Added automatic low-frequency Modbus firmware and model version detection across **Huawei** `SUN2000` inverters, `LUNA2000` battery storage units (including dual-tower installations), `SDongleA-05` gateways, and `EMMA-A02` energy assistants—exposed in local **Debug** diagnostics and synchronized automatically to **Connected Modbus & Network Hardware** in **GRID-EMS-SERVER** across English, Dutch, and French.

---

## [v9.43.2] - 2026-11-18

### Fixed
- **Huawei SUN2000 & LUNA2000 `SDongleA-05` Communication Stability & P1-Driven Solar Surplus Charging (`huawei_inverter`):** Improved Modbus TCP reliability and solar surplus battery charging responsiveness on **Huawei** `SUN2000` hybrid inverters paired with `LUNA2000` storage over `SDongleA-05` gateways—especially on installations driven by a utility P1 smart meter without an internal Huawei power sensor. Consolidated inverter, battery, and power-meter telemetry into contiguous register block reads, extended `SDongleA-05` BMS transaction timeouts with automatic busy-gateway retry handling, preserved learned inverter capability profiles across temporary Wi-Fi/LAN reconnects, streamlined steady-state charge/discharge setpoint updates, and aligned default `10s` polling intervals across onboarding and device editing.

---

## [v9.43.1] - 2026-11-18

### Added
- **Configurable Battery SoC Boundaries, Solar Forecast Control & Low Fleet Priority (`Settings -> Strategy` & Cloud Sync):** Added configurable **Minimum Battery SoC (%)** and **Maximum Battery SoC (%)** operating guardrails (`0%–80%` reserve floor and `50%–100%` ceiling), a toggleable **Solar Forecast (`solar_forecast_enabled`)** setting, and support for the **`Low` (`low`)** EV Fleet charging priority tier—synchronized 1:1 with **GRID-EMS-SERVER**.

### Fixed
- **Hybrid Inverter Load Accuracy, Unified Solar-to-Battery Attribution, Symmetric Cycle Wear & Per-Phase Fleet DLB (`Dashboard`, `Energy`, `Forecasting` & `EV Fleet`):** Accounted for AC terminal output and DC-coupled conversion efficiency on hybrid inverters so inverter conversion losses are not attributed to household consumption; unified solar-to-battery energy attribution across daily/historical energy views and savings calculations; evaluated battery cycle degradation consistently across both solar-charged and grid-charged energy in 24-hour optimization; and allocated solar surplus headroom per individual electrical phase (`L1`/`L2`/`L3`) in `equal_share` EV Fleet load balancing.
- **Electrical Safety, Phase-Topology Headroom & Remote Dispatch Hardening (`DLB`, `EV Chargers`, `BESS` & `Relays`):** Hardened live main-breaker overload protection, conservative per-phase current resolution, frozen meter failsafe detection, and `1×230V` / `3×230V` Delta / `3×400V+N` headroom calculations; enforced meter-offline, main-fuse, and phase-switching safety gates on cloud-triggered EV charger commands; ensured relay commands resolve to an explicit target without affecting SG-Ready heat pump compressor guardrails; and distributed multi-battery cloud charge/discharge commands safely across online storage units within configured SoC limits.
- **Flemish Capacity Peak Accuracy, Dynamic Battery Scheduling & Timezone Energy Rollups (`Dashboard`, `Forecasting` & `Tariffs`):** Improved 15-minute Flemish capacity peak averaging and zero-suppressed minute accounting, ensured completed EV session targets pause cleanly without extending solar trickle holds, aligned 24-hour dynamic battery optimization with configured SoC bounds and shared hybrid inverter solar headroom, unified tariff component breakdowns and time-rule evaluation, and kept yearly/monthly energy history aligned with the configured installation timezone and hourly rollups.
- **Dashboard Stale Telemetry Alerting, DST Tariff Clarity & Web UI Resilience (`Dashboard`, `Mobile Dashboard` & `Settings`):** Added a live telemetry staleness warning banner across desktop and mobile dashboards (`EN`/`NL`/`FR`), eliminated Daylight Saving Time (`DST`) clock-change slot collisions and VAT unit mismatches in the **24-Hour Effective Tariff Visualizer**, suppressed nighttime solar standby phantom readings and noise deadbands on the Power Flow view, excluded offline devices from aggregate power displays with submeter skew alerts and chart gap breaks, and added confirmation dialogs, `Escape`-key modal dismissal, request cancellation, and live override error rollback across the UI.

---

## [v9.43.0] - 2026-11-17

### Added
- **24-Hour Peak-Aware Battery Forecast Modal & Morning Negative-Price Solar Headroom Reservation (`Dashboard` & `Settings -> Strategy`):** Upgraded 24-hour dynamic battery optimization across both 15-minute (`15m`) and hourly (`60m`) tariff schedules so multi-hour charging automatically spreads across low-price windows while respecting live BMS charge/discharge envelopes and Flemish 15-minute capacity peak ceilings, added **Morning Solar Headroom Hold (`solar_hold`)** to export profitable morning solar while preserving empty **Solis** battery capacity to absorb negative-price midday solar before inverter curtailment is needed, and introduced a click-to-open **24-Hour Battery Forecast** modal on the Power Flow dashboard across English, Dutch, and French.
- **Dual-Orientation Roof PV Geometry, Self-Calibrating Shading Forecast & Clean Base-Load Learning (`Settings -> Devices` & Solar Forecast):** Added optional primary and secondary MPPT roof **Tilt (`°`)** and **Azimuth (`°`)** configuration on solar and hybrid inverters (such as **Solis**) for plane-of-array solar forecasting with automatic roof-shading and AC-clipping calibration, alongside clean Weekday/Weekend household load profiling that excludes historical EV charging, forced battery grid-charging, and smart-relay thermal boosts.
- **Charger-Side EV Departure Deadline & Session Energy Target (`+kWh by HH:MM`, Zero Vehicle APIs) (`Dashboard` & `Settings -> Devices`):** Added optional per-charger **Target Session Energy (`+kWh`)** and **Departure Time (`HH:MM`)** controls on EV wallboxes (such as **Raedian**) tracked strictly from the charger's own energy meter without any vehicle APIs—preferring solar surplus first, selecting the lowest-cost peak-safe 15-minute slots ahead of departure, and automatically engaging continuous breaker-safe catch-up charging when remaining time requires it.
- **4-State Dual-Relay SG-Ready Heat Pump Binding, Thermostat Comfort Pre-Heating & Last-Resort Peak Shedding (`Settings -> Relays` & `Settings -> Strategy`):** Extended `SG-Ready Heat Pump` configuration so installers can bind two smart relay channels into a unified 4-state SG-Ready controller (`State 1` bounded Grid Lockout, `State 2` Normal, `State 3` Solar / Cheap Tariff Recommended, `State 4` Negative-Price Thermal Boost with 10-minute compressor anti-short-cycling protection), integrated thermal comfort pre-heating across Modbus thermostat-capable heat pumps and diverters, and added last-resort peak shedding when EV charging is already paused and battery support is exhausted.
- **Certified Installer UI Custom Modbus Profile Builder (`Settings -> Devices` — 184 Registered Templates):** Added 4 UI-driven Custom Modbus hardware templates (`custom_modbus_meter`, `custom_modbus_inverter`, `custom_modbus_battery`, and `custom_modbus_charger`) over Modbus TCP and RS-485 RTU supporting configurable `FC03`/`FC04` telemetry registers (`16/32-bit` integer, IEEE-754 `float32`, SunSpec scale factors, and byte ordering), optional clamped `FC06`/`FC16` setpoints with periodic watchdog heartbeats and safe shutdown fallbacks, live one-click **Read / Test Register** verification, and JSON profile import/export.
- **Read-Only Local Integration Surface — Outbound MQTT Auto-Discovery & Read-Only LAN Modbus TCP Server (`Settings -> Network`):** Added an optional zero-dependency outbound **MQTT v3.1.1** telemetry publisher (TCP/TLS, optional credentials, configurable `2s–60s` interval, `online`/`offline` availability, and one-click **Home Assistant MQTT Auto-Discovery**) alongside an opt-in LAN-only **Read-Only Modbus TCP Server** (configurable port such as `1502`, `FC03`/`FC04` read-only with live register table, strictly rejecting external write commands and non-local connections).

---

## [v9.42.1] - 2026-11-17

### Fixed
- **Real-Time Cloud Diagnostic Logger Ring-Buffer Backfill & Source Attribution (`Cloud Sync` & `GRID-EMS-SERVER` Lockstep):** Fixed an ordering condition during cloud telemetry synchronization where simultaneous verbose stream flags and `STREAM_LOGS` commands could skip initial stdout ring-buffer backfilling when opening the cloud **Logger**, increased cloud log flush batch capacity for instantaneous catch-up, and improved component source parsing for hardware pollers with bracketed device labels (e.g., `RaedianGeminiPoller [EV Charger]`).

---

## [v9.42.0] - 2026-11-17

### Added
- **Remote Cloud Hardware Device Onboarding, Editing & Removal (`GRID-EMS-SERVER` Lockstep):** Added bidirectional cloud hardware device management (`ADD_HARDWARE_DEVICE`, `UPDATE_HARDWARE_DEVICE`, and `DELETE_HARDWARE_DEVICE`) so homeowners, administrators, and authorized installers can remotely add, edit, and remove connected hardware devices—including **Solis** hybrid and retrofit storage inverters, **Raedian** EV wallboxes, DSMR P1 / Modbus smart meters, standalone **PV Production Meters**, and smart relays—from **GRID-EMS-SERVER** with immediate local poller hot-reloading, full electrical safety validation, and masked local credential preservation.

### Fixed
- **AC-Retrofit Battery Closed-Loop Meter Settling, Zero-Export Anti-Oscillation & Steady Live Home Load (`solis_retrofit`, `solis_retrofit_battery` & `Dashboard`):** Eliminated nighttime grid export and charge/discharge oscillation on AC-coupled battery inverters (such as **Solis** Retrofit Storage) paired with slower-polling external grid meters under **Netherlands Zero Net Export (`0-Export Shield`)** and self-consumption modes. Battery discharge regulation now waits for fresh post-command grid meter feedback before stepping power up, immediately steps down or releases discharge whenever net grid export appears without flipping into forced grid charging on battery ramp-down tails, and preserves settled household consumption (`Home` node in Power Flow) across asynchronous inverter and smart meter polling intervals so live Home wattage never drops to `0 W` during battery power ramps.

---

## [v9.41.1] - 2026-11-16

### Fixed
- **Solis Retrofit & Hybrid Active Battery Discharging, Datalogger Framing Resilience, Zero-Export Stability & Commissioning Readback Verification (`solis_retrofit`, `solis_retrofit_battery`, `solis_hybrid` & `Settings -> Commissioning Test`):** Resolved an issue where **Solis** Retrofit (`RAI` / `S6-EA`) and Hybrid (`S5` / `S6`) inverters charged from AC instead of discharging when commanded to discharge—caused by writing Force Discharge power to the Force Charge holding register (`43136`) instead of the dedicated Force Discharge Power register (`43129`) while leaving `43136` non-zero. Active discharge now clears `43136 = 0`, writes `43129` (`10 W` units) with `43135 = 2`, and refreshes the volatile Remote Control watchdog every `25s` so protocol-2030 firmwares never decay setpoints mid-window. Consolidated **Solis** storage, grid meter, voltage/current, and BMS limit telemetry (`33130–33150` & `33073–33078`) into atomic, half-duplex-paced Modbus transactions with DC `V × I` battery power fallback and automatic TCP socket buffer recovery on framing desynchronization; prevented **Netherlands Zero Net Export** mode from flipping an actively discharging battery into Force Charge on minor household load dips; made grid meter failsafe tolerant of isolated single-frame P1 DSMR CRC glitches while telemetry remains fresh (`<= 15s`); and added live directional BMS power verification during sustained 2-minute commissioning tests so reversed or zero-watt battery responses are immediately flagged.

---

## [v9.41.0] - 2026-11-16

### Added
- **1-Click Optimal Strategy Profiles & Netherlands Zero Net Export Preset (`Settings -> Strategy` & Cloud Sync):** Added 6 pre-tuned, region-aware **Optimal Strategy Profiles** at the top of **Settings -> Strategy**—**Pure Solar Self-Consumption (`ECO`)**, **Netherlands Zero Net Export (`0-Export & Terugleverkosten Shield`, strictly isolated to `NL`)**, **Flanders Capacity Peak Shield (`Fluvius`, strictly isolated to `BE` + `flanders`)**, **Wallonia `Tarif Impact` Shifter (`ORES / RESA`, strictly isolated to `BE` + `wallonia`)**, **Dynamic Tariff — Smart 24h Forecast**, and **Dynamic Tariff — Active Spread Arbitrage**—each presenting clear in-app **How it works** and **When to use it** guidance, live `Active` badge detection, strict `0 W` export curtailment (`min_profitable_export_price >= 99 €/kWh` with `active_inverter_curtailment` so surplus solar charges **Raedian** EV wallboxes and **Solis** storage first before modulating inverter output to local house load on both fixed/variable and dynamic Dutch contracts), and 1:1 synchronization with **GRID-EMS-SERVER** across English, Dutch, and French.
- **Live Battery State of Charge (`%`) on Hero Energy Flow, Battery Modal & Desktop KPI Card (`Dashboard`):** Added live numeric **State of Charge (`XX%`)** directly inside the circular **Battery** node on the Hero Energy Flow diagram, in the **Battery History & Control** modal header, and on the desktop **Battery Power** KPI card alongside a live SoC progress bar for 1:1 visual parity with **GRID-EMS-SERVER**.

### Changed
- **Sustained 2-Minute Charge & 2-Minute Discharge Battery Commissioning Verification (`Settings -> Commissioning Test` & Cloud Diagnostics):** Upgraded Step 4 (**4. Active Charge / Discharge Dispatch & Readback**) of the **Commissioning & Hardware Control Test Suite** from a brief setpoint pulse to a sustained **2-minute active charge** followed by a **2-minute active discharge** (`1000 W` on `>= 5 kWh` storage packs, dynamically clamped to BMS charge/discharge limits and `10%–98%` SoC safety bounds) with automatic hardware watchdog keepalives, live countdown and BMS power/SoC readback on the Power Flow diagram and test timeline, live cloud progress streaming to **GRID-EMS-SERVER**, and automatic `0 W` self-consumption restoration in Step 5.

### Fixed
- **Accurate Self-Consumption & Autarky (`%` / `kWh`) Across Hybrid Inverters, P1 Meters & Battery Grid Arbitrage (`Dashboard` & Cloud Telemetry):** Resolved an issue where **Self-Consumption (`%`)** and **Autarky (`%`)** could display `0%`—or show exported/imported kWh slices exceeding total daily solar production or household demand—when an installation combined a hybrid inverter's internal grid meter (`has_grid_meter`) with a standalone P1/Modbus grid meter, paired a dedicated battery alongside a hybrid inverter, or performed dynamic grid-to-grid battery arbitrage. Daily energy counters and cloud telemetry now deduplicate primary grid metering, exclude battery charge/discharge power from solar yield, and compute minute-resolved **Solar Exported to Grid** (`solar_export_today_kwh`) and **Grid-Supplied Household Load** (`grid_to_load_today_kwh`) alongside daily battery charge/discharge totals so production and consumption breakdown rings always remain accurate and sum to `100%`.
- **Load-Following Dynamic Battery Forecast, Peak Tariff Reservation & Hybrid Inverter Solar Protection (`Settings -> Strategy` & Live Optimization):** Improved `dynamic_forecast` battery optimization so scheduled peak windows supply local site consumption without forcing grid export when **Force Battery Discharge Above** is disabled (`999 €/kWh`), preserved stored battery energy ahead of higher-priced evening peak windows while continuing to charge from free solar PV surplus, prevented paid grid charging during daytime windows when live solar surplus already covers battery charging, and protected shared hybrid inverter AC output capacity (including **Solis** hybrid storage inverters) so battery discharge never clips active rooftop solar production.
- **Accurate Pre-Dawn Solar PV Telemetry on Huawei Hybrid Inverters (`huawei_inverter`):** Eliminated brief nighttime solar PV power spikes during **Huawei** `LUNA2000` battery discharge power transitions when direct DC input telemetry reports `0 W`.

---

## [v9.40.0] - 2026-11-16

### Added
- **Standalone PV Production Meter Support for Non-Communicating Solar Inverters (`Settings -> Devices`, e.g. Eastron `SDM72D-M`):** Added a configurable **Meter Measurement Role** (`Main Grid Meter` vs. `Solar / PV Production Meter`, with automatic or explicit register polarity modes) across all supported Modbus RTU/TCP and smart DIN-rail energy meters—including **Eastron `SDM72D-M` (`eastron_sdm72_x96`)**, **Eastron `SDM630` / `SDM120` / `SDM230`**, **Carlo Gavazzi `EM24`**, **Schneider `iEM3000`**, and **Shelly `3EM` / `Pro 3EM`**—accessible both directly under **Inverter / Solar -> PV Production Meters** and in **Smart Meter** onboarding/edit dialogs. Placing a submeter on the AC output feeder of a legacy solar PV inverter that lacks Modbus or network communication now seamlessly feeds live solar production (W), per-phase currents/voltages, and cumulative daily/historical solar yield (kWh) into the Hero Energy Flow diagram, true household consumption calculations, **Solis** retrofit battery self-consumption, **Raedian** solar EV charging, and **GRID-EMS-SERVER** cloud telemetry while automatically suppressing night-time inverter standby draw and keeping main P1/Grid metering isolated.

---

## [v9.39.0] - 2026-11-15

### Security
- **EU Cyber Resilience Act (CRA) Vulnerability Disclosure, CycloneDX 1.5 SBOMs & Wireless Radio Hardening (`Settings -> System Info`):** Added a standards-compliant RFC 9116 coordinated vulnerability disclosure endpoint (`/.well-known/security.txt`) and a localized **Security & Firmware Support Policy** card under **Settings -> System Info** summarizing New Energy Grid's Ed25519-signed firmware verification, CycloneDX 1.5 Software Bill of Materials (`sbom-backend.cdx.json` & `sbom-frontend.cdx.json`) release provenance, and coordinated security contact (`security@newenergygrid.com`), while hardening Raspberry Pi OS image provisioning to disable unused onboard Wi-Fi and Bluetooth radios on wired Ethernet appliances.

### Added
- **Wallonia CWaPE `Tarif Impact` (`ECO` / `MEDIUM` / `PIC`) Distribution Tariff & 2027 Belgian Excise Presets (`Settings -> Energy Contract`):** Added native support—strictly isolated to Belgian installations in Wallonia (`BE` + `wallonia`)—for the official CWaPE 7-days/week **`Tarif Impact`** distribution grid schedule (`ECO`: `01:00–07:00` & `11:00–17:00`; `MEDIUM`: `07:00–11:00` & `22:00–01:00`; `PIC`: `17:00–22:00`) with 1-click 2027 **RESA** (`€0.0252` / `€0.0755` / `€0.1258/kWh`) and **ORES** (`€0.0284` / `€0.0812` / `€0.1345/kWh`) presets as well as 2027 Belgian federal special excise (`€0.0392/kWh` = `€39.20/MWh` excl. `6%` BTW) helpers across Belgian contract wizards. Dynamic battery forecasting (`dynamic_forecast`), Smart EV cheapest-hours selection, real-time financial savings attribution, and color-coded stacked DNO bars in the **24-Hour Effective Tariff Visualizer** automatically shift battery and **Raedian** EV charging into `ECO` slots while discharging **Solis** storage during `17:00–22:00` `PIC` peaks.
- **Dutch Post-Saldering (1 January 2027) Feed-In Cost & Statutory Export Floor Advisory (`Settings -> Energy Contract`):** Added an optional per-kWh solar feed-in surcharge parameter (`fixed_feed_in_cost_kwh`, *terugleverkosten*) strictly on Dutch (`NL`) Fixed/Variable contracts—subtracted from gross feed-in compensation when evaluating net solar export return and `min_profitable_export_price` curtailment—paired with a live validation advisory and 1-click helper for the statutory 2027–2029 minimum export floor (`>= 50%` of bare supply tariff excl. taxes and `21%` BTW).
- **Selectable Dynamic Spot Settlement Granularity (`15m` Quarter-Hour vs `60m` Hourly Average) & Native Dutch Quarter-Hour Curves:** Added a **Spot Settlement Granularity** selector (`15m` default vs `60m`) across dynamic energy contracts so installations billed on native 15-minute EPEX SDAC quarter-hour slots optimize every quarter-hour, while contracts whose supplier averages the four 15-minute slots per clock hour (`60m`) automatically evaluate clock-hour arithmetic means across real-time tariffs, the 24-Hour Tariff Visualizer, Smart EV scheduling, and battery arbitrage—alongside native 15-minute curve ingestion with seamless hourly fallback for Dutch spot feeds.

### Fixed
- **Excl.-VAT Dutch `Energiebelasting` Calculation & Custom Tax Preservation (`Settings -> Energy Contract`):** Updated Dutch energy tax presets across **Dynamic-NL**, **Vattenfall FlexPrijs**, regional DSO presets, and the **24-Hour Effective Tariff Visualizer** to accurate excl.-VAT statutory *Energiebelasting* rates (**2026: `€0.09161/kWh`** and **2027: `€0.08802/kWh`** excl. `21%` BTW) so `21%` VAT is never compounded twice, while preserving any custom user-saved `tax_kwh` rate on upgrade.

---

## [v9.38.1] - 2026-11-15

### Added
- **Complete Trilingual Documentation Suite, Interactive Hub & PDF Release Manuals (`EN` / `NL` / `FR`):** Published the entire **GRID-EMS (GEMS)** homeowner, electrician, and system integrator documentation library simultaneously in **English (`EN`)**, **Dutch (`NL`)**, and **French (`FR`)**—including all 9 printable A4 PDF field manuals (*Certified Installer & Commissioning Manual*, *Homeowner & 8-Tab Configuration Manual*, *Cloud Server & Fleet Pairing Manual*, *P1 Port & DIY Cable Manual*, *Multi-Charger Fleet Dynamic Load Balancing Manual*, ***Huawei** SUN2000 & LUNA2000 Commissioning Manual*, ***Solis** & Easyway `UNIV5200` Battery Manual*, ***Enerlution** Hybrid & LiFePO4 Storage Manual*, and the *180-Profile Supported Hardware Reference* featuring **Raedian** and **Solis**), the interactive web Documentation Hub with one-click `EN | NL | FR` language switching and localized instant search, the 3-page *Executive Return-on-Investment (ROI) Brochure*, and all setup, strategy, hardware compatibility, and troubleshooting guides, with all 30 localized PDF documents (`-en.pdf`, `-nl.pdf`, `-fr.pdf`) included in every official release.

---

## [v9.38.0] - 2026-11-15

### Added
- **Vattenfall Nederland (`FlexPrijs`) Dynamic Energy Contract Preset & Cloud Sync (`Settings -> Energy Contract`):** Added native support for **Vattenfall Nederland — FlexPrijs** (`vattenfall_dynamic`) across the First-Boot Commissioning Wizard, Energy Contract Wizards, 24-Hour Effective Tariff Visualizer, and bidirectional **GRID-EMS-SERVER** configuration synchronization—pre-configured with `1.00×` EPEX Spot NL pass-through, `€0.0211/kWh` procurement markup (*Inkoopvergoeding*), `€95.40/yr` fixed subscription (*Vastrecht*), statutory excl.-VAT Dutch *Energiebelasting* presets (**2026: `€0.09161/kWh`** / **2027: `€0.08802/kWh`** excl. `21%` BTW), `21%` BTW, and `1.00×` EPEX Spot NL solar feed-in compensation.
- **Dashboard & PDF Estimated Financial Savings Indicator (`Dashboard`, `Mobile Dashboard` & Cloud Telemetry):** Added a telemetry-backed **Estimated GRID-EMS Savings** card on both desktop and mobile dashboards, inside printable Daily/Weekly/Monthly/Yearly PDF energy reports, and in live **GRID-EMS-SERVER** telemetry (`estimated_savings_today_eur` / `estimated_savings_month_eur`), attributing verified euro savings across **Solar Self-Consumption**, **Battery Discharge & Arbitrage**, **Smart Off-Peak Dispatch & Negative-Export Curtailment**, and (strictly on Flemish installations) **Capacity Peak Shaving**—fully localized in English, Dutch, and French.

### Fixed
- **Strict Country & Regional Strategy Isolation Across Engine, UI, Alerts & Cloud Sync (`NL` / `BE` / `DE` / `LU`):** Eliminated all cross-country leakage of country-specific tariff and grid mechanisms across the optimization engine, First-Boot Commissioning Wizard, Strategy & Energy Contract tabs, desktop/mobile dashboards, webhook notifications, and **GRID-EMS-SERVER** synchronization. Configuring an installation in the **Netherlands (`NL`)** (or selecting a Dutch contract preset such as **Vattenfall**, **Eneco**, or **Frank Energie**) now strictly disables and hides Flemish 15-minute *Capaciteitstarief* peak shaving (`capacity_peak_limit_kw`), Flemish Green Power Certificates (*Groenestroomcertificaten* / GSC), Belgian Elia renewable grid-mix widgets, Belgian Super-Dal (`01:00–07:00`) windows, Belgian DSO IEC 60870-5-104 telecontrol, and German `§14a EnWG` dimming—optimizing Dutch installations cleanly around `3×25A` per-phase main-fuse protection, *terugleverkosten* avoidance, negative EPEX NL curtailment, and day-ahead battery/EV arbitrage.

---

## [v9.37.2] - 2026-11-14

### Added
- **Sanitized Edge-to-Cloud Site & Hardware Configuration Synchronization:** Added automatic and on-demand (`SYNC_SETTINGS`) edge-to-cloud configuration snapshot synchronization (`POST /api/v1/device/settings`) so **GRID-EMS-SERVER** stays aligned with local site settings, configured hardware devices, live connection statuses, relay automation rules, and battery cost rules whenever local parameters or device modes change—while strictly stripping all cloud pairing credentials, SMTP/OCPP secrets, and local device passwords/tokens.

---

## [v9.37.0] - 2026-11-14

### Added
- **Automatic Enphase IQ Gateway / Envoy Local Token Retrieval & Background Renewal (`enphase_envoy`):** Added zero-touch local authentication and automatic JWT lifecycle management for **Enphase IQ Gateway / Envoy-S** systems running Firmware D7 and D8 (`Settings -> Devices`). Installers and homeowners can now enter the site owner's **Enphase App (Enlighten)** email and password directly in the device configuration form—**GEMS** automatically discovers the local IQ Gateway serial number over the LAN, retrieves and persists a 1-year local Bearer JWT token across appliance reboots, establishes and self-heals local Gateway `sessionId` cookies offline after Gateway power cycles without internet access, and proactively renews tokens before expiry while keeping all solar PV, net grid CT, 3-phase voltage/current, and **IQ Battery 3T/10T/5P** telemetry polling 100% local (manual JWT paste and legacy unauthenticated Envoy-S D5 HTTP polling remain supported).

---

## [v9.36.7] - 2026-11-14

### Fixed
- **Solis Retrofit Storage Onboarding, External Grid Meter Phase Telemetry & Offline Curtailment Guard:** Added the **Grid Meter Connected?** option directly to dedicated **Battery Storage** device onboarding and editing forms (`Settings -> Devices`) so AC-coupled storage systems such as **Solis Retrofit Storage System** can expose an attached 3-phase smart meter or CT without switching categories; enabled live 3-phase external smart meter voltage telemetry alongside directional phase currents on **Solis** Hybrid and Retrofit controllers while correcting standalone AC phase voltage and current register mapping; excluded AC-only **Solis Retrofit** storage inverters from solar PV active-power curtailment controls and solar commissioning steps while automatically enabling battery dispatch; cached cumulative energy counter reads on shared Modbus buses; and suppressed repetitive solar curtailment release commands and log entries while an inverter is offline or in communication error.

---

## [v9.36.5] - 2026-11-12

### Changed
- **Standardized Factory OS Provisioning for Out-of-the-Box Cockpit & SSH Access:** Restored standardized factory Linux administrator credential provisioning in custom Raspberry Pi OS images (`gems-os-image.img.xz`) so certified installers can immediately access the Cockpit Web Terminal (`:9090`) and SSH upon first boot without extracting per-unit files from root storage.

---

## [v9.36.4] - 2026-11-12

### Added
- **Eastron `SDM72D-M` & `SDM630-M` Smart Meter Wiring & Configuration Guide in the Solis & Easyway `UNIV5200` Manual (PDF, Web & Markdown):** Expanded the **Solis Retrofit / Hybrid Inverters & Easyway 5200 (`UNIV5200`) Battery Guide** (`manuals/gems-solis-easyway-manual.pdf`, `manuals/gems-solis-easyway-manual.html`, `manuals/solis.html`, and `docs/solis_easyway_manual.md`) with a dedicated chapter detailing physical wiring and software configuration for **Eastron `SDM72D-M` / `SDM72D-M-2`** and **`SDM630-M` (`SDM630-Modbus V2/V3` & `SDM630MCT`)** smart meters—covering direct-connected 100 A AC cage terminals (`Top 1–4 Grid IN` vs. `Bottom 5–8 Load OUT`, including `3×400V+N`, Belgian `3×230V` Delta `3P3W`, and `1×230V` wiring), single-master RS-485 bus topologies (wiring to the Solis `Meter` RJ45 port `Pin 1 White/Orange RS485A+` & `Pin 2 Orange RS485B-` vs. direct USB-RS485 / Modbus TCP connection to **GEMS**), front-panel meter LCD configuration (`Password 1000`, `Addr 001`, `9600 bps`, `Parity None / 8N1`), **SolisCloud App** `Meter Set` commissioning (`Eastron 3P` / `Meter in Grid`), **GEMS** onboarding (`Grid Meter Connected?` vs. `eastron_sdm72_x96` / `eastron_sdm630`), and `Meter_Comm_FAIL` / polarity troubleshooting.

---

## [v9.36.3] - 2026-11-12

### Fixed
- **Over-The-Air (OTA) Firmware Updates, Appliance Reboot & Legacy Release Check Compatibility:** Resolved an issue on `v9.35.1`–`v9.36.2` appliances where `systemd` kernel-module and kernel-tunable service sandboxing implicitly blocked root privilege escalation from the unprivileged `gems` service account, preventing remote Cloud (`OTA_UPDATE`), browser-based OTA, and manual `.deb` firmware installations as well as UI-triggered reboots, wired Ethernet profile updates, and live TLS certificate proxy reloads from completing. Updated `gems.service` sandboxing flags, introduced an isolated `systemd`-supervised root firmware installer watcher (`gems-updater.path` / `gems-updater.service`) that installs cryptographically verified packages independently of the web service process, and compacted historical release metadata payloads so legacy appliances with 2 MB response buffers check for updates reliably. *(Note: Appliances currently running `v9.35.1`–`v9.36.2` require a one-time package upgrade via SSH or the Cockpit Web Terminal on port `9090` before resuming fully automated remote OTA updates.)*

---

## [v9.36.2] - 2026-11-12

### Security
- **Appliance Hardening, Anti-Downgrade Signed Updates & Distributed PIN Lockout Defense:** Enforced cryptographic anti-downgrade version verification and package identity checks on all OTA and manual `.deb` firmware updates, added atomic update concurrency locking, enforced per-session CSRF token validation across all Certified Installer configuration mutations, added global distributed brute-force lockout protection alongside per-client PIN rate limiting, validated custom TLS Subject Alternative Name domains, isolated the local HDMI kiosk session under a dedicated unprivileged `gems-kiosk` account (`http://127.0.0.1`) with unattended remote screen sharing disabled by default, enabled systemd sandboxing protections on `gems.service`, and restricted webhook notifications from targeting loopback, link-local, or private management endpoints unless explicitly enabled.

### Added
- **Interactive Installer Commissioning & Hardware Control Test Suite (`Settings -> Commissioning Test` & Cloud Remote):** Added an end-to-end 5-step hardware verification and active control test suite runnable both locally on the edge unit (`Settings -> Commissioning Test`, gated by Certified Installer Mode) and remotely from the Cloud Portal (`GRID-EMS-SERVER`). Automatically verifies live telemetry communication, closed-loop active setpoint control, and safe autonomous restoration across **Solar / Hybrid Inverters** (80% rated active power curtailment write/readback and `100 kW` release), **Battery Storage** (BMS State of Charge, dynamic power envelopes, bidirectional `500 W` charge/discharge verification, and `0 W` self-consumption release), and **EV Chargers** (dynamic `6.0 A` current modulation across OCPP, Modbus TCP, and REST drivers with breaker ceiling restoration)—complete with one-click **Guided Remediation Fixes** (`Apply Fix & Re-Test`), live cloud step streaming, 50-run local report history, JSON export, and a native printable **A4 PDF Commissioning Certificate**, localized in English, Dutch, and French.
- **Dedicated Enerlution Hybrid Inverters & LiFePO4 Battery Storage Wiring & Commissioning Manual (PDF, Interactive Web & Markdown):** Published a complete field electrician and homeowner manual (`manuals/gems-enerlution-manual.pdf`, `manuals/gems-enerlution-manual.html`, `manuals/enerlution.html`, and `docs/enerlution_manual.md`) covering both Enerlution voltage architectures—**51.2V Low-Voltage Parallel** (`LFPWall-5000`, `LFPWall-10K-V2`, and `Roller-16K` paired with 1-phase `HY / L3–L6` or compatible 48V LV inverters) and **150–600V High-Voltage Stackable** (`GroundHV-2500` + PDU and `GH02-5324` + BCU towers paired with 3-phase `HYTH-5K..12K / L5–L12` inverters)—including side-by-side LV diagonal/busbar and HV PDU wiring schematics, RJ45 CAN BMS pinouts (`Pin 4 CAN-H`, `Pin 5 CAN-L`), cold-set binary `ADD` DIP switch addressing, external RS-485 smart meter terminal maps (`CHINT DTSU666` Pins `24/25`, `DDSU666` Pins `5/6`, and `Eastron SDM630`), soft-start pre-charge startup sequence, **Enerlution App** commissioning parameters (`Lithium-Ion (CAN)`, `Self-Consumption` mode, `10%` Minimum SOC, and `Disabled / Unlimited` static export limits), and optimal **GEMS** onboarding (`enerlution_inverter` with IEEE MAC OUI auto-discovery, 1-Watt precision solar curtailment, Flanders peak shaving & GSC protection, and **Raedian** EV wallbox surplus harmony).
- **Dedicated Solis Retrofit / Hybrid Inverters & Easyway 5200 (`UNIV5200`) Battery Wiring & Commissioning Manual (PDF, Interactive Web & Markdown):** Published a complete field electrician and homeowner manual (`manuals/gems-solis-easyway-manual.pdf`, `manuals/gems-solis-easyway-manual.html`, `manuals/solis.html`, and `docs/solis_easyway_manual.md`) covering 51.2V low-voltage inverter compatibility (`RAI-3K-48ES-5G`, `S6-EA1P-L`, `S5-EH1P-L`, `S6-EH1P-L`, and `S6-EH3P-L`), step-by-step DC power wiring (non-polarized 2-pole DC MCCB sizing, 2–3 pack diagonal cross-takeoff balancing, and 4–16 pack copper busbar distribution), isolated RJ45 CAN BMS pinouts (`Pin 4 CAN-H`, `Pin 5 CAN-L`), inter-pack RS-485 link wiring and binary `ADD` DIP switch addressing (`1–16` parallel packs), soft-start pre-charge startup sequence, **SolisCloud App** Bluetooth local commissioning (`PYLON LV` battery profile, `10%` Overdischarge vs `5%` Forcecharge anti-bounce rule, `Self-Use`, and `Allow Grid Charging`), and optimal **GEMS** onboarding (`solis_hybrid` vs `solis_retrofit_battery`), regional peak-shaving/GSC strategies, flash-safe volatile RC battery control, and EV wallbox (**Raedian**) overnight battery-preservation rules.
- **Dedicated Huawei SUN2000, LUNA2000 & FusionSolar Commissioning Manual (PDF, Interactive Web & Markdown):** Published an in-depth field and homeowner configuration manual (`manuals/gems-huawei-manual.pdf`, `manuals/gems-huawei-manual.html`, `manuals/huawei.html`, and `docs/huawei_manual.md`) detailing physical connection topologies (`SDongleA-05` wired Ethernet, `EMMA-A02`, direct RS-485 COM port pinouts, and P1-meter-driven LUNA2000 operation without a Huawei meter), minimum firmware prerequisites, step-by-step **FusionSolar App** local Device Commissioning settings (`Modbus-TCP = Enable (unrestricted)`, `EMMA-A02` TLS disable & exact GEMS IPv4 whitelist, LUNA2000 `Maximum Self-Consumption`, `Charge from AC`, SOC boundaries, and `Unlimited` Active Power Control), and optimal **GEMS** configuration recipes for Flanders peak shaving, Flemish GSC protection, Netherlands smart saldering, LUNA2000 cell wear-cost protection (`0.04 €/kWh`), Winter Low-Solar Fallback, and EV wallbox (**Raedian**) battery-preservation rules.
- **Multi-Stage Hardware Manufacturer Discovery Pipeline & Automatic GEMS Self-Recognition:** Upgraded the local subnet **Scanner** with a 4-stage manufacturer and model discovery pipeline: (1) **Automatic GEMS Self-Recognition** inspecting the appliance's active network interfaces so the GEMS controller itself is always identified with its true MAC address, hostname, and `THIS GEMS CONTROLLER` badge (`New Energy Grid — GEMS Edge Energy Controller`), (2) **Multicast & Neighbor Sweep** combining ARP/neighbor caches with active mDNS (`:5353`), UPnP/SSDP (`:1900`), and NetBIOS (`:137`) discovery, (3) **Multi-Mask IEEE OUI Resolution** supporting 24-bit (MA-L), 28-bit (MA-M), and 36-bit (MA-S) MAC prefixes across curated energy registries and the 53,000+ entry IEEE hardware database, and (4) **Targeted Port & Protocol OEM Fingerprinting** (SunSpec Model 1 Manufacturer/Model registers, Modbus MEI Device ID, TLS X.509 certificate subject inspection, and energy REST API signatures) to override generic Wi-Fi/Ethernet chip vendor names with the actual OEM manufacturer and model while protecting single-socket Modbus TCP dongles.
- **Winter / Low-Solar Battery Grid-Charge Fallback:** Added an automatic **Winter / Low-Solar Grid Charge Fallback** under `Settings -> Strategy -> Battery Grid Charging & Arbitrage` (`winter_fallback_enabled`, default `On`). When a home battery drops to or below the configurable **Low SoC Trigger** (default `25%`) during winter or extended bad weather and the 24-hour solar forecast (or trailing 24-hour solar yield) is insufficient to recharge it, GEMS automatically charges the battery from the grid during the **Cheapest Hours** of the day (default `2` hours) up to the **Fallback Target SoC** (default `65%`, leaving headroom for unexpected daytime solar) while respecting Flanders 15-minute capacity peak limits and per-phase main fuse limits so the battery remains active for peak shaving and evening self-consumption.
- **Live BMS Dynamic Power Envelopes, Multi-Battery SOC Balancing, Closed-Loop Setpoint Damping & 4 New Hardware Templates (180 Registered Profiles):**
  - *Closed-Loop Setpoint Damping & Multi-Battery SOC Balancing:* Added critically damped closed-loop setpoint regulation for continuous battery discharge compensation and zero-export solar PV curtailment to eliminate control-loop hunting when inverters track an external P1/Modbus smart meter, alongside SOC-headroom-weighted power distribution across multi-battery installations so parallel storage banks converge toward balanced State of Charge.
  - *Live BMS Dynamic Charge/Discharge Envelopes & Weekday/Weekend Load Profiling:* Added live BMS dynamic maximum charge and discharge power polling across **Solis**, **GoodWe**, **Huawei LUNA2000**, **Deye / Sunsynk**, **SolarEdge StorEdge**, **Pylontech**, **Dyness**, **Afore**, **Socomec**, **KACO**, and **Sinexcel** systems—automatically clamping both real-time battery setpoints and 24-hour dynamic arbitrage schedules during cold-weather or high-SOC BMS tapering—and upgraded the 30-day adaptive household load profiler to maintain separate **Weekday (Mon–Fri)** and **Weekend (Sat–Sun)** hourly consumption curves.
  - *RS-485 Multi-Drop Fast/Slow Register Tiering:* Added priority register tiering on shared and serial RS-485 Modbus buses so 2-second control-loop polls read only time-critical power and phase registers while refreshing slow-moving cumulative energy and temperature registers every 15 seconds.
  - *4 New Production-Verified Hardware Templates & Active Control Upgrades:* Added verified closed-loop templates for **KACO blueplanet hybrid NH3 / gridsave TL3**, **Sinexcel PWS Bi-Directional PCS / Commercial BESS**, **Hardy Barth cPµ1 / cPµ2 (Salia / eCB1) Wallbox**, and **Askoma ASKOHEAT+ Modbus TCP PV Immersion Heater**, upgraded **Afore Hybrid**, **Socomec SUNSYS PCS / BESS**, and **KSTAR BluE Hybrid** from read-only telemetry to full active battery charge/discharge and PV curtailment control with hardware watchdog protection, and armed the **GoodWe ET/EH/BT/BH** EMS fail-safe watchdog timeout.
- **Interactive Brochure, Step-by-Step Configuration Guide & Complete 8-Tab Settings Manual (PDF & Web):** Expanded the official Homeowner & Configuration Manual (`manuals/gems-user-manual.pdf` / `.html`) and Installer Manual (`manuals/gems-installer-manual.pdf` / `.html`) with an interactive 24-hour energy storyboard, a step-by-step first-boot commissioning walkthrough, interactive setting search/filtering, and a complete field-by-field Settings Encyclopedia explaining *What It Does*, *When To Use It*, and *Recommended Values* across all 8 Settings tabs (`Devices & Fleet DLB`, `Strategy & Battery Rules`, `Energy Contract & 5 Tariff Wizards`, `Relays & Switches`, `Network`, `System Info`, `Notifications`, and `Cloud Server`).
- **Automated Serial Port, DSMR P1 & RS-485 Bus Hardware Discovery:** Added automated serial port discovery across the **Scanner**, **First-Boot Commissioning Wizard**, and **Settings -> Devices** onboarding forms to detect connected DSMR / Belgian e-MUCS P1 smart meters and RS-485 Modbus RTU inverters, EV wallboxes (including **Solis** and **RAEDIAN**), and DIN-rail energy meters without interrupting active device pollers—automatically identifying the persistent `/dev/serial/by-id/*` adapter path, baud rate, parity, Modbus Slave ID, and recommended hardware template with one-click configuration prefill and an optional **Advanced RS-485 Bus Sweep** for custom multi-drop Slave ID ranges.
- **24 New Production-Verified Hardware Templates (170 Native Profiles):** Expanded native hardware integration coverage to **170 hardware templates** across leading European residential and commercial manufacturers:
  - *Solar & Hybrid Inverters:* Added verified closed-loop drivers for **KOSTAL Plenticore plus / G2 / G3 & BI** (active PV curtailment and direct battery charge/discharge power control), **FENECON Home (FEMS)**, **Hoymiles DTU-Pro / DTU-Pro-S**, and **APsystems EZ1-M** local microinverters.
  - *Dedicated Home Battery Storage (BESS):* Added verified bidirectional battery dispatch and active power control for **Sessy Smart Home Battery**, **VARTA pulse neo / element backup**, **Zendure SolarFlow / Hyper 2000 / Ace**, and **Tesla Powerwall 2 / 3 / Backup Gateway** (local HTTPS gateway telemetry and autonomous/backup reserve dispatch).
  - *EV Charging Stations & Wallboxes:* Added verified dynamic load balancing and phase-switching drivers for **Heidelberg Energy Control / Amperfied connect.home**, **WARP Charger 2 / 3**, **openWB Pro**, **Sungrow AC011E-01 / AC22E-01**, **FoxESS EV Wallbox**, **cFos Power Brain Solar**, and **Vestel EVC04**.
  - *Grid & Smart Energy Meters:* Added verified per-phase directional metering drivers for **KOSTAL Smart Energy Meter (KSEM G1/G2)**, **Huawei EMMA-A02**, **Fronius Smart Meter IP**, and **Tasmota SML / OBIS IR** optical smart meter readers.
  - *Linear Solar Diverters, SG-Ready Heat Pumps & Smart Relays:* Added stepless 1-Watt excess solar thermal routing and domestic hot water target temperature control for **my-PV AC•THOR / AC•THOR 9s / AC ELWA 2**, direct Modbus SG-Ready operating mode and comfort temperature boost for **Stiebel Eltron / Tecalor ISG**, **NIBE S-Series**, and **Daikin Altherma 3 / HomeHub**, plus **Tasmota Smart Plug / Relay** switching with live wattmeter telemetry.
- **Cloud 24-Hour Energy Forecast Sync & On-Demand Diagnostic Log Streaming:** Added automatic 15-minute synchronization of 24-hour day-ahead electricity tariffs, solar production forecasts, and dynamic battery arbitrage schedules to the Cloud Portal, alongside rate-limited warning/error forwarding and on-demand 15-minute live diagnostic log streaming for remote support.
- **Tiered Installer Access PIN & Frictionless Homeowner Controls:** Added server-verified **Installer Access PIN** authentication unlocked via the discreet padlock icon in Settings, paired with first-boot PIN setup in the Commissioning Wizard, PIN rotation under System Information, and automatic lockout protection against repeated failed attempts—while keeping the live homeowner Dashboard, printable PDF energy reports, and everyday EV charging mode switching (`Eco`, `Fast`, `PV-Only`, `Off`) completely open with zero login prompts.
- **Cryptographically Signed `.deb` Firmware Update Verification:** Added embedded Ed25519 digital signature and SHA-256 checksum verification across both over-the-air (OTA) updates and single-file manual `.deb` browser uploads, rejecting unsigned or modified update packages before installation.
- **Per-Appliance First-Boot OS Credential Provisioning & LAN HTTPS Redirection:** Provisioned unique per-unit Linux administrator credentials on first boot with mandatory password rotation on initial Cockpit/SSH login, disabled unattended remote screen sharing by default, and enabled automatic HTTP-to-HTTPS browser redirection for LAN clients while preserving local HDMI kiosk operation and Root CA certificate downloads.
- **Guided First-Boot Commissioning Wizard:** Added an interactive 5-step Commissioning Wizard (`NL`, `FR`, `EN`) that launches automatically on unconfigured units to guide language & location setup, main breaker rating and electrical wiring topology (`1x230V`, `3x400V+N`, `3x230V Delta`), primary grid meter discovery, solar/battery/EV hardware onboarding, and energy contract selection, with one-click re-launch from System Information.
- **Installer Mode Safety Guard & Confirmation Dialogs:** Introduced a discreet icon-only **Installer Mode** padlock control in the Settings header to safeguard critical electrical parameters, device drivers, network interfaces, backup/restore utilities, and factory reset operations against accidental changes during everyday homeowner operation, paired with accessible confirmation dialogs on destructive actions.
- **Appliance Wired Ethernet Network Settings UI with 60-Second Lockout Rollback:** Added an Ethernet network configuration interface (`Settings -> Network`) supporting DHCP and Static IPv4 assignment on wired interfaces (`eth0`), protected by an automatic 60-second connectivity rollback timer that restores the previous working network profile if the new address is not confirmed from the browser.
- **Portable Configuration Backup, Atomic Restore & Factory Reset:** Added one-click JSON site configuration export, atomic configuration restore (preserving site rules and remapping relay automation targets on replacement hardware), and verified Factory Reset in System Information.
- **Hardware Support Tiers, Capability Badges & Persistent USB Serial Binding:** Classified all 140+ hardware templates into **Verified**, **Experimental**, and **Monitor-Only** tiers with capability badges (`Curtailment`, `Battery Control`, `EV Current Limit`, `1P/3P Switching`, `Monitor Only`), filtering to field-verified drivers by default with an optional **Show Experimental Drivers** toggle, and added persistent `/dev/serial/by-id/*` USB quick-select pills so USB-P1 and USB-RS485 adapters never swap ports across reboots.
- **Live Electrical Safety Banners & Full Benelux Localization (`NL` / `FR` / `EN`):** Added prominent real-time alert banners on desktop and mobile dashboards for Grid Meter Offline failsafe operation, Main Fuse Overload throttling, and Hardware Communication Faults, alongside complete Dutch (`NL`), French (`FR`), and English (`EN`) translations, self-hosted local typography for offline LAN operation, and Daily/Weekly/Monthly/Yearly printable PDF energy reports.
- **Offline Cloud Telemetry Store-and-Forward & Hardware Watchdog Supervision:** Added a bounded local store-and-forward telemetry buffer that preserves cloud synchronization snapshots during temporary internet outages and replays them automatically upon reconnection, alongside integrated `systemd` service health heartbeats and optional Raspberry Pi hardware watchdog protection.
- **Installer-Configurable Grid Meter Offline Fallback & Safe Service Shutdown:** Added a configurable **Meter Offline Fallback Current** (`0.0 A` safe pause default or `6.0 A` safe trickle for non-solar modes) under Strategy Settings, alongside automatic fail-safe shutdown handling that returns home batteries to native self-use and regulates EV charging whenever the service stops or grid meter telemetry is lost.
- **Per-Device Phase Wiring, Opt-In 1P/3P Switching & RS485 Serial Bus Controls:** Added explicit per-device phase wiring mapping (`L1`, `L2`, `L3`, `L1-L2-L3`, `L2-L3-L1`, `L3-L1-L2`) for accurate phase-rotated dynamic load balancing, an installer opt-in **Enable Automatic 1P/3P Switching** toggle for dual-contactor EV chargers, configurable RS485 serial baud rate and parity selectors for USB-RS485 Modbus RTU fieldbuses, and optional HTTP Basic Authentication for native OCPP 1.6-J charging stations.
- **Dual-Port Native OCPP 1.6-J Listener (`:8887` & `:8080/api/ocpp`):** Enabled simultaneous OCPP 1.6-J WebSocket connections on dedicated port `8887` and reverse-proxy port `8080` so standalone and fleet wallboxes connect seamlessly regardless of network layout.
- **Cloud Multi-Tenant Energy Clustering & Real-Time Inter-Site Energy Sharing Engine:** Introduced multi-tenant energy clustering capabilities enabling energy suppliers, communities, and corporate fleets to interconnect distributed edge installations into synchronized sharing clusters within the same national bidding zone. Features real-time bilateral matching of dispatchable solar and storage surplus to flexible EV charging and battery demand, continuous 15-minute settlement interval reconciliation with CSV/JSON export, automated slew-rate power modulation, and a fail-safe 30-second heartbeat watchdog that guarantees seamless fallback to autonomous local optimization. Includes an interactive Cloud Cluster Cockpit visualization and edge dashboard indicator badges with peer transfer flow nodes.
- **Local Root CA Engine & Zero-Warning HTTPS:** Integrated an embedded Local Root Certificate Authority (CA) management system (`ca.crt` / `ca.key`) and dynamic TLS certificate manager. Automatically signs and serves SSL certificates covering loopback addresses (`localhost`, `127.0.0.1`, `::1`), default hostnames (`ems.local`, `gems.local`, `*.ems.local`, `*.gems.local`), machine network interface IPs, and custom user domains with zero browser security warnings. Features an automated setup script (`scripts/setup-local-ca.sh`) for Chrome/Chromium NSS database and Firefox registration, a public Root CA download endpoint (`GET /api/ca.crt`), and a dedicated settings management card in the System Information UI with on-the-fly custom domain addition and zero-downtime hot reloading.
- **Fail-Safe Main Fuse & Telemetry Loss Protection:** Introduced an automated 15-second failsafe protection mechanism. If telemetry from the primary utility grid meter becomes stale or offline (>15 seconds), the system automatically commands all active EV charging sessions to 0.0A standby and suspends battery grid charging, preventing unmonitored overcurrent events on the main service connection.
- **Relay Compressor Anti-Cycling Protection:** Added a 600-second (10-minute) minimum run and off guard timer for heat pump and SG-Ready smart relays, protecting refrigeration compressors from mechanical stress caused by short cycling.
- **Solar Surplus Cloud Damping & Contactor Protection:** Added an off-delay hysteresis buffer to solar diversion switching, preventing rapid contactor cycling and chatter during intermittent cloud cover.
- **Mobile Bottom Navigation Bar & Ergonomic Navigation:** Introduced a persistent bottom navigation bar for mobile screens, enabling 1-tap switching between Dashboard, Devices, Strategy, and Settings, alongside responsive sidebar tooltips and drawer backdrop scroll-locking.
- **Dedicated Mobile Dashboard Experience:** Redesigned the mobile dashboard view with a borderless PowerFlow hero, four high-contrast summary tiles (Solar Production, Home Consumption, Net Grid, Battery), real-time decision engine summary card, and single-tap Strategy Mode switcher.

### Fixed
- **Remote Cloud OTA Firmware Installation, Self-Healing Post-Install Script & Update Check Reliability:** Resolved an issue where triggering a remote Over-The-Air (`OTA_UPDATE`) or browser-based `.deb` firmware update on hardened `v9.35.1`–`v9.36.1` edge units aborted during package configuration due to a read-only `/home` systemd service namespace, preventing automatic reboot into the updated firmware. Updated `gems.service` (`ProtectHome=no`) and hardened the Debian `postinst` lifecycle script so existing field units self-heal automatically over remote OTA without requiring local SSH access, preserved seamless upgrade handoffs from `v9.35.0` and earlier releases, switched release version checks to the lightweight single-release metadata endpoint so large cumulative release histories never exceed response size limits, added automatic public-access fallback when an expired GitHub token is configured, and elevated OTA installation failures to high-priority cloud error logs.
- **Meterless Huawei SUN2000 + LUNA2000 Battery Dispatch, SDongle Frame Pacing & Cloud Diagnostic Log Timestamps:** Fixed forced battery charge, discharge, and stop handling on **Huawei SUN2000 + LUNA2000** installations operating without a Huawei smart power sensor or EMMA (Topology D, P1-meter-driven mode) when grid-meter-dependent registers reject writes with `server device failure`, added inter-frame pacing across multi-register SDongleA-05 read/write sequences to prevent bus timeouts, corrected negative power sign encoding on legacy Huawei forcible discharge fallback registers, preserved exponential command-retry backoff when device telemetry reads remain online during write rejections while still allowing immediate `0 W` safety stop commands, and preserved original historical log timestamps without duplicate entries during Cloud Portal diagnostic log streaming.
- **Phase-Aware Fleet DLB, Belgian 3x230V Delta Physics, OCPP 1.6-J / IEC-104 Protocol Hardening & UI Accessibility Polish:**
  - *Control Loop, Grid Physics & Inter-Site Cluster Reliability:* Upgraded EV Fleet Cluster Dynamic Load Balancing to enforce per-phase (`L1`, `L2`, `L3`) headroom constraints alongside total cluster ceilings, corrected Belgian `3x230V Delta` line-current to power conversion ($230 \times \sqrt{3} \approx 398.37\text{ W/A}$ across 3-phase balanced loads), isolated zero-export vs. battery discharge damping filters, eliminated duplicate midnight quarter-hour capacity peak records on clock boundaries, added Belgian daylight-saving (`23h`/`25h`) tariff curve interpolation, and hardened inter-site energy sharing cluster settlement and background worker lifecycle management.
  - *OCPP 1.6-J, IEC 60870-5-104 & Hardware Driver Accuracy:* Enforced constant-time OCPP Basic Auth verification and path normalization, correlated pending OCPP commands by message ID so concurrent requests never cross-acknowledge, applied live upstream CSMS current limits even on non-`TxProfile` messages while enforcing local site fuse caps, hardened Fluvius IEC 60870-5-104 APCI framing, `TESTFR` keepalives, and sequence tracking, added thread-safe vehicle connection reporting on **RAEDIAN NEO / NEX** and **RAEDIAN Gemini** wallboxes, corrected **Solis** S5/S6 3-phase AC current telemetry registers and PV curtailment headroom calculation, fixed **Huawei SUN2000** active power percentage derating register writes, and improved connection pooling and register scaling across **Fronius**, **Vestel**, **Peblar**, **KOSTAL**, **Sessy**, and **Tesla Powerwall** integrations.
  - *Frontend Responsiveness, Localization & Printable Manuals:* Added explicit request timeouts, safe URL parameter encoding, and mounted-state guards across live dashboard, fleet, tariff, and network polling loops; gated the Cockpit Terminal (`:9090`) shortcut strictly to Certified Installer Mode on both desktop and mobile menus; preserved multi-phase and OCPP/serial device parameters when editing existing hardware; completed Dutch (`NL`) and French (`FR`) translations across commissioning, scanner, strategy, contract, and device views; and synchronized all interactive HTML manuals, screenshots (featuring **Solis** and **Raedian**), and all 6 printable PDF field manuals.
- **Cloud Telemetry Firmware Version Reporting & Live OTA Update Log Streaming:** Included `firmware_version` explicitly in every cloud telemetry snapshot alongside the `User-Agent` header and automatically enabled 15-minute verbose diagnostic log streaming when a remote `OTA_UPDATE` command is triggered from the Cloud Portal so the updated firmware version and live installation steps appear immediately in Fleet Command.
- **Huawei LUNA2000 Battery Control, P1-Driven Solar Self-Consumption, 2-Channel OCPP / RAEDIAN Gemini Telemetry & Single-Socket Dongle Protection:** Corrected the Huawei SUN2000 / LUNA2000 forcible battery charge and discharge register sequence (`47087`, `47244`, `47246`, `47083`, `47247`, `47249`, `47100`, `47086`) with automatic hardware capability clamping (`37046`/`37048`) and non-zero maximum charge/discharge power verification (`47075`/`47077`), added active P1-meter-driven solar surplus charging and household demand discharging when a hybrid inverter operates without an internal RS485 grid meter (`has_grid_meter: false`), updated OCPP 1.6-J telemetry tracking to maintain per-connector state across 2-channel wallboxes (`connectorId: 1` & `2`) with per-phase `Power.Active.Import` summation and automatic `MeterValuesSampledData` provisioning so an idle connector never zeroes out an active charging connector, added local HTTPS WebConfig telemetry fallback (`/api/charge/data`) for both Modbus and OCPP RAEDIAN Gemini stations, excluded already-configured Modbus TCP device IPs from background port-502 network discovery scans to protect single-session dongles, and added exponential command failure backoff in the strategy control loop.
- **Cloud Settings Sync, Mode Dispatch, Authentic Telemetry & Pairing Resilience:** Ensured remote Cloud Portal settings and smart relay automation rules synchronize cleanly regardless of form input formatting, separated Regional Operating Mode (`Eco`, `Flanders`, `Netherlands`) from Battery Charging Strategy (`Peak Shaving`, `Self-Consumption`, `Dynamic Arbitrage`) so changing one never overwrites the other, unified EV and Fleet Dynamic Load Balancing modes (`Off/Stop`, `Solar/PV-Only`, `Fast`, `Eco`, `Priority`, `FIFO`, `Solar Only`, `Equal Share`) with immediate `0.0 A` hardware cutoff on stop, reported authentic vehicle plug-in status, per-phase voltages, battery health/temperature, and real-time quarter-hour capacity peaks, preserved device pairing credentials across transient network/authentication blips, and attached original capture timestamps to replayed offline telemetry snapshots.
- **Electrical Control-Loop Safeguards, Meter Export Polarity & Hardware Protocol Compliance:** Enforced explicit-only smart relay automation rules (preventing unconfigured relays from switching automatically during solar export), ensured Fluvius IEC 60870-5-104 telecontrol emergency trips cleanly unlatch across all strategy modes and return standard negative confirmations for unsupported reactive setpoints, added a 15-second startup meter stabilization window and 30-second EV wallbox Modbus watchdog keepalive, signed directional phase currents across 20 RMS Modbus energy meter drivers during net solar export, refined GoodWe single-phase and three-phase telemetry scaling under Experimental/Monitor-Only classification, gated automatic `1P ↔ 3P` phase-switching options to wallboxes with physical dual-contactor support, and preserved multi-period OCPP `SetChargingProfile` schedules during proxy current arbitration.
- **Mobile Navigation Drawer & Empty-State Card Stacking:** Fixed a mobile layout layering issue where the dashboard onboarding card and bottom navigation bar remained visible above the open navigation drawer, ensuring the slide-over menu cleanly dims and locks background content when opened.
- **Appliance Network Settings Live IPv4 Display & DNS Persistence:** Fixed Ethernet interface status rendering so active IPv4 addresses, gateways, and comma-separated DNS servers display and apply reliably during static IPv4 configuration and 60-second rollback countdowns.
- **15-Minute Quarter-Hour Dynamic Tariffs & Solar Forecast Precision:** Updated Smart EV cheapest-hours selection, dynamic battery arbitrage time-step integration, and spot-price lookups to support 96-slot 15-minute day-ahead market curves natively alongside 24-slot hourly curves, and scaled solar production forecasts dynamically to installed inverter kWp capacity with local caching.
- **Shared RS485 Multi-Drop Bus Coordination & Driver Register Hardening:** Unified Modbus TCP and RS485 RTU hardware drivers onto a thread-safe shared bus coordinator, eliminated non-volatile flash wear on local REST EV wallboxes by using volatile RAM current limits, verified register maps across Tier-1 inverters, meters, and chargers (featuring **Solis** and **Raedian** as primary reference platforms), and transitioned closed-protocol secondary hardware to safe **Monitor-Only** operation.
- **PWA Offline Routing & Mobile EV Current Controls:** Excluded `/api/`, `/ocpp/`, and `/ca.crt` routes from service-worker navigation fallbacks so certificate downloads and API endpoints always reach the appliance directly, and aligned mobile EV current sliders dynamically with each wallbox's configured hardware breaker rating (`6 A – 32 A+`).
- **Post-Strategy Main-Breaker Overload Gate & 3-Minute Recovery Cooldown:** Upgraded main-breaker protection to act as the final safety gate across all EV charging modes and battery grid-charging, shedding battery grid-charging first and smoothly throttling EV chargers down to `6.0 A` before engaging an immediate `0.0 A` hard pause with a 3-minute cooldown and `7.0 A` spare capacity check if severe phase overloads occur.
- **Solis Hybrid, Raedian Wallbox, DSMR P1 & Fluvius IEC-104 Field Reliability:** Refined Solis hybrid inverter telemetry and EEPROM-safe battery remote control, aligned Raedian Modbus TCP/RTU scaling and transaction initiation, added CRC-16 telegram validation and directional per-phase current calculation for DSMR P1 meters, enforced sustained condition dwell timers on smart relays, and hardened Fluvius IEC 60870-5-104 telecontrol sequence handling and source IP filtering.
- **Appliance Security, Masked Credentials & First-Boot Provisioning:** Masked stored API tokens and passwords across settings and device configuration forms while preserving credentials on save, added serial port permissions and unique first-boot TLS certificate provisioning for factory appliances, and expanded reverse-proxy upload limits for over-the-air updates.
- **Battery Cost Rules & Arbitrage Precision:** Ensured battery cost rules strictly evaluate only their active condition type (`Price Threshold`, `Time of Day`, or `Price & Time`), preserved the unavailable spot-price sentinel across tariff cache refreshes to prevent unintended battery discharge before day-ahead prices arrive, and applied the configured battery round-trip efficiency across all arbitrage and forecasting calculations.
- **Contactor Anti-Welding Cooldown & Fleet Cluster DLB Safety:** Enforced the 20-second 0A contactor cooldown across all downstream control loop stages (solar excess routing, fleet cluster DLB, and capacity peak shaving) and ensured EV Fleet Cluster `Solar First` and `Equal Share` modes strictly respect `cluster_max_amps` and `PV-Only` charger modes.
- **Super-Dal Tariff & Forecasting Timezone Consistency:** Unified Super-dal (`01:00–07:00`) tariff calculation across effective pricing and visual breakdowns 7 days a week, and aligned dynamic battery forecasting to evaluate time-of-use windows in the site's configured local timezone using live battery state-of-charge telemetry.
- **Cloud Telemetry Energy Reporting & Cluster Settlement Accuracy:** Corrected daily cumulative energy reporting in cloud synchronization to reflect 1-minute aggregated measurement intervals, aligned battery charge/discharge headroom reporting with positive-discharge sign conventions, and ensured inter-site cluster settlement accurately closes bilateral transfers and reverts consumer overrides when demand ends mid-interval.
- **OCPP Unit Scaling, Diagnostic Probe Lifecycle & Flash Wear Reduction:** Added automatic `kW`/`kWh` to `W`/`Wh` scaling for OCPP MeterValues and `W`-to-`A` conversion in OCPP proxy profile arbitration, ensured diagnostic probes cleanly open and close device connections, and throttled battery rule trigger timestamp writes to minimize SD card / NVMe wear.
- **Dashboard Energy Split Clamping & Deep-Link Navigation:** Clamped daily production and consumption split percentages to `[0%, 100%]` during battery discharge or grid charging, added direct `#settings/devices` deep-link navigation from the onboarding empty state, and refined System Information to display network and build identity without hardware resource overhead.
- **Scanner Hardware Discovery OUI Mapping:** Resolved a MAC prefix mapping conflict in device discovery by assigning `AC:CF:23` to Solis inverter data loggers and preserving `DC:4F:22` for Shelly smart relays and energy meters.
- **Single-Phase & 230V Delta Grid Math Precision:** Updated site configuration validation and dynamic load balancing to correctly identify single-phase installations and compute 3-phase 230V Delta grid capacity ($P = \sqrt{3} \times V \times I$), preventing calculation errors on Belgian 3x230V Delta grids without neutral.
- **Single-Charger Hard Breaker Clamping:** Ensured single active EV chargers step down safely towards the IEC 61851 6.0A minimum floor when approaching breaker limits without triggering multi-charger relief logic.
- **Battery Energy Storage 10% Reserve Floor Enforcement:** Enforced a mandatory 10% minimum state-of-charge (SoC) reserve floor across dynamic arbitrage, cost-saving, and Flanders capacity peak-shaving control loops, protecting battery cells from deep discharge.
- **Dynamic Battery Force-Charge Power Clamping:** Dynamic BESS force-charge power now strictly respects configured maximum C-rates, with excess generation automatically routed to inverter curtailment during negative energy price events.
- **Inverter Active Power Setpoint Safeguard:** Ensured all inverter active power limit commands are strictly non-negative, preventing hardware faults on solar inverters.
- **Background Engine Resilience & Weather Service Timeouts:** Wrapped background worker loops with panic recovery to ensure continuous edge reliability, and added bounded HTTP timeouts to external solar forecast queries.
- **Regional Interface & Optimization Isolation (Netherlands vs. Belgium):** Resolved an issue where installations in the Netherlands or with Dutch energy contracts (`dynamic_nl`) displayed the Belgian Elia Green Energy Share and Flanders Capacity Tariff cards. Synchronized regional parameter detection across backend settings, optimization strategy, and dashboard/settings views to ensure Dutch setups strictly evaluate EPEX Spot NL pricing, apply Smart Saldering and feed-in fee protections, and completely suppress Belgian-specific widgets.
- **Settings Mobile Responsiveness & Horizontal Layout Viewport Fix:** Fixed a layout clipping issue on mobile screens (<640px) across the Settings interface. Resolved horizontal layout blowout caused by unbounded flex child min-widths, converted the settings navigation tab bar into a smooth horizontally scrollable swipe row with non-wrapping pill buttons, made label-tooltip containers wrap naturally on narrow viewports, refactored DNO preset selection to stack vertically on mobile, and ensured modal action buttons, address lookup, and diagnostic probe triggers remain fully visible, aligned, and touch-friendly within the screen bounds.
- **Mobile Responsive Layout & Viewport Padding:** Resolved CSS padding conflicts in the main application shell that squashed cards on narrow viewports (<640px), optimized Topbar header density, and ensured clean touch ergonomics across all screens.

### Changed
- **Promoted 40+ Experimental & Monitor-Only Drivers to Full Closed-Loop Control:** Upgraded over 40 existing hardware templates from experimental or monitor-only operation to **Verified** production control:
  - *Bidirectional Hybrid Inverter & Battery Control:* Enabled active PV export curtailment and forced battery charge/discharge / grid-setpoint control across **SolarEdge Single & 3-Phase (StorEdge)**, **Fronius GEN24 Plus & Symo Hybrid** (SunSpec M123 + M124), **ABB / Fimer REACT 2**, **Delta SunSpec**, **GoodWe ET/EH/BT/BH**, **Sungrow SH Hybrid**, **Deye / Sunsynk**, **SolaX X1/X3 Hybrid**, **Growatt SPH/MOD**, **FoxESS H1/H3/AC1**, **Alpha ESS Storion**, **Sigenergy SigenStor**, **SofarSolar HYD**, **SAJ H1/H2**, **Solplanet**, **Solinteg**, **Autarco**, **Senergy**, **Anker SOLIX X1**, **Marstek Venus**, **LG ESS Home**, **Afore**, **Enphase IQ Gateway**, **Victron Cerbo GX / ESS**, **SonnenBatterie**, **Siemens Junelight**, **Solarwatt MyReserve**, **Dyness**, and **Pylontech**.
  - *EV Wallbox Dynamic Current & 1P/3P Phase Switching:* Upgraded **Easee**, **Zaptec**, **Wallbox Pulsar / Copper / Commander**, **MyEnergi Zappi**, **Volt Time Source**, **Kempower** (native OCPP 1.6-J smart charging), **SolaX Smart EV Charger**, **RAEDIAN NEO / NEX**, **KEBA KeContact P30 / P40**, **Mennekes AMTRON**, and **Generic Modbus EVSE** with verified fine-grained current modulation and automatic 1-phase / 3-phase contactor switching where supported by hardware.
  - *3-Phase Directional Smart Metering & Device Onboarding Forms:* Upgraded **ESPHome**, **Loxone Miniserver**, **Niko Home Control**, **Hager ECR/ECM**, **Kamstrup**, **Landis+Gyr**, and **Weidmüller** meters to verified per-phase voltage/current telemetry, and enhanced the Device Onboarding & Smart Relays UI with dedicated credential fields, capability badges (`Linear PV Diverter`, `SG-Ready / Temp Setpoint`), and target temperature setpoint controls.
- **Normal Mode System Updates, Appliance Reboot & Cloud Device Diagnostics:** Enabled the **Software Update** card and **Reboot System** action on **Settings -> System Info** in everyday **Normal Mode** while moving **Local CA & SSL Certificate** management exclusively into **Certified Installer Mode**, and enabled live **Device / Template Debug** probes on **Connected Devices** in Normal Mode so clients can run hardware diagnostics and submit template reports directly to **GRID-EMS-SERVER** without unlocking Installer Mode.
- **Refined Installer Mode Control, Clean Homeowner View, Wired-Only Networking & Devices Page Layout:** Separated everyday **Normal Mode** from **Certified Installer Mode** in the UI—hiding engineering tabs (`Strategy`, `Contract`, `Relays`, `Network`, `Notifications`, `Cloud`), hardware add/edit/delete forms, Network Scanner, Cockpit Terminal shortcut, Local CA & SSL Certificate management, backups, and factory reset when locked while keeping Connected Devices (with live diagnostic reporting), System Info (with Software Updates and Reboot), live Logger, Dashboard telemetry, and daily EV charging mode controls cleanly visible; replaced the Installer Mode text pill with a subtle padlock icon button; removed wireless (`wlan`) options from Appliance Network Settings in favor of dedicated wired Ethernet configuration; and positioned the optional **EV Fleet Cluster & Dynamic Load Balancing (DLB)** module card at the bottom of the Devices configuration page.
- **Streamlined Sidebar Toggle Navigation:** Removed all redundant collapse and expand hamburger buttons from inside the left navigation sidebar, retaining only the single sidebar toggle button in the main top header bar for a cleaner desktop interface.
- **Primary Reference Hardware Standard Updated to Solis Hybrid & Retrofit Inverters:** Established **Solis** (S5/S6 single-phase & three-phase hybrid inverters and Solis RAI / S6-EA AC-coupled retrofit storage inverters) as the primary reference hardware standard across system architecture directives, device pollers, network discovery heuristics, manuals, and user interfaces. Enhanced Solis integration drivers with full Modbus TCP sub-second telemetry (solar PV generation power, bidirectional battery charge/discharge power, high-accuracy battery SoC percentage, grid meter power, and 3-phase current/voltage monitoring), active power curtailment for negative spot price protection, and forced battery charge/discharge dispatch for dynamic market arbitrage and Flanders capacity tariff peak shaving.
- **Field Manuals & Documentation Cloud Synchronization:** Updated user, installer, and connection manuals (`gems-user-manual.html`, `gems-installer-manual.html`, `gems-server-connection-manual.html`, `docs/remote_access.md`, `docs/user_manual.md`) to explicitly detail that cloud connection to `GRID-EMS-SERVER` (`https://ems.newenergygrid.com`) is **possible and 100% optional** while retaining full edge autonomy, and documented regional operating differences between Netherlands and Belgium. Recompiled all 6 production PDF manuals using the automated Puppeteer pipeline.

- **Industrial Multi-Vector Network Discovery Engine:** Upgraded network scanner with multi-layer device discovery: Layer 2 MAC OUI vendor resolution covering leading European hardware manufacturers (including SolarEdge, SMA, Fronius, GoodWe, Huawei, Sungrow, Victron, Enerlution, Alfen, Wallbox, Easee, Mennekes, EVBox, Raedian, Zaptec, HomeWizard, Eastron, and Shelly), active ARP subnet scanning, Modbus TCP SunSpec standard base register probing (`0x53756E53`), P1 DSMR REST API identification, local HTTP smart relay discovery, and OCPP WebSocket gateway discovery. Automatically outputs structured hardware profiles with capability mapping for seamless 1-click onboarding.
- **European & Benelux Grid Compliance & SteuVE Dimming Engine:** Enforced strict regulatory compliance algorithms across the edge control loop:
  - *Belgium (Flanders - Fluvius / VREG):* Exact trapezoidal numerical integration of the 15-minute rolling average capacity tariff with mandatory statutory 2.5 kW billing floor and four-quadrant reactive power metering ($Q_1$ to $Q_4$).
  - *Germany (EnWG §14a):* Grid operator dimming dispatch support, automatically capping controllable consumption devices (*SteuVE* - EV chargers and battery force-charge) to $\le 4.2\text{ kW}$.
  - *Netherlands (ACM / Netbeheerders):* Negative spot price active solar curtailment to house load, eliminating export penalties, and dynamic fuse headroom limiting.
  - *EV Charging Safety (IEC 61851-1):* Strict current range enforcement (clamping sub-6A requests to 0A standby) and 20-second contactor anti-welding cooldown at 0A before 1-phase/3-phase relay switching under load.
  - *Fast Dynamic Load Balancing Dispatch:* Sub-2-second reactive dispatch loop triggered immediately upon smart meter telemetry spikes.

### Fixed
- **Production Hardware Driver Implementations:** Eliminated placeholder routines across Easee, SMA, Solis, Huawei, and Generic Modbus templates, replacing them with production-grade protocol implementations for real-world active power limiting, battery charge/discharge control, and dynamic current modulation.
- **EV Charger Eco Mode Grid Draw & Hardware Command Dispatch Safeguard:** Fixed an issue where EV wallboxes in Eco mode drew up to 11 kW of grid power despite low solar generation while Controller Decisions indicated "0 A (Standby)". Introduced deterministic initial command dispatch tracking so the strategy engine always issues initial setpoints to chargers on boot, eliminated premature setpoint caching that suppressed command execution, enforced active stop commands whenever desired current is 0 A and measured charger load exceeds 50 W, and aligned demo wallbox initial state to standby (State B, 0 A).
- **Closed-Loop Solar Surplus Routing & Fast-Mode Phase Protection:** Upgraded the solar surplus routing engine to compute available solar surplus accounting for power already consumed by solar-modulating chargers, eliminating on/off setpoint hunting when EV charging absorbs the grid export. Gated automatic 1-phase/3-phase switching strictly to Eco and PV-only modes, safeguarding Fast ("Now") chargers from being demoted to single-phase charging.
- **EV Controller Decision Transparency & User Off Mode Status:** Updated transparent scheduler explanations to distinguish between chargers paused for solar/price windows ("Standby") and chargers explicitly disabled by the user ("0 A (Off)"), ensuring complete clarity on the dashboard.
- **Live Telemetry WebSocket Single Connection & Clean Handshake Lifecycle:** Unified live site telemetry streaming across desktop and mobile dashboard views into a single shared WebSocket connection to `/api/live` and prevented connection abort errors when navigating away during in-flight handshakes. Initialized active view routing directly from the URL hash on page load to prevent mounting and tearing down the dashboard when landing directly on settings or other sub-views.
- **Central Cloud Connection Diagnostics & Automatic Re-Pairing:** Normalized edge device hardware serial numbers to uppercase format and added automatic re-registration with pairing token recovery on central cloud authentication errors during test connection diagnostics, resolving transient HTTP 502 (Bad Gateway) errors.
- **EV Charge Mode Control & Immediate Hardware Throttling:** Resolved an issue where switching EV chargers to "Off" or "Eco" mode allowed charging to continue at full speed. PollerManager now fully synchronizes operating parameters (including `charge_mode` and `max_charge_current_a`) into live in-memory state. Setting a charger to "Off" now immediately commands physical and simulated charging stations to 0.0A. In "Eco" mode, charging from the grid is strictly blocked unless an active dynamic tariff window or renewable energy boost is detected, reserving charging strictly for excess solar generation. Additionally, the Flanders peak shaving control engine now respects charger operating modes, eliminating unintended current ramp-ups on idle or disabled wallboxes.
- **Desktop Sidebar Navigation Toggle & Uncollapse Controls:** Added a persistent sidebar navigation toggle button to the desktop top navigation bar. Resolved an issue where collapsing the sidebar in desktop mode removed all collapse/expand controls with no way to uncollapse the navigation bar. Users can now seamlessly toggle the sidebar between collapsed and full mode using the Topbar menu toggle, the interactive header logo button, or the dedicated expand button at the bottom of the collapsed sidebar.
- **Energy Metric Integration Accuracy in Daily & Weekly Rollups:** Corrected energy integration in rollup aggregation routines, ensuring that high-frequency hardware polling samples (2–5 seconds) are accurately averaged per device within 1-minute buckets before conversion to kilowatt-hours (kWh). Restores precise measurement tracking across daily and weekly energy performance summaries and exported reports.
- **P1 Smart Meter Driver Resilience & Reconnection:** Eliminated non-reentrant mutex locks in the P1 serial and network meter pollers, ensuring that smart meter communication recovers instantly following temporary network drops or cable disconnections without freezing telemetry.
- **Enhanced System Update Package Validation:** Hardened package upload validation by verifying Debian archive format integrity and restricting installation exclusively to authorized GEMS packages with verified naming and origin security.
- **Cross-Origin Request Protection & Administrative Safeguards:** Implemented origin filtering and mandatory confirmation checks for administrative actions and database operations, safeguarding local edge units against unauthorized cross-site requests.
- **Solar Diversion & EV Charging Threshold Precision:** Refined solar surplus routing to prevent false diversion triggers during net grid import periods. In PV-only charging mode, idle EV chargers now strictly require surplus power meeting the IEC 61851 6.0A minimum threshold before starting, preventing unintentional grid draw.
- **Chronological Dynamic Battery Arbitrage Simulation:** Upgraded the 24-hour battery arbitrage optimizer to forward state-space simulation, guaranteeing that battery charging strictly precedes peak-hour discharging while respecting virtual state of charge, round-trip efficiency, and battery cell protection.
- **Multi-Charger Dynamic Load Balancing Step-Down:** Enhanced electrical main breaker defense by distributing fuse headroom reductions across multiple active chargers sequentially and pausing charging if the physical fuse limit is reached.
- **Subnet Scanner Concurrent Resolution:** Accelerated local network device discovery sweeps by executing reverse DNS lookups concurrently with bounded timeouts, drastically reducing scan latency on residential and commercial subnets.
- **Control Loop Spot Price In-Memory Caching:** Cached day-ahead spot market prices and cheapest hour indices in memory during clock rollovers, eliminating redundant disk queries during the 2-second edge control loop to protect flash storage.
- **Stacked Tariff Breakdown Component Reconciliation:** Harmonized variable price components within the retail tariff breakdown chart so that stacked spot price, supplier markup, grid operator fees, and energy taxes sum exactly to the published net consumer price.
- **Test Suite Concurrency & Race Condition Hardening:** Resolved race conditions detected under automated concurrency testing by synchronizing in-memory database state transitions, eliminating unmanaged background webhook alert routines in favor of synchronized evaluation, and hardening asynchronous cloud pairing and OCPP WebSocket session verification.

### Changed
- **Fixed Hardware Serial Number for Cloud Server Connection:** Bound the Cloud Server connection "Hardware Serial Number" permanently to the edge hardware asset tag (prefixed with `TCG-EMS-`, e.g., `TCG-EMS-83daf13d05f1adad`). Eliminated arbitrary serial number generation and replaced the generator button with a one-click clipboard copy utility, ensuring immutable hardware identity lockstep with central fleet management.
- **Comprehensive UI/UX Theme & Accessibility Overhaul (WCAG AA Compliance):** Modernized theme management with an anti-FOUC initialization script and semantic Light/Dark mode color tokens across all 24 UI views, settings tabs, modals, and hardware configuration forms. Enhanced typography and border contrast ratios (>4.5:1 for typography, >3:1 for borders) across both Light mode and Dark mode, with reactive chart theme adaptation across the Dashboard, Mobile Dashboard, Power Flow telemetry modals, and 24-hour Tariff Visualizer.
- **Updated System Directives & Operating Protocols:** Established strict operating standards across the project, codifying intellectual property protection, automated documentation and printable PDF manual synchronization, and repository hygiene checks.

### Added
- **Comprehensive Hardware & Energy Situation Matrix Validation Suite:** Introduced an automated scenario validation suite covering all permutations of hardware classes (Grid Meters, Solis & Enerlution Solar Inverters, Home Battery Storage Systems, Raedian EV Wallboxes, Smart Relays, and Multi-EV Fleet Clusters) across zero-solar standby, sub-6A low solar rejection, 1-phase solar modulation, 3-phase solar surplus sinking, closed-loop export damping, battery hold vs force-charging, Flanders capacity peak shaving, per-phase main breaker overload defense, negative spot price curtailment, and multi-bay DLB priority allocation.
- **Automated Physical Invariant, Digital Twin & Edge Scenario Test Suite:** Introduced an automated QA and simulation suite for the edge optimization engine:
  - *Mathematical & Invariant Verification:* Strict multi-timestep validation of Kirchhoff’s Current and Power Conservation Laws across all connection nodes, per-phase current balancing (L1, L2, L3), neutral conductor current safety calculation, 15-minute kwartierpiek rolling window projections, and numerical precision validation for floating-point energy accumulators ($kWh$).
  - *Configuration Validation & Dependency Checks:* Defensive validation rules asserting parameter boundaries, physical fuse headroom ceilings, mutual exclusion rules (pure PV vs forced schedule charging vs zero feed-in limiting, dynamic price arbitrage vs self-consumption, single-phase grid vs 3-phase switching), and automatic detection of non-physical inputs.
  - *Realistic Digital Twin Emulation:* Upgraded the demo device coordination engine with physical equipment emulation, including hardware slew-rate ramping (e.g., 2.0 A/s for EVSEs, 2000 W/s for battery systems), IEC 61851 discrete step floors (preventing non-compliant sub-6A charging), battery Constant-Voltage (CV) and low-SoC thermal derating tapering, EN 50549-1 over-voltage $P(U)$ droop curtailment, and deterministic virtual simulation time advancement.
  - *Scenario Fixture Catalog (24-Hour Datasets):* Packaged realistic 24-hour JSON test profiles covering High Solar Summer Days with negative midday prices, Winter Days with heat pump cycling and evening price spikes, Cloud Transient Stress Days testing DLB damping and phase stability, and Grid Overload Stress Days testing sequential load shedding and breaker trip defense.
- **Realistic Demo Devices & Testing Simulation Engine:** Introduced full-featured, zero-hardware Demo device templates across all five primary energy management categories:
  - *Smart Meter:* Simulates realistic domestic baseline power demands, diurnal usage peaks (morning and evening cooking spikes), asymmetrical 3-phase currents and voltages (230V ±2V), cumulative import/export counters, gas consumption ($m^3$), and Flanders capacity tariff 15-minute rolling peaks. Automatically balances net grid exchange based on live simulated solar generation, battery storage flow, and EV charging.
  - *Solar PV Inverter (Enerlution):* Generates a realistic diurnal bell curve modeled on solar zenith and time of day, augmented with atmospheric cloud passage fluctuations. Responds dynamically to active power curtailment limits dispatched by Flanders peak shaving and Fluvius IEC 60870-5-104 telecontrol commands.
  - *Battery Energy Storage (Enerlution BESS & Hybrid):* Models true-to-life State of Charge (SoC) integration ($dE/dt = P \cdot \eta$) with a 10% reserve floor and 100% capacity ceiling. Dynamically sinks excess solar power in autonomous Eco mode, covers domestic deficits, and responds to forced price-threshold charging and discharging setpoints.
  - *Smart EV Wallbox (RAEDIAN):* Simulates vehicle plugged-in charging sessions responsive to dynamic current limits (6A–32A) and automated 1-phase/3-phase switching with realistic electrical jitter and session energy accumulation. Fully compatible with EV Fleet cluster dynamic load balancing (DLB).
  - *Smart Relay & Heat Pump:* Simulates heat pump compressor power consumption (~2.1 kW when active, ~3 W standby), with responsive thermostat temperature tracking and automation rule triggering.
  - *1-Click Quick Add Demo Kit:* Added an installer and testing shortcut in Device Management to immediately provision or clear a coordinated 4-device home energy setup (Smart Meter, Solar Inverter, Battery Storage, and EV Wallbox) with zero network configuration.
- **Official EV Fleet Cluster & Dynamic Load Balancing (DLB) Field Manual (HTML & Printable Vector PDF):** Published a comprehensive, carrier-grade 8-page field engineering and operator manual (`manuals/gems-fleet-dlb-manual.pdf` and `manuals/gems-fleet-dlb-manual.html`) covering multi-bay EV charging cluster management. Details autonomous 1-second edge dynamic load balancing (DLB) mathematics, main fuse headroom defense, real-time baseline load subtraction, IEC 61851 6.0A minimum pilot current enforcement, asymmetric 3-phase load protection, operational balancing modes (`Equal Share`, `Priority Queue` with VIP prioritization, and `Solar First` surplus harvesting), the Straight-Through OCPP Smart Forwarder (Proxy) with autonomous DLB profile arbitration for external CPO billing platforms and employer reimbursement, Zero-Touch Auto-Onboarding, and multi-bay Fleet Cockpit operation. Features Raedian as the primary reference EV charging hardware platform.
- **Straight-Through OCPP Smart Forwarder (Proxy) for External Billing & Dynamic Load Balancing:** Added a bidirectional straight-through OCPP proxy engine enabling charging stations (such as Raedian and other OCPP 1.6-J / 2.0.1 wallboxes) to connect directly to external CPO billing platforms and employer reimbursement services for driver RFID authorization and transaction accounting. GEMS transparently pipelines all OCPP messages to the upstream server while simultaneously snooping real-time meter values, socket status notifications, and transaction events to execute autonomous 1-second Dynamic Load Balancing (DLB). Safely arbitrates upstream charging profiles by capping external setpoints to local physical fuse limits and solar surplus headroom. Complete outage autonomy—if upstream cloud connectivity drops, local edge load balancing continues uninterrupted to protect site electrical infrastructure. Configurable with upstream WebSocket URL templating (`{chargePointId}`) and optional HTTP authorization headers via both local edge UI and central cloud fleet management.
- **Autonomous EV Fleet Cluster & Dynamic Load Balancing (DLB):** Added complete multi-station fleet management supporting clusters of up to 32 charging bays (expandable to 64 on Raspberry Pi 5) under a shared electrical ceiling. Features autonomous edge computing with a 1-second dynamic load balancing cycle that remains fully operational during cloud or internet outages. Includes three operating strategies (`Equal Share` for balanced charging across all bays, `Priority Queue` with VIP prioritization, and `Solar First` to channel surplus photovoltaic power into designated bays), zero-touch auto-onboarding for OCPP 1.6 / 2.0.1 chargers (with Raedian as primary reference template), individual bay priority and mode controls, and a dedicated multi-bay Fleet Cockpit view with real-time per-phase electrical balance monitoring.
- **Official Supported Hardware & Devices Compatibility Reference Manual (HTML & Vector PDF):** Published an exhaustive, publication-grade 53-page field reference manual (`manuals/gems-supported-hardware-manual.pdf` and `manuals/gems-supported-hardware-manual.html`) covering all 140 native hardware templates supported by GEMS across five core categories (32 Solar & Hybrid Inverters, 13 Dedicated Battery Energy Storage Systems, 53 EV Charging Stations & Wallboxes, 36 Grid Smart Meters & Energy Analyzers, and 6 Smart Relays & Actuators). For every hardware template, the manual details exact communication protocols and connection setup, real-time telemetry read out (instantaneous power, per-phase currents, voltages, battery SoC, cumulative energy, and quarter-hour peak demand registers), controllable setpoints (dynamic current throttling from 6A to 32A, automated 1-phase/3-phase switching, active solar curtailment limits, forced battery charge/discharge setpoints, and relay contact states), and real-world closed-loop automation roles (Eco Mode solar surplus tracking, Flanders capacity tariff peak shaving and dynamic adaptive ceiling, Netherlands zero-export compliance, dynamic day-ahead spot market arbitrage, and main fuse protection). Features Raedian (flagship EVSE) and Enerlution (flagship hybrid inverters/BESS) as primary reference platforms.
- **Comprehensive Beginner-Friendly Installer & User Manuals (HTML & Vector PDF):** Completely overhauled and massively expanded the official GEMS Installer and User manuals (`manuals/gems-installer-manual.pdf` and `manuals/gems-user-manual.pdf`), writing in clear, non-technical language to explain every screen, every metric, every setting, and every trade-off. Features dedicated decision matrices ("When to Choose This Option"), recommended defaults, and common pitfalls for all 140 hardware templates, grid limits, multi-phase systems (Single Phase, 3-Phase 400V, and Belgian 3-Phase 230V Delta), the 5 energy contract wizards, Flanders capacity peak shaving math, Flemish GSC €90–€450 protection, and compressor anti-short-cycling timers.
- **Dedicated Grid Operator Smart Meter & DIY P1 Cable Manual:** Published a comprehensive standalone field manual (`manuals/gems-p1-meter-manual.pdf`, `manuals/p1-meter.html`, and `docs/p1_port_manual.md`) covering smart meter integration (Fluvius, DSMR 5.0.2, and e-MUCS v1.4). Includes complete bill of materials, RJ12 vs RJ11 telephone cable pinouts, electrical signal inversion physics (open-collector logic), hardware transistor inverter schematics (BC547 NPN), software FTDI EEPROM inversion, step-by-step DIY cable assembly, multimeter verification procedures, Fluvius customer portal port activation, and one-click GEMS onboarding.
- **Complete Documentation, UI Screenshot & Vector PDF Manual Refresh (v9.15.1):** Refreshed all 22 high-resolution UI screenshots across all views to showcase primary reference hardware (RAEDIAN NEO smart wallbox and Enerlution L3–L12 hybrid inverter/BESS), reflecting system release `v9.15.1-release`. Synchronized all 5 official printable vector PDF manuals (`gems-installer-manual.pdf`, `gems-user-manual.pdf`, `gems-server-connection-manual.pdf`, `gems-p1-meter-manual.pdf`, and `gems-supported-hardware-manual.pdf`), documentation hub pages, and README with the full 140-template hardware matrix across all 5 device classes.
- **Dynamic Spot Price Automation Rules for Smart Relays:** Expanded the Smart Relays automation rule builder to support dynamic spot market price triggers (`Spot Price Below Threshold` and `Negative Spot Price Active`). Homeowners and installers can configure automated load switching for immersion heaters, heat pump booster contacts, or pool heaters to turn on when day-ahead market spot prices turn negative or drop below a custom €/kWh ceiling, taking full advantage of low and negative tariff intervals.
- **Independent Multi-Charger Control & Historical Telemetry:** Enhanced the interactive Power Flow dashboard to support independent management for installations with multiple EV chargers or dual-socket charging stations. Homeowners and installers can select individual wallboxes to inspect dedicated historical power curves, monitor real-time charging wattage, independently toggle operating modes (`Off`, `Eco`, and `Fast`), and apply settings across all chargers simultaneously with one click.
- **Belgian Elia Green Energy Sync Boost:** Introduced an automated charging boost engine driven by the Belgian Transmission System Operator (Elia) Open Data public API. When national Belgian renewable power generation (wind and solar) exceeds a user-configured threshold (e.g. 65%), connected EV chargers and home batteries automatically receive a clean energy charging boost to absorb green national surplus, while strictly respecting domestic main fuse and capacity peak shaving limits. Displays transparent controller decision explanations on the dashboard when active.
- **Fluvius Telecontrole via IEC 60870-5-104 (IEC 104):** Integrated an embedded IEC 60870-5-104 controlled station server for Belgian grid compliance (Synergrid C10/11 and Fluvius telecontrole requirements). The EMS automatically responds to remote curtailment setpoints (kW and percentage limits) and emergency plant disconnect/trip signals, while streaming cyclic telemetry (active power, reactive power, and voltage) back to the distribution grid operator. Includes an installer testing suite in the UI to verify telecontrol compliance during commissioning.
- **Rule-Based Battery Cost Optimization Engine:** Added a dedicated rule-based battery management engine with customizable priority rules. Installers and homeowners can configure targeted charge, discharge, hold, and self-consumption behaviors triggered by dynamic electricity price thresholds, time-of-day schedules, days of the week, and battery state-of-charge (SoC) limits. Includes one-click presets for negative price absorption, evening peak arbitrage, low-tariff night pre-charging, and weekend solar preservation.
- **Clearer Scheduler Explanations & Real-Time Decision Card:** Added a dedicated Controller Decisions & Constraints card to the dashboard that provides clear, plain-language explanations of why specific setpoints and power allocations are applied. Displays active constraints (such as capacity peak ceilings, price-floor triggers, or rule overrides) and setpoint summaries across all device categories (Battery, Solar Inverter, EV Charger, Smart Relays, and Grid).
- **Flexible Energy Contract Wizards & Visual Formula Builder:** Completely redesigned the energy contract configurator with country- and currency-filtered setup wizards and an interactive drag-and-drop formula builder:
  - *Fixed / Variable Wizard:* Easily configure fixed consumption (peak/off-peak) and solar feed-in tariffs across any currency.
  - *Advanced Dynamic Wizard:* Visually build custom dynamic pricing formulas using drag-and-drop tokens (Market Spot Price, Volume Multiplier, Supplier Markup, DNO Taxes, Base Fee, and VAT) with direct linking to day-ahead market spot sources (EPEX Spot BE, NL, DE/LU, and EnergyZero) and support for extra time-of-day and day-of-week rules.
  - *Dynamic-BE Wizard:* Select residential or commercial Belgian dynamic contracts by supplier and closing date, with automatic formula parameter pre-filling.
  - *Flex-BE Wizard:* Configure Belgian flex contracts indexed to the monthly average EPEX price (`EPEX_M`) with separate peak, off-peak, and super-dal time slots and automated overnight battery charging.
  - *Dynamic-NL Wizard:* Configure Dutch dynamic contracts by selecting popular energy suppliers, with automatic calculation of official Dutch *Energiebelasting*, ODE, and solar feed-in deductions (*terugleverkosten*).
- **Hourly Energy Rollup Engine:** Implemented a continuous hourly energy rollup database engine (`hourly_energy_rollups`). Historical energy consumption and generation data older than 90 days is now calculated from hourly rollup records, ensuring 100% accurate energy sums in historical dashboards and exported energy reports without downsampling distortion.
- **Belgian Grid Green Energy Share (Elia Open Data):** Ingested live Belgian national renewable energy share metrics directly from Elia Open Data (solar generation, wind generation, and total national grid load). Displays an interactive Belgian Green Energy Badge and generation breakdown on the dashboard for Belgian installations and streams live national renewable metrics to cloud fleet management.
- **Relay Automation Rule Builder:** Added a dedicated Automation Rules interface to the Smart Relays management tab. Homeowners and installers can configure automated load switching for heat pump SG-Ready contacts, pool pumps, and immersion heaters based on solar surplus or grid import thresholds, complete with compressor short-cycling protection (minimum run time and minimum off time timers).
- **Advanced Battery Arbitrage & Strategy UI Controls:** Added dedicated user interface controls to the Strategy Settings tab for battery grid charging strategies (predictive 24h forecast, spot price threshold, Engie Super-Dal night charging, and hybrid mode), grid charge price ceilings, grid discharge price floors, battery cell wear cost protection (€/kWh), and 24h solar forecast toggle.
- **Smart EV Charging Optimization Controls:** Added a configurable cheapest spot price hours selector (0–8 hours) in the Strategy Settings tab, automatically prioritizing EV charging during the day's lowest electricity tariff intervals.
- **Super-Dal Night Window & Home Baseline Load Controls:** Exposed user configuration controls for Engie Flextime super-off-peak charging (target battery SoC by 07:00 AM) and baseline household load (Watts) for enhanced predictive solar self-consumption simulation.
- **Multi-Channel Alert Webhooks:** Added automatic payload formatting for Discord, Telegram, and Slack webhook destinations to support real-time threshold and system alerts.
- **Remote Cloud Operating Mode & Battery Control:** Added handlers for `SET_BATTERY_MODE` and `SET_OPERATING_MODE` remote commands dispatched from GRID-EMS-SERVER, enabling installers to adjust edge operating modes and battery policies remotely.
- **Hardware Diagnostic Probe & Cloud Superadmin Dispatch:** Added an integrated device diagnostic probing engine directly to the Device Management interface. Installers and homeowners can trigger on-demand live diagnostic probes on any configured inverter, battery, EV charger, smart meter, or relay to test TCP socket reachability, measure network latency, verify active poller cycle execution, inspect live decoded telemetry metrics, and view chronological timestamped diagnostic trace logs.
- **One-Click Diagnostic Submission to GRID-EMS-SERVER:** Introduced a secure, direct diagnostic submission channel from the edge unit to the central cloud platform. If a template encounters register offsets or communication errors, users can package probe findings and observations and dispatch them directly to central engineering for analysis and template correction.
- **Central Cloud Fleet Command Synchronization (`GRID-EMS-SERVER`):** Added native execution support for remote site configuration updates (`UPDATE_SETTINGS`), on-demand subnet hardware discovery (`TRIGGER_NETWORK_SCAN`), immediate telemetry forcing (`FORCE_TELEMETRY`), and capacity peak optimization evaluation triggered from the central management platform. Discovered hardware devices from subnet sweeps are now automatically reported back to the cloud console.
- **Expanded Native Hardware Ecosystem (140 Templates Across All Major European Brands):** Added 39 new out-of-the-box hardware device templates across residential and commercial energy storage, hybrid inverters, smart meters, EV chargers, and SG-Ready heat pumps:
  - *Solar & Hybrid Inverters (8 new models, 32 total):* Added native Modbus SunSpec and Modbus TCP support for ABB / Fimer (`abb_fimer_inverter`), Autarco SX/MX/LX (`autarco_inverter`), Chisage ESS (`chisage_ess`), Delta Electronics (`delta_inverter`), HYXiPOWER (`hyxipower_inverter`), KSTAR BluE (`kstar_inverter`), Solinteg Integ M (`solinteg_inverter`), and Solplanet / AISWEI (`solplanet_inverter`).
  - *Dedicated Battery Energy Storage Systems (10 new models, 13 total):* Added native support for Duracell Energy (`duracell_energy`), Dyness Battery Systems (`dyness_battery`), Elecnova Commercial & Industrial BESS (`elecnova_bess`), Goneo Residential Storage (`goneo_storage`), Mastervolt MLI Ultra & CZone (`mastervolt_storage`), Power Sonic C&I ESS (`powersonic_bess`), Poweroad Storage (`poweroad_storage`), Pylontech US & Force Series (`pylontech_storage`), Socomec SUNSYS BESS (`socomec_bess`), and Sunwoda AtSmart Storage (`sunwoda_energy`).
  - *Electric Vehicle Chargers & Wallboxes (7 new models, 53 total):* Added native OCPP, Modbus TCP, and REST integrations for Volt Time Source (`volttime_source`), SolaX Smart EV Charger (`solax_evcharger`), Teltonika TeltoCharge (`teltonika_teltocharge`), Wallbox Pulsar Plus / Commander local OCPP (`wallbox_ocpp`), Kempower C/S-Series fast chargers (`kempower_charger`), MyEnergi Zappi local API (`myenergi_zappi`), and Generic Local REST EVSE Gateway (`generic_rest_evse`).
  - *Grid Smart Meters & Energy Analyzers (10 new models, 36 total):* Added native Modbus RTU/TCP and REST integrations for Chint DTSU666 (`chint_dtsu666`), Accuenergy Acuvim/AcuRev (`accuenergy_meter`), Algodue UPM209/309 (`algodue_meter`), Hager ECM/ECR (`hager_meter`), Janitza UMG Power Analyzers (`janitza_umg`), Kamstrup meters (`kamstrup_meter`), Landis+Gyr industrial meters (`landisgyr_meter`), Phoenix Contact EMpro (`phoenix_empro`), Weidmüller Energy Meters (`weidmuller_meter`), and YouLess LS120 P1/pulse meters (`youless_ls120`).
  - *Smart Relays & SG-Ready Actuators (4 new models, 6 total):* Added SG-Ready Heat Pump Boost (`sgready_heatpump`), Shelly Plus 1 / Pro 1 dry contact relay (`shelly_plus_1`), Shelly Plus 2PM / Pro 2PM dual-channel meter/relay (`shelly_plus_2pm`), and Modbus Digital I/O relay module (`modbus_relay`).
- **Comprehensive Hardware Integration Reference (`Supported_devices.md`):** Updated the canonical hardware reference with full documentation and detailed technical specifications for all 140 native templates.

### Changed
- **EV Fleet Cluster & DLB Rebranded as Optional Module with Dynamic Sidebar:** Redesigned the EV Fleet Cluster and Dynamic Load Balancing (DLB) capabilities into an optional, modular extension. For standard residential installations with 1 or 2 EV chargers, the module remains deactivated and hidden from the main sidebar by default, keeping the EMS navigation uncluttered and focused on domestic solar self-consumption and peak shaving. Installers and commercial site operators can activate the module on demand under **Settings → Devices**, dynamically revealing the EV Fleet cockpit in the sidebar, unlocking multi-station cluster limits, VIP priority arbitration queues, zero-touch onboarding, and the straight-through OCPP proxy forwarder. Direct URL hash navigation to `/#fleet` automatically redirects to the main dashboard when the module is deactivated.
- **Brand Guidelines & System Directives Harmonization:** Aligned system guidelines, technical documentation, and user manuals with native brand directives. Enforced vendor-neutral terminology for external charge point operators and employer billing coexistence, established Raedian and Enerlution as primary reference hardware for UI illustrations, and reinforced programmatic edge-to-cloud bidirectional synchronization standards between GRID-EMS and GRID-EMS-SERVER.
- **In-Memory Caching for Control Loop Performance:** Implemented thread-safe in-memory caching for site settings and relay automation rules. Eliminates over 129,000 redundant SQLite queries per day on the Raspberry Pi during the 2-second control loop, significantly reducing CPU wakeups and SD card flash wear.
- **Dynamic Price Cache Invalidation:** Connected site settings updates to immediate strategy pricing and tariff cache invalidation, ensuring changes to tariffs, markups, or thresholds take effect instantly rather than waiting for hourly boundaries.
- **Generic Reference Hardware Specifications:** Updated documentation, deployment manuals, and interactive troubleshooting guides to use vendor-neutral, generic hardware specifications (standard Raspberry Pi 5 platform, standard M.2 NVMe PCIe base, and high-speed NVMe storage) and removed store-specific commercial links, providing open hardware guidance for homeowners and installers.

### Fixed
- **Dynamic Load Balancing Hardware Command Dispatch:** Resolved an issue in fleet charging mode where dynamic load balancing (DLB) setpoints were recorded in memory but bypassed physical command dispatch to connected hardware controllers. Setpoints are now reliably transmitted to all physical wallboxes while maintaining seamless synchronization with external OCPP endpoints.
- **Dynamic Forecast Battery Arbitrage Profitability:** Updated the predictive battery schedule calculation to strictly account for 85% round-trip conversion efficiency losses and configured battery cell degradation wear costs before scheduling grid discharge, ensuring battery energy is only discharged when wholesale price spreads guarantee net financial profit.
- **EV Charger Configured Maximum Current Scaling:** Replaced fixed 16A limits in EV charging intent logic, solar excess sinking, Flanders ramp-up, and Netherlands export absorption with the device's configured maximum rated current (up to 32A), allowing high-capacity chargers to charge at their full rated speed.
- **Flanders Peak Shaving Control Loop Smoothing:** Clamped the quarter-hour peak excess amplification factor to 10x, eliminating extreme over-correction and sudden setpoint drops in the final seconds of each 15-minute capacity tariff window.
- **Dynamic Tariff Date Rollover Cache Invalidation:** Enhanced the strategy pricing cache to detect midnight day rollovers in addition to hourly boundaries, ensuring energy prices immediately refresh at 00:00 without delay.
- **Timezone Consistency Across Strategy Engine:** Standardized timezone handling across all scheduling routines to consistently use the installation's configured site timezone.
- **Solar Forecasting Timezone Precision:** Explicitly aligned Open-Meteo solar forecast requests with UTC time coordinates, ensuring hourly solar generation projections precisely match local time curves.
- **Elia National Wind Generation Summation:** Refined the Belgian transmission grid wind generation dataset ingestion to group records by timestamp, preventing duplicate segment summation when generation records update asynchronously.
- **Engie Flextime Weekend Super-Off-Peak Tariff:** Applied super-off-peak (super-dal, 01:00–07:00) markups to weekends for Engie Flextime and Drive contracts, ensuring accurate energy cost calculations 7 days a week.
- **Database Startup Integrity Verification:** Added automated SQLite integrity validation on startup to detect filesystem anomalies early.
- **Notification Webhook Rate Limiting & Deduplication:** Added a 60-second cooldown per distinct alert message in the webhook notification system, preventing notification floods during intermittent network or hardware events.
- **Event Bus Telemetry Reliability:** Expanded internal state broadcast channel buffers to prevent telemetry packet drops during momentary consumer latency.
- **P1 Smart Meter Monthly Peak Telemetry & Adaptive Peak Shaving:** Resolved an issue where running 15-minute average power (OBIS code `1-0:1.4.0`) could be confused with the official Fluvius maximum monthly peak active demand (OBIS code `1-0:1.6.0`). The P1 meter integration now independently decodes the authoritative monthly peak alongside its official fiscal timestamp, preventing false peak threshold adjustments and ensuring the Flanders adaptive ceiling matches utility billing records.
- **Three-Phase EV Charging Power Modulation:** Corrected power modulation scaling for three-phase EV chargers in both peak shaving throttle and solar excess sinking modes. The controller now scales charging setpoints using the charger's active phase mode (690 W/A across three phases vs 230 W/A on single phase), eliminating setpoint overshooting and oscillation during dynamic solar tracking and capacity throttling.
- **Home Battery Power Evaluation & Inverter Register Protection:** Fixed battery charging power polarity evaluation under capacity peak shaving so battery charging is correctly treated as household consumption rather than generating surplus. In addition, battery power setpoints are now constrained to safe physical limits (up to 30 kW), eliminating register value overflow when interfacing with 16-bit Modbus battery storage systems.
- **Solar Forecasting Proportional Capacity Scaling:** Calibrated the solar irradiance forecasting engine to scale projected solar generation according to the system's actual installed PV array peak capacity (kWp), replacing fixed 5 kW nominal calculations with installation-specific generation curves.
- **Elia National Renewable Energy Dataset Aggregation:** Refined public data query parameters for Elia Belgian national wind and solar production datasets to ensure accurate aggregation across national transmission zones and eliminate duplicate generation readings.
- **Multi-Inverter Proportional Solar Curtailment:** Implemented proportional power limit distribution for installations with multiple PV inverters during negative spot price curtailment in the Netherlands mode. Each inverter's export ceiling is now scaled proportionally based on its rated AC capacity relative to total array size, ensuring balanced thermal loading across inverters.
- **Dutch Dynamic Energy Contract Feed-in Calculation:** Corrected dynamic injection tariff calculations for Dutch energy contracts by aligning the formula strictly with wholesale day-ahead spot prices and contract volume multipliers, preventing foreign supplier markup constants from affecting solar feed-in compensation.
- **Multi-Device History Power Aggregation:** Corrected historical power queries across installations with multiple inverters, dual-socket EV chargers, or multiple batteries using a two-stage SQL aggregation query, preventing historical power totals from being averaged or divided by the device count.
- **Non-Blocking Solar Forecast Ingestion:** Added strict 3-second HTTP client timeouts and in-memory forecast caching for Open-Meteo solar forecast requests, preventing network delays from blocking the primary 2-second control loop.
- **EnergyZero Bidding Zone Isolation:** Guarded dynamic tariff fallback ingestion so Dutch EnergyZero spot prices are strictly prevented from contaminating Belgian bidding zone (`BE`) price profiles.
- **EV Charger Category Synchronization in Cloud Engine:** Corrected device category filtering in the cloud management module so all wallbox and EV charging station templates (including RAEDIAN, Alfen, Easee, and Zaptec) respond reliably to remote charging mode commands and accurately aggregate daily charging energy totals.
- **Subnet Discovery Resource Safety:** Hardened the local network sweep to strictly bound IP iteration to a standard local subnet limit and utilize a bounded concurrent worker pool, preventing excessive system resource utilization on complex home networks.
- **Backend Build Compilation & History Query Dependencies:** Resolved missing standard library imports (`strconv` in device state history filtering and `fmt` in automated regression tests), restoring clean native Go compilation and test suite execution.
- **Release Changelog Automation & Synchronization:** Resolved an issue where release entries remained unmigrated in public release documentation by implementing automated version promotion and release notes generation in the release pipeline.

---

## [v9.7.1] - 2026-09-10

### Fixed
- **RAEDIAN Gemini Phase Current Measurement:** Corrected an issue where RAEDIAN Gemini dual-socket phase 3 current aggregation referenced an invalid connector field, restoring accurate combined phase current calculations and build stability.

---

## [v9.7.0] - 2026-09-10

### Changed
- **RAEDIAN Charger Modbus Protocol V0.7 Support:** Updated the RAEDIAN NEO, NEX, and Gemini AC Wallbox templates to match the latest Modbus protocol specification. RAEDIAN Gemini dual chargers now support continuous 0–64A dynamic current modulation for optimal solar self-consumption, replacing stepped presets and automatically balancing current across both sockets.
- **Single-Read Telemetry Batching for RAEDIAN Chargers:** Optimized Modbus communication for RAEDIAN chargers to retrieve all 3-phase currents, voltages, power, energy, session statuses, and error codes in a single request, reducing network latency and bus traffic.

### Fixed
- **RAEDIAN NEO / NEX Charge Session Control:** Corrected the Modbus control registers used for start, stop, and current limiting on RAEDIAN NEO and NEX wallboxes to align with official protocol registers, restoring reliable automated pausing and dynamic solar current adjustments.

---

## [v9.6.1] - 2026-09-10

### Added
- **Release Repository Changelog Synchronization:** Synchronized system changelogs directly to the public release repository and attached them to GitHub release packages, ensuring installers and users can inspect complete version history from the documentation and release hub.

### Fixed
- **Changelog Staging in Release Pipeline:** Resolved an issue where `CHANGELOG.md` was inadvertently omitted during release repository synchronization, ensuring release notes are always published alongside documentation updates.

---

## [v9.6.0] - 2026-09-10

### Added
- **Continuous Automated Releases:** Enabled automated releases on every push to `main` with semantic versioning. Changes are automatically categorized based on update impact (patch for fixes, minor for new features, major for breaking changes), generating ready-to-use Debian packages, Raspberry Pi OS images, and updated manuals.

---

## [v9.5.1] - 2026-09-09

### Changed
- **System Branding:** Updated all system references and user interface components to New Energy Grid branding for consistent visual identity.
- **Documentation Build Reliability:** Enhanced automated PDF manual generation timeout thresholds to ensure complete documentation packaging during release builds.

---

## [v9.5.0] - 2026-09-07

### Added
- **Central Cloud Platform Integration:** Added secure outbound synchronization to the central cloud management platform (`ems.newenergygrid.com`), enabling high-frequency telemetry reporting, remote operating mode adjustments, and fleet management without requiring open inbound router ports.
- **Remote Dispatch Support:** Added real-time remote commands for operating strategy adjustments, battery charge/discharge mode overrides, dynamic EV charger throttling, and smart relay toggling.

### Changed
- **Cloud Infrastructure Endpoints:** Updated the default cloud synchronization service URL to `ems.newenergygrid.com` across the application backend and user interface.
- **Installer & User Documentation:** Comprehensive updates to the Installer, User, and Server Connection manuals covering central cloud management and remote monitoring.

---

## [v9.4.2] - 2026-09-04

### Added
- **Release Synchronization Automation:** Introduced an automated release synchronization pipeline to mirror manuals, documentation, and user guides to the public release repository.

### Changed
- **Prioritized Modbus TCP EV Charging:** Prioritized direct Modbus TCP communication for EV chargers over OCPP where supported. This allows instantaneous sub-second current throttling (6A–32A) for peak shaving while keeping the charger simultaneously connected to commercial split-billing and cloud charge-point operators (CPO) over OCPP.
- **Manual Layouts:** Refreshed visual layouts, hardware connection diagrams, and troubleshooting steps in the downloadable PDF manuals.

---

## [v9.4.1] - 2026-09-03

### Added
- **Automated PDF Manual Generation:** Integrated automated PDF manual generation into build workflows, producing downloadable PDF manuals directly accessible from the documentation hub.
- **Green Certificate Value Protection (GSC):** Added support for Flemish Groenestroomcertificaten (GSC) guaranteed minimum price tiers (€90, €210, €230, €250, €270, €330, €350, €450/MWh) into solar export logic, preventing premature solar inverter curtailment during negative spot pricing hours.

### Changed
- **System User & Service Standardization:** Standardized the local system user and background service name to `gems` and `gems.service` across system configurations, permissions, and service scripts.
- **Maintenance Cleanup:** Cleaned up unused legacy service definitions and development scripts to streamline Raspberry Pi system overhead.

---

## [v9.4.0] - 2026-09-02

### Added
- **Brussels Region Tariff Support:** Added native support for Brussels distribution network operator tariffs (SIBELGA), completing coverage across all three Belgian regions (Flanders, Wallonia, Brussels).
- **Multi-Battery Power Aggregation:** Improved multi-inverter and multi-battery telemetry aggregation to accurately compute combined state-of-charge (SoC) and net charging power.

### Changed
- **Configuration Engine:** Centralized system settings retrieval to reduce backend query overhead and accelerate UI navigation response times.

---

## [v9.3.5] - 2026-08-30

### Changed
- **Mobile-Responsive Dashboard:** Refactored the live interactive PowerFlow dashboard layout to automatically adapt smoothly to smartphones, tablets, and small screen sizes.
- **System Terminology:** Standardized naming conventions and visual references throughout system settings and user guides.

---

## [v9.3.0] - 2026-08-28

### Added
- **24-Hour Dynamic Tariff Visualizer:** Introduced an interactive 24-hour tariff visualizer displaying wholesale EPEX day-ahead spot prices, supplier markups, network tariffs, taxes, 6% VAT, and dynamic injection compensation curves.
- **Flanders Monthly Peak Tracking & Smart Adaptive Ceiling:** Added 15-minute rolling average grid import tracking in SQLite with an adaptive ceiling that automatically aligns with the current month's recorded peak, allowing maximum EV charging speed without increasing capacity tariff bills.
- **Dynamic Energy Contract Presets:** Added pre-configured calculation presets for TotalEnergies Pixel Dynamic, Mega Smart/Cosy Dynamic, and related regional dynamic contracts.

### Changed
- **System Proposals & Architecture:** Updated technical roadmap and architecture documentation to detail market integration models and peak shaving workflows.

---

## [v9.2.0] - 2026-08-28

### Added
- **Public Release Repository Support:** Migrated software updates and OTA delivery lookup to the dedicated public release repository (`GRID-EMS-RELEASE`), facilitating frictionless system updates directly through the UI.

---

## [v9.1.6] - 2026-08-27

### Fixed
- **Debian Package Scripts:** Corrected script interpreter paths in installation packages to ensure clean installation and upgrade execution on Debian and Raspberry Pi OS.

---

## [v9.1.5] - 2026-08-27

### Changed
- **Project Rebranding:** Rebranded the platform to GEMS (Grid Energy Management System) across backend services, frontend user interface, and build configurations.

---

## [v9.1.0] - 2026-08-27

### Added
- **Expanded Hardware Templates:** Expanded native hardware support to over 90 pre-configured templates covering solar inverters (Huawei, SMA, Solis, Enerlution, Sungrow, GoodWe, SolarEdge, Victron), batteries, smart meters (P1 & Modbus), and smart relays.
- **SMA Telemetry Enhancements:** Enhanced telemetry polling for SMA inverters and battery storage systems for more granular power flow diagnostics.

### Changed
- **Runtime Environment:** Upgraded Node.js build dependencies to version 24 LTS for enhanced build performance and security.

---

## [v9.0.1] - 2026-08-26

### Added
- **Diagnostic Log Level Control:** Added user-adjustable system log level control in the Logger UI, allowing users and installers to toggle between standard and debug diagnostics on demand.

---

## [v9.0.0] - 2026-08-24

### Added
- **Raspberry Pi 5 NVMe SSD Support:** Pre-configured PCIe header and NVMe boot support in custom Raspberry Pi OS images for high-speed, durable storage operation.
- **Checksum Verification:** Generated SHA256 checksums automatically for all release packages and OS images to verify download integrity.

### Changed
- **Streamlined User Interface:** Streamlined dashboard layouts, condensed navigation headers, and reduced visual clutter for faster load times and cleaner kiosk display operation.
