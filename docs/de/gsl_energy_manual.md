# GEMS: GSL Energy All-in-One Hybrid-Wechselrichter & LiFePO4-Speichersystem (`GSL48-5.5K-20KWH`) Verdrahtungs-, Konfigurations- & Betriebshandbuch

> 🌐 **Language / Taal / Langue / Sprache:** [English](../gsl_energy_manual.md) | [Nederlands](../nl/gsl_energy_manual.md) | [Français](../fr/gsl_energy_manual.md) | **Deutsch**

Dieses umfassende Installations- und Betriebshandbuch deckt das **GSL Energy All-in-One Hybrid-Wechselrichter- & LiFePO4-Speichersystem** (*Optical-Lithium-Storage Integrated Machine*, Modell **`GSL48-5.5K-20KWH`** — 5,5 kW einphasiger Hybrid-Wechselrichter + integrierter 48 VDC / 20 kWh LiFePO4-Batteriespeicher sowie verwandte `GSL-ESS` / `GSL-AIO` / `GSL-H` Systeme) ab. Es dokumentiert alle Typenschilddaten, **kritische 15S- vs. 16S-LiFePO4-Spannungsgrenzen**, AC-/PV-/DC-/PE-/RS-485-/CAN-Verdrahtung, die verpflichtende Soft-Start-Inbetriebnahme, LCD-Menüeinstellungen, die **GRID-EMS (GEMS)** Anbindung (`gsl_energy_aio`), Betriebsarten und Fehlercodes.

> [!TIP]
> **Dokumentations- & Web-Guide-Links:**
> - 📕 **[GSL Energy All-in-One Handbuch (Druckfähiges HTML / PDF)](../../manuals/de/gems-gsl-energy-manual-de.html)**
> - 💻 **[Interaktiver GSL Energy Web-Guide](../../manuals/de/gsl-energy.html)**
> - 🛠️ **[GEMS Dokumentations-Hub](../../manuals/de/index.html)**

---

## 1. Hardware-Übersicht & Exakte Typenschilddaten (`GSL48-5.5K-20KWH`)

Das **`GSL48-5.5K-20KWH`** vereint einen 5,5 kW einphasigen Hybrid-Wechselrichter/Laderegler und eine modulare 20 kWh LiFePO4-Batteriebank in einem kompakten Standgehäuse.

| Parameter | Spezifikation `GSL48-5.5K-20KWH` | Technischer Hinweis für Installateure |
| :--- | :--- | :--- |
| **Gerätebezeichnung** | Optical-Lithium-Storage Integrated Machine | All-in-One einphasiger Hybrid-Wechselrichter + LiFePO4-Speicherschrank |
| **Modellkennung** | **`GSL48-5.5K-20KWH`** | Vor Auslegung von Sicherungen & Querschnitten stets Typenschild prüfen |
| **AC-Nennausgangsleistung** | **`5,5 kW`** (`5.500 W` Dauerleistung) | Einphasige reine Sinuswelle, `220 VAC` / `230 VAC` konfigurierbar, `50/60 Hz` |
| **AC-Netz-/Generatoreingang** | **`170–280 VAC`**, `50/60 Hz` | Einphasig L + N + PE; schmaler (`UPS`) oder weiter (`APL`) Spannungsbereich |
| **PV-MPPT-Spannungsbereich** | **`120–450 VDC`** *(Max. PV Voc `500 VDC`)* | String-Leerlaufspannung bei Kälte (`-10 °C`) strikt unter `450 VDC` auslegen |
| **Batteriechemie & Zellzahl** | **LiFePO4 — `48 VDC` (`Li-3,2 VDC × 15`, 15S)** | **KRITISCH:** 15-Zellen-Architektur (`48,0 V` nominal) — **NICHT** 16S (`51,2 V`)! |
| **Integrierte Speicherkapazität** | **`20 kWh`** (`200 Ah` nominal / gestapelte Module) | Ca. 18 kWh nutzbar bei 90 % DoD (`10 %` Reserve-SoC) |
| **Externe EMS-Schnittstelle** | **RS-485 Modbus RTU (`9600 bps, 8N1`, Unit-ID `1`)** | Direkt per USB-RS485 an GEMS oder Modbus TCP (`Port 502`) via RS-485-Ethernet-DTU |
| **Interne BMS-Schnittstelle** | **CAN / RS-485** (`GSL` / `PYL` / `PACE`-Protokoll) | Closed-Loop SoC %, Spannung, Strom & Zelltemperaturüberwachung |
| **GEMS-Treiber-Template** | **`gsl_energy_aio`** *(Experimentell — Aktive Batteriesteuerung)* | Primär SRNE V1.7 (`0x0100`/`0x0212`/`0xE204`) + automatischer GSL-H Deye-1P Fallback |

> [!CAUTION]
> **KRITISCHE 15S- (`48,0 V`) vs. 16S- (`51,2 V`) SPANNUNGSWARNUNG!**
> Das Typenschild des `GSL48-5.5K-20KWH` gibt ausdrücklich **`48VDC (Li-3.2VDC*15)`** (15 Zellen in Reihe) an.
> - Wählen Sie **NIEMALS** ein 16-Zellen-Profil (`L16` / `51,2 V`) mit `57,6–58,4 V` Ladespannung auf einem 15S-Speicher — dies legt `3,84–3,89 V/Zelle` an, löst sofort BMS-Überspannungsabschaltungen aus oder schädigt die Zellen!
> - Nutzen Sie stets Closed-Loop-BMS (`GSL` / `PYL` / `L15`) oder strikte **15S-Spannungsgrenzen**: Boost/Absorption **`53,2–54,0 V`** (`3,55–3,60 V/Zelle`), Float **`52,5 V`** (`3,50 V/Zelle`), Entladeschluss **`44,0–45,0 V`** (`2,93–3,00 V/Zelle`).

---

## 2. Aufstellort, Abstände & Schutzauslegung (VDE / ÖVE / NIN)

1. **Aufstellraum:** Trockener, gut belüfteter Technikraum (`0 °C` bis `40 °C`; LiFePO4 niemals unter `0 °C` laden). Mindestens **`300 mm`** Abstand nach oben und **`200 mm`** seitlich für die Kühlluft freihalten.
2. **Bodenbelastung:** Ein 20 kWh All-in-One-Schrank wiegt **`180–230 kg`** — eben auf tragfähigem Boden aufstellen und Kippschutz montieren.
3. **Vorgeschriebene Schutzeinrichtungen:**
   - **AC-Eingang (`AC IN`):** `32 A` C-Charakteristik 2-polig + `30 mA` RCD Typ A (bzw. Typ B nach lokaler Norm), **`6 mm²`** Kupfer.
   - **AC-Ausgang (`AC OUT / EPS`):** Separater `32 A` LS-Schalter + `30 mA` RCD für die Notstrom-Unterverteilung (`6 mm²`). **`AC OUT` NIEMALS zurück auf `AC IN` brücken!**
   - **PV-DC-Eingang:** Ungepolter 2-poliger DC-Trennschalter **`≥ 500–600 VDC / 25 A`** + **Typ-II-DC-Überspannungsschutz (SPD)**, **`4–6 mm²`** Solarkabel (`EN 50618`).
   - **Batterie-DC-Schutz:** Integrierten `125–150 A` 2P-DC-MCCB vor Arbeiten auf **AUS** stellen. Bei Erweiterung: längengleiche **`35–50 mm²`** Leitungen über `150–200 A` DC-MCCB.
   - **Schutzleiter (`⏚ PE`):** Gehäuse-Erdungsbolzen direkt mit **`≥ 6 mm²`** (`10 mm²` bei SPD) grün/gelb an die Hauptpotentialausgleichsschiene anschließen.

---

## 3. Schritt-für-Schritt-Verdrahtung

> [!WARNING]
> **5 SICHERHEITSREGELN / FREISCHALTEN:** `AC IN`, `AC OUT`, PV-DC-Trennschalter, Batterie-DC-Schalter und alle Modulschalter strikt auf **AUS** stellen und Spannungsfreiheit (`0 V`) mit CAT-III-Multimeter feststellen.

### 3.1 Leistungsverdrahtung
1. **Schutzleiter (`PE`):** Gehäuseerdung stets zuerst anschließen (und bei Demontage zuletzt trennen).
2. **Batteriemodule (bei internem Modulstapel):** Alle Modulschalter **AUS** → binäre `ADD`-DIP-Schalter **stromlos** einstellen (**Master 1 = Adresse `1`** `ON OFF OFF OFF`, **Slave 2 = Adresse `2`** `OFF ON OFF OFF`) → parallele DC-Brücken (`P+`/`P+`, `P-`/`P-`, `8–10 N·m`) → `RS485-Link` zwischen Modulen → Master-**`BMS`**-Port mit dem Wechselrichter-**`BMS`**-Port verbinden.
3. **PV-String (`120–450 VDC` MPPT):** `Voc` und Polarität (`PV+`/`PV-`) messen; kältekorrigierte `Voc` bei `-10 °C` strikt unter `480 VDC` halten (z. B. 9–10 × 450 Wp ≈ `400–442 V` bei `-10 °C`).
4. **AC-Netz (`AC IN`) & Notstromausgang (`AC OUT`):** `L`/`N`/`PE` vom Hauptverteiler auf `AC IN` und gesicherte Stromkreise ab `AC OUT` auf die EPS-Unterverteilung. (Wallboxen immer netzseitig vor `AC IN` belassen!).

### 3.2 Kommunikationsverdrahtung (Internes BMS & Externes GEMS RS-485 Modbus)

| Port / Bus | Anschluss | Pin- / Klemmenbelegung | Parameter & Aufgabe |
| :--- | :--- | :--- | :--- |
| **Interne BMS-Verbindung** *(Master-Batterie → Wechselrichter `BMS`)* | RJ45 (Beiliegendes BMS-Kabel) | **CAN:** Pin `4` = `CAN-H`, Pin `5` = `CAN-L`<br>**RS-485:** Pin `1`/`8` = `B-`, `2`/`7` = `A+` *(Kabeletikett prüfen)* | Closed-Loop-BMS-Telemetrie (`SoC %`, `V`, `I`, Temperaturschutz, `GSL`/`PYL`) |
| **Externer EMS-Port** *(Wechselrichter `RS485 / WiFi COM` → GEMS)* | RJ45 oder 2-pol. Klemme | **`RS485-A (+)`** → USB-RS485 **`A / D+`**<br>**`RS485-B (-)`** → USB-RS485 **`B / D-`**<br>**`GND`** → USB-RS485 **`GND`** | **Modbus RTU**, **`9600 bps, 8N1`**, **Slave-ID `1`** (geschirmte verdrillte Leitung, `120 Ω` Abschluss bei langen Strecken) |
| **Optionales Modbus-TCP-Gateway** | Ethernet RJ45 (Feste DHCP-IP) | Transparenter Modbus-TCP-Server **`Port 502`**, Unit-ID `1` | Empfohlen bei > 15 m Entfernung zum GEMS-Controller im selben LAN |

> [!IMPORTANT]
> **Internen BMS-Bus niemals anzapfen:** Schließen Sie den GEMS USB-RS485-Adapter (bzw. das Ethernet-Gateway) ausschließlich an den **externen Monitoring-/RS-485-/Wi-Fi-COM-Port** an!

---

## 4. Verpflichtende Soft-Start-Einschalt- & Abschaltreihenfolge

1. **Einschalten (Soft-Start):** Polaritätsprüfung kalt → Batterie-DC-Schalter EIN → Master-Batterie **`POWER / SW`** `2–3 s` drücken (`RUN` grün, `ALM` aus, `5–10 s` Vorladung abwarten) → Wechselrichter-Hauptschalter EIN → `~48 V` & `SoC %` im Display prüfen → Menüwerte kontrollieren (Abschnitt 5) → **PV-DC-Trenner** EIN → **`AC IN`** EIN → **`AC OUT`** EIN.
2. **Sicheres Abschalten (Exakt umgekehrt):** `AC OUT` AUS → `AC IN` AUS → PV-DC-Trenner AUS → Wechselrichter-Schalter AUS → Master-Batterie `POWER` `3 s` halten, dann Batterie-DC-MCCB AUS → **Mindestens 5 Minuten warten** (`< 5 VDC` nachmessen).

---

## 5. Empfohlene LCD-Inbetriebnahme-Einstellungen

**`ENTER`** (`3 s`) halten zum Öffnen (`UP`/`DOWN`, `ENTER`, `ESC`):

| Menü | Parameter | Empfohlener Wert (`GSL48-5.5K-20KWH`) | Bedeutung & GEMS-Zusammenspiel |
| :---: | :--- | :--- | :--- |
| **`01`** | **Ausgangspriorität** | **`SBU`** *(Solar → Batterie → Netz)* | Maximaler Eigenverbrauch; GEMS schaltet `0xE204` beim EPEX-Zwangsladen temporär auf `UTI (1)` und stellt `SBU (2)` wieder her. |
| **`02`** | **AC-Eingangsbereich** | **`UPS`** (`170–280 VAC`) | Schnelle Umschaltzeit (`~10 ms`) für Elektronik (`APL` nur bei Generatoren). |
| **`06`** | **Ladequellenpriorität** | **`CSO`** *(Solar zuerst)* | Normalerweise PV-Laden; GEMS schaltet `0xE20F` bei günstigen EPEX-Stunden auf `SNU (2)` (Hybrid) und beim Entladen auf `OSO (3)`. |
| **`07`** | **Max. Gesamtladestrom** | **`80 A`** *(bis `100 A`)* | Schonende ~`0,2 C` Laderate für 20 kWh 48 V (`~3,8 kW`). |
| **`08`** | **Batterietyp** | **`L15`** *(15S LiFePO4)* oder **`USE`** | **KRITISCH:** Entspricht `48VDC (Li-3.2VDC*15)` — niemals `L16` wählen! |
| **`09` / `11`** | **Boost- / Float-Spannung** *(bei `USE`)* | **`53,5 V`** Boost / **`52,5 V`** Float | Strikte 15S-Obergrenze (`3,57 V` / `3,50 V` je Zelle). |
| **`12` / `14`** | **Rückschaltung Netz / Cutoff** | **`46,5 V`** Netz / **`44,5 V`** Cutoff | Schützt 15S-Zellen vor Tiefentladung unter `2,97 V/Zelle`. |
| **`28`** | **Max. Netzladestrom (AC)** | **`40–60 A`** (`~2,0–2,9 kW`) | GEMS regelt `0xE205` (`0,1 A`-Schritte) dynamisch in EPEX-Ladefenstern. |
| **`30`** | **RS-485 Modbus-Adresse** | **`1`** (`9600 bps, 8N1`) | Standard-Slave-ID des GEMS-Treibers `gsl_energy_aio`. |
| **`32` / `33`** | **BMS-Kommunikation & Protokoll** | **`485`** oder **`CAN`** → **`GSL`** *(oder `PYL`)* | Aktiviert Closed-Loop-BMS (`SoC %`, Zelltemperatur & Stromgrenzen). |
| **`38`** | **AC-Ausgang** | **`230 V`** / **`50 Hz`** | Europäischer Netzstandard. |
| **`58`–`62`** | **BMS-SoC-Grenzen** | Alarm `15 %` • Cutoff **`10 %`** • Max **`100 %`** | Erhält ~18 kWh Nutzkapazität + ~2 kWh Notstromreserve. |

---

## 6. Einbindung & Betrieb in GRID-EMS (GEMS)

1. **Netzzähler zuerst anlegen** (`sml_usb_ir`, `austria_smartmeter_serial`, `p1_serial`, `eastron_sdm120_230` oder `chint_dtsu666`) unter **Einstellungen → Geräte**.
2. **`gsl_energy_aio` anlegen:** **Zertifizierten Installateurmodus 🔒** entsperren, **Experimentelle Treiber anzeigen** aktivieren und **`GSL Energy All-in-One Hybrid Inverter & LiFePO4 Storage (GSL48-5.5K)`** (`gsl_energy_aio`) mit `/dev/serial/by-id/usb-...` (`9600 8N1`) oder DTU-IP `:502`, **`Unit-ID = 1`**, **`Nennleistung = 5.5 kW`**, **`Batterie = Ja`**, **`Kapazität = 20.0 kWh`**, **`Abfrageintervall = 5 s`** hinzufügen und über **Debug** prüfen.
3. **GEMS-Strategien:** Im **Eco-Modus** lädt PV-Überschuss zuerst die 20 kWh Batterie und steuert danach **Raedian**-Wallbox (`6A–32A`) und Heizstab/Wärmepumpen-Relais. Bei dynamischen **EPEX-Spot-Tarifen** lädt GEMS den Speicher in den günstigsten Nachtstunden automatisch über `0xE204=1` / `0xE20F=2` / `0xE205` nach und kehrt vor teuren Spitzenstunden zu `SBU` zurück.

---

## 7. Wartung & Fehlerbehebung

| Fehlercode / Symptom | Wahrscheinliche Ursache | Behebung vor Ort |
| :--- | :--- | :--- |
| **Fehler `58` — BMS-Kommunikationsfehler** | BMS-Kabel im falschen Port, falsches Protokoll in Menü `33` oder DIPs unter Spannung verstellt | Alles AUS; Master-DIP=`1`, Slave=`2`, Master `BMS` → Wechselrichter `BMS`, Menü `32=485/CAN`, Menü `33=GSL`/`PYL`. |
| **Fehler `06` — Lade-Überspannung** | Falsches 16S-Profil (`L16`) für 15S-Speicher (`48V`) eingestellt | Sofort Menü `08 = L15` (oder `USE` Boost `≤ 53,8 V`, Float `≤ 52,5 V`) korrigieren. |
| **Fehler `01` / `04` — Batterie-Unterspannung** | Tiefentladung unter `44,5 V` | `AC IN` oder PV wiederherstellen; Menü `59 ≥ 10 %` und Menü `14 ≥ 44,5 V` prüfen. |
| **Fehler `09` — PV-Überspannung** | Kälte-`Voc` über `500 VDC` | PV-Trenner sofort AUS und String verkürzen (`Voc < 450 VDC` bei `-10 °C`). |
| **Fehler `13` / `14` — Überlast** | Verbraucher an `AC OUT` > `5,5 kW` | Großverbraucher von `AC OUT` trennen (EV-Wallboxen immer vor `AC IN` anschließen). |
| **GEMS `i/o timeout` auf RS-485** | `A+`/`B-` vertauscht, falsche Baudrate oder am BMS-Port angeschlossen | Externen RS-485/COM-Port nutzen; `9600 8N1`, Menü `30 = 1`, ggf. `A+`/`B-` tauschen und `GND` verbinden. |
