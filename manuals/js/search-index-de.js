/**
 * GEMS (New Energy Grid) Dokumentations-Suchindex — Deutsch (DE)
 * Bietet sofortige clientseitige Volltextsuche über alle deutschsprachigen Dokumentationsseiten.
 */
window.DOCS_SEARCH_INDEX = [
  // --- Übersicht & Dokumentationsportal ---
  {
    title: "Schnellstartanleitung & Controller-Inbetriebnahme",
    category: "Übersicht",
    url: "index.html#quickstart",
    snippet: "Plug-and-Play-Start: SML-IR-Lesekopf/P1, RS485 und Ethernet anschließen, 27-W-Netzteil verbinden und http://ems.local öffnen.",
    keywords: ["schnellstart", "erste schritte", "erstzugriff", "ems.local", "inbetriebnahme", "elektrofachkraft"]
  },
  {
    title: "Wirtschaftlichkeit & Amortisation (ROI-Broschüre PDF)",
    category: "Übersicht",
    url: "../../docs/de/GRID-EMS-Return-On-Investment-de.pdf",
    snippet: "Finanzanalyse für Eigenheime und Gewerbe: PV-Eigenverbrauch, EPEX-Spot- & §14a-Modul-3-Arbitrage, Hausanschlussschutz und Amortisation.",
    keywords: ["roi", "rendite", "amortisation", "ersparnis", "wirtschaftlichkeit", "broschüre", "eigenverbrauch", "pdf"]
  },
  {
    title: "Optimale Strategie je Land & Anlagenprofil (Strategieleitfaden PDF)",
    category: "Übersicht",
    url: "../../docs/de/GRID-EMS-Strategy-Guide-de.pdf",
    snippet: "Visueller 4-Seiten-Entscheidungsleitfaden: Land x Tarifmatrix (Deutschland, Österreich, Schweiz, Belgien, Niederlande), 6 1-Klick-Profile und Hardware-Setups.",
    keywords: ["strategieleitfaden", "beste strategie", "deutschland", "14a enwg", "solarspitzengesetz", "1-klick-profil", "pdf"]
  },

  // --- Installationshandbuch ---
  {
    title: "RS485- & Modbus-Verkabelungshandbuch",
    category: "Installation",
    url: "installation.html#rs485-wiring",
    snippet: "USB-zu-RS485-Verdrahtung (A+/B-/GND), Polarität, 120-Ohm-Abschlusswiderstände, Schirmung und Bustopologien am Zählerschrank.",
    keywords: ["rs485", "modbus verkabelung", "abschlusswiderstand", "polarität", "schirmung", "twisted pair", "usb rs485"]
  },
  {
    title: "Optischer SML/D0 USB-IR-Lesekopf (mME/iMSys) & P1-RJ12-Pinbelegung",
    category: "Installation",
    url: "installation.html#p1-wiring",
    snippet: "Anschluss magnetischer USB-IR-Leseköpfe (sml_usb_ir, 9600 8N1 SML v1 / D0) an deutsche mME/iMSys-Zähler sowie RJ12-Pinbelegung für P1-DSMR-Zähler.",
    keywords: ["sml_usb_ir", "ir lesekopf", "mme", "imsys", "p1 zähler", "rj12", "pinbelegung", "dsmr", "steuerbox"]
  },

  // --- Konfigurationsreferenz ---
  {
    title: "§14a EnWG BNetzA BK6-22-300 EMS-Steuerung, Solarspitzengesetz & VDE-AR-N 4105",
    category: "Konfiguration",
    url: "configuration.html#germany-enwg-eeg",
    snippet: "Vollständige deutsche Netzkonformität: §14a EnWG SteuVE-Dimmung (4,2 kW + GZF + lokale PV-Verrechnung + SG-Ready Stufe 1), §9 EEG 60-%-Einspeisebegrenzung, §51 EEG Negativpreis-Abregelung und VDE-AR-N 4105 Schieflastbegrenzung (<= 4,6 kVA / 20 A).",
    keywords: ["14a enwg", "bk6-22-300", "ems-steuerung", "steuve", "steuerbare verbrauchseinrichtung", "gzf", "solarspitzengesetz", "60%", "9 eeg", "51 eeg", "schieflast", "vde-ar-n 4105", "fnn steuerbox"]
  },
  {
    title: "Dynamic-DE Stromtarif-Assistent & §14a EnWG Modul 3 Netzentgelte (NT/ST/HT)",
    category: "Konfiguration",
    url: "configuration.html#energy-contracts",
    snippet: "Deutsche §41a-EnWG-Börsentarife (Tibber, Ostrom, Octopus, Rabot, aWATTar, E.ON) mit 19 % MwSt., gesetzlichen Umlagen 2026 und zeitvariablen §14a-Modul-3-Netzentgelten (Westnetz, Bayernwerk, Netze BW).",
    keywords: ["dynamic-de", "stromvertrag", "19% mwst", "modul 3", "netzentgelte", "nt st ht", "tibber", "ostrom", "octopus", "rabot", "awattar", "westnetz", "bayernwerk", "netze bw"]
  },
  {
    title: "Übersicht der Standort-Optimierungsstrategien",
    category: "Konfiguration",
    url: "configuration.html#strategy-modes",
    snippet: "Konfiguration von strategy_mode: Eco-Modus (Eigenverbrauch), Flandern-Leistungsspitzenkappung und Niederlande-Nulleinspeisung.",
    keywords: ["strategy_mode", "strategie", "eco", "eigenverbrauch", "flandern", "niederlande", "regelkreis"]
  },
  {
    title: "EPEX Day-Ahead-Spotpreis-Arbitrage & Heimspeicher-Steuerung",
    category: "Konfiguration",
    url: "configuration.html#battery-arbitrage",
    snippet: "Prognosebasiertes Laden und Entladen des Heimspeichers nach Börsenstrompreisen, force_charge_below_euro, force_discharge_above_euro und Batterie-Verschleißkosten.",
    keywords: ["epex", "day-ahead", "börsenstrompreis", "arbitrage", "heimspeicher", "verschleißkosten", "winterreserve"]
  },
  {
    title: "3-Phasiges Dynamisches Lastmanagement (DLB) & Hausanschlussschutz",
    category: "Konfiguration",
    url: "configuration.html#phase-balancing",
    snippet: "Schutz der Hausanschlusssicherung mit grid_nominal_current_a, phase_limit_amps je Außenleiter (L1, L2, L3) und 20-A-Schieflastschutz.",
    keywords: ["lastmanagement", "dlb", "hausanschluss", "phasenüberwachung", "phase_limit_amps", "grid_nominal_current_a", "schieflast"]
  },
  {
    title: "Smarte Relais, FNN Steuerbox & SG-Ready Wärmepumpen-Automatisierung",
    category: "Konfiguration",
    url: "configuration.html#relay-automation",
    snippet: "4-Stufen-SG-Ready-Steuerung für Wärmepumpen (EVU-Sperre Stufe 1, Normal, PV-Boost, Zwangsanlauf), FNN Steuerbox (fnn_steuerbox) und Taktschutztimer.",
    keywords: ["sg-ready", "wärmepumpe", "heizstab", "fnn_steuerbox", "steuerbox", "rundsteuerempfänger", "shelly", "viessmann", "vaillant", "stiebel eltron"]
  },
  {
    title: "Webhook-Alarme & SMTP-E-Mail-Berichte",
    category: "Konfiguration",
    url: "configuration.html#alerts-reporting",
    snippet: "Einrichtung von alert_webhook_url für Spitzenlastwarnungen und Kommunikationsausfälle sowie SMTP für automatische PDF-Wochenberichte.",
    keywords: ["webhook", "alert_webhook_url", "smtp", "e-mail-berichte", "pdf-berichte", "benachrichtigungen"]
  },

  // --- Benutzerhandbuch ---
  {
    title: "Dashboard & Animiertes Energieflussdiagramm (PowerFlow)",
    category: "Benutzerhandbuch",
    url: "user-manual.html#dashboard-powerflow",
    snippet: "Echtzeit-Visualisierung aller Leistungsflüsse zwischen Netz, PV-Anlage, Heimspeicher, Wallbox und Wärmepumpe.",
    keywords: ["dashboard", "powerflow", "energiefluss", "echtzeit", "netz", "pv", "heimspeicher", "wallbox"]
  },
  {
    title: "Interaktive Verlaufsdiagramme & Zeitreihenanalyse",
    category: "Benutzerhandbuch",
    url: "user-manual.html#historical-charts",
    snippet: "Hochauflösende Zeitreihendiagramme per Klick auf jeden Knoten öffnen (1h, 24h, 7T, 30T) inkl. Netzvergleich.",
    keywords: ["verlaufsdiagramme", "zeitreihen", "historie", "grafik", "analyse"]
  },
  {
    title: "Geräte Hinzufügen, Netzwerkscanner & Modbus-Verbindungstest",
    category: "Benutzerhandbuch",
    url: "user-manual.html#device-management",
    snippet: "Geräte-Assistent, integrierter ARP/MAC-OUI-Netzwerkscanner und 1-Klick-Modbus-TCP-Erreichbarkeitstest.",
    keywords: ["geräteverwaltung", "gerät hinzufügen", "netzwerkscanner", "modbus test", "vorlagen"]
  },
  {
    title: "Integrierter OCPP 1.6-J Wallbox-Server & Proxy",
    category: "Benutzerhandbuch",
    url: "user-manual.html#ev-charging",
    snippet: "Lokaler OCPP 1.6-J WebSocket-Server auf Port 8887 / 8080 sowie Straight-Through-Proxy für externe CPO-Abrechnungsplattformen.",
    keywords: ["ocpp", "ocpp 1.6-j", "websocket", "wallbox", "raedian", "dienstwagen", "cpo", "8887"]
  },
  {
    title: "Systemprotokoll (Logger) & Signierte 1-Klick-OTA-Updates",
    category: "Benutzerhandbuch",
    url: "user-manual.html#logs-updates",
    snippet: "Live-Diagnoseprotokolle exportieren und kryptografisch signierte Firmware-Updates direkt über den Browser installieren.",
    keywords: ["logger", "systemprotokoll", "ota update", "firmware", "systeminfo"]
  },

  // --- Cloud-Server GRID-EMS-SERVER ---
  {
    title: "GRID-EMS-SERVER Cloud-Architektur & Flottenmanagement",
    category: "Cloud-Server",
    url: "cloud-server.html#overview",
    snippet: "Verschlüsselte Auswärts-Synchronisation lokaler GEMS Edge-Controller mit GRID-EMS-SERVER (ems.newenergygrid.com) über TLS 1.3 ohne Portfreigaben.",
    keywords: ["cloud-server", "grid-ems-server", "flottenmanagement", "tls", "ems.newenergygrid.com", "qr-kopplung"]
  },

  // --- Smart-Meter-Handbuch (SML & P1) ---
  {
    title: "Optischer SML/D0 USB-IR-Lesekopf (mME / iMSys) & P1-Smart-Meter-Handbuch",
    category: "Smart Meter (SML & P1)",
    url: "p1-meter.html#p1-overview",
    snippet: "Vollständige Anleitung für deutsche mME/iMSys-Zähler (optischer USB-IR-Lesekopf sml_usb_ir, SML v1 / D0, Zähler-PIN) sowie P1-DSMR-Schnittstellen (RJ12).",
    keywords: ["sml_usb_ir", "ir-lesekopf", "mme", "imsys", "messstellenbetreiber", "zähler pin", "p1-port", "dsmr", "rj12"]
  },

  // --- Unterstützte Geräte ---
  {
    title: "PV- & Hybridwechselrichter sowie DACH-Heimspeicher",
    category: "Geräte",
    url: "devices.html#inverters",
    snippet: "Einrichtung für Solis Hybrid, E3/DC S10 Hauskraftwerk, RCT Power, SENEC.Home, KOSTAL Plenticore & KSEM, Fronius Symo/Verto Gen24, SMA Tripower, sonnenBatterie, Huawei SUN2000, Enerlution, Victron u. v. m.",
    keywords: ["solis", "e3dc", "hauskraftwerk", "rct power", "senec", "kostal", "plenticore", "ksem", "fronius", "gen24", "sma", "sonnen", "huawei", "enerlution", "victron", "wechselrichter", "heimspeicher"]
  },
  {
    title: "Wallboxen & EV-Ladestationen (Modbus TCP, OCPP 1.6-J & REST)",
    category: "Geräte",
    url: "devices.html#ev-chargers",
    snippet: "Konfiguration für Raedian NEO/NEX/Gemini, KEBA P30/P40, Mennekes AMTRON, ABL eM4, Webasto, Phoenix Contact, go-e, Fronius Wattpilot, SMA EV Charger u. v. m.",
    keywords: ["raedian", "keba", "mennekes", "amtron", "abl", "webasto", "phoenix contact", "go-e", "wattpilot", "wallbox", "ladestation", "ocpp"]
  },
  {
    title: "Smart Meter, SML-IR-Leseköpfe & Netzzähler",
    category: "Geräte",
    url: "devices.html#smart-meters",
    snippet: "Einrichtung für Optischer USB-IR-Lesekopf (sml_usb_ir), Tasmota SML / EcoTracker, KOSTAL KSEM, Fronius Smart Meter IP, SMA Energy Meter, Eastron SDM630/SDM72D, Shelly Pro 3EM, Carlo Gavazzi und P1 DSMR.",
    keywords: ["sml_usb_ir", "ecotracker", "tasmota sml", "ksem", "fronius smart meter", "sma energy meter", "eastron", "sdm630", "shelly pro 3em", "carlo gavazzi", "p1"]
  },
  {
    title: "FNN Steuerbox, Smarte Relais & DACH-Wärmepumpen (SG-Ready)",
    category: "Geräte",
    url: "devices.html#smart-relays",
    snippet: "Konfiguration von FNN Steuerbox / Rundsteuerempfänger (fnn_steuerbox), Viessmann Vitocal One Base, Vaillant aroTHERM plus / Bosch Compress, Stiebel Eltron ISG und Shelly Relais.",
    keywords: ["fnn_steuerbox", "steuerbox", "rundsteuerempfänger", "viessmann", "vitocal", "vaillant", "arotherm", "bosch", "stiebel eltron", "tecalor", "isg", "sg-ready", "wärmepumpe"]
  },

  // --- Spezialhandbücher & Fehlerbehebung ---
  {
    title: "Huawei SUN2000, LUNA2000 & FusionSolar Handbuch",
    category: "Huawei Handbuch",
    url: "huawei.html",
    snippet: "Inbetriebnahme für Huawei SUN2000, LUNA2000, SDongleA-05, EMMA-A02, FusionSolar Modbus-TCP-Freigabe und GEMS-Optimierung.",
    keywords: ["huawei", "sun2000", "luna2000", "fusionsolar", "sdongle", "emma-a02"]
  },
  {
    title: "Solis Retrofit / Hybrid & Easyway UNIV5200 Speicherhandbuch",
    category: "Solis & Easyway Handbuch",
    url: "solis.html",
    snippet: "Verkabelung, Eastron SDM72D-M/SDM630-M, CAN-Bus, DIP-Schalter, SolisCloud Bluetooth-Setup und GEMS-Einstellungen für Solis + UNIV5200.",
    keywords: ["solis", "easyway", "univ5200", "sdm630-m", "sdm72d-m", "soliscloud"]
  },
  {
    title: "Enerlution Hybridwechselrichter & LiFePO4-Speicherhandbuch",
    category: "Enerlution Handbuch",
    url: "enerlution.html",
    snippet: "DC/CAN-Verdrahtung, DTSU666-Zähler, Enerlution-App-Inbetriebnahme und 1-Watt-Abregelung für Enerlution HY & HYTH.",
    keywords: ["enerlution", "lfpwall", "groundhv", "hyth", "dtsu666"]
  },
  {
    title: "Fehlerbehebung & Häufig gestellte Fragen (FAQ)",
    category: "Fehlerbehebung",
    url: "troubleshooting.html",
    snippet: "Diagnose für Modbus TCP/RTU, optische SML-IR-Leseköpfe & P1-Zähler, OCPP-Wallboxen, FNN Steuerbox und Installateur-PIN.",
    keywords: ["fehlerbehebung", "modbus fehler", "sml fehler", "p1 fehler", "ocpp fehler", "faq", "installateur-pin"]
  }
];
