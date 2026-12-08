# GEMS: Handbuch Strategie & Energieoptimierung

> 🌐 **Sprache / Language / Taal / Langue:** [English](../strategy_manual.md) | [Nederlands](../nl/strategy_manual.md) | [Français](../fr/strategy_manual.md) | **Deutsch**

Dieses Handbuch bietet eine fundierte Anleitung zur Konfiguration und Nutzung der Strategie-Engine in GEMS (Grid Energy Management System). Die Strategie-Engine bildet das Herzstück Ihres lokalen Energie-Ökosystems und koordiniert Stromnetz, Photovoltaik, Heimspeicher, Wallboxen und Smart-Relais — um den Stromverbrauch zu optimieren, Eigenverbrauch und Autarkiegrad zu maximieren, hohe Kapazitäts- und Netzentgelte zu vermeiden und wirtschaftliche Energiearbitrage umzusetzen.

> [!TIP]
> **Offizielle Praxishandbücher & Strategie-Leitfaden herunterladen (PDF):**
> - 🧭 **[GRID-EMS Optimaler Strategie-Leitfaden — nach Land & Anlagentyp (PDF)](GRID-EMS-Strategy-Guide-de.pdf)** (`DE` | [EN](../GRID-EMS-Strategy-Guide.pdf) | [NL](../nl/GRID-EMS-Strategy-Guide-nl.pdf) | [FR](../fr/GRID-EMS-Strategy-Guide-fr.pdf))
> - 📕 **[GEMS Installations- & Inbetriebnahmehandbuch (PDF)](../../manuals/de/gems-installer-manual-de.pdf)** (5,7 MB)
> - 📗 **[GEMS Benutzerhandbuch für Hausbesitzer (PDF)](../../manuals/de/gems-user-manual-de.pdf)** (3,5 MB)
> - ☁️ **[GEMS GRID-EMS-SERVER Verbindungshandbuch (PDF)](../../manuals/de/gems-server-connection-manual-de.pdf)** (1,1 MB)
> - 💻 **[Interaktives Dokumentationsportal](../../manuals/de/index.html)**

---

## 1. Überblick über die Strategie-Engine

Die Strategie-Engine bewertet den Energiefluss Ihres Gebäudes kontinuierlich über eine einheitliche Konfigurationsoberfläche im Browser — ganz ohne YAML- oder Textkonfigurationsdateien.

Die zentrale Regelschleife läuft jede Sekunde:
1. **Telemetrie erfassen:** Liest Wirkleistungen und Phasenströme von Smart Metern (P1 / SML-IR / Modbus), PV-Wechselrichtern, Heimspeichern (BESS) und Wallboxen.
2. **Gleitenden 15-Minuten-Mittelwert berechnen:** Aktualisiert den laufenden Viertelstunden-Durchschnittsbezug und speichert monatliche Spitzenwerte lokal.
3. **Regionale & anlagenspezifische Regeln anwenden:** Wertet den aktiven Strategiemodus (Eco, Flandern, Niederlande sowie deutsche EnWG-/EEG-/VDE-Regeln), Arbitrage-Schwellenwerte und geplante Zeitfenster aus.
4. **Dynamische Sollwerte ausgeben:** Sendet nicht-blockierende Modbus-, OCPP- oder REST-Steuerbefehle an Wechselrichter, Wallboxen und Smart-Relais.

---

## 2. Globale Anlagenoptimierung (Strategiemodi)

| Geführter Strategie-Berater (1-Klick-Setup) | Übersicht Tab Strategie |
| :---: | :---: |
| ![Strategie-Berater](../../screenshots/strategy_advisor.png) | ![Tab Strategie](../../screenshots/settings_strategy.png) |

### 2.0 Geführter Strategie-Berater (Schritt-für-Schritt-Konfigurator nach Land & Anlage)
Statt **Einstellungen → Strategie** mit zahllosen Preset-Karten zu überladen, bietet GEMS in der Hauptseitenleiste die eigene Ansicht **Strategie-Berater** (**Konfiguration → Strategie-Berater**, zusätzlich verlinkt im oberen Banner von **Einstellungen → Strategie**). Er führt Hausbesitzer und Elektrofachkräfte in vier kompakten Schritten durch die Einrichtung und übernimmt die gesamte Konfiguration mit **einem Klick**:
1. **Standort & automatische Ländererkennung:** Geben Sie Ihre Straße oder PLZ + Ort ein, um **Land** (`BE`, `NL`, `DE`, `LU` oder `OTHER`), **Netz-/VNB-Region** (`flanders`, `wallonia`, `brussels`, `netherlands`, `de-lu`, `luxembourg`, `other`), **Zeitzone** und **Open-Meteo-Solarkoordinaten** automatisch zu erkennen und einzutragen (funktioniert online wie auch offline über PLZ-/Ortszuordnung).
2. **Physischer Hausanschluss & regionale VNB-Regeln:** Konfiguriert Ihre Phasentopologie (`1×230V`, `3×400V+N`, `3×230V Dreieck`) und die Hausanschlusssicherung und blendet *ausschließlich* die für Ihre Region geltenden Mechanismen ein (Fluvius 15-Minuten-*Capaciteitstarief* + flämische GSC, Wallonie CWaPE *Tarif Impact* `ORES / RESA`, niederländischer Sicherungsstufen-Schutz oder deutsches `§ 14a EnWG` BNetzA *EMS-Steuerung* + *Solarspitzengesetz* § 9/§ 51 EEG + VDE-AR-N 4105 *Schieflastbegrenzung*).
3. **Stromvertrag:** Wählt **Dynamischer Börsenstrompreis (`15m` / `60m`)**, **Festpreis / Variabel** oder **Tag-/Nacht-Zweitarif** sowie Anbieter-Formelpresets (inkl. deutschem `Dynamic-DE` § 41a EnWG mit `19 % MwSt` und § 14a Modul 3 zeitvariablen *Netzentgelten* `NT`/`ST`/`HT`), alle vier niederländischen Post-Saldering-Einspeiserichtlinien ab 1. Jan. 2027 (`Strikte 0 W Nulleinspeisung`, `Jährliche Einspeisestaffel / Terugleverstaffel (kWh/Jahr)`, linearer *terugleverkosten*-Schutz je kWh oder unbegrenzt) sowie belgisches `Super-Dal` (`01:00–07:00`).
4. **Vorhandene Anlagentechnik & 1-Klick-Übernahme:** Erkennt verbundene **Solis** PV-/Speichersysteme (und unterscheidet aktiv steuerbare Wechselrichter von reinen Monitoring-Gateways), **RAEDIAN** Wallboxen, SG-Ready-Wärmepumpen und Multi-Charger-Ladeflotten, gibt klare Hinweise, sobald eine native Gateway-Nulleinspeisung/PEL erforderlich ist, und wendet sämtliche Anlagenparameter sowie Geräte-Steuerflags per Einzelklick an:
   - **Reiner PV-Eigenverbrauch (`ECO`):** Wird bei Festpreis-/variablen Tarifen ohne Einspeisestrafen automatisch gewählt (`0 W` kostenpflichtiges Netzladen, `force_discharge_above_euro = 999`).
   - **Niederlande Nulleinspeisung (`0-Export Shield` — `NL`) & jährliche Einspeisestaffel (*Terugleverstaffel*):** Leitet PV zuerst in Wallbox & Heimspeicher (inkl. sanfter Abregelung während der BMS-CV-Ladephase kurz vor 100 %) und regelt steuerbare PV-Leistung anschließend sofort auf `0 W` Netzeinspeisung (`Strict 0 W`) oder automatisch, sobald die kumulierte Jahreseinspeisung Ihr konfiguriertes `kWh/Jahr`-Staffellimit erreicht.
   - **Flandern Kapazitätsspitzen-Schutz / 24h Smart Forecast (`Fluvius` — `BE` Flandern):** Schützt Ihr gleitendes 15-Minuten-kW-Limit (`2,50 kW` Basis + `200 W` Puffer) mit GSC-bewusster Abregelung und Winter-Mindestlade-Reserve.
   - **Wallonie `Tarif Impact` Shifter (`ORES / RESA` — `BE` Wallonie):** Lädt in günstigen `ECO`-Fenstern (`01:00–07:00` & `11:00–17:00`) vor und überbrückt die `PIC`-Tarifzone (`17:00–22:00`).
   - **Dynamischer Tarif — Smart 24h Forecast & aktive Spread-Arbitrage (`10+ kWh` BESS):** Kombiniert 24h-Open-Meteo-Solarprognosen, Haushaltslast und EPEX-Spot-Börsenstrompreise (plus aktive Spitzen-Einspeisung `> 0,35 €/kWh` bei großen Speichern).

### 2.1 Eco-Modus (Maximaler Eigenverbrauch)
**Ziel:** Direkten PV-Eigenverbrauch und Autarkiegrad maximieren und den Netzbezug minimieren.
- **Verhalten:** Leitet überschüssige Solarenergie zuerst in Heimspeicher und Wallbox, bevor in das öffentliche Netz eingespeist wird. Lässt die Sonneneinstrahlung nach, deckt der Heimspeicher automatisch die Grundlast des Haushalts.
- **Eignung:** Ideal für Anlagen mit klassischer Verrechnung, Festpreistarifen oder attraktiver Einspeisevergütung.

### 2.2 Flandern-Modus (Prädiktive Spitzenlastkappung & adaptive Obergrenze)
**Ziel:** Hohe Kapazitätstarif-Zuschläge (*Capaciteitstarief*) in Flandern/Belgien aktiv vermeiden, indem 15-Minuten-Leistungsspitzen gekappt werden.
- **Mechanismus:**
  - Überwacht fortlaufend den prognostizierten gleitenden 15-Minuten-Netzbezug innerhalb jedes Abrechnungs-Viertelstundenfensters.
  - Nähert sich die Prognose der konfigurierten Obergrenze abzüglich Sicherheitspuffer, drosselt das System sofort den Wallbox-Ladestrom und entlädt den Heimspeicher.
- **Intelligente adaptive Obergrenze (*Smart Adaptive Ceiling*):**
  - GEMS speichert monatliche Bezugsspitzen lokal auf der Appliance.
  - Tritt im Monat eine unvermeidbare Spitze auf (z. B. 4,2 kW durch Backofen + Induktionskochfeld), hebt GEMS die operative Obergrenze für den Rest des Kalendermonats dynamisch auf diesen Wert an.
  - Dadurch lässt sich das Elektroauto schneller laden und die bereits bezahlte Anschlussleistung optimal nutzen, ohne die Kapazitätstarif-Rechnung zu erhöhen.
- **Zentrale Parameter:**
  - `capacity_peak_limit_kw`: Basis-Obergrenze für den 15-Minuten-Netzbezug (z. B. `2.5` kW).
  - `peak_shaving_buffer_w`: Proaktiver Sicherheitspuffer in Watt (z. B. `200` W), der zur Vermeidung von Überschwingern abgezogen wird.
  - `peak_shaving_rampup_w`: Hysterese-Leistungsstufe (Standard `500` W), die frei sein muss, bevor gedrosselte Verbraucher wieder hochgeregelt werden.

### 2.3 Niederlande-Modus (Smart Saldering, Terugleverkosten-Schutz & 3×25A-Hauptsicherungsschutz)
**Ziel:** Optimale Energiestrategie für niederländische Haushalte und KMU — Schutz von `3×25A`-Hausanschlüssen vor teuren VNB-Anschlussstufen, Vermeidung von Rückspeiseentgelten (*terugleverkosten*), Abregelung bei negativen EPEX-NL-Stunden sowie dynamische Day-Ahead-Arbitrage vor und nach dem Auslaufen der *salderingsregeling*.
- **Warum sich die niederländische Optimierung von Flandern unterscheidet:**
  - Anders als in Flandern (wo Fluvius eine gleitende 15-Minuten-Spitze ab `2,50 kW` abrechnet) berechnen niederländische Verteilnetzbetreiber (**Liander**, **Enexis**, **Stedin**) eine feste jährliche Anschlussstufe (*vastrecht aansluitcapaciteit*). Der Wechsel von einem üblichen **`3×25A`**-Anschluss (`17,25 kW`) auf **`3×35A`** verursacht ca. **1.000+ € pro Jahr** an zusätzlichen wiederkehrenden Netzentgelten.
  - Die optimale niederländische Strategie kombiniert daher vier Säulen ohne künstliche Drosselung auf `2,50 kW`:
    1. **Phasenbezogenes `3×25A`-Lastmanagement (DLB):** Überwacht `L1`, `L2` und `L3` laufend über den DSMR-P1-Zähler, damit **RAEDIAN**-Wallboxen, **Solis**-Hybridspeicher, Wärmepumpen und Induktionsherde sicher an `3×25A` koexistieren, ohne auf `3×35A` aufzurüsten.
    2. **Direkter Eigenverbrauch & thermische / EV-Nutzung:** Leitet jedes überschüssige PV-Watt zuerst in Hausverbraucher, **Solis**-Heimspeicher, **RAEDIAN**-1P/3P-Solarladen und SG-Ready-Wärmepumpen, um entgeltpflichtige *terugleverkosten*-Einspeisemengen zu minimieren.
    3. **Abregelung bei negativen EPEX-NL-Preisen (`min_profitable_export_price` & `active_inverter_curtailment`):** Erlaubt Netzeinspeisung nur bei rentabler Nettovergütung und regelt PV-Wechselrichter stufenlos auf den lokalen Hausverbrauch ab, sobald Speicher voll und Einspeisepreise negativ sind.
    4. **EPEX-NL-Day-Ahead-Arbitrage (`dynamic_forecast`):** Lädt Heimspeicher und plant Wallbox-Ladevorgänge in den günstigsten EPEX-NL-Stunden und entlädt in teuren Abendspitzen (`17:00–21:00`).

### 2.3b Deutschland-Marktreife (§ 14a EnWG BNetzA BK6-22-300, *Solarspitzengesetz* & VDE-AR-N 4105)
**Ziel:** Schlüsselfertige regulatorische Konformität und Tarifarbitrage für deutsche Privat- und Gewerbeanlagen (`country: "DE"`):
- **§ 14a EnWG Steuerbare Verbrauchseinrichtungen (*SteuVE*) — *EMS-Steuerung* vs. *Direktsteuerung*:**
  - Setzt die gesetzliche Festlegung **Bundesnetzagentur BK6-22-300** über `steuve_count` (`n = 1..32`) angemeldete steuerbare Verbrauchseinrichtungen (Wallboxen, netzladende Heimspeicher, Wärmepumpen `> 4,2 kW`) um und skaliert die garantierte Mindestleistung von `4,2 kW` mit dem gesetzlichen **Gleichzeitigkeitsfaktor (`GZF`)**: `1,00` bei `n=1`, `0,80` bei `n=2`, `0,75` bei `n=3`, `0,70` bei `n=4`, bis hinunter zu `0,45` ab `n ≥ 9`.
  - In der **`EMS-Steuerung` (`steuve_mode: "ems"`)** addiert GEMS den aktuellen lokalen PV-Überschuss vom Dach direkt auf die zulässige VNB-Netzbezugsleistung — sodass E-Autos und Heimspeicher selbst bei aktivem VNB-Dimmen weiterhin mit voller Sonnenenergie laden können — und koordiniert bei Aktivierung über EEBUS `CS-LPC` oder **FNN Steuerbox** (`fnn_steuerbox`, Kontakte `K3`/`K4`) die Dimmung von Wärmepumpen in **SG-Ready Zustand 1 (*EVU-Sperre*)**.
- ***Solarspitzengesetz* (Februar 2025: § 9 EEG 60 %-Einspeisebegrenzung & § 51 EEG Nullvergütung bei Negativpreisen):**
  - **`de_eeg_60pct_cap_enabled` (§ 9 EEG):** Begrenzt die Netto-Netzeinspeisung dynamisch auf `60 %` der installierten PV-Modulleistung (`kWp`), *nachdem* Überschüsse in Heimspeicher, Wallbox und thermische Verbraucher geleitet wurden (und beachtet ebenso `100 % / 60 % / 30 % / 0 %`-Stufensignale einer **FNN Steuerbox** `K1`/`K2` oder EEBUS `CS-LPP`).
  - **`de_solarspitzen_neg_curtail` (§ 51 EEG):** Bewertet die Einspeisevergütung automatisch mit `0,00 €/kWh`, sobald EPEX-Spot-DE-LU-Preise negativ sind, und priorisiert lokale Speicher-/EV-/Wärmeabnahme sowie die Abregelung des Wechselrichters.
- **VDE-AR-N 4105 *Schieflastbegrenzung* (`de_schieflast_limit_enabled`):** Begrenzt einphasige Wallboxen und einphasige Speicher-Wechselrichter an dreiphasigen Hausanschlüssen automatisch auf `≤ 4,6 kVA` (`20,0 A`) asymmetrische Schieflast.

### 2.4 Strikte Länder- & Regionalisolation
**Ziel:** Sicherstellen, dass länderspezifische Vorschriften niemals Anlagen in anderen Ländern beeinflussen oder dort sichtbar werden.
- **Flandern (`BE` + `flanders`):** Aktiviert ausschließlich die 15-Minuten-*Capaciteitstarief*-Spitzenlastkappung (`capacity_peak_limit_kw`, `2,50 kW` gesetzliche Basis), jahresabhängige VNR-Einsparbewertung (`2026`: `53,39 €/kW/Jahr`; `2027+`: `57,74 €/kW/Jahr` netto + 6 % MwSt, optional `capacity_tariff_kw_year` `20–150 €/kW/Jahr`), Smart Adaptive Ceiling, Spitzenwarnungen sowie flämische Grünstromzertifikate (*Groenestroomcertificaten* / GSC).
- **Wallonie (`BE` + `wallonia`):** Aktiviert ausschließlich den verbindlichen **7-Tage/Woche Walloon Classic Bihoraire**-Zeitplan bei Zweitarif-/Festverträgen (**Niedertarif:** `22:00–07:00` & `11:00–17:00`; **Hochtarif:** `07:00–11:00` & `17:00–22:00`, Mo–So) sowie den optionalen CWaPE-7-Tage-Tarif **`Tarif Impact`** (`ECO`: `01:00–07:00` & `11:00–17:00`; `MEDIUM`: `07:00–11:00` & `22:00–01:00`; `PIC`: `17:00–22:00`), um `dynamic_forecast`-Batterieladung und smartes EV-Laden in günstige Nacht- und Mittagsfenster zu verschieben und `17:00–22:00`-Spitzen per Entladung abzudecken.
- **Belgien (`BE` — Flandern, Wallonie, Brüssel):** Aktiviert ausschließlich die belgische Elia-Erneuerbaren-Strommix-Synchronisation, belgisches Super-Dal (`01:00–07:00`), jahresabhängige föderale Sonderverbrauchsteuern (`2026`: `0,0422 €/kWh`; `2027+`: `0,0392 €/kWh` exkl. 6 % BTW), optionale **Synergrid C10/11 Plug-&-Play-Begrenzung auf `800 W` AC (`plug_in_800w_cap`)** sowie belgische VNB-Fernwirktechnik IEC 60870-5-104.
- **Deutschland (`DE`):** Aktiviert ausschließlich § 14a EnWG BNetzA BK6-22-300 *SteuVE*-Dimmen (`steuve_dimming_active`, `steuve_mode`, `steuve_count`, `steuve_limit_w`), *Solarspitzengesetz* § 9 EEG `60 %`-Einspeisebegrenzung (`de_eeg_60pct_cap_enabled`) & § 51 EEG Negativpreis-Nullvergütung (`de_solarspitzen_neg_curtail`), VDE-AR-N 4105 *Schieflastbegrenzung* (`de_schieflast_limit_enabled`) sowie § 14a EnWG Modul 3 zeitvariable *Netzentgelte* (`dno_tariff_mode: "de_modul3"`) — und unterstützt zudem strikte Nulleinspeisung neben `NL`.
- **Niederlande (`NL`), Luxemburg (`LU`) & weitere Regionen:** Bei Wahl eines nicht-flämischen Landes werden flämische *Capaciteitstarief*-Spitzenlastkappung deaktiviert und ausgeblendet, GSC-Zuschläge auf null gesetzt, belgische Elia-/Super-Dal-/IEC-104-Dienste abgeschaltet, niederländische Post-2027-*salderingsregeling*-Rückspeisekosten (`fixed_feed_in_cost_kwh`), jährliche Einspeisestaffeln (`annual_export_limit_kwh`) sowie `>= 50 %`-Grundvergütungsprüfungen strikt auf `NL` begrenzt und alle deutschen EnWG-/EEG-/VDE-Flags außerhalb von `DE` bereinigt.

### 2.5 Flämischer GSC-Wertschutz (*Groenestroomcertificaten*, nur Flandern)
**Ziel:** Unnötige PV-Abregelung verhindern und Grünstromzertifikat-Erträge älterer flämischer PV-Anlagen bei negativen Day-Ahead-Börsenstrompreisen sichern.
- **Problem:** Viele Bestandsanlagen erhalten 90 €, 210 €, 230 €, 250 €, 270 €, 330 €, 350 € oder 450 € je 1.000 erzeugter kWh. Fällt der Einspeisepreis auf −0,10 €/kWh, würde eine naive Abregelung den Wechselrichter abschalten und 0,25 €/kWh Zertifikatserlös verlieren — netto ein Verlust von 0,15 €/kWh!
- **Formel:**
  $$\text{Effektive Abregelungsschwelle} = \text{min\_profitable\_export\_price} - \frac{\text{gsc\_value\_eur\_mwh}}{1000{,}0}$$
- **Verhalten:** Bei `gsc_value_eur_mwh: 250` und `min_profitable_export_price: 0.00` bleibt die Netzeinspeisung bis **−250,0 €/MWh (−0,250 €/kWh)** aktiv und rentabel. Erst wenn der negative Einspeisepreis die Förderung übersteigt, greift die Abregelung.

---

## 3. Dynamische Batteriearbitrage & Zeitpläne

GEMS integriert EPEX-Spot-Day-Ahead-Börsenstrompreise (täglich um 14:00 MEZ abgerufen) sowie Open-Meteo-Solarstrahlungsprognosen zur intelligenten Heimspeicher-Optimierung.

### 3.1 Netzladestrategien (`battery_grid_charge_strategy`)
- **`price_only`:** Lädt den Heimspeicher zwangsweise aus dem Netz, wenn der Börsenstrompreis unter `force_charge_below_euro` fällt, und entlädt ins Netz, wenn der Preis über `force_discharge_above_euro` steigt.
- **`super_dal_only`:** Beschränkt das Netzladen ausschließlich auf vertragliche Niedrigtarif-Fenster des Anbieters (z. B. Engie Superdal).
- **`hybrid`:** Kombiniert Preis-Schwellenwerte mit der Optimierung vertraglicher Niedrigtarif-Fenster.
- **`dynamic_forecast`:** Berechnet einen optimalen 24-Stunden-Fahrplan durch Kombination von stündlichen/viertelstündlichen EPEX-Spot-Preisen, Solarprognosen (`solar_forecast_enabled`, Standard `true`) und getrennten adaptiven **Werktags- vs. Wochenend-Lastprofilen**, die aus den letzten 30 Tagen erlernt werden (`home_base_load_w` als Rückfallwert). Reserviert gespeicherte Energie vor teuren Abendtarifen, priorisiert kostenlosen PV-Überschuss gegenüber bezahltem Netzbezug und deckt den lokalen Bedarf ohne erzwungene Netzeinspeisung, sofern `force_discharge_above_euro` nicht explizit gesetzt wurde.
- **Konfigurierbare SOC-Schutzgrenzen (`min_battery_soc` & `max_battery_soc`):** Das Entladen stoppt automatisch bei `min_battery_soc` (`0 %–80 %`, Standard `10 %`); geplantes, Netz- und Solarladen beachtet `max_battery_soc` (`50 %–100 %`, Standard `100 %`, stets `min_battery_soc < max_battery_soc`) zum Schutz der Zyklenlebensdauer und Notstromreserve.

### 3.2 Dynamische Live-BMS-Leistungsgrenzen, Solar-Reserve & Multi-Batterie-SOC-Ausgleich
- **Live-BMS- & Hybrid-Wechselrichter-AC-Reserven:** Sowohl die Echtzeit-Batteriesteuerung als auch die 24-Stunden-Prognose fragen die dynamischen maximalen Lade- und Entladeleistungen direkt vom BMS ab (aus Live-Stromhüllkurven und Packspannung) und begrenzen die Batterieentladung von Hybrid-Wechselrichtern auf die verbleibende AC-Ausgangsreserve, damit aktive PV-Erzeugung niemals abgeregelt (*geclippt*) wird.
- **SOC-Reserve-gewichtete Multi-Batterie-Verteilung:** Bei Anlagen mit mehreren Hybrid-Wechselrichtern oder dedizierten BESS-Einheiten verteilt GEMS die gesamte Ladeleistung proportional zur verbleibenden Ladereserve ($\text{MaxCap}_i \times (100 - \text{SOC}_i)$) und die Entladeleistung proportional zur verfügbaren Energie oberhalb der Reservegrenze ($\text{MaxCap}_i \times (\text{SOC}_i - \text{MinSOC})$), sodass alle Speicherbänke auf einen ausgeglichenen SOC konvergieren.
- **Gedämpfte Closed-Loop-Sollwertregelung:** Beim Ausregeln des Netto-Netzbezugs oder beim Modulieren der Nulleinspeisungs-Abregelung gegenüber einem externen Smart Meter dämpft GEMS die Sollwerte im geschlossenen Regelkreis, um Schwingungen durch Mess-Totzeiten zwischen Zähler und Wechselrichter zu vermeiden.

### 3.3 Benutzerdefinierte Zeitfenster & Winter- / Schwachlicht-Fallback
- **Benutzerdefinierte Zeitfenster:** Anwender können mehrere eigene Ladefenster mit exakten Start-/Endzeiten und Ziel-SOC-Werten festlegen (z. B. `02:00 – 05:00` bis `90 %` SOC). Eigene Zeitpläne haben Vorrang vor der allgemeinen Arbitrage-Logik.
- **Winter- / Schwachlicht-Netzladungs-Fallback (`winter_fallback_enabled`):** Verbleibt der Heimspeicher wegen anhaltend bewölkten Wetters oder im Winter auf oder unter `winter_fallback_trigger_soc` (Standard `25 %`) und reicht die 24h-Solarprognose (bzw. der Ertrag der letzten 24 Stunden) nicht zur Wiederaufladung aus, lädt GEMS den Speicher automatisch in den `winter_fallback_cheapest_hours` (Standard `2` Stunden) günstigsten Zeitfenstern des Tages bis `winter_fallback_target_soc` (Standard `65 %`, sodass Reserve für unerwartete Sonne bleibt). Sowohl die Echtzeitregelung als auch die 24h-Prognose beachten Kapazitätsspitzen-Limits und die Phasenlimits der Hausanschlusssicherung.

---

## 4. Smartes EV-Laden (bevorzugt Modbus TCP & natives OCPP)

GEMS steuert Wallboxen bevorzugt über den **Modbus-TCP/RTU-Feldbus** oder über den integrierten **nativen OCPP-1.6-J-WebSocket-Server** (`ws://<EMS-IP>:8887/<ChargePointID>` und `ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>`):

- **Warum Modbus TCP bevorzugt wird:** Direkte Schreibzugriffe auf Modbus-Register ermöglichen unmittelbares Drosseln unter einer Sekunde (6 A bis 32 A) — unverzichtbar für reaktive Spitzenlastkappung, § 14a-Dimmen und präzises PV-Überschussladen. Zudem bleiben Privat- und Flotten-Wallboxen für Dienstwagen-Erstattungen oder externe CPO-Backends ungehindert per OCPP verbunden.
- **Nativer OCPP-Server:** Ideal für Wallboxen ohne Modbus TCP oder autarke Privatanlagen ohne Cloud-Anbindung.
- **`smart_ev_cheapest_hours`:** Analysiert automatisch die 24-Stunden-EPEX-Tarifkurve und erhöht den Ladestrom in den $N$ günstigsten Stunden des Tages.
- **Dynamisches Lastmanagement & Prioritätsstufen:** Gleicht Ladeströme permanent gegen den Hausanschluss-Nennstrom (`grid_nominal_current_a`) und phasenbezogene Limits (`phase_limit_amps`) für `1×230V`, `3×230V` Dreieck und `3×400V+N` ab. Im Flottenmodus `Priority Queue` gelten fünf strikte Prioritätsstufen (`VIP > High > Normal > Low > Solar Only`), wobei `Low` bei Engpässen hinter `Normal` zurücktritt, aber weiterhin für Netz- und Niedrigtarif-Laden zugelassen bleibt.

---

## 5. Effektive 24h-Tarifkurven-Visualisierung, regionale Verträge & Einsparungszuordnung

| Energievertrag-Konfiguration | 24-Stunden-Tarifkurven-Visualisierung |
| :---: | :---: |
| ![Tab Energievertrag](../../screenshots/settings_contract.png) | ![Tarif-Visualisierung](../../screenshots/settings_contract_tariffs.png) |

### 5.1 Unterstützte deutsche, belgische & niederländische Anbieter-Presets
- **`Dynamic-DE` (§ 41a EnWG EPEX Spot DE-LU, `DE`):** Viertelstündlicher (`15m`) oder stündlicher (`60m`) EPEX-Spot-DE-LU-Assistent mit Presets für **Tibber Deutschland**, **Ostrom SimplyDynamic**, **Octopus Energy Germany**, **Rabot Charge**, **aWATTar Hourly DE** und **E.ON / Vattenfall / EnBW Dynamic DE**, **`19 % MwSt`**, gesetzlichen deutschen Umlagen/Abgaben 2026 (`0,06656 €/kWh` Basisumlagen oder `0,15556 €/kWh` pauschale Umlagen + *Netzentgelt* exkl. MwSt) sowie optionalen zeitvariablen **Netzentgelten nach § 14a EnWG Modul 3**.
- **Vattenfall Nederland — FlexPrijs (`vattenfall_dynamic`, NL):** Viertelstündliche (`15m`) oder stündlich gemittelte (`60m`) EPEX-Spot-NL-Weitergabe (`1,00×`) + `0,0211 €/kWh` Beschaffungsaufschlag (*Inkoopvergoeding*), `95,40 €/Jahr` Grundgebühr (*Vastrecht*), gesetzliche Netto-*Energiebelasting* (**2026: `0,09161 €/kWh`** / **2027: `0,08802 €/kWh`** exkl. `21 %` BTW), `21 %` BTW und `1,00×` EPEX-Spot-NL-Einspeisevergütung (`0,0000 €/kWh` Abzug).
- **Eneco Dynamic & Frank Energie Dynamic (`NL` / `BE`):** Regionale EPEX-NL- oder EPEX-BE-Spotformeln mit wählbarer `15m`- vs. `60m`-Abrechnungsgranularität, automatischer MwSt (`21 %` NL / `6 %` BE) und gesetzlichen Steuer-Presets.
- **TotalEnergies Pixel Dynamic:** Multiplikator, Aufschlag (€/kWh), jährliche Grundgebühr und Einspeiseabzüge.
- **Mega Smart / Cosy Dynamic:** Transparente dynamische Formel mit individuellem Multiplikator und Vertriebsaufschlag.
- **Bolt Dynamisch:** 100 % lokaler dynamischer Ökostromtarif mit direkter Börsenpreis-Weitergabe.
- **Engie Dynamic & Flextime:** EPEX-Weitergabe und mehrstufige zeitabhängige Aufschläge.
- **Luminus Dynamic, Ecopower, Dats 24, Octa+, Trevion, Aspiravi.**
- **Belgischer Zweitarif (Piek/Dal) & niederländische Post-2027-Festverträge:** Tag-/Nacht-Zeitpläne mit VNB-Presets sowie optionale niederländische Post-Saldering-*terugleverkosten* (`fixed_feed_in_cost_kwh`) und Prüfung der gesetzlichen `>= 50 %`-Mindesteinspeisevergütung auf den reinen Arbeitspreis.

### 5.2 VNB-Netzentgelt- & Verteilnetz-Presets
- **Deutschland (§ 14a EnWG Modul 3 zeitvariable *Netzentgelte* — `dno_tariff_mode: "de_modul3"`, nur `DE`):** 3-stufige deutsche Verteilnetzentgelte (`NT` Niedrig `00:00–06:00` & `11:00–15:00`, Standard `0,0178 €/kWh`; `ST` Standard `06:00–11:00`, `15:00–17:00` & `21:00–00:00`, Standard `0,0890 €/kWh`; `HT` Hoch `17:00–21:00`, Standard `0,1495 €/kWh` exkl. `19 % MwSt`) addiert auf `0,06656 €/kWh` gesetzliche Umlagen/Abgaben — verschiebt Speicher- und Wallbox-Ladungen automatisch in `NT`-Fenster und entlädt in den `HT`-Abendspitzen.
- **Niederlande (Liander / Enexis / Stedin):** Gesetzliche Netto-*Energiebelasting* (**2026: `0,09161 €/kWh`** / **2027: `0,08802 €/kWh`**) + `21 %` BTW (`3×25A`-Anschlussstufenschutz über phasenbezogenes DLB).
- **Fluvius (Flandern):** `0,0204 €/kWh` Verteilnetzentgelt oder kombiniertes 2027-Preset aus VNB + föderaler Sonderverbrauchsteuer (`0,0392 €/kWh` = 39,20 €/MWh) + 6 % BTW.
- **ORES & RESA (Wallonie — Flat oder CWaPE `Tarif Impact`):** Pauschale Netz-Presets (`0,0950` / `0,0920 €/kWh` + 2027-Sonderverbrauchsteuer) oder CWaPE 7-Tage/Woche **`Tarif Impact`** (`ECO`: `01:00–07:00` & `11:00–17:00`, RESA `0,0252` / ORES `0,0284`; `MEDIUM`: `07:00–11:00` & `22:00–01:00`, RESA `0,0755` / ORES `0,0812`; `PIC`: `17:00–22:00`, RESA `0,1258` / ORES `0,1345` €/kWh exkl. 6 % BTW).
- **SIBELGA (Brüssel):** `0,0820 €/kWh` Netzentgelt (plus 2027-Sonderverbrauchsteuer-Preset) + 6 % BTW.

### 5.3 Live-Visualisierung der 24-Stunden-Tarifkurve
- **Gestapelte Kostenaufschlüsselung:** Visualisiert die 4 Kostenkomponenten für jede Stunde/Viertelstunde: reiner EPEX-Spot-Börsenstrompreis, Anbieteraufschlag, VNB-Netzentgelt / Energiesteuer und MwSt (`6 %` BE / `21 %` NL / `19 %` DE).
- **Dynamische PV-Vergütungslinie:** Zeigt die reale Einspeisevergütung und markiert Stunden mit negativer Vergütung über eine **PV-Abregelungsempfehlung**.

### 5.4 Telemetriegestützte Schätzung finanzieller Einsparungen
GEMS berechnet in Echtzeit die **Geschätzten GRID-EMS-Einsparungen** (`Heute`, `Monat`, `Jahr` und `Gesamt`) direkt aus verifizierter Zähler-, Wechselrichter-, Heimspeicher- und Wallbox-Telemetrie in Verbindung mit Ihrem aktiven Endkundentarif — ohne hypothetische Referenzhaushalte:
- **PV-Eigenverbrauchswert (`solar_savings_eur`):** Direkt im Haus verbrauchte oder lokal zugewiesene PV-Energie, bewertet zum vermiedenen Endkunden-Bezugspreis abzüglich einer entgangenen positiven Einspeisevergütung.
- **Batterieentladung & Arbitrage (`battery_savings_eur`):** In teuren Stunden entladene Speicherenergie, bewertet gegen die tatsächlichen Ladekosten dieser gespeicherten Energie.
- **Smartes Off-Peak-Laden & Negativpreis-Schutz (`smart_dispatch_savings_eur`):** Verifizierte Preisspread-Gewinne beim Laden von E-Auto/Speicher gegenüber dem Tagesdurchschnittstarif plus vermiedene Negativpreis-Einspeisekosten durch aktive PV-Abregelung und lokale Abnahme.
- **Spitzenlastkappung (`peak_shaving_savings_eur`, nur Flandern):** Vermiedene monatliche *Capaciteitstarief*-kW-Zuschläge, wenn aktive Speicher-/Wallbox-Kappung die 15-Minuten-Netzspitze unter der ungedrosselten Anlagenlast hält — bewertet zum jahresabhängigen VNR-Mittelwert (`2026`: `53,39 €/kW/Jahr`, `2027+`: `57,74 €/kW/Jahr` netto) oder konfiguriertem `capacity_tariff_kw_year` zzgl. `6 %` MwSt (außerhalb Flanderns strikt `0,00 €` und ausgeblendet).

---

## 6. Dynamischer 24h-Batterieplaner, EV-Abfahrtsplanung & thermisches Puffern
- **Spitzenlastbewusste 24h-Batterieplanung & morgendliche Solar-Reserve (`solar_hold`):** Wertet 15-Minuten- (`15m`) und Stunden- (`60m`) Bezugs- und Einspeisetarife zusammen mit bereinigten Werktags-/Wochenend-Lastprofilen und geometriebewussten Solarprognosen aus. Werden Einspeisepreise am Nachmittag unrentabel oder negativ, hält GEMS am Vormittag Ladekapazität im Heimspeicher frei (`solar_hold`), solange Solarstrom noch gewinnbringend eingespeist wird, sodass der Speicher die Mittagsspitze vor einer Abregelung aufnimmt.
- **Wallbox-seitiges EV-Abfahrtsziel (`+kWh bis HH:MM`):** Weist vor `departure_time` PV-Überschuss sowie die günstigsten 15-Minuten-Zeitfenster zu, beachtet dabei Kapazitätsspitzen- und Phasen-Sicherungslimits und startet bei knapper Restzeit automatisch ein spitzenlastsicheres Aufhol-Laden.
- **4-stufiges SG-Ready- & Thermostat-Vorheizen / Spitzenlastabwurf:** Hebt thermische Komfort-Sollwerte bei PV-Überschuss, Negativpreisen oder günstigen Vor-Spitzen-Fenstern an (`Zustand 3` / `Zustand 4`) und wirft nicht zwingende Boost-Stufen ab bzw. schaltet eine zeitlich begrenzte `Zustand 1`-Sperre nur als letztes Mittel, wenn die Wallbox bereits bei `0 A` liegt und die Batterieunterstützung voll ausgeschöpft ist.
