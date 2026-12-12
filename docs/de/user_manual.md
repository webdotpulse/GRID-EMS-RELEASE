# GEMS Benutzerhandbuch

> 🌐 **Sprache / Language / Taal / Langue:** [English](../user_manual.md) | [Nederlands](../nl/user_manual.md) | [Français](../fr/user_manual.md) | **Deutsch**

Willkommen im umfassenden Benutzerhandbuch für **GEMS (Grid Energy Management System von New Energy Grid)**. GEMS ist ein schlankes, reaktionsschnelles und vollständig über die Weboberfläche bedienbares Energiemanagementsystem für Privathaushalte, Gewerbeanlagen und E-Ladeflotten. Dieses Handbuch erläutert Schritt für Schritt, wie Sie Ihr intelligentes Energiesystem einrichten, konfigurieren und mit sämtlichen Funktionen und Parametern optimal nutzen.

> [!TIP]
> **Offizielle Praxishandbücher herunterladen (PDF):**
> - 📕 **[GEMS Installations- & Inbetriebnahmehandbuch (PDF)](../../manuals/de/gems-installer-manual-de.pdf)** (5,8 MB)
> - 📗 **[GEMS Benutzerhandbuch für Hausbesitzer (PDF)](../../manuals/de/gems-user-manual-de.pdf)** (3,6 MB)
> - ☁️ **[GEMS GRID-EMS-SERVER Verbindungshandbuch (PDF)](../../manuals/de/gems-server-connection-manual-de.pdf)** (1,0 MB)
> - 💻 **[Interaktives Dokumentationsportal](../../manuals/de/index.html)**

---

## 1. Einführung & Architekturübersicht

GEMS fungiert als zentrale Schaltstelle Ihres lokalen Energie-Ökosystems und vernetzt Hausanschluss, Photovoltaik, Heimspeicher, Wallbox und Smart-Relais. Durch die lückenlose Echtzeitüberwachung der Leistungsflüsse und die Umsetzung Ihrer Optimierungsstrategien senkt GEMS Stromkosten, steigert Eigenverbrauch und Autarkiegrad und schützt vor hohen Leistungs- und Netzentgelten.

### Grundprinzipien
* **Vollständig UI-gesteuert:** Kein Editieren von YAML- oder Textdateien erforderlich. Jedes Gerät und jede Optimierungsregel wird direkt in der Weboberfläche konfiguriert.
* **234 Hardware-Templates:** Sofort einsatzbereite Unterstützung für 228 physische Hardware-Profile (plus 6 integrierte Simulationsprofile) aus den Bereichen PV-Wechselrichter, Heimspeicher (BESS), Wallboxen (Modbus TCP/RTU, OCPP 1.6-J, EEBUS, REST), digitale P1-Zähler, deutsche optische SML/D0-IR-Leseköpfe, EEBUS- & Modbus-Zähler, FNN Steuerbox VNB-Relais, stufenlose PV-Heizstäbe (Solar Diverter), SG-Ready- & EEBUS-Wärmepumpen sowie Smart-Relais.
* **Reaktionsschnelle Echtzeit-Oberfläche:** Moderne Browser-Oberfläche mit Live-Leistungsaktualisierungen unter einer Sekunde auf Desktop und Smartphone.
* **Hochzuverlässige lokale Datenhaltung:** Ausgelegt auf 24/7-Dauerbetrieb mit lokaler historischer Energietelemetrie.
* **Datenschutz an erster Stelle:** Alle Mess- und Steuerungsdaten werden lokal in Ihrem Gebäude verarbeitet und gespeichert.

---

## 2. Controller-Aufbau & Erstzugriff

1. **GEMS Controller montieren:** Platzieren Sie den vorkonfigurierten GEMS Controller an einem trockenen, belüfteten Ort in der Nähe des Zählerschranks.
2. **Feldkabel anschließen (spannungslos):** Verbinden Sie Ihr aktives P1-Smart-Meter-Kabel (USB-auf-RJ12), den deutschen optischen USB-SML/D0-IR-Lesekopf (`9600 8N1`) und/oder einen galvanisch getrennten USB-RS485-Adapter mit den USB-Ports des Controllers.
3. **Ethernet-Kabel & mitgeliefertes Netzteil anschließen:** Verbinden Sie ein Cat5e/Cat6-Ethernet-Kabel mit Ihrem Router oder Switch und schließen Sie anschließend das originale GEMS-Netzteil an.
4. **`http://ems.local` öffnen:** Rufen Sie in einem beliebigen Browser im selben lokalen Netzwerk `http://ems.local` (oder die lokale IP-Adresse des Controllers) auf.
5. **Geführten Inbetriebnahme-Assistenten ausführen:** Beim ersten Aufruf führt Sie der 4-stufige Assistent durch Sprache & Standort (`NL`, `FR`, `EN`, `DE`), elektrische Hausanschlussgrenzen (Hauptsicherung, Netztopologie, regionale Obergrenze), Zählererkennung, Einbindung von PV-/Speicher-/Wallbox-Hardware sowie Einrichtung Ihres Stromvertrags.

---

## 3. Dashboard & Echtzeit-Überwachung

| Desktop-Energiefluss-Dashboard | Mobile responsive Ansicht |
| :---: | :---: |
| ![GEMS Dashboard](../../screenshots/dashboard.png) | ![Mobiles Dashboard](../../screenshots/dashboard_mobile.png) |

* **Interaktive Energiefluss-Grafik:** Zeigt aktive Energieknoten (Netz, PV, Heimspeicher, Wallbox, Haus). Nicht konfigurierte oder inaktive Knoten werden intelligent ausgeblendet.
* **Live-Standortwetter & atmosphärischer Himmelsstatus:** Zeigt eine dezente atmosphärische Hintergrundtönung sowie eine rahmenlose Wetteranzeige oben links im Energiefluss-Canvas (Temperatur, lokalisierte Wetterlage, Bewölkung und tagsüber Solarstrahlung bzw. nachts Windgeschwindigkeit am Desktop; kompaktes Symbol, Temperatur und Kurztext mobil). Ein Klick öffnet das 24-Stunden-Solarprognose-Modal; im Offline- oder unkonfigurierten Zustand blendet sich die Anzeige automatisch aus.
* **Detailansicht per Klick:** Ein Klick auf jeden einzelnen Knoten im Energiefluss-Diagramm öffnet detaillierte historische Liniendiagramme, Energiebilanzen und Zeitraumfilter (Tag, Woche, Monat, Jahr).

| PV-Historien-Modal | Heimspeicher-Telemetrie-Modal |
| :---: | :---: |
| ![PV-Historie](../../screenshots/dashboard_modal_solar.png) | ![Heimspeicher-Historie](../../screenshots/dashboard_modal_battery.png) |

| Netz-Historien-Modal | Wallbox-Modal |
| :---: | :---: |
| ![Netz-Historie](../../screenshots/dashboard_modal_grid.png) | ![Wallbox-Modal](../../screenshots/dashboard_modal_charger.png) |

* **Kennzahlen-Board & geschätzte GRID-EMS-Einsparungen:** Liefert eine aggregierte Tages-/Monats-/Jahresübersicht zu PV-Ertrag, Netzbezug, Netzeinspeisung, Eigenverbrauchs-/Autarkiegrad sowie eine Live-Karte **Geschätzte GRID-EMS-Einsparungen**, die reale Euro-Ersparnisse auf **PV-Eigenverbrauch**, **Batteriearbitrage**, **Smartes Off-Peak-Laden & Negativpreis-Schutz** sowie (ausschließlich in Flandern) **Spitzenlastkappung** aufschlüsselt.
* **Strikt länderisolierte Ansichten:** Flämische 15-Minuten-*Capaciteitstarief*-Anzeigen und belgische Elia-Strommix-Badges erscheinen ausschließlich auf belgischen/flämischen Anlagen, während niederländische (`NL`) Standorte übersichtliche `3×25A`-Phasensicherungs- und *Smart-Saldering*-Werte und deutsche (`DE`) Standorte EnWG-/EEG-/VDE-Anzeigen ohne fremde Tarifbegriffe zeigen.
* **Live-Sicherheits- & Statusbanner:** Sowohl auf dem Desktop als auch mobil erscheinen deutliche Echtzeit-Warnbanner, sobald der primäre Netzzähler offline geht (inkl. Bestätigung des sicheren EV-Fallback-Stroms), Live-Telemetrie veraltet ist oder Geräte ausfallen (Offline-Geräte werden automatisch aus den Live-Leistungssummen ausgeschlossen), der Hausanschlussschutz Lasten über `1×230V`, `3×230V` Dreieck oder `3×400V+N` aktiv drosselt oder ein Gerät Kommunikationsfehler meldet.
* **Spitzenlastbewusste 24h-Batterieprognose & EV-Abfahrtsziel:** Klicken Sie im Dashboard auf die Batterie-Karte, um den 24-Stunden-Fahrplan (inkl. morgendlicher **Solar-Reserve `solar_hold`** vor Negativpreis-Nachmittagen) zu prüfen, und legen Sie pro Wallbox wie **RAEDIAN** optional **Ziel-Ladeenergie (`+kWh`)** und **Abfahrtszeit (`HH:MM`)** fest (erfasst ausschließlich über den Wallbox-Zähler, ganz ohne Fahrzeug-APIs).
* **Automatische P1-M-Bus-Gas- (`m³`) & Wasser- (`m³` / `L`) Unterzähler:** Sobald ein digitaler Gaszähler (`0-n:24.1.0(003)`) oder Trinkwasserzähler (`0-n:24.1.0(007)`) mit Ihrem P1-Smart-Meter gekoppelt ist — oder über HomeWizard, YouLess, ESPHome bzw. Custom Modbus gelesen wird — erscheinen im Dashboard, als Schnellzugriff im Energiefluss sowie im **Netz-Historien-Modal** automatisch **Unterzähler (P1 M-Bus)**-Karten mit Tages-/Monats-/Jahresverbrauch, kumulierten Zählerständen und interaktiven Balkendiagrammen (bei reinen Stromanlagen automatisch ausgeblendet).
* **Druckbare PDF-Leistungsberichte:** Exportieren Sie formatierte Tages-, Wochen-, Monats- oder Jahresberichte als PDF (inkl. aufgeschlüsselter finanzieller Einsparungen sowie Gas-/Wasser-Unterzählern) direkt aus dem Dashboard.

---

## 4. Globale Einstellungen & Konfiguration

Öffnen Sie die Ansicht **Einstellungen (Settings)** über die Navigations-Seitenleiste (ein-/ausklappbar über die Menüschaltfläche in der oberen Leiste), um systemweite Regeln und Energieverträge festzulegen.

### 4.1 Anlagenoptimierung (Strategiemodus)

| Übersicht Strategie-Einstellungen | Betriebsstrategien & Modi |
| :---: | :---: |
| ![Tab Strategie](../../screenshots/settings_strategy.png) | ![Strategiemodi](../../screenshots/settings_strategy_modes.png) |

* **`strategy_mode`:** Wählt das primäre Betriebsverhalten des Systems.
  * **Eco:** Maximiert den Eigenverbrauch von Solarstrom. Versorgt zuerst Hausverbraucher, Heimspeicher und Wallbox mit PV-Überschuss vor der Netzeinspeisung.
  * **Flanders:** Aktiviert die prädiktive Spitzenlastkappung gemäß belgisch-flämischem Kapazitätstarif. Berechnet prognostizierte 15-Minuten-Viertelstundenspitzen und drosselt Wallboxen sowie entlädt Heimspeicher dynamisch, um unter `capacity_peak_limit_kw` zu bleiben.
  * **Netherlands:** Konzentriert sich auf die Minimierung oder vollständige Vermeidung der Netzeinspeisung (Nulleinspeisung) und regelt Wechselrichter aktiv ab, wenn die Einspeisung `allowed_grid_export_kw` erreicht oder die Vergütung negativ wird.
* **`capacity_peak_limit_kw`:** Maximal zulässiger 15-Minuten-Durchschnitts-Netzbezug (z. B. `2.5` kW).
* **`peak_shaving_buffer_w`:** Sicherheitsabstand vor Erreichen des Spitzenlastlimits (z. B. `200` W).
* **`peak_shaving_rampup_w`:** Hochlauf-Leistungsschritt bei wieder freiwerdender Kapazität (Standard `500` W).
* **Smart Adaptive Ceiling:** Passt die Obergrenze der Spitzenlastkappung dynamisch an die höchste im laufenden Kalendermonat bereits aufgetretene 15-Minuten-Spitze an, um maximale Ladegeschwindigkeit ohne höhere Kapazitätskosten zu erreichen.

### 4.2 Batteriearbitrage & Zeitpläne

* **`battery_grid_charge_strategy`:**
  * `price_only`: Lädt aus dem Netz, sobald der EPEX-Spot-Börsenstrompreis unter `force_charge_below_euro` sinkt.
  * `super_dal_only`: Beschränkt das Netzladen auf festgelegte Niedrigtarif-Vertragsfenster (z. B. Engie Superdal).
  * `hybrid`: Kombiniert Börsenpreis-Schwellenwerte mit vertraglichen Niedrigtarif-Fenstern.
  * `dynamic_forecast`: Berechnet optimale Lade-/Entladefahrpläne auf Basis von Solarprognosen und Grundlast.
* **`force_charge_below_euro`:** Börsenpreis-Schwelle (€/kWh) zum Starten der Zwangs-Netzladung.
* **`force_discharge_above_euro`:** Börsenpreis-Schwelle (€/kWh), ab der eine Batterieeinspeisung ins Netz erlaubt wird.
* **`min_battery_soc` & `max_battery_soc`:** Konfigurierbare Entlade-Untergrenze (`0 %–80 %`, Standard `10 %`) und Lade-Obergrenze (`50 %–100 %`, Standard `100 %`) zum Schutz der Batteriegesundheit und Reservekapazität.
* **`solar_forecast_enabled`:** Aktiviert oder deaktiviert die 24-Stunden-Solarstrahlungsprognose sowie die morgendliche Solar-Reserve (`solar_hold`).
* **EV-Flotten-Prioritätsstufen (`fleet_priority`):** Im Multi-Charger-Modus `Priority Queue` folgen Ladepunkte fünf geordneten Stufen (`VIP > High > Normal > Low > Solar Only`).

### 4.3 Energieverträge & 24-Stunden-Tarifkurven-Visualisierung

| Energievertrag-Konfiguration | 24-Stunden-Tarifkurven-Visualisierung |
| :---: | :---: |
| ![Tab Energievertrag](../../screenshots/settings_contract.png) | ![Tarif-Visualisierung](../../screenshots/settings_contract_tariffs.png) |

* **`contract_type`:** Native Presets für deutsche dynamische Verträge (**`Dynamic-DE` § 41a EnWG EPEX Spot DE-LU** inkl. Tibber Deutschland, Ostrom SimplyDynamic, Octopus Energy Germany, Rabot Charge, aWATTar DE sowie E.ON / Vattenfall / EnBW Dynamic DE), niederländische dynamische Verträge (**Vattenfall Nederland — FlexPrijs, Eneco Dynamic, Frank Energie Dynamic**), belgische dynamische Verträge (**TotalEnergies Pixel Dynamic, Mega Smart/Cosy Dynamic, Bolt Dynamisch, Engie Dynamic / Flextime, Luminus Dynamic, Ecopower, Dats 24, Octa+, Trevion, Aspiravi**), belgischen Zweitarif (Piek/Dal + 6 % BTW), Enovos Dynamic (Luxemburg) sowie generische Fest-/Dynamiktarife (inkl. niederländischer Post-2027-*saldering*-Einspeisekosten `fixed_feed_in_cost_kwh`, Hinweis auf `>= 50 %`-Mindesteinspeisevergütung und `15m`- vs. `60m`-Abrechnungsgranularität).
* **VNB-Netzentgelt- & Steuer-Presets:** Integrierte regionale Presets für gesetzliche deutsche Umlagen 2026 + **zeitvariable Netzentgelte nach § 14a EnWG Modul 3** (`NT`/`ST`/`HT` + `19 % MwSt`), gesetzliche niederländische Netto-*Energiebelasting* (**2026: `0,09161 €/kWh`** / **2027: `0,08802 €/kWh`** + 21 % BTW), Fluvius (Flandern), ORES & RESA (Wallonie pauschal oder CWaPE 7-Tage/Woche **`Tarif Impact`** `ECO`/`MEDIUM`/`PIC`), SIBELGA (Brüssel) sowie belgische föderale Sonderverbrauchsteuer 2027 (`0,0392 €/kWh` exkl. 6 % BTW).
* **Live-24-Stunden-Tarifvisualisierung:** Gestapelte Echtzeit-Kostenkurve (`15m` / `60m`) für EPEX-Spot-Großhandelspreis, Anbieteraufschlag, VNB-Netzentgelt / Energiesteuer (farblich markiert nach `NT`/`ST`/`HT` in Deutschland und `ECO`/`MEDIUM`/`PIC` in der Wallonie), MwSt (`6 %` BE / `21 %` NL / `19 %` DE), dynamische PV-Einspeisevergütung und Warnungen zur Abregelung bei Negativpreisen.

### 4.4 Geführter Strategie-Berater & Automatisches Erst-Sicherungsprofil

* **Automatische Erstsicherung:** Wenn Sie den **Strategie-Berater** zum **allerersten Mal** auf einem Controller ohne gespeicherte Profile anwenden, legt GEMS automatisch ein **benanntes und datiertes Sicherungsprofil** unter **Einstellungen → Gespeicherte Profile** an (bei späteren Änderungen entstehen keine Duplikate). So können Sie Ihre Ausgangskonfiguration jederzeit mit einem Klick wiederherstellen.
* **§ 14a EnWG — Automatische Netzbetreibersignale vs. Manueller Test-Override:** Auf deutschen (`DE`) Anlagen greift die § 14a-Dimmung automatisch, sobald Ihr Netzbetreiber über **EEBUS (LPC)** oder die **FNN-Steuerbox (`fnn_steuerbox`)** ein Signal sendet. Belassen Sie den Schalter **Manueller / Test-Override** im Normalbetrieb auf **Auto (Standby)** — aktivieren Sie **Jetzt aktiv (24/7)** ausschließlich für Inbetriebnahme- oder Funktionstests.

---

## 5. Geräteverwaltung & Schritt-für-Schritt-Einbindung

GEMS enthält **228 native Hardware-Templates** (plus 6 integrierte Simulationsprofile — **insgesamt 234**). Das Hinzufügen von Hardware erfolgt zu 100 % über die Weboberfläche.

| Verwaltung konfigurierter Geräte | Assistent für Gerätekategorien |
| :---: | :---: |
| ![Tab Geräte](../../screenshots/settings_devices.png) | ![Modal Gerät hinzufügen](../../screenshots/settings_devices_add_modal.png) |

### Universeller 4-Schritte-Einbindungsprozess

1. **Serieller Bus- & Subnetz-Scan:** Klicken Sie in der Seitenleiste auf **Scanner** (im **Zertifizierten Installateurmodus**), um Hardware automatisch zu finden:
   * **Serielle Ports scannen:** Erkennt automatisch DSMR-/e-MUCS-P1-Zähler sowie RS-485-Modbus-RTU-Wechselrichter, Wallboxen und Energiezähler über persistente `/dev/serial/by-id/*`-USB-Adapter und Onboard-UART-Ports (inkl. Baudrate, Parität und Slave-ID) — mit Ein-Klick-Übernahme **+ Konfigurieren** und optionalem **erweitertem RS-485-Bus-Sweep**.
   * **Subnetz scannen:** Erkennt automatisch den GEMS Controller selbst (`THIS GEMS CONTROLLER`) und identifiziert LAN-Geräte anhand von IP, Hostname (mDNS/UPnP/NetBIOS), 24/28/36-Bit-IEEE-MAC-OUI-Datenbanken sowie Protokoll-Fingerprinting auf offenen Energie-Ports (`502`, `80/443`, `8080`, `8887`) für Solis, RAEDIAN, Shelly und weitere Energiegeräte.

   ![Hardware-Scanner](../../screenshots/scanner.png)

2. **Hardware-Vorbereitung:**
   * **Modbus-Wechselrichter:** Aktivieren Sie Modbus TCP oder RS-485 Modbus RTU im Dongle bzw. Menü Ihres Wechselrichters (z. B. Solis S5/S6 Hybrid, SMA Speedwire / SunSpec, SolarEdge SetApp Port 1502).
   * **Wallboxen:** Aktivieren Sie Modbus TCP / RTU in Ihrer Wallbox (bevorzugt für Drosselung unter einer Sekunde & Koexistenz mit externen CPO-Abrechnungsplattformen, z. B. RAEDIAN NEO / NEX / Gemini), oder tragen Sie für natives OCPP in der Wallbox-App `ws://<GEMS-IP>:8887/<ChargePointID>` als Central-System-URL ein.
   * **Lokale REST-Zähler/-Relais:** Aktivieren Sie die *Local API* bei Netzwerk-P1-Zählern oder Gen2 RPC bei Shelly-Geräten.
   * **Serielle P1- & RS-485-Adapter:** Stecken Sie RJ12-/USB-RS485-Kabel in den GEMS Controller und klicken Sie auf **Serielle Geräte automatisch erkennen** (oder wählen Sie den persistenten `/dev/serial/by-id/*`-Schnellauswahl-Chip), sodass Portzuordnungen nach Neustarts niemals vertauscht werden.

3. **Gerät in der UI hinzufügen:** Öffnen Sie **Einstellungen &rarr; Geräte** (entsperren Sie den **Installateurmodus** über das dezente Schloss-Symbol im Kopf von *Einstellungen*) und klicken Sie auf **+ Gerät hinzufügen**. Standardmäßig werden verifizierte kommerzielle Templates angezeigt; aktivieren Sie **Experimentelle Treiber anzeigen**, um **experimentelle** oder **reine Monitoring-Templates** einzublenden. Die optionale Modulkarte **EV-Flottencluster & dynamisches Lastmanagement (DLB)** befindet sich am unteren Ende der Geräteseite unterhalb der Einzelgeräteverwaltung. Kategorie wählen, Template selektieren, Parameter eintragen und auf **Gerät speichern** klicken.

| Wechselrichter Modbus-Setup | Smart-Meter P1-Setup | Wallbox-Setup |
| :---: | :---: | :---: |
| ![Wechselrichter-Formular](../../screenshots/settings_devices_inverter_form.png) | ![Zähler-Formular](../../screenshots/settings_devices_meter_form.png) | ![Wallbox-Formular](../../screenshots/settings_devices_charger_form.png) |

4. **Status prüfen:** Vergewissern Sie sich, dass die Gerätekarte <span style="color:#10b981; font-weight:bold;">● Online</span> anzeigt, und prüfen Sie die Live-Leistung im Dashboard.

---

### 5.1 PV- & Hybrid-Wechselrichter (44 Templates — plus 22 dedizierte BESS-Templates)

| Template | Marke & Serie | Protokoll | Standard-Port | Slave-ID | Abregelung & BESS-Steuerung |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `solis_hybrid` / `solis_inverter` | **Solis Hybrid (S5 / S6 1- & 3-phasig)** *(Primäre Referenz)* | Modbus TCP | `502` / `8899` | `1` | Ja (Verifiziert) |
| `solis_retrofit` | **Solis Retrofit Inverter (RAI / S6-EA1P AC-Speicher)** *(Primäre Referenz)* | Modbus TCP | `502` / `8899` | `1` | Ja (Verifiziert) |
| `e3dc_hauskraftwerk` | E3/DC S10 Hauskraftwerk (E / X / SE / PRO / MINI) | Modbus TCP (Simple-Mode) | `502` | `1` | Nur Telemetrie (Nur-Lese-Modus; RSCP-Port `5033` für Steuerung erforderlich) |
| `rct_power` | RCT Power Storage DC / Storage AC | Natives Binär-TCP | `8899` | — | Ja (Speicher + PV-Limit) |
| `senec_home` *(BESS)* | SENEC.Home V2.1 / V3 hybrid / P4 | Lokales HTTPS JSON (`/lala.cgi`) | `443` / `80` | — | Ja (Verifiziertes BESS) |
| `huawei_inverter` | Huawei SUN2000 (L1/M1/M2/M3/MB0 + LUNA2000) | Modbus TCP | `502` | `1` (oder `2`) | Ja (Verifiziert) |
| `sma_inverter` | SMA Sunny Boy / Tripower / Storage | Modbus TCP | `502` | `126` (oder `3`) | Ja (Verifiziert) |
| `fronius_inverter` | Fronius Gen24 Plus / Symo / Primo | Modbus TCP SunSpec | `502` | `1` | Ja (M123 + M124 StorCtl) |
| `solaredge_inverter` / `solaredge_3phase` | SolarEdge 1- & 3-phasig (SetApp + StorEdge) | Modbus TCP SunSpec | `1502` (oder `502`) | `1` | Ja (Limit + Remote Storage) |
| `sungrow_inverter` | Sungrow Hybrid (SH5.0 - SH10RT / SH25T) | Modbus TCP | `502` | `1` | Ja (Abregelung + EMS Forced) |
| `victron_inverter` | Victron Cerbo GX / MultiPlus-II / Venus OS | Modbus TCP | `502` | `100` / `228` | Ja (ESS Grid Setpoint + PV-Limit) |
| `goodwe_inverter` | GoodWe Hybrid (ET / EH / BT / BH) | Modbus TCP | `502` / `8899` | `247` | Ja (EMS Power Mode + Abregelung) |
| `growatt_inverter` | Growatt (SPH / MIN / MOD / MID) | Modbus TCP | `502` | `1` | Ja (Active Rate + EMS Time-Slot) |
| `solax_inverter` | SolaX Hybrid (X1 / X3 Gen 3/4) | Modbus TCP | `502` | `1` | Ja (Modbus Remote Control) |
| `sofarsolar_hybrid` | SofarSolar (HYD / G3 / AMASS) | Modbus TCP | `8899` / `502` | `1` | Ja (Passive Mode + Exportlimit) |
| `deye_inverter` | Deye / Sunsynk Hybrid-Wechselrichter | Modbus TCP | `502` / `8899` | `1` | Ja (Sell Power + Remote Charge) |
| `foxess_inverter` | FoxESS Hybrid (H1 / H3 / H3-Pro / AC1) | Modbus TCP | `502` | `1` / `247` | Ja (Work Mode + Laden/Entladen) |
| `sigenergy_hybrid` | Sigenergy SigenStor (5-in-1 ESS) | Modbus TCP | `502` | `1` | Ja (Plant Remote EMS Control) |
| `kostal_plenticore` | KOSTAL Plenticore plus / G2 / G3 & BI | Modbus TCP SunSpec | `1502` | `71` | Ja (Batterie Laden/Entladen + Limit) |
| `fenecon_fems` | FENECON Home 10/20/30 (FEMS / OpenEMS) | Modbus TCP | `502` | `1` | Ja (ESS Wirkleistung + PV-Limit) |
| `hoymiles_dtu` / `apsystems_ez1` | Hoymiles DTU-Pro-S & APsystems EZ1-M Mikrowechselrichter | Modbus TCP / Lokales REST | `502` / `8050` | `1` / — | Ja (Dynamisches Leistungslimit) |
| `enerlution_inverter` | Enerlution Hybrid-Wechselrichter | Modbus TCP | `502` | `1` | Ja |
| `alpha_ess_inverter` | Alpha ESS Storion (SMILE5 / SMILE-T10 / G3) | Modbus TCP | `502` / `8502` | `85` | Ja (Dispatch Mode) |
| `anker_inverter` | Anker SOLIX X1 Hybrid | Modbus TCP | `502` | `1` | Ja |
| `abb_fimer_inverter` | ABB / Fimer Solar & Hybrid (UNO-DM/REACT 2) | Modbus SunSpec | `502` | `1` | Ja (M123 + M124 StorCtl) |
| `autarco_inverter` | Autarco SX / MX / LX Serie | Modbus TCP | `502` | `1` | Ja |
| `chisage_ess` | Chisage ESS Hybrid-Wechselrichter (3 kW–50 kW) | Modbus TCP | `502` | `1` | Ja |
| `delta_inverter` | Delta M6A / M8A / M10A / RPI Serie | Modbus SunSpec | `502` | `1` | Ja (SunSpec M123) |
| `hyxipower_inverter` | HYXiPOWER Privat- & Gewerbe-Wechselrichter | Modbus TCP | `502` | `1` | Ja |
| `kstar_inverter` | KSTAR BluE Serie Hybrid-Wechselrichter | Modbus TCP | `502` | `1` | Ja |
| `saj_inverter` / `senergy_inverter` | SAJ H1/H2/R5 & Senergy SE Hybrid-Serie | Modbus TCP | `502` | `1` | Ja |
| `afore_inverter` / `marstek_venus` | Afore AF/BNT Hybrid & Marstek Venus AC-BESS | Modbus TCP | `502` | `1` | Ja |
| `solinteg_inverter` | Solinteg Integ M OHT/OMT Serie (3 kW–50 kW) | Modbus TCP | `502` | `1` | Ja |
| `solplanet_inverter` | Solplanet / AISWEI 1- & 3-phasig | Modbus TCP | `502` | `1` | Ja |
| `lg_ess` | LG ESS Home (8 / 10 / 15) | Modbus TCP / REST | `502` / `443` | `1` | Ja |
| `enphase_envoy` | Enphase IQ Gateway / Envoy-S Metered (D5 / D7 / D8) | Lokales HTTPS / REST (Auto-JWT) | `443` / `80` | — | Nur Monitoring (Auto Local JWT + 3P V/I) |

---

### 5.2 Wallboxen & Ladestationen (60 Templates)

#### Modbus-TCP- / RS-485-Wallboxen (empfohlen & bevorzugt)
**Modbus TCP / RS-485 ist die bevorzugte Anschlussart für Wallboxen**:
* **Drosselung unter einer Sekunde:** Direkte Register-Schreibbefehle ermöglichen sofortige Stromanpassungen (6 A bis 32 A) — entscheidend für Spitzenlastkappung, § 14a EnWG und schnelles PV-Überschussladen.
* **CPO- / Abrechnungs-Koexistenz:** Ist Ihre Wallbox per OCPP mit einer externen CPO-Abrechnungsplattform oder einem Arbeitgeber-Erstattungsdienst verbunden, steuert GEMS die Ladeleistung lokal über Modbus TCP, *ohne den Cloud-Abrechnungsdienst zu unterbrechen oder zu stören*.
* **Unterstützte Modelle:**
  * **RAEDIAN NEO / NEX AC Wallbox:** Template `raedian_charger`, Port `502`, Slave-ID `1` (dynamischer Strom + 1P/3P-Phasenumschaltung).
  * **RAEDIAN Gemini Dual AC Wallbox:** Template `raedian_gemini`, Port `502`, Slave-ID `1` (zwei Ladepunkte mit einheitlicher `#1` | `#2` Split-Bay-Karte in der interaktiven Energiefluss-Matrix, unabhängigen Lademodi je Buchse und dynamischem 0–64 A Lastmanagement; aktivieren Sie *Load management with EMS* in der Gemini WebConfig für Modbus-TCP-Steuerung).
  * **SolaX Smart EV Charger G2:** Template `solax_evcharger`, Port `502`, Slave-ID `1` (0,01 A Stromregelung + 1P/3P-Phasenumschaltung).
  * **KEBA KeContact P30 / P40:** Template `keba_charger`, Port `502`, Slave-ID `255` (1 mA Genauigkeit + S10-Phasenumschaltung).
  * **Mennekes AMTRON Xtra / Charge Control / 4You:** Template `mennekes_modbus`, Port `502`, Slave-ID `1`.
  * **Heidelberg Energy Control / Amperfied connect.home:** Template `heidelberg_ampere`, Port `502` oder RS-485, Slave-ID `1`.
  * **Sungrow AC011E-01 / AC22E-01 & FoxESS Wallbox:** Templates `sungrow_evcharger`, `foxess_evcharger`, Port `502`, Slave-ID `1` / `247`.
  * **Vestel EVC04 Home / Smart Wallbox:** Template `vestel_evc04`, Port `502`, Slave-ID `255`.
  * **Webasto Next / Live:** Template `webasto_charger`, Port `502`, Slave-ID `1`.
  * **ABB Terra AC Wallbox:** Template `abb_charger`, Port `502`, Slave-ID `1`.
  * **Alfen Eve Single / Double Pro-Line:** Template `alfen_charger`, Port `502`, Slave-ID `1` (inkl. 1P/3P-Phasenumschaltung).
  * **Peblar Home / Business EV Charger:** Template `peblar_charger`, Port `502`, Slave-ID `1` (inkl. 1P/3P-Phasenumschaltung).
  * **Phoenix Contact EV-CC / CHARX / Veton:** Templates `phoenix_contact_evcc` / `phoenix_charx` / `veton_charger`, Port `502`, Slave-ID `1`.
  * **GoodWe HCA Wallbox / Sigenergy SigenStor EVAC:** Templates `goodwe_charger` / `sigenergy_evac`.
  * **SolarEdge Home EVSE:** Template `solaredge_evse`, Port `502`, Slave-ID `1`.

#### Native OCPP-1.6-J-Wallboxen (direkt & Proxy)
Für Wallboxen ohne Modbus TCP oder eigenständige Privatanlagen ohne externe CPO-Abrechnungsplattform:
* Tragen Sie in der Wallbox-App bzw. Webkonsole folgende Central-System-URL ein:
  ```
  ws://<GEMS-IP>:8080/api/ocpp/<ChargePointID>
  ```
* **Unterstützte Modelle:** Huawei FusionCharge (SCharger-7KS/22KT), Kempower Movable/Station/Satellite (`kempower_charger`), Wallbox Pulsar Plus / Commander (`wallbox_ocpp`), Teltonika TeltoCharge (`teltonika_teltocharge`), EVBox (Elvi/Livo/BusinessLine), Mennekes AMTRON (4You/4Business/ACU), Schneider Electric EVlink (Wallbox/Pro AC), Siemens VersiCharge GEN3, Elli / VW / Skoda / SEAT (ID. Charger Connect/Pro), Alpitronic Hypercharger, Autel MaxiCharger, Hager witty, BMW Wallbox Plus, Mercedes-Benz Wallbox, Porsche Wallbox, Fronius Wattpilot.
* **In der GEMS-UI:** Wallboxen / EV Chargers wählen &rarr; Template `OCPP 1.6J Smart EV Charger` auswählen &rarr; Ihre `ChargePointID` eingeben (z. B. `WALLBOX-01`).

#### Lokale REST- & Cloud-API-Wallboxen
* **go-e Charger Gemini / HOMEfix / PRO:** Template `goe_charger`, lokale HTTP REST v2 API Port `80` (RAM-schonende Stromregelung & 1P/3P-Umschaltung).
* **WARP Charger 2 / 3 (Tinkerforge):** Template `warp_charger`, lokale HTTP-API Port `80` (Stromregelung & 1P/3P-Phasenumschaltung).
* **openWB Pro:** Template `openwb_pro`, lokale HTTP-`connect.php`-API Port `80` (0,1 A Stromregelung & 1P/3P-Phasenumschaltung).
* **cFos Power Brain Solar / Wallbox:** Template `cfos_powerbrain`, lokale HTTP-JSON-API Port `80` (0,1 A Stromregelung & Solar-Phasenrelais-Umschaltung).
* **MyEnergi Zappi v2 / v2.1:** Template `myenergi_zappi`, lokale Hub-/Cloud-Digest-API (Stromregelung & Fast/Eco+/Stop-Umschaltung).
* **Easee Home / Charge / Charge Lite:** Template `easee_charger`, offizielle Cloud-API (`dynamicChargerCurrent` & 1P/3P `phaseMode`).
* **Zaptec Go / Pro:** Template `zaptec_charger`, offizielle OAuth2-Cloud-API (`availableCurrentPhase1..3` & 1P/3P-Umschaltung).
* **Wallbox Pulsar Plus / Copper SB / Commander 2:** Template `wallbox_pulsar`, offizielle Cloud-REST-API (`max_charging_current` & Pause/Fortsetzen).
* **Volt Time Source / Source Pro:** Template `volttime_source`, offizielle Cloud-v2-API.
* **SmartEVSE v2 / v3 & Generisches lokales REST-EVSE-Gateway:** Templates `smartevse_charger`, `generic_rest_evse`, Port `80`.

---

### 5.3 Netz- & Smart-Meter-Zähler (43 Templates)

* **P1 Smart Meter (USB / seriell):** Template `p1_serial`. Serieller Port `/dev/ttyUSB0`, Baudrate `115200` (DSMR 4/5) oder `9600` (DSMR 2/3). RJ12-Kabel in den Zähler und USB in den GEMS Controller stecken.
* **Deutscher mME / iMSys optischer IR-Lesekopf (USB SML & IEC 62056-21 D0):** Template `sml_usb_ir`. Magnetischer DIN-43863-5-USB-IR-Lesekopf unter `/dev/serial/by-id/...`, Baudrate `9600` (`8N1`). Dekodiert automatisch binäre SML-v1- und ASCII-D0-OBIS-Telegramme (`16.7.0` / `1.7.0` / `2.7.0` W, `1.8.0` / `2.8.0` kWh sowie L1–L3 V/A).
* **EEBUS Smart Meter / SMGW (`MA-MGCP` / `MA-MPC`):** Template `eebus_meter`. Kopplung über 40-stelligen SKI.
* **P1 Smart Meter (Netzwerk / TCP-Bridge):** Template `p1_network`. Host-IP und Port (z. B. `23`, `8088`, `8234`).
* **HomeWizard Wi-Fi P1 Meter:** Template `homewizard_meter`. Host-IP, Port `80` (*Local API* in der HomeWizard Energy App aktivieren).
* **KOSTAL Smart Energy Meter (KSEM G1 / G2):** Template `kostal_ksem`. Modbus TCP Port `502`, Slave-ID `71` (SunSpec + native Float-Telemetrie).
* **Huawei EMMA-A02 Energy Management Assistant:** Template `huawei_emma`. Modbus TCP Port `502`, Slave-ID `1`.
* **Fronius Smart Meter IP / TS:** Template `fronius_smartmeter_ip`. Lokale Solar API v1 HTTP JSON auf Port `80`.
* **Tasmota SML / OBIS Smart Meter IR-Leser:** Template `tasmota_sml`. Lokale HTTP `Status 10` JSON-API auf Port `80`.
* **YouLess LS120 Impuls- & P1-Zähler / Homey Energy Dongle:** Templates `youless_ls120`, `homey_p1`.
* **Chint DTSU666 / DTSU666-H 3-Phasen-Zähler:** Template `chint_dtsu666`. Modbus TCP Port `502`, Slave-ID `1`.
* **Shelly 3EM / Pro 3EM / Gen3 3EM-63T:** Templates `shelly_3em`, `shelly_pro_3em`. Host-IP, Port `80`.
* **Eastron SDM120 / SDM230 / SDM630 / SDM72D / SMART X96:** Templates `eastron_sdm120_230`, `eastron_sdm630`, `eastron_sdm72_x96`. Modbus TCP Port `502`, Slave-ID `1`.
* **Carlo Gavazzi EM112 / EM340 / EM540 / EM24:** Templates `carlogavazzi_em340`, `carlogavazzi_em24`. Modbus TCP Port `502`, Slave-ID `1`.
* **ABB A43 / A44 / B23 / B24, Schneider Acti9 iEM3000, Siemens SENTRON PAC2200, SMA Energy Meter 2.0, Socomec COUNTIS/DIRIS, WAGO 879, Accuenergy Acuvim/AcuRev, Algodue UPM, Hager ECR/ECM, Janitza UMG, Kamstrup OMNIPOWER/382, Landis+Gyr E350/E360/E650, Phoenix Contact EMpro, Weidmüller EM500/EM600, Eltako, Finder, Inepro, Lovato, Acrel, ESPHome, Loxone Miniserver, Niko Home Control.**

---

### 5.4 Smart-Relais, VNB-Steuerbox, PV-Heizstäbe & SG-Ready-Wärmepumpen (16 Templates)

| Verwaltung smarter Relais | Relais-Automatisierungsregeln |
| :---: | :---: |
| ![Tab Relais](../../screenshots/settings_relays.png) | ![Relaisregeln](../../screenshots/settings_relays_rules.png) |

* **FNN Steuerbox / Rundsteuerempfänger (4-Relais-Digitaleingang):** Template `fnn_steuerbox`. Liest 4 potenzialfreie VNB-Kontakte über Modbus TCP/RTU Discrete Inputs (`FC02`/`FC03`) oder Shelly HTTP RPC (`K1`/`K2` -> `100 % / 60 % / 30 % / 0 %` § 9 EEG PV-Einspeisestufen; `K3`/`K4` -> § 14a EnWG *SteuVE*-Dimmen).
* **Viessmann Vitocal 200-S / 250-A One Base & Vaillant aroTHERM plus / Bosch Compress:** Templates `viessmann_heatpump` und `vaillant_heatpump`. Modbus TCP Port `502`. Vollständige 4-stufige SG-Ready-Steuerung (inkl. § 14a EnWG Zustand 1 *EVU-Sperre*) sowie Sollwertsteuerung für den Warmwasserspeicher.
* **EEBUS Wärmepumpe / Steuerbare Verbrauchseinrichtung (`EG-LPC`):** Template `eebus_heatpump`. Kopplung über 40-stelligen SKI.
* **my-PV AC•THOR / AC•THOR 9s / AC ELWA 2 stufenloser Solar Diverter:** Template `mypv_acthor`. Modbus TCP Port `502`. Stufenlose PV-Überschussregelung in 1-Watt-Schritten (`0–9000 W`) und Trinkwasser-Zieltemperaturregelung.
* **Stiebel Eltron / Tecalor ISG web / ISG plus Wärmepumpe:** Template `stiebel_eltron_isg`. Modbus TCP Port `502`. Direkte SG-Ready-Betriebszustandssteuerung und Warmwasser-Komfort-Boost.
* **NIBE S-Serie Wärmepumpe (S1155 / S1255 / S2125 / VVM S320):** Template `nibe_heatpump`. Modbus TCP Port `502`. Smart Price Adaption / SG-Ready-Boost und Warmwasser-Anforderung.
* **Daikin Altherma 3 / HomeHub (MMI-2):** Template `daikin_altherma`. Modbus TCP Port `502`. Smart-Grid-Boost, elektrische Leistungsbegrenzung und Warmwasserspeicher-Sollwert.
* **Tasmota Smart Plug / Relais (Nous A1T / Sonoff POW):** Template `tasmota_relay`. Host-IP, Port `80` (`Power`-Schaltung + Live-`ENERGY`-Leistungsmessung).
* **Shelly Plus 1PM / Pro 1PM / Plug S:** Template `shelly_plus_1pm`. Host-IP, Port `80`. Steuert SG-Ready-Boost-Schütze und Elektroboiler anhand von PV-Überschussschwellen und thermischen Hysterese-Timern.
* **Shelly Plus 1 / Pro 1 (potenzialfreier Kontakt):** Template `shelly_plus_1`. Potenzialfreies Schalten für Wärmepumpeneingänge, Torsteuerungen oder externe Sperrsignale.
* **Shelly Plus 2PM / Pro 2PM (Doppelrelais & Messung):** Template `shelly_plus_2pm`. Zwei unabhängige Schaltkanäle inklusive Wirkleistungsmessung.
* **SG-Ready Wärmepumpen-Boost:** Template `sgready_heatpump`. Schaltet Zustand 2 (Normal) vs. Zustand 3 (thermischer Boost) bei PV-Überschuss oder negativen Börsenstrompreisen.
* **Modbus Digital-I/O-Relaismodul:** Template `modbus_relay`. Industrielle Schützschaltung über Modbus-RTU/TCP-Coils für Hochstromlasten und Spitzenlastkappung.
* **Generisches HTTP-Relais:** Template `generic_relay`. Konfigurierbare Status- und Schalt-URLs für ESPHome und individuelle Aktoren.

---

## 6. Systemdiagnose & Updates

| Systemidentität, Netzwerk & Build-Info | Webhook-Alarme & Berichte |
| :---: | :---: |
| ![Tab Systeminfo](../../screenshots/settings_system_info.png) | ![Tab Benachrichtigungen](../../screenshots/settings_notifications.png) |

* **Echtzeit-Logger & Geräte-Template-Debugging:** Live-Diagnosestream für Modbus-Pakete, Registerabfragen, OCPP-WebSocket-Heartbeats und Strategieentscheidungen sowie Ein-Klick-**Debug**-Abfragen unter **Einstellungen &rarr; Verbundene Geräte** (im Normalmodus verfügbar), um Live-Telemetrie aufzuzeichnen und Diagnoseberichte direkt an **GRID-EMS-SERVER** zu senden.
* **Kryptografisch verifizierte OTA- & manuelle `.deb`-Updates + Neustart:** Direkt im Normalmodus unter **Einstellungen &rarr; Systeminfo** bietet GEMS eine bestätigte Schaltfläche **System neu starten (Reboot System)**, sucht nach offiziellen Releases und unterstützt manuelle Einzeldatei-`.deb`-Uploads — vor der Installation werden stets die Ed25519-Release-Signatur von New Energy Grid und der SHA-256-Prüfwert mit Live-Fortschrittsanzeige verifiziert.

![Diagnose-Logger](../../screenshots/logger.png)

---

## 7. Zentrale Cloud-Plattform & regionale Optimierung

### 7.1 GRID-EMS-SERVER-Integration (100 % optional)

GEMS folgt einer strikten **Local-First-Philosophie**: Dynamisches Lastmanagement, Batterieplanung, PV-Überschussverteilung und Hausanschlussschutz laufen vollständig autark auf der lokalen GEMS Controller Edge-Hardware. Eine Cloud-Anbindung ist komplett optional.

Wenn Sie oder Ihre Elektrofachkraft die Anlage aus der Ferne verwalten möchten:
* **Endpunkt:** `https://ems.newenergygrid.com`
* **Keine Router-Konfiguration:** Ausschließlich ausgehende TLS-1.3-Verbindungen machen Portweiterleitungen, dynamisches DNS oder öffentliche IP-Adressen überflüssig.
* **Einfache Kopplung:** Öffnen Sie **Einstellungen &rarr; Cloud Server**, geben Sie das 16-stellige Pairing-Token Ihres Cloud-Kontos oder Installateurs ein und klicken Sie auf **Jetzt koppeln & verbinden (Pair & Connect Now)**.
* **Flottenmanagement & Diagnose:** Prüfen Sie Live-Energieflüsse, erhalten Sie Push-Benachrichtigungen und passen Sie Strategiemodi von jedem Browser oder Mobilgerät aus an.

### 7.2 Regionale Intelligenz: Deutschland, Niederlande & Belgien

GEMS passt Optimierungs-Engine und Benutzeroberfläche automatisch an Ihren Anlagenstandort und Stromvertrag an:
* **🇩🇪 Deutschland-Modus (`country: 'DE'`):**
  * Setzt **§ 14a EnWG BNetzA BK6-22-300 *EMS-Steuerung*** durch (`4,2 kW` Basis skaliert mit dem Gleichzeitigkeitsfaktor *GZF*, Echtzeit-Verrechnung von lokalem PV-Überschuss sowie koordinierter SG-Ready-Zustand-1-Wärmepumpendimmung via EEBUS `CS-LPC` oder **FNN Steuerbox**).
  * Implementiert das ***Solarspitzengesetz* (Februar 2025)** (**§ 9 EEG 60 %-Einspeisebegrenzung** nach lokaler Speicher-/EV-Abnahme und **§ 51 EEG Nullvergütung bei Negativpreisen** inkl. PV-Abregelung) sowie die **VDE-AR-N 4105 *Schieflastbegrenzung*** (`≤ 4,6 kVA` / `20 A`).
  * Unterstützt **`Dynamic-DE` (§ 41a EnWG EPEX Spot DE-LU)**-Verträge mit `19 % MwSt` und zeitvariablen **Netzentgelten nach § 14a EnWG Modul 3** (`NT` / `ST` / `HT`).
* **🇳🇱 Niederlande-Modus (`country: 'NL'` / `strategy_mode: 'netherlands'`):**
  * Optimiert niederländische Day-Ahead-Verträge über die Gebotszone EPEX Spot NL.
  * Berücksichtigt gesetzliche niederländische Energiesteuern (*Energiebelasting*) und Anbieteraufschläge in der Tarifberechnung.
  * Schützt vor Rückspeiseentgelten (*terugleverkosten*) und regelt PV-Wechselrichter bei negativen Day-Ahead-Preisen ab.
  * Blendet belgische Oberflächenelemente (flämische Kapazitätstarif-Anzeigen und Elia-Strommix) automatisch aus.
* **🇧🇪 Belgien- / Flandern-Modus (`country: 'BE'` / `strategy_mode: 'flanders'`):**
  * Realisiert die gleitende 15-Minuten-*Capaciteitstarief*-Spitzenlastkappung zur Minimierung monatlicher Verteilnetzkosten.
  * Unterstützt belgische dynamische Verträge (TotalEnergies, Mega, Bolt, Engie) über die Gebotszone EPEX Spot BE.
  * Enthält den Elia-Grünstrom-Sync-Boost zur Maximierung von EV-Laden und thermischer Speicherung bei hohem Anteil erneuerbarer Energien im nationalen Netz.
