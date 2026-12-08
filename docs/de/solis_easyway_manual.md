# GEMS: Inbetriebnahme- & Verdrahtungshandbuch für Solis Retrofit- / Hybrid-Wechselrichter & Easyway 5200 (`UNIV5200`) Heimspeicher

> 🌐 **Sprache / Language / Taal / Langue:** [English](../solis_easyway_manual.md) | [Nederlands](../nl/solis_easyway_manual.md) | [Français](../fr/solis_easyway_manual.md) | **Deutsch**

Dieses umfassende Handbuch für **Elektrofachkräfte** und Hausbesitzer behandelt die **physische DC-Leistungsverkabelung, diagonale bzw. Sammelschienen-Symmetrierung bei Parallelschaltung, CAN-RJ45-Pinbelegung sowie binäre `ADD`-DIP-Schalter** zwischen dem **Easyway 5200 Heimspeicher (`UNIV5200`, 51,2 V 102 Ah LiFePO4)** und **Solis Niedervolt-Retrofit-/Hybrid-Wechselrichtern**, Verdrahtung und Konfiguration der Smart Meter **Eastron `SDM72D-M` & `SDM630-M`**, alle exakten Inbetriebnahmeparameter in der **SolisCloud App** sowie bewährte Optimierungseinstellungen in **GRID-EMS (GEMS)**.

> [!TIP]
> **Druckbares Praxishandbuch herunterladen (PDF):**
> - 📕 **[Solis Retrofit / Hybrid & Easyway UNIV5200 Handbuch (PDF)](../../manuals/de/gems-solis-easyway-manual-de.pdf)**
> - 💻 **[Interaktiver Solis & Easyway Web-Leitfaden](../../manuals/de/solis.html)**
> - 🛠️ **[GEMS Dokumentationsportal](../../manuals/de/index.html)**

---

## 1. Spannungsgrenzen, kompatible Solis-Wechselrichter & Dimensionierung

Der **Easyway 5200 (`UNIV5200`)** ist ein **51,2 V nominal (48-V-Klasse) Niedervolt-LiFePO4-Batteriepaket** (`102 Ah`, `5,22 kWh` brutto / ca. `4,70 kWh` nutzbar bei 90 % DoD, `44,8–57,6 Vdc`, `IP20` passive Innenraumkühlung, erweiterbar auf bis zu **16 parallele Pakete = 83,52 kWh**).

> [!CAUTION]
> **KRITISCHE SPANNUNGSKOMPATIBILITÄT:**
> - **Schalten Sie Easyway `UNIV5200`-Pakete NIEMALS in Reihe!** Mehrfach-Batterieverbünde (2 bis 16 Module) müssen **ausschließlich parallel auf 51,2 V** verdrahtet werden (`P+` an `P+`, `P-` an `P-`).
> - **Schließen Sie `UNIV5200`-Batterien NIEMALS an Hochvolt-(`-H`)-Wechselrichter von Solis an** (wie `S6-EH3P(5-20)K-H` oder `RHI-3P-HVES`, die `160–600 Vdc` erwarten). Prüfen Sie auf dem Solis-Typenschild stets das Niedervolt-Kürzel **`-L`** bzw. **`48ES / 48V`**!

### 1.1 Kompatible Solis-LV-Modelle, Paketdimensionierung & DC-Absicherung

Für jedes `UNIV5200`-Paket werden **`50 A` Dauer-Lade-/Entladestrom (ca. `2,56 kW` pro Modul)** empfohlen (max. `100 A`). Wird nur ein einzelnes `UNIV5200`-Paket an einem Solis-Wechselrichter ab 5 kW betrieben, begrenzt das BMS die Dauerleistung sicher auf ca. 2,56 kW. Die Installation von **2+ parallelen Paketen (`10,44 kWh+`, `100 A+`)** schaltet die volle Dauerleistung ab 5 kW für Spitzenlastkappung und Börsenstrompreis-Laden frei:

| Solis-LV-Wechselrichterserie | Architektur & GEMS-Template | Max. Batteriestrom | Empfohlener `UNIV5200`-Verbund | DC-Hauptkabel & externer DC-MCCB |
| :--- | :--- | :--- | :--- | :--- |
| **`Solis RAI-3K-48ES-5G`** (3,0 kW 1P) | AC-gekoppeltes Retrofit (`solis_retrofit`) | `60 A` (ca. 3,0 kW) | **1 – 3× `UNIV5200`** (`5,22 – 15,66 kWh`) | `25 mm²` Kupfer • **100 A** DC-MCCB |
| **`Solis S6-EA1P(3.6–6)K-L`** (1P) | AC-gekoppeltes Retrofit (`solis_retrofit`) | `75 A – 125 A` | **2 – 4× `UNIV5200`** (`10,44 – 20,88 kWh`) | `35 mm²` Kupfer • **125 A – 160 A** DC-MCCB |
| **`Solis S5-EH1P(3–6)K-L`** (1P) | PV + Speicher Hybrid (`solis_hybrid`) | `62,5 A – 100 A` | **2 – 4× `UNIV5200`** *(1× begrenzt auf ca. 2,56 kW)* | `25 – 35 mm²` Kupfer • **125 A** DC-MCCB |
| **`Solis S6-EH1P(3–8)K-L-PLUS / PRO`** | PV + Speicher Hybrid (`solis_hybrid`) | `70 A – 190 A` | **2 – 6× `UNIV5200`** *(≥ 3× für 8 kW dauerhaft)* | `35 – 50 mm²` Kupfer • **160 A – 250 A** DC-MCCB |
| **`Solis S6-EH3P(5–10)K-L` / `NV-YD-L`** | 3-phasiger LV-Hybrid (`solis_hybrid`) | `120 A – 290 A` | **3 – 8× `UNIV5200`** *(über Kupfer-DC-Sammelschiene)* | `50 – 70 mm²` Kupfer • **200 A – 300 A** DC-MCCB |

---

## 2. Schritt-für-Schritt-Verdrahtung: Easyway `UNIV5200` an Solis-Wechselrichter

Führen Sie sämtliche Leistungs-, Erdungs-, DIP-Schalter- und Kommunikationsverdrahtungen ausschließlich bei **ausgeschaltetem (OFF)** Solis-AC-Leitungsschutzschalter, PV-DC-Trennschalter, externem DC-MCCB und allen `UNIV5200`-Paketschaltern durch.

### 2.1 DC-Leistungsverkabelung, externer DC-Schalter & Parallelsymmetrierung

1. **Externer, nicht polarisierter 2-poliger DC-MCCB / Sicherungstrennschalter:**
   - Installieren Sie einen dedizierten **nicht polarisierten 2-poligen DC-Leistungsschalter (MCCB) oder NH00-`gBat`-DC-Sicherungslasttrennschalter** (Nennspannung `≥ 80 Vdc`, `100 A – 300 A` gemäß Abschnitt 1.1) zwischen Batteriebank und den Solis-Klemmen `BAT+` / `BAT-`. Verwenden Sie niemals polarisierte AC-Sicherungsautomaten in bidirektionalen Batteriestromkreisen.
2. **Einzelpaket (`1× UNIV5200` — 5,22 kWh):**
   - Verlegen Sie exakt gleich lange, feindrähtige flexible `25 mm²`- oder `35 mm²`-Kupferleitungen von `P+` (Rot) und `P-` (Schwarz) über den 2-poligen DC-MCCB an Solis `BAT+` und `BAT-`.
3. **2 bis 3 parallele Pakete — Diagonale Anschlussmethode (Überkreuz-Abgriff):**
   - Verbinden Sie `P+` mit `P+` und `P-` mit `P-` zwischen den Paketen mit exakt gleich langen Brückenkabeln.
   - Schließen Sie die Hauptleitung **`BAT+`** zum Solis-Wechselrichter an **Paket 1 (Master) `P+`** und die Hauptleitung **`BAT-`** zum Solis-Wechselrichter an **`P-` des LETZTEN Pakets** (Paket 2 oder Paket 3) an. Der diagonale Abgriff gleicht die Schleifenimpedanz über alle Module aus, sodass Paket 1 nicht überproportional belastet wird oder vorzeitig altert.
4. **4 bis 16 parallele Pakete — Verzinnte Kupfer-DC-Sammelschiene (Pflicht ab > 3 Paketen):**
   - Installieren Sie zugelassene **Plus- und Minus-Kupfer-DC-Sammelschienen** (`250 A – 400 A`). Führen Sie exakt gleich lange, einzeln abgesicherte `25 mm²`-Stichleitungen von jedem einzelnen `UNIV5200` (`P+` und `P-`) zu den Sammelschienen und anschließend `35 mm² – 70 mm²`-Hauptleitungen über den Haupt-DC-MCCB zum Solis-Wechselrichter.
5. **Steckverbindungen & Schutzleiter (`⏚ PE`):**
   - Stecken Sie **Amphenol SurLok Plus**-Steckverbinder auf, bis die Sicherheitsverriegelung hörbar einrastet, oder ziehen Sie hydraulisch verpresste `M6 / M8`-Sechskant-Rohrkabelschuhe sauber auf den metallischen Kontaktflächen mit `5–8 Nm` Drehmoment an.
   - Verbinden Sie jede Gehäuse-Erdungsklemme (`⏚`) der `UNIV5200`-Module sowie den Rackrahmen mit `≥ 6 mm²` grün-gelbem Kupfer-Schutzleiter mit der PE-Schiene des Solis-Wechselrichters.

### 2.2 BMS-CAN-RJ45-Pinbelegung (Master Paket 1 `CAN` ↔ Solis `BMS`-Port)

Die geschlossene Kommunikation (*Closed-Loop*) zwischen Paket 1 (Master) und dem Solis-Wechselrichter nutzt den **500 kbps CAN-Bus** über geschirmtes CAT5e/CAT6-Kabel:

| RJ45-Pin | Standard T568B-Farbe | Solis `BMS / CAN`-Port | Easyway `UNIV5200` `CAN`-Port | Empfohlene Belegung |
| :---: | :--- | :--- | :--- | :--- |
| **Pins 1 – 3** | Weiß-Orange / Orange / Weiß-Grün | NC / Enable GND / RS485-B | Reserviert / interner Bus | **Offen / nicht belegen** |
| **Pin 4** | **Blau** | **`CAN-H` (CAN High)** | **`CAN-H` (CAN High)** | **Verbinden: Pin 4 ↔ Pin 4** |
| **Pin 5** | **Weiß-Blau** | **`CAN-L` (CAN Low)** | **`CAN-L` (CAN Low)** | **Verbinden: Pin 5 ↔ Pin 5** |
| **Pins 6 – 8** | Grün / Weiß-Braun / Braun | RS485-A / **Pin 7: +12V Enable** | Reserviert / interner Bus | **Offen / nicht belegen** |

> [!IMPORTANT]
> **Bei selbst gecrimpten CAN-Patchkabeln nur Pins 4 & 5 belegen:** Solis gibt auf **Pin 7** `+12V Enable` und auf den **Pins 3 & 6** seiner `BMS`-Buchse RS-485-Signale aus. Durch Verwendung des mitgelieferten Wechselrichter-CAN-Kabels — oder eines geschirmten RJ45-Kabels, bei dem **ausschließlich Pin 4 (`CAN-H`) und Pin 5 (`CAN-L`)** aufgelegt sind — wird verhindert, dass `+12V` in reservierte BMS-Pins des Speichers zurückspeisen. *(Vergleichen Sie stets das beiliegende `UNIV5200`-Hardwareblatt Ihrer Charge.)*

### 2.3 Parallele Verbindungsleitungen & binäre `ADD`-DIP-Schaltertabelle

- **Verbindungskabel zwischen Paketen:** Verbinden Sie die Pakete mit normalen 1:1-CAT5e/CAT6-Patchkabeln in Reihe: **Paket 1 (Master) `RS485-B / Link Out`** → **Paket 2 (Slave 1) `RS485-A / Link In`**, Paket 2 Out → Paket 3 In usw. Lassen Sie den `CAN`-Port an allen Slave-Paketen frei — **nur Paket 1 (Master) wird mit dem Solis-Wechselrichter verbunden**.
- **Binäre `ADD`-DIP-Schalter (strikt im ausgeschalteten Zustand einstellen):** Von links nach rechts ablesen (`SW1`..`SW4`, wobei `ON = 1`, `OFF = 0`; bei 6-poligen DIP-Blöcken `SW5` & `SW6` auf `OFF` belassen, sofern das Datenblatt keinen Endwiderstand vorschreibt):

| `UNIV5200` Paketrolle | SW 1 | SW 2 | SW 3 | SW 4 | Binärcode | Anschlussrolle |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Einzelpaket oder Master (Paket 1)** | `OFF` | `OFF` | `OFF` | `OFF` | **`0000`** | `CAN` zu Solis `BMS` + `Link Out` zu Paket 2 |
| **Slave 1 (Paket 2 — 10,44 kWh)** | **`ON`** | `OFF` | `OFF` | `OFF` | `1000` | `Link In` von Paket 1, `Link Out` zu Paket 3 |
| **Slave 2 (Paket 3 — 15,66 kWh)** | `OFF` | **`ON`** | `OFF` | `OFF` | `0100` | `Link In` von Paket 2, `Link Out` zu Paket 4 |
| **Slave 3 (Paket 4 — 20,88 kWh)** | **`ON`** | **`ON`** | `OFF` | `OFF` | `1100` | `Link In` von Paket 3, `Link Out` zu Paket 5 |
| **Slave 4 (Paket 5 — 26,10 kWh)** | `OFF` | `OFF` | **`ON`** | `OFF` | `0010` | Parallel über Kupfer-DC-Sammelschiene |
| **Slave 5 (Paket 6 — 31,32 kWh)** | **`ON`** | `OFF` | **`ON`** | `OFF` | `1010` | Parallel über Kupfer-DC-Sammelschiene |
| **Slaves 6 – 15 (Pakete 7 – 16)** | `0/1` | `0/1` | `0/1` | `0/1` | `0110..1111` | Binärfolge fortsetzen (`0110`, `1110`, `0001` … `1111`) bis 83,52 kWh gesamt |

### 2.4 Verbindliche Soft-Start-Einschalt- & Abschaltreihenfolge

1. **Einschalten:**
   - DC-Polarität im spannungslosen Zustand mit einem Multimeter prüfen (alle Schalter AUS).
   - Einzelne `UNIV5200`-Paketschalter auf **EIN (ON)** stellen und externen **2-poligen DC-MCCB** schließen, solange die BMS-LEDs noch im Ruhezustand sind.
   - **`SW / POWER`-Taste an Paket 1 (Master) `2–3 Sekunden` gedrückt halten**, damit der interne BMS-Vorladewiderstand die DC-Zwischenkreiskondensatoren des Solis sanft auflädt (`RUN`-LED grün, `ALM`-LED rot aus; Slave-Pakete starten automatisch mit).
   - Solis-PV-DC-Trennschalter (Hybrid-Modelle) **EIN**, danach Solis-AC-Netz-Leitungsschutzschalter **EIN**.
2. **Abschalten (umgekehrte Reihenfolge):** AC-Netz-Leitungsschutzschalter **AUS** → PV-DC-Schalter **AUS** → Master-`SW`-Taste 3 s gedrückt halten, bis alle Pakete abschalten → Externen DC-MCCB **AUS**.

---

## 3. Anschluss & Konfiguration eines Eastron `SDM72D-M` oder `SDM630-M` Smart Meters

Die 4-TE-Hutschienen-Drehstromzähler von Eastron (bidirektional, Modbus RTU) — **`SDM72D-M`** (sowie aktualisierter **`SDM72D-M-2`**, Direktmessung bis `80 A / 100 A`) und **`SDM630-M`** (**`SDM630-Modbus V2/V3`** `80 A / 100 A` Direktmessung oder **`SDM630MCT`** mit externen Stromwandlern) — teilen sich die IEEE-754-`Float32`-Registerbelegung (`0x0000–0x004A`) und arbeiten nahtlos sowohl mit Solis-Wechselrichtern als auch mit GEMS zusammen.

### 3.1 Modellauswahl & Regel für dreiphasige Hausanschlüsse

- **`Eastron SDM630-M` (`SDM630-Modbus V2 / V3`):** Direktmessung bis `80 A / 100 A`. Unterstützt **`3P4W` (`3×400V+N`)**, belgisches **`3P3W` (`3×230V` Dreieck ohne N)** und **`1P2W` (`1×230V`)**. Offiziell unterstützt in Solis (`Eastron 3P` / `SDM630`) und GEMS (`eastron_sdm630`).
- **`Eastron SDM72D-M-2` (und `SDM72D-M`):** Direktmessung bis `80 A / 100 A`. **`SDM72D-M-2` (V2)** liefert vollständige Einzelphasen-Register (`V / I / W`) identisch zum `SDM630-M` und unterstützt `3P4W` / `3P3W`. *(Hinweis: Ältere V1-`SDM72D-M` benötigen zwingend einen Neutralleiter `3P4W` und bieten teils keine Einzelphasen-V/I-Register — bevorzugen Sie `SDM72D-M-2` oder `SDM630-M` für den Solis-`Meter`-Port und 3-phasiges dynamisches Lastmanagement.)*
- **`Eastron SDM630MCT`:** Variante mit externen Stromwandlern (`100A–600A / 5A` oder `mV`) für Zuleitungen `> 100 A` oder beengte Bestands-Zählerschränke, in denen die Hauptleitungen nicht aufgetrennt werden können.
- **1-phasiger Solis an einem 3-phasigen Hausanschluss:** Auch wenn ein 1-phasiger Solis-Wechselrichter (`RAI-3K-48ES-5G`, `S6-EA1P-L`, `S5-EH1P-L`, `S6-EH1P-L`) in einem 3-phasigen Gebäude verbaut wird, installieren Sie am Netzanschlusspunkt stets einen **3-phasigen `SDM630-M` oder `SDM72D-M-2`**, damit Netzbezug und Netzeinspeisung saldierend über `L1 + L2 + L3` erfasst werden.

### 3.2 Zwei unterstützte RS-485-Topologien (Single-Master-Busregel!)

> [!CAUTION]
> **Schließen Sie NIEMALS zwei Modbus-RTU-Master gleichzeitig an denselben Zähler an!** Verdrahten Sie niemals sowohl den Solis-`Meter`-Port ALS AUCH einen GEMS-USB-RS485-Adapter an dieselben `A+ / B-`-Klemmen eines einzigen `SDM72D-M` oder `SDM630-M` — Buskollisionen führen zu `Meter_Comm_FAIL`. Wählen Sie **Topologie 1** oder **Topologie 2**:

- **Topologie 1 (empfohlener Standard — Anschluss am Solis `Meter`-RJ45-Port):** Verdrahten Sie `SDM72D-M` / `SDM630-M` direkt am `Meter`-Port des Solis. Der Solis erreicht dadurch eine subsekundenschnelle Hardware-Eigenverbrauchsregelung (`Self-Use`) und leitet Live-Netzleistung (`33130–33131`) sowie 3-Phasen-Ströme/-Spannungen (`33251–33262`) an GEMS weiter, wenn `Grid Meter Connected? = Aktiviert` gesetzt ist. *(Ein separates USB-P1- oder optisches SML-IR-Kabel am Hauptzähler kann parallel an GEMS betrieben werden.)*
- **Topologie 2 (direkt an GEMS — Anlagen ohne P1-/IR-Zählerschnittstelle):** Verdrahten Sie einen dedizierten `SDM72D-M` / `SDM630-M` direkt per **USB-auf-RS485** (`/dev/serial/by-id/...`) oder **RS-485-Ethernet-Gateway** (`Port 502`) an GEMS mit dem Template `eastron_sdm72_x96` oder `eastron_sdm630`. *(Multi-Drop-Option: Hängen Sie den Zähler mit **Modbus-ID `2`** an denselben GEMS-USB-RS485-Bus wie Solis Option A mit **Modbus-ID `1`**, `9600 8N1`.)*

### 3.3 Elektrischer Anschluss: AC-Hauptklemmen, Stromwandler & RS-485-Pinbelegung

1. **Einbauort im Zählerschrank (entscheidend für AC-Retrofit & Hybrid):** Montieren Sie den Zähler **unmittelbar nach dem Zweirichtungszähler des Messstellenbetreibers / Haupt-FI**, strikt **vor (upstream)** sämtlichen Hausstromkreisen, Wärmepumpen, **RAEDIAN**-Wallboxen, bestehenden PV-String-Wechselrichtern und der Solis-AC-Sicherung, sodass die gesamte Netzeinspeisung durch den Zähler fließt.
2. **Direktmessung AC-Hauptklemmen (`SDM72D-M` / `SDM72D-M-2` & `SDM630-M`, bis 100 A):**
   - **Obere Rahmenklemmen (Netz-Eingang IN):** `1 = L1 IN`, `2 = L2 IN`, `3 = L3 IN`, `4 = N IN`
   - **Untere Rahmenklemmen (Haus / PV / Solis / Wallbox Ausgang OUT):** `5 = L1 OUT`, `6 = L2 OUT`, `7 = L3 OUT`, `8 = N OUT`
   - *Montagehinweise:* Kupferleiter `10–25 mm²` mit Aderendhülsen und `2,5–3,0 Nm` anziehen. Bei belgischem `3×230V` Dreieck (`3P3W`) mit `SDM630-M` / `SDM72D-M-2` die Klemmen `4 & 8` frei lassen. **Niemals Oben (IN) und Unten (OUT) vertauschen**, da sonst die Vorzeichen für Netzbezug und Netzeinspeisung invertiert sind!
3. **Wandlermessung `SDM630MCT`-Klemmen:** Spannungspfade mit `0,5 A–2 A` absichern und an `V1/V2/V3/VN` (`Klemmen 4, 3, 2, 1`) auflegen; Stromwandler `CT1 (20/19 S1/S2)`, `CT2 (18/17)`, `CT3 (16/15)` phasengleich zu `L1 / L2 / L3` mit korrekt ausgerichteten CT-Pfeilen anschließen.
4. **RS-485-Kommunikationsbelegung (geschirmte verdrillte Leitung `CAT5e/CAT6` oder `LiYCY`):**

| RS-485-Signal | Eastron `SDM72D-M` / `SDM630-M` Klemme | Topologie 1: Solis `Meter`-RJ45 (T568B) | Topologie 2: GEMS USB-RS485 / Gateway |
| :--- | :--- | :--- | :--- |
| **`RS485-A (+)`** | **`A` / `A+` / `485A`** *(Pin `10` am SDM630-V2 Direkt; Pin `14` am SDM630MCT; markiert `A` am SDM72D-M)* | **RJ45 Pin 1 (`Weiß-Orange`)** *(oder `MTR485A`)* | Adapter **`A+` / `D+` / `T/R+`** |
| **`RS485-B (-)`** | **`B` / `B-` / `485B`** *(Pin `9` am SDM630-V2 Direkt; Pin `13` am SDM630MCT; markiert `B` am SDM72D-M)* | **RJ45 Pin 2 (`Orange`)** *(oder `MTR485B`)* | Adapter **`B-` / `D-` / `T/R-`** |
| **Schirm / GND** | **`G` / `GND`** *(`+ / -` S0-Impulsklemmen ignorieren!)* | **RJ45 Pins 3 – 8 offen lassen** | Adapter **`GND`** (`120 Ω` ab > 30 m) |

### 3.4 Konfiguration: Zähler-LCD-Menü, SolisCloud App & GEMS

1. **Schritt 1 — Front-LCD des `SDM72D-M` / `SDM630-M` konfigurieren (Standardpasswort: `1000`):**
   - **`SDM630-M` entsperren:** Taste **`E`** `3 s` gedrückt halten, bis `PASS` (`0000`) erscheint → mit `U / P` **`1000`** eingeben (`E` wechselt die Stelle, `E` 3 s halten zum Bestätigen).
   - **`SDM72D-M` / `SDM72D-M-2` entsperren:** Fronttaste ca. `3 s` lang drücken bis zur Passwortabfrage → kurz drücken zum Hochzählen / lang drücken zum Stellenwechsel, **`1000`** eingeben und durch langen Druck ins Setup wechseln.
   - **Erforderliche Parameter setzen:**
     - **Modbus-Adresse (`Addr` / `Add`):** **`001`** *(oder `002` NUR bei Multi-Drop auf einem gemeinsamen GEMS-USB-RS485-Bus neben Solis ID `1`)*.
     - **Baudrate (`bAud` / `baud`):** **`9600`** (`9.6k`).
     - **Parität (`PrtY` / `Par`):** **`nO` / `none`** (`8N1` — prüfen, dass NICHT `Even` gewählt ist!).
     - **Netzsystem (`SYS` bei `SDM630-M` / `SDM72D-M-2`):** **`3P4`** (`3×400V+N`), **`3P3`** (belgisches `3×230V` Dreieck ohne N) oder **`1P2`** (`1×230V`).
     - **Wandlerverhältnis (`Ct`, nur `SDM630MCT`):** Passend zu den verbauten CTs (`100A/5A = 20`, `200A/5A = 40`).
   - Taste **`E`** gedrückt halten (bzw. beim `SDM72D-M` 10 s warten), um zur Live-`kW`-Anzeige zurückzukehren, und prüfen, ob das **Telefonhörer-Symbol (`📞`)** erscheint, sobald die RS-485-Abfrage startet!
2. **Schritt 2 — SolisCloud App konfigurieren (Topologie 1 — am Solis `Meter`-Port):**
   - Per Bluetooth verbinden (**Ich → Weitere Tools → Lokaler Betrieb / Local Operation**) als **Installateur**, **`Erweiterte Einstellungen → Storage Energy Set → Meter Set`** öffnen und setzen:
     - **Zählertyp (`Meter Type`):** **`Eastron 3P`** (oder **`SDM630`** — funktioniert für `SDM630-M` sowie `SDM72D-M` / `SDM72D-M-2`!).
     - **Einbauort (`Meter Placement`):** **`Meter in Grid`**.
   - Unter **`Information → Meter Info`** prüfen, dass kein `Meter_Comm_FAIL`-Alarm vorliegt und ein ~2 kW Wasserkocher-Test positiven Netzbezug anzeigt.
3. **Schritt 3 — In GEMS konfigurieren (`Einstellungen → Geräte`):**
   - **Topologie 1 (am Solis `Meter`-Port):** Aktivieren Sie **`Grid Meter Connected? = Aktiviert`** auf Ihrer Solis-Hybrid- oder Solis-Retrofit-Gerätekarte in GEMS (*keine* separate Eastron-Gerätekarte anlegen).
   - **Topologie 2 (direkt an GEMS):** Fügen Sie ein **Smart Meter** hinzu (oder nutzen Sie **Serielle / RS-485-Ports automatisch erkennen**) mit **`Eastron SDM72D / SMART X96 3-Phase Meter`** (`eastron_sdm72_x96`) oder **`Eastron SDM630 3-Phase Meter`** (`eastron_sdm630`), persistentem Pfad `/dev/serial/by-id/...` (`9600 None`) oder TCP `:502`, `Modbus ID = 1` (bzw. `2` am gemeinsamen Bus), `Poll Interval = 2s` und `Phase Wiring = L1-L2-L3`.

---

## 4. Solis mit GEMS verbinden (RS-485 vs. `S2-WL-ST` LAN-Stick)

- **Option A (Goldstandard — direktes USB-auf-RS485 oder industrielles RS-485-Ethernet-Gateway):**
  - Schließen Sie ein geschirmtes, verdrilltes Kabel (`9600 bps, 8N1`, Slave-ID `1`) an den dedizierten internen `RS485 / Modbus`-Port des Solis S6 an, sodass Ihr externer SolisCloud-Stick unangetastet bleibt.
  - Bei 4-poligen runden `COM`-Steckern (`S5` / `RAI` oder über RS-485-Splitter): **Pin 3 (Gelb) = `RS485A (+)`**, **Pin 4 (Blau) = `RS485B (-)`**, optional **Pin 2 (Schwarz) = `GND`**. **NIEMALS Pin 1 (`+5V` Rot)** an einen USB-RS485-Adapter anschließen!
  - Bietet eine extrem stabile lokale `2–3 s`-Regelung ohne WLAN-Latenz.
- **Option B (`S2-WL-ST` Dual-WLAN/LAN-Stick oder `DLS-L` LAN-Stick):**
  - Stecken Sie ein Ethernet-RJ45-Kabel in den `S2-WL-ST`, reservieren Sie eine statische DHCP-IPv4-Adresse im Router und verbinden Sie GEMS per Modbus TCP auf Port `502` (`5 s` Abfrageintervall, nur ein lokaler TCP-Master).
  - *Hinweis:* Einfache reine WLAN-Sticks vom Typ `S3-WiFi-ST` sind reine ausgehende Cloud-Logger und verwerfen stillschweigend alle lokalen Verbindungen auf Port `502` (`i/o timeout`, selbst wenn sie per DHCP/ARP im Router sichtbar sind). Bei `S2-WL-ST`-Sticks mit älterer Firmware (`< 100121cf` / `100141dx`) lassen Sie sich vom Solis-Support das Firmware-Update für lokales Modbus TCP aufspielen oder wählen Sie Option A (direktes RS-485).

---

## 5. Erforderliche Einstellungen in der SolisCloud App (lokale Bluetooth-Inbetriebnahme)

Stellen Sie sich mit aktiviertem Bluetooth neben den Wechselrichter, öffnen Sie **SolisCloud App → Ich → Weitere Tools → Lokaler Betrieb / Lokales Debugging → Mit Bluetooth verbinden**, melden Sie sich mit Ihrem **Solis-Installateurkonto** an und stellen Sie folgende Werte ein:

| SolisCloud-Menüpfad | Parameter | Erforderliche Einstellung | Technischer Grund |
| :--- | :--- | :--- | :--- |
| `Storage Energy Set -> Battery Select` | **Batterietyp / Modell** | **`Lithium Battery` → Modell: `Lithium Battery LV`** *(**NICHT** `PYLON LV` verwenden!)* | Stellt den 500 kbps CAN-Handshake über Pins 4 & 5 her. **Wichtig:** Easyway `UNIV5200` funktioniert **NICHT** mit `PYLON LV`. Prüfen Sie `Information -> BMS Info = Normal` mit Live-SOC % und Stromlimits! |
| `Battery Select` | **Overdischarge SOC (Tiefentladeschutz)** | **`10 %`** *(`15–20 %` bei genutztem Backup-Ausgang)* | Entspricht der 90 %-DoD-Spezifikation von Easyway und schützt die Zelllebensdauer. |
| `Battery Select` | **Forcecharge SOC (Zwangsladung)** | **`5 %`** *(mind. 5 % unter Overdischarge halten!)* | **Verhindert nächtliches Pendel-Netzladen!** Ein Abstand von 5 % unter `Overdischarge SOC` verhindert, dass 1 % nächtlicher Standby-Verbrauch eine Zwangs-AC-Nachladung auslöst. |
| `Battery Select` | **Max. Lade-/Entladestrom** | **`50 A × Paketanzahl`** *(begrenzt auf Wechselrichter-Max A)* | Gibt die volle Dauerleistung frei (`50 A` = 1 Paket, `100 A` = 2 Pakete, `150 A` = 3 Pakete). |
| `Storage Mode Select` | **Betriebsmodus (`Work Mode`)** | **`Self-Use = ON`** *(Alle TOU-Slots, Backup Reserve & Feed-in Priority = `OFF`)* | Sichert einen sauberen autonomen Eigenverbrauchs-Fallback ohne interne Timer-Konflikte mit GEMS (GEMS löscht beim Start zudem automatisch konfliktbehaftete `TOU`-, `Backup Reserve`- und `Feed-in Priority`-Bits, während `Off-Grid EPS` und `Wake-Up` erhalten bleiben). |
| `Storage Mode Select` | **Netzladen erlauben (`Allow Grid Charging`)** | **`Erlauben / Enable`** | Erteilt die Hardware-Freigabe für Day-Ahead-Börsenstrompreis-Laden und Winter-Fallback durch GEMS, ohne im normalen `Self-Use` spontan aus dem Netz zu laden. |
| `Meter Set` | **Zählertyp & Einbauort** | **`Eastron 3P` (`SDM630` / `SDM72D-M`) oder `Acrel`** • **`Meter in Grid`** | Ermöglicht präzise Phasen- und Netzaustauschmessung (`Adr. 001, 9600 8N1`). |
| `Export Power Set (Internal EPM)` | **Rückspeisebegrenzung (`Backflow Power Limit`)** | **`OFF (Unbegrenzt)`** *(sofern vom VNB nicht vorgegeben)* | Erlaubt rentable Netzeinspeisung (und ggf. Grünstromzertifikate), während GEMS bei negativen Börsenstrompreisen dynamisch abregelt. |
| `Communication` | **Modbus-Adresse & Baudrate** | **`Adresse = 1`** • **`9600 bps, 8N1`** | Entspricht der GEMS-Standard-Modbus-Adressierung. |

---

## 6. Einbindung von Solis Hybrid vs. Solis Retrofit in GEMS

Entsperren Sie den **Zertifizierten Installateurmodus** (Schloss-Symbol 🔒 unter **Einstellungen**):

1. **Primären Haupt-/Anlagenzähler einbinden:** Fügen Sie Ihren **P1 Serial Meter** (`p1_serial`) — bzw. Ihren deutschen optischen SML/D0-IR-Lesekopf (`sml_usb_ir`) oder den direkt an GEMS verdrahteten **Eastron `SDM72D-M` / `SDM630-M`** (`eastron_sdm72_x96` / `eastron_sdm630` gemäß Abschnitt 3 Topologie 2) — unter **Smart Meter** hinzu.
2. **Exaktes Solis-Template auswählen (`Einstellungen -> Geräte`):**
   - **Solis Hybrid (`S5-EH1P`, `S6-EH1P`, `S6-EH3P-L` mit DC-PV-Strings + `UNIV5200`):** Wählen Sie **Wechselrichter / Solar → `Solis S5/S6 Hybrid Inverter`** (`solis_hybrid`). Liest die reine DC-PV-Erzeugung getrennt von der AC-Ausgangsleistung und unterstützt aktive `0,1 %`-Solarabregelung (`Allow Curtailment = Aktiviert`).
   - **Solis AC-gekoppeltes Retrofit (`RAI-3K-48ES-5G`, `S6-EA1P-L` neben bestehendem PV-Wechselrichter):** Binden Sie zuerst Ihren bestehenden PV-Wechselrichter unter **Wechselrichter / Solar** (`Battery Connected? = Deaktiviert`) ein und anschließend den Solis Retrofit unter **Batterie → `Solis Retrofit Storage System`** (`solis_retrofit_battery`) — oder unter **Wechselrichter / Solar → `Solis Retrofit Inverter (AC Storage)`** (`solis_retrofit`) — mit **`Grid Meter Connected? = Aktiviert`**, sofern ein Eastron-/Acrel-Zähler bzw. CT direkt am Solis-`Meter`-Port angeschlossen ist und kein eigenständiger P1-Zähler an GEMS hängt.
3. **Wichtige Formularparameter:**
   - **Endpunkt:** Persistenter Pfad `/dev/serial/by-id/...` (`9600 8N1`) oder reservierte `S2-WL-ST`-IPv4 auf Port `502`, `Modbus ID = 1`.
   - **Nennleistung (`Rated Power`, kW):** Exakte AC-Typenschildleistung (`3.0`, `3.6`, `5.0`, `6.0`, `10.0`).
   - **Abfrageintervall (`Poll Interval`):** `2–3 s` (direktes RS-485 / Gateway) oder `5 s` (`S2-WL-ST`).
   - **Phasenverdrahtung (`Phase Wiring`):** Exakte Sicherungsphase (`L1`, `L2` oder `L3`) bei 1-phasigen Geräten an 3-phasigen Verteilungen oder `L1-L2-L3` beim `S6-EH3P-L` (bleibt `Auto / Default` gewählt, wendet GEMS automatisch eine sichere 1-phasige `230 V`-Hauptsicherungsskalierung an; die exakte Phasenzuordnung verhindert, dass unbeteiligte Phasen den Ladestrom drosseln).
   - **Netzzähler verbunden? (`Grid Meter Connected?`):** *Aktiviert*, wenn ein Eastron `SDM72D-M`, `SDM630-M` oder Acrel am Solis-`Meter`-Port verdrahtet ist; andernfalls *Deaktiviert*.
   - **Batterie verbunden? & Kapazität (kWh):** *Aktiviert* + installierte Gesamtkapazität `UNIV5200` in kWh (`5.2` bei 1×, `10.4` bei 2×, `15.7` bei 3×, `20.9` bei 4×).
4. **Automatische Prüfung von Firmware, Modell & BMS-Profil:** Sobald **`● Online`**, liest GEMS automatisch das erkannte **Solis-Hardwaremodell**, die **Seriennummer**, die **DSP-/HMI-Firmwareversion** (z. B. `4C0050 (DSP 50 / HMI 4C)`) sowie das eingestellte **BMS-Batterieprofil** (z. B. `Lithium Battery LV` vs. `PYLON_LV`) aus und zeigt diese direkt auf der Karte `Einstellungen -> Verbundene Geräte`, unter **Debug** sowie unter **Verbundene Modbus- & Netzwerk-Hardware** in **GRID-EMS-SERVER** an — ein falsch eingestelltes `PYLON_LV` fällt somit lokal wie auch aus der Ferne sofort auf.

---

## 7. Optimale GEMS-Strategie & Wallbox-Koordination

1. **Solarprognose & Hausanschlussschutz (`Einstellungen -> Strategie`):** Aktivieren Sie **Open-Meteo Solarprognose**, tragen Sie den exakten Nennstrom der Hausanschlusssicherung (`25 A / 32 A / 40 A`) sowie das Netzsystem (`1×230V`, `3×400V` oder `3×230V Dreieck`) ein und belassen Sie `Meter Offline Fallback = 0 A`.
2. **Regionalmodus:**
   - **Flandern (`Flanders Mode`):** `Capacity Peak Limit = 2,5 kW`, `Peak Shaving Buffer = 150–200 W` und ggf. Wert von **Grünstromzertifikaten (GSC)** (`€/MWh`) eintragen, damit förderberechtigte Bestands-PV-Anlagen niemals vorzeitig abgeregelt werden.
   - **Niederlande (`Netherlands Mode`):** `Active Inverter Curtailment` (Schwelle `0,00 €/kWh`) aktivieren, um Easyway-Speicher + E-Auto-Ladung zu priorisieren und negative Einspeisekosten zu vermeiden.
3. **`UNIV5200`-Arbitrage, Flash-Schutz & Winterbetrieb:**
   - `Ladestrategie-Modus` = **`Dynamic 24h Forecast`**
   - `Batterie-Verschleißkosten` = **`0,04 €/kWh`** *(schützt vor unrentablem Mikro-Zyklisieren)*
   - `Winter- / Schwachlicht-Netzladungs-Fallback` = **`Aktiviert`** (`Auslöser 25 %` → `Ziel 65 %` in den `2–3 günstigsten Stunden`)
   - *Flash-schonende Regelung:* GEMS steuert Solis ausschließlich über flüchtige RAM-Remote-Control-Register mit 60-Sekunden-Watchdog-Keepalive — keinerlei Verschleiß des nichtflüchtigen Flash-Speichers!
4. **Koordination mit Wallboxen (z. B. RAEDIAN) & Schutz vor Spitzenlast-Netzladung:** Sobald GEMS das Netz-Laden des Elektroautos (`Now` oder zeit-/preisgesteuertes `Eco`) an Ihrer **RAEDIAN**-Wallbox regelt — oder eine unangeforderte Netzladung des Wechselrichters bei `≥ 10 %` SOC außerhalb erlaubter Niedrigtarif-Fenster erkennt — überschreibt GEMS dies automatisch per P1-lastgeführter Entladung oder aktiviert ein aktives `0 W`-Remote-Control-Halten (`43135=1, 43136=0, 43129=0`; BMS-Tiefentladeschutz `< 10 %` SOC bleibt erhalten), sodass der Solis weder den Heimspeicher ins Auto entleert noch teuren Spitzenstrom aus dem Netz zieht. Für nicht gesteuerte externe Verbraucher können Sie zudem unter **Benutzerdefinierte Batteriekosten-Regeln** eine **`Hold (Idle / No Export)`**-Regel für Ihr Nachtfenster (z. B. `01:00 – 05:00`) anlegen, um 100 % Ihrer `UNIV5200`-Reserve für den Morgen zu bewahren!
