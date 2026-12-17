# GEMS: GSL Energy All-in-One Hybride Omvormer & LiFePO4 Opslagunit (`GSL48-5.5K-20KWH`) Bekabelings-, Configuratie- & Gebruikshandleiding

> 🌐 **Language / Taal / Langue / Sprache:** [English](../gsl_energy_manual.md) | **Nederlands** | [Français](../fr/gsl_energy_manual.md) | [Deutsch](../de/gsl_energy_manual.md)

Deze volledige installateurs- en gebruikershandleiding behandelt de **GSL Energy All-in-One Hybride Omvormer & LiFePO4 Opslagunit** (*Optical-Lithium-Storage Integrated Machine*, model **`GSL48-5.5K-20KWH`** — 5,5 kW eenfasige hybride omvormer + geïntegreerde 48 VDC / 20 kWh LiFePO4-batterijopslag, en verwante `GSL-ESS` / `GSL-AIO` / `GSL-H` systemen). Ze bevat exacte technische specificaties, **15S vs. 16S LiFePO4 spanningsbeveiliging**, stap-voor-stap AC / PV / DC / PE / RS-485 / CAN-bekabeling, de verplichte opstart- en uitschakelvolgorde, LCD-menu-instellingen, **GRID-EMS (GEMS)** koppeling (`gsl_energy_aio`), dagelijks gebruik en foutcode-oplossing.

> [!TIP]
> **Documentatie & Webgids Links:**
> - 📕 **[GSL Energy All-in-One Handleiding (Printklare HTML / PDF)](../../manuals/nl/gems-gsl-energy-manual-nl.html)**
> - 💻 **[Interactieve GSL Energy Webgids](../../manuals/nl/gsl-energy.html)**
> - 🛠️ **[GEMS Documentatie Hub](../../manuals/nl/index.html)**

---

## 1. Hardware-overzicht & Exacte Typeplaat-specificaties (`GSL48-5.5K-20KWH`)

De **`GSL48-5.5K-20KWH`** combineert een 5,5 kW eenfasige hybride omvormer/lader en een modulaire 20 kWh LiFePO4-batterijbank in één geïntegreerde staande behuizing.

| Parameter | Specificatie `GSL48-5.5K-20KWH` | Technische Opmerking voor Installateur |
| :--- | :--- | :--- |
| **Productbenaming** | Optical-Lithium-Storage Integrated Machine | All-in-one eenfasige hybride omvormer + LiFePO4-opslagkast |
| **Modelnummer** | **`GSL48-5.5K-20KWH`** | Controleer altijd het typeplaatje vóór dimensionering van zekeringen & kabels |
| **Nominaal AC-uitgangsvermogen** | **`5,5 kW`** (`5.500 W` continu) | Eenfasige zuivere sinus, `220 VAC` / `230 VAC` instelbaar, `50/60 Hz` |
| **AC-net / Generatoringang** | **`170–280 VAC`**, `50/60 Hz` | Eenfasig L + N + PE; ondersteunt smal (`UPS`) of breed (`APL`) ingangsbereik |
| **PV MPPT-spanningsbereik** | **`120–450 VDC`** *(Max PV Voc `500 VDC`)* | Dimensioneer string-Voc strikt onder `450 VDC` bij koudste omgevingstemperatuur (`-10 °C`) |
| **Batterijchemie & Cellen** | **LiFePO4 — `48 VDC` (`Li-3,2 VDC × 15`, 15S)** | **KRITIEK:** 15-cellige (`48,0 V` nominaal) architectuur — **NIET** 16S (`51,2 V`)! |
| **Geïntegreerde Opslagcapaciteit** | **`20 kWh`** (`200 Ah` nominaal / dubbele gestapelde modules) | Ca. 18 kWh bruikbaar bij 90% DoD (`10%` reserve-SoC) |
| **Externe EMS-interface** | **RS-485 Modbus RTU (`9600 bps, 8N1`, Unit-ID `1`)** | Directe USB-naar-RS485 naar GEMS of Modbus TCP (`Poort 502`) via RS-485 Ethernet DTU |
| **Interne BMS-interface** | **CAN / RS-485** (`GSL` / `PYL` / `PACE`-protocol) | Closed-loop SoC %, spanning, stroom & thermische celbewaking |
| **GEMS Driver-template** | **`gsl_energy_aio`** *(Experimenteel — Actieve Batterijsturing)* | Primair SRNE V1.7 (`0x0100`/`0x0212`/`0xE204`) + automatische GSL-H Deye-1P fallback |

> [!CAUTION]
> **KRITIEKE 15S (`48,0 V`) vs. 16S (`51,2 V`) BATTERIJSPANNINGSWAAK!**
> Het typeplaatje van de `GSL48-5.5K-20KWH` vermeldt expliciet **`48VDC (Li-3.2VDC*15)`** (15 cellen in serie).
> - Kies **NOOIT** een 16-cellig (`L16` / `51,2 V`) profiel met `57,6–58,4 V` laadspanning op een 15S-batterijpakket — dit zet `3,84–3,89 V/cel` op de cellen, triggert direct BMS-overspanningsbeveiliging of beschadigt de cellen!
> - Gebruik steeds closed-loop BMS-communicatie (`GSL` / `PYL` / `L15`) of stel strikte **15S-spanningsgrenzen** in: Bulk/Absorptie **`53,2–54,0 V`** (`3,55–3,60 V/cel`), Float **`52,5 V`** (`3,50 V/cel`), Uitschakelspanning **`44,0–45,0 V`** (`2,93–3,00 V/cel`).

---

## 2. Voorbereiding, Vrije Ruimte & Beveiligingsdimensionering

1. **Opstellingsruimte:** Plaats binnen in een droge, geventileerde technische ruimte (`0 °C` tot `40 °C` optimaal; laad LiFePO4 nooit onder `0 °C`). Houd minstens **`300 mm`** vrije ruimte boven en **`200 mm`** links/rechts vrij voor de ventilatoren.
2. **Vloerbelasting:** Een 20 kWh all-in-one LiFePO4-kast weegt **`180–230 kg`**. Plaats op een vlakke betonnen of draagkrachtige vloer en monteer meegeleverde muurankers.
3. **Verplichte Externe Beveiligingen (AREI / NEN 1010):**
   - **AC-ingang (`AC IN`):** `32 A` C-karakteristiek 2-polige automaat (`L + N`) + `30 mA` aardlekschakelaar Type A (of Type B volgens lokale norm), bekabeld in **`6 mm²`** koper (`4 mm²` enkel bij korte lengte `< 10 m`).
   - **AC-uitgang (`AC OUT / EPS`):** Aparte `32 A` automaat + `30 mA` differentieel voor een gescheiden noodstroom-/verbruikersbord (`6 mm²`). Verbind `AC OUT` **NOOIT** terug parallel met `AC IN`!
   - **PV-zonne-ingang:** Niet-gepolariseerde 2-polige DC-lastscheider **`≥ 500–600 VDC / 25 A`** + **Type II DC-overspanningsbeveiliging (SPD)**, met **`4–6 mm²`** dubbelgeïsoleerde solarkabel (`EN 50618`).
   - **Batterij DC-beveiliging:** Controleer of de geïntegreerde niet-gepolariseerde 2P DC-automaat (`125–150 A`) op **UIT** staat vóór bekabeling. Bij externe uitbreiding: gelijke lengtes **`35–50 mm²`** via `150–200 A` 2P DC-MCCB.
   - **Aarding (`⏚ PE`):** Verbind de aardingsbout van de kast direct met de hoofdaardingsklem via **`≥ 6 mm²`** (`10 mm²` bij SPD-koppeling) geel/groen koper.

---

## 3. Stap-voor-stap Bekabelingshandleiding

> [!WARNING]
> **SPANNINGSLOOS WERKEN:** Zet AC-netautomaat, AC-lastautomaat, PV DC-scheider, batterij DC-automaat en alle batterijschakelaars op **UIT**. Meet met een CAT III multimeter `0 V` vóór aanraking.

### 3.1 Vermogensbekabeling
1. **Aarding (`PE`):** Sluit de behuizingsaarding altijd als eerste aan (en als laatste los).
2. **Batterijmodules (indien intern modulair/gestapeld):**
   - Houd alle batterijschakelaars **UIT**.
   - Stel de binaire `ADD` DIP-switches **spanningsloos** in: **Master Module 1 = Adres `1`** (`ON OFF OFF OFF`), **Slave Module 2 = Adres `2`** (`OFF ON OFF OFF`).
   - Verbind de parallelle DC-vermogensbruggen (`P+` op `P+`, `P-` op `P-`, aanhaalmoment `8–10 N·m`) en verbind **Module 1 `RS485-Link`** → **Module 2 `RS485-Link`** met de RJ45-patchkabel.
   - Verbind de **`BMS (CAN / RS485)`**-poort van Master Module 1 met de interne **`BMS`**-poort van de omvormer.
3. **PV-zonnestring (`120–450 VDC` MPPT):**
   - Meet de openklemspanning (`Voc`) en polariteit (`PV+`/`PV-`) met een DC-multimeter. Zorg dat koud-gecorrigeerde `Voc` strikt onder `480 VDC` blijft (absoluut max `500 VDC`).
   - Voorbeeld: 9–10 × 450 Wp panelen (`Voc ≈ 39,5 V` @ 25 °C) = `355–395 V` → `~400–442 V` @ `-10 °C` (veilig binnen `120–450 V` MPPT).
4. **AC-ingang (`AC IN`) & Noodstroomuitgang (`AC OUT`):**
   - Sluit `L` (Bruin), `N` (Blauw) en `PE` (Geel/Groen) vanaf de `32 A` voedingsautomaat aan op **`AC IN`**.
   - Sluit kritische verbruikers vanaf **`AC OUT`** aan op het gescheiden EPS-onderbord. (Laat EV-laadpalen altijd vóór `AC IN` aan de netzijde!).

### 3.2 Communicatiebekabeling: Intern BMS & Extern GEMS RS-485 Modbus

| Poort / Bus | Fysieke Connector | Pin- / Klembezetting | Parameters & Functie |
| :--- | :--- | :--- | :--- |
| **Interne BMS-link** *(Master Batterij → Omvormer `BMS`)* | RJ45 (Meegeleverde BMS-kabel) | **CAN:** Pin `4` = `CAN-H`, Pin `5` = `CAN-L`<br>**RS-485:** Pin `1`/`8` = `B-`, Pin `2`/`7` = `A+` *(controleer kabellabel)* | Closed-loop BMS-telemetrie (`SoC %`, `V`, `I`, temperatuur- & stroomlimieten, `GSL`/`PYL`) |
| **Externe EMS-poort** *(Omvormer `RS485 / WiFi COM` → GEMS)* | RJ45 of 2-pins schroefklem | **`RS485-A (+)`** → USB-RS485 **`A / D+`**<br>**`RS485-B (-)`** → USB-RS485 **`B / D-`**<br>**`GND`** → USB-RS485 **`GND`** *(indien aanwezig)* | **Modbus RTU**, **`9600 bps, 8N1`**, **Slave-ID `1`** (afgeschermde twisted pair, `120 Ω` afsluitweerstand bij lange kabellengtes) |
| **Optionele Modbus TCP Gateway** *(RS-485 → LAN DTU)* | Bedraad Ethernet RJ45 (DHCP-reservatie) | Transparante Modbus TCP Server op **`Poort 502`**, Unit-ID `1` | Aanbevolen wanneer de GEMS-controller > 15 m verderop in het LAN staat |

> [!IMPORTANT]
> **Deel de interne BMS-bus nooit met externe Modbus-polling:** Sluit de GEMS USB-RS485-adapter (of Ethernet DTU) uitsluitend aan op de **externe monitoring / RS-485 / Wi-Fi COM-poort** — nooit op de interne batterij-naar-omvormer BMS-kabel!

---

## 4. Verplichte Soft-Start Opstart- & Uitschakelvolgorde

### 4.1 Opstartvolgorde
1. **Laatste koude controle:** Controleer DC-polariteit (`BAT+`/`BAT-` en `PV+`/`PV-`) en dat `AC IN` en `AC OUT` volledig gescheiden zijn.
2. **Batterij eerst inschakelen:** Sluit de interne batterij DC-automaat (`125–150 A`), houd daarna de **`POWER / SW`**-knop op de Master-batterij `2–3 s` ingedrukt tot `RUN` groen oplicht (`ALM` blijft uit). Wacht `5–10 s` voor zachte voorlading van de DC-bus.
3. **Omvormerschakelaar AAN:** Zet de hoofdschakelaar van de omvormer op **AAN**. Controleer dat het LCD-scherm `~48 V` en een geldige BMS **`SoC %`** toont (geen fout `58`).
4. **Menu-instellingen controleren (Sectie 5):** Controleer `Battery Type = L15 / BMS`, `230 VAC`, `50 Hz` en `Modbus ID = 1` alvorens PV/AC in te schakelen.
5. **PV DC-scheider AAN:** Schakel de externe PV-lastscheider in en controleer PV-spanning (`120–450 VDC`) en opwekking op het scherm.
6. **AC-netautomaat AAN, daarna AC-lastautomaat AAN:** Schakel eerst **`AC IN`** in (wacht op `230 V / 50 Hz` synchronisatie) en daarna **`AC OUT`**.

### 4.2 Veilige Uitschakelvolgorde (Strikt Omgekeerd)
1. **`AC OUT`**-lastautomaat **UIT**.
2. **`AC IN`**-netautomaat **UIT**.
3. Externe **PV DC-scheider** **UIT**.
4. Omvormer-hoofdschakelaar **UIT**.
5. Houd Master-batterij **`POWER`** (`3 s`) ingedrukt (BMS in slaapstand) en zet de batterij **DC-MCCB** op **UIT**.
6. Wacht **minstens 5 minuten** om interne condensatoren te ontladen en meet `< 5 VDC` vóór onderhoud.

---

## 5. LCD-Inbedrijfstellingsmenu & Aanbevolen Parameters

Houd **`ENTER`** (`3 s`) ingedrukt om het instellingenmenu te openen (`UP`/`DOWN` om te kiezen, `ENTER` om te bevestigen, `ESC` om te verlaten).

| Menu-item | Parameter | Aanbevolen Waarde (`GSL48-5.5K-20KWH`) | Doel & GEMS-samenwerking |
| :---: | :--- | :--- | :--- |
| **`01`** | **Uitgangsprioriteit** | **`SBU`** *(Solar → Battery → Utility)* | Maximaliseert eigenverbruik & batterijontlading. GEMS schakelt `0xE204` automatisch naar `UTI (1)` bij goedkoop/negatief EPEX-laden en herstelt `SBU (2)`. |
| **`02`** | **AC-ingangsbereik** | **`UPS`** (`170–280 VAC`) | Snelle omschakeling (`~10 ms`) voor huishoud- en IT-apparatuur (`APL` enkel voor generatoren). |
| **`06`** | **Laadbronprioriteit** | **`CSO`** *(Zon eerst)* | Laadt standaard op zonne-energie; GEMS schakelt `0xE20F` naar `SNU (2)` (Hybride PV+Net) bij goedkope EPEX-uren en `OSO (3)` bij ontladen. |
| **`07`** | **Max. Totale Laadstroom** | **`80 A`** *(tot `100 A`)* | Veilige ~`0,2 C` laadsnelheid voor 20 kWh (`~400 Ah`) 48V LiFePO4 (`~3,8 kW`). |
| **`08`** | **Batterijtype** | **`L15`** *(15S LiFePO4)* of **`USE`** | **KRITIEK:** Komt overeen met `48VDC (Li-3.2VDC*15)` op het typeplaatje! Kies nooit `L16`. |
| **`09` / `11`** | **Boost- / Float-spanning** *(bij `USE`)* | **`53,5 V`** Boost / **`52,5 V`** Float | Strikte 15S-limiet (`3,57 V` / `3,50 V` per cel). Automatisch geregeld door BMS bij actieve `GSL`/`PYL`-koppeling. |
| **`12` / `14`** | **Terug naar Net / Cutoff** *(bij `USE`)* | **`46,5 V`** Net / **`44,5 V`** Cutoff | Beschermt 15S LiFePO4-cellen tegen diepontlading onder `2,97 V/cel`. |
| **`28`** | **Max. Netlaadstroom (AC)** | **`40–60 A`** (`~2,0–2,9 kW`) | Basisplafond voor AC-laden; GEMS regelt `0xE205` (`0,1 A` stappen) tijdens EPEX-laadvensters binnen de hoofdzekering. |
| **`30`** | **RS-485 Modbus-adres** | **`1`** (`9600 bps, 8N1`) | Standaard Slave-ID van `gsl_energy_aio` in GEMS. |
| **`32` / `33`** | **BMS-communicatie & Protocol** | **`485`** of **`CAN`** → **`GSL`** *(of `PYL`)* | Activeert closed-loop BMS (`SoC %`, celtemp, stroomgrenzen). Bevestig vast BMS-icoon op LCD. |
| **`38`** | **AC-uitgangsspanning / Frequentie** | **`230 V`** / **`50 Hz`** | Europese netstandaard. |
| **`58`–`62`** | **BMS SoC-drempels** | Alarm `15%` • Cutoff **`10%`** • Vol **`100%`** | Behoudt 90% bruikbare capaciteit (~18 kWh) en ~2 kWh noodstroomreserve. |

---

## 6. Toevoegen & Gebruiken in GRID-EMS (GEMS)

1. **Voeg eerst uw digitale netmeter toe:** Koppel uw P1-meter (`p1_serial` / `p1_network`) of DIN-rail meter (`eastron_sdm120_230` / `chint_dtsu666`) onder **Instellingen → Toestellen** voor exacte netto-uitwisseling en Vlaamse kwartierpiekmeting.
2. **Voeg `gsl_energy_aio` toe:**
   - Ontgrendel **Gecertificeerde Installateursmodus 🔒** en schakel **Experimentele Drivers Tonen** in.
   - Kies **+ Toestel Toevoegen → Omvormer / Zonne-energie → `GSL Energy All-in-One Hybrid Inverter & LiFePO4 Storage (GSL48-5.5K)`** (`gsl_energy_aio`).
   - Vul in: **Seriële poort** (`/dev/serial/by-id/usb-...`, `9600 8N1`) of **DTU IPv4 + Poort `502`**, **`Modbus ID = 1`**, **`Nominaal Vermogen = 5.5 kW`**, **`Batterij gekoppeld = Aan`**, **`Batterijcapaciteit = 20.0 kWh`**, **`Poll-interval = 5 s`**.
   - Klik op **Debug** om live PV-watt, `~48 V` batterijspanning, `SoC %`, belasting en `~230 V` netspanning te verifiëren.
3. **Optimale GEMS-strategieën (`Instellingen → Strategie`):**
   - **Eco / Zelfverbruik:** Overdag vult zonne-energie eerst de 20 kWh batterij, daarna stuurt GEMS overschot naar uw **Raedian** EV-laadpaal (`6A–32A`) en slimme relais.
   - **EPEX Day-Ahead Arbitrage:** In de winter of bij negatieve/goedkope nachturen laadt GEMS de 20 kWh batterij automatisch op via `ChargeBattery()` (`0xE204=1`, `0xE20F=2`, `0xE205=doelstroom`) en keert vóór dure piekuren automatisch terug naar `SBU`.
   - **Vlaams Capaciteitstarief Peak Shaving:** Stel `Capaciteitspiek-limiet` (`2,5–3,5 kW`) en `Buffer = 200 W` in; GEMS houdt de batterij in ontlaadprioriteit (`0xE204=2`, `0xE20F=3`) en regelt EV-laden terug vóór een kwartierpiek wordt overschreden.

---

## 7. Onderhoud & Foutcode-oplossing

| Foutcode / Symptoom | Waarschijnlijke Oorzaak | Oplossing in het Veld |
| :--- | :--- | :--- |
| **Fout `58` — BMS-communicatiefout** | BMS-kabel in verkeerde poort, fout protocol in Menu `33` of DIP-switches gewijzigd terwijl AAN | Schakel alles UIT; stel Master DIP=`1`, Slave=`2` in; verbind Master `BMS` → Omvormer `BMS`; stel Menu `32=485/CAN` en Menu `33=GSL` (of `PYL`) in. |
| **Fout `06` — Laad-overspanning** | Verkeerd 16S (`L16`) profiel gekozen op een 15S (`48V`) batterijpakket | Corrigeer direct Menu `08 = L15` (of `USE` met Boost `≤ 53,8 V`, Float `≤ 52,5 V`). |
| **Fout `01` / `04` — Batterij-onderspanning** | Batterij onder `44,5 V` ontladen na langdurige uitval | Herstel `AC IN`-netvoeding of PV; controleer Menu `59 ≥ 10%` en Menu `14 ≥ 44,5 V`. |
| **Fout `09` — PV-overspanning** | Koude string-`Voc` boven `500 VDC` | Zet PV-scheider direct UIT en herverdeel de zonnepanelen zodat `Voc < 450 VDC` bij `-10 °C`. |
| **Fout `13` / `14` — Overbelasting** | Verbruikers op `AC OUT` overschrijden `5,5 kW` | Verwijder zware verbruikers van `AC OUT` (houd EV-laadpalen altijd aan de netzijde vóór `AC IN`). |
| **GEMS `i/o timeout` op RS-485** | `A+`/`B-` gewisseld, foute baudrate of aangesloten op interne BMS-poort | Gebruik de externe RS-485/COM-poort; controleer `9600 8N1`, Menu `30 = 1`, wissel eventueel `A+`/`B-` en sluit `GND` aan. |
