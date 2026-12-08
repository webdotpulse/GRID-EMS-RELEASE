# GEMS: Inbetriebnahme- & Verdrahtungshandbuch für Enerlution Hybrid-Wechselrichter & LiFePO4-Heimspeicher

> 🌐 **Sprache / Language / Taal / Langue:** [English](../enerlution_manual.md) | [Nederlands](../nl/enerlution_manual.md) | [Français](../fr/enerlution_manual.md) | **Deutsch**

Dieses umfassende Handbuch für **Elektrofachkräfte** und Hausbesitzer behandelt **beide Enerlution-Speicherarchitekturen** — **51,2 V Niedervolt-Parallel (`LFPWall-5000`, `LFPWall-10K-V2`, `Roller-16K`)** sowie **150–600 V Hochvolt-Stapelsysteme (`GroundHV-2500`, `GH02-5324` + PDU/BCU)** — einschließlich der physischen DC-Leistungsverkabelung, CAN-RJ45-Pinbelegung, DIP-Schalter-Adressierung bei Mehrfach-Batteriepaketen, Klemmenbelegung externer RS-485-Smart-Meter (`CHINT DTSU666` / `DDSU666` / `Eastron SDM630`), exakter Inbetriebnahmeparameter in der **Enerlution App** sowie der optimalen Konfiguration in **GRID-EMS (GEMS)**.

> [!TIP]
> **Druckbares Praxishandbuch herunterladen (PDF):**
> - 📕 **[Enerlution Hybrid- & Batteriespeicher-Handbuch (PDF)](../../manuals/de/gems-enerlution-manual-de.pdf)**
> - 💻 **[Interaktiver Enerlution Web-Leitfaden](../../manuals/de/enerlution.html)**
> - 🛠️ **[GEMS Dokumentationsportal](../../manuals/de/index.html)**

---

## 1. Enerlution LV- vs. HV-Ökosystem & Kompatibilitätsmatrix

Im Gegensatz zu Herstellern mit nur einer Speicherarchitektur fertigt **Enerlution** zwei unterschiedliche Spannungsklassen. Prüfen Sie vor der Verdrahtung unbedingt, ob Ihr Batteriemodell exakt zur Spannungsklasse Ihres Hybrid-Wechselrichters passt:

> [!CAUTION]
> **KRITISCHE SPANNUNGSTRENNUNG — Niemals LV (51,2 V) und HV (150–600 V) miteinander verbinden!**
> - **Architektur A — 51,2 V Niedervolt (`LFPWall-5000`, `LFPWall-10K-V2`, `Roller-16K`):** Mehrfach-Batteriepakete dürfen **ausschließlich parallel auf 51,2 V** verschaltet werden (`P+` an `P+`, `P-` an `P-`). Nur an 48 V / 51,2 V Niedervolt-Hybrid-Wechselrichter anschließen (`Enerlution HY / L3–L6 LV` oder kompatible 48 V LV-Wechselrichter wie `Solis -L`). **Niemals** LV-Wand- oder Rollenspeicher in Reihe schalten!
> - **Architektur B — Hochvolt-Stapelsystem (`GroundHV-2500`, `GH02-5324` + PDU/BCU):** Die Batteriemodule werden **unterhalb einer dedizierten Hochvolt-PDU-/BCU-Steuereinheit in Reihe gestapelt** (`ca. 153 V – 500+ Vdc`). Nur an dreiphasige Hochvolt-Hybrid-Wechselrichter anschließen (`Enerlution HYTH-5K..12K` / `L5–L12 HV`). Halten Sie den HV-Servicetrennschalter (*Manual Service Disconnect*, MSD) und den PDU-Leistungsschalter während der Montage unbedingt auf **AUS (OFF)** und tragen Sie HV-isolierte Schutzhandschuhe!

### 1.1 Batterie- & Wechselrichter-Dimensionierungsmatrix

| Enerlution Batteriemodell | Spannungsklasse | Nenndaten & Kapazität | Max. Lade-/Entladestrom | Passender Wechselrichter & externer DC-Schutz |
| :--- | :--- | :--- | :--- | :--- |
| **`LFPWall-5000`** (Wand-LiFePO4) | **51,2 V LV Parallel** | `51,2 Vdc` • `102 Ah` • **`5,22 kWh`** | `40 A` Laden / `75 A` Entladen | `Enerlution HY / L3–L6 LV` • `25 mm²` • **125 A** 2P DC-MCCB |
| **`LFPWall-10K-V2`** (Wand-Speicher) | **51,2 V LV Parallel** | `51,2 Vdc` • `204 Ah` • **`10,44 kWh`** | `90 A` Laden / `140 A` Entladen | `Enerlution HY / L3–L6 LV` • `35 mm²` • **160–200 A** 2P DC-MCCB |
| **`Roller-16K`** (Mobiler Bodenspeicher) | **51,2 V LV Parallel** | `51,2 Vdc` • `314 Ah` • **`16,08 kWh`** | `0,5 C` (ca. `150 A` / 7,6 kW) | `Enerlution HY / L5–L6 LV` • `35–50 mm²` • **200 A** 2P DC-MCCB |
| **`GroundHV-2500 + PDU`** (HV-Turm) | **HV-Reihenstapel** | `51,2 V / 2,5 kWh` je Modul • **`7,5–20+ kWh`** (3–8 Module) | ca. `25–50 A` HV-DC (`5–12 kW`) | `Enerlution HYTH-5K..12K` (3P HV) • `6–10 mm²` (1000 V) über PDU-Schalter |
| **`GH02-5324 + BCU`** (Großer HV-Turm) | **HV-Reihenstapel** | Modularer HV-Stapel • **`15,0–42,0 kWh`** | ca. `50 A` HV-DC (`10–15+ kW`) | `Enerlution HYTH-8K..12K` (3P HV) • `6–10 mm²` (1000 V) über BCU-Schalter |

---

## 2. Schritt-für-Schritt-Verdrahtung von Heimspeicher & Smart Meter

Führen Sie sämtliche Leistungs-, Erdungs-, DIP-Schalter-, CAN- und RS-485-Smart-Meter-Verdrahtungen ausschließlich bei vollständig **ausgeschaltetem (OFF)** AC-Leitungsschutzschalter, PV-DC-Trennschalter, externem DC-MCCB / HV-PDU-Schalter und allen Batterieschaltern durch.

### 2.1 Architektur A — Verdrahtung von 51,2 V LV-Parallelpaketen (`LFPWall` & `Roller`)

1. **Externer, nicht polarisierter 2-poliger DC-MCCB:** Installieren Sie einen nicht polarisierten 2-poligen DC-Leistungsschalter (MCCB) oder `gBat`-DC-Sicherungslasttrennschalter (`≥ 80 Vdc`; `100–125 A` für `LFPWall-5000`, `160–200 A` für `LFPWall-10K-V2` oder `Roller-16K`) zwischen Batteriebank und den Wechselrichter-Anschlüssen `BAT+ / BAT-`. Verwenden Sie niemals polarisierte AC-Sicherungsautomaten in bidirektionalen DC-Batterieleitungen.
2. **2 bis 3 parallele Pakete — Diagonale Anschlussregel (Überkreuz-Abgriff):** Verbinden Sie `P+` mit `P+` und `P-` mit `P-` zwischen den Paketen mit exakt gleich langen Leitungen. Schließen Sie die Hauptleitung **`BAT+`** zum Wechselrichter an **Paket 1 (Master) `P+`** an und die Hauptleitung **`BAT-`** diagonal an **`P-` des LETZTEN Pakets**, damit die Schleifenimpedanz über alle Pakete ausgeglichen bleibt.
3. **Ab 4 parallelen Paketen — Kupfer-DC-Sammelschiene (Busbar):** Führen Sie exakt gleich lange, einzeln abgesicherte `25–35 mm²`-Stichleitungen von jedem Speicher auf verzinnte Kupfer-DC-Sammelschienen (`250–400 A`) und von dort `35–50 mm²`-Hauptleitungen über den DC-MCCB zum Wechselrichter.
4. **Schutzleiter (`⏚ PE`):** Verbinden Sie jeden `⏚`-M6-Erdungsbolzen der Batteriegehäuse mit `≥ 6 mm²` grün-gelbem Kupferleiter mit der PE-Schiene des Wechselrichters.

### 2.2 Architektur B — Verdrahtung von Hochvolt-Türmen (`GroundHV-2500` / `GH02-5324` + PDU/BCU)

1. **Stapeln & Kippsicherung:** Richten Sie den Stahlsockel waagerecht an einer tragfähigen Wand aus. Stapeln Sie die HV-Batteriemodule vertikal (mindestens `3–4 × GroundHV-2500`-Module = `ca. 153–204 Vdc`, um die Startspannung des `HYTH` zu überschreiten), verschrauben Sie die seitlichen Verriegelungslaschen zwischen jeder Ebene und setzen Sie die **PDU-/BCU-Hochvolt-Steuereinheit** oben auf.
2. **HV-DC-Stecker & Sicherheitsverriegelung:** Vergewissern Sie sich, dass der PDU-HV-Schalter auf **AUS (OFF)** steht und der orangefarbene **Manual Service Disconnect (MSD)** abgezogen ist. Führen Sie doppelt isolierte `6–10 mm²`-HV-Leitungen (`1000 Vdc`) von den berührungssicheren PDU-Buchsen `HV+ / HV-` zu den Klemmen `BAT+ / BAT-` des `HYTH`-Wechselrichters, bis die Verriegelungsringe hörbar einrasten, und verbinden Sie die `⏚ PE`-Bolzen von Sockel und PDU mit der Erdungsschiene des Wechselrichters.

### 2.3 BMS-CAN-RJ45-Pinbelegung & parallele DIP-Schalter-Adressierung

Die geschlossene BMS-Kommunikation (*Closed-Loop* für `SOC %`, `SOH %`, Packspannung, temperaturabhängiges Derating und dynamische Stromlimits) erfolgt per **CAN-Bus** vom **`CAN`-Port der Master-Batterie bzw. PDU** zum **`BMS / CAN`-Port** des Enerlution-Wechselrichters:

| RJ45-Pin | Standard T568B-Farbe | Enerlution Master / PDU `CAN`-Port | Wechselrichter `BMS / CAN`-Port | Funktion |
| :---: | :--- | :--- | :--- | :--- |
| **Pins 1 & 2** | Weiß-Orange / Orange | RS485-B / RS485-A (optional) | RS485-B / RS485-A | Im CAN-Modus ungenutzt |
| **Pins 3 & 6** | Weiß-Grün / Grün | Signal `GND` | Signal `GND` | Bezugsmasse |
| **Pin 4** | **Blau** | **`CAN-H` (CAN High)** | **`CAN-H` (CAN High)** | **Zwingend: CAN-H** |
| **Pin 5** | **Weiß-Blau** | **`CAN-L` (CAN Low)** | **`CAN-L` (CAN Low)** | **Zwingend: CAN-L** |
| **Pins 7 & 8** | Weiß-Braun / Braun | Reserviert / Schirm-GND | Reserviert / Schirm-GND | Werkskabel-Beschriftung beachten |

- **Parallele LV-Verbindung zwischen Paketen & DIP-Schalter (spannungslos einstellen):**
  - Verbinden Sie die Pakete per CAT5e/CAT6-Patchkabel in Reihe: **Master Paket 1 `Link Out / RS485-B`** → **Slave Paket 2 `Link In / RS485-A`** → **Slave Paket 3 `Link In`**. Lassen Sie den `CAN`-Port an allen Slave-Paketen unbelegt.
  - Stellen Sie die binären `ADD`-DIP-Schalter **strikt im ausgeschalteten Zustand** ein: Einzelpaket = `0000` (oder `Adresse 1` gemäß beiliegendem BMS-Datenblatt); Mehrfach-Verbund = **Master Paket 1: `ON OFF OFF OFF` (Adr. 1)**, **Slave Paket 2: `OFF ON OFF OFF` (Adr. 2)**, **Slave Paket 3: `ON ON OFF OFF` (Adr. 3)**, **Slave Paket 4: `OFF OFF ON OFF` (Adr. 4)**.
  - *Hinweis zur markenübergreifenden LV-Kombination:* Wird ein 51,2 V Enerlution `LFPWall`-/ `Roller`-Speicher mit einem kompatiblen 48 V LV-Wechselrichter wie **Solis (`-L`)** kombiniert, prüfen Sie, dass das BMS-CAN-Protokoll über Pins 4 & 5 auf `Pylon / Solis CAN` steht, und binden Sie den Wechselrichter in GEMS über das Solis-Template ein.

### 2.4 Klemmen externer RS-485-Smart-Meter (`9600 bps, 8N1`, Adresse `1`)

| Smart-Meter-Modell | Zähler `RS485-A (+)` | Zähler `RS485-B (-)` | Bus-Konfiguration |
| :--- | :--- | :--- | :--- |
| **`CHINT DTSU666`** (3-phasig) | Klemme **`24`** | Klemme **`25`** | Adresse `1` • `9600 8N1` |
| **`CHINT DDSU666`** (1-phasig) | Klemme **`5`** | Klemme **`6`** | Adresse `1` • `9600 8N1` |
| **`Eastron SDM630-Modbus V2`** | Klemme **`A / 485A`** | Klemme **`B / 485B`** | Adresse `1` • `9600 8N1` |

Montieren Sie alle Stromwandler (CT-Klemmen) unmittelbar nach dem Zähler des Messstellenbetreibers (vor sämtlichen Hausverbrauchern, Wallboxen sowie PV-/Speicher-Sicherungen), wobei die Pfeile in Richtung **Netz → Haus/Last** zeigen müssen.

### 2.5 Verbindliche Soft-Start-Einschalt- & Abschaltreihenfolge

1. **Einschalten:** DC-Polarität im spannungslosen Zustand mit dem Voltmeter prüfen → 2-poligen LV-DC-MCCB schließen (bzw. HV-MSD-Stecker einsetzen und PDU-HV-Schalter schließen), solange das BMS im Ruhezustand ist → **`POWER / SW`-Taste an Master/PDU `2–3 s` gedrückt halten**, damit interne Vorladewiderstände den DC-Zwischenkreis des Wechselrichters sanft aufladen (`RUN` grün, `ALM` aus) → PV-DC-Trennschalter **EIN (ON)** → AC-Netz-Leitungsschutzschalter **EIN (ON)**.
2. **Abschalten (umgekehrte Reihenfolge):** AC-Netz-Leitungsschutzschalter **AUS** → PV-DC-Schalter **AUS** → `POWER`-Taste an Master/PDU 3 s gedrückt halten, um das BMS abzuschalten → DC-MCCB / PDU-Schalter **AUS** (vor dem Berühren von HV-Klemmen mindestens 5 Minuten warten).

---

## 3. Erforderliche Inbetriebnahme-Einstellungen in der Enerlution App

Verbinden Sie sich lokal per Bluetooth oder über den Enerlution WLAN-/LAN-Kommunikationsstick (schalten Sie mobile Daten vorübergehend AUS, wenn Sie dem lokalen WLAN-AP des Sticks beitreten), melden Sie sich als **Installateur (Installer)** an, binden Sie den Logger mit einer **DHCP-Reservierung im Router** an kabelgebundenes Ethernet-LAN oder 2,4-GHz-WLAN an und setzen Sie folgende Parameter:

| Parameter in der Enerlution App | Erforderliche Einstellung | Technischer Grund |
| :--- | :--- | :--- |
| **Batterietyp & Protokoll** | **`Lithium-Ion (CAN)`** *(Enerlution / Pylon-Profil)* | Aktiviert die geschlossene BMS-Telemetrie (`SOC %`, `SOH %`, Packspannung/-strom & Temperaturlimits). Prüfen Sie, dass *Battery State* `1–5` (`Standby / Charging / Discharging`) anzeigt, niemals `7 Offline`. |
| **EMS-Betriebsmodus** | **`Self-Consumption` (Eigenverbrauch)** | Weist den Wechselrichter an, PV-Überschüsse autonom im Heimspeicher einzuspeichern und zur Deckung von Hauslasten sowie Abendspitzen zu entladen. |
| **Minimaler / Reserve-SOC** | **`10 %`** *(`15–20 %` mit EPS-Notstrom)* | Schont die LiFePO4-Lebensdauer (90 % DoD) und hält Ersatzstromkapazität an `EPS / Backup` bereit. **Max Charge SOC = 100 %** belassen. |
| **Externes Smart Meter** | **`Enable` → `CHINT DTSU666` oder `SDM630`** | Ermöglicht eine subsekundenschnelle Regelung hinter dem Hausanschluss (`Adresse 1`, `9600 8N1`) und stellt die Live-Zählerleistung (`30110`) für GEMS bereit. |
| **Wirkleistungs-/Einspeisebegrenzung** | **`Disabled / Unlimited (0)`** | **Entscheidend!** Lässt normale Netzeinspeisung und ggf. Grünstromzertifikate unbegrenzt, während GEMS bei negativen Börsenstrompreisen dynamisch **1-Watt-genaue Abregelungslimits** (`40400` / `40441`) schreiben kann. |
| **Modbus TCP & RS-485** | **Port `502` • Slave-ID `1` • `9600 8N1`** | Entspricht den Standardwerten des GEMS-Treibers `enerlution_inverter` über LAN/WLAN (`:502`) oder direktes USB-RS485. |

---

## 4. Einbindung & Optimierung von Enerlution in GEMS

1. **Haupt-Stromzähler zuerst einbinden:** Fügen Sie Ihren digitalen Hauptzähler (`p1_serial` oder `sml_usb_ir` bzw. Modbus-Zähler) unter **Einstellungen → Geräte** (bei entsperrtem **Zertifizierten Installateurmodus** 🔒) hinzu, um abrechnungsgenaue 3-Phasen-Ströme und Spitzenlastüberwachung zu gewährleisten.
2. **`enerlution_inverter` automatisch erkennen oder manuell anlegen:**
   - GEMS erkennt Enerlution-MAC-OUIs (`70:B3:D5` und `E4:5F:01`) sowie ASCII-Identifikationsregister (`30010–30033`) automatisch unter **Scanner → Subnetz scannen**; alternativ manuell hinzufügen über **Einstellungen → Geräte → + Gerät hinzufügen → Wechselrichter / Solar → `Enerlution Hybrid Inverter`** (`enerlution_inverter`).
   - Konfigurieren Sie **Endpunkt** (reservierte statische IPv4 auf `Port = 502` oder `/dev/serial/by-id/...` mit `9600 8N1`), **`Modbus ID = 1`**, exakte AC-Nennleistung **`Rated Power (kW)`** (`3.6`..`12.0`), **`Allow Curtailment = Aktiviert`**, **`Poll Interval = 3s`** (LAN/RS-485) oder **`5s`** (WLAN), exakte **Phasenverdrahtung (`Phase Wiring`)**, **`Grid Meter Connected?`** (*Aktiviert*, falls DTSU/SDM angeschlossen) sowie **`Battery Connected? = Aktiviert`** mit der exakten Gesamtkapazität **`Battery Capacity (kWh)`**.
3. **Regionale Strategie & Koordination mit RAEDIAN-Wallboxen (`Einstellungen → Strategie`):**
   - **Flandern (`Flanders Mode`):** Setzen Sie `Capacity Peak Limit = 2,5 kW` (oder historischen Spitzenwert), `Buffer = 200 W` und hinterlegen Sie ggf. den Wert von **Grünstromzertifikaten (GSC)** (`€/MWh`), sodass die Netzeinspeisung bis `-GSC/1000 €/kWh` aktiv bleibt. Die `Self-Consumption`-Regelschleife von Enerlution kappt Haushaltsspitzen per Batterieentladung, während GEMS die Wallbox rechtzeitig drosselt, bevor ein 15-Minuten-Limit überschritten wird.
   - **Niederlande (`Netherlands Mode`):** Aktivieren Sie `Active Inverter Curtailment` (`0,00 €/kWh`). Tagsüber füllt PV zuerst den Enerlution-Heimspeicher, versorgt danach die **RAEDIAN**-Wallbox (`6 A–32 A`) sowie thermische Relais und regelt den Enerlution-Wechselrichter bei vollem Speicher und negativen Börsenstrompreisen in **1-Watt-Schritten** sauber auf `0 W` Netzeinspeisung ab.
   - **Harmonie beim PV-Überschussladen mit RAEDIAN:** Betreiben Sie **RAEDIAN NEO / NEX / Gemini**-Wallboxen im Modus `PV Only (Solar)` oder `Eco`. Da Enerlution den ersten PV-Überschuss hinter dem Zähler direkt im Heimspeicher aufnimmt, wartet GEMS automatisch, bis die verbleibende Netzeinspeisung Ihre EV-Startschwelle übersteigt – ein unerwünschtes Hin-und-Her-Entladen zwischen Heimspeicher und Fahrzeug entfällt.

---

## 5. Schnelle Fehlerbehebungs-Matrix

| Symptom | Wahrscheinliche Ursache | Behebung vor Ort |
| :--- | :--- | :--- |
| **Battery State zeigt `Offline (7)` oder `Fault (6)`** | CAN-Kabel steckt im `Link/RS485`-Port, falsches BMS-Protokoll oder DIP-Schalter im laufenden Betrieb verstellt | Alle Module ausschalten (OFF), binäre `ADD`-DIP-Schalter korrekt einstellen, RJ45 (`Pin 4 CAN-H`, `Pin 5 CAN-L`) von Master/PDU `CAN` an Wechselrichter `BMS` anschließen und `Lithium-Ion (CAN)` in der Enerlution App wählen. |
| **HV-Wechselrichter `HYTH` erkennt `GroundHV-2500` nicht** | Zu wenige HV-Module in Reihe, MSD-Stecker offen oder PDU-HV-Schalter AUS | Mindestanzahl an HV-Modulen installieren (`≥ 3–4`), orangefarbenen MSD-Stecker verriegeln, PDU-HV-Schalter schließen und anschließend PDU-`POWER` 2–3 s gedrückt halten. |
| **PV-Leistung bei positiven Börsenstrompreisen begrenzt** | Statische Nulleinspeisung in der Enerlution App noch aktiv oder falsche `Rated Power (kW)` in GEMS | In der Enerlution App `Active Power / Export Control = Disabled / Unlimited` setzen und exakte AC-Nennleistung (kW) auf der GEMS-Gerätekarte prüfen. |
| **Heimspeicher lädt aus dem AC-Netz, wenn Hauslast steigt** | `DTSU666`-/`SDM630`-CT-Klemmen verkehrt herum oder Phasen-/RS-485-Adern vertauscht | CT-Pfeile in Richtung **Netz → Haus/Last** ausrichten und `DTSU666`-Klemmen `24 (A+)` & `25 (B-)` prüfen. |
