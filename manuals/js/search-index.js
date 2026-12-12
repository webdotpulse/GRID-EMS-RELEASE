/**
 * GEMS (New Energy Grid) Documentation Search Index
 * Provides instant client-side full-text search across all documentation pages.
 */
window.DOCS_SEARCH_INDEX = [
  // --- Overview & Hub ---
  {
    title: "Documentation Overview & Platform Highlights",
    category: "Overview",
    url: "index.html",
    snippet: "Overview of GEMS (New Energy Grid): local-first 1-second energy control, 234 hardware templates, browser-driven UI, and optional cloud portal.",
    keywords: ["overview", "platform", "local-first", "gems", "new energy grid", "introduction"]
  },
  {
    title: "GEMS Controller Lineup",
    category: "Overview",
    url: "index.html#requirements",
    snippet: "Commercial GEMS Edge Controller (Residential & SME) and GEMS Pro Fleet Controller (up to 256 OCPP / 64 Modbus EV charging stations).",
    keywords: ["controller", "gems edge", "gems pro fleet", "commercial", "residential", "ev fleet"]
  },
  {
    title: "5-Minute Quickstart & Controller Setup",
    category: "Overview",
    url: "index.html#quickstart",
    snippet: "Plug-and-play setup: connect P1/RS485 and Ethernet, plug in the supplied power adapter, and open http://ems.local.",
    keywords: ["quickstart", "getting started", "first access", "ems.local", "fast setup", "installation"]
  },
  {
    title: "Optimal Strategy Guide Per Country & Installation (PDF)",
    category: "Overview",
    url: "../docs/GRID-EMS-Strategy-Guide.pdf",
    snippet: "Visual 4-page strategy selection playbook: 10-second decision flow, Country x Contract matrix (Flanders, Wallonia, Brussels, Netherlands, Germany, Luxembourg), 6 1-Click presets, and hardware installation setups.",
    keywords: ["strategy guide", "best strategy", "country", "flanders", "wallonia", "netherlands", "germany", "installation", "1-click preset", "pdf"]
  },

  // --- Installation Manual ---
  {
    title: "RS485 & Modbus Physical Wiring Guide",
    category: "Installation",
    url: "installation.html#rs485-wiring",
    snippet: "USB-to-RS485 wiring, A/B line polarity, 120 Ohm termination resistors, cable shielding, and bus topologies.",
    keywords: ["rs485", "modbus wiring", "termination resistor", "polarity", "shielding", "twisted pair", "usb to rs485"]
  },
  {
    title: "P1 DSMR Smart Meter RJ12 Pinout",
    category: "Installation",
    url: "installation.html#p1-wiring",
    snippet: "RJ12 pinout connections (GND, RTS, RxD, VCC) for digital smart meters in Belgium (Fluvius) and the Netherlands.",
    keywords: ["p1 meter", "rj12", "pinout", "fluvius", "dsmr", "smart meter cable", "rts", "gnd"]
  },

  // --- Configuration Manual ---
  {
    title: "Site Optimization Strategies Overview",
    category: "Configuration",
    url: "configuration.html#strategy-modes",
    snippet: "Configuring strategy_mode: Eco Mode, Flanders Peak Shaving, and Netherlands Zero-Export.",
    keywords: ["strategy_mode", "eco", "flanders", "netherlands", "site optimization", "control loop"]
  },
  {
    title: "Eco Strategy (Self-Consumption Maximization)",
    category: "Configuration",
    url: "configuration.html#strategy-modes",
    snippet: "Prioritizing solar excess for home battery charging, EV charging, and domestic hot water heating.",
    keywords: ["eco mode", "self consumption", "solar excess", "green charging", "surplus"]
  },
  {
    title: "Flanders Peak Shaving (Capaciteitstarief)",
    category: "Configuration",
    url: "configuration.html#flanders-peak-shaving",
    snippet: "15-minute rolling average capacity tariff peak shaving, capacity_peak_limit_kw, peak_shaving_buffer_w, and EV throttling.",
    keywords: ["flanders", "peak shaving", "capaciteitstarief", "capacity_peak_limit_kw", "15-minute peak", "obis 1.6.0", "throttling"]
  },
  {
    title: "Netherlands Zero-Export & Active Curtailment",
    category: "Configuration",
    url: "configuration.html#active-curtailment",
    snippet: "Preventing grid feed-in penalties, active_inverter_curtailment, and min_profitable_export_price dynamic spot thresholding.",
    keywords: ["netherlands", "zero export", "smart saldering", "curtailment", "min_profitable_export_price", "negative prices"]
  },
  {
    title: "Day-Ahead EPEX Spot Price Arbitrage",
    category: "Configuration",
    url: "configuration.html#battery-arbitrage",
    snippet: "Dynamic battery charging based on spot prices, force_charge_below_euro, force_discharge_above_euro, and degradation wear modeling.",
    keywords: ["epex", "day-ahead", "spot prices", "arbitrage", "battery degradation", "wear cost", "force_charge_below_euro"]
  },
  {
    title: "German Market Compliance: §14a EnWG, Solarspitzengesetz & VDE-AR-N 4105",
    category: "Configuration",
    url: "configuration.html#germany-enwg-eeg",
    snippet: "BNetzA BK6-22-300 EMS-Steuerung (4.2 kW + GZF + local PV surplus + SG-Ready State 1), §9 EEG 60% export cap, §51 EEG negative-spot zero-remuneration curtailment, VDE-AR-N 4105 Schieflast (<= 4.6 kVA / 20 A), and Dynamic-DE (19% MwSt + §14a Modul 3 NT/ST/HT).",
    keywords: ["germany", "14a enwg", "bk6-22-300", "ems-steuerung", "steuve", "gzf", "solarspitzengesetz", "60% cap", "51 eeg", "schieflast", "vde-ar-n 4105", "dynamic-de", "modul 3", "netzentgelte", "fnn_steuerbox"]
  },
  {
    title: "German mME / iMSys Optical SML/D0 USB IR Read-Head & FNN Steuerbox",
    category: "P1 & Smart Meter",
    url: "p1-meter.html#german-sml-ir",
    snippet: "Commissioning optical USB IR read-heads (sml_usb_ir, 9600 8N1 SML v1 / IEC 62056-21 Mode D0, MSB PIN unlock) and 4-relay FNN Steuerbox / Rundsteuerempfänger (fnn_steuerbox) in Germany.",
    keywords: ["sml_usb_ir", "sml", "d0", "optical ir", "lesekopf", "mme", "imsys", "fnn_steuerbox", "steuerbox", "rundsteuerempfänger", "1-0:16.7.0", "german smart meter"]
  },
  {
    title: "Energy Contracts & Provider Formulas",
    category: "Configuration",
    url: "configuration.html#energy-contracts",
    snippet: "Formulas and settings for Engie Flextime, Luminus, Eneco, Frank Energie, Ecopower, EnergyZero, and Enovos.",
    keywords: ["energy contract", "engie", "luminus", "eneco", "frank energie", "ecopower", "energyzero", "enovos", "tariffs", "markup"]
  },
  {
    title: "3-Phase Phase-Aware Load Balancing & Fuse Protection",
    category: "Configuration",
    url: "configuration.html#phase-balancing",
    snippet: "Main connection protection with grid_nominal_current_a and phase_limit_amps per L1, L2, L3 phase.",
    keywords: ["phase balancing", "phase_limit_amps", "grid_nominal_current_a", "fuse protection", "3-phase", "unbalance"]
  },
  {
    title: "Smart Relays & SG-Ready Heat Pump Automation",
    category: "Configuration",
    url: "configuration.html#relay-automation",
    snippet: "Automation rules for boilers, SG-Ready heat pump modes (EVU lock, normal, boost, storage), and anti-short-cycle timers.",
    keywords: ["smart relay", "sg-ready", "heat pump", "boiler", "automation rules", "anti-short-cycle", "min_run_time_seconds"]
  },
  {
    title: "Webhook Alerts & SMTP Email Reporting",
    category: "Configuration",
    url: "configuration.html#alerts-reporting",
    snippet: "Configuring alert_webhook_url for 90% peak warnings and polling failures, and SMTP credentials for weekly PDF reports.",
    keywords: ["webhook", "alert_webhook_url", "smtp", "email reports", "pdf reports", "notifications", "capacity warning"]
  },

  // --- User Manual ---
  {
    title: "Dashboard & Hero PowerFlow Diagram",
    category: "User Guide",
    url: "user-manual.html#dashboard-powerflow",
    snippet: "Live power flow hero visualization, dynamic active node rendering, and animated energy flow vectors.",
    keywords: ["dashboard", "powerflow", "hero graphic", "real-time flow", "live power", "grid", "solar", "battery", "charger"]
  },
  {
    title: "Click-to-Reveal Historical Charts & Overlays",
    category: "User Guide",
    url: "user-manual.html#historical-charts",
    snippet: "Opening high-resolution time-series modals by clicking any PowerFlow node, resolution filters (1h, 24h, 7d, 30d), and grid overlay comparisons.",
    keywords: ["historical charts", "click to reveal", "time series", "compare grid", "zoom", "metrics", "chart modal"]
  },
  {
    title: "Flanders Quarter-Hour Capacity Peak Gauge",
    category: "User Guide",
    url: "user-manual.html#flanders-gauge",
    snippet: "Real-time 15-minute projected quarter peak gauge, OBIS 1.6.0 tracking, and status badges (Normal, Warning, Throttled).",
    keywords: ["flanders gauge", "projected peak", "quarter hour", "status badge", "throttled", "warning", "capaciteitstarief"]
  },
  {
    title: "Adding & Managing Devices",
    category: "User Guide",
    url: "user-manual.html#device-management",
    snippet: "Using the Add Device wizard, configuring Modbus Host, Port, Slave ID, and poll intervals.",
    keywords: ["device management", "add device", "templates", "modbus id", "poll interval", "edit device"]
  },
  {
    title: "Zero-Dependency Network Scanner & OUI Discovery",
    category: "User Guide",
    url: "user-manual.html#network-scanner",
    snippet: "Discovering local inverters, smart meters, and chargers using ARP scanning and MAC OUI matching.",
    keywords: ["network scanner", "discovery", "oui", "mac address", "subnet scan", "device discovery"]
  },
  {
    title: "Modbus TCP Reachability Probe (Test Connection)",
    category: "User Guide",
    url: "user-manual.html#modbus-probe",
    snippet: "One-click connection test to verify Modbus TCP reachability and response latency (ms) before saving settings.",
    keywords: ["test connection", "modbus probe", "latency", "reachability", "tcp test"]
  },
  {
    title: "Native OCPP 1.6-J EV Charging Server",
    category: "User Guide",
    url: "user-manual.html#ev-charging",
    snippet: "Embedded OCPP 1.6-J WebSocket server at ws://<controller-ip>:8887/<ID> and ws://<controller-ip>:8080/api/ocpp/<ID>, charger configuration, and cloudless local control.",
    keywords: ["ocpp", "ocpp 1.6", "ocpp 1.6-j", "websocket", "charger connection", "csms", "charge point id", "local control", "8887"]
  },
  {
    title: "System Logs & One-Click Over-The-Air Updates",
    category: "User Guide",
    url: "user-manual.html#logs-updates",
    snippet: "Viewing real-time logs, diagnostic export, and applying cryptographically signed OTA firmware updates via the UI.",
    keywords: ["logger", "ota updates", "github token", "install update", "system info", "release tag"]
  },

  // --- Devices Reference ---
  {
    title: "Universal 4-Step Device Onboarding Workflow",
    category: "Devices",
    url: "devices.html#onboarding-workflow",
    snippet: "Universal 4-step workflow to physically connect, prepare vendor hardware, add via GEMS UI, and verify real-time polling health.",
    keywords: ["onboarding", "add device", "workflow", "scanner", "discovery", "save device", "online status", "health check"]
  },
  {
    title: "Solar & Hybrid Inverters (24 Brands & Templates)",
    category: "Devices",
    url: "devices.html#inverters",
    snippet: "Step-by-step setup for Huawei SUN2000 (LUNA2000), SMA Sunny Boy/Tripower, Solis Hybrid, Fronius Gen24/Symo, GoodWe, Growatt, SolarEdge (SetApp), SolaX, SofarSolar, Sungrow, Victron GX, Deye/Sunsynk, FoxESS, SAJ, Senergy, Sigenergy SigenStor, Enerlution, Alpha ESS, Anker SOLIX X1, Afore, Marstek, LG ESS, Enphase IQ Gateway.",
    keywords: ["huawei", "sun2000", "luna2000", "sma", "sunny boy", "tripower", "solis", "fronius", "gen24", "goodwe", "growatt", "solaredge", "solax", "sofarsolar", "sungrow", "victron", "cerbo gx", "deye", "sunsynk", "foxess", "saj", "senergy", "sigenergy", "sigenstor", "enerlution", "alpha ess", "anker", "solix", "afore", "marstek", "lg ess", "enphase", "inverter", "battery", "curtailment", "sunspec"]
  },
  {
    title: "EV Chargers & Wallboxes (38 Templates)",
    category: "Devices",
    url: "devices.html#ev-chargers",
    snippet: "Universal Native OCPP 1.6-J (Huawei FusionCharge, EVBox, Mennekes AMTRON, SMA, Schneider EVlink, Siemens VersiCharge, Elli/VW, ABB Terra AC, Alpitronic, Autel, Hager, BMW, Mercedes, Porsche, Fronius Wattpilot, Easee, External CPO Wallbox), Modbus TCP (RAEDIAN NEO/NEX/Gemini, KEBA P30/P40, Webasto, Peblar, Phoenix Contact, Veton, GoodWe HCA, Sigenergy, ABL eM4, Enovates, ETEK, Etrel, NRGkick, B+GE-TECH), and REST/Cloud (go-e Charger Gemini, SmartEVSE, Wallbox Pulsar, Zaptec Go).",
    keywords: ["raedian", "neo", "gemini", "ocpp", "huawei fusioncharge", "evbox", "elvi", "livo", "mennekes", "amtron", "sma ev charger", "schneider", "evlink", "siemens", "versicharge", "elli", "id charger", "abb", "terra ac", "alpitronic", "autel", "maxicharger", "hager", "witty", "bmw", "mercedes", "porsche", "external cpo", "wattpilot", "easee", "keba", "p30", "p40", "webasto", "peblar", "phoenix contact", "charx", "veton", "goodwe hca", "sigenergy", "abl", "em4", "enovates", "etek", "etrel", "nrgkick", "bgetech", "go-e", "smartevse", "wallbox", "pulsar", "zaptec", "ev charger", "wallbox", "charging"]
  },
  {
    title: "Grid & Smart Meters (26 Templates)",
    category: "Devices",
    url: "devices.html#smart-meters",
    snippet: "Step-by-step setup for P1 DSMR Serial (/dev/ttyUSB0), P1 Network TCP Bridge, HomeWizard Wi-Fi P1, Homey Energy Dongle, Shelly 3EM, Shelly Pro 3EM / Gen3 3EM-63T, Eastron (SDM120, SDM220, SDM230, SDM630, SDM72D, SMART X96), Carlo Gavazzi (EM112, EM340, EM540, EM24), ABB (A43, A44, B23, B24), Schneider Acti9 iEM3000/PM3200, Siemens SENTRON PAC2200, SMA Energy Meter 2.0, Socomec COUNTIS/DIRIS, WAGO 879, Eltako, Finder 7M, Inepro, Lovato DMG610, Acrel ADW300, ESPHome, Loxone Miniserver, Niko Home Control.",
    keywords: ["p1 serial", "p1 network", "dsmr", "fluvius", "homewizard", "homey", "shelly 3em", "shelly pro 3em", "eastron", "sdm630", "sdm230", "sdm120", "sdm72d", "smart x96", "carlo gavazzi", "em340", "em540", "em112", "em24", "abb", "a43", "a44", "b23", "b24", "schneider", "acti9", "iem3000", "pm3200", "siemens", "pac2200", "sma energy meter", "socomec", "countis", "diris", "wago", "879", "eltako", "finder", "7m", "inepro", "lovato", "dmg610", "acrel", "adw300", "esphome", "loxone", "niko", "smart meter", "grid meter", "submeter"]
  },
  {
    title: "Smart Relays & SG-Ready Contactors (2 Templates)",
    category: "Devices",
    url: "devices.html#smart-relays",
    snippet: "Configuring Shelly Plus 1PM, Pro 1PM, Plug S, and Generic HTTP Relay for SG-Ready heat pumps, boilers, and thermal loads based on solar excess and spot prices.",
    keywords: ["shelly plus 1pm", "shelly pro 1pm", "plug s", "generic relay", "heat pump", "sg-ready", "contactor", "boiler", "thermal load", "solar excess"]
  },
  {
    title: "Live Diagnostics & Health Verification",
    category: "Devices",
    url: "devices.html#diagnostics",
    snippet: "Interpreting status badges (Online, Error, Offline), real-time register monitoring in Logger, and resolving communication errors.",
    keywords: ["diagnostics", "status badges", "online", "error", "offline", "logger", "registers", "health check"]
  },

  // --- Troubleshooting ---
  {
    title: "Modbus TCP & RTU Troubleshooting",
    category: "Troubleshooting",
    url: "troubleshooting.html#modbus-troubleshooting",
    snippet: "Resolving connection refused, timeout, slave address mismatch, RS485 termination, and communication errors.",
    keywords: ["modbus error", "connection refused", "timeout", "slave id mismatch", "rs485 error", "bus error"]
  },
  {
    title: "P1 Smart Meter Communication Issues",
    category: "Troubleshooting",
    url: "troubleshooting.html#p1-troubleshooting",
    snippet: "Diagnosing DSMR baud rates (9600 vs 115200), parity settings, inverted signal cables, and Fluvius port activation.",
    keywords: ["p1 error", "dsmr baud rate", "fluvius activation", "p1 telegram", "no data received", "baud 115200"]
  },
  {
    title: "OCPP EV Charger Connection Diagnostics",
    category: "Troubleshooting",
    url: "troubleshooting.html#ocpp-troubleshooting",
    snippet: "Fixing WebSocket handshake rejections, mismatched ChargePoint IDs, port 8080 firewall blocks, and offline fallback mode.",
    keywords: ["ocpp error", "websocket error", "chargepoint id", "offline charger", "handshake rejected", "port 8080"]
  },
  {
    title: "Frequently Asked Questions (FAQ)",
    category: "Troubleshooting",
    url: "troubleshooting.html#faq",
    snippet: "Answers to common questions regarding car API omission, zero-export response time, pricing update intervals, offline operation, and Installer PIN.",
    keywords: ["faq", "frequently asked questions", "why no car api", "offline mode", "installer pin", "update failed"]
  },

  // --- Huawei SUN2000, LUNA2000 & FusionSolar Manual ---
  {
    title: "Huawei SUN2000, LUNA2000 & FusionSolar Complete Guide",
    category: "Huawei Manual",
    url: "huawei.html",
    snippet: "In-depth commissioning manual for Huawei SUN2000 inverters, LUNA2000 batteries, SDongleA-05, EMMA-A02, FusionSolar App settings, and optimal GEMS configuration.",
    keywords: ["huawei", "sun2000", "luna2000", "fusionsolar", "sdongle", "sdonglea-05", "emma", "emma-a02", "dtsu666-h", "ddsu666-h", "huawei_inverter", "huawei_emma"]
  },
  {
    title: "FusionSolar App Settings: Unlocking Modbus TCP & LUNA2000",
    category: "Huawei Manual",
    url: "huawei.html#fusionsolar-app",
    snippet: "Exact FusionSolar Device Commissioning menu paths: Modbus-TCP Enable (unrestricted), EMMA-A02 TLS Disable & Client IP, LUNA2000 Maximum Self-Consumption, and Charge from AC.",
    keywords: ["fusionsolar app", "modbus tcp unrestricted", "device commissioning", "charge from ac", "maximum self-consumption", "end-of-discharge soc", "tls encryption", "active power control"]
  },
  {
    title: "Optimal GEMS Configuration for Huawei Inverters & LUNA2000",
    category: "Huawei Manual",
    url: "huawei.html#gems-optimization",
    snippet: "Best-practice GEMS settings for Huawei: 10s poll interval, Flanders peak shaving, GSC protection, 0.04 EUR/kWh wear cost, Winter Fallback, and EV battery hold rules.",
    keywords: ["huawei gems settings", "poll interval 10", "battery wear cost", "winter fallback", "ev battery drain", "hold rule", "flanders peak shaving huawei"]
  },

  // --- Solis Retrofit / Hybrid & Easyway UNIV5200 Battery Manual ---
  {
    title: "Solis Retrofit / Hybrid Inverters & Easyway 5200 (UNIV5200) Complete Guide",
    category: "Solis & Easyway Manual",
    url: "solis.html",
    snippet: "In-depth wiring, Eastron SDM72D-M & SDM630-M smart meter setup, SolisCloud commissioning, and GEMS optimization manual for Solis RAI-3K, S6-EA1P, S5-EH1P, S6-EH1P, and S6-EH3P-L inverters paired with Easyway UNIV5200 51.2V LiFePO4 batteries.",
    keywords: ["solis", "easyway", "univ5200", "univ-5200", "easyway 5200", "solis_hybrid", "solis_retrofit", "solis_retrofit_battery", "rai-3k", "s6-ea1p", "s6-eh1p", "s6-eh3p-l", "51.2v", "sdm72d-m", "sdm630-m"]
  },
  {
    title: "Connecting & Configuring Eastron SDM72D-M or SDM630-M Smart Meter (Solis & GEMS)",
    category: "Solis & Easyway Manual",
    url: "solis.html#eastron-meter",
    snippet: "Step-by-step AC terminals (Top 1-4 Grid IN, Bottom 5-8 Load OUT), RS-485 A+/B- pinout to Solis Meter RJ45 (Pin 1 W-Orange / Pin 2 Orange) or GEMS USB-RS485, LCD setup (Password 1000, Addr 001, 9600 8N1, 3P4/3P3), SolisCloud Eastron 3P, and GEMS templates eastron_sdm72_x96 / eastron_sdm630.",
    keywords: ["sdm72d-m", "sdm72d-m-2", "sdm630-m", "sdm630-modbus", "sdm630mct", "eastron", "eastron_sdm72_x96", "eastron_sdm630", "solis meter port", "meter_comm_fail", "password 1000", "eastron 3p"]
  },
  {
    title: "Wiring Easyway UNIV5200 Battery to Solis Inverter (DC, CAN Pinout & DIP Switches)",
    category: "Solis & Easyway Manual",
    url: "solis.html#battery-wiring",
    snippet: "Complete DC parallel diagonal & busbar wiring, non-polarized DC MCCB sizing, RJ45 CAN Pin 4 (CAN-H) & Pin 5 (CAN-L) isolation, ADD binary DIP switch table (1-16 packs), and soft-start pre-charge sequence.",
    keywords: ["univ5200 wiring", "easyway wiring", "can pinout", "pin 4 can-h", "pin 5 can-l", "add dip switch", "parallel battery wiring", "diagonal takeoff", "dc mccb", "pre-charge sequence"]
  },
  {
    title: "SolisCloud App Commissioning & Optimal GEMS Settings for Solis + UNIV5200",
    category: "Solis & Easyway Manual",
    url: "solis.html#soliscloud-settings",
    snippet: "SolisCloud Local Bluetooth settings: Battery Select Model Lithium Battery LV (do NOT use PYLON LV), Overdischarge SOC 10%, Forcecharge SOC 5% anti-bounce, Self-Use, Allow Grid Charging, RS-485 / S2-WL-ST connection, and GEMS regional & EV Hold rules.",
    keywords: ["soliscloud app", "local debugging", "lithium battery lv", "battery select", "overdischarge soc", "forcecharge soc", "allow grid charging", "s2-wl-st", "can_comm_fail", "solis gems settings"]
  },

  // --- Enerlution Hybrid Inverters & LiFePO4 Battery Storage Manual ---
  {
    title: "Enerlution Hybrid Inverters & LiFePO4 Battery Storage Complete Guide",
    category: "Enerlution Manual",
    url: "enerlution.html",
    snippet: "Complete wiring, Enerlution App commissioning, and GEMS optimization manual for Enerlution HY & HYTH inverters with 51.2V LV (LFPWall-5000, LFPWall-10K-V2, Roller-16K) and HV stackable (GroundHV-2500, GH02-5324) batteries.",
    keywords: ["enerlution", "enerlution_inverter", "lfpwall", "lfpwall-5000", "lfpwall-10k-v2", "roller-16k", "groundhv", "groundhv-2500", "gh02-5324", "hyth", "hyth-10k", "l3-l12"]
  },
  {
    title: "Wiring Enerlution LV Parallel & HV Stackable Batteries, CAN Pinout & DTSU666 Meter",
    category: "Enerlution Manual",
    url: "enerlution.html#battery-wiring",
    snippet: "51.2V LV parallel diagonal & busbar wiring, HV PDU/BCU series stack assembly, RJ45 CAN Pin 4 (CAN-H) & Pin 5 (CAN-L), cold binary ADD DIP switches, CHINT DTSU666 Pins 24/25, and soft-start pre-charge sequence.",
    keywords: ["enerlution wiring", "lfpwall wiring", "groundhv wiring", "hv pdu", "bcu", "msd plug", "dtsu666 pin 24 25", "sdm630", "enerlution can pinout", "enerlution dip switch"]
  },
  {
    title: "Enerlution App Commissioning & 1-Watt GEMS Curtailment Optimization",
    category: "Enerlution Manual",
    url: "enerlution.html#enerlution-app",
    snippet: "Enerlution App installer settings: Lithium-Ion (CAN), Self-Consumption mode, 10% Reserve SOC, Unlimited Active Power Control, MAC OUI auto-discovery (70:B3:D5 / E4:5F:01), and 1-Watt GEMS solar curtailment.",
    keywords: ["enerlution app", "self-consumption", "1-watt curtailment", "40400", "40441", "70:b3:d5", "e4:5f:01", "enerlution gems settings"]
  }
];
