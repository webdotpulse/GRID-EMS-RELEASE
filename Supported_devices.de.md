# Unterstützte Geräte & Hardware-Integrationsreferenz

> 🌐 **Sprache**: [🇬🇧 English (`Supported_devices.md`)](Supported_devices.md) | [🇳🇱 Nederlands (`Supported_devices.nl.md`)](Supported_devices.nl.md) | [🇫🇷 Français (`Supported_devices.fr.md`)](Supported_devices.fr.md) | **🇩🇪 Deutsch**

> **GEMS (Grid Energy Management System)** — Vollständige Referenz für Hardwarekompatibilität, Registertelemetrie, steuerbare Sollwerte und praxisnahe Automatisierungsfunktionen für alle 256 Hardwareprofile (262 registrierte Templates).

---

## Inhaltsverzeichnis

1. [Systemübersicht & Architektur](#systemübersicht--architektur)
2. [Was GEMS Konkret mit Ihren Geräten Macht](#was-gems-konkret-mit-ihren-geräten-macht)
3. [Übersichtsmatrix nach Kategorie](#übersichtsmatrix-nach-kategorie)
   - [Solar- & Hybrid-Wechselrichter (53 Geräte)](#übersichtstabelle-solar---hybrid-wechselrichter-53-geräte)
   - [Dedizierte Batterie-Energiespeichersysteme (38 Geräte)](#übersichtstabelle-dedizierte-batterie-energiespeichersysteme-bess-38-geräte)
   - [Elektrofahrzeug-(EV)-Ladestationen & Wallboxen (79 Geräte)](#übersichtstabelle-elektrofahrzeug-ev-ladestationen--wallboxen-79-geräte)
   - [Intelligente Netzzähler & Energieanalysatoren (52 Geräte)](#übersichtstabelle-intelligente-netzzähler--energieanalysatoren-52-geräte)
   - [Intelligente Relais, Heizstäbe & Wärmepumpen (34 Geräte)](#übersichtstabelle-intelligente-relais-heizstäbe--wärmepumpen-34-geräte)
4. [Detaillierte Gerätespezifikationen nach Kategorie](#detaillierte-gerätespezifikationen-nach-kategorie)
   - [1. Solar- & Hybrid-Wechselrichter (53 Geräte)](#1-solar---hybrid-wechselrichter-53-geräte)
   - [2. Dedizierte Batterie-Energiespeichersysteme (38 Geräte)](#2-dedizierte-batterie-energiespeichersysteme-bess-38-geräte)
   - [3. Elektrofahrzeug-(EV)-Ladestationen & Wallboxen (79 Geräte)](#3-elektrofahrzeug-ev-ladestationen--wallboxen-79-geräte)
   - [4. Intelligente Netzzähler & Energieanalysatoren (52 Geräte)](#4-intelligente-netzzähler--energieanalysatoren-52-geräte)
   - [5. Intelligente Relais, Heizstäbe & Wärmepumpen (34 Geräte)](#5-intelligente-relais-heizstäbe--wärmepumpen-34-geräte)
5. [Kommunikationsprotokolle & Netzwerkkonfiguration](#kommunikationsprotokolle--netzwerkkonfiguration)

---

## Systemübersicht & Architektur

GEMS ist ein ressourcenschonendes, extrem reaktionsschnelles und vollständig über die Benutzeroberfläche gesteuertes Energiemanagementsystem (EMS), das lokal auf dem GEMS Controller ausgeführt wird. Das gesamte System arbeitet nach dem Prinzip **Local-First** und führt jede Sekunde (1 Hz) einen geschlossenen Regelzyklus aus. Es werden keinerlei YAML-Dateien oder Konfigurationsskripte benötigt: Geräteerkennung, Einrichtung, Kalibrierung und Regelung erfolgen vollständig über die Weboberfläche (**Einstellungen &rarr; Geräte**).

### Kommerzielle Support-Stufen & Funktionsprofile
Jeder native Hardwaretreiber in GEMS ist einer transparenten kommerziellen Support-Stufe zugeordnet:
- **Verifiziert (`verified`)**: Praxisvalidierte Tier-1-Treiber (einschließlich der primären Referenzplattformen **Solis** und **RAEDIAN**, E3/DC, RCT Power, SENEC, SMA, Fronius, KOSTAL, KACO, SunSpec-Wechselrichtern, optischen deutschen mME/iMSys-SML/D0-Zählern, DSMR/P1-Zählern, Eastron/Carlo Gavazzi/Siemens Modbus-Zählern, OCPP-1.6-J-Wallboxen sowie FNN-Steuerbox-, Viessmann-, Vaillant-, Stiebel-Eltron- und Shelly-Aktoren). Standardmäßig bei der Inbetriebnahme sichtbar.
- **Experimentell (`experimental`)**: Ergänzende regionale Hardware und Cloud-Bridge-Treiber, freischaltbar über die Option **Experimentelle Treiber anzeigen** unter **Einstellungen &rarr; Geräte** (bei aktiviertem **Installateurmodus**).
- **Nur Überwachung (`monitor_only`)**: Schreibgeschützte Telemetrietreiber für Systeme mit geschlossenen Steuerregistern. GEMS bezieht deren Leistung, Energie und Phasenströme in Echtzeit in die Standortbilanz ein, ohne ungeprüfte Schreibbefehle auszuführen.

### Standardisierte Hardware-Fähigkeitsprofile
Jede Hardware-Integration in GEMS stellt standardisierte Telemetrie- und Regelungsfunktionen bereit:

- **Universelle Telemetrieerfassung**: Unterstützt über alle 256 Hardwareprofile (262 registrierte Templates) mit einheitlicher Verbindungsüberwachung, Echtzeit-Wirkleistung (W), Batterieleistung (W), Netzfluss (W), kumulierter Energie (kWh) und Batterie-Ladezustand (SOC %).
- **Dynamische EV-Ladestrom- & Phasensteuerung**: Echtzeit-Strommodulation (6 A–32 A) und automatisierte 1-Phasen- / 3-Phasen-Schützumschaltung inklusive Schütz-Schweißschutz.
- **Bidirektionale Speichersteuerung & Dynamische BMS-Limits**: Gezielte Lade-/Entladesteuerung für Hybrid-Wechselrichter und BESS-Systeme unter strikter Beachtung der aktuellen BMS-Zelltemperatur- und Leistungsgrenzen.
- **Aktive PV-Wirkleistungsabregelung**: Proportionale Leistungsreduzierung bei negativen Börsenstrompreisen, §9 / §51 EEG Solarspitzengesetz, VNB-Steuerbox-Signalen und Nulleinspeisebetrieb.
- **Intelligente Relais-, Heizstab- & SG-Ready-Ansteuerung**: Potentialfreie Schützsteuerung, stufenlose PV-Wärmeerzeugung und 4-Stufen-SG-Ready-Wärmepumpenregelung für Warmwasser und Heizungspuffer.
- **Richtungsgenaue Phasenstrom- & Spannungsmessung**: Erfassung der Einzelphasenströme ($I_{L1}, I_{L2}, I_{L3}$) und Phasenspannungen ($V_{L1}, V_{L2}, V_{L3}$) für Hauptsicherungsschutz und VDE-AR-N-4105-Schieflastbegrenzung.
- **Erweiterte Zähler- & Viertelstunden-Spitzenerfassung**: Auslesung von Einspeisezählwerken, Gaszählern ($m^3$) und gleitenden 15-Minuten-Leistungsspitzen (W).
- **Multi-Connector-EVSE-Koordination**: Gleichzeitige Sitzungserfassung und dynamische Stromaufteilung an Doppelladestationen (wie RAEDIAN Gemini).

---

## Was GEMS Konkret mit Ihren Geräten Macht

GEMS vernetzt heterogene Komponenten dutzender Hersteller zu einem intelligenten, lokal geregelten Energiesystem. Im Sekundentakt führt die GEMS-Strategie-Engine folgende automatisierte Regelungen aus:

### 1. 🌞 Eco-Modus (100 % PV-Eigenverbrauchsoptimierung)
- **Verhalten**: Kontinuierliche Echtzeitberechnung des verfügbaren PV-Überschusses hinter dem Netzübergabezähler.
- **Aktion**: Überschussleistung wird nach klarer Prioritätskaskade verteilt:
  1. Zuerst wird der Heimspeicher (BESS) bis zum konfigurierten Ziel-SOC geladen.
  2. Anschließend moduliert GEMS den Wallbox-Ladestrom stufenlos von 6 A bis 32 A (bzw. schaltet von 1-phasig auf 3-phasig um).
  3. Danach aktiviert GEMS intelligente Relais, PV-Heizstäbe oder den **SG-Ready-Boostmodus (Stufe 3)** angeschlossener Wärmepumpen.
- **Ergebnis**: Maximiert die direkte Nutzung kostenlosen Solarstroms vor Ort statt unrentabler Netzeinspeisung.


### 2. 🇧🇪 Flandern-Kapazitätstarif-Spitzenlastkappung & Dynamische Obergrenze
- **Verhalten**: Überwacht den gleitenden 15-Minuten-Netzbezug zur Vermeidung hoher monatlicher Leistungspreise (*Capaciteitstarief*).
- **Aktion**: Nähert sich der prognostizierte Viertelstundenwert dem Zielwert, drosselt GEMS Wallboxen auf 6 A oder 0 A, entlädt den Batteriespeicher zur Spitzenabdeckung und wirft unkritische Relaislasten ab.
- **Dynamisch Adaptive Obergrenze**: Tritt im laufenden Kalendermonat eine unvermeidbare Haushaltsspitze auf (z. B. 4,8 kW durch Herd und Backofen), hebt GEMS das Arbeitslimit automatisch bis Monatsende auf diesen bereits erreichten Spitzenwert an, sodass Elektrofahrzeuge ohne Mehrkosten schneller laden.


### 3. 🇳🇱 Niederlande Nulleinspeisung & PV-Abregelung
- **Verhalten**: Schützt Anlagen vor Einspeisegebühren und Netzengpässen nach dem Auslaufen der Saldierungsregelung (*salderingsregeling*).
- **Aktion**: Priorisiert Speicher- und Fahrzeugladung und regelt Wechselrichter über `SetActivePowerLimit` präzise ab, sobald der Speicher voll ist und das Einspeiselimit erreicht wird.


### 4. 💶 Schutz vor Negativen Börsenstrompreisen & Förder-Schutzschild
- **Verhalten**: Schützt Betreiber mit dynamischen EPEX Spot Day-Ahead-Tarifen vor negativen Einspeisevergütungen an sonnenreichen Schwachlasttagen.
- **Aktion**: Regelt PV-Wechselrichter automatisch ab, sobald der effektive Einspeisepreis unter `min_profitable_export_price` fällt.
- **Grünstromzertifikate-(GSC)-Schutzschild**: Für Bestandsanlagen mit Zertifikatsförderung berücksichtigt GEMS automatisch den Förderwert:
  $$\text{Effektive Abregelungsschwelle} = \text{min\_profitable\_export\_price} - \frac{\text{gsc\_value\_eur\_mwh}}{1000.0}$$
  Bei 250 €/MWh Förderung bleibt die Einspeisung bis **-0,250 €/kWh** aktiv und wird erst abgeregelt, wenn der negative Börsenpreis den Förderwert übersteigt.


### 5. 🔋 EPEX Day-Ahead Dynamische Batterie-Arbitrage
- **Verhalten**: Kombiniert stündliche bzw. viertelstündliche EPEX Spot Day-Ahead-Strompreise (täglich ab 14:00 Uhr MEZ) mit 24-Stunden-Open-Meteo-Solarprognosen.
- **Aktion**:
  - **Gezielte Netzladung**: Lädt den Heimspeicher in den günstigsten oder negativen Stunden des Tages (oder in §14a-Modul-3-Niedrigtarifzeiten `NT`) gezielt nach.
  - **Spitzenpreis-Entladung**: Hält gespeicherte Energie für teure Abendspitzen (z. B. 18:00–21:00 Uhr) zurück und versorgt das Haus ohne teuren Netzbezug.

### 6. 🚗 Intelligentes EV-Laden (Günstigste-Stunden-Boost)
- **Verhalten**: Analysiert die 24-Stunden-EPEX-Preiskurve und ermittelt automatisch die $N$ günstigsten Stunden des Tages (`smart_ev_cheapest_hours`).
- **Aktion**: Schaltet Wallboxen in diesen Zeitfenstern auf maximale Ladeleistung frei (16 A / 32 A) und pausiert (0 A) während teurer Preisspitzen, sofern kein Abfahrtszeitplan Vorrang hat.

### 7. ⚡ Dynamisches Phasen-Lastmanagement (DLB) & Hauptsicherungsschutz
- **Verhalten**: Überwacht kontinuierlich die Einzelphasenströme ($I_{L1}, I_{L2}, I_{L3}$) am Netzzähler im Verhältnis zur Nennstromstärke des Hausanschlusses (`grid_nominal_current_a`, z. B. 25 A, 32 A, 40 A oder 63 A).
- **Aktion**: Überschreitet eine einzelne Phase 90 % des Sicherungsnennwerts, reduziert GEMS den Wallbox-Ladestrom innerhalb weniger Millisekunden, um ein Auslösen der Hauptsicherung sicher zu verhindern.

### 8. 🔌 Dynamische Phasenumschaltung (1-phasig / 3-phasig)
- **Verhalten**: Nach IEC 61851 beträgt der Mindestladestrom 6 A (einphasig ~1,4 kW; dreiphasig ~4,1 kW). Kleiner PV-Überschuss unter 4,1 kW könnte dreiphasig nicht ohne Netzbezug geladen werden.
- **Aktion**: Auf unterstützten Wallboxen (z. B. RAEDIAN, go-e, Alfen, Mennekes, KEBA, Heidelberg/Amperfied, cFos, openWB, Tinkerforge WARP) lädt GEMS bei kleinem Überschuss einphasig (1,4 kW–4,1 kW) und schaltet ab 4,2 kW Überschuss mit 20 Sekunden Schützschutz-Pause automatisch auf dreiphasigen Betrieb (bis 22 kW) um.

### 9. 🚰 Thermische Speicherung & Intelligente Relais-/Wärmepumpensteuerung
- **Verhalten**: Steuert Wärmeerzeuger über potentialfreie Kontakte, Schaltsteckdosen oder direkte Modbus-TCP-Register.
- **Aktion**: Aktiviert Heizstäbe, PV-Power-Manager oder den **SG-Ready-Betriebszustand 3/4 (Boost)** von Wärmepumpen bei PV-Überschuss oder Negativpreisen unter Einhaltung strikter Mindestlauf- und Stillstandszeiten zum Schutz des Verdichters.

### 10. 🇩🇪 Deutschland §14a EnWG, Solarspitzengesetz (§9 / §51 EEG) & VDE-AR-N 4105 Konformität
- **§14a EnWG Steuerbare Verbrauchseinrichtungen (BNetzA BK6-22-300)**: Empfängt Dimmvorgaben des Verteilnetzbetreibers über natives **EEBUS (`SHIP/SPINE` `CS-LPC`)** oder potentialfreie Kontakte einer **FNN Steuerbox** (`4,2 kW` Mindestleistung inkl. gesetzlichem *Gleichzeitigkeitsfaktor* `GZF` über mehrere SteuVE). Im Modus **EMS-Steuerung** verrechnet GEMS die lokale PV-Dacherzeugung in Echtzeit mit dem `4,2-kW`-Netzbezugsbudget (PV-Verrechnung), sodass Wallboxen und Wärmepumpen eigenen Solarstrom uneingeschränkt weiter nutzen, während der Netzbezug normgerecht begrenzt bleibt — ergänzt durch zeitvariable Netzentgelte nach **Modul 3** (`HT`/`ST`/`NT`).
- **Solarspitzengesetz (§9 & §51 EEG Einspeiseregelungen)**: Berücksichtigt den Wegfall der EEG-Vergütung (`0,00 €/kWh`) in Stunden mit negativen EPEX-Spotpreisen, überwacht die gesetzliche **60-%-Netto-Einspeisebegrenzung** vor Einbau von iMSys/Steuerbox (dynamisch zuzüglich des momentanen Hausverbrauchs) und setzt die 4-stufige `100 % / 60 % / 30 % / 0 %` Wirkleistungsabregelung über EEBUS `CS-LPP` oder FNN-Steuerbox-/Rundsteuerempfänger-Kontakte um.
- **VDE-AR-N 4105 / VDE-AR-N 4100 Schieflastbegrenzung**: Überwacht laufend die Phasenströme `L1`, `L2` und `L3` und begrenzt einphasige Wallboxen oder unsymmetrische Lasten automatisch so, dass die maximale Phasenschieflast von **4,6 kVA (`20 A`)** in deutschen Niederspannungsnetzen jederzeit eingehalten wird.

---

## Übersichtsmatrix nach Kategorie

### Übersichtstabelle: Solar- & Hybrid-Wechselrichter (53 Geräte)

| Gerätename | Template-ID | Hersteller | Protokoll | Standardport / Bus | Ausgelesene Daten | Gesteuerte Sollwerte | Praktische GEMS-Automatisierungsrolle |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Afore Hybrid-Wechselrichter** | `afore_inverter` | Afore | `MODBUS` | Modbus TCP über Ethernet- / WLAN-Dongle (Standardport: 502 / Slave-ID: 1) | PV-Solarerzeugung in Echtzeit (W), Batterie-Lade-/Entladeleistung (W), Netzbezugs-/Einspeiseleistung (W), Kumulierte Solarerzeugung (kWh), Batterie-Ladezustand (SOC %), 3-phasige Wechselrichter-Ausgangsströme (L1, L2, L3 in A). | EMS-Energiemodus & erzwungene Lade-/Entlade-Leistungssollwerte (Holding `3000`/`3002`) sowie Wirkleistungsbegrenzung (`0–100 %`). | Geschlossene Hybridregelung für Afore AF-S und AF-T Wechselrichter: steuert das Laden/Entladen dynamisch für Spitzenlastkappung und EPEX-Spotmarkt-Arbitrage und regelt die PV-Einspeisung bei negativen Strompreisen aktiv ab. |
| **Alpha ESS Storion SMILE** | `alpha_ess_inverter` | Alpha ESS | `NETWORK` | Modbus TCP über lokales Netzwerkmodul (Standardport: 502 oder 8502 / Slave-ID: 85) | PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Netto-Netzbezug/-Einspeisung (W), Kumulierte Energie (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A). | Dispatch-Modussteuerung (`0x084F`), Wirkleistungs-Offset-Sollwert (`0x0850`–`0x0851` mit 32000 W Offset), Ziel-SOC und Netzeinspeisebegrenzung. | Vollständige Closed-Loop-Regelung für Alpha ESS Storion SMILE: übergibt wattgenaue Lade-/Entladesollwerte für EPEX Day-Ahead-Arbitrage und Lastspitzenkappung inklusive aktiver PV-Abregelung. |
| **Anker SOLIX X1 Hybrid-Wechselrichter** | `anker_inverter` | Anker | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | PV-Solarleistung (W), Batterieleistung (W), Netzaustauschleistung (W), Gesamtertrag (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Anker SOLIX X1 EMS-Betriebsmodus und erzwungene Lade-/Entlade-Leistungssollwerte (W) sowie aktive Einspeiseabregelung. | Dreiphasige Closed-Loop-Heimspeicherregelung für Anker SOLIX X1: automatisiert Lastspitzenkappung, günstiges Spotmarkt-Nachladen und PV-Abregelung bei Negativpreisen. |
| **Deye / Sunsynk Hybrid-Wechselrichter** | `deye_inverter` | Deye | `MODBUS` | Modbus TCP über Ethernet-LAN oder Solarman/Deye WLAN-Logger (Standardport: 502 oder 8899 / Slave-ID: 1) | PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Netzzählerleistung (W), Gesamtertrag (kWh), Batterie-SOC (%), 3-phasige Wechselrichterströme (L1, L2, L3 in A). | Time-of-Use Netzlade- & Entladesollwerte, Mindest-/Ziel-SOC-Fenster und dynamisches Maximum der PV-Einspeiseleistung (Holding `143` / `340`, automatische NV-/HV-Skalierung). | Vollständige Closed-Loop-Steuerung für Deye und Sunsynk NV-/HV-Hybridwechselrichter: subsekundenschnelle Spitzenlastkappung, EPEX Day-Ahead-Arbitrage sowie Nulleinspeisung und Negativpreis-Abregelung. |
| **Enerlution Hybrid-Wechselrichter** | `enerlution_inverter` | Enerlution | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | PV-Solarleistung (W), Batterieleistung (W), Netzleistung (W), Kumulierte Energie (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A). | Aktive Wirkleistungsbegrenzung (W oder % über Modbus-Register `40400`/`40441`). | Vollständige Integration der Wirkleistungsabregelung: reduziert automatisch die Wechselrichterleistung bei negativen EPEX Day-Ahead-Spotpreisen oder Nulleinspeisevorgaben und koordiniert die Überschussverteilung auf Speicher und Wallbox. |
| **Enphase IQ Gateway / Envoy** | `enphase_envoy` | Enphase | `REST` | Lokale HTTP REST-API mit Token-/Digest-Authentifizierung (Standardport: 80 / 443 | Aggregierte PV-Erzeugung der Modulwechselrichter (W), IQ Battery Lade-/Entladeleistung (W), Netto-Netzbezug/-Einspeisung (W), Gesamterzeugung (kWh), Batterie-SOC (%), Phasenströme und -spannungen. | Lokale Enphase IQ Gateway HTTPS Bearer-JWT dynamische Einspeisebegrenzung und IQ Battery Speichermodussteuerung. | Lokale Einbindung von Enphase IQ Gateway Metered und IQ Batteries ohne Cloud-Zwang: erfasst Erzeugungs-, Verbrauchs- und Speicherdaten und koordiniert die Einspeisebegrenzung bei negativen Börsenpreisen. |
| **FoxESS H1 / H3 / H3-Pro Hybrid-Wechselrichter** | `foxess_inverter` | FoxESS | `MODBUS` | Modbus TCP über LAN oder RS485-Ethernet-Konverter (Standardport: 502 / Slave-ID: 1 oder 247) | PV-Solarerzeugung (W), Batterieleistung (W), Netzwirkleistung (W), Gesamtenergie (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A). | FoxESS Betriebsmodus (`41000` / `44000`), externe EMS-Leistungssollwerte (W), Mindest-SOC-Untergrenze und aktive Einspeisebegrenzung. | Vollständige Closed-Loop-Regelung der FoxESS H1-, H3- und H3-Pro-Serien: steuert erzwungenes Laden/Entladen für Spotmarkt-Arbitrage und Spitzenlastkappung sowie aktive PV-Abregelung. |
| **Fronius Gen24 Wechselrichter** | `fronius_inverter` | Fronius | `MODBUS` | Modbus TCP über SunSpec-Protokoll (Standardport: 502 / Slave-ID: 1) | PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Netzleistungsfluss (W), Kumulierte Energie (kWh), BYD / Fronius Batterie-SOC (%). | SunSpec Modell 123 Wirkleistungsbegrenzung (`WMaxLimPct` Einzelregister FC06) und SunSpec Modell 124 Speicher-Lade-/Entladesteuerung (`StorCtl_Mod`, `OutWRte`, `InWRte`). | Vollständige Closed-Loop-Steuerung für Fronius Symo / Primo / Gen24 Plus: regelt BYD Battery-Box HVS/HVM Lade-/Entladeleistungen für Spotmarkt-Arbitrage und Spitzenlastkappung und drosselt die PV-Leistung bei negativen Marktpreisen. |
| **GoodWe Wechselrichter** | `goodwe_inverter` | GoodWe | `NETWORK` | Modbus TCP / UDP über LAN oder Wi-Fi+LAN-Kit (Standardport: 502 oder 8899 / Slave-ID: 247) | PV-Solarleistung (W), Batterie-Lade-/Entladeleistung (W), Netto-Netzfluss (W), Gesamtertrag (kWh), Batterie-SOC (%). | GoodWe ET/EH/BT/BH EMS-Leistungsmodus (`47511` Modi `1`/`2`/`8`/`9`), EMS-Leistungssollwert (`47512` W) sowie Freigabe & Wert der Netzeinspeisebegrenzung (`47509`–`47510`). | Verifizierte Closed-Loop-Hybridsteuerung für GoodWe ET/EH/BT/BH Wechselrichter: automatisiert Batterie-Spitzenlastkappung, Day-Ahead-Arbitrage und dynamische PV-Einspeiseabregelung. |
| **Growatt Wechselrichter** | `growatt_inverter` | Growatt | `MODBUS` | Modbus TCP über ShineLAN-X Ethernet-Dongle (Standardport: 502 / Slave-ID: 1) | PV-Wirkleistung (W), Batterieleistung (W), Netzeinspeisung/-bezug (W), Kumulierte kWh, Batterie-SOC (%). | Growatt SPH / MOD TL3-XH Prioritätsmodus (`1044` / `3049`), Lade-/Entladerate & Stopp-SOC (`1070`–`1092`) sowie Wirkleistungsrate / Einspeiselimit (`3`, `122`–`123`). | Verifizierte Closed-Loop-Steuerung für Growatt SPH und MOD Hybrid-/String-Wechselrichter: steuert gezieltes Batterieladen, Spitzenlastentladung und PV-Abregelung bei Negativpreisen. |
| **Huawei Hybrid-Wechselrichter** | `huawei_inverter` | Huawei | `MODBUS` | Modbus TCP über SDongleA-05 (Ethernet/WLAN) oder SmartLogger3000 (Standardport: 502 / Slave-ID: 1 oder 2) | Aktive PV-Erzeugung (W, Reg. `32080`), LUNA2000 Lade-/Entladeleistung (W, Reg. `37001`), Netzbezug/-einspeisung über DTSU666-H (W, Reg. `37113`), Gesamterzeugung (kWh, Reg. `32106`), Batterie-SOC (%, Reg. `37004`). | Erzwungener Batterie-Lade-/Entladesollwert (W, Reg. `40118`/`40120`), Wirkleistungsbegrenzung (W oder % der Nennleistung, Reg. `40118`/`40125`). | Bidirektionale Batterie- und Abregelungssteuerung: entlädt die LUNA2000 bei Haushaltslastspitzen, lädt gezielt aus dem Netz in günstigen/negativen EPEX-Stunden und regelt die PV-Wirkleistung bei negativen Einspeisepreisen oder §9-EEG-Vorgaben ab. |
| **LG ESS Home (8 / 10 / 15)** | `lg_ess` | LG | `REST` | Lokale HTTP REST-API (Standardport: 80 / 443 | PV-Solarerzeugung (W), Batterieleistungsfluss (W), Netzbezug/-einspeisung (W), Kumulierte Energie (kWh), Batterie-SOC (%). | Lokale LG ESS Home `/v1/user/setting/batt` Steuerung für Zwangsladung / Eigenverbrauch sowie PCS-Leistungsbegrenzung. | Cloudfreie lokale HTTPS-Integration für LG ESS Home 8 / 10 / 15 Systeme mit automatischer Schwachlast-Batterieladung und Netzflussausgleich. |
| **Marstek Venus / Jupiter Speicher** | `marstek_storage` | Marstek | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | PV-Solarleistung (W), Batterie-Lade-/Entladeleistung (W), Netzaustauschleistung (W), Gesamtenergie (kWh), Batterie-SOC (%). | Marstek Venus C / E / Jupiter Passivmodus-Freigabe (`42000 = 0x55AA`), Richtungssteuerung (`42010`) und exakte Lade-/Entlade-Wattsollwerte (`42020`–`42021`). | Vollständige AC-gekoppelte Closed-Loop-Speicherregelung für Marstek Venus C/E und Jupiter: nimmt PV-Dachüberschuss auf, kappt Haushaltslastspitzen und führt Day-Ahead-Spotarbitrage aus. |
| **SAJ eSolar (H1 / H2 / R5 / R6 Hybrid-Wechselrichter)** | `saj_hybrid` | SAJ | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | PV-Solarerzeugung (W), Batterieleistung (W), Netzwirkleistung (W), Gesamtenergie (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A). | SAJ H1 / H2 / R5 / R6 AppMode / passive Lade- & Entladesollwerte (W) sowie Wirkleistungsbegrenzung (`0,1 %`). | Geschlossene Hybridregelung für SAJ H1/H2 Systeme: koordiniert 3-phasige PV-Abregelung, gezieltes Batterieladen in Niedrigtarifzeiten und Spitzenlastkappung. |
| **SMA Sunny Boy / Tripower / Speicher-Wechselrichter** | `sma_inverter` | SMA | `MODBUS` | Modbus TCP über Speedwire / SunSpec (Standardport: 502 / Slave-ID: 126 oder 3) | PV-Solarerzeugung (W, Reg. `30775`), Batterie-Lade-/Entladeleistung (W, Reg. `31393`), Netzwirkleistung (W, Reg. `30865`), Gesamtertrag (kWh, Reg. `30513`), Batterie-SOC (%, Reg. `30845`), 3-phasige Ströme (L1, L2, L3 in A) und Spannungen (V). | SMA Wirkleistungsbegrenzung (`WModCfg` / `WMaxLimPct`) und bidirektionale Batteriesteuerung für Sunny Island / Sunny Boy Storage (`40151=802`, `40149`) sowie Sunny Tripower Smart Energy (`40236`, `40793`–`40801`). | Vollständige Closed-Loop-PV-Abregelung (§9 / §51 EEG) und Batterie-Arbitrage für SMA Sunny Boy, Sunny Tripower, Sunny Tripower Smart Energy (STP-SE) und Sunny Boy Storage. |
| **Senergy (SE-Serie / Hybrid-Wechselrichter)** | `senergy_inverter` | Senergy | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Netzaustausch (W), Kumulierte Energie (kWh), Batterie-SOC (%). | Senergy SE Hybrid Passivmodus Lade-/Entladesollwerte (W) und Wirkleistungsbegrenzung (%). | Geschlossene Regelung für Senergy Hybrid-Wechselrichter: automatisiert Batterie-Spitzenlastkappung, Schwachlastladung und PV-Abregelung bei Negativpreisen. |
| **Sigenergy SigenStor (Hybrid-Wechselrichter & Speicher)** | `sigenergy_hybrid` | Sigenergy | `MODBUS` | Modbus TCP über Sigen Gateway / Wechselrichter (Standardport: 502 / Slave-ID: 1) | PV-Solarleistung (W), Sigen Batterieleistung (W), Netzaustauschleistung (W), Gesamtenergie (kWh), Sigen Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A). | SigenStor Remote-EMS-Freigabe (`40029`), Betriebsmodus (`40031`), max. Lade-/Entladesollwerte (`40032`–`40034` U32 W) und PV-Abregelungslimit (`40038`). | Hochpräzise Closed-Loop-EMS-Steuerung für Sigenergy SigenStor 5-in-1 Systeme: subsekundenschnelle Spitzenlastkappung, EPEX-Spotarbitrage und PV-Einspeisebegrenzung. |
| **SofarSolar (HYD / G3 / AMASS Hybrid-Wechselrichter)** | `sofarsolar_hybrid` | SofarSolar | `MODBUS` | Modbus TCP über Ethernet-/WLAN-Stick (Standardport: 8899 oder 502 / Slave-ID: 1) | PV-Solarleistung (W), Batterie-Lade-/Entladeleistung (W), Netzleistungsfluss (W), Gesamtertrag (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A). | SofarSolar HYD 5K–20KTL-3PH Passivmodus-Speichersollwerte (`0x1187` Modus, `0x1189`–`0x118D` S32 W) sowie Wirkleistungs- / Nulleinspeiselimit. | Verifizierte Closed-Loop-Regelung für SofarSolar HYD 3PH G3 und ME3000SP Hybridsysteme: steuert Batterie-Lade-/Entladeleistung und solare Wirkleistungsabregelung. |
| **SolaX Wechselrichter** | `solax_inverter` | SolaX | `MODBUS` | Modbus TCP über Pocket LAN oder Pocket Wi-Fi (Standardport: 502 / Slave-ID: 1) | PV-Wirkleistung (W), Batterieleistung (W), Netzwirkleistung (W), Gesamtenergie (kWh), Batterie-SOC (%). | SolaX X1/X3-Hybrid G4 Remote-Control-Modus (`0x007C`–`0x0080`, exakter Wirkleistungssollwert W + Watchdog) mit `0x001F` Manuell-Fallback sowie Einspeisebegrenzung (`0x0042`). | Verifizierte subsekundenschnelle Closed-Loop-Regelung für SolaX X1/X3-Hybrid und Fit Systeme: optimiert Eigenverbrauch, Spotpreis-Arbitrage und PV-Abregelung. |
| **SolarEdge 3-Phasen-Wechselrichter** | `solaredge_3phase` | SolarEdge | `MODBUS` | Modbus TCP über SunSpec-Protokoll (Standardport: 1502 oder 502 / Slave-ID: 1) | PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Netzzählerleistung (W), Gesamtenergie (kWh), SOC der angeschlossenen Energy Bank (%). | SolarEdge StorEdge Steuermodus `4` (Remote), Lade-/Entladelimit (`0xE00E`/`0xE010` Float32 W), Modusbefehl (`0xE00D`) und Advanced Power Control (`0xF001` / SunSpec M123). | Dreiphasige Closed-Loop-Regelung für SolarEdge Home Hub & StorEdge: moduliert die Lade-/Entladeleistung des Heimspeichers und drosselt die PV-Erzeugung bei negativen Spotpreisen. |
| **SolarEdge Wechselrichter** | `solaredge_inverter` | SolarEdge | `MODBUS` | Modbus TCP über SunSpec-Protokoll (Standardport: 1502 oder 502 / Slave-ID: 1) | PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Netzwirkleistung (W), Gesamtenergie (kWh), Batterie-SOC (%). | SolarEdge StorEdge Steuermodus `4` (Remote), Lade-/Entladelimit (`0xE00E`/`0xE010` Float32 W), Modusbefehl (`0xE00D`) und Advanced Power Control (`0xF001` / SunSpec M123). | Einphasige Closed-Loop-Regelung für SolarEdge HD-Wave & Home Hub: steuert Lade-/Entladesollwerte der Home Battery und begrenzt bei Bedarf die PV-Einspeisung. |
| **Solis Hybrid- & Retrofit-Wechselrichter (Primäre Referenz)** | `solis_hybrid` | Solis | `MODBUS` | Modbus TCP über internes Ethernet / Ginlong Wi-Fi/LAN-Stick (Standardport: 502 oder 8899 / Slave-ID: 1) | PV-DC-Erzeugungsleistung (W, Reg. `33057`) & AC-Wechselrichter-Wirkleistung (W, Reg. `33079`), Backup-/EPS-Lastleistung (W, Reg. `33148`), Batterie-Lade-/Entladeleistung (W, Reg. `33149`), Batterie-SOC (%, Reg. `33139`), Netzzähler-Wirkleistung (W, Reg. `33130`), Gesamtertrag (kWh, Reg. `33029`), 3-phasige AC-Ströme (`0,1 A`, Reg. `33073`–`33075`) und Spannungen (`0,1 V`, Reg. `33076`–`33078`). | Wirkleistungsabregelungsmodus und -limit (W / % über Holding-Register `43052`/`43070` bei Hybrid und `3051`/`3052` bei String), erzwungener Batterie-Lade- & Entladesollwert (W über nativen Ver3.4 Remote-Dispatch-RAM-Block `44100`–`44112` bei `34502=0xAA55` oder Remote-Control-Register `43110`/`43135`/`43129`/`43136` inkl. Backflow-/FailSafe-Schutz `43073`). | Ausgewiesene primäre Referenzplattform für Hybrid-Solarwechselrichter und Batteriespeicher: führt subsekundenschnelle Closed-Loop-Wirkleistungsabregelung bei negativen Spotpreisen, Nulleinspeisung und §9-EEG-Vorgaben aus, speichert PV-Überschuss automatisch ein, kappt Lastspitzen und orchestriert EPEX Day-Ahead-Arbitrage. Solis-Retrofit-Modelle arbeiten nahtlos als AC-gekoppelte Speichersysteme unabhängig von PV-Strings. |
| **Sungrow Wechselrichter** | `sungrow_inverter` | Sungrow | `MODBUS` | Modbus TCP über direkten internen RJ45-LAN-Anschluss (Standardport: 502 / Slave-ID: 1) | PV-Solarerzeugung (W, Reg. `5016`), Batterie-Lade-/Entladeleistung (W, Reg. `13021`), Netzaustauschleistung (W, Reg. `13009`), Gesamterzeugung (kWh, Reg. `5003`), SBR Batterie-SOC (%, Reg. `13022`). | Sungrow SH-RS / SH-RT / SH-T EMS-Moduswahl (`13049`), Lade-/Entladebefehl (`13050` `0xAA`/`0xBB`/`0xCC`), Leistungssollwert (`13051` W) und Wirkleistungsbegrenzung (`5006`–`5007`). | Verifizierte schnelle Closed-Loop-Steuerung für Sungrow SH Hybrid- und SG String-Wechselrichter: subsekundenschnelle Spitzenlastkappung, EPEX-Batteriearbitrage und PV-Abregelung. |
| **Victron Wechselrichter/GX** | `victron_inverter` | Victron | `MODBUS` | Modbus TCP über Venus OS (Standardport: 502 / Unit-ID: 100 für System Calc bzw. 228 für Wechselrichter) | PV-DC/AC-Leistung (W, Reg. `811`), Batterie-Lade-/Entladeleistung (W, Reg. `842`), Netto-AC-Netzbezug/-einspeisung (W, Reg. `820`), Gesamtenergie (kWh), Batterie-SOC (%, Reg. `843`). | Victron Venus OS / Cerbo GX ESS-Netzleistungssollwert (`2700` S16 / `2703` S32 W), ESS-Entladesperre und vorzeichenbehaftetes max. PV-Einspeiselimit (`2706` in 100-W-Schritten). | Tiefe Closed-Loop-Integration für Victron MultiPlus-II / Quattro GX ESS-Anlagen: regelt den AC-Netzsollwert für Batterie-Arbitrage und Spitzenlastkappung und begrenzt Überschusseinspeisung. |
| **ABB / Fimer Solar- & Hybrid-Wechselrichter** | `abb_fimer_inverter` | ABB / Fimer | `MODBUS` | Modbus SunSpec über TCP/RTU (Standardport: 502 / Slave-ID: 1) | PV-Wirkleistung (W, SunSpec-Standardregister `40083`), Batterie-Ladezustand (SOC %), Batterie-Lade-/Entladeleistung (W), Netzeinspeiseleistung (W), Kumulierte Erzeugungsenergie (kWh). | SunSpec Modell 123 Wirkleistungsabregelung (`WMaxLimPct`, `WMaxLim_Ena`) und SunSpec Modell 124 Speicher-Lade-/Entladeratensteuerung (`StorCtl_Mod`, `OutWRte`, `InWRte`). | Vollständige SunSpec-Closed-Loop-Steuerung für ABB / Fimer PV- und REACT-2-Hybridanlagen: Negativpreis-Abregelung, Nulleinspeisung, Spitzenlastkappung und Day-Ahead-Arbitrage. |
| **Autarco Solar-Wechselrichter** | `autarco_inverter` | Autarco | `NETWORK` | Modbus TCP über lokales Netzwerk-Gateway (Standardport: 502 / Slave-ID: 1) | PV-Wirkleistung (W), Tages- & Gesamtertrag (kWh), AC-Netzspannung (V), Netzfrequenz (Hz). | Remote-Control Batterie-Lade-/Entladesollwerte (`43129` / `43135`–`43136`) und Wirkleistungsbegrenzung (`43052` / `0–100 %`). | Vollständige Closed-Loop-Hybrid- und PV-Abregelungssteuerung für Autarco S2.x / MH / LX Systeme: koordiniert Eigenverbrauch, Spotpreis-Arbitrage und Lastspitzenkappung. |
| **Chisage ESS Hybrid-Wechselrichter** | `chisage_ess` | Chisage ESS | `MODBUS` | Modbus TCP / RTU über RS485-Ethernet-Gateway (Standardport: 502 / Slave-ID: 1) | PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzbezugs-/Einspeiseleistung (W), Kumulierte Wechselrichterenergie (kWh). | Nur Überwachung (Schreibgeschützte Telemetrie — geschlossene Steuerregisterkarte). | Bindet gewerbliche, industrielle und private Chisage ESS Solar- und Batterietelemetrie in das lokale GEMS-Lastmanagement ein. |
| **Delta Electronics Solar-Wechselrichter** | `delta_inverter` | Delta Electronics | `MODBUS` | Modbus SunSpec über TCP (Standardport: 502 / Slave-ID: 1) | PV-Erzeugungsleistung (W), DC-Stringspannungen und -ströme, Kumulierte Erzeugung (kWh), AC-Netzleistung (W). | SunSpec Modell 123 Wirkleistungsabregelung (`WMaxLimPct`, `WMaxLim_Ena`) und SunSpec Modell 124 Basis-Speichersteuerung. | Standardisierte SunSpec-Telemetrie und aktive Wirkleistungsabregelung für private und gewerbliche Delta Solar- und Hybridwechselrichter. |
| **HYXiPOWER Hybrid-Wechselrichter** | `hyxipower_inverter` | HYXiPOWER | `MODBUS` | Modbus TCP über WLAN-/Ethernet-Dongle (Standardport: 502 / Slave-ID: 1) | PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzaustausch (W), Kumulierte Energie (kWh). | Autonom / Nur-Lesen Telemetrieabfrage. | Überträgt PV-Erzeugungs- und Batteriespeicher-Messwerte in Echtzeit in das GEMS-Energieflussdiagramm und die Lastregelung. |
| **KSTAR BluE Hybrid-Wechselrichter** | `kstar_inverter` | KSTAR | `MODBUS` | Modbus RTU / TCP über RS485-Ethernet-Konverter (Standardport: 502 / Slave-ID: 1) | PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzleistungsfluss (W), Phasenströme (L1, L2, L3 in A). | Autonom / Nur-Lesen Telemetrieabfrage. | Speist hybride Solar- und Batteriemesswerte in das GEMS-Lastmanagement und die Multitarif-Kostenoptimierung ein. |
| **Solinteg Integ M Hybrid-Wechselrichter** | `solinteg_inverter` | Solinteg | `MODBUS` | Modbus RTU / TCP über LAN-/WLAN-Stick (Standardport: 502 / Slave-ID: 1) | PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netto-Netzaustauschleistung (W), Kumulierte Erzeugung (kWh). | Solinteg Integ M Remote-EMS-Modus, Lade-/Entlade-Leistungssollwerte und Wirkleistungsbegrenzung. | Verifizierte dreiphasige Hochvolt-Hybridsteuerung für gewerbliche und private Solinteg Integ M (4–50 kW) Wechselrichter. |
| **Solplanet / AISWEI Wechselrichter** | `solplanet_inverter` | Solplanet (AISWEI) | `MODBUS` | Modbus RTU / TCP über Ethernet-/WLAN-Ai-Dongle (Standardport: 502 / Slave-ID: 1) | PV-Wirkleistung (W), Gesamtertrag (kWh), AC-Spannung und -Strom je Phase, Netzbezug/-einspeisung (W). | AISWEI / Solplanet Batterie-Arbeitsmodus (`1103` Bus / `41104` Dok.), vorzeichenbehafteter Lade-/Entladesollwert (`1152` S16 W) und Wirkleistungssteuerung (`4000` / `5402` `0,01 %`). | Verifizierte Closed-Loop-Regelung für Solplanet ASW H-T2/T3 Wechselrichter: übergibt wattgenaue Speichersollwerte und dynamische PV-Abregelung. |
| **APsystems EZ1-M / EZ1-D Lokaler Mikrowechselrichter** | `apsystems_ez1` | APsystems | `HTTP` | Lokale HTTP JSON-API (Standardport: 8050 | Kanal 1 & Kanal 2 PV-Wirkleistung (W), Kumulierte Gesamterzeugung (kWh). | Direkter lokaler Sollwert für maximale AC-Ausgangsleistung (`/setMaxPower?p=30..800` W). | 100 % cloudfreie lokale Mikrowechselrichter-Telemetrie und stufenlose Wirkleistungsabregelung bei negativen EPEX-Spotpreisen oder Nulleinspeisung. |
| **FENECON Home / OpenEMS Edge (FEMS)** | `fenecon_fems` | FENECON | `REST` | Lokale HTTP REST-API (Standardport: 8084 | PV-Erzeugungsleistung (W), Kumulierte PV-Energie (kWh), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzwirkleistung (W). | Exakter ESS Lade-/Entlade-Wirkleistungssollwert (`ess0/SetActivePowerEquals` W) und PV-Wirkleistungsbegrenzung (`pvInverter0/SetActivePowerLimit` W). | Vollständige lokale Closed-Loop-Integration für deutsche FENECON Home & OpenEMS Systeme: koordiniert EPEX Day-Ahead-Batteriearbitrage, Spitzenlastkappung, §14a EnWG und Negativpreis-Abregelung. |
| **Hoymiles DTU-Pro / OpenDTU Mikrowechselrichter** | `hoymiles_dtu` | Hoymiles | `REST` | Modbus TCP (Standardport: 502 / Unit-ID: 1) oder lokale OpenDTU HTTP REST-API (`/api/livedata/status` | Aggregierte & kanalweise PV-Wirkleistung (W), Kumulierter Solarertrag (kWh). | Wirkleistungs-Ausgangslimit (`0xC006` % auf DTU-Pro Modbus; flüchtiges RAM `limit_type=1` % auf OpenDTU ohne Flash-Verschleiß). | Cloudfreie Überwachung von Modulwechselrichtern und dynamische PV-Abregelung während negativer Spotmarktstunden. |
| **KOSTAL Plenticore Plus / G2 / G3 Hybrid** | `kostal_plenticore` | KOSTAL | `MODBUS` | Modbus TCP (Standardport: 1502 / Unit-ID: 71 | Gesamte DC-PV-Leistung (W), Gesamtertrag (kWh), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzsensorleistung (W), 3-phasige Spannungen & Ströme. | Externes Batteriemanagement vorzeichenbehafteter Leistungssollwert (Holding `1034` Float32 W) und SunSpec Modell 123 Wirkleistungsabregelung (`WMaxLimPct`). | Vollständige Closed-Loop-Regelung für KOSTAL Plenticore Hybridanlagen: führt Batterie-Spitzenlastkappung, Day-Ahead-Spotarbitrage und Solarspitzengesetz-/Negativpreis-Abregelung aus. |
| **KACO blueplanet hybrid NH3 / gridsave TL3** | `kaco_inverter` | KACO | `MODBUS` | Modbus TCP / RTU (Standardport: 502 / Unit-ID: 1 | PV-Wirkleistung (W), Kumulierte Energie (kWh), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Live-BMS-Lade-/Entladelimits (`40202`–`40203` W), 3-phasige Ströme & Spannungen. | SunSpec Modell 123 Wirkleistungsabregelung (`WMaxLimPct`, `WMaxLim_Ena`) und Modell 124 Speichersteuerung (`WChaMax`, `WChaGra`, `WDisChaGra`, `StorCtl_Mod`, `WChaMaxRvrtTms=300s` Watchdog) inkl. NH3-EMS-Fallback (`40210`–`40212`). | Vollständige Closed-Loop-Regelung für KACO blueplanet hybrid NH3 und gewerbliche gridsave TL3 Anlagen: Batterie-Spitzenlastkappung, EPEX Day-Ahead-Arbitrage und PV-Abregelung. |
| **Benutzerdefinierter Modbus-Wechselrichter (UI-Registerprofil)** | `custom_modbus_inverter` | Custom Modbus | `MODBUS` | Modbus TCP / RTU (Konfigurierbarer Port oder `/dev/serial/by-id/*` Bus | UI-zugeordnete PV-Leistung (W), Batterieleistung (W), Batterie-SOC (%), Netto-Netzleistung (W), Kumulierte Energie (kWh), 3-phasige Spannungen & Ströme (`int16`, `uint16`, `int32`, `uint32`, `float32` oder SunSpec-Skalierungsfaktor `ABCD`/`CDAB`/`BADC`/`DCBA`). | Optionales UI-zugeordnetes Wirkleistungslimit (`curtailment_limit_w` / `curtailment_limit_pct`), Batterie-Lade-/Entladeleistung (`battery_power_w`), zyklischer Hardware-Watchdog und Fail-Safe-Rückfallregister. | Ermöglicht zertifizierten Installateuren die Einbindung nicht gelisteter Solar- und Hybridwechselrichter direkt über die Weboberfläche inklusive Live-Registertest, JSON-Profil-Import/Export und sicherem Fail-Safe-Rückfall. |
| **E3/DC S10 Hauskraftwerk** | `e3dc_hauskraftwerk` | HagerEnergy / E3/DC | `MODBUS` | Modbus TCP — Standardport: 502 / Unit-ID: 1 | Aktive PV-Erzeugungsleistung (`40068`–`40069` Int32 LSW-first W), Batterie-Lade-/Entladeleistung (`40070`–`40071` Int32 W), Netzbezugs-/Einspeiseleistung (`40074`–`40075` Int32 W), Batterie-Ladezustand (`40083` SOC %), 3-phasige Ströme & Spannungen. | Keine (Nur-Lese-Simple-Mode-Telemetrie; aktive Speicher-/Abregelsteuerung erfordert verschlüsseltes RSCP über Port `5033`). | Lokale Nur-Lese-Modbus-TCP-Telemetrie (Simple-Mode) für deutsche E3/DC S10 Hauskraftwerke: liefert Live-PV-Überschuss, Batterie-SOC und Netzfluss für EV-Überschussladen, §14a-EnWG-PV-Verrechnung und Berichte. |
| **Huawei SmartLogger 3000A / 1000A (Plant Controller)** | `huawei_smartlogger` | Huawei | `MODBUS` | Modbus TCP Port 502 (Default Logical Unit ID: 0) | Plant AC Active Power (`40525` W), DC Input Fallback (`40521` W), Total/Daily Yield (`40560`/`40562` `0.1 kWh`), Reactive Power (`40544` var), Phase Currents (`40572..40574` A), Line Voltages (`40575..40577` `0.1 V`). | Dynamische Anlagen-Wirkleistungsbegrenzung (`40420` UInt32 `0,1 kW` / Fallback `40428` UInt16 `0,1 %`, dedupliziert — berührt `40200..40204` nicht). | Telemetrie und dynamische Nulleinspeise- / Negativpreis-Abregelung gewerblicher PV-Anlagen über lokales Modbus TCP (Standard-Unit-ID `0`). |
| **SMA Data Manager M (EDMM-10 Plant Controller)** | `sma_data_manager` | SMA | `MODBUS` | Modbus TCP Port 502 (Default Plant Control Unit ID: 2) | SunSpec Model `101–103` / `701` Active Power (W), Energy (kWh), Phase V/I — or SMA Modbus `30775` (W) & `30529` (Wh) with NaN sentinel guards. | Flüchtige Wirkleistungsbegrenzung ausschließlich über SunSpec Modell `123` / `704` (kein zyklisches Schreiben auf EEPROM-Parameter). | Lokale Modbus-TCP-Einbindung für SMA Data Manager M Gewerbeanlagen (Standard-Unit-ID `2`) über SunSpec oder SMA Modbus mit NaN-Filterung. |
| **Solar-Log Base / 300 / 1200 / 2000 Gateway** | `solarlog_gateway` | Solar-Log | `MODBUS` | Modbus TCP Port 502, FC04 Input Registers (Slave ID: 1, 32-bit LE word order) | Total Plant AC Power (`3502` W), Daily Yield (`3508` Wh), Total Yield (`3516` Wh). | Nur Überwachung (Nur-Lesen-Telemetrie) | Lokale Nur-Lesen-SCADA-Integration für bestehende Solar-Log PV-Anlagen mit Little-Endian-32-Bit-Wortreihenfolge auf FC04-Eingangsregistern. |
| **Hoymiles HiOne Hybrid Inverter & Storage** | `hoymiles_hione` | Hoymiles | `MODBUS` | Modbus TCP Port 502 / RS485 9600 8N1 (DTS stick) | AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124 | Nur Überwachung (Nur-Lesen-Telemetrie) | Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen. |
| **Ingeteam INGECON SUN (1Play / 3Play Storage Modbus TCP)** | `ingeteam_inverter` | Ingeteam | `MODBUS` | Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1) | PV generation (W), battery power (W) & SoC (%), grid active power (W), 3-phase currents/voltages. | Nur-Lese-Telemetrie (Monitor-Only) | Local Modbus telemetry integration for Ingeteam INGECON SUN hybrid and PV inverters into live GEMS site balancing. (`experimentell`) |
| **KOSTAL PIKO CI (30 / 50 / 60 / 100 Commercial Modbus TCP)** | `kostal_piko_ci` | KOSTAL | `MODBUS` | Modbus TCP Port 1502 (SunSpec map 40000+, Unit ID: 71) | Commercial PV active power (W), cumulative yield (kWh), and 3-phase AC voltages & currents via SunSpec. | Nur-Lese-Telemetrie (Monitor-Only) | Read-only SunSpec Modbus TCP monitoring for commercial KOSTAL PIKO CI rooftop solar arrays. (`experimentell`) |
| **Luxpower LXP-LB Hybrid Inverter (Modbus RTU / TCP)** | `luxpower_inverter` | Luxpower | `MODBUS` | Modbus RTU 19200 8N1 / TCP Port 502 (Unit ID: 1, FC04) | Solar PV power (W), battery charge/discharge power (W), battery SoC (%), grid power (W), cumulative energy (kWh). | Nur-Lese-Telemetrie (Monitor-Only) | Local FC04 input-register telemetry ingestion for Luxpower hybrid solar & battery systems. (`experimentell`) |
| **Megarevo R / REVO Hybrid Inverter (Modbus RTU / TCP)** | `megarevo_inverter` | Megarevo | `MODBUS` | Modbus RTU 9600 8N1 / TCP Port 502 (Unit ID: 1) | PV generation (W), battery power (W) & SoC (%), grid import/export power (W), and cumulative energy (kWh). | Nur-Lese-Telemetrie (Monitor-Only) | Local Modbus telemetry monitoring for Megarevo residential and light-commercial hybrid inverters. (`experimentell`) |
| **SMA Sunny Boy Wechselrichter** | `sma_sunnyboy` | SMA | `MODBUS` | Standardport: 502, Unit-ID: 3 | PV-Wirkleistung (W), Gesamtertrag (kWh), AC-Ströme & Spannungen. | Wirkleistungsbegrenzung (W / %) über SMA Modbus. | Lokale PV-Überwachung und aktive Abregelung für SMA Sunny Boy String-Wechselrichter. |
| **SMA Sunny Tripower / Smart Energy** | `sma_tripower` | SMA | `MODBUS` | Standardport: 502, Unit-ID: 3 | PV-Leistung (W), Hybrid-Batterieleistung (W) & SOC (%), Netzleistung (W), 3-Phasen-Ströme & Spannungen. | Wirkleistungsbegrenzung (W / %) und Smart Energy Batterie-Lade-/Entladesollwerte. | Dreiphasige SMA Tripower & Smart Energy Hybrid-Integration für Spitzenlastkappung, Arbitrage und Abregelung. |
| **Solis String-Solarwechselrichter** *(Primäre Referenz)* | `solis_inverter` | Solis | `MODBUS` | Standardport: 502 oder 8899, Slave-ID: 1 | PV DC- & AC-Wirkleistung (W), Gesamtertrag (kWh), AC-Ströme & Spannungen. | Wirkleistungsabregelung (W / % über Holding-Register `3051`–`3052`). | Primäres Referenzprofil für Solis String-Wechselrichter: Subsekunden-Abregelung bei negativen Spotpreisen, Nulleinspeisung und §9 EEG. |
| **Solis Retrofit Wechselrichter (AC-Speicher)** *(Primäre Referenz)* | `solis_retrofit` | Solis | `MODBUS` | Standardport: 502 oder 8899, Slave-ID: 1 | AC-gekoppelte Batterieleistung (W), Batterie-SOC (%), dynamische BMS-Limits (W), Netzzählerleistung (W). | Erzwungene Batterie-Lade-/Entladesollwerte (W) und dynamische Spitzenlastkappung. | Primäres Referenzprofil für AC-gekoppelte Solis Retrofit-Wechselrichter in bestehenden PV-Anlagen. |
| **GSL Energy All-in-One Hybrid-Wechselrichter & LiFePO4-Speicher (GSL48-5.5K)** | `gsl_energy_aio` | GSL Energy | `MODBUS` | Modbus RTU 9600 8N1 / TCP Port 502 (Unit-ID: 1) | PV-Leistung (W), 15S-48V-LiFePO4-Batterieleistung (W) & SoC (%), Netz-/Lastleistung (W), 1-Phasen-Spannung & Strom, PV-Tagesertrag (kWh). | Aktive Batterie-Lade-/Entladesteuerung über SRNE V1.7 (`0xE204`, `0xE20F`, `0xE205`) mit automatischer Wiederherstellung. | Lokale Closed-Loop-Überwachung und EPEX-/Spitzenlaststeuerung für GSL Energy GSL48-5.5K-20KWH All-in-One-Speicher (mit automatischem GSL-H Deye-1P Fallback). (`experimentell`) |
| **Hopewind Gewerbe- / Utility-String-Wechselrichter (HSHV / HSNV / hopeSun)** | `hopewind_inverter` | Hopewind | `MODBUS` | Modbus RTU 9600 8N1 / TCP Port 502 (Unit-ID: 1) | PV- & AC-Wirkleistung (W bis 385+ kW), Blindleistung (var), Tages- & Gesamtertrag (kWh), 3-Phasen-Spannungen & Ströme. | Aktive Wirkleistungsbegrenzung (`40011`/`40013` 0,01 %) und Blindleistungsregelung (`40002`/`40005`) plus SunSpec-M123-Fallback. | Gewerbe- und Großanlagen-PV-Überwachung sowie dynamische Wirk-/Blindleistungsregelung (§9/§51 EEG) für Hopewind HSHV385K-G02 (PLC03 / RS-485), HSNV, hopeSun und HopeComBox. (`experimentell`) |

### Übersichtstabelle: Dedizierte Batterie-Energiespeichersysteme (BESS) (38 Geräte)

| Gerätename | Template-ID | Hersteller | Protokoll | Standardport / Bus | Ausgelesene Daten | Gesteuerte Sollwerte | Praktische GEMS-Automatisierungsrolle |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Siemens Junelight Smart Battery** | `siemens_junelight` | Siemens | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Batterie-Lade-/Entladeleistung (W), Batterie-Ladezustand (SOC %), Netto-Netzleistungsfluss (W), Interner Batteriestatus. | Siemens Junelight Smart Battery EMS-Betriebsmodus und erzwungene Lade-/Entladesollwerte (W). | Verifizierte Einbindung von Siemens Junelight Heimspeichern für PV-Eigenverbrauchsoptimierung, Spitzenlastkappung und günstiges Nachladen. |
| **Solarwatt (EnergyManager / MyReserve Matrix)** | `solarwatt_storage` | Solarwatt | `REST` | Lokale HTTP REST-API (Standardport: 80 | Batterieleistungsfluss (W), Batterie-SOC (%), Solarerzeugung (W), Netzaustausch (W), Kumulierte Energie (kWh). | Lokale Solarwatt EnergyManager / Reserve `/rest/items` Lade-/Entladesteuerung und Telemetrieerfassung. | Verifizierte cloudfreie lokale LAN-Integration für Solarwatt EnergyManager Pro und MyReserve / Battery flex Heimspeicher. |
| **sonnenBatterie (eco 6 / 8 / 10 / hybrid)** | `sonnen_batterie` | Sonnen | `REST` | Lokale HTTP REST-API v1/v2 (Standardport: 80 | Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), PV-Solarerzeugung (W), Netzeinspeisung / -bezug (W). | Lokale sonnenBatterie API v2 `PUT /api/v2/configurations` (`EM_OperatingMode=1` Manuell / `2` Eigenverbrauch) und `POST /api/v2/setpoint/charge\|discharge/{W}`. | Vollständige Closed-Loop-Regelung für sonnenBatterie eco 8 / 10 / performance: schaltet bei aktiver Spotarbitrage oder Spitzenlastkappung sauber in den manuellen API-Modus und stellt danach die autonome Eigenverbrauchsregelung wieder her. |
| **Duracell Energy Heimspeicher** | `duracell_energy` | Duracell Energy | `MODBUS` | Modbus RTU / TCP über Gateway (Standardport: 502 / Slave-ID: 1) | Batterie-Lade-/Entladeleistung (W), Batterie-Ladezustand (SOC %), Netzleistungsfluss (W), Wechselrichter-AC-Leistung (W). | Nur Überwachung (Schreibgeschützte Telemetrie). | Überwacht SOC und Leistungsaustausch von Duracell-Heimspeichern für Standort-Lastmanagement und PV-Überschussladen. |
| **Dyness Batteriespeichersystem** | `dyness_battery` | Dyness | `MODBUS` | Modbus RTU / TCP über Gateway / Wechselrichter-BMS-Port (Standardport: 502 / Slave-ID: 1) | Batterie-Lade-/Entladeleistung (W), Batterie-Ladezustand (SOC %), Gesamtspannung (V), Strom (A), Zelltemperaturen (°C). | Dyness Tower / Powerbox / Junior Box Modbus-EMS-Betriebsmodus und Lade-/Entlade-Leistungsgrenzen (W). | Verifizierte BMS- & PCS-Speicherintegration für Dyness HV-/NV-Batterietürme mit Closed-Loop-Lade-/Entladesteuerung. |
| **Elecnova Gewerbe- & Industrie-BESS** | `elecnova_bess` | Elecnova | `MODBUS` | Modbus TCP über Industrie-Gateway (Standardport: 502 / Slave-ID: 1) | Batterie-Wirkleistung (W), Batterie-Ladezustand (SOC %), Netzaustauschleistung (W), Kumulierte Lade-/Entladeenergie (kWh). | Nur Überwachung (Schreibgeschützte Telemetrie). | Überwacht Leistungsfluss, Ladezustand (SOC) und kumulierte Energie gewerblicher BESS-Anlagen im Live-Dashboard. |
| **Goneo Heimspeichersystem** | `goneo_storage` | Goneo | `MODBUS` | Modbus TCP / RTU über WLAN-/Ethernet-Modul (Standardport: 502 / Slave-ID: 1) | Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzleistungsfluss (W), Gesamtenergie (kWh). | Nur Überwachung (Schreibgeschützte Telemetrie). | Erfasst SOC und Leistungsaustausch von Heimspeichern für koordiniertes Wallbox- und Relais-Lastmanagement. |
| **Mastervolt MLI Ultra / Combi CZone** | `mastervolt_storage` | Mastervolt | `MODBUS` | Modbus RTU / TCP über CZone-Bridge / MasterBus-Gateway (Standardport: 502 / Slave-ID: 1) | Batterieleistung (W), Batterie-SOC (%), Wechselrichter-AC-Ausgangsleistung (W), DC-Busspannung (V), Batteriestrom (A). | Nur Überwachung (Schreibgeschützte Telemetrie). | Telemetrieüberwachung für autarke, maritime und stationäre Mastervolt- / CZone-Batteriesysteme. |
| **Power Sonic Gewerbe-Energiespeicher (C&I)** | `powersonic_bess` | Power Sonic | `MODBUS` | Modbus TCP über BMS-/PCS-Controller (Standardport: 502 / Slave-ID: 1) | Batterie-Wirkleistung (W), Batterie-Ladezustand (SOC %), Netzleistungsfluss (W), Fehlerstatusregister. | Nur Überwachung (Schreibgeschützte Telemetrie). | Überwacht Leistungsflüsse und Ladezustand gewerblicher BESS-Systeme im GEMS Live-Dashboard. |
| **Poweroad Wohngebäude- & Gewerbespeicher** | `poweroad_storage` | Poweroad | `MODBUS` | Modbus RTU / TCP über Gateway (Standardport: 502 / Slave-ID: 1) | Batterieleistung (W), Batterie-Ladezustand (SOC %), Netzfluss (W), Kumulierte Lade-/Entladeenergie (kWh). | Nur Überwachung (Schreibgeschützte Telemetrie). | Überwacht die Telemetrie privater und kleingewerblicher Poweroad-Batteriespeichersysteme. |
| **Pylontech Batteriespeicher (US / Force)** | `pylontech_storage` | Pylontech | `MODBUS` | Modbus RTU / TCP über Wechselrichter-Gateway oder SC0500/SC1000 Controller (Standardport: 502 / Slave-ID: 1) | Batterie-Lade-/Entladeleistung (W), Ladezustand (SOC %), Packspannung (V), Packstrom (A), SOH (%). | Pylontech US2000/US3000/US5000 & Force-H1/H2 BMS/EMS Lade- und Entladesollwerte über Modbus TCP/RTU. | Verifizierte Closed-Loop-Telemetrie und Leistungssteuerung für stationäre Niedervolt- und Hochvolt-Batterieracks von Pylontech. |
| **Socomec SUNSYS C-System / HES BESS** | `socomec_bess` | Socomec | `MODBUS` | Modbus TCP über Diris Digiware / BESS-Controller (Standardport: 502 / Slave-ID: 1) | Batterie-Wirkleistung (W), Batterie-SOC (%), Live-BMS max. Lade-/Entladelimits (`0xC008`–`0xC009` W), Netzwirkleistungsfluss (W), Kumulierte Energie (kWh). | Socomec SUNSYS PCS Remote-Wirkleistungssteuerung (`0xC100` Modus, `0xC101`–`0xC102` S32 0,1-kW-Sollwert, `0xC103=300s` Hardware-Watchdog) mit SunSpec Modell 124 Fallback. | Verifizierte gewerbliche & industrielle BESS-Steuerung für Socomec SUNSYS HES L/XL und PCS+: industrielle Spitzenlastkappung, Netzanschlussschutz und EPEX-Spotarbitrage. |
| **Sunwoda AtSmart Energiespeicher** | `sunwoda_energy` | Sunwoda Energy | `MODBUS` | Modbus TCP über BMS-Kommunikationshub (Standardport: 502 / Slave-ID: 1) | Batterie-Lade-/Entladeleistung (W), Batterie-Ladezustand (SOC %), Netzleistungsfluss (W), Temperatur (°C). | Nur Überwachung (Schreibgeschützte Telemetrie). | Überwacht Ladezustand und Leistungsaustausch von Sunwoda-Speichersystemen im GEMS Live-Dashboard. |
| **Sessy Smart Battery (AC-Heimspeicher)** | `sessy_battery` | Sessy | `REST` | Lokale HTTP REST-API mit Basic Auth (`/api/v1/power/status` | Batterie-Lade-/Entladeleistung (W), Ladezustand (SOC %), Eingespeiste Energie (kWh), Effektivspannungen (V) & Ströme (A) je Phase. | Dynamische Strategiewahl (`POWER_STRATEGY_API` vs. `POWER_STRATEGY_NOM`) und vorzeichenbehafteter Watt-Sollwert (`-W` Laden / `+W` Entladen). | Cloudfreie lokale Steuerung von AC-Retrofit-Speichern des Typs Sessy für PV-Eigenverbrauch, Spitzenlastkappung und EPEX-Spotmarkt-Arbitrage. |
| **Tesla Powerwall 2 / 3 & Backup Gateway (Lokales HTTPS)** | `tesla_powerwall` | Tesla Energy | `HTTP` | Lokale HTTPS-Gateway-API (`POST /api/login/Basic` | Batterieleistung (W), Nutzbarer Ladezustand (SOC %), Standort-Netzleistung (W), Solarleistung (W), Kumulierte Energie (kWh), 3-phasige Standortströme & Spannung. | Nur Überwachung (Lokale Gateway-Firmware ab v23+ erzwingt lokal schreibgeschützte Telemetrie). | Schnelle lokale HTTPS-Erfassung der Powerwall-Netz-, Solar- und Speicherflüsse zur Steuerung von PV-Überschussladen und Lastspitzenschutz. |
| **VARTA pulse / neo / element Heimspeicher** | `varta_storage` | VARTA | `MODBUS` | Modbus TCP (Standardport: 502 / Unit-ID: 255 | Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Kumulierte Ladeenergie (kWh), Netzsensorleistung (W), Leistung des gekoppelten PV-Sensors (W). | VARTA EMS-Wirkleistungssteuerung (`2065` Befehl: Laden/Entladen/Auto, `2066` Leistung W; Fallback `1074`). | Lokale Modbus-TCP-Regelung im geschlossenen Regelkreis für AC-gekoppelte deutsche VARTA-Heimspeicher: automatisiert günstiges Spotmarkt-Laden und Lastspitzenkappung. |
| **Zendure SolarFlow AC / Hyper 2000** | `zendure_solarflow` | Zendure | `HTTP` | Lokale HTTP JSON-API (`GET /properties/report` | PV-Eingangsleistung (W), Batteriepack Lade- & Entladeleistung (W), Ladezustand (`electricLevel` %). | Smart-AC-Modus (`acMode` Laden/Entladen) und stufenlose `inputLimit` / `outputLimit` Watt-Sollwerte (`0–2400 W`). | 100 % lokale cloudfreie Steuerung für steckerfertige und AC-gekoppelte Zendure-Speicher: nimmt PV-Überschuss auf und deckt abendliche Haushaltslastspitzen ab. |
| **Sinexcel PWS Bidirektionaler PCS / Gewerbe-BESS** | `sinexcel_bess` | Sinexcel | `MODBUS` | Modbus TCP / RTU (Standardport: 502 / Unit-ID: 1 | Batterie-Wirkleistung (`106` 0,1 kW), Batterie-SOC (`109` 0,1 %), Kumulierte Entladeenergie (`110`–`111` 0,1 kWh), Live-BMS max. Lade-/Entladelimits (`112`–`113` 0,1 kW), 3-phasige Spannungen & Ströme. | Remote-PCS Start/Standby (`600`), Konstantleistungs-PQ-Modus (`601`), vorzeichenbehafteter Wirkleistungssollwert (`602` S16 0,1 kW) und 60-Sekunden-Fail-Safe-Watchdog (`610`). | Industrielle Closed-Loop-Gewerbespeichersteuerung für Sinexcel PWS Wechselrichter: automatisiert Hochleistungs-Spitzenlastkappung, Trafoschutz und Day-Ahead-Spotarbitrage. |
| **Benutzerdefinierter Modbus-Batteriespeicher (UI-Registerprofil)** | `custom_modbus_battery` | Custom Modbus | `MODBUS` | Modbus TCP / RTU (Konfigurierbarer Port oder `/dev/serial/by-id/*` Bus | UI-zugeordnete Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Live-BMS max. Lade-/Entladelimits (W), Kumulierte Energie (kWh) sowie 3-phasige Spannungen & Ströme. | Optionale vorzeichenbehaftete oder getrennte Batterie-Leistungssollwerte (`battery_power_w`, `battery_charge_w`, `battery_discharge_w`), Min/Max-Sicherheitsgrenzen, Watchdog-Heartbeat und Eigenverbrauchs-Fallback. | Integriert kundenspezifische private und gewerbliche Modbus-BESS-Anlagen ohne Programmieraufwand in die dynamische 24-Stunden-Arbitrage, Spitzenlastkappung und Negativpreis-Solaraufnahme. |
| **RCT Power Storage DC / AC** | `rct_power` | RCT Power | `HTTP` | Lokales HTTP / TCP-Seriell-Binärprotokoll — Standardport: 8899 | Dual-MPPT PV-Erzeugungsleistung (OIDs `0xB5317B78` & `0xAA9AA253` Float32 W), Batterie-Lade-/Entladeleistung (OID `0x400F015B` W), Netzwirkleistung (OID `0x91617C58` W), Batterie-Ladezustand (OID `0x959930BF` SOC %). | Externer EMS-Batterieleistungs-Offset-Sollwert (OID `0xBD008E29` Float32 W für erzwungenes Laden / Entladen) und proportionales PV-Einspeisebegrenzungsverhältnis (OID `0x54B4684E` `0,0–1,0`). | 100 % cloudfreie lokale TCP-Port-8899-Steuerung für deutsche RCT Power Storage DC und Storage AC Systeme: orchestriert dynamische EPEX-Spotarbitrage, Spitzenlastkappung und PV-Abregelung gemäß Solarspitzengesetz. |
| **SENEC.Home V2.1 / V3 / P4** | `senec_home` | SENEC | `HTTP` | Lokale HTTPS / HTTP `lala.cgi` JSON-API — Standardport: 80 / 443 | PV-Wechselrichterleistung (`ENERGY.GUI_INVERTER_POWER` W), Batterie-Lade-/Entladeleistung (`ENERGY.GUI_BAT_DATA_POWER` W), Netto-Netzbezug/-einspeisung (`ENERGY.GUI_GRID_POW` W), Batterie-Ladezustand (`ENERGY.GUI_BAT_DATA_FUEL_CHARGE` %), EnfluRi 3-Phasen-Spannungen & richtungsabhängige Ströme (`PM1OBJ1.U_AC`, `I_AC`, `P_AC`). | Lokale `POST /lala.cgi` Batterie-Lade- & Entladesteuerung (`ENERGY.SAFE_CHARGE_FORCE` & `ENERGY.SAFE_CHARGE_PROHIBIT`) für Schwachlast-Spotladung und Spitzenlastkappung. | Cloudfreie lokale LAN-Integration für deutsche SENEC.Home Heimspeicher: dekodiert im Sekundentakt Float32-Hex-IEEE754-Telemetrie für §14a-EnWG-PV-Überschussladen, Spitzenlastkappung und dynamische EPEX-Tarifarbitrage. |
| **Pixii PowerShaper BESS (SunSpec TCP)** | `pixii_powershaper` | Pixii | `MODBUS` | Modbus TCP Port 502, SunSpec (Base 40000, Unit ID: 1) | SunSpec Model `101–103` / `701` AC Charge/Discharge Power (W), Lifetime Energy (kWh), Phase V/I, Model `124` SOC (%) & Dynamic `WChaMax` Limits (W). | Watchdog-gesicherte SunSpec Modell `124` Lade-/Entladesteuerung (300 s Rückfallzeit, dedupliziert mit 120 s Refresh, sicherer Rückfall auf `StorCtl_Mod = 0`). | Lokales SunSpec-TCP-Monitoring, dynamische Leistungsgrenzen, Peak Shaving und dynamische Tarif-Arbitrage für modulare Pixii PowerShaper Gewerbespeicher. |
| **Tesvolt TS / TPS / E-Series Commercial BESS** | `tesvolt_bess` | Tesvolt | `MODBUS` | Modbus TCP Port 502 (Default Unit ID: 3) | SunSpec Model `101–103` / `701` + `124` SOC (%), with fallback to SMA Modbus storage registers (`31393`/`31395` W, `30775` W, `30845` %, `30529` Wh). | Nur Überwachung (Nur-Lesen-Telemetrie) | Experimentelles lokales Nur-Lesen-Modbus-TCP-Monitoring (SunSpec 101–103 / 701 + 124 mit Fallback auf SMA-Speicherregister; Standard-Unit-ID `3`). Schreibbefehle bleiben bis zur APU-Validierung deaktiviert. |
| **Kehua Tech iStoragE / BCS Commercial BESS** | `kehua_bess` | Kehua | `MODBUS` | Modbus TCP Port 502 / RS485 9600 8N1 | AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124 | Nur Überwachung (Nur-Lesen-Telemetrie) | Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen. |
| **ATESS HPS / PCS Commercial BESS** | `atess_bess` | ATESS | `MODBUS` | Modbus TCP Port 502 / RS485 9600 8N1 | AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124 | Nur Überwachung (Nur-Lesen-Telemetrie) | Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen. |
| **Octave Energy Commercial BESS** | `octave_bess` | Octave Energy | `MODBUS` | Modbus TCP Port 5021 (3 s empfohlen) | AC-Wirkleistung (W), Batterie-SoC (%), dynamische Lade-/Entladegrenzen (W), BMS-Status über SunSpec Modell 65301; optionale Netzleistung (W) über Modell 65303 | Wirkleistungssollwert (Laden / Entladen / Hold), Blindleistungssollwert (VAr), Rückkehr in Standardbetrieb, 10-s-Watchdog-Refresh | Umgesetzt gemäß offizieller Octave SunSpec-Spezifikation Modell 65301 (Octave Circular, One, One Plus) auf TCP-Port 5021 mit automatischer 10-s-Watchdog-Aktualisierung, dynamischer BMS-Leistungsbegrenzung und sicherem Rückfall in den Standardmodus beim Herunterfahren. Bleibt bis zur Live-Hardwareprüfung im Status `experimental`. |
| **iWell Cube / Mega Commercial BESS** | `iwell_bess` | iWell | `MODBUS` | Modbus TCP Port 502 | AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124 | Nur Überwachung (Nur-Lesen-Telemetrie) | Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen. |
| **Hoymiles HoyUltra Commercial ESS** | `hoymiles_hoyultra` | Hoymiles | `MODBUS` | Modbus TCP Port 502 / RS485 9600 8N1 | AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124 | Nur Überwachung (Nur-Lesen-Telemetrie) | Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen. |
| **Atmoce M-Gateway / M-ELV AC-Speicher & Mikrowechselrichter** | `atmoce_bess` | Atmoce | `MODBUS` | Modbus TCP Port 502 (Standard-Unit-ID: 1, Big-Endian Holding-Reg. `60027`–`60322`) | PV-Leistung (`60069` U32 W), Batterieleistung (`60071` I32 W), Optionale Netzleistung (`60073` I32 W), Batterie-SoC (`60095` %), Kumulierte Entladeenergie (`60172` U64 `0,01 kWh`, Fallback PV `60160`), Dynamische Lade-/Entladegrenzen (`60200`/`60202` U32 `10 W`). | Fernsteuermodus (`60301`: `0` lokal, `1` extern), Batterie Lade-/Entlade-/Hold-Sollwert (`60316` I32 W) und PV-Wirkleistungsbegrenzung (`60322` U32 W, `0xFFFFFFFF` unbegrenzt). Stellt lokalen Betrieb beim Beenden wieder her. | Lokale Modbus-TCP-Steuerung für AC-gekoppelte Atmoce-Speicher und Mikrowechselrichter (`experimentell`, Live-Hardwaretest ausstehend). |
| **EcoFlow PowerOcean (Modbus TCP)** | `ecoflow_powerocean` | EcoFlow | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1) | PV generation (W), battery power (W), battery SoC (%), grid active power (W), 3-phase currents/voltages. | EMS battery charge/discharge power setpoints and active PV export curtailment. | Closed-loop residential PowerOcean storage dispatch for peak shaving, self-consumption, and dynamic tariff arbitrage. (`experimentell`) |
| **BLUETTI EnergyPro 2000 / Balco 260 & 500 (Modbus TCP)** | `bluetti_storage` | BLUETTI | `MODBUS` | Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1) | Battery power (W), battery SoC (%), PV input power (W), and grid exchange power (W). | Nur-Lese-Telemetrie (Monitor-Only) | Local zero-cloud telemetry ingestion for BLUETTI residential and balcony energy storage units. (`experimentell`) |
| **Ferroamp EnergyHub & EnergyBank (Modbus TCP)** | `ferroamp_energyhub` | Ferroamp | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1) | DC nanogrid solar PV power (W), battery power (W), SoC (%), 3-phase grid active power & currents. | Bidirectional battery charge/discharge power dispatch and active power limit control. | Closed-loop Ferroamp DC nanogrid storage peak shaving, phase balancing, and dynamic spot-price optimization. (`experimentell`) |
| **JK BMS (Jikong RS-485 Modbus V1.1)** | `jk_bms` | JK BMS | `MODBUS` | Modbus RTU 115200/9600 8N1 or TCP gateway Port 502 (Unit ID: 1) | Pack voltage (V), pack current (A), calculated battery power (W), and pack SoC (%). | Nur-Lese-Telemetrie (Monitor-Only) | Direct local BMS telemetry monitoring for Jikong LiFePO4 battery packs without cloud dependency. (`experimentell`) |
| **Seplos BMS 3.0 (BMS48100 / BMS48200 RS-485)** | `seplos_bms` | Seplos | `MODBUS` | Modbus RTU 19200 8N1 or TCP gateway Port 502 (Unit ID: 1) | Pack voltage (V), pack current (A), computed battery power (W), and battery SoC (%). | Nur-Lese-Telemetrie (Monitor-Only) | Local RS-485 Modbus telemetry for Seplos V3 rack battery banks in hybrid installations. (`experimentell`) |
| **PACE BMS Rack Battery (RS-485 Modbus)** | `pace_bms` | PACE | `MODBUS` | Modbus RTU 9600 8N1 or TCP gateway Port 502 (Unit ID: 1) | Pack voltage (V), pack current (A), battery power (W), and state of charge (%). | Nur-Lese-Telemetrie (Monitor-Only) | Direct RS-485 Modbus battery pack monitoring for PACE BMS rack storage modules. (`experimentell`) |
| **Felicity Solar LiFePO4 (FLB48 / LPBF48 RS-485)** | `felicity_battery` | Felicity Solar | `MODBUS` | Modbus RTU 9600 8N1 or TCP gateway Port 502 (Unit ID: 1) | Battery pack voltage (V), current (A), active power (W), and state of charge (%). | Nur-Lese-Telemetrie (Monitor-Only) | Local RS-485 telemetry ingestion for Felicity Solar LiFePO4 residential and commercial packs. (`experimentell`) |
| **SMA Sunny Boy Storage** | `sma_storage` | SMA | `MODBUS` | Standardport: 502, Unit-ID: 3 | Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzleistung (W), AC-Spannungen & Ströme. | Bidirektionale Batterie-Lade-/Entladesollwerte (W) und Rückkehr in den Automatikbetrieb. | Dedizierte AC-Speichersteuerung für SMA Sunny Boy Storage zur Lastspitzenkappung, Eigenverbrauchsoptimierung und EPEX-Arbitrage. |
| **Solis Retrofit Speichersystem** *(Primäre Referenz)* | `solis_retrofit_battery` | Solis | `MODBUS` | Standardport: 502 oder 8899, Slave-ID: 1 | Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Live-BMS-Limits (W), Netzleistung (W), kumulierte Energie (kWh). | Erzwungene Batterie-Lade-/Entladesollwerte (W) innerhalb aktueller BMS-Grenzen. | Primäres Referenzprofil für dedizierte AC-gekoppelte Solis RAI / S6-EA Nachrüstspeicher. |

### Übersichtstabelle: Elektrofahrzeug-(EV)-Ladestationen & Wallboxen (79 Geräte)

| Gerätename | Template-ID | Hersteller | Protokoll | Standardport / Bus | Ausgelesene Daten | Gesteuerte Sollwerte | Praktische GEMS-Automatisierungsrolle |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ABB Wallbox** | `abb_charger` | ABB | `MODBUS` | Modbus TCP über Ethernet / WLAN (Standardport: 502 / Slave-ID: 1) | Aktive Ladeleistung (W, Reg. `0x401C`), Kumulierte Sitzungsenergie (kWh, Reg. `0x401E`). | Dynamische Ladestromregelung (Ampere, Reg. `0x4100`, 6 A bis 32 A in 1-mA-Schritten). | Subsekundenschnelle Stromregelung über Modbus TCP: moduliert den Ladestrom dynamisch nach PV-Überschuss (Eco-Modus), drosselt sofort bei Netzengpässen oder §14a-EnWG-Dimmung und koexistiert unterbrechungsfrei mit externen CPO-Abrechnungsplattformen. |
| **ABL eM4 Single/Twin (SBCx)** | `abl_em4_charger` | ABL | `MODBUS` | Modbus TCP (Standardport: 502 / Unit-ID: 255 oder 1) | Aktive Ladeleistung (W, Reg. `0x300D`), Gesamtenergie (kWh, Reg. `0x300F`). | Dynamische Ladestromregelung (Ampere, Reg. `0x3001`, 6 A bis 32 A). | Direkte lokale Modbus-Steuerung für Einzel- und Doppelladepunkte von ABL: passt Ladeströme exakt an PV-Dachüberschuss und Netzanschlussgrenzen an, ohne die Dienstwagenabrechnung zu unterbrechen. |
| **ABL eMH1 / eMH2 / eMH3** | `abl_emh_charger` | ABL | `MODBUS` | Modbus RTU über TCP-Bridge (Standardport: 502 / Slave-ID: 1) | Ladeleistung in Echtzeit (W), Sitzungsenergie (kWh). | Ladestromregelung (Ampere, 6 A bis 32 A). | Bindet bestehende und aktuelle deutsche ABL eMH-Wallboxen ein und ermöglicht automatisches PV-Überschussladen sowie Spitzenlastkappung. |
| **AUTEL AC MaxiCharger** | `autel_charger` | AUTEL | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887 | Ladeleistung in Echtzeit (W), Sitzungsenergie (kWh), Fahrzeugverbindungsstatus, 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P). | Autonomes Heimladen über lokales OCPP: passt die Ladegeschwindigkeit dem PV-Überschuss an und pausiert während teurer Spitzenpreiszeiten. |
| **Alfen NG9xx** | `alfen_charger` | Alfen | `MODBUS` | Modbus TCP / Active Load Balancing Lizenz (Standardport: 502 / Slave-ID: 1; automatische Erkennung Eve Double Ladepunkt 2 auf Unit-ID 2) | Aktive Ladeleistung (W), Gesamtenergie (kWh), Ladeströme je Phase (A), Doppelladepunkt-Telemetrie. | Modbus-Slave Maximalstrom (`1210` IEEE-754 Float32 A mit Stations-Watchdog), Schütz-Phasenumschaltung (`1215`: `1` = 1-phasig, `3` = 3-phasig) und Steuerung je Ladepunkt. | Bevorzugte Modbus-TCP-Integration für Alfen NG9xx (Eve Single & Double Pro-line): automatische 2-Kanal-Erkennung, subsekundenschnelle PV-Überschussführung, Hauptsicherungsschutz und automatische 1P/3P-Umschaltung. |
| **Alpitronic Hypercharger (HYC50–400 DC / ISO 15118)** | `alpitronic_charger` | Alpitronic | `MODBUS` | Standard-Port: 502, Unit-ID: 1 (Ladepunkt 1–8) | DC-Ladeleistung (W), Sitzungsenergie (kWh), Ladepunktstatus, Live ISO-15118-EV-SoC (`0,01 %`), EV-Min/Max-Leistungsschutz, EVCCID & RFID | Dynamische DC-Leistungsbegrenzung mit Fahrzeug-Mindestleistungsschutz | Gewerbliches DC-Schnelllade-Lastmanagement mit automatischem Schutz vor Fahrzeug-Mindestleistung und Live-ISO-15118-SoC. |
| **BMW i Wallbox (Connect/Pro)** | `bmw_charger` | BMW | `MODBUS` | Modbus TCP über LAN (Standardport: 502 / Slave-ID: 1) | Ladeleistung (W), Sitzungsenergie (kWh). | Dynamischer Stromsollwert (Ampere, 6 A bis 32 A). | Lokale LAN-Stromregelung: koordiniert den Ladevorgang mit eigener PV-Erzeugung und günstigen EPEX-Niedrigtarifstunden. |
| **Bender CC612 / CC613 / MENNEKES AMTRON (Modbus TCP / ISO 15118)** | `bender_charger` | Bender | `MODBUS` | Standard-Port: 502, Unit-ID: 255 | Ladeleistung (W), Gesamtenergie (kWh), CP-Status (`122`), lokaler ISO-15118-EV-SoC (`740`/`730` & MENNEKES `2200`), EVCCID (`741`), RFID (`720`) | Dynamische Stromregelung (6A–32A) & 1P/3P-Phasenumschaltung | Direkte Modbus-TCP-Stromregelung, Lastspitzenkappung und lokaler ISO-15118-EV-SoC für Ziel-SoC-Abfahrtsplanung. |
| **Blitzpower / Phoenix CharX** | `blitzpower_charger` | Blitzpower | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Ladeleistung (W), Kumulierte Energie (kWh). | Ladestromregelung (Ampere, 6 A bis 32 A). | Schnelle Modbus-Registerregelung: moduliert Stromsollwerte für PV-Überschussladen und aktive Spitzenlastkappung. |
| **Delta AC MAX / SLIM / Ultra Fast Charger** | `delta_charger` | Delta | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Aktive Ladeleistung (W), Gesamtenergie (kWh). | Ladestromsollwert (Ampere, 6 A bis 32 A). | Moduliert den Stromsollwert der Delta-Wallbox über Modbus TCP, um Solarstrom optimal aufzunehmen, ohne teuren Netzstrom zu beziehen. |
| **EN+ AC EV-Wallbox** | `enplus_charger` | EN+ | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887) | Ladeleistung (W), Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen. | Ladestromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P). | Autonome PV-Überschussführung und Spitzenlastkappung über lokale OCPP `SetChargingProfile`-Befehle. |
| **ETEK EKEPC2-C/S Ladecontroller** | `etek_charger` | ETEK | `MODBUS` | Modbus TCP über Gateway (Standardport: 502 / Slave-ID: 1) | Ladeleistung (W), Sitzungsenergie (kWh). | Dynamische Stromregelung (Ampere, 6 A bis 32 A). | Direkte Modbus-Registerschreibzugriffe zur Echtzeitanpassung der Ladeleistung an die aktuelle Hausenergiebilanz. |
| **EVBox Elvi / Livo / BusinessLine** | `evbox_charger` | EVBox | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887 | Ladeleistung in Echtzeit (W), Abgegebene Gesamtenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Steckerstatus. | Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P). | Vollständige native OCPP-Unterstützung für EVBox: regelt den Ladestrom dynamisch zur Nutzung von Dachsolarstrom und zur Vermeidung von Netzspitzen. |
| **Easee Wallbox** | `easee_charger` | Easee | `CLOUD` | Cloud-API (Authentifizierung über Easee Cloud-Zugangsdaten) | Aktive Ladeleistung (W), Gesamte Sitzungsenergie (kWh), Laderstatus. | Dynamischer Stromkreis-/Laderstrom über Easee-API (6–32 A), Sitzungssteuerung `pause_charging` / `resume_charging` sowie automatische `phaseMode` 1P/3P-Umschaltung. | Verifizierte intelligente Ladesteuerung für Easee Home, Charge und Charge Lite/Up: moduliert Ladeströme, pausiert/startet Sitzungen sauber und schaltet zwischen 1- und 3-phasigem Solarbetrieb um. |
| **Enovates SingleWallBox** | `enovates_charger` | Enovates | `MODBUS` | Modbus TCP über LAN (Standardport: 502 / Slave-ID: 1) | Ladeleistung (W), Gesamtenergie (kWh). | Dynamischer Stromsollwert (Ampere, 6 A bis 32 A). | Direkte lokale Modbus-Steuerung: arbeitet parallel zu externen CPO-Abrechnungsplattformen, während GEMS lokal Lastmanagement und Spitzenlastkappung übernimmt. |
| **Ensto Chago Wallbox / Pro** | `ensto_charger` | Ensto | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Aktive Ladeleistung (W), Gesamtenergie (kWh). | Ladestromregelung (Ampere, 6 A bis 32 A). | Hochzuverlässige skandinavische Gewerbe- und Heimladestation; drosselt den Ladestrom zur Einhaltung des Hausanschlusslimits und zur PV-Überschussnutzung. |
| **Etrel INCH / sonnenCharger** | `etrel_charger` | Etrel | `MODBUS` | Modbus TCP über Ethernet (Standardport: 502 / Slave-ID: 1) | Wirkleistung (W), Sitzungsenergie (kWh). | Dynamischer Stromsollwert (Ampere, 6 A bis 32 A). | Lokale Modbus-TCP-Regelung: koordiniert die Fahrzeugladung optimal mit sonnenBatterie- oder Drittanbieter-Heimspeichern und Dach-PV. |
| **Fronius Wattpilot (Home / Go)** | `fronius_wattpilot` | Fronius | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887) | Wirkleistung (W), Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P). | Betreibt den Fronius Wattpilot komplett cloudfrei direkt am GEMS-Controller; unterstützt dynamische 1-/3-Phasen-Umschaltung und PV-Überschussladen. |
| **GoodWe HCA Serie EV-Wallbox (Gen 2)** | `goodwe_charger` | GoodWe | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Ladeleistung (W), Sitzungsenergie (kWh). | Ladestromsollwert (Ampere, 6 A bis 32 A). | Koordiniert GoodWe-Wallboxen mit GoodWe-Hybridwechselrichtern und priorisiert den Heimspeicher, bevor verbleibender Überschuss in das Elektrofahrzeug fließt. |
| **Hager witty (one / plus / pro / park 2)** | `hager_charger` | Hager | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887) | Wirkleistung (W), Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen. | Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P). | Cloudfreies lokales Lastmanagement für Hager witty Wallboxen inklusive PV-Überschussführung, §14a-EnWG-Dimmung und Spitzenlastschutz. |
| **Huawei FusionCharge (SCharger-7KS / 22KT)** | `huawei_scharger` | Huawei | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887 | Aktive Ladeleistung (W), Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Steckerstatus. | Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P). | Direkte lokale Steuerung der Huawei FusionCharge ohne FusionSolar-Cloud: harmoniert perfekt mit Huawei SUN2000 Wechselrichtern und LUNA2000 Speichern für reines PV-Überschussladen. |
| **KEBA KeContact P30/P40** | `keba_charger` | KEBA | `MODBUS` | Modbus TCP über LAN (Standardport: 502 / Unit-ID: 255) | Aktive Ladeleistung (W, Reg. `1020`), Gesamtenergie (kWh, Reg. `1036`). | KEBA KeContact P30 x/c-series & P40 Ladestrom in Milliampere (`5004`), Freigabe (`5014`) und KeContact S10 Phasenumschaltung (`5050=3`, `5052=0/1`). | Milliamperescharfe (1 mA) Modbus-TCP-Regelung und automatische 1P/3P-Phasenumschaltung für KEBA KeContact P30 und P40 Installationen. |
| **Mennekes AMTRON (4You / 4Business / ACU / AMEDIO)** | `mennekes_ocpp` | Mennekes | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887) | Wirkleistung (W), Gesamtenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen. | Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P). | Universelle lokale OCPP-Steuerung für aktuelle deutsche Mennekes-Baureihen: ermöglicht reines Solarladen, §14a-EnWG-Steuerung und Lastspitzenschutz. |
| **Mennekes AMTRON (Xtra / Premium / HCC3 Modbus)** | `mennekes_modbus` | Mennekes | `MODBUS` | Modbus TCP über LAN (Standardport: 502 / Slave-ID: 1) | Aktive Ladeleistung (W), Kumulierte Energie (kWh). | Dynamische Ladestromregelung (Ampere, 6 A bis 32 A). | Direkte lokale Modbus-TCP-Steuerung für Mennekes Premium-Wallboxen ohne Cloud-Latenz für verzögerungsfreien Überlast- und §14a-Schutz. |
| **Mercedes-Benz Wallbox** | `mercedes_wallbox` | Mercedes-Benz | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887) | Wirkleistung (W), Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen. | Ladestromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P). | Autonomes Heimladen für die Mercedes-Benz Wallbox mit vollständiger Integration in das dynamische GEMS-Lastmanagement. |
| **NRGkick (Gen 2)** | `nrgkick_gen2` | NRGkick | `MODBUS` | Modbus TCP über lokales WLAN (Standardport: 502 / Slave-ID: 1) | Ladeleistung in Echtzeit (W), Abgegebene Energie (kWh). | Ladestromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P). | Lokale Modbus-TCP-Regelung für NRGkick Gen 2: passt Stromsollwerte und Phasenanzahl automatisch an den aktuellen PV-Überschuss an. |
| **OCPP-Ladestation (1.6-J / 2.0.1)** | `ocpp_charger` | Generisch | `OCPP` | Nativer OCPP 1.6-J / 2.0.1 WebSocket-Server (`ws://<EMS-IP>:8887/<ChargePointID>` oder `ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>`) | Wirkleistung (W), Gelieferte Energie (kWh), 3-phasige Ströme & Spannungen (L1–L3), Steckerstatus, lokaler ISO 15118 EV-SoC (`SoC` / `EVRESSSOC`). | Standardisiertes OCPP 1.6-J & 2.0.1 `SetChargingProfile` (`0 A` Pause sowie `6 A` bis `32 A`). | Herstellerunabhängiges lokales Zentralsystem für OCPP 1.6-J & 2.0.1 Ladepunkte (u. a. RAEDIAN NEX / Gemini Pro, Prodrive Peblar, Alfen Eve, Phoenix Contact CHARX) inklusive lokalem Kabel-SoC für Ziel-SoC-Ladeplanung. |
| **Peblar EV-Wallbox (Home / Business / Plus)** | `peblar_charger` | Peblar | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), CP-Status (`30110`). | Dynamischer Stromsollwert (Ampere, 6 A bis 32 A in 0,1-A-Schritten), Phasenumschaltung (1P / 3P). | Lokale Modbus-TCP-Steuerung für Prodrive Peblar bei paralleler CPO-Abrechnung; lokaler ISO 15118 EV-SoC wird zusätzlich über OCPP 1.6-J / 2.0.1 unterstützt. |
| **Phoenix Contact CHARX SEC-3050 / SEC-3150 Ladecontroller** | `phoenix_charger` | Phoenix Contact | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 255 / 1) | Ladeleistung (W), Gesamte Sitzungsenergie (kWh), CP-Status (`1299`), lokaler ISO 15118 EV-SoC (`1264`). | Phoenix Contact CHARX SEC-3050 / SEC-3150 / EV-CC Modbus-Ladestromlimit und Ladefreigabe. | Industrietaugliches lokales Modbus-TCP-Lastmanagement, PV-Überschussladen und lokaler ISO 15118 Kabel-SoC für Phoenix Contact CHARX SEC-3050 / SEC-3150. |
| **Phoenix Contact EV-CC / CHARX SEC-3050 / SEC-3150 (Modbus TCP / ISO 15118)** | `phoenix_contact_evcc` | Phoenix Contact | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 255 / 1) | Aktive Ladeleistung (W), Gesamtenergie (kWh), CP-Status (`1299`), lokaler ISO 15118 EV-SoC (`1264`). | Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P). | Direkte Modbus-Registersteuerung und native CHARX SEC-3050 / SEC-3150 ISO 15118 EV-SoC-Auslesung für Spitzenlastkappung, §14a EnWG, PV-Überschuss und Ziel-SoC-Abfahrtsplanung. |
| **Externe CPO-Wallbox (OCPP 1.6-J Proxy)** | `generic_cpo_ocpp` | Generisches OCPP | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (`ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>`) | Wirkleistung (W), Gelieferte Energie (kWh), 3-phasige Ströme und Spannungen. | Dynamische Stromregelung (Ampere, 6 A bis 32 A). | Lokales Smart Charging und transparente OCPP-Proxy-Lastregelung mit externen CPO-Abrechnungsplattformen und Arbeitgeber-Erstattungsdiensten nach PV-Überschuss und Sicherungsgrenzen. |
| **Porsche Wallbox / Mobile Charger Connect** | `porsche_wallbox` | Porsche | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887) | Aktive Ladeleistung (W), Gelieferte Energie (kWh), 3-phasige Ströme und Spannungen. | Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P). | Verbindet Porsche-Ladesysteme ohne Abonnement direkt mit GEMS und schützt zuverlässig vor Lastspitzen und Hausanschlussüberlastung. |
| **RAEDIAN Gemini AC Wallbox (Primäre Referenz Dual-Socket)** | `raedian_gemini` | RAEDIAN | `MODBUS` | Nur Modbus TCP über LAN (Port: 502 / Slave-ID: 1; FW V1.0.3+) | Kombinierte Wirkleistung (W), Einzelleistung Ladepunkt 1 & Ladepunkt 2 (W), Sitzungsenergie je Ladepunkt (kWh), separate 3-Phasen-Ströme und -Spannungen, IEC-61851-Ladestatus, Kabelverriegelung & Fehlercodes. | Dynamische Gesamtstromregelung der Wallbox (0 A bis 64 A in 1-A-Schritten; <6 A pausiert, 6–12 A ein Ladepunkt, >=12 A gleichmäßig auf beide Ladepunkte verteilt), unabhängiger Start/Stopp & Modus je Ladepunkt (Eco / Schnell / Aus). | Fortschrittliches Doppelladepunkt-Lastmanagement: steuert das Gesamtstromlimit (0 A bis 64 A) für gleichmäßige Verteilung, schaltet einzelne Buchsen unabhängig ohne Unterbrechung der Nachbarbuchse, schützt Hauptsicherungen, erfüllt §14a-EnWG-Vorgaben und maximiert den PV-Eigenverbrauch. |
| **RAEDIAN NEO / NEX AC Wallbox (Primäre Referenz)** | `raedian_charger` | RAEDIAN | `MODBUS` | Modbus TCP (Port: 502) oder RS-485 RTU (9600 8N1; Slave-ID: 1 oder 2; FW V1.3.3+) | Aktive Ladeleistung in Echtzeit (W), Sitzungsenergie (kWh), 3-phasige Ladeströme (L1, L2, L3 in A), 3-phasige Ladespannungen (L1, L2, L3 in V), IEC-61851-Ladestatus, Kabelverriegelung & Fehlercodes. | Dynamische Ladestromregelung (6 A bis 32 A in 1-A-Schritten; <6 A pausiert Sitzung), automatisches Starten/Stoppen & Pausieren/Fortsetzen der Ladesitzung. | Ausgewiesene primäre Modbus-TCP/RTU-Referenzintegration für EV-Wallboxen: liest alle 3-Phasen-Ströme, Spannungen und IEC-61851-Zustände gebündelt aus und regelt im Subsekundentakt auf PV-Überschuss, §14a-EnWG-Dimmung, VDE-AR-N 4105 Schieflastschutz und Lastspitzen. |
| **SMA EV Charger (7.4 / 22 / eCharger)** | `sma_evcharger` | SMA | `REST` | Lokale HTTP REST-API (Standardport: 80 / 443) | Wirkleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A). | Lokale HTTP REST-Steuerung & Telemetrieerfassung (kompatibel mit SMA-Energiebilanz). | Erfasst und steuert Leistungsaufnahme und Sitzungsenergie des SMA EV Chargers für das ganzheitliche Hausenergiemanagement. |
| **Schneider Electric EVlink (Wallbox / Pro AC)** | `schneider_evlink` | Schneider Electric | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887) | Aktive Ladeleistung (W), Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen. | Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P). | Native OCPP-Sollwertregelung für stufenloses PV-Überschussladen und zuverlässige Vermeidung von Leistungsspitzen. |
| **Siemens VersiCharge GEN3 Wallbox** | `siemens_versicharge` | Siemens | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887 | Echtzeitleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen. | Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P). | Bindet die Siemens VersiCharge GEN3 lokal über OCPP an GEMS an und führt Spitzenlastkappung, §14a-EnWG-Dimmung und PV-Überschussladen aus. |
| **Sigenergy SigenStor EVAC / EVDC Charger** | `sigenergy_evac` | Sigenergy | `MODBUS` | Modbus TCP über Sigen Gateway (Standardport: 502 / Slave-ID: 1) | Ladeleistung (W), Sitzungsenergie (kWh), 3-phasige Ströme und Spannungen. | Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P). | Direkte Modbus-Steuerung von Sigen EV-Lademodulen im Zusammenspiel mit dem SigenStor-Speicher zur optimalen Solarüberschussnutzung. |
| **SmartEVSE v2 / v3 (HTTP / Modbus)** | `smartevse_charger` | SmartEVSE | `REST` | Lokale HTTP REST-API / Modbus TCP (Standardport: 80 | Wirkleistung (W), Gesamtenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Pilotstatus. | Dynamische Stromregelung (Ampere, 6 A bis 32 A über `/add?current=X`), Phasenumschaltung (1P / 3P). | Lokale REST-Sollwertmodulation für 100 % cloudfreies PV-Überschussladen mit Open-Source-Ladehardware. |
| **SolarEdge EV Charger** | `solaredge_evse` | SolarEdge | `MODBUS` | Modbus TCP über SolarEdge-Wechselrichter oder Einzelmodul (Standardport: 502 / 1502 / Slave-ID: 1) | Aktive Ladeleistung (W), Kumulierte Energie (kWh). | Dynamischer Stromsollwert (Ampere, 6 A bis 32 A). | Synchronisiert die Ladeleistung mit der SolarEdge-PV-Erzeugung und schützt die Hauptsicherungen des Gebäudes. |
| **Veton / Phoenix CharX** | `veton_charger` | Veton | `MODBUS` | Modbus TCP über internen Phoenix Contact CHARX Controller (Standardport: 502 / Slave-ID: 1) | Aktive Ladeleistung (W), Sitzungsenergie (kWh). | Dynamische Ladestromregelung (Ampere, 6 A bis 32 A). | Direkte Modbus-TCP-Registersteuerung für stufenloses PV-Überschussladen und Spitzenlastkappung an Veton-Designladestationen. |
| **Volkswagen / Elli / Skoda / SEAT (ID. Charger Connect / Pro)** | `elli_charger` | Volkswagen / Elli | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887 | Aktive Ladeleistung (W), Gesamte Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Steckerstatus. | Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P). | Direkte lokale OCPP-Integration: ermöglicht Wallboxen des VW-Konzerns (ID. Charger / Elli) reines PV-Überschussladen, §14a-EnWG-Dimmung und Lastspitzenkappung ohne kostenpflichtige Hersteller-Cloud. |
| **Wallbox Pulsar/Commander (Cloud)** | `wallbox_charger` | Wallbox | `CLOUD` | Cloud-API (Authentifizierung über Wallbox Cloud-Zugangsdaten) | Aktive Ladeleistung (W), Gesamtenergie (kWh), Laderstatus. | Wallbox-API `PUT /v2/charger/{id}` dynamisches Stromlimit (6–32 A) und `POST /v3/chargers/{id}/remote-action` (`action: 1` Fortsetzen / `2` Pause). | Verifizierte Strommodulation sowie automatisches Pausieren und Fortsetzen von Ladevorgängen für Wallbox Pulsar Plus, Pulsar Max, Copper SB und Commander 2. |
| **Webasto Next Wallbox** | `webasto_charger` | Webasto | `MODBUS` | Modbus TCP über LAN oder WLAN (Standardport: 502 / Slave-ID: 1) | Aktive Ladeleistung (W, Reg. `5000`), Gelieferte Sitzungsenergie (kWh, Reg. `5002`). | Dynamische Ladestromregelung (Ampere, Reg. `5004`, 6 A bis 32 A). | Direkte lokale Modbus-Steuerung: drosselt Webasto-Wallboxen in Millisekunden zum Schutz der Hauptsicherungen und nach §14a EnWG bei fortlaufender OCPP-Firmenabrechnung. |
| **Zaptec Pro/Go** | `zaptec_charger` | Zaptec | `CLOUD` | Cloud-API (Zaptec OAuth2-Authentifizierung) | Wirkleistung (W), Kumulierte Energie (kWh), Sitzungsstatus. | Zaptec OAuth2 `/api/chargers/{id}/update` (`maxChargeCurrent` 0,1 A, `maxChargePhases` 1/3, Go 2 `threeToOnePhaseSwitchCurrent`) sowie `/sendCommand/506` (Pause) & `507` (Fortsetzen). | Verifizierte Präzisionssteuerung für Zaptec Go, Go 2 und Pro mit OCMF-Energiedekodierung, Sitzungs-Pause/Fortsetzung und 1P/3P-Solarumschaltung. |
| **go-e Charger Gemini / HOMEfix / PRO** | `goe_charger` | go-e | `REST` | Lokale HTTP REST-API v2 (Standardport: 80 | Ladeleistung (W), Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Autorisierungsstatus. | Flüchtige RAM-Ladestromregelung (Ampere, 6 A bis 32 A über `/api/set?amx=X` + `frc` Pause/Start — kein NVS-Flash-Verschleiß), Phasenumschaltung (1P / 3P über `/api/set?psm=X`). | Schnelle lokale HTTP-API: schaltet dynamisch zwischen 1-phasigem Laden (ab 1,4 kW PV-Überschuss) und 3-phasigem Laden (bis 22 kW) um und drosselt sofort bei Haushaltslastspitzen. |
| **Generisches Lokales REST-EVSE-Gateway** | `generic_rest_evse` | Generic REST | `REST` | Lokale HTTP REST-API (Standardport: 80 | Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), Ladestationsstatus. | Dynamische Ladestromregelung (Ampere, 6 A bis 32 A). | Verteilte Multi-Charger-Orchestrierung und dynamisches Flotten-Lastmanagement innerhalb der lokalen Netzanschlusskapazität. |
| **Kempower Schnellladeinfrastruktur** | `kempower_charger` | Kempower | `MODBUS` | Modbus TCP über Kempower Central Controller (Standardport: 502 / Slave-ID: 1) | Ladeleistung in Echtzeit (W), Sitzungsenergie (kWh), 3-phasige Ladeströme (L1, L2, L3 in A). | Lokale OCPP 1.6-J `SetChargingProfile` Leistungs-/Stromregelung mit automatischem Fallback auf Modbus-TCP-Register `200` (`0,1 A`). | Verifiziertes gewerbliches Schnelllade- und Flottenlastmanagement für Kempower Satellite- und Station-Ladesysteme. |
| **MyEnergi Zappi EV-Wallbox** | `myenergi_zappi` | MyEnergi | `REST` | Lokale HTTP REST- / CGI-API (Standardport: 80 | Ladeleistung in Echtzeit (W), Geladene Sitzungsenergie (kWh), Ladestatus, Betriebsmodus (Fast, Eco, Eco+). | Authentifizierte HTTP-Digest-CGI-Befehle (`/cgi-zappi-mode-Z{sno}-{mode}-...`) mit dynamischer Umschaltung zwischen Stop-, Eco+-, Eco- und Fast-Modus. | Verifizierte lokale Steuerung für myenergi Zappi v2/v2.1 Wallboxen mit vollständiger 3-Phasen-Telemetrie und aktiver Sitzungsregelung. |
| **SolaX Smart EV Charger** | `solax_evcharger` | SolaX | `MODBUS` | Modbus TCP über WLAN/Ethernet (Standardport: 502 / Slave-ID: 1) | Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), Phasenströme (L1, L2, L3 in A). | SolaX X1/X3-EVC Maximalstrom (`0x0628` in `0,01-A`-Schritten), Remote-Modus (`0x060D=1`), Stopp/Start (`0x0627`) und 1P/3P-Umschaltung (`0xA105`). | Verifizierte lokale Modbus-TCP/RTU-Steuerung im geschlossenen Regelkreis mit 10-mA-Solarführung und 1P/3P-Schützumschaltung. |
| **Teltonika TeltoCharge** | `teltonika_teltocharge` | Teltonika Energy | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887 | Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), Spannungen (V). | Dynamische Ladestromregelung (Ampere, 6 A bis 32 A über `SetChargingProfile`). | Native lokale OCPP-Integration für europäische Hausinstallationen: optimiert Ladevorgänge anhand von EPEX-Spotpreisen und Anschlussgrenzen. |
| **Volt Time Source EV-Wallbox** | `volttime_source` | Volt Time | `OCPP` | Modbus TCP / OCPP 1.6-J (Standardport: 502 / Slave-ID: 1) | Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), Phasenströme (L1, L2, L3 in A). | Dynamisches Stromlimit & Pause/Fortsetzen mit lokalem Modbus-TCP-Fallback auf Register `1020`. | Verifiziertes aktives Lastmanagement und PV-Überschussregelung für Volt Time Source Wallboxen. |
| **Wallbox Pulsar Plus / Commander (Lokales OCPP)** | `wallbox_ocpp` | Wallbox | `OCPP` | Nativer OCPP 1.6-J WebSocket-Server (Port: 8887 | Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), Spannungen (V). | Dynamische Ladestromregelung (Ampere, 6 A bis 32 A über `SetChargingProfile`). | Direkte cloudfreie lokale OCPP-Einbindung für Wallbox-Hardware ohne Cloud-Verzögerung für reaktionsschnelles Energiemanagement. |
| **cFos Power Brain Wallbox / Solar** | `cfos_powerbrain` | cFos | `MODBUS` | Modbus TCP (Standardport: 4701 / EVSE Unit-ID: 1 | Ladeleistung in Echtzeit (W), Kumulierte bezogene Energie (kWh), 3-phasige Ladeströme (`0,1 A`), Status des Phasenrelais. | 0,1-A-Ladestromlimit (`8093`), Ladefreigabe (`8094`) und automatische 1-Phasen- / 3-Phasen-Schützumschaltung (`8087`). | Hochpräzise 0,1-A-PV-Überschussregelung, Hauptsicherungsschutz, §14a-EnWG-Dimmung und automatische 1P/3P-Phasenumschaltung für deutsche cFos-Wallboxen. |
| **FoxESS EV-Wallbox A7300 / A011K / A022K** | `foxess_evcharger` | FoxESS | `MODBUS` | Modbus TCP / RTU (Standardport: 502 / Unit-ID: 1 | Ladeleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (A), 3-phasige Spannungen (V), Laderstatus. | 0,1-kW-Leistungslimit (`0x3002`: `1,4–4,1 kW` 1-Phasen-Band, `4,2–22,0 kW` 3-Phasen-Band, `0` Pause) & automatische Phasenumschaltung (`0x300A`). | Nahtlose Systemergänzung zu FoxESS Hybrid-Wechselrichtern mit feingranularer PV-Überschussmodulation und 1P/3P-Umschaltung. |
| **Heidelberg Energy Control / Amperfied connect.solar** | `heidelberg_ampere` | Amperfied (Heidelberg) | `MODBUS` | Modbus TCP (Port: 502 / Unit-ID: 255) & Modbus RTU RS485 (19200 8E1 / Unit-ID: 1) | Aktive Ladeleistung (W), Gesamtenergie (kWh), 3-phasige Ströme (`0,1 A`), 3-phasige Spannungen (V), IEC-Fahrzeugstatus, aktive Phasenanzahl. | 0,1-A-Ladestromlimit (Holding `261`), Standby-/Sperrmanagement (`258`–`259`) und 1-Phasen- / 3-Phasen-Umschaltung (`501` bei `connect.solar`). | Subsekundenschnelle 0,1-A-Strommodulation für §14a-EnWG-Lastmanagement, Spitzenlastkappung und nahtloses 1P/3P-Solarladen auf deutschen Heidelberg/Amperfied-Wallboxen. |
| **openWB Pro / openWB series2 (HTTP & Modbus)** | `openwb_pro` | openWB | `HTTP` | Lokale HTTP JSON-/Form-API (`/connect.php`) und openWB 2.0 Modbus TCP (Port: 1502 / Unit-ID: 1) | Ladeleistung in Echtzeit (W), Bezogene Energie (kWh), 3-phasige Ströme (A), 3-phasige Spannungen (V), Stecker- & Ladestatus, aktive Phasen. | Dynamisches 0,1-A- / 0,01-A-Stromlimit (`ampere` / Holding `10171`) und automatische 1-Phasen- / 3-Phasen-Schützumschaltung (`phasetarget` / `10180`). | Ultrafeine 10–100-mA-PV-Überschussregelung und hardwareseitige 1P/3P-Phasenumschaltung ohne jegliche Cloud-Abhängigkeit. |
| **Sungrow AC011E-01 / AC22E-01 EV-Wallbox** | `sungrow_evcharger` | Sungrow | `MODBUS` | Modbus TCP / RTU (Standardport: 502 / Standard-Unit-ID: 248 | Aktive Ladeleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (`0,1 A`), 3-phasige Spannungen (`0,1 V`), Status der Phasenumschaltung. | 0,1-A-Ausgangsstromlimit (`21202`), Start/Stopp-Steuerung (`21211`) und 1-Phasen- / 3-Phasen-Umschaltung (`21203`). | Direkter lokaler Modbus-Partner für Sungrow SH/SG-Anlagen mit 0,1-A-Überschussregelung und 1P/3P-Umschaltung. |
| **Tinkerforge WARP Charger 2 / 3 (Smart & Pro)** | `warp_charger` | Tinkerforge | `REST` | Lokale HTTP REST-API (`/evse/state` | Aktive Ladeleistung (W), Absoluter Energiezähler (kWh), 3-phasige Ströme (A), 3-phasige Spannungen (V), IEC-61851-Status, 1P/3P-Schützstatus. | Externes Stromlimit mit 1-mA-Auflösung (`6000–32000 mA`, `0` Pause) und WARP3 1-Phasen- / 3-Phasen-Schützumschaltung (`phases_wanted`). | Industrielle deutsche Open-Hardware-Wallbox-Integration mit 1-mA-Präzisionssolarführung, §14a-EnWG-Kompatibilität und automatischer 1P/3P-Schützsteuerung. |
| **Vestel EVC04 Home Smart / Mobility** | `vestel_evc04` | Vestel | `MODBUS` | Modbus TCP (Standardport: 502 / Standard-Unit-ID: 255 | Gesamtwirkleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (mA), 3-phasige Spannungen (V), Ladepunkt- & Kabelstatus. | Dynamisches Ladestromlimit (`5004`, `0` oder `6–32 A`), Fail-Safe-Watchdog (`6000`) und 1-Phasen- / 3-Phasen-Umschaltung (`405`). | Zuverlässiges lokales Modbus-TCP-Lastmanagement, Hauptsicherungsschutz und 1P/3P-Solarumschaltung für Vestel EVC04 Wallboxen. |
| **Hardy Barth cPµ1 / cPµ2 (Salia / eCB1) Wallbox** | `hardy_barth_charger` | Hardy Barth | `REST` | Lokale HTTP REST-API (Standardport: 80 | Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), 3-phasige Ladeströme (`L1, L2, L3` in A) & Spannungen (`L1, L2, L3` in V). | Dynamisches lokales REST-Stromlimit (`PUT /api/v1/chargecontrols/1/mode` mit `manualmodeamp=6..32 A` oder `mode=stop`; Salia `PUT /api/secc` `grid_current_limit` Fallback). | 100 % lokale cloudfreie Strommodulation für deutsche Hardy Barth Salia und eCB1 Wallboxen: passt die EV-Ladeleistung dem PV-Überschuss an und drosselt bei Sicherungs- oder §14a-Limits. |
| **Benutzerdefinierte Modbus-EV-Wallbox (UI-Registerprofil)** | `custom_modbus_charger` | Custom Modbus | `MODBUS` | Modbus TCP / RTU (Konfigurierbarer Port oder `/dev/serial/by-id/*` Bus | UI-zugeordnete Ladeleistung (W), Kumulierte Sitzungsenergie (kWh), Stecker-/Sitzungsstatus sowie 3-phasige Ströme & Spannungen (`int16`/`uint16`/`int32`/`uint32`/`float32` + SunSpec SF). | Optionales dynamisches Ladestromlimit (`ev_max_current_a`, begrenzt auf Sicherungswerte), zyklischer Watchdog-Heartbeat und sicherer Rückfallstrom. | Integriert nicht gelistete Modbus-Wallboxen in das subsekundenschnelle GEMS-Lastmanagement, PV-Überschussladen, Abfahrtszeitplanung (`+kWh bis HH:MM`) und den Hauptsicherungsschutz. |
| **Ratio io6 / iO6 Pro MID / Solar (OCPP 1.6-J)** | `ratio_io6_charger` | Ratio Electric | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`) | Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V) | Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile) | Rein lokale OCPP 1.6-J Integration ohne Cloud über den integrierten GEMS WebSocket-Hub für PV-Überschussladen, dynamisches Lastmanagement und Lastspitzenkappung. |
| **EVChargeKing / ETAPpro AC EV Charger (OCPP 1.6-J)** | `evchargeking_charger` | EVChargeKing | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`) | Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V) | Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile) | Rein lokale OCPP 1.6-J Integration ohne Cloud über den integrierten GEMS WebSocket-Hub für PV-Überschussladen, dynamisches Lastmanagement und Lastspitzenkappung. |
| **Smappee EV Line (Local OCPP 1.6-J Pass-Through)** | `smappee_charger` | Smappee | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`, local CSMS allowlisting required) | Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V) | Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile) | Experimentelle rein lokale OCPP 1.6-J Pass-Through-Integration (kein Cloud-Polling). Erfordert auf gesperrten Smappee-Ladestationen die Freigabe (Allowlisting) des lokalen CSMS-Endpunkts. |
| **Wallbox Supernova DC Fast Charger (OCPP 1.6-J)** | `wallbox_supernova` | Wallbox | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`) | Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V) | Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile) | Rein lokale OCPP 1.6-J Integration ohne Cloud über den integrierten GEMS WebSocket-Hub für PV-Überschussladen, dynamisches Lastmanagement und Lastspitzenkappung. |
| **Zerova (Phihong) DS / DQ / DZ DC Fast Charger (OCPP 1.6-J)** | `zerova_dc_charger` | Zerova | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`) | Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V) | Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile) | Rein lokale OCPP 1.6-J Integration ohne Cloud über den integrierten GEMS WebSocket-Hub für PV-Überschussladen, dynamisches Lastmanagement und Lastspitzenkappung. |
| **Smappee Genius Flex EV Line (Lokales Modbus TCP)** | `smappee_genius_flex` | Smappee | `MODBUS` | Modbus TCP Standardport 5020 (konfigurierbar; Unit-ID `1..N` pro Ladepunkt, Big-Endian `FLOAT32`) | Anschlusstyp (`30` AC/DC), Max. AC-Strom / DC-Leistung (`32`/`34`), Wirkleistung (`107` W), Phasenströme L1–L3 (`109`/`111`/`113` A), Gesamtenergie (`123` Wh), Aktive AC-Phasen (`261`) und DC-EV-SoC (`260` %). | AC-Stromsollwert (`257` `FLOAT32 BE` per FC16, `6..max A`) & Pause/Freigabe (`255`); DC-Leistungssollwert (`259` U16 kW) & Stopp/Freigabe (`256`). | Direktes lokales PV-Überschuss- und Lastmanagement für Smappee AC- und DC-EV-Line-Lader ohne Cloud-API-Limits oder OCPP-Whitelisting (`experimentell`, Live-Hardwaretest ausstehend). |
| **Spelsberg Wallbox Smart Pro (Modbus TCP / ISO 15118)** | `spelsberg_charger` | Spelsberg | `MODBUS` | Modbus TCP Port 502 (Standard-Unit-ID: 1, Big-Endian `U32` Holding-Reg. `133`–`1000`) | Max. Hardwarestrom (`133` A), Firmwareversion (`153`–`155`), Phasenströme L1–L3 (`212`/`214`/`216` mA), Gesamtenergie (`218` Wh), Gesamtleistung (`220` W), Phasenspannungen L1–L3 (`222`/`224`/`226` V) und lokaler ISO-15118-EV-SoC (`730` % bei `740 = 1`). | HEMS-Ladestromgrenze (`1000` U16, ganze Ampere: `0` stoppt Laden, `6..max A` begrenzt Laden; abgerundet für Sicherungsschutz). | Lokale Modbus-TCP-Ladesteuerung mit `0xFFFFFFFF`-Sentinel-Schutz, Firmware-Abfrage und lokalem ISO-15118-Kabel-SoC (`experimentell`, Live-Hardwaretest ausstehend). |
| **PCE EV11.3 Wallbox (Modbus TCP)** | `pce_ev11_charger` | PCE | `MODBUS` | Modbus TCP Port 502 (Standard-Unit-ID: 1, 0-basierte PDU Holding-Reg. `100`–`106` & `200`–`203`) | IEC-61851-Ladestatus (`100`), Relais-Phasenstatus (`101`), Autoswitch-DIP-Status (`103`), Aktiver Pilotstrom (`104` mA + Bit-15-3P-Flag), Impulsenergie (`106`, `1000 Imp = 1 kWh`) und geschätzte Wirkleistung im Zustand C2. | Ladestrom- & Phasensollwert (`200`: `0` Pause, `6000`–`16000` mA 1P, `0x8000 | mA` = `38768`–`48768` 3P) sowie automatischer Heartbeat (`203`, alle 20 s innerhalb des 60-s-Watchdogs). | Lokale 1-/3-phasige PV-Überschussladung (bei aktivem DIP-Autoswitch) mit kontinuierlichem Watchdog-Heartbeat (`experimentell`, Live-Hardwaretest ausstehend). |
| **Victron EV Charging Station (EVCS / NS Modbus TCP)** | `victron_evcs` | Victron | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1) | Per-phase & total charging power (W), charging status, actual current (A), cumulative energy (kWh), active phase mode. | Manual charge start/stop (`5010`), dynamic current setpoint (`5016`, 6–32A), and 1P/3P phase switching (`5055`). | Full local solar-surplus charging, 1P/3P phase switching, and peak-shaving modulation for Victron EVCS stations. (`experimentell`) |
| **Schneider Electric EVlink Pro AC (Modbus TCP)** | `schneider_evlink_modbus` | Schneider Electric | `MODBUS` | Modbus TCP Port 502 (Unit ID: 255) | EV connection state, 3-phase Float32 currents & voltages, total active power (W), and session energy (kWh). | Dynamic current setpoint (`4004`, 6–32A), suspend/restart command (`4001`), and automatic watchdog lifebit (`4000`). | Reliable local Modbus TCP load balancing and peak shaving for commercial Schneider EVlink Pro AC wallboxes. (`experimentell`) |
| **Siemens VersiCharge Gen 3 (Modbus RTU / TCP)** | `siemens_versicharge_modbus` | Siemens | `MODBUS` | Modbus RTU 38400 8E1 or TCP Port 502 (Unit ID: 2) | Charger phase configuration (`1642`), 3-phase currents & voltages (`1647`–`1653`), and charging power sum (`1665` W). | Maximum charging current sum setpoint (`1633` A, automatically scaled across active phases). | Local Modbus load management and grid fuse protection for Siemens VersiCharge Gen 3 chargers. (`experimentell`) |
| **DEFA Power EV Charger (Modbus TCP)** | `defa_power_charger` | DEFA | `MODBUS` | Modbus TCP Port 502 (Unit ID: 255) | 3-phase currents (`mA`), CP status (`A`–`F`), and active charging power (`mW`). | High-resolution eMS current limit (`2000`, `UInt32 mA`) and automatic keepalive register (`2008`). | Local Modbus TCP solar-surplus and peak-shaving control for DEFA Power installations. (`experimentell`) |
| **VOOL EV Charger (Modbus TCP)** | `vool_charger` | VOOL | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1) | Charger state, active phase bitmask, 3-phase currents & voltages, active power (W), and cumulative energy (kWh). | Start/stop command (`500`), high-resolution current limit (`501`, `0.01 A`), and 1P/3P bitmask phase switching (`502`). | Dynamic solar-divert charging with automatic 1-phase/3-phase switching and main-breaker protection. (`experimentell`) |
| **Compleo SOLO / DUO EV Charger (Modbus TCP)** | `compleo_solo_charger` | Compleo | `MODBUS` | Modbus TCP Port 502 (Unit ID: 255, Bay 1–2) | Per-connector status, active power (`100 W`), 3-phase currents & voltages, charged energy (`0.1 kWh`), and RFID tag. | Per-connector maximum power setpoint (`base+0` in `100 W` steps). | Local commercial fleet load balancing and peak shaving for Compleo SOLO and DUO charge points. (`experimentell`) |
| **DaheimLaden Smart / Touch / PRO EV Charger (Modbus TCP)** | `daheimladen_charger` | DaheimLaden | `MODBUS` | Modbus TCP Port 502 (Unit ID: 255) | Charging state, 3-phase currents & voltages, total power (W), cumulative meter energy (`0.1 kWh`), and active phase status. | Current limit (`91`, `0.1 A`), start/stop command (`95`), and 1P/3P phase switching (`186` on PRO models). | Local solar-surplus modulation, 1P/3P switching, and capacity-peak protection for DaheimLaden wallboxes. (`experimentell`) |
| **KATHREIN KWB-AC40 / KWB-AC60 EV Charger (Modbus TCP)** | `kathrein_charger` | KATHREIN | `MODBUS` | Modbus TCP Port 502 (Unit ID: 0 or 1) | Float32 3-phase voltages & currents, active power (W), cumulative energy (kWh), CP state (`99`), and relay matrix (`100`). | EMS enable (`160` = `0x8000`), 1P/3P relay matrix (`161`), and charging current setpoint (`162`, `mA`). | Local EMS Modbus control with dynamic 1P/3P relay switching and grid fuse protection for KATHREIN AC wallboxes. (`experimentell`) |
| **EEBUS EV-Ladestation (SHIP/SPINE — OPEV / OSCEV / EVCEM / EVSOC)** | `eebus_evse` | EEBUS | `EEBUS` | TLS-Port `4712` (SHIP 1.0.1 / SPINE 1.3.0, mDNS) | Aktive Ladeleistung (W), Phasenströme (A), kumulierte Sitzungsenergie (kWh), Fahrzeugstatus und EV-Ladezustand (`EVSOC` %). | `CEM OPEV` Überlastschutz-Limits (A/W) und `OSCEV` PV-Überschuss-Ladesollwerte. | Standardisierte lokale EEBUS-Wallbox-Steuerung für PV-Überschussladen, Hausanschlussschutz und §14a EnWG. |

### Übersichtstabelle: Intelligente Netzzähler & Energieanalysatoren (52 Geräte)

| Gerätename | Template-ID | Hersteller | Protokoll | Standardport / Bus | Ausgelesene Daten | Gesteuerte Sollwerte | Praktische GEMS-Automatisierungsrolle |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ABB A43 / A44 / B23 / B24 Energiezähler** | `abb_meter` | ABB | `MODBUS` | Modbus RTU über RS485-Ethernet-Gateway oder Modbus TCP (Standardport: 502 / Slave-ID: 1) | Wirkleistung Netzbezug/-einspeisung (W), Gesamte Wirkenergie Bezug/Einspeisung (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Netzfrequenz (Hz). | Autonom / Nur-Lesen Netztelemetrie. | Hochpräzise Netzanschlusspunkt-Messung: liefert kontinuierliche 3-Phasen-Ströme für das GEMS-Phasenlastmanagement, VDE-AR-N 4105 Schieflastschutz und Hauptsicherungsüberwachung. |
| **Acrel ADW300 Energiezähler** | `acrel_adw300` | Acrel | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Gesamtwirkleistung (W), Bezugs-/Einspeiseenergie (kWh), Wirkleistung je Phase (W), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Überwacht Hauptanschluss oder Unterverteilungen und liefert exakte Phasenbelastungen zur Wallbox-Strommodulation und Sicherungsüberwachung. |
| **B+GE-TECH WS100 / DS100 Zähler** | `bgetech_ws100` | B+GE-TECH | `MODBUS` | Modbus TCP / RTU Gateway (Standardport: 502 / Slave-ID: 1) | Bezugs-/Einspeiseleistung in Echtzeit (W), Gesamtwirkenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Direkte Netzübergabemessung mit Echtzeit-Leistungswerten für PV-Überschussladen und Spitzenlastkappung. |
| **Carlo Gavazzi EM112 / EM340 / EM540** | `carlogavazzi_em340` | Carlo Gavazzi | `MODBUS` | Modbus RTU über RS485-USB-/Ethernet-Gateway (Standardport: 502 / Slave-ID: 1) | Netto-Wirkleistung (W), Gesamte Bezugs-/Einspeise-kWh, 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Ultraschneller Netzübergabezähler (insbesondere EM540) für verzögerungsfreie Drosselung von Wallboxen bei plötzlichen Haushaltslastspitzen. |
| **Carlo Gavazzi EM24 (RS485/Ethernet)** | `carlogavazzi_em24` | Carlo Gavazzi | `MODBUS` | Modbus TCP / Modbus RTU Gateway (Standardport: 502 / Slave-ID: 1) | Gesamtwirkleistung (W, vorzeichenbehaftet: + Bezug, - Einspeisung), Kumulierte Energieregister (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Bewährter Industriestandard-Zähler für PV-, Speicher- und Ladeanlagen mit deterministischer 1-Sekunden-Telemetrie für Lastmanagement und Spitzenlastkappung. |
| **ESPHome DSMR / DLMS Smart Meter** | `esphome_meter` | ESPHome | `REST` | Lokale HTTP REST JSON-API (Standardport: 80 | Netzleistung in Echtzeit (W), Gesamte Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Gasverbrauch (m³). | Autonom / Nur-Lesen REST-Telemetrie. | Integriert WLAN-basierte ESPHome-Zählerleseköpfe ohne jegliche Cloud-Abhängigkeit in die lokale GEMS-Regelschleife. |
| **Eastron SDM120 / SDM220 / SDM230 (1-Phasen-Zähler)** | `eastron_sdm120_230` | Eastron | `MODBUS` | Modbus RTU über RS485-Ethernet-Bridge oder USB-Adapter (Standardport: 502 / Slave-ID: 1) | Wirkleistung (W), Gesamte Bezugs-/Einspeiseenergie (kWh), Phasenstrom (A), Netzspannung (V), Leistungsfaktor (cos φ). | Autonom / Nur-Lesen Telemetrie. | Überwacht einphasige Netzanschlüsse, separate Wärmepumpenstromkreise oder einphasige PV-Wechselrichter. |
| **Eastron SDM630 3-Phasen-Zähler** | `eastron_sdm630` | Eastron | `MODBUS` | Modbus RTU über RS485-Gateway oder Modbus TCP (Standardport: 502 / Slave-ID: 1 / Baud: 9600) | Netto-Gesamtwirkleistung (W, Reg. `0x0034`), Bezugs-/Einspeiseenergie (kWh), Einzelphasenströme (L1, L2, L3 in A, Reg. `0x0006`), Einzelphasenspannungen (L1, L2, L3 in V, Reg. `0x0000`). | Autonom / Nur-Lesen Netztelemetrie. | Weit verbreiteter 3-Phasen-Hutschienenzähler: liefert die Basistelemetrie für Phasenlastausgleich, Schieflastüberwachung und PV-Überschussverteilung. |
| **Eastron SDM72D / SMART X96 3-Phasen-Zähler** | `eastron_sdm72_x96` | Eastron | `MODBUS` | Direktes USB-RS485 RTU (`/dev/serial/by-id/...` | Gesamtwirkleistung (W, bidirektional Reg. `0x0034`), Bezugs- & Einspeiseenergie (`0x0048` / `0x004A` kWh), 3-phasige Ströme (L1, L2, L3 in A) und Spannungen (V). | Autonom / Nur-Lesen Netz- oder PV-Erzeugungszähler-Telemetrie. | Unterstützt zwei Messrollen: (1) **Hauptnetzzähler (PCC)** für dynamisches Lastmanagement oder (2) **PV-Erzeugungszähler** (`pv_production`) zur AC-seitigen Erfassung von Bestands-Wechselrichtern ohne eigene Datenschnittstelle inkl. automatischer Vorzeichenkorrektur. |
| **Eltako DSZ15DZMOD / DSZ16 Energiezähler** | `eltako_meter` | Eltako | `MODBUS` | Modbus RTU über RS485-Gateway (Standardport: 502 / Slave-ID: 1) | Wirkleistung (W), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Präzise deutsche Hutschienen-Untermessung mit Echtzeit-Phasenströmen und Netzbilanz für den GEMS-Überlastschutz. |
| **Finder 7M.24 / 7M.38 Energiezähler** | `finder_7m` | Finder | `MODBUS` | Modbus RTU über RS485-Bridge (Standardport: 502 / Slave-ID: 1) | Wirkleistung (W), Bezugs-/Einspeise-Wirkenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | MID-zertifizierte Netz- und Untermessung für die geschlossene dynamische Ladestromregelung. |
| **HomeWizard Energiezähler** | `homewizard_meter` | HomeWizard | `REST` | Lokale HTTP REST-API v1 (Standardport: 80 | Netzwirkleistung (W), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Gaszählerstand (m³). | Autonom / Nur-Lesen lokale REST-API. | Plug-and-Play-WLAN-Zählerauslesung im Sekundentakt ohne Steuerkabel; unterstützt vollständige Phasen- und Viertelstunden-Spitzenüberwachung. |
| **Homey Energy Dongle (P1)** | `homey_p1` | Homey | `HTTP` | Lokaler Netzwerk-UDP-Broadcast / HTTP (Standardport: 80) | Netzwirkleistung (W), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme und Spannungen. | Autonom / Nur-Lesen Telemetrie. | Empfängt lokale Netzwerkmessdaten von Homey P1-Dongles für das GEMS-Dashboard und Lastmanagement. |
| **Inepro PRO380-MOD / PRO1-MOD Zähler** | `inepro_pro380` | Inepro | `MODBUS` | Modbus RTU über RS485-Gateway (Standardport: 502 / Slave-ID: 1) | Gesamtwirkleistung (W), Bezugs-/Einspeise-kWh, 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Präzise MID-Hutschienenmessung mit 3-Phasen-Strömen für dynamisches Lastmanagement und Hauptsicherungsschutz. |
| **Lovato DMG610 3-Phasen-Netzanalysator** | `lovato_dmg610` | Lovato | `MODBUS` | Modbus TCP / RTU (Standardport: 502 / Slave-ID: 1) | Gesamtwirkleistung (W), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Industrietauglicher Netzanalysator zum Schutz von Hauptzuleitungen und Transformatoren vor Überlast. |
| **Loxone Miniserver** | `loxone_miniserver` | Loxone | `HTTP` | Lokale HTTP JSON-API (Standardport: 80 / 443 | Aggregierte Hausleistung (W), Untermessungswerte (W), Gesamtenergiezähler (kWh). | Autonom / Nur-Lesen REST-Telemetrie. | Verbindet Loxone-Smart-Home-Installationen lokal mit GEMS und nutzt vorhandene Loxone-Zählerdaten als Netzreferenz. |
| **Niko Home Control (NHC II)** | `niko_nhc` | Niko | `REST` | Lokale Hobby-API / REST (Standardport: 8884 oder 80 | Netzbezugs-/Einspeiseleistung in Echtzeit (W), Stromkreisleistungen (W), Kumulierte Energie (kWh). | Autonom / Nur-Lesen lokale API. | Nahtlose Integration bestehender Niko Home Control II Installationen zur Nutzung vorhandener Stromklemmen für Spitzenlastkappung. |
| **P1 Smart Meter (Netzwerk/TCP)** | `p1_network` | Generisch | `NETWORK` | Netzwerk-TCP-Socket-Stream (Standardport: 23 | Wirkleistung in Echtzeit (+ Bezug / - Einspeisung in W, OBIS `1.7.0` & `2.7.0`), Tarifzähler 1 & 2 (kWh), 3-phasige Ströme (`31.7.0`, `51.7.0`, `71.7.0`), 3-phasige Spannungen (`32.7.0`, `52.7.0`, `72.7.0`), 15-Minuten-Spitzenregister (`1.6.0`), Gasverbrauch (`0-1:24.2.1` m³). | Autonom / Nur-Lesen digitaler Telegrammstrom. | Primäre LAN-Schnittstelle für abgesetzte P1-Zähler (DSMR 4.x/5.x & Fluvius) zur präzisen Viertelstunden- und Phasenlastregelung. |
| **P1 Smart Meter (USB/Seriell)** | `p1_serial` | Generisch | `SERIAL` | Direkte serielle TTY-Schnittstelle (`/dev/ttyUSB0` oder `/dev/ttyAMA0` | Wirkleistung in Echtzeit (W, OBIS `1.7.0`/`2.7.0`), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (A) und Spannungen (V), Viertelstunden-Maximalleistung (`1.6.0` W), Gasvolumen (m³). | Autonom / Nur-Lesen digitaler Telegrammstrom. | Latenzfreie Direktverbindung zu DSMR/P1-Zählern mit CRC-geprüften 1-Sekunden-Telegrammen als Basis für subsekundenschnelles EV-Lastmanagement. |
| **SMA Energy Meter 2.0 / Data Manager M (Modbus TCP)** | `sma_energymeter` | SMA | `MODBUS` | Modbus TCP / Speedwire (Standardport: 502 / Slave-ID: 2 oder 126) | Aktive Netzbezugs-/Einspeiseleistung (W), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Wirkleistungsbegrenzungs-Weiterleitung (über SMA Data Manager) bzw. Netzübergabemessung. | Erfasst die Leistung am Netzverknüpfungspunkt in SMA-Anlagen für PV-Überschussführung, §14a-EnWG-PV-Verrechnung und Wirkleistungsabregelung. |
| **Schneider Electric Acti9 iEM3000 / PM3200 Serie** | `schneider_iem3000` | Schneider Electric | `MODBUS` | Modbus RTU über RS485-Gateway oder Modbus TCP (Standardport: 502 / Slave-ID: 1) | Gesamtwirkleistung (W), Wirkenergie Bezug/Einspeisung (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Gewerbliche und private Verteilermessung mit deterministischer Phasenstromtelemetrie zum Schutz vor Überlastung. |
| **Shelly 3EM (Gen 1 3-Phasen-Zähler)** | `shelly_3em` | Shelly | `REST` | Lokale HTTP REST-API (Standardport: 80 | Gesamtwirkleistung (W), Phasenleistungen (W), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Bezugs-/Einspeiseenergie (kWh). | Integrierter 10-A-Schaltausgang (Ein / Aus über `/relay/0?turn=on`). | Schnelle 3-Phasen-Wandlermessung über lokales WLAN; der integrierte Relaisausgang kann zusätzlich thermische Lasten schalten oder bei Spitzen abwerfen. |
| **Shelly Pro 3EM / Gen3 3EM-63T (3-Phasen-Zähler)** | `shelly_pro_3em` | Shelly | `HTTP` | Lokales Gen 2/3 HTTP-RPC (Standardport: 80 | Netto-Wirkleistung über alle Phasen (W), Einzelphasenleistung (W), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), 4-Quadranten-Energiezähler (kWh). | Integrierter Zusatz-Relaisausgang (Ein / Aus über `/rpc/Switch.Set`). | Hochzuverlässiger Ethernet-Hutschienenzähler: liefert Echtzeit-Phasendaten für subsekundenschnelle Wallbox-Regelung und steuert über den Zusatzkontakt Wärmepumpen oder Warmwasser. |
| **Siemens SENTRON (PAC2200 / 7KT1665 Zähler)** | `siemens_pac2200` | Siemens | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Gesamtwirkleistung (W), Kumulierte Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Industrietaugliche deutsche Präzisionsmessung zur Überwachung der Netzanschlusskapazität, Lastabwurfsteuerung und Wirtschaftlichkeitsanalyse. |
| **Socomec COUNTIS E24/E34/E44 / DIRIS A-40** | `socomec_meter` | Socomec | `MODBUS` | Modbus RTU über RS485-Gateway (Standardport: 502 / Slave-ID: 1) | Gesamtwirkleistung (W), Wirkenergie Bezug/Einspeisung (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Präzise 3-Phasen-Messung im Gewerbe- und Wohnbereich zur symmetrischen Wallbox-Auslastung und Sicherungsüberwachung. |
| **WAGO Serie 879 (879-3000 / 879-3020 / 879-3040)** | `wago_879` | WAGO | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Wirkleistung (W), Gesamtwirkenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V). | Autonom / Nur-Lesen Netztelemetrie. | Präziser deutscher Hutschienenzähler: überträgt 3-Phasen-Ströme und -Spannungen in Echtzeit für Hauptsicherungsschutz, Schieflastbegrenzung und PV-Überschussberechnung. |
| **Accuenergy AcuRev / Acuvim Serie Energiezähler** | `accuenergy_meter` | Accuenergy | `MODBUS` | Modbus TCP / RTU über RS485-Gateway (Standardport: 502 / Slave-ID: 1) | Netto-Netzwirkleistung in Echtzeit (W), Gesamtenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V). | Autonom / Nur-Lesen Netztelemetrie. | Hochpräzise 3-Phasen-Netzübergabeüberwachung und Phasenlastsymmetrierung für Gewerbe- und Wohnanlagen. |
| **Algodue UPM209 / UPM309 Serie Netzanalysator** | `algodue_meter` | Algodue | `MODBUS` | Modbus RTU / TCP über RS485-Gateway (Standardport: 502 / Slave-ID: 1) | Netto-Netzwirkleistung in Echtzeit (W), Gesamtenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V). | Autonom / Nur-Lesen Netztelemetrie. | Kontinuierliche Netzaustauschmessung, Leistungsfaktorüberwachung und Leistungsschalterschutz. |
| **Chint DTSU666 / DTSU666-H 3-Phasen-Zähler** | `chint_dtsu666` | Chint | `MODBUS` | Modbus RTU über RS485 / Modbus-TCP-Gateway (Standardport: 502 / Slave-ID: 1) | Netto-Netzwirkleistung in Echtzeit (W), Bezugs- & Einspeiseenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V). | Autonom / Nur-Lesen Netztelemetrie. | Standardisierter bidirektionaler 3-Phasen-Netzzähler für PV-Überschussberechnung und dynamische Wallbox-Modulation. |
| **Hager ECM / ECR / ECP Energiezähler** | `hager_meter` | Hager | `MODBUS` | Modbus RTU / TCP über Agardio / IP-Gateway (Standardport: 502 / Slave-ID: 1) | Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V). | Autonom / Nur-Lesen Netztelemetrie. | Hutschienen-Messung im Zählerschrank mit subsekundenschneller Phasentelemetrie für den GEMS-Überlastschutz. |
| **Janitza UMG Serie Netzanalysator** | `janitza_umg` | Janitza | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Netzspannungen (V), Frequenz (Hz). | Autonom / Nur-Lesen Netztelemetrie. | Hochpräzise industrielle deutsche Netzanalyse mit hochfrequenter Leistungsfluss- und Schieflasterfassung. |
| **Kamstrup Energiezähler (Modbus-Gateway)** | `kamstrup_meter` | Kamstrup | `MODBUS` | Modbus RTU / TCP über M-Bus- / Modbus-Gateway (Standardport: 502 / Slave-ID: 1) | Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V). | Autonom / Nur-Lesen Netztelemetrie. | Integriert Versorger-Stromzähler und Fernwärme-Unterzähler in die GEMS-Gesamtenergiebilanz. |
| **Landis+Gyr Industrie- & Gewerbezähler** | `landisgyr_meter` | Landis+Gyr | `MODBUS` | Modbus RTU / TCP über Kommunikationseinheit (Standardport: 502 / Slave-ID: 1) | Netto-Netzleistung in Echtzeit (W), Bezugs- & Einspeiseenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V). | Autonom / Nur-Lesen Netztelemetrie. | Überwacht große Gewerbe- und Industrieanschlusspunkte zur zuverlässigen Einhaltung dynamischer Lastspitzengrenzen. |
| **Phoenix Contact EMpro Energiemessgerät** | `phoenix_empro` | Phoenix Contact | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V). | Autonom / Nur-Lesen Netztelemetrie. | Überträgt 3-Phasen-Netzübergabemesswerte in Echtzeit an GEMS für verzögerungsfreie PV-Überschussregelung. |
| **Weidmüller Energiemessgerät (500 / 600 / 700)** | `weidmuller_meter` | Weidmüller | `MODBUS` | Modbus TCP (Standardport: 502 / Slave-ID: 1) | Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V). | Autonom / Nur-Lesen Netztelemetrie. | Industrietaugliche Leistungsmessung für Mehrparteien- und Liegenschafts-Unterverteilungen. |
| **YouLess LS120 Impuls- & P1-Zähler** | `youless_ls120` | YouLess | `REST` | Lokale HTTP REST-API (Standardport: 80 | Netto-Netzleistung in Echtzeit (W), Gesamte Bezugsenergie (kWh). | Autonom / Nur-Lesen Netztelemetrie. | Liest digitale P1-Ports oder optische Ferraris-/LED-Zähler lokal über LAN ohne Cloud-Abonnement aus. |
| **Fronius Smart Meter IP / Solar API v1** | `fronius_smartmeter_ip` | Fronius | `HTTP` | Lokale HTTP Fronius Solar API v1 (`GET /solar_api/v1/GetMeterRealtimeData.cgi?Scope=Device&DeviceId=0`) | Vorzeichenbehaftete Netto-Netzleistung (W), Bezugs- & Einspeiseenergie (kWh), vorzeichenbehaftete Phasenströme (L1, L2, L3 in A), Phasenspannungen (V). | Autonom / Nur-Lesen | Verkabelungsfreie lokale HTTP-Netzübergabemessung für Fronius-Systeme mit richtungsgenauen Phasenströmen für Sicherungsschutz und Spitzenlastkappung. |
| **Huawei EMMA-A02 / DTSU666-H Smart Power Sensor** | `huawei_emma` | Huawei | `MODBUS` | Modbus TCP / RTU (Port: 502 | Vorzeichenbehaftete Netzanschlusspunkt-Leistung (W), Bezugs- & Einspeiseenergie (kWh), vorzeichenbehaftete 3-Phasen-Ströme (A), 3-Phasen-Spannungen (V). | Autonom / Nur-Lesen | Hochgeschwindigkeits-Netzübergabetelemetrie für Huawei SUN2000 & LUNA2000 Anlagen mit EMMA-A02 oder RS485-Leistungssensor. |
| **KOSTAL Smart Energy Meter (KSEM G1 / G2)** | `kostal_ksem` | KOSTAL | `MODBUS` | Modbus TCP (Standardport: 502 / Standard-Unit-ID: 71 | Aktive Bezugs- & Einspeiseleistung (`0,1 W`), Bezugs- & Einspeiseenergie (`0,1 Wh` -> kWh), richtungsabhängige Phasenströme (A) & Spannungen (V). | Autonom / Nur-Lesen | Subsekundenschnelle Ethernet-Hutschienenmessung am Netzverknüpfungspunkt mit richtungsgenauen Phasenströmen für DLB, Schieflastschutz und Spitzenlastkappung. |
| **Tasmota SML / OBIS Optischer IR-Lesekopf & EcoTracker** | `tasmota_sml` | Tasmota | `HTTP` | Lokale HTTP JSON-API (`/cm?cmnd=Status%208` StatusSNS & EcoTracker `/v1/json`) | Netto-Netzleistung in Echtzeit (W), Gesamte Bezugs- & Einspeisezählerstände (kWh), Phasenströme (A) & Spannungen (V). | Autonom / Nur-Lesen | Cloudfreie optische WLAN-Infrarotauslesung für moderne europäische und deutsche Digitalzähler ohne RJ12-P1-Schnittstelle. |
| **Benutzerdefinierter Modbus-Energiezähler (UI-Registerprofil)** | `custom_modbus_meter` | Custom Modbus | `MODBUS` | Modbus TCP / RTU (Konfigurierbarer Port oder `/dev/serial/by-id/*` Bus | UI-zugeordnete Netto-Netz- oder PV-Leistung (W), Bezugs- & Einspeisezähler (kWh), Phasenströme (`L1, L2, L3` in A) & Spannungen (`L1, L2, L3` in V) über alle Byte-Reihenfolgen (`ABCD`, `CDAB`, `BADC`, `DCBA`). | Autonom / Nur-Lesen | Bietet verifizierte benutzerdefinierte Registerzuordnung mit Ein-Klick-Livetest für industrielle und regionale Modbus-Energiezähler (als Hauptnetzzähler oder PV-Unterzähler). |
| **Deutscher Smart Meter (mME / iMSys Optischer SML / D0 IR-Lesekopf)** | `sml_usb_ir` | Volkszähler / Weidmann / Hichi / Iskra / EMH / Landis+Gyr / Holley / EasyMeter | `SERIAL` | Serielle USB-Optik-IR-Schnittstelle — Standardport: `/dev/ttyUSB0` oder `/dev/serial/by-id/*` | Augenblickliche Netto-Netzwirkleistung (OBIS `16.7.0`, `15.7.0` oder `1.7.0`–`2.7.0` W), Kumulierte Bezugs- & Einspeiseenergie (OBIS `1.8.0` & `2.8.0` kWh), Phasenwirkleistungen & Phasenströme (OBIS `36.7.0`/`56.7.0`/`76.7.0` & `31.7.0`/`51.7.0`/`71.7.0`), Phasenspannungen (OBIS `32.7.0`/`52.7.0`/`72.7.0` V). | Autonom / Nur-Lesen | Direkte cloudfreie optische USB-Auslesung deutscher mME- und iMSys-Haushaltszähler (über PIN-freigeschaltete optische INFO-Schnittstelle): liefert 1-Hz-Nettoleistung und Phasenströme für §14a-EnWG-EMS-Steuerung mit PV-Verrechnung, VDE-AR-N 4105 4,6-kVA-Schieflastbegrenzung und 60-%-EEG-Einspeisebegrenzung. |
| **Enedis Linky TIC Smart Meter (USB Seriell)** | `linky_tic_serial` | Enedis Linky (Mode Historique 1200 7E1 & Mode Standard 9600 7E1) | `SERIAL` | `/dev/ttyUSB0`, 9600 7E1 | Netzleistung (`SINSTS`/`SINSTI`/`PAPP`), Bezug/Einspeisung (`EAST`/`EAIT`/`BBRH*` kWh), Phasenströme/-spannungen, Live EDF-Tempo-Farben (`PTEC`/`DEMAIN`/`STGE`). | Autonom / Nur Lesen | Direkte USB-TIC-Auslesung mit Enedis-Prüfsummenprüfung und Live-EDF-Tempo-Dekodierung (Blau/Weiß/Rot). |
| **Enedis Linky TIC Gateway (LAN TCP / Lokales HTTP JSON)** | `linky_tic_network` | Tasmota / Denky / ESPHome / LAN-TIC-Bridges | `NETWORK` | TCP `23` oder lokale HTTP-URL | Vollständige Linky-TIC-Telemetrie & Live-EDF-Tempo-Status über LAN-TCP oder lokales HTTP-JSON (`StatusSNS.TIC`). | Autonom / Nur Lesen | Cloud-freie lokale Netzwerkanbindung für EDF-Tempo-Automatisierung und Enedis-HC/HP-Fenster. |
| **Österreich / Schweiz Smart Meter DLMS AES-128 (USB P1 / M-Bus)** | `austria_smartmeter_serial` | Wiener Netze / Netz NÖ / EVN / Energie AG / Salzburg / EKZ / BKW / ewz / Landis+Gyr / Kaifa / Iskra / Sagemcom | `SERIAL` | `/dev/ttyUSB0`, 115200 8N1 (P1) oder 2400 8E1 (M-Bus) | Wirkleistung (`1.7.0`/`2.7.0` W), Energie (`1.8.0`/`2.8.0` kWh), Phasenspannungen (`32.7.0`/`52.7.0`/`72.7.0` V) & -ströme (`31.7.0`/`51.7.0`/`71.7.0` A). | Autonom / Nur Lesen | Unterstützt HDLC (`0x7E`, CRC-16/X-25) & M-Bus mit lokaler DLMS-Entschlüsselung AES-128-GCM / AES-128-CTR (32-stelliges Hex-GUEK). |
| **Österreich / Schweiz Smart Meter DLMS Gateway (LAN TCP / SHRDZM HTTP)** | `austria_smartmeter_network` | SHRDZM / ESPHome / LAN-DLMS-Bridges | `NETWORK` | TCP oder lokales HTTP JSON | Wirkleistung (`1.7.0`/`2.7.0` W), Energie (`1.8.0`/`2.8.0` kWh), 3-Phasen-Spannungen und -Ströme. | Autonom / Nur Lesen | Liest verschlüsselte DLMS-Frames über LAN-TCP oder entschlüsselte lokale SHRDZM-HTTP-JSON-Gateways. |
| **Shelly PM1 / Plus PM Mini / Pro PM (Read-Only Sub-Meter)** | `shelly_pm_meter` | Shelly | `REST` | Local HTTP RPC Port 80 (`/rpc/PM1.GetStatus` / `/rpc/Switch.GetStatus`) | Active Power (`apower` W), Voltage (V), Signed Current (A), Import Energy (`aenergy.total` Wh → kWh), Returned Energy (`ret_aenergy.total` Wh → kWh). | Autonom / Nur Lesen | Reiner Nur-Lesen-Einkanal-Unterzähler über `/rpc/PM1.GetStatus` (mit gecachtem `/rpc/Switch.GetStatus`-Fallback). Bietet keine Schaltfunktion, sodass kritische Verbraucher niemals versehentlich abgeschaltet werden. |
| **Schneider Electric PowerTag Energy (Panel Server / Smartlink)** | `schneider_powertag` | Schneider Electric | `MODBUS` | Modbus TCP Port 502 (Virtual Unit IDs `100+`) | Total Active Power (`0x0BF3` Float32 W), Per-Phase Power (`0x0BED` W), Phase Currents (`0x0BB7` A), L-N Voltages (`0x0BD3` V), Delivered Energy (`0x0C87` Int64 Wh), Received Energy (`0x0C8B` Int64 Wh). | Autonom / Nur Lesen | Nur-Lesen-Monitoring für drahtlose Schneider Electric PowerTag Energy Sensoren hinter EcoStruxure Panel Server oder PowerTag Link (virtuelle Unit-IDs `100+`, direkte Watt-Skalierung, `NaN`/Sentinel-Schutz). |
| **Chargee Sparky / Flint P1 Smart Meter (Local HTTP)** | `chargee_sparky_p1` | Chargee | `REST` | Local Wi-Fi HTTP Port 80 (`/api/v1/data` JSON & `/api/v1/telegram` DSMR) | Net Grid Power (W), Import & Export Energy (kWh), Phase Voltages (V) & Currents (A), Gas/Water (m³), Quarter-Hour & Monthly Peak (W), Serial Number (`/api`). | Autonom / Nur Lesen | Cloud-freie lokale WLAN-P1-Integration über `/api/v1/data` JSON mit automatischem Fallback auf rohe DSMR-Telegramme unter `/api/v1/telegram` und Seriennummernabruf über `/api`. |
| **Smappee Genius Flex Energiezähler (Lokales MQTTS)** | `smappee_genius_flex_mqtt` | Smappee | `NETWORK` | Lokales MQTTS Port 443 (TLS, selbstsigniertes LAN-Zertifikat, MQTT-v3.1.1-Zugangsdaten, abonniert `metering/#`) | Aggregierte Netz-/Erzeugungs-/Speicherleistung (`metering/totals/power`, 5-s-Takt), Phasenströme/-spannungen (`metering/grid/<id>/*`) und kumulierte Bezugs-/Einspeiseenergie (Wh -> kWh). | Nur-Lese-Telemetrieabonnement (keine Schreibbefehle; für lokale Wallbox-Steuerung mit `smappee_genius_flex` Modbus TCP kombinieren). | Lokale LAN-Energiemessung für Smappee-Genius-Flex-Anlagen (inkl. PV-Erzeugungszählerrolle) ohne Cloud-Polling (`experimentell`, Live-Hardwaretest ausstehend). |
| **Accuenergy AcuRev 2100 / 4100 Multi-Circuit Submeter (Modbus TCP)** | `accuenergy_multicircuit` | Accuenergy | `MODBUS` | Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1) | Float32 total active power (W), import/export energy (kWh), and 3-phase line voltages & currents (`16384+`). | Nur-Lese-Telemetrie (Monitor-Only) | Commercial multi-circuit PCC and PV sub-metering over Modbus TCP/RTU for site energy balancing. (`experimentell`) |
| **EEBUS Smart Meter / SMGW (SHIP/SPINE — MA-MGCP / MA-MPC)** | `eebus_meter` | EEBUS | `EEBUS` | TLS-Port `4712` (SHIP 1.0.1 / SPINE 1.3.0, mDNS) | Netto-Netzbezug/-einspeisung (W), kumulierte Bezugs-/Einspeiseenergie (kWh), 3-Phasen-Ströme (A) und Spannungen (V). | Nur Überwachung (Nur-Lese-Telemetrie) | Standardisierte lokale Netzanschlusspunkt-Telemetrie (`MA-MGCP` / `MA-MPC`) von EEBUS Smart Meter Gateways. |

### Übersichtstabelle: Intelligente Relais, Heizstäbe & Wärmepumpen (34 Geräte)

| Gerätename | Template-ID | Hersteller | Protokoll | Standardport / Bus | Ausgelesene Daten | Gesteuerte Sollwerte | Praktische GEMS-Automatisierungsrolle |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Generisches HTTP-Relais** | `generic_relay` | Generisch | `REST` | Lokales HTTP REST (Standardport: 80 / 8080 | Wirkleistungsaufnahme des geschalteten Verbrauchers (W, optional falls gemessen). | Relais-/Schützausgangsstatus (Einschalten / Ausschalten). | Automatisierte Schützsteuerung: schaltet Warmwasser-Heizstäbe, Poolpumpen oder ohmsche Verbraucher ein, sobald der PV-Überschuss konfigurierbare Schwellenwerte überschreitet, inklusive Mindestlauf- und Ruhezeithysterese. |
| **Shelly Plus 1PM / Pro 1PM / Plug S (Relais & Leistungsmessung)** | `shelly_plus_1pm` | Shelly | `HTTP` | Lokales Gen 2/3 HTTP-RPC (Standardport: 80 | Wirkleistung des Verbrauchers (W), Kumulierter Energieverbrauch (kWh), Gerätetemperatur (°C), Versorgungsspannung (V). | Relaisausgangsstatus (Ein / Aus über `/rpc/Switch.Set`). | SG-Ready Wärmepumpen-Boost & Verbraucherautomatisierung: aktiviert SG-Ready Betriebszustand 3 oder Heizstäbe bei PV-Überschuss und negativen Spotpreisen unter lückenloser Leistungserfassung. |
| **Modbus Digitales E/A-Relaismodul** | `modbus_relay` | Modbus Relais / I/O | `MODBUS` | Modbus TCP / RTU über RS485 (Standardport: 502 / Slave-ID: 1) | Digitale Eingangs- / Ausgangszustände der Spulen (Offen / Geschlossen). | Relaisspulen-Ansteuerung (Coil 1–8 Ein / Aus). | Industrietaugliche Schützschaltung für Hochstromverbraucher, dreiphasige Heizregister und Lastabwurf bei Leistungsspitzen. |
| **SG-Ready Wärmepumpe (Daikin/Nibe/Bosch/Vaillant/Panasonic)** | `sgready_heatpump` | SG-Ready (Daikin, Nibe, Bosch, Vaillant, Panasonic, Mitsubishi, Stiebel Eltron, Wolf) | `REST` | Doppelrelais-4-Stufen-Kopplung (`[1 | 4-Stufen-SG-Ready-Betriebszustand (Stufe 1 `[1,0]`: EVU-Sperre / Stufe 2 `[0,0]`: Normalbetrieb / Stufe 3 `[0,1]`: PV- & Niedrigtarif-Empfehlung / Stufe 4 `[1,1]`: Anlaufbefehl/Zwangsboost), elektrische Gesamtleistung (W). | Vollständige 4-Stufen-SG-Ready-Ansteuerung (`Stufe 1` §14a-EnWG-/Spitzenlast-Sperre mit max. 2 h Begrenzung, `Stufe 2` Normal, `Stufe 3` Solar-/Komfortboost, `Stufe 4` Negativpreis-Zwangsboost) mit 600-s-Taktschutz. | Thermische 4-Stufen-Speicherung & §14a-EnWG-Schutz: lädt Warmwasser- und Pufferspeicher bei PV-Überschuss oder günstigen Tarifzeiten (`Stufe 3`/`4`) vor und nutzt `Stufe 1` kontrolliert bei Netzbetreiber-Dimmung oder kritischen Spitzen. |
| **Shelly Plus 1 / Pro 1 (Potentialfreies Relais)** | `shelly_plus_1` | Shelly | `HTTP` | Lokales HTTP-RPC (Standardport: 80 | Schaltzustand (Ein / Aus), Gerätetemperatur (°C), Eingangsstatus. | Potentialfreier Relaiskontakt (Ein / Aus). | Potentialfreies Schalten von SG-Ready-Wärmepumpeneingängen, externen EVSE-Freigabeklemmen oder Heizungsumwälzpumpen. |
| **Shelly Plus 2PM / Pro 2PM (Doppelrelais & Leistungsmesser)** | `shelly_plus_2pm` | Shelly | `HTTP` | Lokales HTTP-RPC (Standardport: 80 | Wirkleistung Kanal 1 & Kanal 2 (W), Kumulierte Energie je Kanal (kWh), Versorgungsspannung (V). | Zweikanal-Relaisausgänge (Kanal 0 & Kanal 1 unabhängig Ein / Aus). | Unabhängige Zweikreis-Automatisierung für mehrstufige Heizregister oder vollständige 2-Relais-SG-Ready-Wärmepumpenansteuerung (Stufe 1 bis Stufe 4). |
| **Daikin Altherma 3 & HomeHub (Smart Grid Modbus)** | `daikin_altherma` | Daikin | `MODBUS` | Modbus TCP (Standardport: 502 / Unit-ID: 1 | Aktuelle elektrische Wärmepumpenleistung (W), Warmwasserspeichertemperatur (°C), Vorlauftemperatur (°C), Smart-Grid-Status. | Smart-Grid-Betriebsmodus (`53`: Freilauf Normal vs. Empfohlen Ein PV-Überschuss-Boost) & Warmwasser-Solltemperatur (`2`). | Native Modbus-TCP-Thermospeicherautomatisierung für Daikin Altherma 3 Wärmepumpen: wandelt PV-Überschuss und Negativpreisstrom in Warmwasser und Raumwärme um. |
| **my-PV AC•THOR / AC•THOR 9s / AC ELWA 2 Photovoltaik-Power-Manager** | `mypv_acthor` | my-PV | `MODBUS` | Modbus TCP (Standardport: 502 / Unit-ID: 1 | Tatsächliche Heizstableistung (W), Warmwasserspeichertemperatur (`0,1 °C`), Betriebsstatus. | Stufenloser linearer Heizleistungssollwert (`1000`: `0–9000 W`), Relais-Booststatus und Maximaltemperatursollwert (`1002`). | Wattgenaue stufenlose Nulleinspeise-Wärmespeicherung: leitet exakt den verfügbaren PV-Überschuss in Warmwasser- und Pufferspeicher, bevor Netzeinspeisung oder Abregelung auftritt. |
| **NIBE S-Serie Wärmepumpe (S1155 / S1255 / S2125 / VVM)** | `nibe_heatpump` | NIBE | `MODBUS` | Modbus TCP (Standardport: 502 / Unit-ID: 1 | Elektrische Verdichterleistung in Echtzeit (`2166` W), Kumulierter Stromverbrauch (`2285` kWh), Warmwassertemperatur oben (`8` °C). | SG-Ready / Smart Price Luxury Warmwasser-Boost (`697` / `47`) und Komfort-Temperatursollwert (`707` `0,1 °C`). | Direkte WLAN-/Ethernet-Modbus-TCP-Integration für NIBE S-Serie Wärmepumpen zur thermischen Speicherung bei PV-Überschuss und günstigen EPEX-Stunden. |
| **Stiebel Eltron / Tecalor ISG Web & Plus (WPM)** | `stiebel_eltron_isg` | Stiebel Eltron | `MODBUS` | Modbus TCP (Standardport: 502 / Unit-ID: 1 | Warmwasserspeichertemperatur (`521` °C), Verdichter- & Warmwasserpumpenstatus (`2500`), Kumulierte elektrische Energie (kWh). | SG-Ready Energiemanagement-Freigabe (`4000=1`), SG-Ready Betriebszustand 2 / 3 PV-Boost (`4001`–`4002`) und Komfort-Warmwassersollwert (`1509`). | Standardisierte Modbus-TCP-SG-Ready-Boost- und Komforttemperaturregelung für deutsche Stiebel Eltron und Tecalor Wärmepumpen. |
| **Tasmota Smart Plug / Hutschienen-Leistungsrelais** | `tasmota_relay` | Tasmota | `HTTP` | Lokale HTTP-Befehls-API (`/cm?cmnd=Power%20On\|Off` & `/cm?cmnd=Status%208`) | Aktive Lastleistung (W), Kumulierte Energie (kWh), Versorgungsspannung (V), Laststrom (A). | Relaiskanal-Schaltzustand (`Power{1..8} On` / `Off` mit Hystereseschutz). | 100 % lokales cloudfreies Schalten und Messen für Heizstäbe, Poolpumpen, E-Bike-Ladegeräte und Hilfsschütze. |
| **Askoma ASKOHEAT+ Modbus TCP PV-Einschraubheizkörper** | `askoheat_diverter` | Askoma | `MODBUS` | Modbus TCP (Standardport: 502 / Unit-ID: 1 | Aktuelle Heizleistung (`300` W), Speicherwassertemperatur (`302` `0,1 °C`), Bitmaske aktiver Heizstufen (`301`), Kumulierte Wärmeenergie (`304` `0,1 kWh`). | Stufenloser Überschuss-/Lastsollwert (`200`–`201` W), 7-Stufen-Heizsteuerung (`100` Stufen 0–7), Legionellen-Boost und Maximaltemperatursollwert (`202` `0,1 °C`). | Proportionale 7-stufige und stufenlose solarthermische Überschussnutzung für Askoma ASKOHEAT+ Heizflansche bei PV-Überschuss und Negativstrompreisen. |
| **FNN Steuerbox / Rundsteuerempfänger (§14a / §9 EEG Relais)** | `fnn_steuerbox` | FNN / VNB | `HTTP` | Lokale HTTP-RPC / Lokales GPIO / Modbus Potentialfreie Relaisschnittstelle — Standardport: 502 (Modbus `FC02`/`FC03`) oder 80 (`/rpc/Shelly.GetStatus` Kontakte `K1`–`K4`) | 4-stufige §9-EEG-Einspeisebegrenzungsmatrix (`K1`/`K2`: `100 %` unbegrenzt, `60 %` Stufe 1, `30 %` Stufe 2, `0 %` Volleinspeisestopp) sowie §14a-EnWG-SteuVE-Dimmkontakt (`K3`/`K4`). | Optionale VNB-Rückmelde- / Testbestätigungsspule (`DO0`) und automatische standortweite Durchsetzung der §14a-EnWG-`LPC`- und §9-EEG-`LPP`-Grenzwerte. | Hardwarebrücke für FNN-Steuerboxen und Rundsteuerempfänger (FRE) deutscher Verteilnetzbetreiber (VNB): setzt die gesetzliche 4-stufige §9-EEG-PV-Abregelung (`100 %`/`60 %`/`30 %`/`0 %`) sowie die §14a-EnWG-Dimmung (`4,2 kW` / `GZF`) unter Erhalt der lokalen PV-Eigenstromnutzung zuverlässig durch. |
| **Viessmann Vitocal (OneBase / Vitotronic Modbus & SG-Ready)** | `viessmann_heatpump` | Viessmann | `MODBUS` | Modbus TCP — Standardport: 502 / Unit-ID: 1 | Augenblickliche elektrische Verdichterleistung (`100` W), Warmwasser- & Vorlauftemperaturen (`17` `0,1 °C`), Aktiver 4-Stufen-SG-Ready-Betriebszustand (`200`). | 4-stufiger SG-Ready-Betriebszustand (`200`: Stufe `1` §14a-EnWG-EVU-Sperre, Stufe `2` Normalbetrieb, Stufe `3` PV- / Modul-3-NT-Empfehlung, Stufe `4` Thermischer Zwangsboost) und Warmwasser-Solltemperatur (`18` `0,1 °C`). | Direkte lokale Modbus-TCP-Wärmepumpensteuerung für Viessmann Vitocal: speichert PV-Überschuss und günstigen §14a-Modul-3-NT-Strom thermisch in Warmwasser und Puffer ein und setzt §14a-EnWG-Dimmvorgaben (Stufe 1) mit 600-s-Verdichterschutz normgerecht um. |
| **Vaillant aroTHERM / flexoTHERM (VR 921 / eBUS-Gateway & SG-Ready)** | `vaillant_heatpump` | Vaillant | `MODBUS` | Modbus TCP — Standardport: 502 / Unit-ID: 1 | Elektrische Wirkleistung in Echtzeit (`300` W), Warmwasserspeicher- & Vorlauftemperatur (`301` `0,1 °C`), Aktiver 4-Stufen-SG-Ready-Betriebszustand (`310`). | 4-stufiger SG-Ready-Betriebszustand (`310`: Stufe `1` §14a-EnWG-EVU-Sperre, Stufe `2` Normalbetrieb, Stufe `3` PV- / Niedrigtarif-Boost, Stufe `4` Zwangsboost) und Warmwasser-Komfortsollwert (`302` `0,1 °C`). | Cloudfreie lokale Modbus-TCP-Steuerung für Vaillant aroTHERM und flexoTHERM Wärmepumpen: heizt Warmwasser- und Heizungspuffer bei PV-Überschuss oder negativen EPEX-Preisen vor und befolgt §14a-EnWG-SteuVE-Dimmsignale betriebssicher. |
| **Fronius Ohmpilot PV Solar Diverter (Solar API v1)** | `fronius_ohmpilot` | Fronius | `REST` | Local HTTP Port 80 (`/solar_api/v1/GetOhmPilotRealtimeData.cgi`) | Diverted Active Power (`PowerReal_PAC_Sum` W), Consumed Energy (`EnergyReal_WAC_Sum_Consumed` Wh → kWh), Tank Temperature (`Temperature_Channel_1` °C). | Nur Überwachung (Nur-Lesen-Telemetrie) | Lokales Nur-Lesen-Monitoring der Fronius Ohmpilot Überschussleistung, kumulierten Wärmeenergie und Speichertemperatur über die lokale Fronius Solar API v1. |
| **Shelly Pro 2 / Pro 3 (Dry Contact Multi-Relay)** | `shelly_pro_2` | Shelly | `REST` | Local HTTP RPC Port 80 (`/rpc/Switch.GetStatus` & `/rpc/Switch.Set`, channels `1–3`) | Relay Channel Power (W, when reported) and Cumulative Energy (kWh). | Potenzialfreier Trockenkontaktausgang (Ein / Aus über `/rpc/Switch.Set`, Kanalwahl `1–3` auf RPC `id=0..2`). | Sichere potenzialfreie Mehrkanal-Hutschienen-Relaissteuerung für SG-Ready-Wärmepumpen, Freigabeeingänge und externe Schütze über lokales Gen2+ HTTP-RPC. |
| **iDM Wärmepumpe (Navigator 2.0 Modbus TCP)** | `idm_heatpump` | iDM | `MODBUS` | Modbus TCP Port 502 (Standard-Unit-ID: 1, FC04 Word-Swapped `FLOAT32 CDAB` lesen / FC16 schreiben) | Elektrische Leistungsaufnahme (`4122` `FLOAT32 CDAB` kW, umgerechnet in W) und Warmwassertemperatur oben B48 (`1014` °C). | Deduplizierte EEPROM-schonende FC16-Schreibzugriffe für Systembetriebsart (`1005`), externe Warmwasseranforderung (`1712`, Coil-Fallback) und Warmwassersollwert (`1032`, `35–70 °C`). | Cloudfreie lokale Steuerung (Warmwasser-Boost, Standby-Sperre und Sollwertvorgabe) für iDM Navigator-2.0-Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend). |
| **Alpha Innotec / Novelan Wärmepumpe (Luxtronik 2.0 Modbus TCP)** | `alpha_innotec_heatpump` | Alpha Innotec | `MODBUS` | Modbus TCP Port 502 (Standard-Unit-ID: 1, FC04 Input-Lesen / FC06 Holding-Schreiben) | Systemstatus (`37` FC04) und Warmwassertemperatur TBW (`4` FC04, `0,1 °C`). (Für elektrische Echtzeitleistung in W optional Submeter koppeln.) | Warmwassersollwert (`5`, `0,1 °C`, `30–65 °C`), Heizbetriebsart (`7`) und Warmwasserbetriebsart (`8`: `0` Auto, `2` Party/Boost, `4` Aus). | Lokale 4-Stufen-Betriebsartsteuerung (Auto/Party/Aus) und Warmwasser-Sollwertanhebung für Alpha Innotec und Novelan (`experimentell`, Live-Hardwaretest ausstehend). |
| **Samsung EHS Wärmepumpe (MIM-B19N / MIM-B19NT Modbus RTU)** | `samsung_ehs_heatpump` | Samsung | `MODBUS` | Modbus RTU `9600 8E1` (oder TCP-RS485-Gateway Port 502, Standard-Unit-ID: 1) | Wärmepumpenstatus (`52` FC04, Fallback FC03) und aktuelle Warmwassertemperatur (`75` FC03, `0,1 °C`). | Wärmepumpe Ein/Aus (`52`), WW-Freigabe (`72`), WW-Modus (`73`: `0` Eco, `1` Standard, `2` Power, `3` Force) und WW-Sollwert (`74`, `0,1 °C`, `30–70 °C`). | Lokaler PV-Überschuss-Warmwasserboost (Power/Force), Eco-Sperre und Sollwertsteuerung über Samsung MIM-B19N(T) (`experimentell`, Live-Hardwaretest ausstehend). |
| **Hoval Wärmepumpe (TopTronic E Modbus TCP / RTU)** | `hoval_heatpump` | Hoval | `MODBUS` | Modbus TCP Port 502 oder RS-485 `9600 8N1` (Standard-Unit-ID: 1, Big-Endian Holding-Reg.) | Aktuelle elektrische Leistung (`25611` I16 `0,1 kW`, Fallback `18737`), Gesamte elektrische Energie (`25613` U32 BE kWh) und WW-Temp. oben SF1 (`1500` `0,1 °C`). | WW-Betriebsart (`1496`: `0` Standby, `1` Woche 1, `4` Konstant-Boost) und WW-Sollwert (`1497`, `0,1 °C`, `30–70 °C`). | Lokale Stromverbrauchsmessung und Warmwasserspeicher-Optimierung für Hoval TopTronic-E-Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend). |
| **Kermi x-change Wärmepumpe (x-center pro Modbus TCP / RTU)** | `kermi_heatpump` | Kermi | `MODBUS` | Modbus TCP Port 502 oder RS-485 `38400 8N1` (**Standard-Unit-ID: `40`**) | Aktuelle elektrische Gesamtleistung (`108` I16, `0,1 kW` = `100 W/LSB`). | PV-Modulation Überschussleistung (`301` W, Reset auf `0` beim Beenden) und PV-WW-Sollwert (`303`, `1 °C`, `30–65 °C`). | Aktiviert die native Kermi-PV-Modulation mit elektrischer Leistungsmessung (Unit-ID `40` & `38400 8N1` voreingestellt; `experimentell`, Live-Hardwaretest ausstehend). |
| **OCHSNER Air Falcon / Hawk (OTS >= V3.0 Modbus TCP / RTU)** | `ochsner_ots_heatpump` | OCHSNER | `MODBUS` | Modbus TCP Port 502 oder RS-485 `9600 8N1` (Standard-Unit-ID: 1, getrennte Schreibreg. `1`–`4`, Echo auf `11`–`14`) | Systemstatus (`49`), WW-Temp. T-WW (`29`, `1 °C`) und summierte Strombedarfszähler (`97`/`99`/`101`/`103` U32 CDAB kWh: Heizen, Kühlen, WW, Abtauen). | Nur-Schreib-Register Anlagenbetriebsart (`1`: `0` Aus, `1` Heizen), WW-Modus (`3`: `0`/`1`) und WW-Sollwert (`4`, `0,1 °C`, `30–70 °C`). | Lokale Modbus-Energieerfassung, PV-WW-Boost und Sperrzeitsteuerung für OCHSNER OTS >= V3.0 Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend). |
| **M-TEC Wärmepumpe (WPD / WPS / WPL / WPLK Modbus TCP)** | `mtec_heatpump` | M-TEC | `MODBUS` | Modbus TCP Port 502 (Standard-Unit-ID: 1, FC03 Lesen / FC16 Schreiben) | Aktuelle elektrische Wärmepumpenleistung (`707` U16 W), Gesamte elektrische Energie (`702` I32 CDAB kWh) und aktuelle WW-Temperatur (`401` `0,1 °C`). | FC16-Schreibzugriffe für WW-Sollwert (`402`, `0,1 °C`, `30–52 °C`), WW-Modus (`403`: `0` Aus, `1` Auto, `2` Normal, `3` Zwangsladung), Systemmodus (`1500`, stellt vorherigen Modus nach Sperre wieder her) und PV-Überschuss-Reset (`1000 = 0`). | Echtzeit-Leistungsmessung sowie WW-Zwangsladung und Sperrsteuerung für M-TEC-Wärmepumpen unter Beibehaltung der ursprünglichen Systembetriebsart (`experimentell`, Live-Hardwaretest ausstehend). |
| **KNV Greenline Wärmepumpe (IO7 Modbus TCP / RTU)** | `knv_greenline_heatpump` | KNV | `MODBUS` | Modbus TCP Port 502 oder RS-485 `9600 8N1` (**Standard-Unit-ID: `241`**, FC04 Lesen / FC16 Schreiben) | Wärmepumpenstatus (`34` FC04) und Warmwassertemperatur (`12` FC04, `0,1 °C`). (Thermischer Wert `52` wird bewusst nicht als elektrische Leistung gemeldet.) | FC16-Schreibzugriffe für HK1-Heizfreigabe (`100`), WW-Freigabe (`124`) und WW-Sollwert (`125`, `0,1 °C`, `30–65 °C`). | Lokale Heiz-/WW-Freigabe und Sollwertsteuerung für KNV-IO7-Regler mit automatisch vorbelegter Unit-ID `241` (`experimentell`, Live-Hardwaretest ausstehend). |
| **Gree Versati Wärmepumpe (Split / Monoblock / All-in-One Modbus RTU)** | `gree_versati_heatpump` | Gree | `MODBUS` | Modbus RTU `9600 8N1` (oder TCP-RS485-Gateway Port 502, Standard-Unit-ID: 1; Adressen `0` und `126` vermeiden) | Gerätestatus (`117` FC03) und Speicherregeltemperatur (`128` FC03, `1 °C`). | Warmwasserspeicher-Sollwert (`13` FC06, `1 °C`, `40–75 °C`) und Ein/Aus (`42` FC06: `0xAA` EIN / `0x55` AUS). | Lokale GLT-Ein/Aus-Steuerung und Warmwasserspeicher-Sollwertanhebung für Gree Versati Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend). |
| **ThermannPro Wärmepumpe (THE-006F1 - THE-024F3 Modbus RTU / TCP)** | `thermannpro_heatpump` | ThermannPro | `MODBUS` | Modbus RTU `9600 8N1` (oder COM2-TCP-Konverter Port 502, Standard-Unit-ID: 1) | Verdichterfrequenz (`0x0040` Hz), WW-Speichertemp. T16 (`0x0054` °C) und optionaler 6-Minuten-Verbrauch (`0x00E1` Wh, skaliert in mittlere W). | WW-Sollwert (`0x0302`, `20–75 °C`, `1 °C`), Ein/Aus (`0x0305`) und Benutzermodus (`0x0307`: `0` Standard, `1` Powerful-Boost, `2` Silent). | Lokale Standard/Powerful-Umschaltung, Sperrbetrieb und WW-Sollwertanhebung für ThermannPro-Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend). |
| **Panasonic Aquarea Heat Pump (PAW-AW-MBS-H / Intesis Modbus)** | `panasonic_aquarea` | Panasonic | `MODBUS` | Modbus RTU 9600 8N2 / TCP Port 502 (Unit ID: 1) | Tank, heating, and cooling electrical consumption (`45`–`47` W) and DHW tank temperature (`32` °C). | 4-state SG-Ready lockout/boost (`0`, `4`, `30`) and direct DHW tank target setpoint (`33`, `40–65 °C`). | Solar-surplus DHW boosting, cheap-hour thermal storage, and grid lockout control for Panasonic Aquarea heat pumps. (`experimentell`) |
| **Weishaupt Heat Pump (WEM / Aeroblock / Biblock Modbus TCP)** | `weishaupt_heatpump` | Weishaupt | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1, max 5 regs/read) | DHW tank temperature (`2101`, `0.1 °C`) and daily total energy (`6100` kWh). | System mode (`0`), PV surplus wattage setpoint (`1` W), timed DHW push (`2101` min), and DHW setpoint (`2102`, `0.1 °C`). | Native PV-surplus power signaling and timed domestic hot water boosting for Weishaupt heat pumps. (`experimentell`) |
| **Lambda Heat Pump (EU08L / EU10L / EU13L / EU15L Modbus TCP)** | `lambda_heatpump` | Lambda | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1, FC16 writes) | E-Manager / compressor electrical input power (`103`/`1012` W), cumulative energy (`1020` Wh), and boiler top temp (`2002`). | E-Manager grid surplus signal (`102` W, cyclic 5-min refresh), heating curve offset (`5050`), and DHW setpoint (`2050`). | Closed-loop E-Manager solar-surplus and dynamic-tariff thermal optimization for Lambda heat pumps via FC16 writes. (`experimentell`) |
| **Thermia Heat Pump (Genesis / Mega / Calibra / Atlas Modbus)** | `thermia_heatpump` | Thermia | `MODBUS` | Modbus RTU 19200 8E1 / TCP Port 502 (Unit ID: 1) | Tap water top temperature (`15`, `0.01 °C`), compressor RPM (`5`), and auxiliary heater demand (`6`). | Tap water & heating enable coils (`8`, `9`) and DHW start/stop temperature band (`22`, `23`, `0.01 °C`). | Local Modbus DHW temperature band shifting and lockout control for Thermia Genesis heat pumps. (`experimentell`) |
| **HMS Intesis AC / HVAC Modbus Gateway (Daikin / Mitsubishi / Fujitsu / Samsung)** | `intesis_hvac_gateway` | HMS Intesis | `MODBUS` | Modbus RTU 9600 8N1/8N2 / TCP Port 502 (Unit ID: 1) | Unit on/off state (`0`), operating mode (`1`), user setpoint (`4` °C), and ambient reference temperature (`5` °C). | Unit on/off switch (`0`) and direct room temperature setpoint (`4`, `16–30 °C`). | Pre-heating and pre-cooling HVAC zones during surplus solar or low-tariff hours via standard HMS Intesis gateways. (`experimentell`) |
| **Industrial Modbus I/O Relay (Advantech ADAM / Moxa ioLogik / Brainboxes / Waveshare)** | `industrial_modbus_io` | Advantech / Moxa / Waveshare | `MODBUS` | Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1, Bay -> Coil channel) | Live digital output coil status (`FC01`). | Single-coil relay actuation (`FC05`) on configurable channel (`Bay 1` = Coil `0`; `Bay 17` = Coil `16` for ADAM-6050/6060 DO0). | Industrial DIN-rail relay control for boilers, SG-Ready dry contacts, contactors, and commercial load shedding. (`experimentell`) |
| **EEBUS Wärmepumpe / Steuerbare Last (SHIP/SPINE — EG-LPC / MA-MPC)** | `eebus_heatpump` | EEBUS | `EEBUS` | TLS-Port `4712` (SHIP 1.0.1 / SPINE 1.3.0, mDNS) | Aktive elektrische Leistungsaufnahme (W), Phasenströme (A) und Bestätigungsstatus aktiver Leistungsbegrenzung. | `EG-LPC` Leistungsaufnahme-Obergrenze (W) und SG-Ready / PV-Überschuss-Boost-Empfehlungen. | Standardisierte lokale EEBUS-Wärmepumpenintegration für §14a EnWG-Dimmung und thermische PV-Überschussspeicherung. |

---

## Detaillierte Gerätespezifikationen nach Kategorie

Nachfolgend finden Sie die vollständige technische Einzelspezifikation aller 245 nativ in GEMS integrierten Hardwareprofile.

## 1. Solar- & Hybrid-Wechselrichter (53 Geräte)

Wechselrichter-Templates kommunizieren direkt über Modbus TCP (Ethernet- / WLAN-Module), industrielle SunSpec-Standards oder lokale HTTP-REST-APIs. Sie erfassen in Echtzeit die Photovoltaik-Erzeugung (PV), den Ladezustand von Hybridbatterien (SOC %), die Lade-/Entladeleistung sowie den Netzaustausch und unterstützen aktive Wirkleistungsabregelung (§9 / §51 EEG, Negativpreise, Nulleinspeisung) sowie gezielte Lade-/Entladesollwerte für Spotmarkt-Arbitrage.

### 1.1 Afore Hybrid-Wechselrichter

- **Template-ID**: `afore_inverter`
- **Hersteller / Marke**: Afore
- **Unterstützte Hardwaremodelle**: Afore AF-T (3-phasig) & AF-S (1-phasig) Hybrid-Wechselrichter-Baureihen (1 kW – 30 kW)
- **Kommunikationsschnittstelle**: Modbus TCP über Ethernet- / WLAN-Dongle (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung in Echtzeit (W), Batterie-Lade-/Entladeleistung (W), Netzbezugs-/Einspeiseleistung (W), Kumulierte Solarerzeugung (kWh), Batterie-Ladezustand (SOC %), 3-phasige Wechselrichter-Ausgangsströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
EMS-Energiemodus & erzwungene Lade-/Entlade-Leistungssollwerte (Holding `3000`/`3002`) sowie Wirkleistungsbegrenzung (`0–100 %`).

#### Praktische Rolle & Automatisierung in GEMS
Geschlossene Hybridregelung für Afore AF-S und AF-T Wechselrichter: steuert das Laden/Entladen dynamisch für Spitzenlastkappung und EPEX-Spotmarkt-Arbitrage und regelt die PV-Einspeisung bei negativen Strompreisen aktiv ab.

---

### 1.2 Alpha ESS Storion SMILE

- **Template-ID**: `alpha_ess_inverter`
- **Hersteller / Marke**: Alpha ESS
- **Unterstützte Hardwaremodelle**: Alpha ESS Storion SMILE5, SMILE-T10, SMILE-G3 Hybrid-Wechselrichter & Speichersysteme
- **Kommunikationsschnittstelle**: Modbus TCP über lokales Netzwerkmodul (Standardport: 502 oder 8502 / Slave-ID: 85)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Netto-Netzbezug/-Einspeisung (W), Kumulierte Energie (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dispatch-Modussteuerung (`0x084F`), Wirkleistungs-Offset-Sollwert (`0x0850`–`0x0851` mit 32000 W Offset), Ziel-SOC und Netzeinspeisebegrenzung.

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Closed-Loop-Regelung für Alpha ESS Storion SMILE: übergibt wattgenaue Lade-/Entladesollwerte für EPEX Day-Ahead-Arbitrage und Lastspitzenkappung inklusive aktiver PV-Abregelung.

---

### 1.3 Anker SOLIX X1 Hybrid-Wechselrichter

- **Template-ID**: `anker_inverter`
- **Hersteller / Marke**: Anker
- **Unterstützte Hardwaremodelle**: Anker SOLIX X1 Hybrid-Energiespeichersystem (1-phasig & 3-phasig)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarleistung (W), Batterieleistung (W), Netzaustauschleistung (W), Gesamtertrag (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Anker SOLIX X1 EMS-Betriebsmodus und erzwungene Lade-/Entlade-Leistungssollwerte (W) sowie aktive Einspeiseabregelung.

#### Praktische Rolle & Automatisierung in GEMS
Dreiphasige Closed-Loop-Heimspeicherregelung für Anker SOLIX X1: automatisiert Lastspitzenkappung, günstiges Spotmarkt-Nachladen und PV-Abregelung bei Negativpreisen.

---

### 1.4 Deye / Sunsynk Hybrid-Wechselrichter

- **Template-ID**: `deye_inverter`
- **Hersteller / Marke**: Deye
- **Unterstützte Hardwaremodelle**: Deye SUN-(3-12)K-SG04LP3 / SUN-(5-16)K-SG01LP1, Sunsynk Hybrid-Wechselrichter
- **Kommunikationsschnittstelle**: Modbus TCP über Ethernet-LAN oder Solarman/Deye WLAN-Logger (Standardport: 502 oder 8899 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Netzzählerleistung (W), Gesamtertrag (kWh), Batterie-SOC (%), 3-phasige Wechselrichterströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Time-of-Use Netzlade- & Entladesollwerte, Mindest-/Ziel-SOC-Fenster und dynamisches Maximum der PV-Einspeiseleistung (Holding `143` / `340`, automatische NV-/HV-Skalierung).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Closed-Loop-Steuerung für Deye und Sunsynk NV-/HV-Hybridwechselrichter: subsekundenschnelle Spitzenlastkappung, EPEX Day-Ahead-Arbitrage sowie Nulleinspeisung und Negativpreis-Abregelung.

---

### 1.5 Enerlution Hybrid-Wechselrichter

- **Template-ID**: `enerlution_inverter`
- **Hersteller / Marke**: Enerlution
- **Unterstützte Hardwaremodelle**: Enerlution Hybrid-Energiespeicher-Wechselrichter (Baureihe L3–L12)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarleistung (W), Batterieleistung (W), Netzleistung (W), Kumulierte Energie (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Aktive Wirkleistungsbegrenzung (W oder % über Modbus-Register `40400`/`40441`).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Integration der Wirkleistungsabregelung: reduziert automatisch die Wechselrichterleistung bei negativen EPEX Day-Ahead-Spotpreisen oder Nulleinspeisevorgaben und koordiniert die Überschussverteilung auf Speicher und Wallbox.

---

### 1.6 Enphase IQ Gateway / Envoy

- **Template-ID**: `enphase_envoy`
- **Hersteller / Marke**: Enphase
- **Unterstützte Hardwaremodelle**: Enphase IQ Gateway, Envoy-S Standard / Metered, IQ System Controller (IQ Battery 3T/10T)
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API mit Token-/Digest-Authentifizierung (Standardport: 80 / 443, Endpunkte: `/api/v1/production`, `/ivp/livedata/status`)

#### Von GEMS Ausgelesene Telemetriedaten
Aggregierte PV-Erzeugung der Modulwechselrichter (W), IQ Battery Lade-/Entladeleistung (W), Netto-Netzbezug/-Einspeisung (W), Gesamterzeugung (kWh), Batterie-SOC (%), Phasenströme und -spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Lokale Enphase IQ Gateway HTTPS Bearer-JWT dynamische Einspeisebegrenzung und IQ Battery Speichermodussteuerung.

#### Praktische Rolle & Automatisierung in GEMS
Lokale Einbindung von Enphase IQ Gateway Metered und IQ Batteries ohne Cloud-Zwang: erfasst Erzeugungs-, Verbrauchs- und Speicherdaten und koordiniert die Einspeisebegrenzung bei negativen Börsenpreisen.

---

### 1.7 FoxESS H1 / H3 / H3-Pro Hybrid-Wechselrichter

- **Template-ID**: `foxess_inverter`
- **Hersteller / Marke**: FoxESS
- **Unterstützte Hardwaremodelle**: FoxESS H1, AC1, H3, H3-Pro, AIO Hybrid-Speicherwechselrichter
- **Kommunikationsschnittstelle**: Modbus TCP über LAN oder RS485-Ethernet-Konverter (Standardport: 502 / Slave-ID: 1 oder 247)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W), Batterieleistung (W), Netzwirkleistung (W), Gesamtenergie (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
FoxESS Betriebsmodus (`41000` / `44000`), externe EMS-Leistungssollwerte (W), Mindest-SOC-Untergrenze und aktive Einspeisebegrenzung.

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Closed-Loop-Regelung der FoxESS H1-, H3- und H3-Pro-Serien: steuert erzwungenes Laden/Entladen für Spotmarkt-Arbitrage und Spitzenlastkappung sowie aktive PV-Abregelung.

---

### 1.8 Fronius Gen24 Wechselrichter

- **Template-ID**: `fronius_inverter`
- **Hersteller / Marke**: Fronius
- **Unterstützte Hardwaremodelle**: Fronius Primo Gen24, Symo Gen24 Plus, Symo Hybrid, Tauro (SunSpec Modbus)
- **Kommunikationsschnittstelle**: Modbus TCP über SunSpec-Protokoll (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Netzleistungsfluss (W), Kumulierte Energie (kWh), BYD / Fronius Batterie-SOC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SunSpec Modell 123 Wirkleistungsbegrenzung (`WMaxLimPct` Einzelregister FC06) und SunSpec Modell 124 Speicher-Lade-/Entladesteuerung (`StorCtl_Mod`, `OutWRte`, `InWRte`).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Closed-Loop-Steuerung für Fronius Symo / Primo / Gen24 Plus: regelt BYD Battery-Box HVS/HVM Lade-/Entladeleistungen für Spotmarkt-Arbitrage und Spitzenlastkappung und drosselt die PV-Leistung bei negativen Marktpreisen.

---

### 1.9 GoodWe Wechselrichter

- **Template-ID**: `goodwe_inverter`
- **Hersteller / Marke**: GoodWe
- **Unterstützte Hardwaremodelle**: GoodWe ET, EH, ES, EM, Lynx Home F Hybrid-Wechselrichter (ARM/DSP)
- **Kommunikationsschnittstelle**: Modbus TCP / UDP über LAN oder Wi-Fi+LAN-Kit (Standardport: 502 oder 8899 / Slave-ID: 247)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarleistung (W), Batterie-Lade-/Entladeleistung (W), Netto-Netzfluss (W), Gesamtertrag (kWh), Batterie-SOC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
GoodWe ET/EH/BT/BH EMS-Leistungsmodus (`47511` Modi `1`/`2`/`8`/`9`), EMS-Leistungssollwert (`47512` W) sowie Freigabe & Wert der Netzeinspeisebegrenzung (`47509`–`47510`).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte Closed-Loop-Hybridsteuerung für GoodWe ET/EH/BT/BH Wechselrichter: automatisiert Batterie-Spitzenlastkappung, Day-Ahead-Arbitrage und dynamische PV-Einspeiseabregelung.

---

### 1.10 Growatt Wechselrichter

- **Template-ID**: `growatt_inverter`
- **Hersteller / Marke**: Growatt
- **Unterstützte Hardwaremodelle**: Growatt SPH, MIN, MOD, MID Hybrid- und String-Wechselrichter (ShineLAN-X)
- **Kommunikationsschnittstelle**: Modbus TCP über ShineLAN-X Ethernet-Dongle (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Batterieleistung (W), Netzeinspeisung/-bezug (W), Kumulierte kWh, Batterie-SOC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Growatt SPH / MOD TL3-XH Prioritätsmodus (`1044` / `3049`), Lade-/Entladerate & Stopp-SOC (`1070`–`1092`) sowie Wirkleistungsrate / Einspeiselimit (`3`, `122`–`123`).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte Closed-Loop-Steuerung für Growatt SPH und MOD Hybrid-/String-Wechselrichter: steuert gezieltes Batterieladen, Spitzenlastentladung und PV-Abregelung bei Negativpreisen.

---

### 1.11 Huawei Hybrid-Wechselrichter

- **Template-ID**: `huawei_inverter`
- **Hersteller / Marke**: Huawei
- **Unterstützte Hardwaremodelle**: Huawei SUN2000 Serie (2KTL-6KTL-L1, 3KTL-10KTL-M1, 12KTL-25KTL-M2/M5, 30KTL-100KTL-M3, MAP0, MB0) mit LUNA2000 Speicher (5 kWh–30 kWh)
- **Kommunikationsschnittstelle**: Modbus TCP über SDongleA-05 (Ethernet/WLAN) oder SmartLogger3000 (Standardport: 502 / Slave-ID: 1 oder 2)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive PV-Erzeugung (W, Reg. `32080`), LUNA2000 Lade-/Entladeleistung (W, Reg. `37001`), Netzbezug/-einspeisung über DTSU666-H (W, Reg. `37113`), Gesamterzeugung (kWh, Reg. `32106`), Batterie-SOC (%, Reg. `37004`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Erzwungener Batterie-Lade-/Entladesollwert (W, Reg. `40118`/`40120`), Wirkleistungsbegrenzung (W oder % der Nennleistung, Reg. `40118`/`40125`).

#### Praktische Rolle & Automatisierung in GEMS
Bidirektionale Batterie- und Abregelungssteuerung: entlädt die LUNA2000 bei Haushaltslastspitzen, lädt gezielt aus dem Netz in günstigen/negativen EPEX-Stunden und regelt die PV-Wirkleistung bei negativen Einspeisepreisen oder §9-EEG-Vorgaben ab.

---

### 1.12 LG ESS Home (8 / 10 / 15)

- **Template-ID**: `lg_ess`
- **Hersteller / Marke**: LG
- **Unterstützte Hardwaremodelle**: LG ESS Home 8, Home 10, Home 15 Hybrid-Energiespeichersysteme
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API (Standardport: 80 / 443, JSON-Endpunkte: `/v1/user/setting/network`)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W), Batterieleistungsfluss (W), Netzbezug/-einspeisung (W), Kumulierte Energie (kWh), Batterie-SOC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Lokale LG ESS Home `/v1/user/setting/batt` Steuerung für Zwangsladung / Eigenverbrauch sowie PCS-Leistungsbegrenzung.

#### Praktische Rolle & Automatisierung in GEMS
Cloudfreie lokale HTTPS-Integration für LG ESS Home 8 / 10 / 15 Systeme mit automatischer Schwachlast-Batterieladung und Netzflussausgleich.

---

### 1.13 Marstek Venus / Jupiter Speicher

- **Template-ID**: `marstek_storage`
- **Hersteller / Marke**: Marstek
- **Unterstützte Hardwaremodelle**: Marstek Venus Serie, Jupiter Hybrid All-In-One Batterie-Energiespeicher
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarleistung (W), Batterie-Lade-/Entladeleistung (W), Netzaustauschleistung (W), Gesamtenergie (kWh), Batterie-SOC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Marstek Venus C / E / Jupiter Passivmodus-Freigabe (`42000 = 0x55AA`), Richtungssteuerung (`42010`) und exakte Lade-/Entlade-Wattsollwerte (`42020`–`42021`).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige AC-gekoppelte Closed-Loop-Speicherregelung für Marstek Venus C/E und Jupiter: nimmt PV-Dachüberschuss auf, kappt Haushaltslastspitzen und führt Day-Ahead-Spotarbitrage aus.

---

### 1.14 SAJ eSolar (H1 / H2 / R5 / R6 Hybrid-Wechselrichter)

- **Template-ID**: `saj_hybrid`
- **Hersteller / Marke**: SAJ
- **Unterstützte Hardwaremodelle**: SAJ eSolar H1, H2, R5, R6 Hybrid- & Speicherwechselrichter (B1/B2 Batterien)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W), Batterieleistung (W), Netzwirkleistung (W), Gesamtenergie (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SAJ H1 / H2 / R5 / R6 AppMode / passive Lade- & Entladesollwerte (W) sowie Wirkleistungsbegrenzung (`0,1 %`).

#### Praktische Rolle & Automatisierung in GEMS
Geschlossene Hybridregelung für SAJ H1/H2 Systeme: koordiniert 3-phasige PV-Abregelung, gezieltes Batterieladen in Niedrigtarifzeiten und Spitzenlastkappung.

---

### 1.15 SMA Sunny Boy / Tripower / Speicher-Wechselrichter

- **Template-ID**: `sma_inverter`
- **Hersteller / Marke**: SMA
- **Unterstützte Hardwaremodelle**: SMA Sunny Boy (1.5–6.0), Sunny Tripower (3.0–25000TL, X, CORE1 STP 50-40/50-41, Smart Energy Hybrid), Sunny Island, Sunny Boy Storage
- **Kommunikationsschnittstelle**: Modbus TCP über Speedwire / SunSpec (Standardport: 502 / Slave-ID: 126 oder 3)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W, Reg. `30775`), Batterie-Lade-/Entladeleistung (W, Reg. `31393`), Netzwirkleistung (W, Reg. `30865`), Gesamtertrag (kWh, Reg. `30513`), Batterie-SOC (%, Reg. `30845`), 3-phasige Ströme (L1, L2, L3 in A) und Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SMA Wirkleistungsbegrenzung (`WModCfg` / `WMaxLimPct`) und bidirektionale Batteriesteuerung für Sunny Island / Sunny Boy Storage (`40151=802`, `40149`) sowie Sunny Tripower Smart Energy (`40236`, `40793`–`40801`).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Closed-Loop-PV-Abregelung (§9 / §51 EEG) und Batterie-Arbitrage für SMA Sunny Boy, Sunny Tripower, Sunny Tripower Smart Energy (STP-SE) und Sunny Boy Storage.

---

### 1.16 Senergy (SE-Serie / Hybrid-Wechselrichter)

- **Template-ID**: `senergy_inverter`
- **Hersteller / Marke**: Senergy
- **Unterstützte Hardwaremodelle**: Senergy SE-Serie Hybrid- & Speicherwechselrichter (3 kW – 15 kW)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Netzaustausch (W), Kumulierte Energie (kWh), Batterie-SOC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Senergy SE Hybrid Passivmodus Lade-/Entladesollwerte (W) und Wirkleistungsbegrenzung (%).

#### Praktische Rolle & Automatisierung in GEMS
Geschlossene Regelung für Senergy Hybrid-Wechselrichter: automatisiert Batterie-Spitzenlastkappung, Schwachlastladung und PV-Abregelung bei Negativpreisen.

---

### 1.17 Sigenergy SigenStor (Hybrid-Wechselrichter & Speicher)

- **Template-ID**: `sigenergy_hybrid`
- **Hersteller / Marke**: Sigenergy
- **Unterstützte Hardwaremodelle**: Sigenergy SigenStor 5-in-1 Energiespeichersystem (Wechselrichter, Batterie, EVDC/EVAC)
- **Kommunikationsschnittstelle**: Modbus TCP über Sigen Gateway / Wechselrichter (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarleistung (W), Sigen Batterieleistung (W), Netzaustauschleistung (W), Gesamtenergie (kWh), Sigen Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SigenStor Remote-EMS-Freigabe (`40029`), Betriebsmodus (`40031`), max. Lade-/Entladesollwerte (`40032`–`40034` U32 W) und PV-Abregelungslimit (`40038`).

#### Praktische Rolle & Automatisierung in GEMS
Hochpräzise Closed-Loop-EMS-Steuerung für Sigenergy SigenStor 5-in-1 Systeme: subsekundenschnelle Spitzenlastkappung, EPEX-Spotarbitrage und PV-Einspeisebegrenzung.

---

### 1.18 SofarSolar (HYD / G3 / AMASS Hybrid-Wechselrichter)

- **Template-ID**: `sofarsolar_hybrid`
- **Hersteller / Marke**: SofarSolar
- **Unterstützte Hardwaremodelle**: SofarSolar HYD 3000-6000-ES, HYD 5K-20KTL-3PH, G3-Serie, AMASS StoreEdge Speicher
- **Kommunikationsschnittstelle**: Modbus TCP über Ethernet-/WLAN-Stick (Standardport: 8899 oder 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarleistung (W), Batterie-Lade-/Entladeleistung (W), Netzleistungsfluss (W), Gesamtertrag (kWh), Batterie-SOC (%), 3-phasige Ströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SofarSolar HYD 5K–20KTL-3PH Passivmodus-Speichersollwerte (`0x1187` Modus, `0x1189`–`0x118D` S32 W) sowie Wirkleistungs- / Nulleinspeiselimit.

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte Closed-Loop-Regelung für SofarSolar HYD 3PH G3 und ME3000SP Hybridsysteme: steuert Batterie-Lade-/Entladeleistung und solare Wirkleistungsabregelung.

---

### 1.19 SolaX Wechselrichter

- **Template-ID**: `solax_inverter`
- **Hersteller / Marke**: SolaX
- **Unterstützte Hardwaremodelle**: SolaX Power X1-Hybrid, X3-Hybrid Gen 2/3/4, X1/X3-Fit, Triple Power Batterien
- **Kommunikationsschnittstelle**: Modbus TCP über Pocket LAN oder Pocket Wi-Fi (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Batterieleistung (W), Netzwirkleistung (W), Gesamtenergie (kWh), Batterie-SOC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SolaX X1/X3-Hybrid G4 Remote-Control-Modus (`0x007C`–`0x0080`, exakter Wirkleistungssollwert W + Watchdog) mit `0x001F` Manuell-Fallback sowie Einspeisebegrenzung (`0x0042`).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte subsekundenschnelle Closed-Loop-Regelung für SolaX X1/X3-Hybrid und Fit Systeme: optimiert Eigenverbrauch, Spotpreis-Arbitrage und PV-Abregelung.

---

### 1.20 SolarEdge 3-Phasen-Wechselrichter

- **Template-ID**: `solaredge_3phase`
- **Hersteller / Marke**: SolarEdge
- **Unterstützte Hardwaremodelle**: SolarEdge 3-Phasen-Wechselrichter (SE3K – SE33.3K, StorEdge 3-phasig mit SetApp)
- **Kommunikationsschnittstelle**: Modbus TCP über SunSpec-Protokoll (Standardport: 1502 oder 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Netzzählerleistung (W), Gesamtenergie (kWh), SOC der angeschlossenen Energy Bank (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SolarEdge StorEdge Steuermodus `4` (Remote), Lade-/Entladelimit (`0xE00E`/`0xE010` Float32 W), Modusbefehl (`0xE00D`) und Advanced Power Control (`0xF001` / SunSpec M123).

#### Praktische Rolle & Automatisierung in GEMS
Dreiphasige Closed-Loop-Regelung für SolarEdge Home Hub & StorEdge: moduliert die Lade-/Entladeleistung des Heimspeichers und drosselt die PV-Erzeugung bei negativen Spotpreisen.

---

### 1.21 SolarEdge Wechselrichter

- **Template-ID**: `solaredge_inverter`
- **Hersteller / Marke**: SolarEdge
- **Unterstützte Hardwaremodelle**: SolarEdge 1-Phasen HD-Wave Wechselrichter (SE2200H – SE6000H, StorEdge 1-phasig)
- **Kommunikationsschnittstelle**: Modbus TCP über SunSpec-Protokoll (Standardport: 1502 oder 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Netzwirkleistung (W), Gesamtenergie (kWh), Batterie-SOC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SolarEdge StorEdge Steuermodus `4` (Remote), Lade-/Entladelimit (`0xE00E`/`0xE010` Float32 W), Modusbefehl (`0xE00D`) und Advanced Power Control (`0xF001` / SunSpec M123).

#### Praktische Rolle & Automatisierung in GEMS
Einphasige Closed-Loop-Regelung für SolarEdge HD-Wave & Home Hub: steuert Lade-/Entladesollwerte der Home Battery und begrenzt bei Bedarf die PV-Einspeisung.

---

### 1.22 Solis Hybrid- & Retrofit-Wechselrichter (Primäre Referenz)

- **Template-ID**: `solis_hybrid`
- **Hersteller / Marke**: Solis
- **Unterstützte Hardwaremodelle**: Solis S5-EH1P, S6-EH1P Serie (1-phasig Hybrid), S6-EH3P Serie (3-phasig Hybrid 5 kW–20 kW), Solis RAI-3K-48V-5G, S6-EA1P3.6K-L, S6-EA1P5K-L Serie (AC-gekoppelter Speicher-Retrofit)
- **Kommunikationsschnittstelle**: Modbus TCP über internes Ethernet / Ginlong Wi-Fi/LAN-Stick (Standardport: 502 oder 8899 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-DC-Erzeugungsleistung (W, Reg. `33057`) & AC-Wechselrichter-Wirkleistung (W, Reg. `33079`), Backup-/EPS-Lastleistung (W, Reg. `33148`), Batterie-Lade-/Entladeleistung (W, Reg. `33149`), Batterie-SOC (%, Reg. `33139`), Netzzähler-Wirkleistung (W, Reg. `33130`), Gesamtertrag (kWh, Reg. `33029`), 3-phasige AC-Ströme (`0,1 A`, Reg. `33073`–`33075`) und Spannungen (`0,1 V`, Reg. `33076`–`33078`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Wirkleistungsabregelungsmodus und -limit (W / % über Holding-Register `43052`/`43070` bei Hybrid und `3051`/`3052` bei String), erzwungener Batterie-Lade- & Entladesollwert (W über nativen Ver3.4 Remote-Dispatch-RAM-Block `44100`–`44112` bei `34502=0xAA55` oder Remote-Control-Register `43110`/`43135`/`43129`/`43136` inkl. Backflow-/FailSafe-Schutz `43073`).

#### Praktische Rolle & Automatisierung in GEMS
Ausgewiesene primäre Referenzplattform für Hybrid-Solarwechselrichter und Batteriespeicher: führt subsekundenschnelle Closed-Loop-Wirkleistungsabregelung bei negativen Spotpreisen, Nulleinspeisung und §9-EEG-Vorgaben aus, speichert PV-Überschuss automatisch ein, kappt Lastspitzen und orchestriert EPEX Day-Ahead-Arbitrage. Solis-Retrofit-Modelle arbeiten nahtlos als AC-gekoppelte Speichersysteme unabhängig von PV-Strings.

---

### 1.23 Sungrow Wechselrichter

- **Template-ID**: `sungrow_inverter`
- **Hersteller / Marke**: Sungrow
- **Unterstützte Hardwaremodelle**: Sungrow SH5.0RT, SH6.0RT, SH8.0RT, SH10RT, SH15T, SH20T Hybrid-Wechselrichter (SBR096–SBR256)
- **Kommunikationsschnittstelle**: Modbus TCP über direkten internen RJ45-LAN-Anschluss (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W, Reg. `5016`), Batterie-Lade-/Entladeleistung (W, Reg. `13021`), Netzaustauschleistung (W, Reg. `13009`), Gesamterzeugung (kWh, Reg. `5003`), SBR Batterie-SOC (%, Reg. `13022`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Sungrow SH-RS / SH-RT / SH-T EMS-Moduswahl (`13049`), Lade-/Entladebefehl (`13050` `0xAA`/`0xBB`/`0xCC`), Leistungssollwert (`13051` W) und Wirkleistungsbegrenzung (`5006`–`5007`).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte schnelle Closed-Loop-Steuerung für Sungrow SH Hybrid- und SG String-Wechselrichter: subsekundenschnelle Spitzenlastkappung, EPEX-Batteriearbitrage und PV-Abregelung.

---

### 1.24 Victron Wechselrichter/GX

- **Template-ID**: `victron_inverter`
- **Hersteller / Marke**: Victron
- **Unterstützte Hardwaremodelle**: Victron Energy MultiPlus-II, Quattro, Cerbo GX, Ekrano GX, Color Control GX (Venus OS)
- **Kommunikationsschnittstelle**: Modbus TCP über Venus OS (Standardport: 502 / Unit-ID: 100 für System Calc bzw. 228 für Wechselrichter)

#### Von GEMS Ausgelesene Telemetriedaten
PV-DC/AC-Leistung (W, Reg. `811`), Batterie-Lade-/Entladeleistung (W, Reg. `842`), Netto-AC-Netzbezug/-einspeisung (W, Reg. `820`), Gesamtenergie (kWh), Batterie-SOC (%, Reg. `843`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Victron Venus OS / Cerbo GX ESS-Netzleistungssollwert (`2700` S16 / `2703` S32 W), ESS-Entladesperre und vorzeichenbehaftetes max. PV-Einspeiselimit (`2706` in 100-W-Schritten).

#### Praktische Rolle & Automatisierung in GEMS
Tiefe Closed-Loop-Integration für Victron MultiPlus-II / Quattro GX ESS-Anlagen: regelt den AC-Netzsollwert für Batterie-Arbitrage und Spitzenlastkappung und begrenzt Überschusseinspeisung.

---

### 1.25 ABB / Fimer Solar- & Hybrid-Wechselrichter

- **Template-ID**: `abb_fimer_inverter`
- **Hersteller / Marke**: ABB / Fimer
- **Unterstützte Hardwaremodelle**: ABB UNO-DM-PLUS, REACT 2, TRIO, PVI sowie Fimer String-/Hybrid-Wechselrichter
- **Kommunikationsschnittstelle**: Modbus SunSpec über TCP/RTU (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W, SunSpec-Standardregister `40083`), Batterie-Ladezustand (SOC %), Batterie-Lade-/Entladeleistung (W), Netzeinspeiseleistung (W), Kumulierte Erzeugungsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SunSpec Modell 123 Wirkleistungsabregelung (`WMaxLimPct`, `WMaxLim_Ena`) und SunSpec Modell 124 Speicher-Lade-/Entladeratensteuerung (`StorCtl_Mod`, `OutWRte`, `InWRte`).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige SunSpec-Closed-Loop-Steuerung für ABB / Fimer PV- und REACT-2-Hybridanlagen: Negativpreis-Abregelung, Nulleinspeisung, Spitzenlastkappung und Day-Ahead-Arbitrage.

---

### 1.26 Autarco Solar-Wechselrichter

- **Template-ID**: `autarco_inverter`
- **Hersteller / Marke**: Autarco
- **Unterstützte Hardwaremodelle**: Autarco SX-, MX- und LX-Serie 1-phasige und 3-phasige Solarwechselrichter
- **Kommunikationsschnittstelle**: Modbus TCP über lokales Netzwerk-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Tages- & Gesamtertrag (kWh), AC-Netzspannung (V), Netzfrequenz (Hz).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Remote-Control Batterie-Lade-/Entladesollwerte (`43129` / `43135`–`43136`) und Wirkleistungsbegrenzung (`43052` / `0–100 %`).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Closed-Loop-Hybrid- und PV-Abregelungssteuerung für Autarco S2.x / MH / LX Systeme: koordiniert Eigenverbrauch, Spotpreis-Arbitrage und Lastspitzenkappung.

---

### 1.27 Chisage ESS Hybrid-Wechselrichter

- **Template-ID**: `chisage_ess`
- **Hersteller / Marke**: Chisage ESS
- **Unterstützte Hardwaremodelle**: Chisage ESS Gewerbe-, Industrie- & Wohngebäude-Hybridwechselrichter (3 kW – 50 kW)
- **Kommunikationsschnittstelle**: Modbus TCP / RTU über RS485-Ethernet-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzbezugs-/Einspeiseleistung (W), Kumulierte Wechselrichterenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Schreibgeschützte Telemetrie — geschlossene Steuerregisterkarte).

#### Praktische Rolle & Automatisierung in GEMS
Bindet gewerbliche, industrielle und private Chisage ESS Solar- und Batterietelemetrie in das lokale GEMS-Lastmanagement ein.

---

### 1.28 Delta Electronics Solar-Wechselrichter

- **Template-ID**: `delta_inverter`
- **Hersteller / Marke**: Delta Electronics
- **Unterstützte Hardwaremodelle**: Delta M6A, M8A, M10A, M15A, M50A und RPI Gewerbe-/Wohngebäude-Baureihen
- **Kommunikationsschnittstelle**: Modbus SunSpec über TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Erzeugungsleistung (W), DC-Stringspannungen und -ströme, Kumulierte Erzeugung (kWh), AC-Netzleistung (W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SunSpec Modell 123 Wirkleistungsabregelung (`WMaxLimPct`, `WMaxLim_Ena`) und SunSpec Modell 124 Basis-Speichersteuerung.

#### Praktische Rolle & Automatisierung in GEMS
Standardisierte SunSpec-Telemetrie und aktive Wirkleistungsabregelung für private und gewerbliche Delta Solar- und Hybridwechselrichter.

---

### 1.29 HYXiPOWER Hybrid-Wechselrichter

- **Template-ID**: `hyxipower_inverter`
- **Hersteller / Marke**: HYXiPOWER
- **Unterstützte Hardwaremodelle**: HYXiPOWER 1-phasige & 3-phasige Wohngebäude- & Gewerbe-Hybridwechselrichter
- **Kommunikationsschnittstelle**: Modbus TCP über WLAN-/Ethernet-Dongle (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Solarerzeugung (W), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzaustausch (W), Kumulierte Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Telemetrieabfrage.

#### Praktische Rolle & Automatisierung in GEMS
Überträgt PV-Erzeugungs- und Batteriespeicher-Messwerte in Echtzeit in das GEMS-Energieflussdiagramm und die Lastregelung.

---

### 1.30 KSTAR BluE Hybrid-Wechselrichter

- **Template-ID**: `kstar_inverter`
- **Hersteller / Marke**: KSTAR
- **Unterstützte Hardwaremodelle**: KSTAR BluE-S, BluE-H3 und BluE-G Heimspeicher- und Gewerbe-Hybridsysteme
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über RS485-Ethernet-Konverter (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzleistungsfluss (W), Phasenströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Telemetrieabfrage.

#### Praktische Rolle & Automatisierung in GEMS
Speist hybride Solar- und Batteriemesswerte in das GEMS-Lastmanagement und die Multitarif-Kostenoptimierung ein.

---

### 1.31 Solinteg Integ M Hybrid-Wechselrichter

- **Template-ID**: `solinteg_inverter`
- **Hersteller / Marke**: Solinteg
- **Unterstützte Hardwaremodelle**: Solinteg Integ M OHT/OMT Serie (3 kW – 50 kW) 3-Phasen-Hybridwechselrichter
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über LAN-/WLAN-Stick (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netto-Netzaustauschleistung (W), Kumulierte Erzeugung (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Solinteg Integ M Remote-EMS-Modus, Lade-/Entlade-Leistungssollwerte und Wirkleistungsbegrenzung.

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte dreiphasige Hochvolt-Hybridsteuerung für gewerbliche und private Solinteg Integ M (4–50 kW) Wechselrichter.

---

### 1.32 Solplanet / AISWEI Wechselrichter

- **Template-ID**: `solplanet_inverter`
- **Hersteller / Marke**: Solplanet (AISWEI)
- **Unterstützte Hardwaremodelle**: Solplanet ASW H-S2, ASW H-T2, ASW-LT-G2/G3 1- und 3-phasige Wechselrichter
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über Ethernet-/WLAN-Ai-Dongle (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Gesamtertrag (kWh), AC-Spannung und -Strom je Phase, Netzbezug/-einspeisung (W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
AISWEI / Solplanet Batterie-Arbeitsmodus (`1103` Bus / `41104` Dok.), vorzeichenbehafteter Lade-/Entladesollwert (`1152` S16 W) und Wirkleistungssteuerung (`4000` / `5402` `0,01 %`).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte Closed-Loop-Regelung für Solplanet ASW H-T2/T3 Wechselrichter: übergibt wattgenaue Speichersollwerte und dynamische PV-Abregelung.

---

### 1.33 APsystems EZ1-M / EZ1-D Lokaler Mikrowechselrichter

- **Template-ID**: `apsystems_ez1`
- **Hersteller / Marke**: APsystems
- **Unterstützte Hardwaremodelle**: APsystems EZ1-M, EZ1-D WLAN-Balkonkraftwerk- & Dach-Mikrowechselrichter (Lokalmodus)
- **Kommunikationsschnittstelle**: Lokale HTTP JSON-API (Standardport: 8050, Endpunkte: `/getOutputData`, `/setMaxPower`)

#### Von GEMS Ausgelesene Telemetriedaten
Kanal 1 & Kanal 2 PV-Wirkleistung (W), Kumulierte Gesamterzeugung (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Direkter lokaler Sollwert für maximale AC-Ausgangsleistung (`/setMaxPower?p=30..800` W).

#### Praktische Rolle & Automatisierung in GEMS
100 % cloudfreie lokale Mikrowechselrichter-Telemetrie und stufenlose Wirkleistungsabregelung bei negativen EPEX-Spotpreisen oder Nulleinspeisung.

---

### 1.34 FENECON Home / OpenEMS Edge (FEMS)

- **Template-ID**: `fenecon_fems`
- **Hersteller / Marke**: FENECON
- **Unterstützte Hardwaremodelle**: FENECON Home 6, Home 10, Home 15, Home 20, Home 30 & OpenEMS Edge-Controller
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API (Standardport: 8084, `/rest/channel/_sum/*` & `/rest/channel/ess0/*`)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Erzeugungsleistung (W), Kumulierte PV-Energie (kWh), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzwirkleistung (W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Exakter ESS Lade-/Entlade-Wirkleistungssollwert (`ess0/SetActivePowerEquals` W) und PV-Wirkleistungsbegrenzung (`pvInverter0/SetActivePowerLimit` W).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige lokale Closed-Loop-Integration für deutsche FENECON Home & OpenEMS Systeme: koordiniert EPEX Day-Ahead-Batteriearbitrage, Spitzenlastkappung, §14a EnWG und Negativpreis-Abregelung.

---

### 1.35 Hoymiles DTU-Pro / OpenDTU Mikrowechselrichter

- **Template-ID**: `hoymiles_dtu`
- **Hersteller / Marke**: Hoymiles
- **Unterstützte Hardwaremodelle**: Hoymiles HM / HMS / HMT Mikrowechselrichter über DTU-Pro, DTU-Pro-S, OpenDTU oder AhoyDTU
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Unit-ID: 1) oder lokale OpenDTU HTTP REST-API (`/api/livedata/status`, `/api/limit/config`)

#### Von GEMS Ausgelesene Telemetriedaten
Aggregierte & kanalweise PV-Wirkleistung (W), Kumulierter Solarertrag (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Wirkleistungs-Ausgangslimit (`0xC006` % auf DTU-Pro Modbus; flüchtiges RAM `limit_type=1` % auf OpenDTU ohne Flash-Verschleiß).

#### Praktische Rolle & Automatisierung in GEMS
Cloudfreie Überwachung von Modulwechselrichtern und dynamische PV-Abregelung während negativer Spotmarktstunden.

---

### 1.36 KOSTAL Plenticore Plus / G2 / G3 Hybrid

- **Template-ID**: `kostal_plenticore`
- **Hersteller / Marke**: KOSTAL
- **Unterstützte Hardwaremodelle**: KOSTAL Plenticore Plus, Plenticore BI, Plenticore G2 und Plenticore G3 Hybrid-Wechselrichter
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 1502 / Unit-ID: 71, automatische CDAB/ABCD IEEE-754 Float32-Erkennung)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamte DC-PV-Leistung (W), Gesamtertrag (kWh), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzsensorleistung (W), 3-phasige Spannungen & Ströme.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Externes Batteriemanagement vorzeichenbehafteter Leistungssollwert (Holding `1034` Float32 W) und SunSpec Modell 123 Wirkleistungsabregelung (`WMaxLimPct`).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Closed-Loop-Regelung für KOSTAL Plenticore Hybridanlagen: führt Batterie-Spitzenlastkappung, Day-Ahead-Spotarbitrage und Solarspitzengesetz-/Negativpreis-Abregelung aus.

---

### 1.37 KACO blueplanet hybrid NH3 / gridsave TL3

- **Template-ID**: `kaco_inverter`
- **Hersteller / Marke**: KACO
- **Unterstützte Hardwaremodelle**: KACO blueplanet hybrid 6.0 / 8.0 / 10.0 / 12.0 NH3, blueplanet TL3 sowie gridsave 50.0 / 92.0 TL3-S Gewerbe-Speicherwechselrichter
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Standardport: 502 / Unit-ID: 1, SunSpec Modelle 103/123/124 & NH3-Speicherblock `40200`–`40203`)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Kumulierte Energie (kWh), Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Live-BMS-Lade-/Entladelimits (`40202`–`40203` W), 3-phasige Ströme & Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SunSpec Modell 123 Wirkleistungsabregelung (`WMaxLimPct`, `WMaxLim_Ena`) und Modell 124 Speichersteuerung (`WChaMax`, `WChaGra`, `WDisChaGra`, `StorCtl_Mod`, `WChaMaxRvrtTms=300s` Watchdog) inkl. NH3-EMS-Fallback (`40210`–`40212`).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Closed-Loop-Regelung für KACO blueplanet hybrid NH3 und gewerbliche gridsave TL3 Anlagen: Batterie-Spitzenlastkappung, EPEX Day-Ahead-Arbitrage und PV-Abregelung.

---

### 1.38 Benutzerdefinierter Modbus-Wechselrichter (UI-Registerprofil)

- **Template-ID**: `custom_modbus_inverter`
- **Hersteller / Marke**: Custom Modbus
- **Unterstützte Hardwaremodelle**: Jeder Modbus TCP oder RS-485 RTU String-, Mikro- oder Hybrid-Wechselrichter über den zertifizierten UI-Registerprofil-Editor
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Konfigurierbarer Port oder `/dev/serial/by-id/*` Bus, Unit-ID, `FC03`/`FC04` Lesen & optional `FC06`/`FC16` Schreiben)

#### Von GEMS Ausgelesene Telemetriedaten
UI-zugeordnete PV-Leistung (W), Batterieleistung (W), Batterie-SOC (%), Netto-Netzleistung (W), Kumulierte Energie (kWh), 3-phasige Spannungen & Ströme (`int16`, `uint16`, `int32`, `uint32`, `float32` oder SunSpec-Skalierungsfaktor `ABCD`/`CDAB`/`BADC`/`DCBA`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Optionales UI-zugeordnetes Wirkleistungslimit (`curtailment_limit_w` / `curtailment_limit_pct`), Batterie-Lade-/Entladeleistung (`battery_power_w`), zyklischer Hardware-Watchdog und Fail-Safe-Rückfallregister.

#### Praktische Rolle & Automatisierung in GEMS
Ermöglicht zertifizierten Installateuren die Einbindung nicht gelisteter Solar- und Hybridwechselrichter direkt über die Weboberfläche inklusive Live-Registertest, JSON-Profil-Import/Export und sicherem Fail-Safe-Rückfall.

---

### 1.39 E3/DC S10 Hauskraftwerk

- **Template-ID**: `e3dc_hauskraftwerk`
- **Hersteller / Marke**: HagerEnergy / E3/DC
- **Unterstützte Hardwaremodelle**: E3/DC S10 E, S10 X, S10 SE, S10 PRO und S10 MINI Hauskraftwerk All-In-One Solar- & Speichersysteme
- **Kommunikationsschnittstelle**: Modbus TCP — Standardport: 502 / Unit-ID: 1, E3/DC Simple-Mode Nur-Lese-Register `40068`–`40083` (`0xE3DC` Magic-Header)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive PV-Erzeugungsleistung (`40068`–`40069` Int32 LSW-first W), Batterie-Lade-/Entladeleistung (`40070`–`40071` Int32 W), Netzbezugs-/Einspeiseleistung (`40074`–`40075` Int32 W), Batterie-Ladezustand (`40083` SOC %), 3-phasige Ströme & Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
*Keine (Nur-Lese-Überwachung).* E3/DC Simple-Mode Modbus TCP stellt für Wechselrichter und Speicher ausschließlich Telemetrieregister bereit (Register oberhalb von `40083` gehören zur E3/DC-Wallbox-Belegung und werden von GEMS niemals beschrieben). Aktive Speichersteuerung oder Einspeisebegrenzung muss nativ im Hauskraftwerk konfiguriert werden (bzw. erfordert das verschlüsselte RSCP-Protokoll über Port `5033`).

#### Praktische Rolle & Automatisierung in GEMS
Sichere lokale Nur-Lese-Modbus-TCP-Telemetrieintegration für deutsche E3/DC S10 Hauskraftwerke: liefert Live-PV-Erzeugung, Speicherleistung, SOC und Netzbezug/-einspeisung, damit GEMS Solarüberschuss an **Raedian** EV-Wallboxen, SG-Ready-Wärmepumpen und smarte Relais lenkt, §14a-EnWG-PV-Verrechnungsbudgets exakt berechnet und PowerFlow- sowie Energieberichte erstellt.

---

### 1.40 Huawei SmartLogger 3000A / 1000A (Plant Controller)

- **Template-ID**: `huawei_smartlogger`
- **Hersteller / Marke**: Huawei
- **Unterstützte Hardwaremodelle**: SmartLogger 3000A / 3000B / 1000A
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Default Logical Unit ID: 0)

#### Von GEMS Ausgelesene Telemetriedaten
Plant AC Active Power (`40525` W), DC Input Fallback (`40521` W), Total/Daily Yield (`40560`/`40562` `0.1 kWh`), Reactive Power (`40544` var), Phase Currents (`40572..40574` A), Line Voltages (`40575..40577` `0.1 V`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Anlagen-Wirkleistungsbegrenzung (`40420` UInt32 `0,1 kW` / Fallback `40428` UInt16 `0,1 %`, dedupliziert — berührt `40200..40204` nicht).

#### Praktische Rolle & Automatisierung in GEMS
Telemetrie und dynamische Nulleinspeise- / Negativpreis-Abregelung gewerblicher PV-Anlagen über lokales Modbus TCP (Standard-Unit-ID `0`).

---

### 1.41 SMA Data Manager M (EDMM-10 Plant Controller)

- **Template-ID**: `sma_data_manager`
- **Hersteller / Marke**: SMA
- **Unterstützte Hardwaremodelle**: SMA Data Manager M (EDMM-10 / EDMM-20)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Default Plant Control Unit ID: 2)

#### Von GEMS Ausgelesene Telemetriedaten
SunSpec Model `101–103` / `701` Active Power (W), Energy (kWh), Phase V/I — or SMA Modbus `30775` (W) & `30529` (Wh) with NaN sentinel guards.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Flüchtige Wirkleistungsbegrenzung ausschließlich über SunSpec Modell `123` / `704` (kein zyklisches Schreiben auf EEPROM-Parameter).

#### Praktische Rolle & Automatisierung in GEMS
Lokale Modbus-TCP-Einbindung für SMA Data Manager M Gewerbeanlagen (Standard-Unit-ID `2`) über SunSpec oder SMA Modbus mit NaN-Filterung.

---

### 1.42 Solar-Log Base / 300 / 1200 / 2000 Gateway

- **Template-ID**: `solarlog_gateway`
- **Hersteller / Marke**: Solar-Log
- **Unterstützte Hardwaremodelle**: Solar-Log Base 15 / 100 / 2000, 300, 1200, 2000
- **Kommunikationsschnittstelle**: Modbus TCP Port 502, FC04 Input Registers (Slave ID: 1, 32-bit LE word order)

#### Von GEMS Ausgelesene Telemetriedaten
Total Plant AC Power (`3502` W), Daily Yield (`3508` Wh), Total Yield (`3516` Wh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Nur-Lesen-Telemetrie)

#### Praktische Rolle & Automatisierung in GEMS
Lokale Nur-Lesen-SCADA-Integration für bestehende Solar-Log PV-Anlagen mit Little-Endian-32-Bit-Wortreihenfolge auf FC04-Eingangsregistern.

---

### 1.43 Hoymiles HiOne Hybrid Inverter & Storage

- **Template-ID**: `hoymiles_hione`
- **Hersteller / Marke**: Hoymiles
- **Unterstützte Hardwaremodelle**: Hoymiles HiOne Hybrid Series (Experimental)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 / RS485 9600 8N1 (DTS stick)

#### Von GEMS Ausgelesene Telemetriedaten
AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Nur-Lesen-Telemetrie)

#### Praktische Rolle & Automatisierung in GEMS
Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen.

---

### 1.44 Ingeteam INGECON SUN (1Play / 3Play Storage Modbus TCP)

- **Template-ID**: `ingeteam_inverter`
- **Hersteller / Marke**: Ingeteam
- **Unterstützte Hardwaremodelle**: INGECON SUN Storage 1Play / 3Play TL
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV generation (W), battery power (W) & SoC (%), grid active power (W), 3-phase currents/voltages.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Local Modbus telemetry integration for Ingeteam INGECON SUN hybrid and PV inverters into live GEMS site balancing. (`experimentell`).

---

### 1.45 KOSTAL PIKO CI (30 / 50 / 60 / 100 Commercial Modbus TCP)

- **Template-ID**: `kostal_piko_ci`
- **Hersteller / Marke**: KOSTAL
- **Unterstützte Hardwaremodelle**: PIKO CI 30 / 50 / 60 / 100 Commercial PV Inverters
- **Kommunikationsschnittstelle**: Modbus TCP Port 1502 (SunSpec map 40000+, Unit ID: 71)

#### Von GEMS Ausgelesene Telemetriedaten
Commercial PV active power (W), cumulative yield (kWh), and 3-phase AC voltages & currents via SunSpec.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Read-only SunSpec Modbus TCP monitoring for commercial KOSTAL PIKO CI rooftop solar arrays. (`experimentell`).

---

### 1.46 Luxpower LXP-LB Hybrid Inverter (Modbus RTU / TCP)

- **Template-ID**: `luxpower_inverter`
- **Hersteller / Marke**: Luxpower
- **Unterstützte Hardwaremodelle**: LuxpowerTek LXP-LB / SNA / ECO Hybrid Series
- **Kommunikationsschnittstelle**: Modbus RTU 19200 8N1 / TCP Port 502 (Unit ID: 1, FC04)

#### Von GEMS Ausgelesene Telemetriedaten
Solar PV power (W), battery charge/discharge power (W), battery SoC (%), grid power (W), cumulative energy (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Local FC04 input-register telemetry ingestion for Luxpower hybrid solar & battery systems. (`experimentell`).

---

### 1.47 Megarevo R / REVO Hybrid Inverter (Modbus RTU / TCP)

- **Template-ID**: `megarevo_inverter`
- **Hersteller / Marke**: Megarevo
- **Unterstützte Hardwaremodelle**: Megarevo R8K / R10K / R15K / REVO Hybrid Inverters
- **Kommunikationsschnittstelle**: Modbus RTU 9600 8N1 / TCP Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV generation (W), battery power (W) & SoC (%), grid import/export power (W), and cumulative energy (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Local Modbus telemetry monitoring for Megarevo residential and light-commercial hybrid inverters. (`experimentell`).

---

### 1.48 SMA Sunny Boy Wechselrichter

- **Template-ID**: `sma_sunnyboy`
- **Hersteller / Marke**: SMA
- **Unterstützte Hardwaremodelle**: SMA Sunny Boy 1.5 / 2.0 / 2.5 / 3.0 / 3.6 / 4.0 / 5.0 / 6.0 & Smart Energy einphasige String-Wechselrichter
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502, Unit-ID: 3)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), kumulierter Energieertrag (kWh), AC-Phasenströme (A) und Netzspannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Wirkleistungsbegrenzung (W / %) über SMA Modbus-Steuerregister.

#### Praktische Rolle & Automatisierung in GEMS
Lokale PV-Überwachung und Subsekunden-Abregelung für SMA Sunny Boy String-Wechselrichter bei negativen EPEX-Spotpreisen, Nulleinspeisung, §9 EEG und Netzbetreiber-Vorgaben.

---

### 1.49 SMA Sunny Tripower / Smart Energy

- **Template-ID**: `sma_tripower`
- **Hersteller / Marke**: SMA
- **Unterstützte Hardwaremodelle**: SMA Sunny Tripower 3.0–25000TL, STP X, Sunny Tripower CORE1 (STP 50-40 / 50-41, 6-MPPT) und Sunny Tripower Smart Energy Hybrid (5.0 / 6.0 / 8.0 / 10.0 SE)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502, Unit-ID: 3)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wirkleistung (W), Hybrid-Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzaustauschleistung (W), Gesamtertrag (kWh) sowie 3-Phasen-Ströme & Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Wirkleistungsbegrenzung (W / %) und bidirektionale Batterie-Lade-/Entladesollwerte bei Smart Energy Hybridmodellen.

#### Praktische Rolle & Automatisierung in GEMS
Dreiphasige Wohn- und Gewerbeintegration für SMA Sunny Tripower mit Echtzeit-PV-Überschussregelung, Negativpreis-Abregelung, Lastspitzenkappung und dynamischer EPEX-Speicherarbitrage.

---

### 1.50 Solis String-Solarwechselrichter (Primäre Referenz)

- **Template-ID**: `solis_inverter`
- **Hersteller / Marke**: Solis
- **Unterstützte Hardwaremodelle**: Solis S5 / S6 ein- und dreiphasige netzgekoppelte String-Wechselrichter (S5-GR1P, S5-GR3P, S6-GR1P, S6-GR3P)
- **Kommunikationsschnittstelle**: Modbus TCP über LAN / Ginlong Wi-Fi/LAN-Stick oder RS-485 (Standardport: 502 oder 8899, Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV DC- & AC-Wirkleistung (W), kumulierter Gesamtertrag (kWh), 3-Phasen-AC-Ströme (A) und Netzspannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Wirkleistungsabregelungsmodus und -limit (W / % über Holding-Register `3051`–`3052`) mit automatischer sicherer Freigabe.

#### Praktische Rolle & Automatisierung in GEMS
Ausgewiesenes primäres Referenzprofil für Solis String-Wechselrichter: führt subsekundenschnelle Wirkleistungsabregelung bei negativen Spotpreisen, Nulleinspeisung und §9-EEG-Vorgaben aus.

---

### 1.51 Solis Retrofit Wechselrichter (AC-Speicher) (Primäre Referenz)

- **Template-ID**: `solis_retrofit`
- **Hersteller / Marke**: Solis
- **Unterstützte Hardwaremodelle**: Solis RAI-3K-48ES-5G, S6-EA1P3.6K-L, S6-EA1P5K-L AC-gekoppelte Retrofit-Speicherwechselrichter
- **Kommunikationsschnittstelle**: Modbus TCP über LAN / Ginlong-Stick oder RS-485 (Standardport: 502 oder 8899, Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
AC-gekoppelte Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Live-BMS-Lade-/Entladelimits (W), Netzzählerleistung (W) und kumulierte Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Erzwungene Batterie-Lade-/Entladesollwerte (W) und dynamische Betriebsmodussteuerung unter Einhaltung der Live-BMS-Grenzen.

#### Praktische Rolle & Automatisierung in GEMS
Ausgewiesenes primäres Referenzprofil für AC-gekoppelte Retrofit-Wechselrichter: ergänzt bestehende PV-Anlagen um Closed-Loop-Spitzenlastkappung, PV-Überschussspeicherung und EPEX-Arbitrage.

---

### 1.52 GSL Energy All-in-One Hybrid-Wechselrichter & LiFePO4-Speicher (GSL48-5.5K)

- **Template-ID**: `gsl_energy_aio`
- **Hersteller / Marke**: GSL Energy
- **Unterstützte Hardwaremodelle**: GSL Energy GSL48-5.5K-20KWH (5,5 kW / 48 VDC 15S LiFePO4 / 20 kWh Integriertes System), GSL-ESS, GSL-AIO und GSL-H LV Hybrid-Serie
- **Kommunikationsschnittstelle**: RS-485 Modbus RTU (`9600 bps, 8N1`, Unit-ID: `1`) oder Modbus TCP (`Port 502`) über Ethernet-/WLAN-RS-485-DTU

#### Von GEMS Ausgelesene Telemetriedaten
PV-Leistung (W, automatische 1-MPPT / 2-MPPT Anpassung), 15S-48V-LiFePO4-Batteriespannung (V), Lade-/Entladeleistung (W) & Ladezustand (SoC %), AC-Netz-/Wechselrichterspannung (V) & Strom (A), Lastleistung (W), Netzleistung (W) sowie PV-Tagesertrag (kWh) über SRNE V1.7 (`0x0100`–`0x0111`, `0x0212`–`0x021F`, `0xF02F`) mit automatischem GSL-H Deye-1P Telemetrie-Fallback.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Aktive Batterie-Lade-/Entladesteuerung über SRNE-V1.7-Holding-Register (`0xE204` Ausgangspriorität, `0xE20F` Ladequellenpriorität, `0xE205` Max. Netzladestrom in `0,1 A`) mit Schreib-Deduplizierung und automatischer Wiederherstellung der Ausgangswerte.

#### Praktische Rolle & Automatisierung in GEMS
Bindet GSL Energy All-in-One-Speichersysteme lokal und cloud-frei in GEMS-Eigenverbrauch, Spitzenlastkappung und dynamisches EPEX-Laden ein. (`experimentell`).

---

### 1.53 Hopewind Gewerbe- / Utility-String-Wechselrichter (HSHV / HSNV / hopeSun)

- **Template-ID**: `hopewind_inverter`
- **Hersteller / Marke**: Hopewind
- **Unterstützte Hardwaremodelle**: Hopewind HSHV385K-G02 (385 kW 1500 V PLC03/RS-485), HSHV / HSNV Gewerbe- & Utility-String-Wechselrichter, hopeSun-Serie und HopeComBox PLC-Anlagenlogger
- **Kommunikationsschnittstelle**: RS-485 Modbus RTU (`9600 bps, 8N1`, Unit-ID: `1`) oder Modbus TCP (`Port 502`) über HopeComBox / PLC03 oder RS-485-Ethernet-Gateway

#### Von GEMS Ausgelesene Telemetriedaten
PV-DC- & AC-Wirkleistung (W, Hochleistungs-Dekodierung für 385+ kW Geräte), AC-Blindleistung (var), Tages- & Gesamtertrag (kWh) sowie 3-Phasen-Spannungen (V) & Phasenströme (A) über Hopewind Protokoll 0237 (`40532`–`40551`, `40645`–`40647`) mit automatischem Fallback auf `40300`, HopeComBox PLC (`2600`–`2617`) und SunSpec Modell `101–103`.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Wirkleistungsbegrenzung (`40011` Regelmodus + `40013` Leistungsverhältnis `0,01 %` mit sauberer Freigabe) und Blindleistungsregelung (`40002` / `40005`) plus SunSpec-Modell-`123`-Fallback.

#### Praktische Rolle & Automatisierung in GEMS
Ermöglicht lokale Closed-Loop-Überwachung, Negativpreis-Abregelung (§51 EEG), Nulleinspeisung und VNB-Blindleistungsregelung (§9 EEG) für gewerbliche und Utility-Hopewind-PV-Anlagen. (`experimentell`).

---

## 2. Dedizierte Batterie-Energiespeichersysteme (BESS) (38 Geräte)

Dedizierte stationäre Batteriespeicher (BESS) kommunizieren über Modbus TCP/RTU, binäre LAN-Protokolle oder lokale HTTP-REST-Schnittstellen, um Heim- und Gewerbespeicher unabhängig vom PV-Wechselrichter zu überwachen und zu steuern. Sie liefern Echtzeit-Ladezustand (SOC %), Lade-/Entladeleistung und dynamische BMS-Limits für Eigenverbrauchsoptimierung, Spitzenlastkappung und EPEX-Arbitrage.

### 2.1 Siemens Junelight Smart Battery

- **Template-ID**: `siemens_junelight`
- **Hersteller / Marke**: Siemens
- **Unterstützte Hardwaremodelle**: Siemens Junelight Smart Battery Energiespeichersystem (3,3 kWh – 19,8 kWh)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Batterie-Ladezustand (SOC %), Netto-Netzleistungsfluss (W), Interner Batteriestatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Siemens Junelight Smart Battery EMS-Betriebsmodus und erzwungene Lade-/Entladesollwerte (W).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte Einbindung von Siemens Junelight Heimspeichern für PV-Eigenverbrauchsoptimierung, Spitzenlastkappung und günstiges Nachladen.

---

### 2.2 Solarwatt (EnergyManager / MyReserve Matrix)

- **Template-ID**: `solarwatt_storage`
- **Hersteller / Marke**: Solarwatt
- **Unterstützte Hardwaremodelle**: Solarwatt EnergyManager Pro, MyReserve Matrix Batteriespeichersystem
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API (Standardport: 80, JSON-Endpunkt: `/rest/kiwigrid/private/items`)

#### Von GEMS Ausgelesene Telemetriedaten
Batterieleistungsfluss (W), Batterie-SOC (%), Solarerzeugung (W), Netzaustausch (W), Kumulierte Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Lokale Solarwatt EnergyManager / Reserve `/rest/items` Lade-/Entladesteuerung und Telemetrieerfassung.

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte cloudfreie lokale LAN-Integration für Solarwatt EnergyManager Pro und MyReserve / Battery flex Heimspeicher.

---

### 2.3 sonnenBatterie (eco 6 / 8 / 10 / hybrid)

- **Template-ID**: `sonnen_batterie`
- **Hersteller / Marke**: Sonnen
- **Unterstützte Hardwaremodelle**: sonnenBatterie eco 6, eco 8, eco 8.2, eco 10, sonnenBatterie hybrid 9.53
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API v1/v2 (Standardport: 80, JSON-Endpunkt: `/api/v2/status`)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), PV-Solarerzeugung (W), Netzeinspeisung / -bezug (W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Lokale sonnenBatterie API v2 `PUT /api/v2/configurations` (`EM_OperatingMode=1` Manuell / `2` Eigenverbrauch) und `POST /api/v2/setpoint/charge|discharge/{W}`.

#### Praktische Rolle & Automatisierung in GEMS
Vollständige Closed-Loop-Regelung für sonnenBatterie eco 8 / 10 / performance: schaltet bei aktiver Spotarbitrage oder Spitzenlastkappung sauber in den manuellen API-Modus und stellt danach die autonome Eigenverbrauchsregelung wieder her.

---

### 2.4 Duracell Energy Heimspeicher

- **Template-ID**: `duracell_energy`
- **Hersteller / Marke**: Duracell Energy
- **Unterstützte Hardwaremodelle**: Duracell Energy Dura5, DuraCharge und Durai Speichersysteme
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Batterie-Ladezustand (SOC %), Netzleistungsfluss (W), Wechselrichter-AC-Leistung (W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Schreibgeschützte Telemetrie).

#### Praktische Rolle & Automatisierung in GEMS
Überwacht SOC und Leistungsaustausch von Duracell-Heimspeichern für Standort-Lastmanagement und PV-Überschussladen.

---

### 2.5 Dyness Batteriespeichersystem

- **Template-ID**: `dyness_battery`
- **Hersteller / Marke**: Dyness
- **Unterstützte Hardwaremodelle**: Dyness Tower, Powerbox F, DL5.0C und A48100 Lithium-Heimspeicher
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über Gateway / Wechselrichter-BMS-Port (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Batterie-Ladezustand (SOC %), Gesamtspannung (V), Strom (A), Zelltemperaturen (°C).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dyness Tower / Powerbox / Junior Box Modbus-EMS-Betriebsmodus und Lade-/Entlade-Leistungsgrenzen (W).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte BMS- & PCS-Speicherintegration für Dyness HV-/NV-Batterietürme mit Closed-Loop-Lade-/Entladesteuerung.

---

### 2.6 Elecnova Gewerbe- & Industrie-BESS

- **Template-ID**: `elecnova_bess`
- **Hersteller / Marke**: Elecnova
- **Unterstützte Hardwaremodelle**: Elecnova ECO Serie Gewerbe- & Industrie-Outdoor-Schrankspeicher (51 kW – 500 kW)
- **Kommunikationsschnittstelle**: Modbus TCP über Industrie-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Wirkleistung (W), Batterie-Ladezustand (SOC %), Netzaustauschleistung (W), Kumulierte Lade-/Entladeenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Schreibgeschützte Telemetrie).

#### Praktische Rolle & Automatisierung in GEMS
Überwacht Leistungsfluss, Ladezustand (SOC) und kumulierte Energie gewerblicher BESS-Anlagen im Live-Dashboard.

---

### 2.7 Goneo Heimspeichersystem

- **Template-ID**: `goneo_storage`
- **Hersteller / Marke**: Goneo
- **Unterstützte Hardwaremodelle**: Goneo All-in-One Heimspeichersysteme
- **Kommunikationsschnittstelle**: Modbus TCP / RTU über WLAN-/Ethernet-Modul (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzleistungsfluss (W), Gesamtenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Schreibgeschützte Telemetrie).

#### Praktische Rolle & Automatisierung in GEMS
Erfasst SOC und Leistungsaustausch von Heimspeichern für koordiniertes Wallbox- und Relais-Lastmanagement.

---

### 2.8 Mastervolt MLI Ultra / Combi CZone

- **Template-ID**: `mastervolt_storage`
- **Hersteller / Marke**: Mastervolt
- **Unterstützte Hardwaremodelle**: Mastervolt MLI Ultra Lithium-Ionen-Serie, Mass Combi Ultra, CZone Modbus-Bridge
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über CZone-Bridge / MasterBus-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterieleistung (W), Batterie-SOC (%), Wechselrichter-AC-Ausgangsleistung (W), DC-Busspannung (V), Batteriestrom (A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Schreibgeschützte Telemetrie).

#### Praktische Rolle & Automatisierung in GEMS
Telemetrieüberwachung für autarke, maritime und stationäre Mastervolt- / CZone-Batteriesysteme.

---

### 2.9 Power Sonic Gewerbe-Energiespeicher (C&I)

- **Template-ID**: `powersonic_bess`
- **Hersteller / Marke**: Power Sonic
- **Unterstützte Hardwaremodelle**: Power Sonic PS-C&I und PowerBlock Gewerbe- & Industrie-BESS
- **Kommunikationsschnittstelle**: Modbus TCP über BMS-/PCS-Controller (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Wirkleistung (W), Batterie-Ladezustand (SOC %), Netzleistungsfluss (W), Fehlerstatusregister.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Schreibgeschützte Telemetrie).

#### Praktische Rolle & Automatisierung in GEMS
Überwacht Leistungsflüsse und Ladezustand gewerblicher BESS-Systeme im GEMS Live-Dashboard.

---

### 2.10 Poweroad Wohngebäude- & Gewerbespeicher

- **Template-ID**: `poweroad_storage`
- **Hersteller / Marke**: Poweroad
- **Unterstützte Hardwaremodelle**: Poweroad ERA, Centauri und H-ES Wohngebäude- & Gewerbe-Energiespeicher
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterieleistung (W), Batterie-Ladezustand (SOC %), Netzfluss (W), Kumulierte Lade-/Entladeenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Schreibgeschützte Telemetrie).

#### Praktische Rolle & Automatisierung in GEMS
Überwacht die Telemetrie privater und kleingewerblicher Poweroad-Batteriespeichersysteme.

---

### 2.11 Pylontech Batteriespeicher (US / Force)

- **Template-ID**: `pylontech_storage`
- **Hersteller / Marke**: Pylontech
- **Unterstützte Hardwaremodelle**: Pylontech US2000, US3000, US5000, Force-H1, Force-H2 und Pelio Baureihen
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über Wechselrichter-Gateway oder SC0500/SC1000 Controller (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Ladezustand (SOC %), Packspannung (V), Packstrom (A), SOH (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Pylontech US2000/US3000/US5000 & Force-H1/H2 BMS/EMS Lade- und Entladesollwerte über Modbus TCP/RTU.

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte Closed-Loop-Telemetrie und Leistungssteuerung für stationäre Niedervolt- und Hochvolt-Batterieracks von Pylontech.

---

### 2.12 Socomec SUNSYS C-System / HES BESS

- **Template-ID**: `socomec_bess`
- **Hersteller / Marke**: Socomec
- **Unterstützte Hardwaremodelle**: Socomec SUNSYS C-System und SUNSYS HES L / XL Industrie-Energiespeichersysteme
- **Kommunikationsschnittstelle**: Modbus TCP über Diris Digiware / BESS-Controller (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Wirkleistung (W), Batterie-SOC (%), Live-BMS max. Lade-/Entladelimits (`0xC008`–`0xC009` W), Netzwirkleistungsfluss (W), Kumulierte Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Socomec SUNSYS PCS Remote-Wirkleistungssteuerung (`0xC100` Modus, `0xC101`–`0xC102` S32 0,1-kW-Sollwert, `0xC103=300s` Hardware-Watchdog) mit SunSpec Modell 124 Fallback.

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte gewerbliche & industrielle BESS-Steuerung für Socomec SUNSYS HES L/XL und PCS+: industrielle Spitzenlastkappung, Netzanschlussschutz und EPEX-Spotarbitrage.

---

### 2.13 Sunwoda AtSmart Energiespeicher

- **Template-ID**: `sunwoda_energy`
- **Hersteller / Marke**: Sunwoda Energy
- **Unterstützte Hardwaremodelle**: Sunwoda AtSmart Heimspeicher und Noah Gewerbe-BESS
- **Kommunikationsschnittstelle**: Modbus TCP über BMS-Kommunikationshub (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Batterie-Ladezustand (SOC %), Netzleistungsfluss (W), Temperatur (°C).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Schreibgeschützte Telemetrie).

#### Praktische Rolle & Automatisierung in GEMS
Überwacht Ladezustand und Leistungsaustausch von Sunwoda-Speichersystemen im GEMS Live-Dashboard.

---

### 2.14 Sessy Smart Battery (AC-Heimspeicher)

- **Template-ID**: `sessy_battery`
- **Hersteller / Marke**: Sessy
- **Unterstützte Hardwaremodelle**: Sessy 5 kWh Modularer AC-gekoppelter Retrofit-Heimspeicher
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API mit Basic Auth (`/api/v1/power/status`, `/api/v1/power/active_strategy`, `/api/v1/power/setpoint`)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Ladezustand (SOC %), Eingespeiste Energie (kWh), Effektivspannungen (V) & Ströme (A) je Phase.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Strategiewahl (`POWER_STRATEGY_API` vs. `POWER_STRATEGY_NOM`) und vorzeichenbehafteter Watt-Sollwert (`-W` Laden / `+W` Entladen).

#### Praktische Rolle & Automatisierung in GEMS
Cloudfreie lokale Steuerung von AC-Retrofit-Speichern des Typs Sessy für PV-Eigenverbrauch, Spitzenlastkappung und EPEX-Spotmarkt-Arbitrage.

---

### 2.15 Tesla Powerwall 2 / 3 & Backup Gateway (Lokales HTTPS)

- **Template-ID**: `tesla_powerwall`
- **Hersteller / Marke**: Tesla Energy
- **Unterstützte Hardwaremodelle**: Tesla Powerwall 2, Powerwall+, Powerwall 3 & Backup Gateway 2 (Stationärer Heimspeicher)
- **Kommunikationsschnittstelle**: Lokale HTTPS-Gateway-API (`POST /api/login/Basic`, `GET /api/meters/aggregates`, `GET /api/system_status/soe`)

#### Von GEMS Ausgelesene Telemetriedaten
Batterieleistung (W), Nutzbarer Ladezustand (SOC %), Standort-Netzleistung (W), Solarleistung (W), Kumulierte Energie (kWh), 3-phasige Standortströme & Spannung.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Lokale Gateway-Firmware ab v23+ erzwingt lokal schreibgeschützte Telemetrie).

#### Praktische Rolle & Automatisierung in GEMS
Schnelle lokale HTTPS-Erfassung der Powerwall-Netz-, Solar- und Speicherflüsse zur Steuerung von PV-Überschussladen und Lastspitzenschutz.

---

### 2.16 VARTA pulse / neo / element Heimspeicher

- **Template-ID**: `varta_storage`
- **Hersteller / Marke**: VARTA
- **Unterstützte Hardwaremodelle**: VARTA pulse, VARTA pulse neo, VARTA element, VARTA element backup, VARTA link
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Unit-ID: 255, Holding-Register `1066`–`1102` & `2065`–`2066`)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Kumulierte Ladeenergie (kWh), Netzsensorleistung (W), Leistung des gekoppelten PV-Sensors (W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
VARTA EMS-Wirkleistungssteuerung (`2065` Befehl: Laden/Entladen/Auto, `2066` Leistung W; Fallback `1074`).

#### Praktische Rolle & Automatisierung in GEMS
Lokale Modbus-TCP-Regelung im geschlossenen Regelkreis für AC-gekoppelte deutsche VARTA-Heimspeicher: automatisiert günstiges Spotmarkt-Laden und Lastspitzenkappung.

---

### 2.17 Zendure SolarFlow AC / Hyper 2000

- **Template-ID**: `zendure_solarflow`
- **Hersteller / Marke**: Zendure
- **Unterstützte Hardwaremodelle**: Zendure Hyper 2000, SolarFlow 800, SolarFlow AB1000/AB2000, SolarFlow 2400 AC
- **Kommunikationsschnittstelle**: Lokale HTTP JSON-API (`GET /properties/report`, `POST /properties/write`)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Eingangsleistung (W), Batteriepack Lade- & Entladeleistung (W), Ladezustand (`electricLevel` %).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Smart-AC-Modus (`acMode` Laden/Entladen) und stufenlose `inputLimit` / `outputLimit` Watt-Sollwerte (`0–2400 W`).

#### Praktische Rolle & Automatisierung in GEMS
100 % lokale cloudfreie Steuerung für steckerfertige und AC-gekoppelte Zendure-Speicher: nimmt PV-Überschuss auf und deckt abendliche Haushaltslastspitzen ab.

---

### 2.18 Sinexcel PWS Bidirektionaler PCS / Gewerbe-BESS

- **Template-ID**: `sinexcel_bess`
- **Hersteller / Marke**: Sinexcel
- **Unterstützte Hardwaremodelle**: Sinexcel PWS1-30K / 50K / 100K / 250K / 500K / 630K Bidirektionale PCS & Gewerbe-BESS-Racks
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Standardport: 502 / Unit-ID: 1, Holding `100`–`113` & `600`–`610`)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Wirkleistung (`106` 0,1 kW), Batterie-SOC (`109` 0,1 %), Kumulierte Entladeenergie (`110`–`111` 0,1 kWh), Live-BMS max. Lade-/Entladelimits (`112`–`113` 0,1 kW), 3-phasige Spannungen & Ströme.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Remote-PCS Start/Standby (`600`), Konstantleistungs-PQ-Modus (`601`), vorzeichenbehafteter Wirkleistungssollwert (`602` S16 0,1 kW) und 60-Sekunden-Fail-Safe-Watchdog (`610`).

#### Praktische Rolle & Automatisierung in GEMS
Industrielle Closed-Loop-Gewerbespeichersteuerung für Sinexcel PWS Wechselrichter: automatisiert Hochleistungs-Spitzenlastkappung, Trafoschutz und Day-Ahead-Spotarbitrage.

---

### 2.19 Benutzerdefinierter Modbus-Batteriespeicher (UI-Registerprofil)

- **Template-ID**: `custom_modbus_battery`
- **Hersteller / Marke**: Custom Modbus
- **Unterstützte Hardwaremodelle**: Jeder stationäre Modbus TCP oder RS-485 RTU Heimspeicher, PCS oder BMS-Gateway über den zertifizierten UI-Registerprofil-Editor
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Konfigurierbarer Port oder `/dev/serial/by-id/*` Bus, Unit-ID, `FC03`/`FC04` Lesen & optional `FC06`/`FC16` Schreiben)

#### Von GEMS Ausgelesene Telemetriedaten
UI-zugeordnete Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Live-BMS max. Lade-/Entladelimits (W), Kumulierte Energie (kWh) sowie 3-phasige Spannungen & Ströme.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Optionale vorzeichenbehaftete oder getrennte Batterie-Leistungssollwerte (`battery_power_w`, `battery_charge_w`, `battery_discharge_w`), Min/Max-Sicherheitsgrenzen, Watchdog-Heartbeat und Eigenverbrauchs-Fallback.

#### Praktische Rolle & Automatisierung in GEMS
Integriert kundenspezifische private und gewerbliche Modbus-BESS-Anlagen ohne Programmieraufwand in die dynamische 24-Stunden-Arbitrage, Spitzenlastkappung und Negativpreis-Solaraufnahme.

---

### 2.20 RCT Power Storage DC / AC

- **Template-ID**: `rct_power`
- **Hersteller / Marke**: RCT Power
- **Unterstützte Hardwaremodelle**: RCT Power Storage DC (4.0 / 6.0 / 8.0 / 10.0) & RCT Power Storage AC (4.0 / 6.0) Hybrid-Speichersysteme
- **Kommunikationsschnittstelle**: Lokales HTTP / TCP-Seriell-Binärprotokoll — Standardport: 8899, `0x2B` Byte-Stuffed Frame-Protokoll mit CRC16-CCITT

#### Von GEMS Ausgelesene Telemetriedaten
Dual-MPPT PV-Erzeugungsleistung (OIDs `0xB5317B78` & `0xAA9AA253` Float32 W), Batterie-Lade-/Entladeleistung (OID `0x400F015B` W), Netzwirkleistung (OID `0x91617C58` W), Batterie-Ladezustand (OID `0x959930BF` SOC %).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Externer EMS-Batterieleistungs-Offset-Sollwert (OID `0xBD008E29` Float32 W für erzwungenes Laden / Entladen) und proportionales PV-Einspeisebegrenzungsverhältnis (OID `0x54B4684E` `0,0–1,0`).

#### Praktische Rolle & Automatisierung in GEMS
100 % cloudfreie lokale TCP-Port-8899-Steuerung für deutsche RCT Power Storage DC und Storage AC Systeme: orchestriert dynamische EPEX-Spotarbitrage, Spitzenlastkappung und PV-Abregelung gemäß Solarspitzengesetz.

---

### 2.21 SENEC.Home V2.1 / V3 / P4

- **Template-ID**: `senec_home`
- **Hersteller / Marke**: SENEC
- **Unterstützte Hardwaremodelle**: SENEC.Home V2.1, SENEC.Home V3 hybrid, SENEC.Home V3 hybrid duo und SENEC.Home P4 Energiespeichersysteme
- **Kommunikationsschnittstelle**: Lokale HTTPS / HTTP `lala.cgi` JSON-API — Standardport: 80 / 443, typisierte Hex-IEEE754-Dekodierung (`fl_`, `u8_`, `i32_`) für `ENERGY` & `PM1OBJ1`

#### Von GEMS Ausgelesene Telemetriedaten
PV-Wechselrichterleistung (`ENERGY.GUI_INVERTER_POWER` W), Batterie-Lade-/Entladeleistung (`ENERGY.GUI_BAT_DATA_POWER` W), Netto-Netzbezug/-einspeisung (`ENERGY.GUI_GRID_POW` W), Batterie-Ladezustand (`ENERGY.GUI_BAT_DATA_FUEL_CHARGE` %), EnfluRi 3-Phasen-Spannungen & richtungsabhängige Ströme (`PM1OBJ1.U_AC`, `I_AC`, `P_AC`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Lokale `POST /lala.cgi` Batterie-Lade- & Entladesteuerung (`ENERGY.SAFE_CHARGE_FORCE` & `ENERGY.SAFE_CHARGE_PROHIBIT`) für Schwachlast-Spotladung und Spitzenlastkappung.

#### Praktische Rolle & Automatisierung in GEMS
Cloudfreie lokale LAN-Integration für deutsche SENEC.Home Heimspeicher: dekodiert im Sekundentakt Float32-Hex-IEEE754-Telemetrie für §14a-EnWG-PV-Überschussladen, Spitzenlastkappung und dynamische EPEX-Tarifarbitrage.

---

### 2.22 Pixii PowerShaper BESS (SunSpec TCP)

- **Template-ID**: `pixii_powershaper`
- **Hersteller / Marke**: Pixii
- **Unterstützte Hardwaremodelle**: Pixii PowerShaper / PowerShaper2 C&I Cabinets
- **Kommunikationsschnittstelle**: Modbus TCP Port 502, SunSpec (Base 40000, Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
SunSpec Model `101–103` / `701` AC Charge/Discharge Power (W), Lifetime Energy (kWh), Phase V/I, Model `124` SOC (%) & Dynamic `WChaMax` Limits (W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Watchdog-gesicherte SunSpec Modell `124` Lade-/Entladesteuerung (300 s Rückfallzeit, dedupliziert mit 120 s Refresh, sicherer Rückfall auf `StorCtl_Mod = 0`).

#### Praktische Rolle & Automatisierung in GEMS
Lokales SunSpec-TCP-Monitoring, dynamische Leistungsgrenzen, Peak Shaving und dynamische Tarif-Arbitrage für modulare Pixii PowerShaper Gewerbespeicher.

---

### 2.23 Tesvolt TS / TPS / E-Series Commercial BESS

- **Template-ID**: `tesvolt_bess`
- **Hersteller / Marke**: Tesvolt
- **Unterstützte Hardwaremodelle**: Tesvolt TS / TPS / TS-I / E-Series (Experimental)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Default Unit ID: 3)

#### Von GEMS Ausgelesene Telemetriedaten
SunSpec Model `101–103` / `701` + `124` SOC (%), with fallback to SMA Modbus storage registers (`31393`/`31395` W, `30775` W, `30845` %, `30529` Wh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Nur-Lesen-Telemetrie)

#### Praktische Rolle & Automatisierung in GEMS
Experimentelles lokales Nur-Lesen-Modbus-TCP-Monitoring (SunSpec 101–103 / 701 + 124 mit Fallback auf SMA-Speicherregister; Standard-Unit-ID `3`). Schreibbefehle bleiben bis zur APU-Validierung deaktiviert.

---

### 2.24 Kehua Tech iStoragE / BCS Commercial BESS

- **Template-ID**: `kehua_bess`
- **Hersteller / Marke**: Kehua
- **Unterstützte Hardwaremodelle**: Kehua iStoragE / BCS C&I Series (Experimental)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 / RS485 9600 8N1

#### Von GEMS Ausgelesene Telemetriedaten
AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Nur-Lesen-Telemetrie)

#### Praktische Rolle & Automatisierung in GEMS
Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen.

---

### 2.25 ATESS HPS / PCS Commercial BESS

- **Template-ID**: `atess_bess`
- **Hersteller / Marke**: ATESS
- **Unterstützte Hardwaremodelle**: ATESS HPS / PCS Commercial Series (Experimental)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 / RS485 9600 8N1

#### Von GEMS Ausgelesene Telemetriedaten
AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Nur-Lesen-Telemetrie)

#### Praktische Rolle & Automatisierung in GEMS
Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen.

---

### 2.26 Octave Energy Commercial BESS

- **Template-ID**: `octave_bess`
- **Hersteller / Marke**: Octave Energy
- **Unterstützte Hardwaremodelle**: Octave Energy Circular, One, One Plus C&I Storage Systems (Experimental)
- **Kommunikationsschnittstelle**: Modbus TCP Port 5021 (3 s empfohlen)

#### Von GEMS Ausgelesene Telemetriedaten
AC-Wirkleistung (W), Batterie-SoC (%), dynamische Lade-/Entladegrenzen (W), BMS-Status über SunSpec Modell 65301; optionale Netzleistung (W) über Modell 65303

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Wirkleistungssollwert (Laden / Entladen / Hold), Blindleistungssollwert (VAr), Rückkehr in Standardbetrieb, 10-s-Watchdog-Refresh

#### Praktische Rolle & Automatisierung in GEMS
Umgesetzt gemäß offizieller Octave SunSpec-Spezifikation Modell 65301 (Octave Circular, One, One Plus) auf TCP-Port 5021 mit automatischer 10-s-Watchdog-Aktualisierung, dynamischer BMS-Leistungsbegrenzung und sicherem Rückfall in den Standardmodus beim Herunterfahren. Bleibt bis zur Live-Hardwareprüfung im Status `experimental`.

---

### 2.27 iWell Cube / Mega Commercial BESS

- **Template-ID**: `iwell_bess`
- **Hersteller / Marke**: iWell
- **Unterstützte Hardwaremodelle**: iWell Cube / Mega Commercial ESS (Experimental)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502

#### Von GEMS Ausgelesene Telemetriedaten
AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Nur-Lesen-Telemetrie)

#### Praktische Rolle & Automatisierung in GEMS
Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen.

---

### 2.28 Hoymiles HoyUltra Commercial ESS

- **Template-ID**: `hoymiles_hoyultra`
- **Hersteller / Marke**: Hoymiles
- **Unterstützte Hardwaremodelle**: Hoymiles HoyUltra C&I Cabinet (Experimental)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 / RS485 9600 8N1

#### Von GEMS Ausgelesene Telemetriedaten
AC-Wirkleistung (W), kumulierte Energie (kWh), Batterie-SoC (%) bei aktiviertem SunSpec Modell 101–103 / 701 + 124

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Nur-Lesen-Telemetrie)

#### Praktische Rolle & Automatisierung in GEMS
Experimentelle lokale Nur-Lesen-Modbus-Überwachung (ohne Schreibbefehle). Liest Messwerte sofort aus, sofern SunSpec Modbus aktiv ist; für projektspezifische Registerkarten ein benutzerdefiniertes Modbus-Profil nutzen.

---

### 2.29 Atmoce M-Gateway / M-ELV AC-Speicher & Mikrowechselrichter

- **Template-ID**: `atmoce_bess`
- **Hersteller / Marke**: Atmoce
- **Unterstützte Hardwaremodelle**: Atmoce MC100, MC100-T, MG100 Gateway, SCU, M-ELV AC Battery & Microinverter (Modbus TCP v1.6)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Standard-Unit-ID: 1, Big-Endian Holding-Reg. `60027`–`60322`)

#### Von GEMS Ausgelesene Telemetriedaten
PV-Leistung (`60069` U32 W), Batterieleistung (`60071` I32 W), Optionale Netzleistung (`60073` I32 W), Batterie-SoC (`60095` %), Kumulierte Entladeenergie (`60172` U64 `0,01 kWh`, Fallback PV `60160`), Dynamische Lade-/Entladegrenzen (`60200`/`60202` U32 `10 W`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Fernsteuermodus (`60301`: `0` lokal, `1` extern), Batterie Lade-/Entlade-/Hold-Sollwert (`60316` I32 W) und PV-Wirkleistungsbegrenzung (`60322` U32 W, `0xFFFFFFFF` unbegrenzt). Stellt lokalen Betrieb beim Beenden wieder her.

#### Praktische Rolle & Automatisierung in GEMS
Lokale Modbus-TCP-Steuerung für AC-gekoppelte Atmoce-Speicher und Mikrowechselrichter (`experimentell`, Live-Hardwaretest ausstehend).

---

### 2.30 EcoFlow PowerOcean (Modbus TCP)

- **Template-ID**: `ecoflow_powerocean`
- **Hersteller / Marke**: EcoFlow
- **Unterstützte Hardwaremodelle**: EcoFlow PowerOcean 3-Phase Hybrid & DC Fit Storage
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
PV generation (W), battery power (W), battery SoC (%), grid active power (W), 3-phase currents/voltages.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
EMS battery charge/discharge power setpoints and active PV export curtailment.

#### Praktische Rolle & Automatisierung in GEMS
Closed-loop residential PowerOcean storage dispatch for peak shaving, self-consumption, and dynamic tariff arbitrage. (`experimentell`).

---

### 2.31 BLUETTI EnergyPro 2000 / Balco 260 & 500 (Modbus TCP)

- **Template-ID**: `bluetti_storage`
- **Hersteller / Marke**: BLUETTI
- **Unterstützte Hardwaremodelle**: BLUETTI EnergyPro 2000 / EP600 / EP760 / Balco Storage
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Battery power (W), battery SoC (%), PV input power (W), and grid exchange power (W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Local zero-cloud telemetry ingestion for BLUETTI residential and balcony energy storage units. (`experimentell`).

---

### 2.32 Ferroamp EnergyHub & EnergyBank (Modbus TCP)

- **Template-ID**: `ferroamp_energyhub`
- **Hersteller / Marke**: Ferroamp
- **Unterstützte Hardwaremodelle**: Ferroamp EnergyHub Wall / XL & EnergyBank DC Nanogrid
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
DC nanogrid solar PV power (W), battery power (W), SoC (%), 3-phase grid active power & currents.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Bidirectional battery charge/discharge power dispatch and active power limit control.

#### Praktische Rolle & Automatisierung in GEMS
Closed-loop Ferroamp DC nanogrid storage peak shaving, phase balancing, and dynamic spot-price optimization. (`experimentell`).

---

### 2.33 JK BMS (Jikong RS-485 Modbus V1.1)

- **Template-ID**: `jk_bms`
- **Hersteller / Marke**: JK BMS
- **Unterstützte Hardwaremodelle**: JK-PB / Jikong Inverter BMS (RS-485 Modbus V1.1)
- **Kommunikationsschnittstelle**: Modbus RTU 115200/9600 8N1 or TCP gateway Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Pack voltage (V), pack current (A), calculated battery power (W), and pack SoC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Direct local BMS telemetry monitoring for Jikong LiFePO4 battery packs without cloud dependency. (`experimentell`).

---

### 2.34 Seplos BMS 3.0 (BMS48100 / BMS48200 RS-485)

- **Template-ID**: `seplos_bms`
- **Hersteller / Marke**: Seplos
- **Unterstützte Hardwaremodelle**: Seplos V3 48V LiFePO4 Rack BMS (100A / 200A)
- **Kommunikationsschnittstelle**: Modbus RTU 19200 8N1 or TCP gateway Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Pack voltage (V), pack current (A), computed battery power (W), and battery SoC (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Local RS-485 Modbus telemetry for Seplos V3 rack battery banks in hybrid installations. (`experimentell`).

---

### 2.35 PACE BMS Rack Battery (RS-485 Modbus)

- **Template-ID**: `pace_bms`
- **Hersteller / Marke**: PACE
- **Unterstützte Hardwaremodelle**: PACE 48V LiFePO4 Rack BMS (Pylontech-class OEM packs)
- **Kommunikationsschnittstelle**: Modbus RTU 9600 8N1 or TCP gateway Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Pack voltage (V), pack current (A), battery power (W), and state of charge (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Direct RS-485 Modbus battery pack monitoring for PACE BMS rack storage modules. (`experimentell`).

---

### 2.36 Felicity Solar LiFePO4 (FLB48 / LPBF48 RS-485)

- **Template-ID**: `felicity_battery`
- **Hersteller / Marke**: Felicity Solar
- **Unterstützte Hardwaremodelle**: Felicity Solar LPBF48 / FLB48 / LUX-E LiFePO4 Batteries
- **Kommunikationsschnittstelle**: Modbus RTU 9600 8N1 or TCP gateway Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Battery pack voltage (V), current (A), active power (W), and state of charge (%).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Local RS-485 telemetry ingestion for Felicity Solar LiFePO4 residential and commercial packs. (`experimentell`).

---

### 2.37 SMA Sunny Boy Storage

- **Template-ID**: `sma_storage`
- **Hersteller / Marke**: SMA
- **Unterstützte Hardwaremodelle**: SMA Sunny Boy Storage 2.5 / 3.7 / 5.0 / 6.0 AC-gekoppelte Batteriewechselrichter
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502, Unit-ID: 3)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Netzaustauschleistung (W), kumulierte Energie (kWh) sowie AC-Ströme & Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Bidirektionale Batterie-Lade-/Entladesollwerte (W) und Rückkehr in den Eigenverbrauchsmodus über SMA Modbus-Register.

#### Praktische Rolle & Automatisierung in GEMS
Closed-Loop-AC-Speichersteuerung für SMA Sunny Boy Storage: kappt Lastspitzen, speichert PV-Überschuss ein und führt dynamische EPEX Day-Ahead-Arbitrage aus.

---

### 2.38 Solis Retrofit Speichersystem (Primäre Referenz)

- **Template-ID**: `solis_retrofit_battery`
- **Hersteller / Marke**: Solis
- **Unterstützte Hardwaremodelle**: Solis RAI-3K-48ES-5G & S6-EA1P AC-gekoppelte Nachrüst-Batteriespeichersysteme
- **Kommunikationsschnittstelle**: Modbus TCP über LAN / Ginlong-Stick oder RS-485 (Standardport: 502 oder 8899, Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Batterie-Lade-/Entladeleistung (W), Batterie-SOC (%), Live-BMS-Lade-/Entladelimits (W), Netzzählerleistung (W) und kumulierte Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Erzwungene Batterie-Lade-/Entladesollwerte (W) und Mindestreserve-Schutz innerhalb der Live-BMS-Grenzen.

#### Praktische Rolle & Automatisierung in GEMS
Ausgewiesenes primäres Referenzprofil für dedizierte AC-gekoppelte Solis-Nachrüstspeicher mit Subsekunden-Spitzenlastkappung, Eigenverbrauchsoptimierung und dynamischer Spotpreis-Arbitrage.

---

## 3. Elektrofahrzeug-(EV)-Ladestationen & Wallboxen (79 Geräte)

EV-Ladestationen werden über **Modbus TCP/RTU-Feldbus (empfohlene Referenzanbindung)**, den **integrierten lokalen OCPP-1.6-J-WebSocket-Server** oder **lokale HTTP-REST-APIs** eingebunden. Sie unterstützen subsekundenschnelle Ladestrommodulation (6 A bis 32 A in 0,1-A- oder 1-A-Schritten), automatische 1-/3-Phasen-Umschaltung (1,4 kW bis 22 kW auf geeigneter Hardware), PV-Überschussladen, §14a-EnWG-Dimmung, VDE-AR-N-4105-Schieflastschutz und Hauptsicherungsschutz — bei voller Koexistenz mit externen CPO-Abrechnungsplattformen.

### 3.1 ABB Wallbox

- **Template-ID**: `abb_charger`
- **Hersteller / Marke**: ABB
- **Unterstützte Hardwaremodelle**: ABB Terra AC Wallbox (Baureihen TAC-W7, TAC-W11, TAC-W22)
- **Kommunikationsschnittstelle**: Modbus TCP über Ethernet / WLAN (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W, Reg. `0x401C`), Kumulierte Sitzungsenergie (kWh, Reg. `0x401E`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestromregelung (Ampere, Reg. `0x4100`, 6 A bis 32 A in 1-mA-Schritten).

#### Praktische Rolle & Automatisierung in GEMS
Subsekundenschnelle Stromregelung über Modbus TCP: moduliert den Ladestrom dynamisch nach PV-Überschuss (Eco-Modus), drosselt sofort bei Netzengpässen oder §14a-EnWG-Dimmung und koexistiert unterbrechungsfrei mit externen CPO-Abrechnungsplattformen.

---

### 3.2 ABL eM4 Single/Twin (SBCx)

- **Template-ID**: `abl_em4_charger`
- **Hersteller / Marke**: ABL
- **Unterstützte Hardwaremodelle**: ABL Wallbox eM4 Single & eM4 Twin (mit internem SBCx-Controller)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Unit-ID: 255 oder 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W, Reg. `0x300D`), Gesamtenergie (kWh, Reg. `0x300F`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestromregelung (Ampere, Reg. `0x3001`, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Direkte lokale Modbus-Steuerung für Einzel- und Doppelladepunkte von ABL: passt Ladeströme exakt an PV-Dachüberschuss und Netzanschlussgrenzen an, ohne die Dienstwagenabrechnung zu unterbrechen.

---

### 3.3 ABL eMH1 / eMH2 / eMH3

- **Template-ID**: `abl_emh_charger`
- **Hersteller / Marke**: ABL
- **Unterstützte Hardwaremodelle**: ABL Wallbox eMH1, eMH2, eMH3 Serien (mit RS485-zu-Ethernet-Bridge)
- **Kommunikationsschnittstelle**: Modbus RTU über TCP-Bridge (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Sitzungsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Ladestromregelung (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Bindet bestehende und aktuelle deutsche ABL eMH-Wallboxen ein und ermöglicht automatisches PV-Überschussladen sowie Spitzenlastkappung.

---

### 3.4 AUTEL AC MaxiCharger

- **Template-ID**: `autel_charger`
- **Hersteller / Marke**: AUTEL
- **Unterstützte Hardwaremodelle**: Autel MaxiCharger AC Compact / MaxiCharger AC Wallbox (7,4 kW, 11 kW, 22 kW)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887, `ws://<EMS-IP>:8887/<ChargePointID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Sitzungsenergie (kWh), Fahrzeugverbindungsstatus, 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Autonomes Heimladen über lokales OCPP: passt die Ladegeschwindigkeit dem PV-Überschuss an und pausiert während teurer Spitzenpreiszeiten.

---

### 3.5 Alfen NG9xx

- **Template-ID**: `alfen_charger`
- **Hersteller / Marke**: Alfen
- **Unterstützte Hardwaremodelle**: Alfen NG9xx — Eve Single Pro-line, Eve Single S-line, Eve Double Pro-line (Direktes Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP / Active Load Balancing Lizenz (Standardport: 502 / Slave-ID: 1; erkennt automatisch Ladepunkt 2 auf Unit-ID 2 bei Alfen Eve Double Pro-line, oder konfigurieren Sie Ladepunkt 2 separat als Unit-ID 2 für unabhängige Fleet-Ladepunkte)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Gesamtenergie (kWh), Ladeströme je Phase (A) sowie Live-Status und Leistung je Ladepunkt bei Eve Double-Stationen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Modbus-Slave Maximalstrom (`1210` IEEE-754 Float32 A mit Stations-Watchdog), Schütz-Phasenumschaltung (`1215`: `1` = 1-phasig, `3` = 3-phasig) und getrennte Modussteuerung je Ladepunkt auf Eve Double.

#### Praktische Rolle & Automatisierung in GEMS
Bevorzugte Modbus-TCP-Integration für Alfen Eve Single & Double Pro-line: automatische 2-Kanal-Erkennung auf Eve Double, subsekundenschnelle PV-Überschussführung, Hauptsicherungsschutz und automatische 1P/3P-Umschaltung.

---

### 3.6 Alpitronic Hypercharger

- **Template-ID**: `alpitronic_charger`
- **Hersteller / Marke**: Alpitronic
- **Unterstützte Hardwaremodelle**: Alpitronic Hypercharger HYC50, HYC150, HYC300, HYC400 DC-Schnellladesäulen
- **Kommunikationsschnittstelle**: Modbus TCP / OCPP 1.6-J (Standardport: 502 oder 8887 / Unit-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive DC-Ladeleistung (kW/W), Kumulierte abgegebene Energie (kWh), Ladepunktstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamisches Ladeleistungslimit (kW- / Ampere-Sollwerte).

#### Praktische Rolle & Automatisierung in GEMS
Begrenzt dynamisch die DC-Schnellladeleistung zur strikten Einhaltung der Netzanschlusskapazität und Vermeidung teurer Leistungsspitzen.

---

### 3.7 BMW i Wallbox (Connect/Pro)

- **Template-ID**: `bmw_charger`
- **Hersteller / Marke**: BMW
- **Unterstützte Hardwaremodelle**: BMW i Wallbox Connect, BMW i Wallbox Pro (Modbus TCP / UDP)
- **Kommunikationsschnittstelle**: Modbus TCP über LAN (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Sitzungsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamischer Stromsollwert (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Lokale LAN-Stromregelung: koordiniert den Ladevorgang mit eigener PV-Erzeugung und günstigen EPEX-Niedrigtarifstunden.

---

### 3.8 Bender Ladecontroller

- **Template-ID**: `bender_charger`
- **Hersteller / Marke**: Bender
- **Unterstützte Hardwaremodelle**: Bender CC612, CC613 Ladecontroller (verbaut in zahlreichen deutschen OEM-Wallboxen)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Sitzungsenergie (kWh), Pilotstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Bender CC612 / CC613 HEMSw-Limit (`1001` 0,1 A ab FW >= 4.70, Fallback `1000` 1 A) und dynamische 1-Phasen- / 3-Phasen-Umschaltung (`1002`).

#### Praktische Rolle & Automatisierung in GEMS
Direkte lokale Modbus-TCP-Regelung für Bender CC612/CC613 Controller (EBEE, Compleo, Mennekes OEMs) mit 0,1-A-Feinregelung und 1P/3P-Solarumschaltung.

---

### 3.9 Blitzpower / Phoenix CharX

- **Template-ID**: `blitzpower_charger`
- **Hersteller / Marke**: Blitzpower
- **Unterstützte Hardwaremodelle**: Blitzpower AC-Wallbox-Serie (Phoenix Contact CHARX Architektur)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Kumulierte Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Ladestromregelung (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Schnelle Modbus-Registerregelung: moduliert Stromsollwerte für PV-Überschussladen und aktive Spitzenlastkappung.

---

### 3.10 Delta AC MAX / SLIM / Ultra Fast Charger

- **Template-ID**: `delta_charger`
- **Hersteller / Marke**: Delta
- **Unterstützte Hardwaremodelle**: Delta AC MAX Basic/Smart (7,4 kW / 11 kW / 22 kW), Delta SLIM, Ultra Fast EV-Ladestationen
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Gesamtenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Ladestromsollwert (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Moduliert den Stromsollwert der Delta-Wallbox über Modbus TCP, um Solarstrom optimal aufzunehmen, ohne teuren Netzstrom zu beziehen.

---

### 3.11 EN+ AC EV-Wallbox

- **Template-ID**: `enplus_charger`
- **Hersteller / Marke**: EN+
- **Unterstützte Hardwaremodelle**: EN+ AC EV-Ladestationen (Home- / Gewerbe-Serie)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Ladestromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Autonome PV-Überschussführung und Spitzenlastkappung über lokale OCPP `SetChargingProfile`-Befehle.

---

### 3.12 ETEK EKEPC2-C/S Ladecontroller

- **Template-ID**: `etek_charger`
- **Hersteller / Marke**: ETEK
- **Unterstützte Hardwaremodelle**: ETEK EKEPC2-C / EKEPC2-S Intelligenter Ladecontroller (Modbus RTU/TCP)
- **Kommunikationsschnittstelle**: Modbus TCP über Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Sitzungsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Direkte Modbus-Registerschreibzugriffe zur Echtzeitanpassung der Ladeleistung an die aktuelle Hausenergiebilanz.

---

### 3.13 EVBox Elvi / Livo / BusinessLine

- **Template-ID**: `evbox_charger`
- **Hersteller / Marke**: EVBox
- **Unterstützte Hardwaremodelle**: EVBox Elvi, EVBox Livo, EVBox BusinessLine (OCPP 1.6-J)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887, `ws://<EMS-IP>:8887/<ChargePointID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Abgegebene Gesamtenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Steckerstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Vollständige native OCPP-Unterstützung für EVBox: regelt den Ladestrom dynamisch zur Nutzung von Dachsolarstrom und zur Vermeidung von Netzspitzen.

---

### 3.14 Easee Wallbox

- **Template-ID**: `easee_charger`
- **Hersteller / Marke**: Easee
- **Unterstützte Hardwaremodelle**: Easee Home, Easee Charge, Easee Charge Lite/Up
- **Kommunikationsschnittstelle**: Cloud-API (Authentifizierung über Easee Cloud-Zugangsdaten)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Gesamte Sitzungsenergie (kWh), Laderstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamischer Stromkreis-/Laderstrom über Easee-API (6–32 A), Sitzungssteuerung `pause_charging` / `resume_charging` sowie automatische `phaseMode` 1P/3P-Umschaltung.

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte intelligente Ladesteuerung für Easee Home, Charge und Charge Lite/Up: moduliert Ladeströme, pausiert/startet Sitzungen sauber und schaltet zwischen 1- und 3-phasigem Solarbetrieb um.

---

### 3.15 Enovates SingleWallBox

- **Template-ID**: `enovates_charger`
- **Hersteller / Marke**: Enovates
- **Unterstützte Hardwaremodelle**: Enovates SingleWallBox (Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP über LAN (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Gesamtenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamischer Stromsollwert (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Direkte lokale Modbus-Steuerung: arbeitet parallel zu externen CPO-Abrechnungsplattformen, während GEMS lokal Lastmanagement und Spitzenlastkappung übernimmt.

---

### 3.16 Ensto Chago Wallbox / Pro

- **Template-ID**: `ensto_charger`
- **Hersteller / Marke**: Ensto
- **Unterstützte Hardwaremodelle**: Ensto Chago Wallbox, Ensto One, Ensto Pro Serie (Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Gesamtenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Ladestromregelung (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Hochzuverlässige skandinavische Gewerbe- und Heimladestation; drosselt den Ladestrom zur Einhaltung des Hausanschlusslimits und zur PV-Überschussnutzung.

---

### 3.17 Etrel INCH / sonnenCharger

- **Template-ID**: `etrel_charger`
- **Hersteller / Marke**: Etrel
- **Unterstützte Hardwaremodelle**: Etrel INCH Pro, Etrel INCH Lite, sonnenCharger (Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP über Ethernet (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Sitzungsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamischer Stromsollwert (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Lokale Modbus-TCP-Regelung: koordiniert die Fahrzeugladung optimal mit sonnenBatterie- oder Drittanbieter-Heimspeichern und Dach-PV.

---

### 3.18 Fronius Wattpilot (Home / Go)

- **Template-ID**: `fronius_wattpilot`
- **Hersteller / Marke**: Fronius
- **Unterstützte Hardwaremodelle**: Fronius Wattpilot Home (11J/22J), Fronius Wattpilot Go (11J/22J)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Betreibt den Fronius Wattpilot komplett cloudfrei direkt am GEMS-Controller; unterstützt dynamische 1-/3-Phasen-Umschaltung und PV-Überschussladen.

---

### 3.19 GoodWe HCA Serie EV-Wallbox (Gen 2)

- **Template-ID**: `goodwe_charger`
- **Hersteller / Marke**: GoodWe
- **Unterstützte Hardwaremodelle**: GoodWe HCA Serie EV-Wallbox (Gen 2 Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Sitzungsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Ladestromsollwert (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Koordiniert GoodWe-Wallboxen mit GoodWe-Hybridwechselrichtern und priorisiert den Heimspeicher, bevor verbleibender Überschuss in das Elektrofahrzeug fließt.

---

### 3.20 Hager witty (one / plus / pro / park 2)

- **Template-ID**: `hager_charger`
- **Hersteller / Marke**: Hager
- **Unterstützte Hardwaremodelle**: Hager witty, witty one, witty plus, witty pro, witty park 2 (OCPP 1.6-J)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Cloudfreies lokales Lastmanagement für Hager witty Wallboxen inklusive PV-Überschussführung, §14a-EnWG-Dimmung und Spitzenlastschutz.

---

### 3.21 Huawei FusionCharge (SCharger-7KS / 22KT)

- **Template-ID**: `huawei_scharger`
- **Hersteller / Marke**: Huawei
- **Unterstützte Hardwaremodelle**: Huawei FusionCharge AC-Wallbox (SCharger-7KS 1-phasig, SCharger-22KT 3-phasig)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887, `ws://<EMS-IP>:8887/<ChargePointID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Steckerstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Direkte lokale Steuerung der Huawei FusionCharge ohne FusionSolar-Cloud: harmoniert perfekt mit Huawei SUN2000 Wechselrichtern und LUNA2000 Speichern für reines PV-Überschussladen.

---

### 3.22 KEBA KeContact P30/P40

- **Template-ID**: `keba_charger`
- **Hersteller / Marke**: KEBA
- **Unterstützte Hardwaremodelle**: KEBA KeContact P30 (c-series, x-series), KeContact P40 Serie (Modbus TCP / UDP)
- **Kommunikationsschnittstelle**: Modbus TCP über LAN (Standardport: 502 / Unit-ID: 255)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W, Reg. `1020`), Gesamtenergie (kWh, Reg. `1036`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
KEBA KeContact P30 x/c-series & P40 Ladestrom in Milliampere (`5004`), Freigabe (`5014`) und KeContact S10 Phasenumschaltung (`5050=3`, `5052=0/1`).

#### Praktische Rolle & Automatisierung in GEMS
Milliamperescharfe (1 mA) Modbus-TCP-Regelung und automatische 1P/3P-Phasenumschaltung für KEBA KeContact P30 und P40 Installationen.

---

### 3.23 Mennekes AMTRON (4You / 4Business / ACU / AMEDIO)

- **Template-ID**: `mennekes_ocpp`
- **Hersteller / Marke**: Mennekes
- **Unterstützte Hardwaremodelle**: Mennekes AMTRON 4You, AMTRON 4Business, AMTRON Professional, AMEDIO (OCPP 1.6-J)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Gesamtenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Universelle lokale OCPP-Steuerung für aktuelle deutsche Mennekes-Baureihen: ermöglicht reines Solarladen, §14a-EnWG-Steuerung und Lastspitzenschutz.

---

### 3.24 Mennekes AMTRON (Xtra / Premium / HCC3 Modbus)

- **Template-ID**: `mennekes_modbus`
- **Hersteller / Marke**: Mennekes
- **Unterstützte Hardwaremodelle**: Mennekes AMTRON Xtra, AMTRON Premium, HCC3 Controller-Serie (Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP über LAN (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Kumulierte Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestromregelung (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Direkte lokale Modbus-TCP-Steuerung für Mennekes Premium-Wallboxen ohne Cloud-Latenz für verzögerungsfreien Überlast- und §14a-Schutz.

---

### 3.25 Mercedes-Benz Wallbox

- **Template-ID**: `mercedes_wallbox`
- **Hersteller / Marke**: Mercedes-Benz
- **Unterstützte Hardwaremodelle**: Mercedes-Benz Wallbox (Heim-AC-Ladestation, bis 22 kW)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Ladestromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Autonomes Heimladen für die Mercedes-Benz Wallbox mit vollständiger Integration in das dynamische GEMS-Lastmanagement.

---

### 3.26 NRGkick (Gen 2)

- **Template-ID**: `nrgkick_gen2`
- **Hersteller / Marke**: NRGkick
- **Unterstützte Hardwaremodelle**: NRGkick Gen 2 Mobile & Wandmontierte Smart-EV-Ladeeinheit (Lokales Modbus TCP / WLAN)
- **Kommunikationsschnittstelle**: Modbus TCP über lokales WLAN (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Abgegebene Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Ladestromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Lokale Modbus-TCP-Regelung für NRGkick Gen 2: passt Stromsollwerte und Phasenanzahl automatisch an den aktuellen PV-Überschuss an.

---

### 3.27 OCPP-Ladestation (Universal)

- **Template-ID**: `ocpp_charger`
- **Hersteller / Marke**: Generisch
- **Unterstützte Hardwaremodelle**: Universelle OCPP 1.6-J Smart-Wallbox (Jede OCPP 1.6-J konforme Ladehardware)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (`ws://<EMS-IP>:8887/<ChargePointID>` oder `ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Gelieferte Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Stecker- und Transaktionsstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Standardisiertes OCPP 1.6-J `SetChargingProfile` (Stromsollwerte: `0 A` Pause sowie `6 A` bis `32 A`).

#### Praktische Rolle & Automatisierung in GEMS
Herstellerunabhängiges lokales Zentralsystem: unterstützt hunderte OCPP 1.6-J konforme Heim- und Gewerbeladepunkte weltweit und steuert dynamische Ladeprofile gemäß GEMS-Standortstrategie.

---

### 3.28 Peblar EV-Wallbox (Home / Business / Plus)

- **Template-ID**: `peblar_charger`
- **Hersteller / Marke**: Peblar
- **Unterstützte Hardwaremodelle**: Peblar Home, Peblar Business, Peblar Plus (Direktes Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamischer Stromsollwert (Ampere, 6 A bis 32 A in 0,1-A-Schritten), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Ermöglicht GEMS subsekundenschnelle Stromanpassungen über lokales Modbus TCP bei gleichzeitig aktiver Dienstwagen-Abrechnung über externe CPO-Plattformen.

---

### 3.29 Phoenix Contact CHARX Ladecontroller

- **Template-ID**: `phoenix_charger`
- **Hersteller / Marke**: Phoenix Contact
- **Unterstützte Hardwaremodelle**: Phoenix Contact CHARX SEC / EV-CC-AC1-M3 Serie (Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Gesamte Sitzungsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Phoenix Contact CHARX SEC-3000 / EV-CC Modbus-Ladestromlimit und Ladefreigabe-Coil/-Register.

#### Praktische Rolle & Automatisierung in GEMS
Industrietaugliches lokales Modbus-TCP-Lastmanagement und PV-Überschussladen für deutsche Phoenix Contact CHARX Controller.

---

### 3.30 Phoenix Contact EV-CC / CHARX (Modbus TCP)

- **Template-ID**: `phoenix_contact_evcc`
- **Hersteller / Marke**: Phoenix Contact
- **Unterstützte Hardwaremodelle**: Phoenix Contact EV-CC-AC1-M3 / CHARX Control Modular (Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Gesamtenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Direkte Modbus-Registersteuerung zur Echtzeitanpassung der Ladeströme für Spitzenlastkappung, §14a EnWG und PV-Überschuss.

---

### 3.31 Externe CPO-Wallbox (OCPP 1.6-J Proxy)

- **Template-ID**: `generic_cpo_ocpp`
- **Hersteller / Marke**: Generisches OCPP
- **Unterstützte Hardwaremodelle**: AC-Wallboxen mit OCPP 1.6-J und externer CPO-/Arbeitgeber-Rückerstattung
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (`ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Gelieferte Energie (kWh), 3-phasige Ströme und Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Lokales Smart Charging und transparente OCPP-Proxy-Lastregelung mit externen CPO-Abrechnungsplattformen und Arbeitgeber-Erstattungsdiensten nach PV-Überschuss und Sicherungsgrenzen.

---

### 3.32 Porsche Wallbox / Mobile Charger Connect

- **Template-ID**: `porsche_wallbox`
- **Hersteller / Marke**: Porsche
- **Unterstützte Hardwaremodelle**: Porsche Mobile Charger Connect, Porsche Wallbox (OCPP 1.6-J)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Gelieferte Energie (kWh), 3-phasige Ströme und Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Verbindet Porsche-Ladesysteme ohne Abonnement direkt mit GEMS und schützt zuverlässig vor Lastspitzen und Hausanschlussüberlastung.

---

### 3.33 RAEDIAN Gemini AC Wallbox (Primäre Referenz Dual-Socket)

- **Template-ID**: `raedian_gemini`
- **Hersteller / Marke**: RAEDIAN
- **Unterstützte Hardwaremodelle**: RAEDIAN Gemini Dual-Socket AC Gewerbe- & Flotten-Wallbox (bis 2× 22 kW, 44 kW gesamt)
- **Kommunikationsschnittstelle**: Nur Modbus TCP über LAN (Standardport: 502 / Slave-ID: 1; Firmware V1.0.3+; max. 1 gleichzeitige TCP-Verbindung; Modbus RTU nicht unterstützt)

#### Von GEMS Ausgelesene Telemetriedaten
Kombinierte Wirkleistung (W), Einzelleistung Ladepunkt 1 & Ladepunkt 2 (W), Sitzungsenergie je Ladepunkt (kWh), separate 3-Phasen-Ströme für Ladepunkt 1 (L1, L2, L3) und Ladepunkt 2 (L1, L2, L3 in A), 3-Phasen-Spannungen, IEC-61851-Ladestatus je Buchse, Kabelverriegelung & Fehlercodes.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Gesamtstrommodulation der gesamten Wallbox (0 A bis 64 A in 1-A-Schritten; <6 A pausiert, 6 A–12 A aktiviert einen Ladepunkt, >=12 A teilt den Gesamtstrom gleichmäßig auf beide Ladepunkte auf), unabhängiger Start/Stopp & Modus je Ladepunkt (Eco / Schnell / Aus).

#### Praktische Rolle & Automatisierung in GEMS
Fortschrittliches Doppelladepunkt-Lastmanagement: steuert das Gesamtstromlimit (0 A bis 64 A) für eine gleichmäßige Aufteilung zwischen zwei Fahrzeugen, schaltet einzelne Buchsen unabhängig ohne Unterbrechung der Nachbarbuchse, schützt Gebäude-Hauptsicherungen, erfüllt §14a-EnWG-Vorgaben und maximiert den PV-Eigenverbrauch.

---

### 3.34 RAEDIAN NEO / NEX AC Wallbox (Primäre Referenz)

- **Template-ID**: `raedian_charger`
- **Hersteller / Marke**: RAEDIAN
- **Unterstützte Hardwaremodelle**: RAEDIAN NEO Serie, RAEDIAN NEX Serie AC Smart Wallbox (7,4 kW, 11 kW, 22 kW)
- **Kommunikationsschnittstelle**: Modbus TCP über LAN oder WLAN (Standardport: 502) oder RS-485 Modbus RTU (9600 8N1; Standard-Slave-ID: 1 oder 2; Firmware V1.3.3+; max. 1 gleichzeitige TCP-Verbindung)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung in Echtzeit (W), Sitzungsenergie (kWh), 3-phasige Ladeströme (L1, L2, L3 in A), 3-phasige Ladespannungen (L1, L2, L3 in V), IEC-61851-Ladestatus, Kabelverriegelung & Fehlercodes.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestromregelung (6 A bis 32 A in 1-A-Schritten; <6 A pausiert Sitzung), automatisches Starten/Stoppen & Pausieren/Fortsetzen der Ladesitzung.

#### Praktische Rolle & Automatisierung in GEMS
Ausgewiesene primäre Modbus-TCP/RTU-Referenzintegration für EV-Wallboxen: liest alle 3-Phasen-Ströme, Spannungen und IEC-61851-Zustände gebündelt aus und regelt im Subsekundentakt in 1-A-Schritten auf PV-Überschuss, §14a-EnWG-Dimmung, VDE-AR-N 4105 Schieflastschutz und Lastspitzen.

---

### 3.35 SMA EV Charger (7.4 / 22 / eCharger)

- **Template-ID**: `sma_evcharger`
- **Hersteller / Marke**: SMA
- **Unterstützte Hardwaremodelle**: SMA EV Charger 7.4, SMA EV Charger 22
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API (Standardport: 80 / 443)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Lokale HTTP REST-Steuerung & Telemetrieerfassung (kompatibel mit SMA-Energiebilanz).

#### Praktische Rolle & Automatisierung in GEMS
Erfasst und steuert Leistungsaufnahme und Sitzungsenergie des SMA EV Chargers für das ganzheitliche Hausenergiemanagement.

---

### 3.36 Schneider Electric EVlink (Wallbox / Pro AC)

- **Template-ID**: `schneider_evlink`
- **Hersteller / Marke**: Schneider Electric
- **Unterstützte Hardwaremodelle**: Schneider Electric EVlink Wallbox, EVlink Pro AC, EVlink Smart Wallbox (OCPP 1.6-J)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Native OCPP-Sollwertregelung für stufenloses PV-Überschussladen und zuverlässige Vermeidung von Leistungsspitzen.

---

### 3.37 Siemens VersiCharge GEN3 Wallbox

- **Template-ID**: `siemens_versicharge`
- **Hersteller / Marke**: Siemens
- **Unterstützte Hardwaremodelle**: Siemens VersiCharge GEN3 AC Smart Wallbox (Gewerbe & Privat 7,4 kW – 22 kW)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887, `ws://<EMS-IP>:8887/<ChargePointID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Echtzeitleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Bindet die Siemens VersiCharge GEN3 lokal über OCPP an GEMS an und führt Spitzenlastkappung, §14a-EnWG-Dimmung und PV-Überschussladen aus.

---

### 3.38 Sigenergy SigenStor EVAC / EVDC Charger

- **Template-ID**: `sigenergy_evac`
- **Hersteller / Marke**: Sigenergy
- **Unterstützte Hardwaremodelle**: Sigenergy Sigen EVAC AC-Wallbox, Sigen EVDC Bidirektionaler Schnelllader
- **Kommunikationsschnittstelle**: Modbus TCP über Sigen Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Sitzungsenergie (kWh), 3-phasige Ströme und Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung (Ampere, 6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Direkte Modbus-Steuerung von Sigen EV-Lademodulen im Zusammenspiel mit dem SigenStor-Speicher zur optimalen Solarüberschussnutzung.

---

### 3.39 SmartEVSE v2 / v3 (HTTP / Modbus)

- **Template-ID**: `smartevse_charger`
- **Hersteller / Marke**: SmartEVSE
- **Unterstützte Hardwaremodelle**: SmartEVSE v2, SmartEVSE v3 Open-Source-EV-Ladecontroller
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API / Modbus TCP (Standardport: 80, REST-Endpunkt: `/add`)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Gesamtenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Pilotstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung (Ampere, 6 A bis 32 A über `/add?current=X`), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Lokale REST-Sollwertmodulation für 100 % cloudfreies PV-Überschussladen mit Open-Source-Ladehardware.

---

### 3.40 SolarEdge EV Charger

- **Template-ID**: `solaredge_evse`
- **Hersteller / Marke**: SolarEdge
- **Unterstützte Hardwaremodelle**: SolarEdge Home EV Charger (Integrierter Wechselrichter-Lader & eigenständige AC-Wallbox)
- **Kommunikationsschnittstelle**: Modbus TCP über SolarEdge-Wechselrichter oder Einzelmodul (Standardport: 502 / 1502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Kumulierte Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamischer Stromsollwert (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Synchronisiert die Ladeleistung mit der SolarEdge-PV-Erzeugung und schützt die Hauptsicherungen des Gebäudes.

---

### 3.41 Veton / Phoenix CharX

- **Template-ID**: `veton_charger`
- **Hersteller / Marke**: Veton
- **Unterstützte Hardwaremodelle**: Veton One, Veton Two, Veton Wallbox-Serie (Architektur-Ladesäulen)
- **Kommunikationsschnittstelle**: Modbus TCP über internen Phoenix Contact CHARX Controller (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Sitzungsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestromregelung (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Direkte Modbus-TCP-Registersteuerung für stufenloses PV-Überschussladen und Spitzenlastkappung an Veton-Designladestationen.

---

### 3.42 Volkswagen / Elli / Skoda / SEAT (ID. Charger Connect / Pro)

- **Template-ID**: `elli_charger`
- **Hersteller / Marke**: Volkswagen / Elli
- **Unterstützte Hardwaremodelle**: Volkswagen ID. Charger Connect / Pro, Elli Charger, Skoda iV Charger, SEAT Charger
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887, `ws://<EMS-IP>:8887/<ChargePointID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Gesamte Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Steckerstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Stromregelung über `SetChargingProfile` (6 A bis 32 A), Phasenumschaltung (1P / 3P).

#### Praktische Rolle & Automatisierung in GEMS
Direkte lokale OCPP-Integration: ermöglicht Wallboxen des VW-Konzerns (ID. Charger / Elli) reines PV-Überschussladen, §14a-EnWG-Dimmung und Lastspitzenkappung ohne kostenpflichtige Hersteller-Cloud.

---

### 3.43 Wallbox Pulsar/Commander (Cloud)

- **Template-ID**: `wallbox_charger`
- **Hersteller / Marke**: Wallbox
- **Unterstützte Hardwaremodelle**: Wallbox Pulsar Plus, Pulsar Max, Commander 2, Copper SB
- **Kommunikationsschnittstelle**: Cloud-API (Authentifizierung über Wallbox Cloud-Zugangsdaten)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Gesamtenergie (kWh), Laderstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Wallbox-API `PUT /v2/charger/{id}` dynamisches Stromlimit (6–32 A) und `POST /v3/chargers/{id}/remote-action` (`action: 1` Fortsetzen / `2` Pause).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte Strommodulation sowie automatisches Pausieren und Fortsetzen von Ladevorgängen für Wallbox Pulsar Plus, Pulsar Max, Copper SB und Commander 2.

---

### 3.44 Webasto Next Wallbox

- **Template-ID**: `webasto_charger`
- **Hersteller / Marke**: Webasto
- **Unterstützte Hardwaremodelle**: Webasto Next, Webasto Live, Webasto Unite (Direktes Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP über LAN oder WLAN (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W, Reg. `5000`), Gelieferte Sitzungsenergie (kWh, Reg. `5002`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestromregelung (Ampere, Reg. `5004`, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Direkte lokale Modbus-Steuerung: drosselt Webasto-Wallboxen in Millisekunden zum Schutz der Hauptsicherungen und nach §14a EnWG bei fortlaufender OCPP-Firmenabrechnung.

---

### 3.45 Zaptec Pro/Go

- **Template-ID**: `zaptec_charger`
- **Hersteller / Marke**: Zaptec
- **Unterstützte Hardwaremodelle**: Zaptec Go, Zaptec Go 2, Zaptec Pro
- **Kommunikationsschnittstelle**: Cloud-API (Zaptec OAuth2-Authentifizierung)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Kumulierte Energie (kWh), Sitzungsstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Zaptec OAuth2 `/api/chargers/{id}/update` (`maxChargeCurrent` 0,1 A, `maxChargePhases` 1/3, Go 2 `threeToOnePhaseSwitchCurrent`) sowie `/sendCommand/506` (Pause) & `507` (Fortsetzen).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte Präzisionssteuerung für Zaptec Go, Go 2 und Pro mit OCMF-Energiedekodierung, Sitzungs-Pause/Fortsetzung und 1P/3P-Solarumschaltung.

---

### 3.46 go-e Charger Gemini / HOMEfix / PRO

- **Template-ID**: `goe_charger`
- **Hersteller / Marke**: go-e
- **Unterstützte Hardwaremodelle**: go-e Charger Gemini, Gemini flex, HOMEfix, HOME+, PRO (Lokale HTTP-API v2)
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API v2 (Standardport: 80, JSON-Endpunkte: `/api/status`, `/api/set`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Autorisierungsstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Flüchtige RAM-Ladestromregelung (Ampere, 6 A bis 32 A über `/api/set?amx=X` + `frc` Pause/Start — kein NVS-Flash-Verschleiß), Phasenumschaltung (1P / 3P über `/api/set?psm=X`).

#### Praktische Rolle & Automatisierung in GEMS
Schnelle lokale HTTP-API: schaltet dynamisch zwischen 1-phasigem Laden (ab 1,4 kW PV-Überschuss) und 3-phasigem Laden (bis 22 kW) um und drosselt sofort bei Haushaltslastspitzen.

---

### 3.47 Generisches Lokales REST-EVSE-Gateway

- **Template-ID**: `generic_rest_evse`
- **Hersteller / Marke**: Generic REST
- **Unterstützte Hardwaremodelle**: Offene lokale REST-EVSE-Controller und Lastmanagement-Gateways
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API (Standardport: 80, REST-Endpunkt: `/api/v1`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), Ladestationsstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestromregelung (Ampere, 6 A bis 32 A).

#### Praktische Rolle & Automatisierung in GEMS
Verteilte Multi-Charger-Orchestrierung und dynamisches Flotten-Lastmanagement innerhalb der lokalen Netzanschlusskapazität.

---

### 3.48 Kempower Schnellladeinfrastruktur

- **Template-ID**: `kempower_charger`
- **Hersteller / Marke**: Kempower
- **Unterstützte Hardwaremodelle**: Kempower C-Series und S-Series Schnelllade-Satelliten & Power Units
- **Kommunikationsschnittstelle**: Modbus TCP über Kempower Central Controller (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Sitzungsenergie (kWh), 3-phasige Ladeströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Lokale OCPP 1.6-J `SetChargingProfile` Leistungs-/Stromregelung mit automatischem Fallback auf Modbus-TCP-Register `200` (`0,1 A`).

#### Praktische Rolle & Automatisierung in GEMS
Verifiziertes gewerbliches Schnelllade- und Flottenlastmanagement für Kempower Satellite- und Station-Ladesysteme.

---

### 3.49 MyEnergi Zappi EV-Wallbox

- **Template-ID**: `myenergi_zappi`
- **Hersteller / Marke**: MyEnergi
- **Unterstützte Hardwaremodelle**: MyEnergi Zappi v2 und v2.1 mit Hub / integriertem WLAN
- **Kommunikationsschnittstelle**: Lokale HTTP REST- / CGI-API (Standardport: 80, Endpunkt: `/cgi-jstatus`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Geladene Sitzungsenergie (kWh), Ladestatus, Betriebsmodus (Fast, Eco, Eco+).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Authentifizierte HTTP-Digest-CGI-Befehle (`/cgi-zappi-mode-Z{sno}-{mode}-...`) mit dynamischer Umschaltung zwischen Stop-, Eco+-, Eco- und Fast-Modus.

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte lokale Steuerung für myenergi Zappi v2/v2.1 Wallboxen mit vollständiger 3-Phasen-Telemetrie und aktiver Sitzungsregelung.

---

### 3.50 SolaX Smart EV Charger

- **Template-ID**: `solax_evcharger`
- **Hersteller / Marke**: SolaX
- **Unterstützte Hardwaremodelle**: SolaX Smart EV Charger X1-EVC / X3-EVC (7,2 kW – 22 kW)
- **Kommunikationsschnittstelle**: Modbus TCP über WLAN/Ethernet (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), Phasenströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SolaX X1/X3-EVC Maximalstrom (`0x0628` in `0,01-A`-Schritten), Remote-Modus (`0x060D=1`), Stopp/Start (`0x0627`) und 1P/3P-Umschaltung (`0xA105`).

#### Praktische Rolle & Automatisierung in GEMS
Verifizierte lokale Modbus-TCP/RTU-Steuerung im geschlossenen Regelkreis mit 10-mA-Solarführung und 1P/3P-Schützumschaltung.

---

### 3.51 Teltonika TeltoCharge

- **Template-ID**: `teltonika_teltocharge`
- **Hersteller / Marke**: Teltonika Energy
- **Unterstützte Hardwaremodelle**: Teltonika TeltoCharge EVC1 Serie (7,4 kW – 22 kW)
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887, `ws://<EMS-IP>:8887/<ChargePointID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestromregelung (Ampere, 6 A bis 32 A über `SetChargingProfile`).

#### Praktische Rolle & Automatisierung in GEMS
Native lokale OCPP-Integration für europäische Hausinstallationen: optimiert Ladevorgänge anhand von EPEX-Spotpreisen und Anschlussgrenzen.

---

### 3.52 Volt Time Source EV-Wallbox

- **Template-ID**: `volttime_source`
- **Hersteller / Marke**: Volt Time
- **Unterstützte Hardwaremodelle**: Volt Time Source und Source Pro Smart-Ladestationen
- **Kommunikationsschnittstelle**: Modbus TCP / OCPP 1.6-J (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), Phasenströme (L1, L2, L3 in A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamisches Stromlimit & Pause/Fortsetzen mit lokalem Modbus-TCP-Fallback auf Register `1020`.

#### Praktische Rolle & Automatisierung in GEMS
Verifiziertes aktives Lastmanagement und PV-Überschussregelung für Volt Time Source Wallboxen.

---

### 3.53 Wallbox Pulsar Plus / Commander (Lokales OCPP)

- **Template-ID**: `wallbox_ocpp`
- **Hersteller / Marke**: Wallbox
- **Unterstützte Hardwaremodelle**: Wallbox Pulsar Plus, Pulsar Max, Commander 2 / 2s
- **Kommunikationsschnittstelle**: Nativer OCPP 1.6-J WebSocket-Server (Port: 8887, `ws://<EMS-IP>:8887/<ChargePointID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestromregelung (Ampere, 6 A bis 32 A über `SetChargingProfile`).

#### Praktische Rolle & Automatisierung in GEMS
Direkte cloudfreie lokale OCPP-Einbindung für Wallbox-Hardware ohne Cloud-Verzögerung für reaktionsschnelles Energiemanagement.

---

### 3.54 cFos Power Brain Wallbox / Solar

- **Template-ID**: `cfos_powerbrain`
- **Hersteller / Marke**: cFos
- **Unterstützte Hardwaremodelle**: cFos Power Brain Wallbox 11 kW / 22 kW, cFos Power Brain Solar (1P/3P-Schütz)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 4701 / EVSE Unit-ID: 1, Holding-Register `8058`–`8094`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Kumulierte bezogene Energie (kWh), 3-phasige Ladeströme (`0,1 A`), Status des Phasenrelais.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
0,1-A-Ladestromlimit (`8093`), Ladefreigabe (`8094`) und automatische 1-Phasen- / 3-Phasen-Schützumschaltung (`8087`).

#### Praktische Rolle & Automatisierung in GEMS
Hochpräzise 0,1-A-PV-Überschussregelung, Hauptsicherungsschutz, §14a-EnWG-Dimmung und automatische 1P/3P-Phasenumschaltung für deutsche cFos-Wallboxen.

---

### 3.55 FoxESS EV-Wallbox A7300 / A011K / A022K

- **Template-ID**: `foxess_evcharger`
- **Hersteller / Marke**: FoxESS
- **Unterstützte Hardwaremodelle**: FoxESS A7300 (7,3 kW), A011K (11 kW) und A022K (22 kW) Smart-AC-Wallboxen
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Standardport: 502 / Unit-ID: 1, Holding `0x1003`–`0x1017` & `0x3002`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (A), 3-phasige Spannungen (V), Laderstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
0,1-kW-Leistungslimit (`0x3002`: `1,4–4,1 kW` 1-Phasen-Band, `4,2–22,0 kW` 3-Phasen-Band, `0` Pause) & automatische Phasenumschaltung (`0x300A`).

#### Praktische Rolle & Automatisierung in GEMS
Nahtlose Systemergänzung zu FoxESS Hybrid-Wechselrichtern mit feingranularer PV-Überschussmodulation und 1P/3P-Umschaltung.

---

### 3.56 Heidelberg Energy Control / Amperfied connect.solar

- **Template-ID**: `heidelberg_ampere`
- **Hersteller / Marke**: Amperfied (Heidelberg)
- **Unterstützte Hardwaremodelle**: Heidelberg Energy Control, Amperfied Wallbox connect.home, connect.solar, connect.business
- **Kommunikationsschnittstelle**: Modbus TCP (Port: 502 / Unit-ID: 255) & Modbus RTU RS485 (19200 8E1 / Unit-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Gesamtenergie (kWh), 3-phasige Ströme (`0,1 A`), 3-phasige Spannungen (V), IEC-Fahrzeugstatus, aktive Phasenanzahl.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
0,1-A-Ladestromlimit (Holding `261`), Standby-/Sperrmanagement (`258`–`259`) und 1-Phasen- / 3-Phasen-Umschaltung (`501` bei `connect.solar`).

#### Praktische Rolle & Automatisierung in GEMS
Subsekundenschnelle 0,1-A-Strommodulation für §14a-EnWG-Lastmanagement, Spitzenlastkappung und nahtloses 1P/3P-Solarladen auf deutschen Heidelberg/Amperfied-Wallboxen.

---

### 3.57 openWB Pro / openWB series2 (HTTP & Modbus)

- **Template-ID**: `openwb_pro`
- **Hersteller / Marke**: openWB
- **Unterstützte Hardwaremodelle**: openWB Pro, openWB series2 standard+, custom, duo (2.0 Modbus TCP & Pro HTTP)
- **Kommunikationsschnittstelle**: Lokale HTTP JSON-/Form-API (`/connect.php`) und openWB 2.0 Modbus TCP (Port: 1502 / Unit-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Bezogene Energie (kWh), 3-phasige Ströme (A), 3-phasige Spannungen (V), Stecker- & Ladestatus, aktive Phasen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamisches 0,1-A- / 0,01-A-Stromlimit (`ampere` / Holding `10171`) und automatische 1-Phasen- / 3-Phasen-Schützumschaltung (`phasetarget` / `10180`).

#### Praktische Rolle & Automatisierung in GEMS
Ultrafeine 10–100-mA-PV-Überschussregelung und hardwareseitige 1P/3P-Phasenumschaltung ohne jegliche Cloud-Abhängigkeit.

---

### 3.58 Sungrow AC011E-01 / AC22E-01 EV-Wallbox

- **Template-ID**: `sungrow_evcharger`
- **Hersteller / Marke**: Sungrow
- **Unterstützte Hardwaremodelle**: Sungrow AC011E-01 (11 kW) und AC22E-01 (22 kW) 3-phasige Smart-Wallboxen
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Standardport: 502 / Standard-Unit-ID: 248, Input `21269`–`21316` & Holding `21202`–`21211`)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (`0,1 A`), 3-phasige Spannungen (`0,1 V`), Status der Phasenumschaltung.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
0,1-A-Ausgangsstromlimit (`21202`), Start/Stopp-Steuerung (`21211`) und 1-Phasen- / 3-Phasen-Umschaltung (`21203`).

#### Praktische Rolle & Automatisierung in GEMS
Direkter lokaler Modbus-Partner für Sungrow SH/SG-Anlagen mit 0,1-A-Überschussregelung und 1P/3P-Umschaltung.

---

### 3.59 Tinkerforge WARP Charger 2 / 3 (Smart & Pro)

- **Template-ID**: `warp_charger`
- **Hersteller / Marke**: Tinkerforge
- **Unterstützte Hardwaremodelle**: Tinkerforge WARP Charger 2 Smart/Pro & WARP Charger 3 Smart/Pro (11 kW / 22 kW)
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API (`/evse/state`, `/meter/values`, `/evse/external_current`, `/power_manager/external_control`)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Absoluter Energiezähler (kWh), 3-phasige Ströme (A), 3-phasige Spannungen (V), IEC-61851-Status, 1P/3P-Schützstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Externes Stromlimit mit 1-mA-Auflösung (`6000–32000 mA`, `0` Pause) und WARP3 1-Phasen- / 3-Phasen-Schützumschaltung (`phases_wanted`).

#### Praktische Rolle & Automatisierung in GEMS
Industrielle deutsche Open-Hardware-Wallbox-Integration mit 1-mA-Präzisionssolarführung, §14a-EnWG-Kompatibilität und automatischer 1P/3P-Schützsteuerung.

---

### 3.60 Vestel EVC04 Home Smart / Mobility

- **Template-ID**: `vestel_evc04`
- **Hersteller / Marke**: Vestel
- **Unterstützte Hardwaremodelle**: Vestel EVC04-AC11 / EVC04-AC22 Home Smart, Mobility und baugleiche OEM-Wallboxen
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Standard-Unit-ID: 255, Lifebit-Watchdog `6000=1`)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W), Kumulierte Energie (kWh), 3-phasige Ströme (mA), 3-phasige Spannungen (V), Ladepunkt- & Kabelstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamisches Ladestromlimit (`5004`, `0` oder `6–32 A`), Fail-Safe-Watchdog (`6000`) und 1-Phasen- / 3-Phasen-Umschaltung (`405`).

#### Praktische Rolle & Automatisierung in GEMS
Zuverlässiges lokales Modbus-TCP-Lastmanagement, Hauptsicherungsschutz und 1P/3P-Solarumschaltung für Vestel EVC04 Wallboxen.

---

### 3.61 Hardy Barth cPµ1 / cPµ2 (Salia / eCB1) Wallbox

- **Template-ID**: `hardy_barth_charger`
- **Hersteller / Marke**: Hardy Barth
- **Unterstützte Hardwaremodelle**: Hardy Barth cPµ1 (eCB1), cPµ2 (Salia PLCC), Wallbox Baureihen cPH1 / cPH2 / cPP2
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API (Standardport: 80, `/api/v1/chargecontrols/1` & `/api/secc`)

#### Von GEMS Ausgelesene Telemetriedaten
Ladeleistung in Echtzeit (W), Kumulierte Sitzungsenergie (kWh), 3-phasige Ladeströme (`L1, L2, L3` in A) & Spannungen (`L1, L2, L3` in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamisches lokales REST-Stromlimit (`PUT /api/v1/chargecontrols/1/mode` mit `manualmodeamp=6..32 A` oder `mode=stop`; Salia `PUT /api/secc` `grid_current_limit` Fallback).

#### Praktische Rolle & Automatisierung in GEMS
100 % lokale cloudfreie Strommodulation für deutsche Hardy Barth Salia und eCB1 Wallboxen: passt die EV-Ladeleistung dem PV-Überschuss an und drosselt bei Sicherungs- oder §14a-Limits.

---

### 3.62 Benutzerdefinierte Modbus-EV-Wallbox (UI-Registerprofil)

- **Template-ID**: `custom_modbus_charger`
- **Hersteller / Marke**: Custom Modbus
- **Unterstützte Hardwaremodelle**: Jede Modbus TCP oder RS-485 RTU AC-Wallbox bzw. Ladesteuerung über den zertifizierten UI-Registerprofil-Editor
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Konfigurierbarer Port oder `/dev/serial/by-id/*` Bus, Unit-ID, `FC03`/`FC04` Lesen & optional `FC06`/`FC16` Schreiben)

#### Von GEMS Ausgelesene Telemetriedaten
UI-zugeordnete Ladeleistung (W), Kumulierte Sitzungsenergie (kWh), Stecker-/Sitzungsstatus sowie 3-phasige Ströme & Spannungen (`int16`/`uint16`/`int32`/`uint32`/`float32` + SunSpec SF).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Optionales dynamisches Ladestromlimit (`ev_max_current_a`, begrenzt auf Sicherungswerte), zyklischer Watchdog-Heartbeat und sicherer Rückfallstrom.

#### Praktische Rolle & Automatisierung in GEMS
Integriert nicht gelistete Modbus-Wallboxen in das subsekundenschnelle GEMS-Lastmanagement, PV-Überschussladen, Abfahrtszeitplanung (`+kWh bis HH:MM`) und den Hauptsicherungsschutz.

---

### 3.63 Ratio io6 / iO6 Pro MID / Solar (OCPP 1.6-J)

- **Template-ID**: `ratio_io6_charger`
- **Hersteller / Marke**: Ratio Electric
- **Unterstützte Hardwaremodelle**: Ratio io6, iO6 Pro MID, Ratio Solar
- **Kommunikationsschnittstelle**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V)

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile)

#### Praktische Rolle & Automatisierung in GEMS
Rein lokale OCPP 1.6-J Integration ohne Cloud über den integrierten GEMS WebSocket-Hub für PV-Überschussladen, dynamisches Lastmanagement und Lastspitzenkappung.

---

### 3.64 EVChargeKing / ETAPpro AC EV Charger (OCPP 1.6-J)

- **Template-ID**: `evchargeking_charger`
- **Hersteller / Marke**: EVChargeKing
- **Unterstützte Hardwaremodelle**: EVChargeKing / ETAPpro AC Series
- **Kommunikationsschnittstelle**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V)

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile)

#### Praktische Rolle & Automatisierung in GEMS
Rein lokale OCPP 1.6-J Integration ohne Cloud über den integrierten GEMS WebSocket-Hub für PV-Überschussladen, dynamisches Lastmanagement und Lastspitzenkappung.

---

### 3.65 Smappee EV Line (Local OCPP 1.6-J Pass-Through)

- **Template-ID**: `smappee_charger`
- **Hersteller / Marke**: Smappee
- **Unterstützte Hardwaremodelle**: Smappee EV Wall / EV Base / EV One (Experimental)
- **Kommunikationsschnittstelle**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`, local CSMS allowlisting required)

#### Von GEMS Ausgelesene Telemetriedaten
Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V)

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile)

#### Praktische Rolle & Automatisierung in GEMS
Experimentelle rein lokale OCPP 1.6-J Pass-Through-Integration (kein Cloud-Polling). Erfordert auf gesperrten Smappee-Ladestationen die Freigabe (Allowlisting) des lokalen CSMS-Endpunkts.

---

### 3.66 Wallbox Supernova DC Fast Charger (OCPP 1.6-J)

- **Template-ID**: `wallbox_supernova`
- **Hersteller / Marke**: Wallbox
- **Unterstützte Hardwaremodelle**: Wallbox Supernova 60 / 150 / 220 DC
- **Kommunikationsschnittstelle**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V)

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile)

#### Praktische Rolle & Automatisierung in GEMS
Rein lokale OCPP 1.6-J Integration ohne Cloud über den integrierten GEMS WebSocket-Hub für PV-Überschussladen, dynamisches Lastmanagement und Lastspitzenkappung.

---

### 3.67 Zerova (Phihong) DS / DQ / DZ DC Fast Charger (OCPP 1.6-J)

- **Template-ID**: `zerova_dc_charger`
- **Hersteller / Marke**: Zerova
- **Unterstützte Hardwaremodelle**: Zerova / Phihong DS, DQ, DZ Series DC
- **Kommunikationsschnittstelle**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`)

#### Von GEMS Ausgelesene Telemetriedaten
Echtzeit-Ladeleistung (W), Sitzungs- & Gesamtenergie (kWh), Phasenströme (L1/L2/L3 A), Phasenspannungen (L1/L2/L3 V)

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamische Ladestrombegrenzung (6A–Max über OCPP 1.6-J SetChargingProfile)

#### Praktische Rolle & Automatisierung in GEMS
Rein lokale OCPP 1.6-J Integration ohne Cloud über den integrierten GEMS WebSocket-Hub für PV-Überschussladen, dynamisches Lastmanagement und Lastspitzenkappung.

---

### 3.68 Smappee Genius Flex EV Line (Lokales Modbus TCP)

- **Template-ID**: `smappee_genius_flex`
- **Hersteller / Marke**: Smappee
- **Unterstützte Hardwaremodelle**: Smappee EV Wall, EV Base, EV One & EV Ultra (AC & DC connectors via Smappee Genius Flex local Modbus TCP app)
- **Kommunikationsschnittstelle**: Modbus TCP Standardport 5020 (konfigurierbar; Unit-ID `1..N` pro Ladepunkt, Big-Endian `FLOAT32`)

#### Von GEMS Ausgelesene Telemetriedaten
Anschlusstyp (`30` AC/DC), Max. AC-Strom / DC-Leistung (`32`/`34`), Wirkleistung (`107` W), Phasenströme L1–L3 (`109`/`111`/`113` A), Gesamtenergie (`123` Wh), Aktive AC-Phasen (`261`) und DC-EV-SoC (`260` %).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
AC-Stromsollwert (`257` `FLOAT32 BE` per FC16, `6..max A`) & Pause/Freigabe (`255`); DC-Leistungssollwert (`259` U16 kW) & Stopp/Freigabe (`256`).

#### Praktische Rolle & Automatisierung in GEMS
Direktes lokales PV-Überschuss- und Lastmanagement für Smappee AC- und DC-EV-Line-Lader ohne Cloud-API-Limits oder OCPP-Whitelisting (`experimentell`, Live-Hardwaretest ausstehend).

---

### 3.69 Spelsberg Wallbox Smart Pro (Modbus TCP / ISO 15118)

- **Template-ID**: `spelsberg_charger`
- **Hersteller / Marke**: Spelsberg
- **Unterstützte Hardwaremodelle**: Spelsberg Wallbox Smart Pro (11 kW & 22 kW, Modbus TCP register map v1.0.0)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Standard-Unit-ID: 1, Big-Endian `U32` Holding-Reg. `133`–`1000`)

#### Von GEMS Ausgelesene Telemetriedaten
Max. Hardwarestrom (`133` A), Firmwareversion (`153`–`155`), Phasenströme L1–L3 (`212`/`214`/`216` mA), Gesamtenergie (`218` Wh), Gesamtleistung (`220` W), Phasenspannungen L1–L3 (`222`/`224`/`226` V) und lokaler ISO-15118-EV-SoC (`730` % bei `740 = 1`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
HEMS-Ladestromgrenze (`1000` U16, ganze Ampere: `0` stoppt Laden, `6..max A` begrenzt Laden; abgerundet für Sicherungsschutz).

#### Praktische Rolle & Automatisierung in GEMS
Lokale Modbus-TCP-Ladesteuerung mit `0xFFFFFFFF`-Sentinel-Schutz, Firmware-Abfrage und lokalem ISO-15118-Kabel-SoC (`experimentell`, Live-Hardwaretest ausstehend).

---

### 3.70 PCE EV11.3 Wallbox (Modbus TCP)

- **Template-ID**: `pce_ev11_charger`
- **Hersteller / Marke**: PCE
- **Unterstützte Hardwaremodelle**: PCE EV11.3 11 kW Wallbox (Modbus TCP protocol V1.1, optional DIP-switch automatic 1P/3P switching)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Standard-Unit-ID: 1, 0-basierte PDU Holding-Reg. `100`–`106` & `200`–`203`)

#### Von GEMS Ausgelesene Telemetriedaten
IEC-61851-Ladestatus (`100`), Relais-Phasenstatus (`101`), Autoswitch-DIP-Status (`103`), Aktiver Pilotstrom (`104` mA + Bit-15-3P-Flag), Impulsenergie (`106`, `1000 Imp = 1 kWh`) und geschätzte Wirkleistung im Zustand C2.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Ladestrom- & Phasensollwert (`200`: `0` Pause, `6000`–`16000` mA 1P, `0x8000 | mA` = `38768`–`48768` 3P) sowie automatischer Heartbeat (`203`, alle 20 s innerhalb des 60-s-Watchdogs).

#### Praktische Rolle & Automatisierung in GEMS
Lokale 1-/3-phasige PV-Überschussladung (bei aktivem DIP-Autoswitch) mit kontinuierlichem Watchdog-Heartbeat (`experimentell`, Live-Hardwaretest ausstehend).

---

### 3.71 Victron EV Charging Station (EVCS / NS Modbus TCP)

- **Template-ID**: `victron_evcs`
- **Hersteller / Marke**: Victron
- **Unterstützte Hardwaremodelle**: Victron EV Charging Station & EVCS NS
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Per-phase & total charging power (W), charging status, actual current (A), cumulative energy (kWh), active phase mode.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Manual charge start/stop (`5010`), dynamic current setpoint (`5016`, 6–32A), and 1P/3P phase switching (`5055`).

#### Praktische Rolle & Automatisierung in GEMS
Full local solar-surplus charging, 1P/3P phase switching, and peak-shaving modulation for Victron EVCS stations. (`experimentell`).

---

### 3.72 Schneider Electric EVlink Pro AC (Modbus TCP)

- **Template-ID**: `schneider_evlink_modbus`
- **Hersteller / Marke**: Schneider Electric
- **Unterstützte Hardwaremodelle**: Schneider Electric EVlink Pro AC / EVB3 Series
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 255)

#### Von GEMS Ausgelesene Telemetriedaten
EV connection state, 3-phase Float32 currents & voltages, total active power (W), and session energy (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Dynamic current setpoint (`4004`, 6–32A), suspend/restart command (`4001`), and automatic watchdog lifebit (`4000`).

#### Praktische Rolle & Automatisierung in GEMS
Reliable local Modbus TCP load balancing and peak shaving for commercial Schneider EVlink Pro AC wallboxes. (`experimentell`).

---

### 3.73 Siemens VersiCharge Gen 3 (Modbus RTU / TCP)

- **Template-ID**: `siemens_versicharge_modbus`
- **Hersteller / Marke**: Siemens
- **Unterstützte Hardwaremodelle**: Siemens VersiCharge AC Gen 3 (11 kW / 22 kW)
- **Kommunikationsschnittstelle**: Modbus RTU 38400 8E1 or TCP Port 502 (Unit ID: 2)

#### Von GEMS Ausgelesene Telemetriedaten
Charger phase configuration (`1642`), 3-phase currents & voltages (`1647`–`1653`), and charging power sum (`1665` W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Maximum charging current sum setpoint (`1633` A, automatically scaled across active phases).

#### Praktische Rolle & Automatisierung in GEMS
Local Modbus load management and grid fuse protection for Siemens VersiCharge Gen 3 chargers. (`experimentell`).

---

### 3.74 DEFA Power EV Charger (Modbus TCP)

- **Template-ID**: `defa_power_charger`
- **Hersteller / Marke**: DEFA
- **Unterstützte Hardwaremodelle**: DEFA Power 22 kW Smart Wallbox
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 255)

#### Von GEMS Ausgelesene Telemetriedaten
3-phase currents (`mA`), CP status (`A`–`F`), and active charging power (`mW`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
High-resolution eMS current limit (`2000`, `UInt32 mA`) and automatic keepalive register (`2008`).

#### Praktische Rolle & Automatisierung in GEMS
Local Modbus TCP solar-surplus and peak-shaving control for DEFA Power installations. (`experimentell`).

---

### 3.75 VOOL EV Charger (Modbus TCP)

- **Template-ID**: `vool_charger`
- **Hersteller / Marke**: VOOL
- **Unterstützte Hardwaremodelle**: VOOL 22 kW 3-Phase Smart EV Charger
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Charger state, active phase bitmask, 3-phase currents & voltages, active power (W), and cumulative energy (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Start/stop command (`500`), high-resolution current limit (`501`, `0.01 A`), and 1P/3P bitmask phase switching (`502`).

#### Praktische Rolle & Automatisierung in GEMS
Dynamic solar-divert charging with automatic 1-phase/3-phase switching and main-breaker protection. (`experimentell`).

---

### 3.76 Compleo SOLO / DUO EV Charger (Modbus TCP)

- **Template-ID**: `compleo_solo_charger`
- **Hersteller / Marke**: Compleo
- **Unterstützte Hardwaremodelle**: Compleo SOLO / DUO Commercial AC Charging Stations
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 255, Bay 1–2)

#### Von GEMS Ausgelesene Telemetriedaten
Per-connector status, active power (`100 W`), 3-phase currents & voltages, charged energy (`0.1 kWh`), and RFID tag.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Per-connector maximum power setpoint (`base+0` in `100 W` steps).

#### Praktische Rolle & Automatisierung in GEMS
Local commercial fleet load balancing and peak shaving for Compleo SOLO and DUO charge points. (`experimentell`).

---

### 3.77 DaheimLaden Smart / Touch / PRO EV Charger (Modbus TCP)

- **Template-ID**: `daheimladen_charger`
- **Hersteller / Marke**: DaheimLaden
- **Unterstützte Hardwaremodelle**: DaheimLaden Smart / Touch / PRO 11–22 kW Wallboxes
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 255)

#### Von GEMS Ausgelesene Telemetriedaten
Charging state, 3-phase currents & voltages, total power (W), cumulative meter energy (`0.1 kWh`), and active phase status.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Current limit (`91`, `0.1 A`), start/stop command (`95`), and 1P/3P phase switching (`186` on PRO models).

#### Praktische Rolle & Automatisierung in GEMS
Local solar-surplus modulation, 1P/3P switching, and capacity-peak protection for DaheimLaden wallboxes. (`experimentell`).

---

### 3.78 KATHREIN KWB-AC40 / KWB-AC60 EV Charger (Modbus TCP)

- **Template-ID**: `kathrein_charger`
- **Hersteller / Marke**: KATHREIN
- **Unterstützte Hardwaremodelle**: KATHREIN KWB-AC40 / KWB-AC60 Wallboxes
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 0 or 1)

#### Von GEMS Ausgelesene Telemetriedaten
Float32 3-phase voltages & currents, active power (W), cumulative energy (kWh), CP state (`99`), and relay matrix (`100`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
EMS enable (`160` = `0x8000`), 1P/3P relay matrix (`161`), and charging current setpoint (`162`, `mA`).

#### Praktische Rolle & Automatisierung in GEMS
Local EMS Modbus control with dynamic 1P/3P relay switching and grid fuse protection for KATHREIN AC wallboxes. (`experimentell`).

---

### 3.79 EEBUS EV-Ladestation (SHIP/SPINE — OPEV / OSCEV / EVCEM / EVSOC)

- **Template-ID**: `eebus_evse`
- **Hersteller / Marke**: EEBUS
- **Unterstützte Hardwaremodelle**: EEBUS-zertifizierte AC/DC-Wallboxen mit `SHIP 1.0.1` / `SPINE 1.3.0` (`OPEV`, `OSCEV`, `EVCEM`, `EVCC`, `EVSOC`)
- **Kommunikationsschnittstelle**: EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0` über TLS-Port `4712` mit mDNS-Erkennung & SKI-Kopplung)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Ladeleistung (W), Phasenströme (A), kumulierte Sitzungsenergie (kWh), Fahrzeugverbindungsstatus und standardisierter Fahrzeug-Ladezustand (`EVSOC` % sofern gemeldet).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Phasenbezogene `CEM OPEV` Überlastschutz-Limits (A/W) und `OSCEV` Sollwerte für PV-Überschussladen.

#### Praktische Rolle & Automatisierung in GEMS
Standardisierte lokale EEBUS-Wallbox-Steuerung ohne Cloud-Abhängigkeit: regelt EV-Laden nach PV-Überschuss, schützt die Hausanschlusssicherung, erfüllt §14a EnWG-Dimmung und unterstützt Ziel-SoC-Abfahrtsladen.

---

## 4. Intelligente Netzzähler & Energieanalysatoren (52 Geräte)

Netzzähler am Netzverknüpfungspunkt (PCC) bilden das Fundament des gesamten geschlossenen GEMS-Regelkreises. Sie erfassen kontinuierlich Netto-Netzbezug und -Einspeisung (W), Einzelphasenströme (L1, L2, L3 in A), Phasenspannungen (V), Energie-Zählwerke (kWh), gekoppelte Gaszählerstände (m³) sowie Viertelstunden-Spitzenwerte über optische deutsche mME/iMSys-SML/D0-Leseköpfe, DSMR/P1-Ports oder Hutschienen-Modbus-Zähler.

### 4.1 ABB A43 / A44 / B23 / B24 Energiezähler

- **Template-ID**: `abb_meter`
- **Hersteller / Marke**: ABB
- **Unterstützte Hardwaremodelle**: ABB A43, A44 (3-phasig Direkt/Wandler), B23, B24 (3-phasig Kompakt) Modbus-Zähler
- **Kommunikationsschnittstelle**: Modbus RTU über RS485-Ethernet-Gateway oder Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung Netzbezug/-einspeisung (W), Gesamte Wirkenergie Bezug/Einspeisung (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Netzfrequenz (Hz).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Hochpräzise Netzanschlusspunkt-Messung: liefert kontinuierliche 3-Phasen-Ströme für das GEMS-Phasenlastmanagement, VDE-AR-N 4105 Schieflastschutz und Hauptsicherungsüberwachung.

---

### 4.2 Acrel ADW300 Energiezähler

- **Template-ID**: `acrel_adw300`
- **Hersteller / Marke**: Acrel
- **Unterstützte Hardwaremodelle**: Acrel ADW300 Serie Funk- / Ethernet-3-Phasen-Multifunktionszähler
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W), Bezugs-/Einspeiseenergie (kWh), Wirkleistung je Phase (W), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Überwacht Hauptanschluss oder Unterverteilungen und liefert exakte Phasenbelastungen zur Wallbox-Strommodulation und Sicherungsüberwachung.

---

### 4.3 B+GE-TECH WS100 / DS100 Zähler

- **Template-ID**: `bgetech_ws100`
- **Hersteller / Marke**: B+GE-TECH
- **Unterstützte Hardwaremodelle**: B+GE-TECH WS100, DS100 Serie 3-Phasen-Hutschienen-Modbus-Zähler
- **Kommunikationsschnittstelle**: Modbus TCP / RTU Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Bezugs-/Einspeiseleistung in Echtzeit (W), Gesamtwirkenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Direkte Netzübergabemessung mit Echtzeit-Leistungswerten für PV-Überschussladen und Spitzenlastkappung.

---

### 4.4 Carlo Gavazzi EM112 / EM340 / EM540

- **Template-ID**: `carlogavazzi_em340`
- **Hersteller / Marke**: Carlo Gavazzi
- **Unterstützte Hardwaremodelle**: Carlo Gavazzi EM112 (1-phasig), EM340 (3-phasig Direkt), EM540 (Ultraschnell 3-phasig) Energiezähler
- **Kommunikationsschnittstelle**: Modbus RTU über RS485-USB-/Ethernet-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Wirkleistung (W), Gesamte Bezugs-/Einspeise-kWh, 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Ultraschneller Netzübergabezähler (insbesondere EM540) für verzögerungsfreie Drosselung von Wallboxen bei plötzlichen Haushaltslastspitzen.

---

### 4.5 Carlo Gavazzi EM24 (RS485/Ethernet)

- **Template-ID**: `carlogavazzi_em24`
- **Hersteller / Marke**: Carlo Gavazzi
- **Unterstützte Hardwaremodelle**: Carlo Gavazzi EM24 Serie 3-Phasen-Energiezähler (RS485- & Ethernet-LAN-Ausführungen)
- **Kommunikationsschnittstelle**: Modbus TCP / Modbus RTU Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W, vorzeichenbehaftet: + Bezug, - Einspeisung), Kumulierte Energieregister (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Bewährter Industriestandard-Zähler für PV-, Speicher- und Ladeanlagen mit deterministischer 1-Sekunden-Telemetrie für Lastmanagement und Spitzenlastkappung.

---

### 4.6 ESPHome DSMR / DLMS Smart Meter

- **Template-ID**: `esphome_meter`
- **Hersteller / Marke**: ESPHome
- **Unterstützte Hardwaremodelle**: ESPHome Smart-Meter-Gateway (P1-DSMR-Leser / DLMS / optische SML-IR-Leseköpfe auf ESP8266/ESP32)
- **Kommunikationsschnittstelle**: Lokale HTTP REST JSON-API (Standardport: 80, Endpunkt: `/sensor/grid_power` oder `/text_sensor/dsmr`)

#### Von GEMS Ausgelesene Telemetriedaten
Netzleistung in Echtzeit (W), Gesamte Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Gasverbrauch (m³).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen REST-Telemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Integriert WLAN-basierte ESPHome-Zählerleseköpfe ohne jegliche Cloud-Abhängigkeit in die lokale GEMS-Regelschleife.

---

### 4.7 Eastron SDM120 / SDM220 / SDM230 (1-Phasen-Zähler)

- **Template-ID**: `eastron_sdm120_230`
- **Hersteller / Marke**: Eastron
- **Unterstützte Hardwaremodelle**: Eastron SDM120, SDM220, SDM230 Serie 1-Phasen-Hutschienen-Modbus-Zähler
- **Kommunikationsschnittstelle**: Modbus RTU über RS485-Ethernet-Bridge oder USB-Adapter (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Gesamte Bezugs-/Einspeiseenergie (kWh), Phasenstrom (A), Netzspannung (V), Leistungsfaktor (cos φ).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Telemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Überwacht einphasige Netzanschlüsse, separate Wärmepumpenstromkreise oder einphasige PV-Wechselrichter.

---

### 4.8 Eastron SDM630 3-Phasen-Zähler

- **Template-ID**: `eastron_sdm630`
- **Hersteller / Marke**: Eastron
- **Unterstützte Hardwaremodelle**: Eastron SDM630 Modbus V2 / V3 / MCT 3-Phasen-Multifunktionszähler
- **Kommunikationsschnittstelle**: Modbus RTU über RS485-Gateway oder Modbus TCP (Standardport: 502 / Slave-ID: 1 / Baud: 9600)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Gesamtwirkleistung (W, Reg. `0x0034`), Bezugs-/Einspeiseenergie (kWh), Einzelphasenströme (L1, L2, L3 in A, Reg. `0x0006`), Einzelphasenspannungen (L1, L2, L3 in V, Reg. `0x0000`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Weit verbreiteter 3-Phasen-Hutschienenzähler: liefert die Basistelemetrie für Phasenlastausgleich, Schieflastüberwachung und PV-Überschussverteilung.

---

### 4.9 Eastron SDM72D / SMART X96 3-Phasen-Zähler

- **Template-ID**: `eastron_sdm72_x96`
- **Hersteller / Marke**: Eastron
- **Unterstützte Hardwaremodelle**: Eastron SDM72D-M / SDM72D-M-2, SDM72DR, SMART X96-1 / X96-5 Multifunktionszähler
- **Kommunikationsschnittstelle**: Direktes USB-RS485 RTU (`/dev/serial/by-id/...`, 9600 8N1) oder Modbus TCP über RS485-Ethernet-Bridge (Standardport: 502 / Slave-ID: 1 oder 2)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W, bidirektional Reg. `0x0034`), Bezugs- & Einspeiseenergie (`0x0048` / `0x004A` kWh), 3-phasige Ströme (L1, L2, L3 in A) und Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netz- oder PV-Erzeugungszähler-Telemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Unterstützt zwei Messrollen: (1) **Hauptnetzzähler (PCC)** für dynamisches Lastmanagement oder (2) **PV-Erzeugungszähler** (`pv_production`) zur AC-seitigen Erfassung von Bestands-Wechselrichtern ohne eigene Datenschnittstelle inkl. automatischer Vorzeichenkorrektur.

---

### 4.10 Eltako DSZ15DZMOD / DSZ16 Energiezähler

- **Template-ID**: `eltako_meter`
- **Hersteller / Marke**: Eltako
- **Unterstützte Hardwaremodelle**: Eltako DSZ15DZMOD-3x80A, DSZ16 Serie 3-Phasen-Modbus-Drehstromzähler
- **Kommunikationsschnittstelle**: Modbus RTU über RS485-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Präzise deutsche Hutschienen-Untermessung mit Echtzeit-Phasenströmen und Netzbilanz für den GEMS-Überlastschutz.

---

### 4.11 Finder 7M.24 / 7M.38 Energiezähler

- **Template-ID**: `finder_7m`
- **Hersteller / Marke**: Finder
- **Unterstützte Hardwaremodelle**: Finder Serie 7M (7M.24 1-phasig, 7M.38 3-phasig Bidirektionale MID-Modbus-Zähler)
- **Kommunikationsschnittstelle**: Modbus RTU über RS485-Bridge (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Bezugs-/Einspeise-Wirkenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
MID-zertifizierte Netz- und Untermessung für die geschlossene dynamische Ladestromregelung.

---

### 4.12 HomeWizard Energiezähler

- **Template-ID**: `homewizard_meter`
- **Hersteller / Marke**: HomeWizard
- **Unterstützte Hardwaremodelle**: HomeWizard Wi-Fi P1 Meter (HWE-P1), HomeWizard Wi-Fi kWh Meter (1-phasig & 3-phasig)
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API v1 (Standardport: 80, JSON-Endpunkt: `/api/v1/data`)

#### Von GEMS Ausgelesene Telemetriedaten
Netzwirkleistung (W), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Gaszählerstand (m³).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen lokale REST-API.

#### Praktische Rolle & Automatisierung in GEMS
Plug-and-Play-WLAN-Zählerauslesung im Sekundentakt ohne Steuerkabel; unterstützt vollständige Phasen- und Viertelstunden-Spitzenüberwachung.

---

### 4.13 Homey Energy Dongle (P1)

- **Template-ID**: `homey_p1`
- **Hersteller / Marke**: Homey
- **Unterstützte Hardwaremodelle**: Homey Energy Dongle (P1-WLAN-Gateway)
- **Kommunikationsschnittstelle**: Lokaler Netzwerk-UDP-Broadcast / HTTP (Standardport: 80)

#### Von GEMS Ausgelesene Telemetriedaten
Netzwirkleistung (W), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme und Spannungen.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Telemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Empfängt lokale Netzwerkmessdaten von Homey P1-Dongles für das GEMS-Dashboard und Lastmanagement.

---

### 4.14 Inepro PRO380-MOD / PRO1-MOD Zähler

- **Template-ID**: `inepro_pro380`
- **Hersteller / Marke**: Inepro
- **Unterstützte Hardwaremodelle**: Inepro PRO380-MOD, PRO1-MOD Serie 3- & 1-phasige Hutschienen-Modbus-Zähler
- **Kommunikationsschnittstelle**: Modbus RTU über RS485-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W), Bezugs-/Einspeise-kWh, 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Präzise MID-Hutschienenmessung mit 3-Phasen-Strömen für dynamisches Lastmanagement und Hauptsicherungsschutz.

---

### 4.15 Lovato DMG610 3-Phasen-Netzanalysator

- **Template-ID**: `lovato_dmg610`
- **Hersteller / Marke**: Lovato
- **Unterstützte Hardwaremodelle**: Lovato Electric DMG610, DMG800 Serie Digitale Netzanalysatoren
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Industrietauglicher Netzanalysator zum Schutz von Hauptzuleitungen und Transformatoren vor Überlast.

---

### 4.16 Loxone Miniserver

- **Template-ID**: `loxone_miniserver`
- **Hersteller / Marke**: Loxone
- **Unterstützte Hardwaremodelle**: Loxone Miniserver Gen 1 / Gen 2, Miniserver Compact (HTTP JSON-API)
- **Kommunikationsschnittstelle**: Lokale HTTP JSON-API (Standardport: 80 / 443, Endpunkt: `/jdev/sfs/getstatus`)

#### Von GEMS Ausgelesene Telemetriedaten
Aggregierte Hausleistung (W), Untermessungswerte (W), Gesamtenergiezähler (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen REST-Telemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Verbindet Loxone-Smart-Home-Installationen lokal mit GEMS und nutzt vorhandene Loxone-Zählerdaten als Netzreferenz.

---

### 4.17 Niko Home Control (NHC II)

- **Template-ID**: `niko_nhc`
- **Hersteller / Marke**: Niko
- **Unterstützte Hardwaremodelle**: Niko Home Control II (Connected Controller mit Energiemodul / Strommessklemmen)
- **Kommunikationsschnittstelle**: Lokale Hobby-API / REST (Standardport: 8884 oder 80, JSON-Endpunkt: `/hobby/v1/devices`)

#### Von GEMS Ausgelesene Telemetriedaten
Netzbezugs-/Einspeiseleistung in Echtzeit (W), Stromkreisleistungen (W), Kumulierte Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen lokale API.

#### Praktische Rolle & Automatisierung in GEMS
Nahtlose Integration bestehender Niko Home Control II Installationen zur Nutzung vorhandener Stromklemmen für Spitzenlastkappung.

---

### 4.18 P1 Smart Meter (Netzwerk/TCP)

- **Template-ID**: `p1_network`
- **Hersteller / Marke**: Generisch
- **Unterstützte Hardwaremodelle**: P1 Smart-Meter-Netzwerkbridge (TCP-/Ethernet-P1-Leser, Telnet-Bridges, ESP-P1, Ser2Net)
- **Kommunikationsschnittstelle**: Netzwerk-TCP-Socket-Stream (Standardport: 23, 8088 oder 8260, rohe DSMR-Telegramme)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung in Echtzeit (+ Bezug / - Einspeisung in W, OBIS `1.7.0` & `2.7.0`), Tarifzähler 1 & 2 (kWh), 3-phasige Ströme (`31.7.0`, `51.7.0`, `71.7.0`), 3-phasige Spannungen (`32.7.0`, `52.7.0`, `72.7.0`), 15-Minuten-Spitzenregister (`1.6.0`), Gasverbrauch (`0-1:24.2.1` m³).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen digitaler Telegrammstrom.

#### Praktische Rolle & Automatisierung in GEMS
Primäre LAN-Schnittstelle für abgesetzte P1-Zähler (DSMR 4.x/5.x & Fluvius) zur präzisen Viertelstunden- und Phasenlastregelung.

---

### 4.19 P1 Smart Meter (USB/Seriell)

- **Template-ID**: `p1_serial`
- **Hersteller / Marke**: Generisch
- **Unterstützte Hardwaremodelle**: Direktes serielles P1-Smart-Meter-Kabel (Aktives USB-auf-RJ12-P1-Kabel)
- **Kommunikationsschnittstelle**: Direkte serielle TTY-Schnittstelle (`/dev/ttyUSB0` oder `/dev/ttyAMA0`, Baud: 115200 für DSMR 4/5, 9600 für DSMR 2/3)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung in Echtzeit (W, OBIS `1.7.0`/`2.7.0`), Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (A) und Spannungen (V), Viertelstunden-Maximalleistung (`1.6.0` W), Gasvolumen (m³).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen digitaler Telegrammstrom.

#### Praktische Rolle & Automatisierung in GEMS
Latenzfreie Direktverbindung zu DSMR/P1-Zählern mit CRC-geprüften 1-Sekunden-Telegrammen als Basis für subsekundenschnelles EV-Lastmanagement.

---

### 4.20 SMA Energy Meter 2.0 / Data Manager M (Modbus TCP)

- **Template-ID**: `sma_energymeter`
- **Hersteller / Marke**: SMA
- **Unterstützte Hardwaremodelle**: SMA Energy Meter 2.0, Sunny Home Manager 2.0, SMA Data Manager M (Speedwire / Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP / Speedwire (Standardport: 502 / Slave-ID: 2 oder 126)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Netzbezugs-/Einspeiseleistung (W), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Wirkleistungsbegrenzungs-Weiterleitung (über SMA Data Manager) bzw. Netzübergabemessung.

#### Praktische Rolle & Automatisierung in GEMS
Erfasst die Leistung am Netzverknüpfungspunkt in SMA-Anlagen für PV-Überschussführung, §14a-EnWG-PV-Verrechnung und Wirkleistungsabregelung.

---

### 4.21 Schneider Electric Acti9 iEM3000 / PM3200 Serie

- **Template-ID**: `schneider_iem3000`
- **Hersteller / Marke**: Schneider Electric
- **Unterstützte Hardwaremodelle**: Schneider Electric Acti9 iEM3150, iEM3155, iEM3255, PowerLogic PM3200 Serie
- **Kommunikationsschnittstelle**: Modbus RTU über RS485-Gateway oder Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W), Wirkenergie Bezug/Einspeisung (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Gewerbliche und private Verteilermessung mit deterministischer Phasenstromtelemetrie zum Schutz vor Überlastung.

---

### 4.22 Shelly 3EM (Gen 1 3-Phasen-Zähler)

- **Template-ID**: `shelly_3em`
- **Hersteller / Marke**: Shelly
- **Unterstützte Hardwaremodelle**: Shelly 3EM (Gen 1 3-Phasen-WLAN-Energiezähler mit 120-A-Klappwandlern)
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API (Standardport: 80, JSON-Endpunkt: `/status`)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W), Phasenleistungen (W), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), Bezugs-/Einspeiseenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Integrierter 10-A-Schaltausgang (Ein / Aus über `/relay/0?turn=on`).

#### Praktische Rolle & Automatisierung in GEMS
Schnelle 3-Phasen-Wandlermessung über lokales WLAN; der integrierte Relaisausgang kann zusätzlich thermische Lasten schalten oder bei Spitzen abwerfen.

---

### 4.23 Shelly Pro 3EM / Gen3 3EM-63T (3-Phasen-Zähler)

- **Template-ID**: `shelly_pro_3em`
- **Hersteller / Marke**: Shelly
- **Unterstützte Hardwaremodelle**: Shelly Pro 3EM, Shelly Pro 3EM-400, Shelly Gen3 3EM-63T (Hutschiene Ethernet/WLAN)
- **Kommunikationsschnittstelle**: Lokales Gen 2/3 HTTP-RPC (Standardport: 80, JSON-Endpunkt: `/rpc/EM.GetStatus`)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Wirkleistung über alle Phasen (W), Einzelphasenleistung (W), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V), 4-Quadranten-Energiezähler (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Integrierter Zusatz-Relaisausgang (Ein / Aus über `/rpc/Switch.Set`).

#### Praktische Rolle & Automatisierung in GEMS
Hochzuverlässiger Ethernet-Hutschienenzähler: liefert Echtzeit-Phasendaten für subsekundenschnelle Wallbox-Regelung und steuert über den Zusatzkontakt Wärmepumpen oder Warmwasser.

---

### 4.24 Siemens SENTRON (PAC2200 / 7KT1665 Zähler)

- **Template-ID**: `siemens_pac2200`
- **Hersteller / Marke**: Siemens
- **Unterstützte Hardwaremodelle**: Siemens SENTRON PAC2200, 7KT1665 Serie 3-Phasen-Modbus-Energiezähler
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W), Kumulierte Bezugs-/Einspeiseenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Industrietaugliche deutsche Präzisionsmessung zur Überwachung der Netzanschlusskapazität, Lastabwurfsteuerung und Wirtschaftlichkeitsanalyse.

---

### 4.25 Socomec COUNTIS E24/E34/E44 / DIRIS A-40

- **Template-ID**: `socomec_meter`
- **Hersteller / Marke**: Socomec
- **Unterstützte Hardwaremodelle**: Socomec COUNTIS E24, E34, E44 Serie, DIRIS A-40 Multifunktions-Energiezähler
- **Kommunikationsschnittstelle**: Modbus RTU über RS485-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Gesamtwirkleistung (W), Wirkenergie Bezug/Einspeisung (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Präzise 3-Phasen-Messung im Gewerbe- und Wohnbereich zur symmetrischen Wallbox-Auslastung und Sicherungsüberwachung.

---

### 4.26 WAGO Serie 879 (879-3000 / 879-3020 / 879-3040)

- **Template-ID**: `wago_879`
- **Hersteller / Marke**: WAGO
- **Unterstützte Hardwaremodelle**: WAGO Serie 879 (879-3000, 879-3020, 879-3040 3-Phasen-Hutschienen-Energiezähler)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung (W), Gesamtwirkenergie (kWh), 3-phasige Ströme (L1, L2, L3 in A), 3-phasige Spannungen (L1, L2, L3 in V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Präziser deutscher Hutschienenzähler: überträgt 3-Phasen-Ströme und -Spannungen in Echtzeit für Hauptsicherungsschutz, Schieflastbegrenzung und PV-Überschussberechnung.

---

### 4.27 Accuenergy AcuRev / Acuvim Serie Energiezähler

- **Template-ID**: `accuenergy_meter`
- **Hersteller / Marke**: Accuenergy
- **Unterstützte Hardwaremodelle**: Accuenergy Acuvim II, AcuRev 1310, AcuRev 2100 Mehrkanal-Unterzähler
- **Kommunikationsschnittstelle**: Modbus TCP / RTU über RS485-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzwirkleistung in Echtzeit (W), Gesamtenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Hochpräzise 3-Phasen-Netzübergabeüberwachung und Phasenlastsymmetrierung für Gewerbe- und Wohnanlagen.

---

### 4.28 Algodue UPM209 / UPM309 Serie Netzanalysator

- **Template-ID**: `algodue_meter`
- **Hersteller / Marke**: Algodue
- **Unterstützte Hardwaremodelle**: Algodue UPM209, UPM309 3-Phasen-Netzanalysatoren
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über RS485-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzwirkleistung in Echtzeit (W), Gesamtenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Kontinuierliche Netzaustauschmessung, Leistungsfaktorüberwachung und Leistungsschalterschutz.

---

### 4.29 Chint DTSU666 / DTSU666-H 3-Phasen-Zähler

- **Template-ID**: `chint_dtsu666`
- **Hersteller / Marke**: Chint
- **Unterstützte Hardwaremodelle**: Chint DTSU666, DTSU666-H 3-Phasen-Direkt- & Wandler-Energiezähler
- **Kommunikationsschnittstelle**: Modbus RTU über RS485 / Modbus-TCP-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzwirkleistung in Echtzeit (W), Bezugs- & Einspeiseenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Standardisierter bidirektionaler 3-Phasen-Netzzähler für PV-Überschussberechnung und dynamische Wallbox-Modulation.

---

### 4.30 Hager ECM / ECR / ECP Energiezähler

- **Template-ID**: `hager_meter`
- **Hersteller / Marke**: Hager
- **Unterstützte Hardwaremodelle**: Hager ECM, ECR, ECP und SM103E 1- und 3-Phasen-Energiezähler
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über Agardio / IP-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Hutschienen-Messung im Zählerschrank mit subsekundenschneller Phasentelemetrie für den GEMS-Überlastschutz.

---

### 4.31 Janitza UMG Serie Netzanalysator

- **Template-ID**: `janitza_umg`
- **Hersteller / Marke**: Janitza
- **Unterstützte Hardwaremodelle**: Janitza UMG 96RM, UMG 604, UMG 509 Spannungsqualitäts- & Netzanalysatoren
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Netzspannungen (V), Frequenz (Hz).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Hochpräzise industrielle deutsche Netzanalyse mit hochfrequenter Leistungsfluss- und Schieflasterfassung.

---

### 4.32 Kamstrup Energiezähler (Modbus-Gateway)

- **Template-ID**: `kamstrup_meter`
- **Hersteller / Marke**: Kamstrup
- **Unterstützte Hardwaremodelle**: Kamstrup OMNIPOWER und MULTICAL Strom- & Wärmezähler
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über M-Bus- / Modbus-Gateway (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Integriert Versorger-Stromzähler und Fernwärme-Unterzähler in die GEMS-Gesamtenergiebilanz.

---

### 4.33 Landis+Gyr Industrie- & Gewerbezähler

- **Template-ID**: `landisgyr_meter`
- **Hersteller / Marke**: Landis+Gyr
- **Unterstützte Hardwaremodelle**: Landis+Gyr E550, E650, E850 Industrie- & Gewerbezähler
- **Kommunikationsschnittstelle**: Modbus RTU / TCP über Kommunikationseinheit (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzleistung in Echtzeit (W), Bezugs- & Einspeiseenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Überwacht große Gewerbe- und Industrieanschlusspunkte zur zuverlässigen Einhaltung dynamischer Lastspitzengrenzen.

---

### 4.34 Phoenix Contact EMpro Energiemessgerät

- **Template-ID**: `phoenix_empro`
- **Hersteller / Marke**: Phoenix Contact
- **Unterstützte Hardwaremodelle**: Phoenix Contact EMpro EEM-MA370, EEM-MB370 Serie
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Überträgt 3-Phasen-Netzübergabemesswerte in Echtzeit an GEMS für verzögerungsfreie PV-Überschussregelung.

---

### 4.35 Weidmüller Energiemessgerät (500 / 600 / 700)

- **Template-ID**: `weidmuller_meter`
- **Hersteller / Marke**: Weidmüller
- **Unterstützte Hardwaremodelle**: Weidmüller Energy Meter 525, 610, 700 Serie
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzleistung in Echtzeit (W), Bezugsenergie (kWh), Phasenströme (L1, L2, L3 in A), Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Industrietaugliche Leistungsmessung für Mehrparteien- und Liegenschafts-Unterverteilungen.

---

### 4.36 YouLess LS120 Impuls- & P1-Zähler

- **Template-ID**: `youless_ls120`
- **Hersteller / Marke**: YouLess
- **Unterstützte Hardwaremodelle**: YouLess LS120 Optischer Impuls- & P1-Dongle
- **Kommunikationsschnittstelle**: Lokale HTTP REST-API (Standardport: 80, Endpunkt: `/a?f=j`)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzleistung in Echtzeit (W), Gesamte Bezugsenergie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen Netztelemetrie.

#### Praktische Rolle & Automatisierung in GEMS
Liest digitale P1-Ports oder optische Ferraris-/LED-Zähler lokal über LAN ohne Cloud-Abonnement aus.

---

### 4.37 Fronius Smart Meter IP / Solar API v1

- **Template-ID**: `fronius_smartmeter_ip`
- **Hersteller / Marke**: Fronius
- **Unterstützte Hardwaremodelle**: Fronius Smart Meter IP, TS 65A-3, TS 5kA-3, TS 100A-1 (Direkt-IP oder über Fronius-Wechselrichter)
- **Kommunikationsschnittstelle**: Lokale HTTP Fronius Solar API v1 (`GET /solar_api/v1/GetMeterRealtimeData.cgi?Scope=Device&DeviceId=0`)

#### Von GEMS Ausgelesene Telemetriedaten
Vorzeichenbehaftete Netto-Netzleistung (W), Bezugs- & Einspeiseenergie (kWh), vorzeichenbehaftete Phasenströme (L1, L2, L3 in A), Phasenspannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen

#### Praktische Rolle & Automatisierung in GEMS
Verkabelungsfreie lokale HTTP-Netzübergabemessung für Fronius-Systeme mit richtungsgenauen Phasenströmen für Sicherungsschutz und Spitzenlastkappung.

---

### 4.38 Huawei EMMA-A02 / DTSU666-H Smart Power Sensor

- **Template-ID**: `huawei_emma`
- **Hersteller / Marke**: Huawei
- **Unterstützte Hardwaremodelle**: Huawei EMMA-A02 Energy Management Assistant, Huawei Smart Power Sensor DTSU666-H / DDSU666-H
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Port: 502, Holding `31633`–`31666` auf EMMA-A02 & `2102`–`2175` Float32 auf DTSU666-H)

#### Von GEMS Ausgelesene Telemetriedaten
Vorzeichenbehaftete Netzanschlusspunkt-Leistung (W), Bezugs- & Einspeiseenergie (kWh), vorzeichenbehaftete 3-Phasen-Ströme (A), 3-Phasen-Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen

#### Praktische Rolle & Automatisierung in GEMS
Hochgeschwindigkeits-Netzübergabetelemetrie für Huawei SUN2000 & LUNA2000 Anlagen mit EMMA-A02 oder RS485-Leistungssensor.

---

### 4.39 KOSTAL Smart Energy Meter (KSEM G1 / G2)

- **Template-ID**: `kostal_ksem`
- **Hersteller / Marke**: KOSTAL
- **Unterstützte Hardwaremodelle**: KOSTAL Smart Energy Meter G1 & G2 (Hutschienen-Ethernet- / RS485-Netzzähler)
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Standard-Unit-ID: 71, Holding-Register `0`–`143` & `512`–`519`)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Bezugs- & Einspeiseleistung (`0,1 W`), Bezugs- & Einspeiseenergie (`0,1 Wh` -> kWh), richtungsabhängige Phasenströme (A) & Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen

#### Praktische Rolle & Automatisierung in GEMS
Subsekundenschnelle Ethernet-Hutschienenmessung am Netzverknüpfungspunkt mit richtungsgenauen Phasenströmen für DLB, Schieflastschutz und Spitzenlastkappung.

---

### 4.40 Tasmota SML / OBIS Optischer IR-Lesekopf & EcoTracker

- **Template-ID**: `tasmota_sml`
- **Hersteller / Marke**: Tasmota
- **Unterstützte Hardwaremodelle**: Tasmota SML / OBIS / DLMS Optische WLAN-IR-Leseköpfe (Hichi, BitShake) & everHome EcoTracker
- **Kommunikationsschnittstelle**: Lokale HTTP JSON-API (`/cm?cmnd=Status%208` StatusSNS & EcoTracker `/v1/json`)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzleistung in Echtzeit (W), Gesamte Bezugs- & Einspeisezählerstände (kWh), Phasenströme (A) & Spannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen

#### Praktische Rolle & Automatisierung in GEMS
Cloudfreie optische WLAN-Infrarotauslesung für moderne europäische und deutsche Digitalzähler ohne RJ12-P1-Schnittstelle.

---

### 4.41 Benutzerdefinierter Modbus-Energiezähler (UI-Registerprofil)

- **Template-ID**: `custom_modbus_meter`
- **Hersteller / Marke**: Custom Modbus
- **Unterstützte Hardwaremodelle**: Jeder Modbus TCP oder RS-485 RTU Hutschienen-Netzanalysator oder PV-Erzeugungszähler über den zertifizierten UI-Registerprofil-Editor
- **Kommunikationsschnittstelle**: Modbus TCP / RTU (Konfigurierbarer Port oder `/dev/serial/by-id/*` Bus, Unit-ID, `FC03`/`FC04` Input- & Holding-Register)

#### Von GEMS Ausgelesene Telemetriedaten
UI-zugeordnete Netto-Netz- oder PV-Leistung (W), Bezugs- & Einspeisezähler (kWh), Phasenströme (`L1, L2, L3` in A) & Spannungen (`L1, L2, L3` in V) über alle Byte-Reihenfolgen (`ABCD`, `CDAB`, `BADC`, `DCBA`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen

#### Praktische Rolle & Automatisierung in GEMS
Bietet verifizierte benutzerdefinierte Registerzuordnung mit Ein-Klick-Livetest für industrielle und regionale Modbus-Energiezähler (als Hauptnetzzähler oder PV-Unterzähler).

---

### 4.42 Deutscher Smart Meter (mME / iMSys Optischer SML / D0 IR-Lesekopf)

- **Template-ID**: `sml_usb_ir`
- **Hersteller / Marke**: Volkszähler / Weidmann / Hichi / Iskra / EMH / Landis+Gyr / Holley / EasyMeter
- **Unterstützte Hardwaremodelle**: Deutsche Moderne Messeinrichtungen (mME) & Intelligente Messsysteme (iMSys) (Iskra MT681/MT175, EMH eHZ/mMe4.0, Landis+Gyr E320, Holley DTZ541, EasyMeter Q3A/Q3M) mit optischem USB-IR-Lesekopf (Volkszähler, Weidmann Elektronik, Hichi USB IR)
- **Kommunikationsschnittstelle**: Serielle USB-Optik-IR-Schnittstelle — Standardport: `/dev/ttyUSB0` oder `/dev/serial/by-id/*`, 9600 Baud `8N1` (`7E1` D0-Option), Binäres SML v1 (`1b1b1b1b`) & IEC 62056-21 Modus D0

#### Von GEMS Ausgelesene Telemetriedaten
Augenblickliche Netto-Netzwirkleistung (OBIS `16.7.0`, `15.7.0` oder `1.7.0`–`2.7.0` W), Kumulierte Bezugs- & Einspeiseenergie (OBIS `1.8.0` & `2.8.0` kWh), Phasenwirkleistungen & Phasenströme (OBIS `36.7.0`/`56.7.0`/`76.7.0` & `31.7.0`/`51.7.0`/`71.7.0`), Phasenspannungen (OBIS `32.7.0`/`52.7.0`/`72.7.0` V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur-Lesen

#### Praktische Rolle & Automatisierung in GEMS
Direkte cloudfreie optische USB-Auslesung deutscher mME- und iMSys-Haushaltszähler (über PIN-freigeschaltete optische INFO-Schnittstelle): liefert 1-Hz-Nettoleistung und Phasenströme für §14a-EnWG-EMS-Steuerung mit PV-Verrechnung, VDE-AR-N 4105 4,6-kVA-Schieflastbegrenzung und 60-%-EEG-Einspeisebegrenzung.

---

### 4.43 Enedis Linky TIC Smart Meter (USB Seriell)

- **Template-Kennung**: `linky_tic_serial`
- **Hersteller / Anbieter**: Enedis
- **Unterstützte Gerätemodelle**: Französische Enedis-Linky-Zähler (1- & 3-phasig) via USB-TIC-Optokoppler (Mode Historique `1200 7E1` & Mode Standard `9600 7E1`)
- **Kommunikationsschnittstelle**: USB Seriell TIC — `/dev/ttyUSB0`, `9600` Baud `7E1` (oder `1200` Baud `7E1`), Enedis-Prüfsummenprüfung

#### Von GEMS gelesene Telemetriedaten
Momentane Netzleistung (`SINSTS`/`SINSTI`/`PAPP`), Bezug/Einspeisung (`EAST`/`EAIT`/`BBRH*` kWh), Phasenströme & -spannungen, Live EDF-Tempo-Farben (`PTEC`/`DEMAIN`/`STGE`).

#### Steuerbare Sollwerte & geschriebene Daten
Autonom / Nur Lesen

#### Was GEMS konkret mit diesem Gerät macht
Cloud-freie USB-TIC-Auslesung mit Live-Dekodierung der EDF-Tempo-Farben (Blau/Weiß/Rot) für Nacht-Speichervorladung, Rot-Spitzen-Lastabwurf und CACSI-Nulleinspeisung.

---

### 4.44 Enedis Linky TIC Gateway (LAN TCP / Lokales HTTP JSON)

- **Template-Kennung**: `linky_tic_network`
- **Hersteller / Anbieter**: Enedis
- **Unterstützte Gerätemodelle**: Lokale LAN-/WLAN-Linky-TIC-Bridges (Tasmota `StatusSNS.TIC`, Denky D4, ESPHome, TCP-Port `23`)
- **Kommunikationsschnittstelle**: Lokales LAN TCP (Port `23`) oder lokaler HTTP-JSON-Endpunkt

#### Von GEMS gelesene Telemetriedaten
Momentanleistung (`SINSTS`/`SINSTI`/`PAPP`), Zählerstände (`EAST`/`EAIT`/`BBRH*` kWh), Phasenströme/-spannungen, Live EDF-Tempo-Status.

#### Steuerbare Sollwerte & geschriebene Daten
Autonom / Nur Lesen

#### Was GEMS konkret mit diesem Gerät macht
Liest Linky-TIC-Telemetrie und EDF-Tempo-Farben lokal über das Netzwerk ohne direkte USB-Leitung zum Zählerschrank.

---

### 4.45 Österreich / Schweiz Smart Meter DLMS AES-128 (USB P1 / M-Bus)

- **Template-Kennung**: `austria_smartmeter_serial`
- **Hersteller / Anbieter**: DLMS / DACH
- **Unterstützte Gerätemodelle**: Österreichische & Schweizer Smart Meter mit Kundenschnittstelle P1 / M-Bus (Landis+Gyr E450/E350, Kaifa MA309, Iskra AM550, Sagemcom T210 — Wiener Netze, Netz NÖ, EVN, Energie AG, Salzburg Netz, EKZ, BKW, ewz)
- **Kommunikationsschnittstelle**: USB Seriell — `115200` Baud `8N1` (P1) oder `2400` Baud `8E1` (M-Bus), HDLC (`0x7E`, CRC-16/X-25) & M-Bus, lokale DLMS-Entschlüsselung (`0xDB`) AES-128-GCM / AES-128-CTR

#### Von GEMS gelesene Telemetriedaten
Wirkleistung Bezug/Einspeisung (`1.7.0`/`2.7.0` W), Zählerstände (`1.8.0`/`2.8.0` kWh), Phasenspannungen (`32.7.0`/`52.7.0`/`72.7.0` V) und -ströme (`31.7.0`/`51.7.0`/`71.7.0` A).

#### Steuerbare Sollwerte & geschriebene Daten
Autonom / Nur Lesen (optionaler 32-stelliger Hex-AES-128-GUEK-Schlüssel lokal gespeichert)

#### Was GEMS konkret mit diesem Gerät macht
Entschlüsselt Kundenschnittstellen-Telegramme 100 % lokal auf dem Edge-Controller für 1-Hz-Lastmanagement, Eigenverbrauch und physische ZEV/LEG/EEG-Energiegemeinschaften.

---

### 4.46 Österreich / Schweiz Smart Meter DLMS Gateway (LAN TCP / SHRDZM HTTP)

- **Template-Kennung**: `austria_smartmeter_network`
- **Hersteller / Anbieter**: DLMS / DACH
- **Unterstützte Gerätemodelle**: SHRDZM-SmartMeter-Module, ESPHome-DLMS-Bridges und Seriell-zu-Ethernet-TCP-Gateways
- **Kommunikationsschnittstelle**: Lokaler LAN-TCP-Stream (optional mit AES-128-Schlüssel) oder lokaler SHRDZM-HTTP-JSON-Endpunkt

#### Von GEMS gelesene Telemetriedaten
Wirkleistung (`1.7.0`/`2.7.0` W), Energie (`1.8.0`/`2.8.0` kWh), 3-Phasen-Spannungen und -Ströme.

#### Steuerbare Sollwerte & geschriebene Daten
Autonom / Nur Lesen

#### Was GEMS konkret mit diesem Gerät macht
Bindet österreichische und Schweizer Smart Meter über das lokale Netzwerk für Hausanschlussschutz, EPEX-`AT`/`CH`-Optimierung und Schweizer HT/NT-Tarife ein.
---

### 4.47 Shelly PM1 / Plus PM Mini / Pro PM (Read-Only Sub-Meter)

- **Template-ID**: `shelly_pm_meter`
- **Hersteller / Marke**: Shelly
- **Unterstützte Hardwaremodelle**: Shelly PM Mini Gen3, Plus PM Mini, Pro PM (Gen2+)
- **Kommunikationsschnittstelle**: Local HTTP RPC Port 80 (`/rpc/PM1.GetStatus` / `/rpc/Switch.GetStatus`)

#### Von GEMS Ausgelesene Telemetriedaten
Active Power (`apower` W), Voltage (V), Signed Current (A), Import Energy (`aenergy.total` Wh → kWh), Returned Energy (`ret_aenergy.total` Wh → kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur Lesen

#### Praktische Rolle & Automatisierung in GEMS
Reiner Nur-Lesen-Einkanal-Unterzähler über `/rpc/PM1.GetStatus` (mit gecachtem `/rpc/Switch.GetStatus`-Fallback). Bietet keine Schaltfunktion, sodass kritische Verbraucher niemals versehentlich abgeschaltet werden.

---

### 4.48 Schneider Electric PowerTag Energy (Panel Server / Smartlink)

- **Template-ID**: `schneider_powertag`
- **Hersteller / Marke**: Schneider Electric
- **Unterstützte Hardwaremodelle**: Acti9 PowerTag Energy 63 / M250 / M630 / F160 / Rope via PAS600 / PAS800 / Smartlink
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Virtual Unit IDs `100+`)

#### Von GEMS Ausgelesene Telemetriedaten
Total Active Power (`0x0BF3` Float32 W), Per-Phase Power (`0x0BED` W), Phase Currents (`0x0BB7` A), L-N Voltages (`0x0BD3` V), Delivered Energy (`0x0C87` Int64 Wh), Received Energy (`0x0C8B` Int64 Wh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur Lesen

#### Praktische Rolle & Automatisierung in GEMS
Nur-Lesen-Monitoring für drahtlose Schneider Electric PowerTag Energy Sensoren hinter EcoStruxure Panel Server oder PowerTag Link (virtuelle Unit-IDs `100+`, direkte Watt-Skalierung, `NaN`/Sentinel-Schutz).

---

### 4.49 Chargee Sparky / Flint P1 Smart Meter (Local HTTP)

- **Template-ID**: `chargee_sparky_p1`
- **Hersteller / Marke**: Chargee
- **Unterstützte Hardwaremodelle**: Chargee Sparky (fw 95+), Chargee Flint (fw 105+)
- **Kommunikationsschnittstelle**: Local Wi-Fi HTTP Port 80 (`/api/v1/data` JSON & `/api/v1/telegram` DSMR)

#### Von GEMS Ausgelesene Telemetriedaten
Net Grid Power (W), Import & Export Energy (kWh), Phase Voltages (V) & Currents (A), Gas/Water (m³), Quarter-Hour & Monthly Peak (W), Serial Number (`/api`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Autonom / Nur Lesen

#### Praktische Rolle & Automatisierung in GEMS
Cloud-freie lokale WLAN-P1-Integration über `/api/v1/data` JSON mit automatischem Fallback auf rohe DSMR-Telegramme unter `/api/v1/telegram` und Seriennummernabruf über `/api`.

---

### 4.50 Smappee Genius Flex Energiezähler (Lokales MQTTS)

- **Template-ID**: `smappee_genius_flex_mqtt`
- **Hersteller / Marke**: Smappee
- **Unterstützte Hardwaremodelle**: Smappee Genius Flex Energy Controller (Local MQTT API App, Port 443)
- **Kommunikationsschnittstelle**: Lokales MQTTS Port 443 (TLS, selbstsigniertes LAN-Zertifikat, MQTT-v3.1.1-Zugangsdaten, abonniert `metering/#`)

#### Von GEMS Ausgelesene Telemetriedaten
Aggregierte Netz-/Erzeugungs-/Speicherleistung (`metering/totals/power`, 5-s-Takt), Phasenströme/-spannungen (`metering/grid/<id>/*`) und kumulierte Bezugs-/Einspeiseenergie (Wh -> kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrieabonnement (keine Schreibbefehle; für lokale Wallbox-Steuerung mit `smappee_genius_flex` Modbus TCP kombinieren).

#### Praktische Rolle & Automatisierung in GEMS
Lokale LAN-Energiemessung für Smappee-Genius-Flex-Anlagen (inkl. PV-Erzeugungszählerrolle) ohne Cloud-Polling (`experimentell`, Live-Hardwaretest ausstehend).

---

### 4.51 Accuenergy AcuRev 2100 / 4100 Multi-Circuit Submeter (Modbus TCP)

- **Template-ID**: `accuenergy_multicircuit`
- **Hersteller / Marke**: Accuenergy
- **Unterstützte Hardwaremodelle**: Accuenergy AcuRev 2100 / 2000 / 4100 Multi-Circuit Meters
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Float32 total active power (W), import/export energy (kWh), and 3-phase line voltages & currents (`16384+`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Lese-Telemetrie (Monitor-Only)

#### Praktische Rolle & Automatisierung in GEMS
Commercial multi-circuit PCC and PV sub-metering over Modbus TCP/RTU for site energy balancing. (`experimentell`).

---

### 4.52 EEBUS Smart Meter / SMGW (SHIP/SPINE — MA-MGCP / MA-MPC)

- **Template-ID**: `eebus_meter`
- **Hersteller / Marke**: EEBUS
- **Unterstützte Hardwaremodelle**: EEBUS-fähige Smart Meter Gateways (SMGW), CLS-Zähler und `MA-MGCP` / `MA-MPC` Netzanschlusspunktzähler
- **Kommunikationsschnittstelle**: EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0` über TLS-Port `4712` mit mDNS-Erkennung & SKI-Kopplung)

#### Von GEMS Ausgelesene Telemetriedaten
Netto-Netzbezug/-einspeiseleistung (W), kumulierte Bezugs- & Einspeiseenergie (kWh), 3-Phasen-Ströme (A) und Phasenspannungen (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Nur-Lese-Telemetrie)

#### Praktische Rolle & Automatisierung in GEMS
Übernimmt standardisierte lokale EEBUS `MA-MGCP` / `MA-MPC` Netzanschluss-Telemetrie in den 1-Hz-Regelkreis von GEMS für PV-Überschussberechnung, Hausanschlussschutz und Lastspitzenkappung.

---

## 5. Intelligente Relais, Heizstäbe & Wärmepumpen (34 Geräte)

Intelligente Relais, stufenlose PV-Heizleistungsregler, FNN-Steuerbox-Schnittstellen und Wärmepumpen-Gateways steuern thermische Großverbraucher — wie SG-Ready- und Modbus-TCP-Wärmepumpen, Warmwasser-Einschraubheizkörper und Umwälzpumpen. GEMS aktiviert diese Lasten dynamisch bei PV-Überschuss oder günstigen/negativen Börsenstrompreisen und setzt §14a-EnWG- sowie §9-EEG-Signale mit striktem Verdichter-Taktschutz um.

### 5.1 Generisches HTTP-Relais

- **Template-ID**: `generic_relay`
- **Hersteller / Marke**: Generisch
- **Unterstützte Hardwaremodelle**: Generisches HTTP-REST-Relais (ESP8266, ESP32, Tasmota, Shelly Gen1, eigene Mikrocontroller)
- **Kommunikationsschnittstelle**: Lokales HTTP REST (Standardport: 80 / 8080, konfigurierbare URL-Endpunkte für Status und Schalten)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistungsaufnahme des geschalteten Verbrauchers (W, optional falls gemessen).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Relais-/Schützausgangsstatus (Einschalten / Ausschalten).

#### Praktische Rolle & Automatisierung in GEMS
Automatisierte Schützsteuerung: schaltet Warmwasser-Heizstäbe, Poolpumpen oder ohmsche Verbraucher ein, sobald der PV-Überschuss konfigurierbare Schwellenwerte überschreitet, inklusive Mindestlauf- und Ruhezeithysterese.

---

### 5.2 Shelly Plus 1PM / Pro 1PM / Plug S (Relais & Leistungsmessung)

- **Template-ID**: `shelly_plus_1pm`
- **Hersteller / Marke**: Shelly
- **Unterstützte Hardwaremodelle**: Shelly Plus 1PM, Shelly Pro 1PM, Shelly Plug S, Shelly Pro 2PM (Gen 2 / Gen 3 Mongoose OS)
- **Kommunikationsschnittstelle**: Lokales Gen 2/3 HTTP-RPC (Standardport: 80, Endpunkte: `/rpc/Switch.Set`, `/rpc/Switch.GetStatus`)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung des Verbrauchers (W), Kumulierter Energieverbrauch (kWh), Gerätetemperatur (°C), Versorgungsspannung (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Relaisausgangsstatus (Ein / Aus über `/rpc/Switch.Set`).

#### Praktische Rolle & Automatisierung in GEMS
SG-Ready Wärmepumpen-Boost & Verbraucherautomatisierung: aktiviert SG-Ready Betriebszustand 3 oder Heizstäbe bei PV-Überschuss und negativen Spotpreisen unter lückenloser Leistungserfassung.

---

### 5.3 Modbus Digitales E/A-Relaismodul

- **Template-ID**: `modbus_relay`
- **Hersteller / Marke**: Modbus Relais / I/O
- **Unterstützte Hardwaremodelle**: Waveshare Modbus RTU/TCP Relay, ADAM-4000/6000, Moxa ioLogik, Kincony Modbus-Relais
- **Kommunikationsschnittstelle**: Modbus TCP / RTU über RS485 (Standardport: 502 / Slave-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Digitale Eingangs- / Ausgangszustände der Spulen (Offen / Geschlossen).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Relaisspulen-Ansteuerung (Coil 1–8 Ein / Aus).

#### Praktische Rolle & Automatisierung in GEMS
Industrietaugliche Schützschaltung für Hochstromverbraucher, dreiphasige Heizregister und Lastabwurf bei Leistungsspitzen.

---

### 5.4 SG-Ready Wärmepumpe (Daikin/Nibe/Bosch/Vaillant/Panasonic)

- **Template-ID**: `sgready_heatpump`
- **Hersteller / Marke**: SG-Ready (Daikin, Nibe, Bosch, Vaillant, Panasonic, Mitsubishi, Stiebel Eltron, Wolf)
- **Unterstützte Hardwaremodelle**: Standardisierte 4-Stufen-SG-Ready-Wärmepumpen über zwei verknüpfte Relaiskanäle (`sgready_relay1_id` + `sgready_relay2_id`, z. B. Shelly- oder Modbus-Relais) oder lokales HTTP-REST-Gateway
- **Kommunikationsschnittstelle**: Doppelrelais-4-Stufen-Kopplung (`[1,0]`, `[0,0]`, `[0,1]`, `[1,1]`) oder lokales HTTP REST (`/api/sgready`)

#### Von GEMS Ausgelesene Telemetriedaten
4-Stufen-SG-Ready-Betriebszustand (Stufe 1 `[1,0]`: EVU-Sperre / Stufe 2 `[0,0]`: Normalbetrieb / Stufe 3 `[0,1]`: PV- & Niedrigtarif-Empfehlung / Stufe 4 `[1,1]`: Anlaufbefehl/Zwangsboost), elektrische Gesamtleistung (W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Vollständige 4-Stufen-SG-Ready-Ansteuerung (`Stufe 1` §14a-EnWG-/Spitzenlast-Sperre mit max. 2 h Begrenzung, `Stufe 2` Normal, `Stufe 3` Solar-/Komfortboost, `Stufe 4` Negativpreis-Zwangsboost) mit 600-s-Taktschutz.

#### Praktische Rolle & Automatisierung in GEMS
Thermische 4-Stufen-Speicherung & §14a-EnWG-Schutz: lädt Warmwasser- und Pufferspeicher bei PV-Überschuss oder günstigen Tarifzeiten (`Stufe 3`/`4`) vor und nutzt `Stufe 1` kontrolliert bei Netzbetreiber-Dimmung oder kritischen Spitzen.

---

### 5.5 Shelly Plus 1 / Pro 1 (Potentialfreies Relais)

- **Template-ID**: `shelly_plus_1`
- **Hersteller / Marke**: Shelly
- **Unterstützte Hardwaremodelle**: Shelly Plus 1, Shelly Pro 1 (Gen 2 / Gen 3 potentialfreie Trockenkontakt-Relais)
- **Kommunikationsschnittstelle**: Lokales HTTP-RPC (Standardport: 80, Endpunkt: `/rpc/Switch.Set`)

#### Von GEMS Ausgelesene Telemetriedaten
Schaltzustand (Ein / Aus), Gerätetemperatur (°C), Eingangsstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Potentialfreier Relaiskontakt (Ein / Aus).

#### Praktische Rolle & Automatisierung in GEMS
Potentialfreies Schalten von SG-Ready-Wärmepumpeneingängen, externen EVSE-Freigabeklemmen oder Heizungsumwälzpumpen.

---

### 5.6 Shelly Plus 2PM / Pro 2PM (Doppelrelais & Leistungsmesser)

- **Template-ID**: `shelly_plus_2pm`
- **Hersteller / Marke**: Shelly
- **Unterstützte Hardwaremodelle**: Shelly Plus 2PM, Shelly Pro 2PM (Zweikanal-Relais mit getrennter Leistungsmessung)
- **Kommunikationsschnittstelle**: Lokales HTTP-RPC (Standardport: 80, Endpunkte: `/rpc/Switch.Set`, `/rpc/Switch.GetStatus`)

#### Von GEMS Ausgelesene Telemetriedaten
Wirkleistung Kanal 1 & Kanal 2 (W), Kumulierte Energie je Kanal (kWh), Versorgungsspannung (V).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Zweikanal-Relaisausgänge (Kanal 0 & Kanal 1 unabhängig Ein / Aus).

#### Praktische Rolle & Automatisierung in GEMS
Unabhängige Zweikreis-Automatisierung für mehrstufige Heizregister oder vollständige 2-Relais-SG-Ready-Wärmepumpenansteuerung (Stufe 1 bis Stufe 4).

---

### 5.7 Daikin Altherma 3 & HomeHub (Smart Grid Modbus)

- **Template-ID**: `daikin_altherma`
- **Hersteller / Marke**: Daikin
- **Unterstützte Hardwaremodelle**: Daikin Altherma 3 R / H / M & Daikin HomeHub (`EKRHH`) Wärmepumpensysteme
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Unit-ID: 1, Input `21`–`50` & Holding `2`, `53`)

#### Von GEMS Ausgelesene Telemetriedaten
Aktuelle elektrische Wärmepumpenleistung (W), Warmwasserspeichertemperatur (°C), Vorlauftemperatur (°C), Smart-Grid-Status.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Smart-Grid-Betriebsmodus (`53`: Freilauf Normal vs. Empfohlen Ein PV-Überschuss-Boost) & Warmwasser-Solltemperatur (`2`).

#### Praktische Rolle & Automatisierung in GEMS
Native Modbus-TCP-Thermospeicherautomatisierung für Daikin Altherma 3 Wärmepumpen: wandelt PV-Überschuss und Negativpreisstrom in Warmwasser und Raumwärme um.

---

### 5.8 my-PV AC•THOR / AC•THOR 9s / AC ELWA 2 Photovoltaik-Power-Manager

- **Template-ID**: `mypv_acthor`
- **Hersteller / Marke**: my-PV
- **Unterstützte Hardwaremodelle**: my-PV AC•THOR (3 kW), AC•THOR 9s (9 kW), AC ELWA 2, AC ELWA-E Stufenlose PV-Heizleistungsregler
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Unit-ID: 1, Holding-Register `1000`–`1003`)

#### Von GEMS Ausgelesene Telemetriedaten
Tatsächliche Heizstableistung (W), Warmwasserspeichertemperatur (`0,1 °C`), Betriebsstatus.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Stufenloser linearer Heizleistungssollwert (`1000`: `0–9000 W`), Relais-Booststatus und Maximaltemperatursollwert (`1002`).

#### Praktische Rolle & Automatisierung in GEMS
Wattgenaue stufenlose Nulleinspeise-Wärmespeicherung: leitet exakt den verfügbaren PV-Überschuss in Warmwasser- und Pufferspeicher, bevor Netzeinspeisung oder Abregelung auftritt.

---

### 5.9 NIBE S-Serie Wärmepumpe (S1155 / S1255 / S2125 / VVM)

- **Template-ID**: `nibe_heatpump`
- **Hersteller / Marke**: NIBE
- **Unterstützte Hardwaremodelle**: NIBE S1155, S1255, S1156, S1256, S2125, SMO S40, VVM S320 Inverter-Wärmepumpen
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Unit-ID: 1, Input `8`, `2166`, `2285` & Holding `697`, `707`)

#### Von GEMS Ausgelesene Telemetriedaten
Elektrische Verdichterleistung in Echtzeit (`2166` W), Kumulierter Stromverbrauch (`2285` kWh), Warmwassertemperatur oben (`8` °C).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SG-Ready / Smart Price Luxury Warmwasser-Boost (`697` / `47`) und Komfort-Temperatursollwert (`707` `0,1 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Direkte WLAN-/Ethernet-Modbus-TCP-Integration für NIBE S-Serie Wärmepumpen zur thermischen Speicherung bei PV-Überschuss und günstigen EPEX-Stunden.

Hinweis: Ab NIBE S-Serie (und KNV Topline S) Firmware 4.7.5+ / 4.13.12+ unterstützt GEMS zusätzlich natives 4-Stufen-SG-Ready über Holding `6008` (Status Input `1911`) sowie optionale externe Leistungsbegrenzung über `2741` / `6007` (`0,1 kW`-Schritte), mit Fallback auf `697` / `47`.

---

### 5.10 Stiebel Eltron / Tecalor ISG Web & Plus (WPM)

- **Template-ID**: `stiebel_eltron_isg`
- **Hersteller / Marke**: Stiebel Eltron
- **Unterstützte Hardwaremodelle**: Stiebel Eltron & Tecalor WPM3, WPM3i, WPMsystem Wärmepumpen über ISG web / ISG plus Gateway
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Unit-ID: 1, Input `521`, `2500`, `3506` & Holding `1509`, `4000`–`4002`)

#### Von GEMS Ausgelesene Telemetriedaten
Warmwasserspeichertemperatur (`521` °C), Verdichter- & Warmwasserpumpenstatus (`2500`), Kumulierte elektrische Energie (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
SG-Ready Energiemanagement-Freigabe (`4000=1`), SG-Ready Betriebszustand 2 / 3 PV-Boost (`4001`–`4002`) und Komfort-Warmwassersollwert (`1509`).

#### Praktische Rolle & Automatisierung in GEMS
Standardisierte Modbus-TCP-SG-Ready-Boost- und Komforttemperaturregelung für deutsche Stiebel Eltron und Tecalor Wärmepumpen.

---

### 5.11 Tasmota Smart Plug / Hutschienen-Leistungsrelais

- **Template-ID**: `tasmota_relay`
- **Hersteller / Marke**: Tasmota
- **Unterstützte Hardwaremodelle**: Tasmota WLAN- / Ethernet-Schaltsteckdosen, Sonoff POW, Nous A1T und Mehrkanal-Hutschienenschütze
- **Kommunikationsschnittstelle**: Lokale HTTP-Befehls-API (`/cm?cmnd=Power%20On|Off` & `/cm?cmnd=Status%208`)

#### Von GEMS Ausgelesene Telemetriedaten
Aktive Lastleistung (W), Kumulierte Energie (kWh), Versorgungsspannung (V), Laststrom (A).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Relaiskanal-Schaltzustand (`Power{1..8} On` / `Off` mit Hystereseschutz).

#### Praktische Rolle & Automatisierung in GEMS
100 % lokales cloudfreies Schalten und Messen für Heizstäbe, Poolpumpen, E-Bike-Ladegeräte und Hilfsschütze.

---

### 5.12 Askoma ASKOHEAT+ Modbus TCP PV-Einschraubheizkörper

- **Template-ID**: `askoheat_diverter`
- **Hersteller / Marke**: Askoma
- **Unterstützte Hardwaremodelle**: Askoma ASKOHEAT+ (AHIR-BI-PLUS 1,75 kW – 19,25 kW) 7-stufige PV-Flansch- & Einschraubheizkörper
- **Kommunikationsschnittstelle**: Modbus TCP (Standardport: 502 / Unit-ID: 1, Holding-Register `100`, `200`–`202`, `300`–`304`)

#### Von GEMS Ausgelesene Telemetriedaten
Aktuelle Heizleistung (`300` W), Speicherwassertemperatur (`302` `0,1 °C`), Bitmaske aktiver Heizstufen (`301`), Kumulierte Wärmeenergie (`304` `0,1 kWh`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Stufenloser Überschuss-/Lastsollwert (`200`–`201` W), 7-Stufen-Heizsteuerung (`100` Stufen 0–7), Legionellen-Boost und Maximaltemperatursollwert (`202` `0,1 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Proportionale 7-stufige und stufenlose solarthermische Überschussnutzung für Askoma ASKOHEAT+ Heizflansche bei PV-Überschuss und Negativstrompreisen.

---

### 5.13 FNN Steuerbox / Rundsteuerempfänger (§14a / §9 EEG Relais)

- **Template-ID**: `fnn_steuerbox`
- **Hersteller / Marke**: FNN / VNB
- **Unterstützte Hardwaremodelle**: Deutsche FNN-Steuerbox-Relaisschnittstellen & Rundsteuerempfänger (FRE) Potentialfreie Kontaktausgänge über lokale HTTP-RPC-Mehrfacheingänge (Shelly Pro/Plus I4), lokales GPIO oder Modbus TCP/RTU 4-DI-Module (WAGO, Phoenix Contact, Waveshare)
- **Kommunikationsschnittstelle**: Lokale HTTP-RPC / Lokales GPIO / Modbus Potentialfreie Relaisschnittstelle — Standardport: 502 (Modbus `FC02`/`FC03`) oder 80 (`/rpc/Shelly.GetStatus` Kontakte `K1`–`K4`)

#### Von GEMS Ausgelesene Telemetriedaten
4-stufige §9-EEG-Einspeisebegrenzungsmatrix (`K1`/`K2`: `100 %` unbegrenzt, `60 %` Stufe 1, `30 %` Stufe 2, `0 %` Volleinspeisestopp) sowie §14a-EnWG-SteuVE-Dimmkontakt (`K3`/`K4`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Optionale VNB-Rückmelde- / Testbestätigungsspule (`DO0`) und automatische standortweite Durchsetzung der §14a-EnWG-`LPC`- und §9-EEG-`LPP`-Grenzwerte.

#### Praktische Rolle & Automatisierung in GEMS
Hardwarebrücke für FNN-Steuerboxen und Rundsteuerempfänger (FRE) deutscher Verteilnetzbetreiber (VNB): setzt die gesetzliche 4-stufige §9-EEG-PV-Abregelung (`100 %`/`60 %`/`30 %`/`0 %`) sowie die §14a-EnWG-Dimmung (`4,2 kW` / `GZF`) unter Erhalt der lokalen PV-Eigenstromnutzung zuverlässig durch.

---

### 5.14 Viessmann Vitocal (OneBase / Vitotronic Modbus & SG-Ready)

- **Template-ID**: `viessmann_heatpump`
- **Hersteller / Marke**: Viessmann
- **Unterstützte Hardwaremodelle**: Viessmann Vitocal 200-S, Vitocal 250-A, Vitocal 150-A / 151-A (One Base & Vitotronic 200 über Vitogate 200/300 Modbus TCP & SG-Ready)
- **Kommunikationsschnittstelle**: Modbus TCP — Standardport: 502 / Unit-ID: 1, Verdichterleistung Reg. `100`, Warmwassertemp./Sollwert Reg. `17`–`18`, 4-Stufen-SG-Ready Reg. `200`

#### Von GEMS Ausgelesene Telemetriedaten
Augenblickliche elektrische Verdichterleistung (`100` W), Warmwasser- & Vorlauftemperaturen (`17` `0,1 °C`), Aktiver 4-Stufen-SG-Ready-Betriebszustand (`200`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
4-stufiger SG-Ready-Betriebszustand (`200`: Stufe `1` §14a-EnWG-EVU-Sperre, Stufe `2` Normalbetrieb, Stufe `3` PV- / Modul-3-NT-Empfehlung, Stufe `4` Thermischer Zwangsboost) und Warmwasser-Solltemperatur (`18` `0,1 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Direkte lokale Modbus-TCP-Wärmepumpensteuerung für Viessmann Vitocal: speichert PV-Überschuss und günstigen §14a-Modul-3-NT-Strom thermisch in Warmwasser und Puffer ein und setzt §14a-EnWG-Dimmvorgaben (Stufe 1) mit 600-s-Verdichterschutz normgerecht um.

---

### 5.15 Vaillant aroTHERM / flexoTHERM (VR 921 / eBUS-Gateway & SG-Ready)

- **Template-ID**: `vaillant_heatpump`
- **Hersteller / Marke**: Vaillant
- **Unterstützte Hardwaremodelle**: Vaillant aroTHERM plus, aroTHERM split, flexoTHERM exclusive, recoCOMPACT (über sensoNET VR 921 / eBUS-Modbus-TCP-Gateway & SG-Ready)
- **Kommunikationsschnittstelle**: Modbus TCP — Standardport: 502 / Unit-ID: 1, Wirkleistung Reg. `300`, Warmwassertemp./Sollwert Reg. `301`–`302`, 4-Stufen-SG-Ready Reg. `310`

#### Von GEMS Ausgelesene Telemetriedaten
Elektrische Wirkleistung in Echtzeit (`300` W), Warmwasserspeicher- & Vorlauftemperatur (`301` `0,1 °C`), Aktiver 4-Stufen-SG-Ready-Betriebszustand (`310`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
4-stufiger SG-Ready-Betriebszustand (`310`: Stufe `1` §14a-EnWG-EVU-Sperre, Stufe `2` Normalbetrieb, Stufe `3` PV- / Niedrigtarif-Boost, Stufe `4` Zwangsboost) und Warmwasser-Komfortsollwert (`302` `0,1 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Cloudfreie lokale Modbus-TCP-Steuerung für Vaillant aroTHERM und flexoTHERM Wärmepumpen: heizt Warmwasser- und Heizungspuffer bei PV-Überschuss oder negativen EPEX-Preisen vor und befolgt §14a-EnWG-SteuVE-Dimmsignale betriebssicher.

---

### 5.16 Fronius Ohmpilot PV Solar Diverter (Solar API v1)

- **Template-ID**: `fronius_ohmpilot`
- **Hersteller / Marke**: Fronius
- **Unterstützte Hardwaremodelle**: Fronius Ohmpilot 9.0-3 via Symo / GEN24 / Primo
- **Kommunikationsschnittstelle**: Local HTTP Port 80 (`/solar_api/v1/GetOhmPilotRealtimeData.cgi`)

#### Von GEMS Ausgelesene Telemetriedaten
Diverted Active Power (`PowerReal_PAC_Sum` W), Consumed Energy (`EnergyReal_WAC_Sum_Consumed` Wh → kWh), Tank Temperature (`Temperature_Channel_1` °C).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur Überwachung (Nur-Lesen-Telemetrie)

#### Praktische Rolle & Automatisierung in GEMS
Lokales Nur-Lesen-Monitoring der Fronius Ohmpilot Überschussleistung, kumulierten Wärmeenergie und Speichertemperatur über die lokale Fronius Solar API v1.

---

### 5.17 Shelly Pro 2 / Pro 3 (Dry Contact Multi-Relay)

- **Template-ID**: `shelly_pro_2`
- **Hersteller / Marke**: Shelly
- **Unterstützte Hardwaremodelle**: Shelly Pro 2, Shelly Pro 3 (Potential-Free DIN Relay)
- **Kommunikationsschnittstelle**: Local HTTP RPC Port 80 (`/rpc/Switch.GetStatus` & `/rpc/Switch.Set`, channels `1–3`)

#### Von GEMS Ausgelesene Telemetriedaten
Relay Channel Power (W, when reported) and Cumulative Energy (kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Potenzialfreier Trockenkontaktausgang (Ein / Aus über `/rpc/Switch.Set`, Kanalwahl `1–3` auf RPC `id=0..2`).

#### Praktische Rolle & Automatisierung in GEMS
Sichere potenzialfreie Mehrkanal-Hutschienen-Relaissteuerung für SG-Ready-Wärmepumpen, Freigabeeingänge und externe Schütze über lokales Gen2+ HTTP-RPC.

---


### 5.18 iDM Wärmepumpe (Navigator 2.0 Modbus TCP)

- **Template-ID**: `idm_heatpump`
- **Hersteller / Marke**: iDM
- **Unterstützte Hardwaremodelle**: iDM AERO / TERRA Heat Pumps with Navigator 2.0 controller
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Standard-Unit-ID: 1, FC04 Word-Swapped `FLOAT32 CDAB` lesen / FC16 schreiben)

#### Von GEMS Ausgelesene Telemetriedaten
Elektrische Leistungsaufnahme (`4122` `FLOAT32 CDAB` kW, umgerechnet in W) und Warmwassertemperatur oben B48 (`1014` °C).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Deduplizierte EEPROM-schonende FC16-Schreibzugriffe für Systembetriebsart (`1005`), externe Warmwasseranforderung (`1712`, Coil-Fallback) und Warmwassersollwert (`1032`, `35–70 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Cloudfreie lokale Steuerung (Warmwasser-Boost, Standby-Sperre und Sollwertvorgabe) für iDM Navigator-2.0-Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend).

---

### 5.19 Alpha Innotec / Novelan Wärmepumpe (Luxtronik 2.0 Modbus TCP)

- **Template-ID**: `alpha_innotec_heatpump`
- **Hersteller / Marke**: Alpha Innotec
- **Unterstützte Hardwaremodelle**: Alpha Innotec & Novelan Heat Pumps with Luxtronik 2.0 controller (Modbus/GLT interface enabled)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Standard-Unit-ID: 1, FC04 Input-Lesen / FC06 Holding-Schreiben)

#### Von GEMS Ausgelesene Telemetriedaten
Systemstatus (`37` FC04) und Warmwassertemperatur TBW (`4` FC04, `0,1 °C`). (Für elektrische Echtzeitleistung in W optional Submeter koppeln.)

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Warmwassersollwert (`5`, `0,1 °C`, `30–65 °C`), Heizbetriebsart (`7`) und Warmwasserbetriebsart (`8`: `0` Auto, `2` Party/Boost, `4` Aus).

#### Praktische Rolle & Automatisierung in GEMS
Lokale 4-Stufen-Betriebsartsteuerung (Auto/Party/Aus) und Warmwasser-Sollwertanhebung für Alpha Innotec und Novelan (`experimentell`, Live-Hardwaretest ausstehend).

---

### 5.20 Samsung EHS Wärmepumpe (MIM-B19N / MIM-B19NT Modbus RTU)

- **Template-ID**: `samsung_ehs_heatpump`
- **Hersteller / Marke**: Samsung
- **Unterstützte Hardwaremodelle**: Samsung EHS Mono / Split / TDM Plus via MIM-B19N or MIM-B19NT Modbus Interface
- **Kommunikationsschnittstelle**: Modbus RTU `9600 8E1` (oder TCP-RS485-Gateway Port 502, Standard-Unit-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Wärmepumpenstatus (`52` FC04, Fallback FC03) und aktuelle Warmwassertemperatur (`75` FC03, `0,1 °C`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Wärmepumpe Ein/Aus (`52`), WW-Freigabe (`72`), WW-Modus (`73`: `0` Eco, `1` Standard, `2` Power, `3` Force) und WW-Sollwert (`74`, `0,1 °C`, `30–70 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Lokaler PV-Überschuss-Warmwasserboost (Power/Force), Eco-Sperre und Sollwertsteuerung über Samsung MIM-B19N(T) (`experimentell`, Live-Hardwaretest ausstehend).

---

### 5.21 Hoval Wärmepumpe (TopTronic E Modbus TCP / RTU)

- **Template-ID**: `hoval_heatpump`
- **Hersteller / Marke**: Hoval
- **Unterstützte Hardwaremodelle**: Hoval Belaria / Thermalia / UltraSource with TopTronic E & HovalConnect Modbus Gateway
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 oder RS-485 `9600 8N1` (Standard-Unit-ID: 1, Big-Endian Holding-Reg.)

#### Von GEMS Ausgelesene Telemetriedaten
Aktuelle elektrische Leistung (`25611` I16 `0,1 kW`, Fallback `18737`), Gesamte elektrische Energie (`25613` U32 BE kWh) und WW-Temp. oben SF1 (`1500` `0,1 °C`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
WW-Betriebsart (`1496`: `0` Standby, `1` Woche 1, `4` Konstant-Boost) und WW-Sollwert (`1497`, `0,1 °C`, `30–70 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Lokale Stromverbrauchsmessung und Warmwasserspeicher-Optimierung für Hoval TopTronic-E-Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend).

---

### 5.22 Kermi x-change Wärmepumpe (x-center pro Modbus TCP / RTU)

- **Template-ID**: `kermi_heatpump`
- **Hersteller / Marke**: Kermi
- **Unterstützte Hardwaremodelle**: Kermi x-change dynamic pro / fresh with x-center pro controller (Heat Pump module)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 oder RS-485 `38400 8N1` (**Standard-Unit-ID: `40`**)

#### Von GEMS Ausgelesene Telemetriedaten
Aktuelle elektrische Gesamtleistung (`108` I16, `0,1 kW` = `100 W/LSB`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
PV-Modulation Überschussleistung (`301` W, Reset auf `0` beim Beenden) und PV-WW-Sollwert (`303`, `1 °C`, `30–65 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Aktiviert die native Kermi-PV-Modulation mit elektrischer Leistungsmessung (Unit-ID `40` & `38400 8N1` voreingestellt; `experimentell`, Live-Hardwaretest ausstehend).

---

### 5.23 OCHSNER Air Falcon / Hawk (OTS >= V3.0 Modbus TCP / RTU)

- **Template-ID**: `ochsner_ots_heatpump`
- **Hersteller / Marke**: OCHSNER
- **Unterstützte Hardwaremodelle**: OCHSNER Air Falcon, Air Hawk, Terra DX/SW with OTS controller >= V3.0 (ZBH-Modbus)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 oder RS-485 `9600 8N1` (Standard-Unit-ID: 1, getrennte Schreibreg. `1`–`4`, Echo auf `11`–`14`)

#### Von GEMS Ausgelesene Telemetriedaten
Systemstatus (`49`), WW-Temp. T-WW (`29`, `1 °C`) und summierte Strombedarfszähler (`97`/`99`/`101`/`103` U32 CDAB kWh: Heizen, Kühlen, WW, Abtauen).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Nur-Schreib-Register Anlagenbetriebsart (`1`: `0` Aus, `1` Heizen), WW-Modus (`3`: `0`/`1`) und WW-Sollwert (`4`, `0,1 °C`, `30–70 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Lokale Modbus-Energieerfassung, PV-WW-Boost und Sperrzeitsteuerung für OCHSNER OTS >= V3.0 Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend).

---

### 5.24 M-TEC Wärmepumpe (WPD / WPS / WPL / WPLK Modbus TCP)

- **Template-ID**: `mtec_heatpump`
- **Hersteller / Marke**: M-TEC
- **Unterstützte Hardwaremodelle**: M-TEC WPD, WPS, WPL & WPLK Series Heat Pumps
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Standard-Unit-ID: 1, FC03 Lesen / FC16 Schreiben)

#### Von GEMS Ausgelesene Telemetriedaten
Aktuelle elektrische Wärmepumpenleistung (`707` U16 W), Gesamte elektrische Energie (`702` I32 CDAB kWh) und aktuelle WW-Temperatur (`401` `0,1 °C`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
FC16-Schreibzugriffe für WW-Sollwert (`402`, `0,1 °C`, `30–52 °C`), WW-Modus (`403`: `0` Aus, `1` Auto, `2` Normal, `3` Zwangsladung), Systemmodus (`1500`, stellt vorherigen Modus nach Sperre wieder her) und PV-Überschuss-Reset (`1000 = 0`).

#### Praktische Rolle & Automatisierung in GEMS
Echtzeit-Leistungsmessung sowie WW-Zwangsladung und Sperrsteuerung für M-TEC-Wärmepumpen unter Beibehaltung der ursprünglichen Systembetriebsart (`experimentell`, Live-Hardwaretest ausstehend).

---

### 5.25 KNV Greenline Wärmepumpe (IO7 Modbus TCP / RTU)

- **Template-ID**: `knv_greenline_heatpump`
- **Hersteller / Marke**: KNV
- **Unterstützte Hardwaremodelle**: KNV Greenline Heat Pumps with IO7 controller
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 oder RS-485 `9600 8N1` (**Standard-Unit-ID: `241`**, FC04 Lesen / FC16 Schreiben)

#### Von GEMS Ausgelesene Telemetriedaten
Wärmepumpenstatus (`34` FC04) und Warmwassertemperatur (`12` FC04, `0,1 °C`). (Thermischer Wert `52` wird bewusst nicht als elektrische Leistung gemeldet.)

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
FC16-Schreibzugriffe für HK1-Heizfreigabe (`100`), WW-Freigabe (`124`) und WW-Sollwert (`125`, `0,1 °C`, `30–65 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Lokale Heiz-/WW-Freigabe und Sollwertsteuerung für KNV-IO7-Regler mit automatisch vorbelegter Unit-ID `241` (`experimentell`, Live-Hardwaretest ausstehend).

---

### 5.26 Gree Versati Wärmepumpe (Split / Monoblock / All-in-One Modbus RTU)

- **Template-ID**: `gree_versati_heatpump`
- **Hersteller / Marke**: Gree
- **Unterstützte Hardwaremodelle**: Gree Versati III / IV Split, Monoblock & All-in-One Air-to-Water Heat Pumps (Modbus RTU V1.7)
- **Kommunikationsschnittstelle**: Modbus RTU `9600 8N1` (oder TCP-RS485-Gateway Port 502, Standard-Unit-ID: 1; Adressen `0` und `126` vermeiden)

#### Von GEMS Ausgelesene Telemetriedaten
Gerätestatus (`117` FC03) und Speicherregeltemperatur (`128` FC03, `1 °C`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Warmwasserspeicher-Sollwert (`13` FC06, `1 °C`, `40–75 °C`) und Ein/Aus (`42` FC06: `0xAA` EIN / `0x55` AUS).

#### Praktische Rolle & Automatisierung in GEMS
Lokale GLT-Ein/Aus-Steuerung und Warmwasserspeicher-Sollwertanhebung für Gree Versati Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend).

---

### 5.27 ThermannPro Wärmepumpe (THE-006F1 - THE-024F3 Modbus RTU / TCP)

- **Template-ID**: `thermannpro_heatpump`
- **Hersteller / Marke**: ThermannPro
- **Unterstützte Hardwaremodelle**: ThermannPro THE-006F1 through THE-024F3 Air-to-Water Heat Pumps (Protocol V1.0)
- **Kommunikationsschnittstelle**: Modbus RTU `9600 8N1` (oder COM2-TCP-Konverter Port 502, Standard-Unit-ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Verdichterfrequenz (`0x0040` Hz), WW-Speichertemp. T16 (`0x0054` °C) und optionaler 6-Minuten-Verbrauch (`0x00E1` Wh, skaliert in mittlere W).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
WW-Sollwert (`0x0302`, `20–75 °C`, `1 °C`), Ein/Aus (`0x0305`) und Benutzermodus (`0x0307`: `0` Standard, `1` Powerful-Boost, `2` Silent).

#### Praktische Rolle & Automatisierung in GEMS
Lokale Standard/Powerful-Umschaltung, Sperrbetrieb und WW-Sollwertanhebung für ThermannPro-Wärmepumpen (`experimentell`, Live-Hardwaretest ausstehend).

---


### 5.28 Panasonic Aquarea Heat Pump (PAW-AW-MBS-H / Intesis Modbus)

- **Template-ID**: `panasonic_aquarea`
- **Hersteller / Marke**: Panasonic
- **Unterstützte Hardwaremodelle**: Panasonic Aquarea Generation H / J / K / L via PAW-AW-MBS-H
- **Kommunikationsschnittstelle**: Modbus RTU 9600 8N2 / TCP Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Tank, heating, and cooling electrical consumption (`45`–`47` W) and DHW tank temperature (`32` °C).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
4-state SG-Ready lockout/boost (`0`, `4`, `30`) and direct DHW tank target setpoint (`33`, `40–65 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Solar-surplus DHW boosting, cheap-hour thermal storage, and grid lockout control for Panasonic Aquarea heat pumps. (`experimentell`).

---

### 5.29 Weishaupt Heat Pump (WEM / Aeroblock / Biblock Modbus TCP)

- **Template-ID**: `weishaupt_heatpump`
- **Hersteller / Marke**: Weishaupt
- **Unterstützte Hardwaremodelle**: Weishaupt Aeroblock / Biblock / Geoblock (WEM Modbus TCP)
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 1, max 5 regs/read)

#### Von GEMS Ausgelesene Telemetriedaten
DHW tank temperature (`2101`, `0.1 °C`) and daily total energy (`6100` kWh).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
System mode (`0`), PV surplus wattage setpoint (`1` W), timed DHW push (`2101` min), and DHW setpoint (`2102`, `0.1 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Native PV-surplus power signaling and timed domestic hot water boosting for Weishaupt heat pumps. (`experimentell`).

---

### 5.30 Lambda Heat Pump (EU08L / EU10L / EU13L / EU15L Modbus TCP)

- **Template-ID**: `lambda_heatpump`
- **Hersteller / Marke**: Lambda
- **Unterstützte Hardwaremodelle**: Lambda EU08L / EU10L / EU13L / EU15L Heat Pumps
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 (Unit ID: 1, FC16 writes)

#### Von GEMS Ausgelesene Telemetriedaten
E-Manager / compressor electrical input power (`103`/`1012` W), cumulative energy (`1020` Wh), and boiler top temp (`2002`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
E-Manager grid surplus signal (`102` W, cyclic 5-min refresh), heating curve offset (`5050`), and DHW setpoint (`2050`).

#### Praktische Rolle & Automatisierung in GEMS
Closed-loop E-Manager solar-surplus and dynamic-tariff thermal optimization for Lambda heat pumps via FC16 writes. (`experimentell`).

---

### 5.31 Thermia Heat Pump (Genesis / Mega / Calibra / Atlas Modbus)

- **Template-ID**: `thermia_heatpump`
- **Hersteller / Marke**: Thermia
- **Unterstützte Hardwaremodelle**: Thermia Genesis / Calibra / Atlas / Mega Heat Pumps
- **Kommunikationsschnittstelle**: Modbus RTU 19200 8E1 / TCP Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Tap water top temperature (`15`, `0.01 °C`), compressor RPM (`5`), and auxiliary heater demand (`6`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Tap water & heating enable coils (`8`, `9`) and DHW start/stop temperature band (`22`, `23`, `0.01 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Local Modbus DHW temperature band shifting and lockout control for Thermia Genesis heat pumps. (`experimentell`).

---

### 5.32 HMS Intesis AC / HVAC Modbus Gateway (Daikin / Mitsubishi / Fujitsu / Samsung)

- **Template-ID**: `intesis_hvac_gateway`
- **Hersteller / Marke**: HMS Intesis
- **Unterstützte Hardwaremodelle**: HMS Intesis INMBSDAI / INMBSMIT / INMBSPAN / INMBSFGL / INMBSSAM / INMBSTOS
- **Kommunikationsschnittstelle**: Modbus RTU 9600 8N1/8N2 / TCP Port 502 (Unit ID: 1)

#### Von GEMS Ausgelesene Telemetriedaten
Unit on/off state (`0`), operating mode (`1`), user setpoint (`4` °C), and ambient reference temperature (`5` °C).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Unit on/off switch (`0`) and direct room temperature setpoint (`4`, `16–30 °C`).

#### Praktische Rolle & Automatisierung in GEMS
Pre-heating and pre-cooling HVAC zones during surplus solar or low-tariff hours via standard HMS Intesis gateways. (`experimentell`).

---

### 5.33 Industrial Modbus I/O Relay (Advantech ADAM / Moxa ioLogik / Brainboxes / Waveshare)

- **Template-ID**: `industrial_modbus_io`
- **Hersteller / Marke**: Advantech / Moxa / Waveshare
- **Unterstützte Hardwaremodelle**: Advantech ADAM-6050/6052/6060, Moxa ioLogik E1212/E1214, Brainboxes ED-588, Waveshare 8CH IO
- **Kommunikationsschnittstelle**: Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1, Bay -> Coil channel)

#### Von GEMS Ausgelesene Telemetriedaten
Live digital output coil status (`FC01`).

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
Single-coil relay actuation (`FC05`) on configurable channel (`Bay 1` = Coil `0`; `Bay 17` = Coil `16` for ADAM-6050/6060 DO0).

#### Praktische Rolle & Automatisierung in GEMS
Industrial DIN-rail relay control for boilers, SG-Ready dry contacts, contactors, and commercial load shedding. (`experimentell`).

---


*Dokument automatisch gepflegt durch GEMS (Grid Energy Management System). Kanonische Referenz aller 245 Hardware-Integrationsprofile (262 registrierte Gerätetemplates insgesamt einschließlich Modell-Aliassen, EEBUS-Profilen und 6 Simulationsprofilen).*

---

### 5.34 EEBUS Wärmepumpe / Steuerbare Last (SHIP/SPINE — EG-LPC / MA-MPC)

- **Template-ID**: `eebus_heatpump`
- **Hersteller / Marke**: EEBUS
- **Unterstützte Hardwaremodelle**: EEBUS-zertifizierte Wärmepumpen und steuerbare thermische Verbraucher mit `SHIP 1.0.1` / `SPINE 1.3.0` (`EG-LPC`, `MA-MPC`, `OHPCF`)
- **Kommunikationsschnittstelle**: EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0` über TLS-Port `4712` mit mDNS-Erkennung & SKI-Kopplung)

#### Von GEMS Ausgelesene Telemetriedaten
Aktuelle elektrische Leistungsaufnahme (W), Phasenströme (A) und Bestätigungsstatus der aktiven Leistungsbegrenzung.

#### Steuerbare Sollwerte & Geschriebene Daten durch GEMS
`EG-LPC` elektrische Leistungsaufnahme-Obergrenze (W) für Netzdimmung sowie SG-Ready / PV-Überschuss-Boost-Empfehlungen.

#### Praktische Rolle & Automatisierung in GEMS
Ermöglicht cloudfreie lokale EEBUS-Koordination von Wärmepumpen: setzt §14a EnWG- bzw. Netzbetreiber-Dimmung zuverlässig um und lädt Warmwasser- und Pufferspeicher bei PV-Überschuss oder günstigen EPEX-Stunden vor.

---

## Kommunikationsprotokolle & Netzwerkkonfiguration

### 1. Richtlinien für Modbus TCP & RTU Gateways (Empfohlen für Wallboxen & Wechselrichter)
- **Subsekunden-Reaktionszeit**: Über Modbus TCP liest GEMS Register aus und schreibt Sollwerte innerhalb von 200–500 Millisekunden — unverzichtbar zum Abfangen plötzlicher Lastspitzen und zur Einhaltung von §14a-EnWG- sowie Hauptsicherungsgrenzen.
- **Geteilter Multi-Drop-RS485-Bus & Single-Socket-Gateways**: Mehrere Modbus-RTU-Teilnehmer am selben USB-RS485-Adapter (oder hinter einer Single-Socket-Ethernet-RS485-Bridge) teilen sich automatisch eine threadsichere Bussperre mit konfigurierbarer Baudrate und Parität (`8N1` / `8E1` / `8O1`).
- **Persistente `/dev/serial/by-id/*` USB-Zuordnung**: Bei mehreren angeschlossenen USB-RS485- und optischen USB-IR-Leseköpfen erkennt GEMS eindeutige Hardware-Symlinks (`/dev/serial/by-id/usb-FTDI_...`), sodass serielle Schnittstellen auch nach einem Neustart niemals die Portzuordnung vertauschen.
- **Koexistenz mit externer CPO-Abrechnung**: Bei Dienstwagen-Wallboxen, die per OCPP mit externen CPO-Abrechnungsplattformen oder Arbeitgeber-Erstattungsdiensten verbunden sind, regelt GEMS den Ladestrom lokal über Modbus TCP, ohne die Abrechnungsverbindung zu unterbrechen.
- **Standardports**: Standard-Modbus-TCP nutzt Port `502`. SolarEdge und KOSTAL nutzen häufig Port `1502`. Solis-, SofarSolar-, GoodWe-WLAN-Sticks sowie das native RCT-Power-Binärprotokoll verwenden Port `8899`.

### 2. Integrierter Lokaler OCPP 1.6-J WebSocket-Server
- **Eingebetteter CSMS-Server**: GEMS betreibt einen hochperformanten lokalen OCPP-1.6-J-Server auf dem dedizierten Port `8887` sowie Reverse-Proxy-kompatibel auf Port `8080` (`/api/ocpp/<ChargePointID>`).
- **100 % Cloudfreier Heim- & Flottenbetrieb**: Wallboxen ohne offenes Modbus TCP (z. B. Huawei FusionCharge, EVBox, VW ID. Charger / Elli, Hager witty, Schneider EVlink) verbinden sich direkt mit:
  ```text
  ws://<GEMS-Controller-IP>:8887/<ChargePointID>
  ws://<GEMS-Controller-IP>:8080/api/ocpp/<ChargePointID>
  ```
- **Steuerungsmechanismus**: GEMS überträgt dynamische `SetChargingProfile`-Sollwerte mit 0,1-A- bzw. 1-A-Auflösung (inklusive `0,0 A` Ladepause).

### 3. Smart-Meter-Schnittstellen (Optisches SML / D0, DSMR P1 & RS485)
- **Optischer USB-IR-Lesekopf (Deutschland mME / iMSys)**: Magnetischer USB-Infrarot-Lesekopf (`/dev/ttyUSB0`, `9600 Baud 8N1`) auf der optischen INFO-Schnittstelle moderner Messeinrichtungen (Iskra, EMH, Landis+Gyr, EasyMeter, Holley). Nach Freischaltung der erweiterten Momentanleistung mittels 4-stelliger Messstellenbetreiber-PIN liest GEMS binäre SML-Telegramme (`1b1b1b1b`) sowie IEC-62056-21-D0-OBIS-Datensätze im Sekundentakt aus.
- **Serielles P1-Kabel & Netzwerk-P1-Bridges (Benelux DSMR)**: Aktives USB-auf-RJ12-P1-Kabel (`115200 Baud` für DSMR 4.x/5.x & Fluvius) oder WLAN-/Ethernet-P1-Gateways auf den Ports `23`, `8088` oder `8260`.

### 4. Lokale REST-, CGI- & JSON-RPC-Schnittstellen
- Systeme wie SENEC.Home (`POST /lala.cgi`), Shelly Gen 2/3 (`/rpc/EM.GetStatus`, `/rpc/Shelly.GetStatus`), Tasmota SML / EcoTracker, go-e Charger (`/api/status`), Tinkerforge WARP, APsystems EZ1 (`:8050/getOutputData`) und Enphase IQ Gateway werden direkt im lokalen LAN ohne Hersteller-Cloud abgefragt und gesteuert.

### 5. Native EEBUS-Steuerung (`SHIP 1.0.1` / `SPINE 1.3.0`) für Smart Meter Gateway & Steuerbox
- **Persistente X.509- / SKI-Identität & mDNS-Erkennung**: GEMS agiert als EEBUS Customer Energy Manager (CEM) auf TLS-Port `4712` mit dauerhaft gespeichertem ECDSA-Zertifikat und 40-stelligem hexadezimalem Subject Key Identifier (SKI).
- **Netzbetreiber- / Smart-Meter-Gateway-Anbindung (`CS-LPC` & `CS-LPP`)**: Direkte Kopplung mit Smart Meter Gateways und digitalen FNN-Steuerboxen zur Umsetzung von **§14a EnWG** Verbrauchsdimmung (`LPC`, inkl. `4,2 kW` Heartbeat-Failsafe) und **§9 EEG** Einspeisebegrenzung (`LPP`).
- **Native EEBUS-Gerätetemplates**:
  - `eebus_evse`: **EEBUS EV-Wallbox** (`CEM OPEV` Überlastschutz, `OSCEV` PV-Eigenverbrauchsoptimierung, `EVCC` / `EVCEM` / `EVSECC` Telemetrie).
  - `eebus_heatpump`: **EEBUS Wärmepumpe / Steuerbare Last** (`EG-LPC` gekoppelt mit SG-Ready-Betriebszuständen + `MA-MPC` Leistungsmessung).
  - `eebus_meter`: **EEBUS Smart Meter / SMGW** (`MA-MGCP` / `MA-MPC` Netzverknüpfungspunkt-Telemetrie).

### 6. Übersicht der Standard-Netzwerkports

| Port | Protokoll | Typische Zugeordnete Geräte |
| :--- | :--- | :--- |
| `502` | Modbus TCP | E3/DC, Viessmann, Vaillant, Stiebel Eltron, SMA, Fronius, Huawei, Sungrow, Victron, ABL, KEBA, RAEDIAN, WAGO, Siemens |
| `1502` | Modbus TCP (SunSpec) | SolarEdge Wechselrichter & Wallboxen, KOSTAL Plenticore, openWB 2.0 |
| `8899` | TCP Binär / Modbus TCP | RCT Power Storage DC/AC (Binärprotokoll), Solis, SofarSolar, GoodWe WLAN/LAN-Sticks |
| `8502` | Modbus TCP | Alpha ESS Storion Baureihe |
| `4701` | Modbus TCP | cFos Power Brain Wallbox / Solar |
| `4712` | EEBUS (`SHIP 1.0.1` / TLS) | Smart Meter Gateways, FNN Steuerbox, EEBUS Wallboxen (`eebus_evse`), Wärmepumpen (`eebus_heatpump`), Zähler (`eebus_meter`) |
| `8887` / `8080` | WebSocket (OCPP 1.6-J) | Integrierter lokaler GEMS OCPP-Server (`:8887/<ID>` oder `:8080/api/ocpp/<ID>`) |
| `80` / `443` | Lokales HTTP REST / JSON | SENEC.Home (`lala.cgi`), Shelly Pro 3EM / Plus, Tasmota SML, go-e, Tinkerforge WARP, Hardy Barth, sonnenBatterie |
| `8084` / `8050` | Lokales HTTP REST | FENECON FEMS / OpenEMS (`8084`), APsystems EZ1 Mikrowechselrichter (`8050`) |
| `8088` / `8260` / `23` | Roher TCP-Telegrammstrom | Netzwerk-P1-Bridges, Ser2Net, ESP-Gateways |

### 7. Test- & Simulations-Engine (Hardwarefreie Demo-Templates)

Für Vorab-Inbetriebnahmen, Schulungen und automatisierte Systemtests ohne angeschlossene Hardware stellt GEMS sechs native Simulationsprofile über alle fünf Gerätekategorien bereit:

| Demo-Template | Kennung | Kategorie | Simulierte Telemetrie & Dynamik | Interaktive Steuersollwerte |
| :--- | :--- | :--- | :--- | :--- |
| **Demo Digitaler Smart Meter (DSMR/SML)** | `demo_meter` | `meter` | Realistisches Haushaltslastprofil mit Morgen-/Abendspitzen, unsymmetrischen 3-Phasen-Strömen & Spannungen (230 V ±2 V), Bezugs-/Einspeise-kWh, Gas $m^3$ und 15-Minuten-Spitzenwert (`currentQuarterPeakW`). Bilanzierung automatisch synchronisiert mit simulierter PV, Batterie und Wallbox. | Nur-Lesen (Synchronisierte Netzbilanz) |
| **Demo Solar-Wechselrichter (PV)** | `demo_solar` | `inverter` | Tageszeitliche Glockenkurve (Sonnenauf- bis -untergang) skaliert auf Nennleistung (z. B. 5,0 kW) mit realistischen Wolkenfluktuationen (±3 %–10 %) sowie 3-Phasen-Strömen. | `SetActivePowerLimit(W)`: dynamische Wirkleistungsabregelung bei Negativpreisen, §9 EEG oder Nulleinspeisung. |
| **Demo Batteriespeicher (BESS)** | `demo_battery` | `battery` | Physikalische SOC-Integration ($dE/dt = P \cdot \eta$) zwischen 10 % Reserve und 100 % Vollladung mit autonomer Überschussaufnahme und Hauslastdeckung. | `ChargeBattery(W)` und `DischargeBattery(W)`: reagiert auf EPEX-Spotarbitrage und Spitzenlastkappung. |
| **Demo Hybrid-Wechselrichter & Speicher** | `demo_hybrid_inverter` | `inverter` | Kombinierte PV-Erzeugung und integrierter Batteriespeicher in einer Einheit. | `SetActivePowerLimit(W)`, `ChargeBattery(W)`, `DischargeBattery(W)`. |
| **Demo Smarte EV-Wallbox** | `demo_charger` | `charger` | Simulation eines angeschlossenen Elektrofahrzeugs mit stromproportionaler Leistungsaufnahme ($P \approx \text{Phasen} \times 230\text{ V} \times I$) und Sitzungsenergiezähler. | `SetChargeCurrent(A)` (6 A–32 A), `SetPhaseMode` (1-phasig / 3-phasig). Voll kompatibel mit §14a EnWG und Flotten-DLB. |
| **Demo Smartes Relais / Wärmepumpe** | `demo_relay` | `relay` | Simulation eines Wärmepumpenverdichters (~2,1 kW im Betrieb, ~3 W Standby) inkl. Temperaturverlauf. | `SetState(bool)`: schaltet den Ausgang nach Automatisierungsregeln. |

*Schnellbereitstellung:* Installateure können mit einem Klick über die Schaltfläche **„🧪 Demo-Kit schnell hinzufügen“** in der Geräteverwaltung ein abgestimmtes 4-Geräte-Demokit (Smart Meter + PV-Wechselrichter + Batteriespeicher + EV-Wallbox) anlegen oder entfernen.
