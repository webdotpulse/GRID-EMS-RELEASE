# GEMS: Dokumentation der Einstellungen

> 🌐 **Sprache / Language / Taal / Langue:** [English](../settings.md) | [Nederlands](../nl/settings.md) | [Français](../fr/settings.md) | **Deutsch**

Dieses Dokument bietet eine vollständige und detaillierte Erläuterung aller Konfigurationsparameter in GEMS (Grid Energy Management System). Diese Einstellungen steuern, wie GEMS Ihre private oder gewerbliche Energieanlage regelt, optimiert und elektrisch absichert.

---

## 1. Standortoptimierung & Allgemeine Strategie

Diese Einstellungsgruppe legt das grundlegende Verhalten des EMS fest — also das Zusammenspiel mit dem Stromnetz, Grenzwerte für Netzbezug und Netzeinspeisung sowie die Priorisierung zwischen den angeschlossenen Geräten.

| Übersicht Tab Strategie | Betriebliche Strategiemodi |
| :---: | :---: |
| ![Tab Strategie](../../screenshots/settings_strategy.png) | ![Strategiemodi](../../screenshots/settings_strategy_modes.png) |

* **`country`** & **`region`**
  * **Beschreibung:** Geografischer Rechtsraum (`BE`, `NL`, `DE`, `LU`, `FR`, `AT`, `CH`, `UK`, `ES`, `IT`, `SE`, `DK`) und Teilregion (`flanders`, `wallonia`, `brussels`). Gewährleistet eine strikte Länderisolation in Benutzeroberfläche und Backend-Engine: Die flämische 15-Minuten-*Capaciteitstarief*-Spitzenlastkappung (`capacity_peak_limit_kw`) und *Groenestroomcertificaten* (`gsc_value_eur_mwh`) laufen ausschließlich unter `BE` + `flanders`; die belgische Elia-Erneuerbaren-Synchronisation, Super-Dal (`01:00–07:00`) und VNB-Fernsteuerung nach IEC 60870-5-104 laufen ausschließlich unter `BE`; der Modus `netherlands` läuft ausschließlich unter `NL`; und die deutsche **§14a-EnWG**-Dimmung für *Steuerbare Verbrauchseinrichtungen (SteuVE)* läuft ausschließlich unter `DE`.
* **`strategy_mode`**
  * **Beschreibung:** Primärer Optimierungsmodus des Systems (wird automatisch auf das konfigurierte `country`/`region`-Profil bereinigt).
  * **Werte:**
    * `eco`: Maximiert den Eigenverbrauch von Solarstrom und minimiert den Netzbezug (universell in allen Ländern verfügbar).
    * `flanders`: *(Nur Flandern `BE`)* Aktiviert die prädiktive Spitzenlastkappung gemäß dem flämischen 15-Minuten-*Capaciteitstarief* mit Unterstützung für die *Smart Adaptive Ceiling*.
    * `netherlands`: *(Nur Niederlande `NL`)* Fokussiert auf phasenbezogenen DLB-Schutz von `3×25A`-Hausanschlüssen, Vermeidung von *terugleverkosten*, Mindest-Einspeisevergütung, aktive Wechselrichter-Abregelung bei negativen Preisen und dynamische EPEX-NL-Arbitrage.
* **`capacity_peak_limit_kw`**
  * **Beschreibung:** *(Nur Flandern `BE`)* Basis-Zielwert für die durchschnittliche 15-Minuten-Netzbezugsspitze (z. B. `2.5` kW). Wird außerhalb Flanderns automatisch deaktiviert (`0.0` kW) und ausgeblendet, sodass Anlagen in anderen Ländern niemals unnötig durch flämische Viertelstundenregeln gedrosselt werden.
* **`capacity_tariff_kw_year`**
  * **Beschreibung:** *(Nur Flandern `BE`)* Optionaler individueller flämischer *Capaciteitstarief*-Satz in `€/kW/Jahr` netto (gültiger Bereich `0` oder `20,0`–`150,0` €/kW/Jahr). Bei `0` (Standard) verwendet GEMS automatisch den jahresabhängigen gesetzlichen Durchschnitt der **Vlaamse Nutsregulator (VNR)** (`2026`: `53,39 €/kW/Jahr`; `2027+`: `57,74 €/kW/Jahr` netto) multipliziert mit `(1 + effektiver MwSt.-Satz)` (Standard `6 %` in BE), sodass verifizierte Einsparungen der Fluvius-Rechnung entsprechen. Außerhalb von `BE` + `flanders` automatisch `0` und ausgeblendet.
* **`peak_shaving_buffer_w`**
  * **Beschreibung:** Sicherheitsmarge in Watt (z. B. 200 W), die von der Leistungsgrenze abgezogen wird, um vor Überschreitung der Viertelstundenspitze proaktiv abzuregeln.
* **`peak_shaving_rampup_w`**
  * **Beschreibung:** Leistungshysterese in Watt (Standard `500` W), die wieder frei sein muss, bevor gedrosselte Wallboxen hochgeregelt werden oder die Heimspeicher-Entladung reduziert wird.
* **`active_inverter_curtailment`**
  * **Beschreibung:** Erlaubt dem EMS, die Wirkleistung von PV-Wechselrichtern aktiv über Modbus-Register auf den aktuellen Hausverbrauch abzuregeln, wenn die dynamische Einspeisevergütung negativ und unrentabel ist. In allen Strategiemodi verfügbar.
* **`min_profitable_export_price`**
  * **Beschreibung:** Basisschwelle für rentable Netzeinspeisung (€/kWh). Einspeisung ist zulässig, solange die aktuelle Vergütung mindestens dieser Schwelle abzüglich etwaiger GSC-Vergütung entspricht. Darunter wird Überschuss in Heimspeicher/Wallbox geleitet; bei vollen Speichern werden Wechselrichter abgeregelt. Auf niederländischen (`NL`) und deutschen (`DE`) Anlagen erzwingt `min_profitable_export_price >= 99` (z. B. `999` über Zero Net Export / *Nulleinspeisung*) gemeinsam mit `active_inverter_curtailment: true` eine strikte `0 W` Netto-Netzeinspeisung sowohl bei Fest-/Variabel- als auch bei dynamischen Tarifen.
* **`steuve_dimming_active`, `steuve_mode`, `steuve_count`, `steuve_limit_w`** *(Nur Deutschland `DE`)*
  * **Beschreibung:** Konfiguriert die Leistungsbegrenzung für *Steuerbare Verbrauchseinrichtungen (SteuVE)* gemäß **§14a EnWG / BNetzA BK6-22-300**. `steuve_mode` wählt `"ems"` (**EMS-Steuerung**: zulässiger Netto-Netzbezug `4,2 kW + (n - 1) × GZF × 4,2 kW` über `steuve_count` `1–32` angemeldete *SteuVE*, in Echtzeit automatisch um lokalen PV-Dachüberschuss erhöht + koordinierte **SG-Ready-Status-1**-Wärmepumpendimmung) oder `"direct"` (**Direktsteuerung**: strikte Gerätebegrenzung auf `steuve_limit_w`, Standard `4200` W). Wird zudem automatisch über EEBUS `CS-LPC` oder potenzialfreie Kontakte einer **FNN-Steuerbox** (`K3`/`K4`) ausgelöst. Außerhalb von `DE` strikt deaktiviert.
* **`de_eeg_60pct_cap_enabled`** *(Nur Deutschland `DE`)*
  * **Beschreibung:** Setzt die **`60-%`-Netto-Einspeisebegrenzung nach dem *Solarspitzengesetz* (Februar 2025, §9 EEG)** bezogen auf die gesamte installierte PV-Leistung (`kWp`) um — *nach* vorrangiger Nutzung für Heimspeicher, Wallbox und thermische Verbraucher (aktiviert automatisch `active_inverter_curtailment`). Außerhalb von `DE` strikt auf `false` zurückgesetzt.
* **`de_solarspitzen_neg_curtail`** *(Nur Deutschland `DE`)*
  * **Beschreibung:** Implementiert ***Solarspitzengesetz* §51 EEG**: Nullvergütung (`0,00 €/kWh`) bei negativen EPEX-Spot-DE-LU-Stunden sowie vorrangige lokale Speicherung und PV-Abregelung. Außerhalb von `DE` strikt auf `false` zurückgesetzt.
* **`de_schieflast_limit_enabled`** *(Nur Deutschland `DE`)*
  * **Beschreibung:** Setzt die ***Schieflastbegrenzung* nach VDE-AR-N 4105** (`≤ 4,6 kVA` / `20,0 A`) für einphasige Wallboxen und einphasige Speicherwechselrichter an dreiphasigen Hausanschlüssen durch. Außerhalb von `DE` strikt auf `false` zurückgesetzt.
* **`gsc_value_eur_mwh`**
  * **Beschreibung:** Garantierter Wert flämischer/belgischer *Groenestroomcertificaten* (GSC) in € pro Zertifikat bzw. €/MWh (z. B. 250, 350, 450). PV-Erzeugung und Einspeisung bleiben bei negativen Spotpreisen rentabel, solange der negative Preis den GSC-Wert nicht übersteigt. Abregelung erfolgt erst unterhalb von `min_profitable_export_price - (gsc_value_eur_mwh / 1000.0)` (z. B. ab −251 €/MWh bei 250 €/MWh GSC).
* **`battery_grid_charge_strategy`**
  * **Beschreibung:** Legt fest, wie der Heimspeicher Netzstrom für Ladung und Tarif-Arbitrage nutzt.
  * **Werte:**
    * `price_only`: Lädt/entlädt strikt anhand von EPEX-Spotpreis-Schwellenwerten (`force_charge_below_euro` / `force_discharge_above_euro`).
    * `price_and_solar`: Kombiniert Open-Meteo-Solar-Kapazitätsreserve mit strikter Preisobergrenze (`force_charge_below_euro`).
    * `super_dal_only`: Beschränkt Netzladung auf Nebenzeitfenster des Lieferanten (z. B. Engie Superdal).
    * `hybrid`: Kombiniert Preis-Schwellenwerte mit vertraglichen Nebenzeitfenstern.
    * `dynamic_forecast`: Berechnet eine kostenoptimale 24-Stunden-Lade-/Entladekurve auf Basis von Open-Meteo-Solarprognosen und adaptivem Haushaltsverbrauch, reserviert Speicherkapazität für Preisspitzen und deckt den lokalen Bedarf ohne erzwungene Netzeinspeisung.
* **`force_charge_below_euro`**
  * **Beschreibung:** Effektive Preisschwelle (€/kWh, Standard `0.0`), unterhalb derer eine erzwungene Netzladung des Heimspeichers ausgelöst wird.
* **`force_discharge_above_euro`**
  * **Beschreibung:** Explizite Preisspitzen-Schwelle (€/kWh, Standard `999.0` = deaktiviert), oberhalb derer der Heimspeicher gespeicherte Energie ins Netz einspeist. Bei `999.0` deckt der Speicher ausschließlich den lokalen Verbrauch.
* **`min_battery_soc`**
  * **Beschreibung:** Minimaler Ladezustands-Reservewert (`0`–`80 %`, Standard `10 %`, strikt kleiner als `max_battery_soc`). Die Entladung stoppt an dieser Untergrenze zum Schutz von Notstromreserve und Zyklenlebensdauer.
* **`max_battery_soc`**
  * **Beschreibung:** Maximale Ladeobergrenze (`50`–`100 %`, Standard `100 %`, strikt größer als `min_battery_soc`), um die Zellbelastung im oberen Bereich zu reduzieren, wenn nicht täglich bis 100 % geladen werden soll.
* **`solar_forecast_enabled`**
  * **Beschreibung:** Aktiviert oder deaktiviert die 24-Stunden-Solarstrahlungsprognose von Open-Meteo (Standard `true`) für die dynamische Speicherplanung und die morgendliche Solar-Reserve (`solar_hold`) vor negativen Mittagspreisen.
* **`smart_ev_cheapest_hours`**
  * **Beschreibung:** Ermittelt automatisch die angegebene Anzahl günstigster Stunden des Tages (z. B. 3) für das Laden an der Wallbox.
* **`grid_nominal_current_a`**
  * **Beschreibung:** Nennstrom der Hauptsicherung Ihres Netzanschlusses in Ampere (z. B. 25, 32, 40). GEMS drosselt Wallboxen dynamisch, um ein Auslösen der Hauptsicherung zu verhindern.
* **`phase_limit_amps`**
  * **Beschreibung:** Maximal zulässiger Strom pro einzelner Phase ($L_1, L_2, L_3$) für das phasenbezogene Lastmanagement.
* **`grid_system`**
  * **Beschreibung:** Physische Netzform des Hausanschlusses.
  * **Werte:** `single_phase_230v`, `three_phase_400v` (400 V + Neutralleiter) oder `three_phase_230v_delta` (belgisches 3×230 V ohne Neutralleiter).
* **`allowed_grid_import_kw`**
  * **Beschreibung:** Dauerhafte harte Obergrenze für den Netzbezug in kW.
* **`allowed_grid_export_kw`**
  * **Beschreibung:** Optionale dauerhafte Obergrenze für die PV-Netzeinspeisung in kW (`0.0` = unbegrenzt / physikalische Anschlussleistung; `0.0` aktiviert **keine** Nulleinspeisung). Für strikte `0 W` Nulleinspeisung (NL/DE/FR) aktivieren Sie `active_inverter_curtailment` und setzen `min_profitable_export_price` auf `999`.

---

## 2. Systeminformationen und Standort

Einstellungen zu physischem Standort, Zeitsynchronisation und allgemeiner Systemdiagnose.

![Tab Systeminformationen](../../screenshots/settings_system_info.png)

* **`timezone`**
  * **Beschreibung:** Zeitzone der Anlage (z. B. `Europe/Brussels`, `Europe/Amsterdam`, `Europe/Berlin`), entscheidend für exakte Day-Ahead-Preissynchronisation und Viertelstundengrenzen.
* **`address`**
  * **Beschreibung:** Straßenadresse der Installation.
* **`latitude`** & **`longitude`**
  * **Beschreibung:** GPS-Koordinaten, automatisch aufgelöst per OpenStreetMap-Nominatim-Geocoding für die Open-Meteo-Solarstrahlungsprognose.
* **`log_level`**
  * **Beschreibung:** Detailgrad der Backend-Diagnoseprotokolle (`INFO`, `DEBUG`, `WARN`, `ERROR`).
* **`language`**
  * **Beschreibung:** Sprache der Benutzeroberfläche (`nl`, `fr`, `en`, `de`).
* **`commissioning_completed`**
  * **Beschreibung:** Speichert den Abschluss des geführten 5-stufigen Erstinbetriebnahme-Assistenten. Elektrofachkräfte können den Assistenten jederzeit unter **Einstellungen &rarr; Systeminformationen** erneut starten.
* **Installateur-Zugangs-PIN & Übersichtlicher Benutzermodus (`Einstellungen -> Systeminformationen`)**
  * **Beschreibung:** Im alltäglichen **Normalmodus** (gesperrt) zeigt **Einstellungen** eine aufgeräumte Ansicht mit **Verbundenen Geräten** (inkl. Live-**Debug**-Diagnose und 1-Klick-Berichtsversand an **GRID-EMS-SERVER**) und **Systeminformationen** (inkl. **System neu starten** und kryptografisch verifiziertem **Software-Update**), ergänzt durch das Live-**Dashboard**, die **Wallbox-Lademodus**-Umschaltung und das schreibgeschützte **Protokoll**. Technische und administrative Funktionen — wie der Netzwerk-Scanner, die Tabs Strategie / Energievertrag / Relais / Netzwerk / Benachrichtigungen / Cloud, Hinzufügen/Bearbeiten/Löschen von Geräten, Lokale CA & SSL-Zertifikatsverwaltung, Konfigurations-Backups und Werksreset — bleiben ausgeblendet, bis das dezente Schloss-Symbol in der Kopfzeile der Einstellungen angeklickt und die lokale **Installateur-PIN / das Passwort** (festgelegt in Schritt 1 des Inbetriebnahme-Assistenten, änderbar unter **Einstellungen &rarr; Systeminformationen &rarr; Installateur-Zugangs-PIN**) eingegeben wird. Dadurch wird der vollständige **Zertifizierte Installateurmodus** mit 8 Tabs freigeschaltet (mit Sperrschutz nach 5 Fehlversuchen). Sollte die lokale PIN auf einem mit der Cloud gekoppelten Controller einmal vergessen werden, können autorisierte Installateur- oder Administratorkonten in **GRID-EMS-SERVER** über **Installateur-PIN zurücksetzen** per Fernbefehl ausschließlich den Einweg-Hash einer einmaligen temporären PIN (oder einer neuen eigenen PIN) übertragen, aktive lokale Sitzungen abmelden und Sperrzeiten zurücksetzen.
* **Konfigurations-Backup, Wiederherstellung & Werksreset (Installateurmodus)**
  * **Beschreibung:** Im entsperrten **Installateurmodus** können Sie ein portables JSON-Backup der Anlagenkonfiguration exportieren (Standortparameter, Geräte, Relaisregeln und Batteriekostenregeln), ein Backup atomar auf Ersatzhardware wiederherstellen oder einen bestätigten **Werksreset** durchführen, der lokale Telemetrie, Zugangsdaten und Geräte sauber löscht.

---

## 2.1 Netzwerkeinstellungen der Appliance (`Einstellungen -> Netzwerk`)

![Tab Netzwerkeinstellungen](../../screenshots/settings_network.png)

* **Kabelgebundene Ethernet-Verwaltung:** Schalten Sie kabelgebundene Ethernet-Schnittstellen (`eth0`) direkt im Browser ohne SSH zwischen **DHCP (Automatisch)** und **Statischem IPv4** (`IPv4/CIDR`, `Gateway`, `DNS`) um. WLAN-Schnittstellen (`wlan*`) sind ausgeschlossen, um eine deterministische, industrietaugliche LAN-Zuverlässigkeit sicherzustellen.
* **Automatisches 60-Sekunden-Verbindungs-Rollback:** Beim Anwenden einer Netzwerkänderung startet ein 60-Sekunden-Sicherheitstimer. Wenn Sie nicht vor Ablauf des Countdowns im Browser auf **Bestätigen & Netzwerkeinstellungen behalten** klicken, setzt GEMS den NetworkManager automatisch auf das vorherige funktionierende IP-Profil zurück, um versehentliche Aussperrungen vor Ort zu verhindern.
* **Automatische LAN-IP-Selbstheilung & Cloud-Endpunkt-Wiederherstellung:** Obwohl feste DHCP-Reservierungen im Router für lokale Wechselrichter, Zähler und Wallboxen empfohlen bleiben, speichert GEMS automatisch MAC-Adresse und Hardware-Seriennummer jedes aktiven LAN-Geräts und aktualisiert dessen lokale IPv4-Adresse sicher (ohne aktive Modbus-TCP-Dongles zu stören), falls ein Router-Neustart eine neue DHCP-Lease vergibt — und meldet gleichzeitig eine geänderte lokale Controller-IP unmittelbar an **GRID-EMS-SERVER**.

---

## 3. Energievertrag & Regionale Dynamische Tarife

Konfiguriert die Vertragsformel Ihres Stromanbieters zur Echtzeit-Berechnung von Netto-Netzbezugskosten und Einspeisevergütung.

| Konfiguration Energievertrag | 24-Stunden-Tarifkurve |
| :---: | :---: |
| ![Tab Energievertrag](../../screenshots/settings_contract.png) | ![Tarifvisualisierung](../../screenshots/settings_contract_tariffs.png) |

### 3.1 Vertragstypen (`contract_type`)
* `dynamic_de`: **Assistent für deutsche dynamische Stromverträge (§41a EnWG — EPEX Spot DE-LU)** mit Vorlagen für **Tibber Deutschland**, **Ostrom SimplyDynamic**, **Octopus Energy Germany**, **Rabot Charge**, **aWATTar Hourly DE**, **E.ON / Vattenfall / EnBW Dynamic DE** sowie eigene deutsche dynamische Tarife mit `19 % MwSt`, gesetzlichen deutschen Umlagen & Abgaben 2026 (`0.15556` €/kWh pauschal inkl. Netzentgelt oder `0.06656` €/kWh Basisabgaben) und optionalen zeitvariablen ***Netzentgelten* nach §14a EnWG Modul 3**.
* `vattenfall_dynamic`: **Vattenfall Nederland — FlexPrijs** (Niederlande EPEX Spot NL `1,00×` Weitergabe + `0,0211 €/kWh` Beschaffungsaufschlag, `95,40 €/Jahr` Grundgebühr, gesetzliche niederländische *Energiebelasting* netto für **2026 (`0,09161 €/kWh` zzgl. 21 % BTW)** und **2027 (`0,08802 €/kWh` zzgl. 21 % BTW)**, `21 %` BTW sowie `1,00×` EPEX Spot NL Einspeisevergütung).
* `eneco_dynamic`: Eneco Dynamic (Niederlande / Belgien).
* `frank_energie_dynamic`: Frank Energie Dynamic (NL / BE).
* `totalenergies_dynamic`: TotalEnergies Pixel Dynamic (Belgien EPEX Spot BE).
* `mega_dynamic`: Mega Smart / Cosy Dynamic (Belgien).
* `bolt_dynamic`: Bolt Dynamisch (Belgien, 100 % lokal grün).
* `engie_dynamic`: Engie Dynamic Day-Ahead (Belgien).
* `engie_flextime`: Engie Flextime Zeitfenstertarif (Belgien).
* `luminus_dynamic`: Luminus Dynamic (Belgien).
* `ecopower_dynamic`: Ecopower Dynamic (Belgien).
* `dats24_dynamic`: Dats 24 Dynamisch (Belgien).
* `octa_dynamic`: Octa+ Dynamic (Belgien).
* `trevion_dynamic`: Trevion Dynamisch (Belgien).
* `aspiravi_dynamic`: Aspiravi Dynamisch (Belgien).
* `belgium_dual_tariff`: Belgischer Zweitarif HT/NT (*Piek/Dal* + 6 % BTW). Auf Anlagen in der **Wallonie (`BE` + `wallonia`)** setzen sowohl `belgium_dual_tariff` als auch HT/NT-`fixed`-Verträge automatisch das verpflichtende **7-Tage/Woche wallonische Bihoraire-Schema** (CWaPE/ORES/RESA) durch: **Nebentarif (`Heures creuses`, Mo–So):** `22:00–07:00` UND `11:00–17:00`; **Haupttarif (`Heures pleines`, Mo–So):** `07:00–11:00` UND `17:00–22:00`. Flandern, Brüssel, Niederlande und andere Regionen behalten `Mo–Fr 07:00–22:00` HT / Wochenende NT bei.
* `fixed`: Fester / variabler Tarif (inkl. optionaler niederländischer Post-2027-*terugleverkosten* `fixed_feed_in_cost_kwh` und Prüfung der gesetzlichen Mindestvergütung `>= 50 %` des reinen Arbeitspreises auf `NL`-Standorten).
* `dynamic`: Generischer dynamischer EPEX-Tarif.
* `enovos_dynamic`: Enovos Dynamic (Luxemburg).

### 3.2 Dynamische Formel, Abrechnungsintervall & Regionale Netzentgelt-Parameter
Für dynamische Verträge wird der effektive Netzbezugspreis berechnet als:

$$\text{Preis}_{\text{Bezug}} = \left( (\text{EPEX} \times \text{Multiplier}) + \text{Markup} + \frac{\text{BaseFee}}{8760} + \text{DNO}_{\text{tax}} \right) \times (1 + \text{VAT})$$

Und die dynamische Einspeisevergütung als:

$$\text{Preis}_{\text{Einspeisung}} = (\text{EPEX} \times \text{InjectMultiplier}) - \text{InjectMarkup}$$

* **`spot_settlement_granularity`**: Wählt `"15m"` (native 15-Minuten-EPEX-SDAC-Viertelstundenabrechnung, Standard) oder `"60m"` (bildet pro voller Stunde den Durchschnitt der vier Viertelstundenpreise für Anbieter mit Stundenabrechnung). In den Niederlanden liest `EnergyZeroProvider` nativ 15-Minuten-Kurven mit automatischem Fallback auf Stundenwerte ein.
* **`tax_kwh`**: Verteilnetzentgelte sowie gesetzliche Steuern, Umlagen und Abgaben netto je bezogener kWh — inkl. wählbarer **2026 (`0.09161` €/kWh)** und **2027 (`0.08802` €/kWh)** niederländischer *Energiebelasting*-Vorlagen (zzgl. 21 % BTW), jahresabhängiger **belgischer föderaler Sonderverbrauchsteuer (`2026`: `0.0422` €/kWh; `2027+`: `0.0392` €/kWh = 39,20 €/MWh zzgl. 6 % BTW)** sowie 2026/2027-VNB-Vorlagen für Fluvius Flandern, ORES/RESA Wallonie und SIBELGA Brüssel (sowie deutscher Abgaben-/Netzentgelt-Vorlagen unter `dynamic_de`). Individuell gespeicherte Werte bleiben bei Updates stets erhalten.
* **`fixed_feed_in_cost_kwh`** *(Nur Niederlande `NL`, Fest/Variabel)*: Optionale Einspeisegebühr (*terugleverkosten*) pro kWh, die nach Abschaffung der *salderingsregeling* ab 1. Januar 2027 von `fixed_inject_price_kwh` abgezogen wird — kombiniert mit einer Live-Prüfung der gesetzlichen Mindestvergütung 2027–2029 (`>= 50 %` des reinen Liefertarifs netto).
* **`dno_tariff_mode`, `dno_impact_eco_kwh`, `dno_impact_medium_kwh`, `dno_impact_pic_kwh`** *(Nur Wallonie `BE` & Deutschland `DE`)*:
  * Auf Standorten in der **Wallonie (`BE` + `wallonia`)** (`"wallonia_impact"`): Konfiguriert den offiziellen CWaPE-7-Tage/Woche-Verteiltarif **`Tarif Impact`**: **`ECO`** (`01:00–07:00` & `11:00–17:00`, z. B. RESA `0.0252` / ORES `0.0284` €/kWh), **`MEDIUM`** (`07:00–11:00` & `22:00–01:00`, z. B. RESA `0.0755` / ORES `0.0812` €/kWh) und **`PIC`** (`17:00–22:00`, z. B. RESA `0.1258` / ORES `0.1345` €/kWh).
  * Auf Standorten in **Deutschland (`DE`)** (`"de_modul3"`): Konfiguriert **zeitvariable *Netzentgelte* nach §14a EnWG Modul 3** (zzgl. `19 % MwSt`): **`NT` (Niedertarif)** `00:00–06:00` & `11:00–15:00` (`dno_impact_eco_kwh`, Standard `0.0178` €/kWh), **`ST` (Standardtarif)** `06:00–11:00`, `15:00–17:00` & `21:00–00:00` (`dno_impact_medium_kwh`, Standard `0.0890` €/kWh) und **`HT` (Hochtarif)** `17:00–21:00` (`dno_impact_pic_kwh`, Standard `0.1495` €/kWh). Außerhalb der Wallonie und Deutschlands strikt auf `"flat"` zurückgesetzt.
* **`vat_rate`**: Mehrwertsteuersatz als Dezimalzahl (z. B. `0.19` für 19 % MwSt in Deutschland, `0.21` für 21 % BTW in den Niederlanden, `0.06` für 6 % Wohngebäude-BTW in Belgien).
* **Anbieter-Multiplikatoren & Aufschläge:** Dedizierte Parameter je Stromanbieter (z. B. `vattenfall_multiplier`, `vattenfall_markup`, `vattenfall_base_fee`, `vattenfall_inject_multiplier`, `vattenfall_inject_markup`, `totalenergies_multiplier`, `totalenergies_markup`, `totalenergies_base_fee`, `totalenergies_inject_multiplier`, `totalenergies_inject_markup`).

---

## 4. Eigene Zeitpläne & Optimierung

Manuelle Übersteuerungen und geplante Ladezeitfenster.

* **`custom_charge_schedule`**
  * **Beschreibung:** JSON-Zeichenkette zur Definition erzwungener Speicher-Ladeintervalle mit Startzeit, Endzeit und Ziel-Ladezustand (SOC), z. B. `[{"start":"02:00","end":"05:00","target_soc":90}]`.
* **`superdal_optimization_enabled`**
  * **Beschreibung:** Aktiviert die Ziel-SOC-Optimierung für vertragliche Niedrigtarif-Zeitfenster des Anbieters (z. B. Engie Superdal).
* **`superdal_target_soc`**
  * **Beschreibung:** Ziel-Ladezustand (SOC %), der am Ende des Niedrigtarif-Fensters erreicht werden soll.
* **`home_base_load_w`**
  * **Beschreibung:** Grundlast des Haushalts (in Watt), verwendet vom dynamischen Prognose-Solver zur Abschätzung der Speicherentladung.

---

## 5. System-Update & Ferndiagnose

Konfiguration für automatische OTA-Updates, kryptografisch geprüfte `.deb`-Paket-Uploads und Release-Verfolgung.

* **Signierte Software-Updates (Cloud-Relay-OTA & Manueller `.deb`-Upload)**
  * **Beschreibung:** Direkt unter **Einstellungen &rarr; Systeminformationen** sowohl im **Normalmodus** als auch im **Zertifizierten Installateurmodus** (sowie remote über **GRID-EMS-SERVER**) verfügbar. Sowohl OTA-Updates als auch manuelle Firmware-Uploads über den Browser prüfen vor der Installation die Versionsintegrität, die kryptografische Ed25519-Release-Signatur von New Energy Grid und die SHA-256-Prüfsumme inklusive automatischem Rollback-Schutz.
* **Systemneustart & Live-Geräte-/Template-Diagnose**
  * **Beschreibung:** Anlagenbetreiber und Elektrofachkräfte können die Appliance sicher unter **Einstellungen &rarr; Systeminformationen** (**System neu starten**) neu starten und Live-**Debug**-Prüfungen für konfigurierte Geräte unter **Einstellungen &rarr; Verbundene Geräte** ausführen, um Telemetrie zu prüfen und Diagnose-Template-Berichte direkt an **GRID-EMS-SERVER** zu senden — ohne den Zertifizierten Installateurmodus zu entsperren.
* **`github_token`**
  * **Beschreibung:** Optionales GitHub Personal Access Token für eigenständige (nicht gekoppelte) Controller beim Zugriff auf private oder ratenbegrenzte GitHub-Releases-API-Assets; mit **GRID-EMS-SERVER** gekoppelte Controller erhalten Firmware-Updates direkt über die Cloud ohne lokales GitHub-Token.
* **EU Cyber Resilience Act (CRA `2024/2847`) Sicherheitsrichtlinie & Support-Lebenszyklus (`/.well-known/security.txt`)**
  * **Beschreibung:** Unter **Einstellungen &rarr; Systeminformationen** wird die **Sicherheits- & Firmware-Support-Richtlinie** von New Energy Grid angezeigt. Sie bestätigt einen **mindestens 5-jährigen Support-Zeitraum für signierte Sicherheitsupdates** (mindestens bis `2031-12-31`), Ed25519-signierte Firmware-Prüfung, CycloneDX-1.5-SBOM-Herkunftsnachweise sowie koordinierte **24-Stunden-Frühwarnung / 72-Stunden-Schwachstellenmeldung** gemäß Verordnung (EU) 2024/2847 über `/.well-known/security.txt` — unter striktem Verzicht auf CPU-, RAM-, Temperatur- und Festplatten-Telemetrie sowie mit dynamischer Build-Nummer aus `git describe --tags --always`.

---

## 6. Alarme & Webhook-Benachrichtigungen

Konfiguration externer Webhook-Benachrichtigungen und Schwellenwert-Warnungen.

![Tab Benachrichtigungen](../../screenshots/settings_notifications.png)

* **`alert_webhook_url`**
  * **Beschreibung:** HTTP(S)-Webhook-URL (z. B. Discord, Slack oder eigene Automatisierungs-Endpunkte), an die GEMS Sofortmeldungen bei Geräteausfällen, wiederholten Abfragefehlern oder beim Erreichen von 90 % der 15-Minuten-Leistungsgrenze sendet.
* **`weekly_report_enabled`**
  * **Beschreibung:** Aktiviert die automatische Erstellung und den Versand wöchentlicher PDF-Energieberichte.
* **`report_email`**
  * **Beschreibung:** Empfänger-E-Mail-Adresse für automatisierte Berichte.
* **SMTP-Einstellungen (`smtp_host`, `smtp_port`, `smtp_username`, `smtp_password`, `smtp_sender`)**
  * **Beschreibung:** Zugangsdaten des ausgehenden Mailservers für den Berichtsversand.

---

## 7. Smarte Relais & Aktoren

Konfiguration für Schütze, SG-Ready-Wärmepumpen und elektrische Heizstäbe/Warmwasserbereiter.

| Verwaltung smarter Relais | Relais-Automatisierungsregeln |
| :---: | :---: |
| ![Tab Relais](../../screenshots/settings_relays.png) | ![Relaisregeln](../../screenshots/settings_relays_rules.png) |

* **Relais-Regel-Engine:** Konfigurierbare Auslösebedingungen (`excess_solar`, `negative_spot_price`, `time_schedule`), Schwellenwerte, Hystereseverzögerungen (`min_run_time`, `min_off_time`) und automatische Schaltaktionen (`turn_on`, `turn_off`).

---

## 9. Inbetriebnahme- & Hardware-Steuerungstestsuite

Verfügbar im **Zertifizierten Installateurmodus** (`Einstellungen -> Inbetriebnahmetest`) sowie remote über **GRID-EMS-SERVER** (`/installer/device/{id}`). Diese interaktive Testsuite prüft die End-to-End-Kommunikation und Closed-Loop-Regelung für **Wechselrichter**, **Heimspeicher** und **Wallboxen**:

![Inbetriebnahme- & Hardware-Steuerungstestsuite](../../screenshots/settings_commissioning_test.png)

* **5-Schritte-Prüfung je Gerät:** Verifiziert (1) Konfigurations- und Steuerungsbereitschaft, (2) Transport- und Buserreichbarkeit (Modbus TCP, RS-485 seriell, OCPP 1.6-J oder lokales REST), (3) Live-Telemetrie und elektrische Plausibilität, (4) aktives Schreiben und Rücklesen von Sollwerten (80-%-Abregelungsimpuls am Wechselrichter, anhaltende 2-minütige aktive Batterieladung und 2-minütige aktive Batterieentladung mit Live-BMS-Rückmeldung sowie 6,0-A-Sollwertmodulation an der Wallbox) und (5) sichere Rückkehr in den autonomen Normalbetrieb.
* **Geführte Fehlerbehebung:** Erkennt Fehlkonfigurationen oder unterbrochene Busse (z. B. deaktivierte Wechselrichter-Abregelung, fehlende Hybrid-Speicherkapazität, Wallbox im `Off`-Modus oder ausgelöste Kommunikations-Sicherungen) und bietet 1-Klick-Aktionen (**Korrigieren & erneut testen**) lokal und im Cloud-Portal.
* **Offizielles Prüfprotokoll:** Erzeugt ein herunterladbares A4-PDF-Inbetriebnahmezertifikat sowie ein maschinenlesbares JSON-Prüfarchiv und überträgt den Fortschritt Schritt für Schritt live an **GRID-EMS-SERVER**.

---

## 10. PV-Dachgeometrie, EV-Abfahrtsziel, Eigenes Modbus-Profil & Lokale Read-Only-Integration

* **Doppelte PV-Dachausrichtung (`Einstellungen -> Geräte -> Wechselrichter`):** Konfigurieren Sie die primäre MPPT-1-DC-Spitzenleistung (`pv_string1_kwp`, `0` = entspricht AC-Nennleistung des Wechselrichters `kW`, oder tragen Sie die tatsächliche DC-Modulleistung in kWp unabhängig vom Wechselrichter ein), Dachneigung (`pv_tilt_deg`, Standard `35°`) und Azimut (`pv_azimuth_deg`, `0°` Süd, `-90°` Ost, `+90°` West) sowie optional einen zweiten MPPT-String (`pv_string2_*`) auf Wechselrichtern wie **Solis** für präzise Einstrahlungsprognosen mit automatischer Verschattungskalibrierung.
* **Wallbox-seitiges EV-Abfahrtsziel (`Einstellungen -> Geräte -> Wallbox` & Dashboard-Dialog):** Legen Sie optional ein Ladeziel pro Ladevorgang (`target_session_energy_kwh`, z. B. `+20 kWh`) und eine Abfahrtszeit (`departure_time`, z. B. `07:00`) an Wallboxen wie **RAEDIAN** fest — vollständig gemessen über den eigenen Zähler der Wallbox, ohne jegliche Fahrzeug-APIs.
* **Prioritätsstufen für EV-Flotten (`Einstellungen -> Geräte -> Wallbox` & `Flotte`):** Weisen Sie jedem Ladepunkt im DLB-Modus `Priority Queue` eine Prioritätsstufe zu: **`vip`** (`VIP`), **`high`** (`Hoch`), **`normal`** (`Normal`), **`low`** (`Niedrig`) oder **`solar_only`** (`Nur Solar`) — strikt geordnet als `VIP > Hoch > Normal > Niedrig > Nur Solar`. Stationen der Stufe `Niedrig` laden nach Versorgung von `Normal` weiterhin mit Netz-/Niedrigtarifstrom, während `Nur Solar` ohne PV-Überschuss pausiert.
* **4-Stufen-Doppelrelais SG-Ready & Wettergeführte Thermische Vorheizung (`Einstellungen -> Relais` & `Einstellungen -> Strategie`):** Bündeln Sie zwei Relaiskanäle (`sgready_relay1_id` + `sgready_relay2_id`) zu einer einheitlichen 4-stufigen SG-Ready-Wärmepumpensteuerung (`Status 1` Sperre / EVU-Sperre, `Status 2` Normal, `Status 3` Solar-/Günstig-Empfehlung, `Status 4` Boost bei negativen Preisen), konfigurieren Sie die Komfort-Vorheizung (`thermal_preheat_enabled`, `thermal_preheat_offset_c`) und aktivieren Sie die wettergeführte Kältewellen-Vorheizung via Open-Meteo `temperature_2m` (`thermal_weather_aware_enabled`, `thermal_cold_snap_threshold_c`, Standard `3,0 °C`).
* **Belgische Synergrid-C10/11-Plug-&-Play-Speicherbegrenzung (`plug_in_800w_cap` — `Einstellungen -> Geräte -> Batterie / Hybrid`, nur `BE`):** Optionaler boolescher Schutzparameter je Gerät für Batterie-, Hybrid- und AC-Retrofit-Speicher, der bidirektionale AC-Lade- und Entladesollwerte für P1-gesteuerte belgische C10/11-Plug-&-Play-Anlagen strikt auf `800 W` (`800 VA`) begrenzt (inkl. Hinweis zu Synergrid C10/26 und 30-Tage-VNB-Meldepflicht über `800 VA`). Außerhalb von `BE` automatisch deaktiviert.
* **SunSpec-700-Serie (`Modelle 701 & 704`) DER-Unterstützung:** SunSpec-Wechselrichtertreiber schalten automatisch auf **Modell 701** (DER AC-Messung) um, wenn Modelle `101–103` fehlen, und auf **Modell 704** (DER AC-Steuerung: aktive Abregelung `WMaxLimPct` und Blindleistung `VarSet`), wenn Modell `123` fehlt — mit flash-schonender Deadman-Aktualisierung (`120 s` / `300 s` Rückfall-Timeout) gemäß IEEE 1547 / EN 50549 / Synergrid C10/11.
* **Eigener Modbus-Profil-Builder (`Einstellungen -> Geräte`, Zertifizierter Installateurmodus):** Binden Sie nicht gelistete Modbus-TCP/RTU-Zähler, Wechselrichter, Heimspeicher und Wallboxen über UI-zugeordnete `FC03`/`FC04`-Telemetrieregister, optionale `FC06`/`FC16`-Sollwerte mit Watchdog-/Fallback-Schutz, Live-**Register lesen / testen** und JSON-Import/Export ein.
* **Lokale Read-Only-Integrationsschnittstelle (`Einstellungen -> Netzwerk`):** Aktivieren Sie ausgehendes MQTT-v3.1.1-Telemetrie-Publishing (`mqtt_enabled`, optionales TLS, Zugangsdaten und 1-Klick-Home-Assistant-MQTT-Auto-Discovery) und/oder den optionalen reinen LAN-Read-Only-Modbus-TCP-Server (`local_modbus_tcp_enabled`, Standardport `1502`, nur `FC03`/`FC04`, externe Schreibbefehle werden abgelehnt).
* **Belgische VNB-Fernwirktechnik & Zertifizierungsbereitschaft (`Einstellungen -> Strategie`, nur `BE`):** 1-Klick-Profile für **Fluvius Netflex**, **Fluvius Fall-Back Flex**, **ORES ST09**, **RESA** und **Sibelga** belegen IEC-60870-5-104-Einspeisebegrenzung (`5001`), Not-Aus (`5002`), Blindleistung Q (`5003`), flexible Bezugsbegrenzung (`iec104_ioa_import_power_sp`, Standard `5004`) sowie eine feste Rückfallgrenze bei Verbindungsabbruch (`iec104_fallback_power_kw`, `0` = automatische Freigabe, `> 0` = feste Leistungsbegrenzung bei RTU-Ausfall). Für RTU-Anbindungen ohne IEC 104 steht der optionale **VNB-Fernwirk-Modbus-TCP-Slave** bereit (`dso_modbus_enabled`, Standardport `2502`, Fail-Closed-IP/CIDR-Freigabeliste `dso_modbus_allowed_ip`, Holding-Register `0–4` und Input-Register `0–9` mit Watchdog-Fallback). Der integrierte **Live-VNB-Validierungstrace** und der herunterladbare JSON-**Validierungsbericht** (`/api/dso/validation-report`) dokumentieren zeitgestempelte Befehlseingänge, Annahme-/Ablehnungsstatus sowie aktive Sollwert- und Telemetrie-Momentaufnahmen für die VNB-Abnahme. Industrielle **Fluvius eMUCS-A1** AMR-Zähler (`1-0:1.8.0`/`2.8.0` und phasenweise Blindleistungs-OBIS-Codes) werden nativ über P1/USB ausgewertet.
* **Externer Aggregator / VPP-Flexibilitätskorridor (`Einstellungen -> Strategie`):** Optionale authentifizierte Schnittstelle (`vpp_dispatch_enabled`, `vpp_api_token`, `vpp_max_power_kw`, `vpp_reserve_soc_pct`, `vpp_max_soc_pct`, tägliches Batteriezyklen-Limit `vpp_max_daily_cycles` sowie Flandern-isoliertes `vpp_allow_peak_override`) für zeitlich begrenzte (`15–900 s` Deadman-Lease) `±kW`-Sollwerte lizenzierter externer BRP-/BSP-Aggregatoren — strikt untergeordnet unter alle lokalen GEMS-Sicherheitsgrenzen. Bei Aktivierung beschleunigt sich die Cloud-Befehlssynchronisation automatisch auf `≤ 2 s`, gelieferte `kWh` und Tageszyklen werden lokal gezählt, und **GRID-EMS-SERVER** protokolliert 15-Minuten-Flexibilitätsintervalle für CSV- und **OpenADR 3.0**-Exporte (rein physikalisch, ohne Abrechnung oder Zahlungsabwicklung).
* **Cloud-Multi-Site-Energieteilen (`Einstellungen -> Cloud`):** Synchronisiert die Cluster-Teilnahme und führt begrenzte Überschuss-Verteilbefehle (`CLUSTER_BOOST_EV`, `CLUSTER_CHARGE_BATTERY`, `CLUSTER_DISCHARGE_BATTERY`, `CLUSTER_REVERT_LOCAL`) aus, koordiniert über **GRID-EMS-SERVER** mit 30-Sekunden-Heartbeat-Deadman-Ausfallsicherheit und absolutem Vorrang für lokale Hauptsicherung und Leistungsgrenzen.
