# 📖 GEMS – Erweitertes Betriebshandbuch

> 🌐 **Sprache / Language / Taal / Langue:** [English](../advanced_manual.md) | [Nederlands](../nl/advanced_manual.md) | [Français](../fr/advanced_manual.md) | **Deutsch**

Willkommen im **erweiterten GEMS-Betriebshandbuch**. Dieses Dokument bietet eine umfassende Schritt-für-Schritt-Anleitung zur Funktionsweise sämtlicher Features, Konfigurationsparameter, regionalen Optimierungsstrategien, Automatisierungsregeln, dynamischen Stromtarif-Berechnungen und Diagnosetools in GEMS.

> [!TIP]
> **Offizielle Praxishandbücher herunterladen (PDF):**
> - 📕 **[GEMS Installations- & Inbetriebnahmehandbuch (PDF)](../../manuals/de/gems-installer-manual-de.pdf)** (5,7 MB)
> - 📗 **[GEMS Benutzerhandbuch für Hausbesitzer (PDF)](../../manuals/de/gems-user-manual-de.pdf)** (3,5 MB)
> - ☁️ **[GEMS GRID-EMS-SERVER Verbindungshandbuch (PDF)](../../manuals/de/gems-server-connection-manual-de.pdf)** (1,1 MB)
> - 💻 **[Interaktives Dokumentationsportal](../../manuals/de/index.html)**

---

## 📑 Inhaltsverzeichnis
1. [Architektur & Systemübersicht](#1-architektur--systemübersicht)
2. [Dashboard & Interaktiver Energieflussmonitor](#2-dashboard--interaktiver-energieflussmonitor)
3. [Regionale Strategie-Engine](#3-regionale-strategie-engine)
4. [Smart-Relais- & SG-Ready-Automatisierung](#4-smart-relais---sg-ready-automatisierung)
5. [Dynamische Tarife & Vertragsberechnungen](#5-dynamische-tarife--vertragsberechnungen)
6. [Geräteverwaltung & Modbus-Diagnose](#6-geräteverwaltung--modbus-diagnose)
7. [Ladeinfrastruktur: Modbus TCP & nativer OCPP-Server](#7-ladeinfrastruktur-modbus-tcp--nativer-ocpp-server)
8. [Systemwartung, Protokolle & Updates](#8-systemwartung-protokolle--updates)

---

## 1. Architektur & Systemübersicht

GEMS (Grid Energy Management System von **New Energy Grid** & **The Charge Grid**) ist auf minimalen Speicherbedarf und höchste Reaktionsgeschwindigkeit auf dem lokalen GEMS Controller ausgelegt.

```mermaid
graph TD
    subgraph UI ["GEMS Web-Oberfläche"]
        PowerFlow["Interaktives Energiefluss-Diagramm"]
        DashGauge["Spitzenlast-Überwachung & Monatshistorie"]
        TariffVis["24-Stunden-Tarifkurven-Visualisierung"]
        SettingsUI["UI-Konfiguration & Relaisregeln"]
        LogsUI["Echtzeit-Protokollierung (Logger)"]
    end

    subgraph Controller ["Lokaler GEMS Edge Controller"]
        Poller["Gerätekoordinator (260 registrierte Templates)"]
        Strategy["Regionale Optimierungs-Engine"]
        Pricing["EPEX Spot & regionale Stromverträge"]
        Storage["Lokale Zeitreihen-Historie"]
    end

    Poller -->|"Echtzeit-Telemetrie"| UI
    Pricing -->|"24h-Tarife & Kostenaufschlüsselung"| UI
    Strategy -->|"Dynamische Sollwerte"| Poller
    Poller -->|"Gebündelte Speicherintervalle"| Storage
```

---

## 2. Dashboard & Interaktiver Energieflussmonitor

Das **Dashboard** ist die zentrale Überwachungsansicht von GEMS.

| Desktop-Energiefluss-Dashboard | Mobile responsive Ansicht |
| :---: | :---: |
| ![Dashboard Hero](../../screenshots/dashboard.png) | ![Mobiles Dashboard](../../screenshots/dashboard_mobile.png) |

### 2.1 Interaktives Energiefluss-Diagramm
* **Dynamische Knotendarstellung:** Stromnetz, PV-Wechselrichter, Heimspeicher, Wallbox und Smart-Relais werden **nur** angezeigt, wenn sie konfiguriert und aktiv sind.
* **Animierte Leistungsvektoren:** Bewegte Partikellinien zeigen Richtung und Intensität des Energieflusses in Echtzeit an.
* **Detailansicht per Klick (Historien-Modal):** Ein Klick auf einen beliebigen Knoten (z. B. Netz, Heimspeicher, PV-Anlage, Wallbox) öffnet ein hochauflösendes Verlaufsdiagramm mit Energiesummen, Eigenverbrauchs- und Autarkiegrad sowie Zeitraumfiltern (Tag, Woche, Monat, Jahr).

| Heimspeicher-Telemetrie-Modal | PV-Erzeugungs-Modal |
| :---: | :---: |
| ![Heimspeicher-Historie](../../screenshots/dashboard_modal_battery.png) | ![PV-Historie](../../screenshots/dashboard_modal_solar.png) |

| Netzbezug-/Netzeinspeisung-Modal | Wallbox-Verlaufs-Modal |
| :---: | :---: |
| ![Netz-Historie](../../screenshots/dashboard_modal_grid.png) | ![Wallbox-Modal](../../screenshots/dashboard_modal_charger.png) |

### 2.2 Viertelstunden-Spitzenlastmonitor Flandern (*Capaciteitstarief*)
* **Originalgetreue OBIS-1.6.0-Erfassung:** Liest den aktuellen Viertelstunden-Leistungsmaximalwert direkt vom digitalen Stromzähler ein.
* **Prognostizierte Viertelstundenspitze:** Berechnet fortlaufend den erwarteten 15-Minuten-Mittelwert jedes Abrechnungsintervalls auf Basis der bereits bezogenen Energie und des momentanen Netzbezugs.
* **Monatliche Spitzenverfolgung & intelligente adaptive Obergrenze:** GEMS protokolliert das tatsächliche Monatsmaximum lokal. Tritt im laufenden Monat eine unvermeidbare Haushaltsspitze auf, hebt GEMS die Obergrenze dynamisch auf diesen Wert an, um maximale Ladeleistung ohne zusätzliche Kapazitätskosten zu ermöglichen.
* **Status-Badges:**
  * **NORMAL (Grün):** Prognostizierte Spitze $<80\%$ des Vertragslimits (`capacity_peak_limit_kw`).
  * **WARNUNG (Gelb/Amber):** Prognostizierte Spitze zwischen $80\%$ und $99\%$ des Vertragslimits.
  * **GEDROSSELT (Rot):** Prognostizierte Spitze $\ge 100\%$ des Vertragslimits; aktive Spitzenlastkappung greift.

### 2.3 Visueller PDF-Energiebericht-Export
* Erzeugt herunterladbare PDF-Berichte direkt aus dem Dashboard heraus.
* Auswahlmöglichkeiten für **Letzte Woche**, **Letzter Monat**, **Letzte 12 Monate** sowie **Gesamtzeitraum**.

---

## 3. Regionale Strategie-Engine

Wählen Sie Ihre aktive Betriebsstrategie unter **Einstellungen &rarr; Anlagenoptimierung (Settings &rarr; Site Optimization)**:

| Übersicht Strategie-Einstellungen | Betriebsstrategien & Modi |
| :---: | :---: |
| ![Tab Strategie-Einstellungen](../../screenshots/settings_strategy.png) | ![Strategiemodi](../../screenshots/settings_strategy_modes.png) |

```mermaid
flowchart TD
    Start["Regelschleife (jede Sekunde)"] --> ReadState["Netz-, PV-, Heimspeicher- & Wallbox-Status lesen"]
    ReadState --> ModeCheck{"Strategiemodus?"}

    ModeCheck -->|"Eco"| EcoMode["PV-Überschuss priorisieren: Heimspeicher -> Wallbox"]
    ModeCheck -->|"Flandern"| FlandersMode["15-Min-Prognose vs. adaptive Obergrenze prüfen"]
    ModeCheck -->|"Niederlande"| NLMode["Börsenstrompreis vs. MinProfitableExport prüfen"]

    FlandersMode -->|"Überschreitungsrisiko"| Throttling["Wallbox drosseln (16A -> 10A -> 6A -> 0A) & Heimspeicher entladen"]
    NLMode -->|"Preis < MinProfitableExport"| Curtailment["Wirkleistung des Wechselrichters abregeln"]
```

### 3.1 Eco-Strategie (`eco`)
* Maximiert den PV-Eigenverbrauch und den Autarkiegrad.
* Leitet überschüssige Solarenergie zuerst in den Heimspeicher, anschließend in die Wallbox und zuletzt an thermische Verbraucher bzw. Smart-Relais.

### 3.2 Spitzenlastkappung Flandern (`flanders`)
* Entwickelt für die Kapazitätstarif-Regelungen in Belgien (Flandern).
* Überwacht den gleitenden 15-Minuten-Mittelwert des Netzbezugs.
* Drosselt Wallboxen dynamisch und veranlasst eine Entladung des Heimspeichers, sobald der Gesamthaushaltsbedarf droht, die Viertelstundenspitze über `capacity_peak_limit_kw` zu drücken.
* Berücksichtigt `peak_shaving_buffer_w` als Sicherheitsreserve sowie schrittweises Hochregeln über `peak_shaving_rampup_w`, sobald sich die Last stabilisiert.

### 3.3 Smart Saldering & Nulleinspeisung Niederlande (`netherlands`)
* Adressiert Netzengpässe und Rückspeiseentgelte (*terugleverkosten*) in den Niederlanden.
* **Smart-Saldering-Option:** Bewertet EPEX-Spot-Börsenstrompreise in Echtzeit gegen `min_profitable_export_price` (sowie optionale jährliche Einspeisestaffel-Limits *Terugleverstaffel*).
* Fällt die Einspeisevergütung unter den Schwellenwert (oder wird negativ), regelt die Strategie die Wirkleistung des PV-Wechselrichters auf den momentanen Hausverbrauch ab, um unrentable Netzeinspeisung zu vermeiden.

### 3.4 Deutschland: Netzanschlussregeln, § 14a EnWG, *Solarspitzengesetz* & VDE-AR-N 4105 (`country: DE`)
* **§ 14a EnWG BNetzA BK6-22-300 *EMS-Steuerung* (`steuve_mode: "ems"` vs. `"direct"`):** Garantiert `4,2 kW` Mindest-Netzbezugsleistung, skaliert mit dem gesetzlichen BNetzA-Gleichzeitigkeitsfaktor (`GZF`) über `n` angemeldete Steuerbare Verbrauchseinrichtungen (*SteuVE*), verrechnet das Netzbezugslimit in Echtzeit mit lokalem PV-Überschuss vom Dach (sodass Wallboxen und Heimspeicher weiterhin mit Solarstrom laden) und schaltet SG-Ready-Wärmepumpen bei einem Dimmsignal über EEBUS `CS-LPC` oder **FNN Steuerbox** (`fnn_steuerbox`) in **Zustand 1 (*EVU-Sperre*)**.
* ***Solarspitzengesetz* (Februar 2025, § 9 & § 51 EEG):** Begrenzt die Netto-Netzeinspeisung auf `60 %` der installierten PV-Leistung in `kWp` (`de_eeg_60pct_cap_enabled`), nachdem Überschüsse in Heimspeicher, Wallboxen und Wärmepumpen geleitet wurden, und bewertet negative EPEX-Spot-DE-LU-Zeiten mit `0,00 €/kWh` Einspeisevergütung inklusive automatischer lokaler Abnahme bzw. Abregelung (`de_solarspitzen_neg_curtail`).
* **VDE-AR-N 4105 *Schieflastbegrenzung* (`de_schieflast_limit_enabled`):** Begrenzt einphasige Wallboxen und einphasige Speicher-Wechselrichter an dreiphasigen Hausanschlüssen auf maximal `4,6 kVA` (`20,0 A`) asymmetrische Phasenunsymmetrie.

### 3.5 Dynamische Preisarbitrage & Batterieverschleiß-Modellierung
* Berechnet optimale Ladefenster für den Heimspeicher anhand der Day-Ahead-EPEX-Spot-Börsenstrompreise.
* **Batteriedegradations- & Verschleißkosten:** Bezieht die konfigurierten Zyklen-Verschleißkosten ($€/\text{kWh}$) in die Preisspread-Berechnung ein, sodass ein Entladezyklus nur dann ausgeführt wird, wenn die Preisdifferenz die Batterie-Alterungskosten übersteigt.

### 3.6 Dreiphasiges, phasenbezogenes Lastmanagement
* Überwacht die Einzelphasenströme ($L_1, L_2, L_3$) von dreiphasigen P1-, deutschen optischen SML/D0-IR- oder Modbus-Stromzählern.
* Erzwingt `phase_limit_amps` (z. B. $25\text{ A}$ pro Phase). Nähert sich auch nur eine einzelne Phase dem Auslösestrom der Hausanschlusssicherung, werden Wallboxen sofort gedrosselt – unabhängig von der dreiphasigen Gesamtleistung.

---

## 4. Smart-Relais- & SG-Ready-Automatisierung

Konfigurieren Sie automatische Schaltregeln für Warmwasserboiler, Wärmepumpen und Großverbraucher unter **Einstellungen &rarr; Relais (Settings &rarr; Relays)**.

| Verwaltung smarter Relais | Relais-Automatisierungsregeln |
| :---: | :---: |
| ![Smart-Relais & Schalter](../../screenshots/settings_relays.png) | ![Relaisregeln](../../screenshots/settings_relays_rules.png) |

### 4.1 Parameter der Automatisierungsregeln
* **Bedingungstypen:**
  * `solar_export_exceeds`: Löst aus, wenn die Netzeinspeisung aus PV-Überschuss den Wert `threshold_watts` überschreitet.
  * `grid_import_below`: Löst aus, wenn der Netzbezug unter `threshold_watts` fällt.
  * `price_below`: Löst aus, wenn der dynamische Börsenstrompreis unter den konfigurierten Schwellenwert sinkt.
* **Taktschutz- & Sicherheits-Timer:**
  * `min_run_time_seconds`: Hält das Relais nach dem Einschalten für eine Mindestlaufzeit aktiv, um Verdichter (Kompressoren) und Schütze vor häufigem Takten zu schützen.
  * `min_off_time_seconds`: Hält das Relais vor dem erneuten Einschalten für eine Mindestruhezeit ausgeschaltet.

### 4.2 SG-Ready-Betriebszustände für Wärmepumpen
GEMS bildet Relais-Schaltzustände auf die standardisierten SG-Ready-Eingänge von Wärmepumpen ab:
1. **Zustand 1 (Netzsperre / EVU-Sperre):** Schaltet die Wärmepumpe bei extremen Lastspitzen oder § 14a-Dimmsignalen ab.
2. **Zustand 2 (Normalbetrieb):** Betrieb gemäß internem Zeit- und Thermostatprogramm der Wärmepumpe.
3. **Zustand 3 (PV-Überschuss-Empfehlung):** Erhöht die Temperatursollwerte, um überschüssige Energie thermisch zu speichern.
4. **Zustand 4 (Zwangs-Aufheizung / Anlaufbefehl):** Maximiert die thermische Speicherung bei negativen oder kostenlosen Börsenstrompreisen.

---

## 5. Dynamische Tarife & Vertragsberechnungen

GEMS berechnet den effektiven Strompreis in Echtzeit, indem regionale Steuern, Abgaben, Netzentgelte und Anbieterformeln auf die reinen Day-Ahead-EPEX-Spot-Preise angewendet werden.

| Energievertrag-Konfiguration | 24-Stunden-Tarifkurven-Visualisierung |
| :---: | :---: |
| ![Tab Energievertrag](../../screenshots/settings_contract.png) | ![Tarif-Visualisierung](../../screenshots/settings_contract_tariffs.png) |

### 5.1 Unterstützte regionale Anbieter-Presets
* **`Dynamic-DE` (§ 41a EnWG EPEX Spot DE-LU — Deutschland):** Presets für Tibber Deutschland, Ostrom SimplyDynamic, Octopus Energy Germany, Rabot Charge, aWATTar DE sowie E.ON / Vattenfall / EnBW Dynamic DE mit gesetzlichen Umlagen/Abgaben 2026, **`19 % MwSt`** und pauschalen oder **zeitvariablen Netzentgelten nach § 14a EnWG Modul 3** (`NT` `00:00–06:00` & `11:00–15:00`, `ST`, `HT` `17:00–21:00`).
* **Vattenfall Nederland FlexPrijs, Eneco Dynamic & Frank Energie (NL):** EPEX Spot NL (`15m`/`60m`) + gesetzliche *Energiebelasting* 2026/2027 + `21 %` BTW.
* **TotalEnergies Pixel Dynamic (BE):** EPEX Spot BE + Multiplikator + Aufschlag + Grundgebühr.
* **Mega Smart / Cosy Dynamic (BE):** Konfigurierbarer Verbrauchsmultiplikator, Vertriebsaufschlag und Einspeiseabschläge.
* **Bolt Dynamisch (BE):** 100 % lokaler dynamischer Ökostromtarif mit direkter Börsenpreis-Weitergabe.
* **Engie Dynamic & Flextime (BE):** Spot-Weitergabe und mehrstufige zeitabhängige Aufschläge.
* **Luminus, Eneco, Frank Energie, Ecopower, Dats 24, Octa+, Trevion, Aspiravi:** Regionale belgische Vertragsformeln.
* **Belgischer Zweitarif (Piek/Dal):** Standard-Hoch-/Niedertarife (inkl. verbindlichem 7-Tage/Woche *Walloon Classic Bihoraire*) mit 6 % BTW und VNB-Presets.
* **Enovos (Luxemburg):** Dynamische Preisgestaltung mit Creos-Netzentgelten.

### 5.2 Live-Visualisierung der effektiven 24-Stunden-Tarifkurve
Die integrierte Visualisierung gliedert die Stromkosten für jede Viertelstunde / Stunde in 4 gestapelte Komponenten:
1. **Reiner EPEX-Spot-Großhandelspreis (Börsenstrompreis)**
2. **Anbieteraufschlag & Grundgebühr**
3. **Verteil- & Übertragungsnetzentgelte (Fluvius / ORES / RESA / SIBELGA / deutsche *Netzentgelte* inkl. § 14a Modul 3 `NT`/`ST`/`HT`)**
4. **Gesetzliche Steuern, Umlagen & regionale Mehrwertsteuer (`6 %` BE / `21 %` NL / `19 %` DE)**
Zusätzlich wird eine gestufte Kurve für die **PV-Einspeisevergütung** mit automatischen **Warnungen zur Abregelung bei Negativpreisen** überlagert.

---

## 6. Geräteverwaltung & Modbus-Diagnose

Verwalten Sie die gesamte Anlagenhardware unter **Einstellungen &rarr; Geräte (Settings &rarr; Devices)**.

| Verwaltung konfigurierter Geräte | Assistent zum Hinzufügen von Geräten |
| :---: | :---: |
| ![Tab Geräteverwaltung](../../screenshots/settings_devices.png) | ![Modal Gerät hinzufügen](../../screenshots/settings_devices_add_modal.png) |

### 6.1 Serieller Bus- & Netzwerk-Scanner
* Klicken Sie in der Seitenleiste auf **Scanner**, um sowohl physische USB-/RS-485-Schnittstellen als auch IP-Endpunkte in Ihrem lokalen Subnetz zu erkennen.
* **Erkennung serieller Ports & RS-485-Busse:** Erkennt automatisch DSMR-/e-MUCS-P1-Zähler, deutsche optische USB-SML/D0-IR-Leseköpfe für mME/iMSys (`sml_usb_ir`) sowie RS-485-Modbus-RTU-Wechselrichter, Wallboxen und Energiezähler (inkl. Baudrate, Parität, Slave-ID und persistenter `/dev/serial/by-id/*`-Pfade) – mit Ein-Klick-Vorausfüllung **+ Konfigurieren** und einem **erweiterten RS-485-Bus-Sweep** für benutzerdefinierte Multi-Drop-Slave-ID-Bereiche.
* **Lokaler Subnetz-Scanner:** Erkennt automatisch den GEMS Controller selbst (`THIS GEMS CONTROLLER`) und findet PV-Wechselrichter, Heimspeicher, Smart Meter, Smart-Relais und Wallboxen im lokalen Netzwerk – auch bei Anbindung über generische WLAN-/Ethernet-Dongles.

![Hardware-Scanner](../../screenshots/scanner.png)

### 6.2 Erreichbarkeitstest für Geräte
* Klicken Sie in einem beliebigen Gerätedialog auf **Verbindung testen (Test Connection)**.
* Führt eine sofortige LAN- oder serielle Erreichbarkeitsprüfung durch, misst die Antwortzeit ($ms$) und bestätigt die Konnektivität vor dem Speichern.

---

## 7. Ladeinfrastruktur: Modbus TCP & nativer OCPP-Server

### 7.1 Modbus-TCP-Feldbussteuerung (empfohlen & bevorzugt)
**Modbus TCP ist die bevorzugte Anschlussart für Wallboxen**:
* **Reaktionszeit unter einer Sekunde:** Über Modbus-Register liest GEMS Phasenströme und schreibt Strombegrenzungen (6 A bis 32 A) unmittelbar ohne WebSocket-Latenz – entscheidend für reaktive Spitzenlastkappung, § 14a-Dimmen und präzises PV-Überschussladen.
* **Koexistenz mit CPO- / Dienstwagen-Abrechnung:** Ist Ihre Wallbox per OCPP mit einem externen Charge Point Operator (CPO) oder einem Arbeitgeber-Erstattungsdienst verbunden, steuert GEMS die Ladeleistung lokal über Modbus TCP, *ohne den Cloud-Abrechnungsdienst zu trennen oder zu beeinträchtigen*.

```mermaid
sequenceDiagram
    participant EVSE as Wallbox (RAEDIAN / Alfen / KEBA / Mennekes / ABB)
    participant GEMS as Lokaler GEMS Feldbus-Controller
    participant Logic as GEMS Optimierungs-Engine
    participant CPO as Externes CPO-CSMS (optional)

    Note over EVSE,CPO: OCPP-Verbindung zu externer CPO-Plattform (unverändert)
    loop Alle 1s - 5s
        GEMS->>EVSE: Holding-/Input-Register lesen (Wirkleistung, Ströme L1/L2/L3)
        EVSE-->>GEMS: Telemetriedaten
        GEMS->>Logic: Netz + PV + Heimspeicher + Wallbox aggregieren
        Logic->>GEMS: Leistungsgrenze oder PV-Überschussstrom berechnen
        GEMS->>EVSE: Holding-Register schreiben (Stromlimit: 6A - 32A)
    end
```

### 7.2 Nativer OCPP-1.6-J-Server & optionaler CSMS-Pass-Through-Proxy
Für Wallboxen ohne Modbus TCP enthält GEMS einen integrierten, abhängigkeitsfreien **OCPP-1.6-J-Server** (`ws://<pi-ip>:8887/<ChargePointID>` und `ws://<pi-ip>:8080/api/ocpp/<ChargePointID>`):

```mermaid
sequenceDiagram
    participant EVSE as Wallbox (RAEDIAN / Wallbox / Huawei / Generisches OCPP)
    participant GEMS as Nativer GEMS OCPP-Server
    participant Logic as GEMS Optimierungs-Engine

    EVSE->>GEMS: WebSocket-Verbindung (ws://<pi-ip>:8887/<ChargePointID>)
    GEMS->>EVSE: BootNotification-Antwort (Accepted)
    loop Alle 5s
        EVSE->>GEMS: StatusNotification / MeterValues (Leistung W, Strom A)
        GEMS->>Logic: Anlagentelemetrie aggregieren
        Logic->>GEMS: Sicheren Strom-Sollwert berechnen
        GEMS->>EVSE: SetChargingProfile (Stromlimit in A)
    end
```

> [!IMPORTANT]
> **Local-First-Autonomie & optionale CPO-Koexistenz:** Wallboxen kommunizieren direkt über lokales LAN-Modbus-TCP oder LAN-WebSockets mit der lokalen GEMS-Appliance, sodass Laden und dynamisches Lastmanagement (DLB) auch bei Internetausfällen ohne Unterbrechung weiterlaufen. Ist bei reinen OCPP-Wallboxen eine externe CPO-Erstattung erforderlich, leitet der optionale **Straight-Through OCPP-Proxy** den Upstream-CSMS-Datenverkehr weiter und erzwingt gleichzeitig die lokalen Strombegrenzungen direkt am Edge-Controller.

---

## 8. Systemwartung, Protokolle & Updates

| Systemidentität & signierte Updates | Webhook-Alarme & Berichte |
| :---: | :---: |
| ![Tab Systeminfo](../../screenshots/settings_system_info.png) | ![Tab Benachrichtigungen](../../screenshots/settings_notifications.png) |

### 8.1 Echtzeit-Logger & technischer Export
* Live-Anzeige der Systemprotokolle, filterbar nach Schweregrad (`INFO`, `WARN`, `ERROR`, `DEBUG`).
* Export vollständiger technischer Diagnoseprotokolle als strukturierte `.txt`-Datei.

![Diagnose-Logger](../../screenshots/logger.png)

### 8.2 Signierte Over-the-Air- & Offline-Systemupdates
* Navigieren Sie zu **Einstellungen &rarr; Systeminfo (Settings &rarr; System Info)**, um nach offiziell signierten Release-Versionen zu suchen oder eine signierte Offline-Firmware-Datei hochzuladen.
* Klicken Sie auf **Update installieren (Install Update)**: Vor der nahtlosen Aktualisierung (unter vollständigem Erhalt der lokalen Datenbank und Einstellungen) prüft GEMS die kryptografische Ed25519-Signatur sowie den SHA-256-Prüfwert des Pakets.

---
*Handbuchversion 9.78.0 — GEMS Dokumentationsteam*
