# GEMS: GSL Energy All-in-One Hybrid Inverter & LiFePO4 Storage Unit (`GSL48-5.5K-20KWH`) Wiring, Configuration & Operations Manual

> 🌐 **Language / Taal / Langue / Sprache:** **English** | [Nederlands](nl/gsl_energy_manual.md) | [Français](fr/gsl_energy_manual.md) | [Deutsch](de/gsl_energy_manual.md)

This comprehensive installer and owner manual covers the **GSL Energy All-in-One Hybrid Inverter & LiFePO4 Storage Unit** (*Optical-Lithium-Storage Integrated Machine*, model **`GSL48-5.5K-20KWH`** — 5.5 kW single-phase hybrid inverter + integrated 48 VDC / 20 kWh LiFePO4 battery storage, as well as related `GSL-ESS` / `GSL-AIO` / `GSL-H` systems). It provides exact electrical specifications, **15S vs. 16S LiFePO4 battery safety guardrails**, step-by-step AC / PV / DC / PE / RS-485 / CAN wiring, mandatory soft-start power-up and shutdown procedures, front LCD commissioning menu values, **GRID-EMS (GEMS)** onboarding (`gsl_energy_aio`), daily operation modes, and fault-code troubleshooting.

> [!TIP]
> **Documentation & Web Guide Links:**
> - 📕 **[GSL Energy All-in-One Manual (Print-Ready HTML / PDF)](../manuals/gems-gsl-energy-manual.html)**
> - 💻 **[Interactive GSL Energy Web Guide](../manuals/gsl-energy.html)**
> - 🛠️ **[GEMS Documentation Hub](../manuals/index.html)**

---

## 1. Hardware Overview & Exact `GSL48-5.5K-20KWH` Nameplate Specifications

The **`GSL48-5.5K-20KWH`** integrates a 5.5 kW single-phase hybrid solar inverter/charger and a 20 kWh modular Lithium Iron Phosphate (LiFePO4) battery bank inside one floor-standing enclosure.

| Parameter | `GSL48-5.5K-20KWH` Specification | Installer Engineering Note |
| :--- | :--- | :--- |
| **Product Designation** | Optical-Lithium-Storage Integrated Machine | All-in-one single-phase hybrid inverter + LiFePO4 storage cabinet |
| **Model Identifier** | **`GSL48-5.5K-20KWH`** | Verify exact nameplate rating before sizing breakers & cabling |
| **Rated AC Output Power** | **`5.5 kW`** (`5,500 W` continuous) | Single-phase pure sine wave, `220 VAC` / `230 VAC` configurable, `50/60 Hz` |
| **AC Grid / Generator Input** | **`170–280 VAC`**, `50/60 Hz` | Single-phase L + N + PE; supports narrow (`UPS`) or wide (`APL`) input window |
| **PV MPPT Operating Range** | **`120–450 VDC`** *(Max PV Voc `500 VDC`)* | Size solar string Voc strictly below `450 VDC` at coldest site temperature (`-10 °C`) |
| **Battery Chemistry & Cells** | **LiFePO4 — `48 VDC` (`Li-3.2 VDC × 15`, 15S)** | **CRITICAL:** 15-cell (`48.0 V` nominal) architecture — **NOT** 16S (`51.2 V`)! |
| **Integrated Storage Energy** | **`20 kWh`** (`200 Ah` nominal / dual stacked modules) | Up to ~18 kWh usable at 90% DoD (`10%` reserve SoC) |
| **External EMS Interface** | **RS-485 Modbus RTU (`9600 bps, 8N1`, Unit ID `1`)** | Direct USB-to-RS485 to GEMS controller or Modbus TCP (`Port 502`) via RS-485 Ethernet DTU |
| **Internal BMS Interface** | **CAN / RS-485** (`GSL` / `PYL` / `PACE` protocol) | Closed-loop SoC %, voltage, current & cell thermal protection |
| **GEMS Driver Template** | **`gsl_energy_aio`** *(Experimental — Active Battery Control)* | SRNE V1.7 primary protocol (`0x0100`/`0x0212`/`0xE204`) + automatic GSL-H Deye-1P fallback |

> [!CAUTION]
> **CRITICAL 15S (`48.0 V`) vs. 16S (`51.2 V`) BATTERY VOLTAGE GUARDRAIL!**
> The `GSL48-5.5K-20KWH` nameplate explicitly specifies **`48VDC (Li-3.2VDC*15)`** (15 cells in series).
> - **NEVER** select a 16-cell (`L16` / `51.2 V`) profile with `57.6–58.4 V` bulk charging on a 15S pack — doing so applies `3.84–3.89 V/cell`, immediately triggering BMS overvoltage trips or damaging cells!
> - Always verify closed-loop BMS communication (`GSL` / `PYL` / `L15`) or apply strict **15S voltage limits**: Bulk/Absorption **`53.2–54.0 V`** (`3.55–3.60 V/cell`), Float **`52.5 V`** (`3.50 V/cell`), Low-DC Cut-off **`44.0–45.0 V`** (`2.93–3.00 V/cell`).

---

## 2. Site Preparation, Clearances & Electrical Protection Sizing

1. **Mounting Environment:** Install indoors in a dry, well-ventilated technical room (`0 °C` to `40 °C` optimal for LiFePO4 charging; never charge LiFePO4 below `0 °C`). Maintain at least **`300 mm`** clearance on top and **`200 mm`** on left/right sides so intake/exhaust cooling fans operate unobstructed.
2. **Floor Load Capacity:** A 20 kWh all-in-one LiFePO4 cabinet weighs **`180–230 kg`**. Place on a level concrete or structurally rated floor and anchor anti-tip wall brackets if provided.
3. **Mandatory External Protection Devices:**
   - **AC Input (`GRID IN`):** `32 A` C-curve 2-pole MCB (`L + N`) + `30 mA` Type A (or Type B per local electrical code) RCD, wired in **`6 mm²`** copper (`4 mm²` acceptable only for short runs `< 10 m`).
   - **AC Output (`LOAD / EPS OUT`):** Dedicated `32 A` MCB + `30 mA` RCD feeding an isolated critical-load sub-panel (`6 mm²` copper). **NEVER** connect `AC OUT` in parallel back onto `AC IN` — doing so causes catastrophic backfeed damage!
   - **PV Solar DC Input:** Non-polarized 2-pole DC isolator rated **`≥ 500–600 VDC / 25 A`** + **Type II DC Surge Protection Device (SPD)**, wired with **`4–6 mm²`** UV-resistant double-insulated solar cable (`EN 50618 / H1Z2Z2-K`).
   - **Internal / External Battery DC Protection:** Verify the integrated DC breaker (`125–150 A` non-polarized 2P DC MCCB) is **OFF** prior to wiring. If connecting external expansion packs, use identical-length **`35–50 mm²`** flexible copper leads via a `150–200 A` non-polarized DC MCCB.
   - **Protective Earth (`⏚ PE`):** Bond the cabinet's dedicated `⏚` earth stud directly to the main building equipotential bonding bar using **`≥ 6 mm²`** (or `10 mm²` where lightning SPD is bonded) green/yellow copper conductor.

---

## 3. Step-by-Step Wiring Guide

> [!WARNING]
> **ZERO-ENERGY LOCKOUT BEFORE WIRING:** Confirm the AC Grid MCB, AC Load MCB, PV DC Isolator, Battery DC Breaker, and battery module power switches are **ALL strictly OFF**. Verify `0 V` on every terminal with a CAT III multimeter before making connections.

### 3.1 Power Wiring Order
1. **Protective Earth (`PE`):** Connect cabinet chassis ground stud to the main earth bar first (and disconnect last during servicing).
2. **Battery Modules (if modular/stacked inside cabinet):**
   - Keep every battery module power switch **OFF**.
   - Set binary `ADD` DIP switches **cold** (while powered OFF): **Master Pack 1 = Address `1`** (`ON OFF OFF OFF`), **Slave Pack 2 = Address `2`** (`OFF ON OFF OFF`).
   - Link inter-pack parallel DC power jumpers (`P+` to `P+`, `P-` to `P-`) tightly to specified torque (`8–10 N·m`), and link **Pack 1 `RS485-Link`** → **Pack 2 `RS485-Link`** with the supplied RJ45 patch lead.
   - Connect the **Master Pack `BMS (CAN / RS485)`** port to the inverter's internal **`BMS`** RJ45 port.
3. **PV Solar String (`120–450 VDC` MPPT):**
   - Measure open-circuit string voltage (`Voc`) with a DC voltmeter before plugging in. Confirm correct polarity (`PV+` / `PV-`) and confirm cold-corrected `Voc` stays strictly `< 480 VDC` (never exceed `500 VDC` absolute maximum!).
   - Example string check: 9–10 × 450 Wp panels (`Voc ≈ 39.5 V` @ 25 °C) = `355–395 V` @ 25 °C → `~400–442 V` @ `-10 °C` (safely inside `120–450 V` MPPT and `< 500 V` max!).
4. **AC Input (`AC IN`) & Backup Load Output (`AC OUT`):**
   - Wire `L` (Brown), `N` (Blue), and `PE` (Green/Yellow) from the main distribution board's `32 A` feeder breaker into **`AC IN`**.
   - Wire critical/backed-up circuits (`L`, `N`, `PE`) from **`AC OUT`** into the dedicated critical-load sub-panel.

### 3.2 Communication Wiring: Internal BMS & External GEMS RS-485 Modbus

| Port / Bus | Physical Connector | Pin / Terminal Assignment | Parameters & Role |
| :--- | :--- | :--- | :--- |
| **Internal BMS Link** *(Master Battery → Inverter `BMS`)* | RJ45 (Straight / Factory BMS Cable) | **CAN:** Pin `4` = `CAN-H`, Pin `5` = `CAN-L`<br>**RS-485:** Pin `1`/`8` = `B-`, Pin `2`/`7` = `A+` *(verify enclosed cable label)* | Closed-loop BMS telemetry (`SoC %`, `V`, `I`, thermal limits, `GSL` / `PYL` protocol) |
| **External EMS Port** *(Inverter `RS485 / WiFi COM` → GEMS)* | RJ45 or 2-Pin Phoenix Terminal | **`RS485-A (+)`** → USB-RS485 **`A / D+`**<br>**`RS485-B (-)`** → USB-RS485 **`B / D-`**<br>**`GND`** → USB-RS485 **`GND`** *(if present)* | **Modbus RTU**, **`9600 bps, 8N1`**, **Slave ID `1`** (shielded twisted pair, max `500 m`, `120 Ω` termination on long runs) |
| **Optional Modbus TCP Gateway** *(RS-485 → LAN DTU)* | Wired Ethernet RJ45 (DHCP Reservation) | Transparent Modbus TCP Server on **`Port 502`**, Unit ID `1` | Recommended when GEMS controller is located > 15 m away on the same LAN |

> [!IMPORTANT]
> **Never Share the Internal BMS Bus with External Modbus Polling:** Connect the GEMS USB-to-RS485 adapter (or Ethernet DTU) strictly to the inverter's **external monitoring / RS-485 / Wi-Fi COM port** — never splice into the dedicated battery-to-inverter BMS cable!

---

## 4. Mandatory Soft-Start Power-Up & Safe Shutdown Sequence

### 4.1 First-Time Power-Up Sequence
1. **Final Cold Check:** Verify DC polarity (`BAT+` / `BAT-` and `PV+` / `PV-`) and confirm `AC IN` is isolated from `AC OUT`.
2. **Energize Battery Bank First:** Close the internal battery DC breaker (`125–150 A`), then press and hold the Master battery **`POWER / SW`** button for `2–3 s` until the green `RUN` LED lights up (`ALM` LED must remain OFF). Wait `5–10 s` for internal pre-charge resistors to charge the inverter DC bus gently.
3. **Turn ON Inverter Power Switch:** Flip the inverter's rocker/main power switch to **ON**. Confirm the LCD illuminates, displays `~48 V` battery voltage, and shows a valid BMS **`SoC %`** icon (no Error `58` BMS fault).
4. **Verify Commissioning Settings (Section 5):** Before closing AC/PV breakers, check `Battery Type = L15 / BMS`, `Output Voltage = 230 VAC`, `Frequency = 50 Hz`, and `Modbus ID = 1`.
5. **Close PV DC Isolator:** Turn the external PV DC switch **ON** and verify PV voltage (`120–450 VDC`) and PV charging watts appear on the LCD.
6. **Close AC Grid Breaker, Then AC Load Breaker:** Switch **ON** the `AC IN` breaker (confirm grid synchronization ~`230 V / 50 Hz`), and finally switch **ON** the `AC OUT` critical-load breaker.

### 4.2 Safe Shutdown Sequence (Strict Reverse Order)
1. Switch **OFF** the **`AC OUT`** load breaker.
2. Switch **OFF** the **`AC IN`** grid breaker.
3. Switch **OFF** the external **PV DC isolator**.
4. Switch **OFF** the inverter main power rocker switch.
5. Hold the Master battery **`POWER`** button (`3 s`) to put the BMS to sleep, then open the battery **DC MCCB**.
6. Wait **at least 5 minutes** for internal DC bus capacitors to discharge and verify `< 5 VDC` with a multimeter before opening any terminal cover.

---

## 5. Front LCD Commissioning Menu & Recommended Parameters

Hold the **`ENTER`** button (`3 s`) on the inverter front display to enter the settings menu, use **`UP`/`DOWN`** to navigate, **`ENTER`** to confirm, and **`ESC`** to exit.

| Menu Item | Parameter | Recommended Value (`GSL48-5.5K-20KWH`) | Purpose & GEMS Interaction |
| :---: | :--- | :--- | :--- |
| **`01`** | **Output Source Priority** | **`SBU`** *(Solar → Battery → Utility)* | Maximizes solar self-consumption & battery discharge. GEMS dynamically switches `0xE204` to `UTI (1)` during cheap/negative EPEX force-charge windows and restores `SBU (2)` afterwards. |
| **`02`** | **AC Input Voltage Range** | **`UPS`** (`170–280 VAC`) | Fast transfer (`~10 ms`) for home/office electronics and IT equipment. Use `APL` (`90–280 VAC`) only on unstable generator grids. |
| **`06`** | **Charger Source Priority** | **`CSO`** *(Solar First)* | Keeps normal charging solar-only; GEMS dynamically switches `0xE20F` to `SNU (2)` (Hybrid PV + Grid) during off-peak EPEX charge slots and `OSO (3)` during discharge. |
| **`07`** | **Max Combined Charge Current** | **`80 A`** *(up to `100 A`)* | Safe ~`0.2 C` charge rate for a 20 kWh (`~400 Ah`) 48V LiFePO4 bank (`80 A × 48 V ≈ 3.8 kW`). |
| **`08`** | **Battery Type** | **`L15`** *(15S LiFePO4)* or **`USE`** | **CRITICAL:** Match the `48VDC (Li-3.2VDC*15)` nameplate! Never choose `L16`. |
| **`09` / `11`** | **Boost / Float Charge Voltage** *(if `USE`)* | **`53.5 V`** Boost / **`52.5 V`** Float | Strict 15S LiFePO4 ceiling (`3.57 V` / `3.50 V` per cell). Automatically governed by BMS when closed-loop `GSL`/`PYL` is active. |
| **`12` / `14`** | **Back to Utility / Low-DC Cutoff** *(if `USE`)* | **`46.5 V`** Utility / **`44.5 V`** Cutoff | Protects 15S LiFePO4 cells against deep discharge below `2.97 V/cell`. |
| **`28`** | **Max AC Mains Charge Current** | **`40–60 A`** (`~2.0–2.9 kW`) | Default ceiling for AC charging; GEMS dynamically adjusts `0xE205` (`0.1 A` steps) during EPEX force-charging while respecting main fuse limits. |
| **`30`** | **RS-485 Modbus Address** | **`1`** (`9600 bps, 8N1`) | Matches GEMS's `gsl_energy_aio` default Slave ID. |
| **`32` / `33`** | **BMS Communication & Protocol** | **`485`** or **`CAN`** → **`GSL`** *(or `PYL`)* | Enables closed-loop BMS telemetry (`SoC %`, cell temp, current ceilings). Confirm BMS icon appears steady on LCD. |
| **`38`** | **AC Output Voltage / Frequency** | **`230 V`** / **`50 Hz`** | Matches European `230 V / 50 Hz` grid standard. |
| **`58`–`62`** | **BMS SoC Thresholds** | Alarm `15%` • Cutoff **`10%`** • Full **`100%`** | Preserves 90% usable capacity (~18 kWh) and ~2 kWh blackout buffer on `AC OUT`. |

---

## 6. Onboarding & Using GSL Energy in GRID-EMS (GEMS)

### 6.1 Adding Your Grid Meter First (Recommended)
Always onboard your utility smart meter (`p1_serial`, `p1_network`, `eastron_sdm120_230`, or `chint_dtsu666`) under **Settings → Devices** first so GEMS measures exact net site import/export and 15-minute peak demand at the utility point of common coupling (PCC).

### 6.2 Onboarding `gsl_energy_aio` in GEMS
1. Open the local GEMS web interface (`http://ems.local` or your controller IP) and unlock **Certified Installer Mode 🔒** under **Settings → Devices**.
2. Enable **Show Experimental Drivers** (as `gsl_energy_aio` is newly released and categorized `experimental` pending multi-site field sign-off).
3. Click **+ Add Device → Inverter / Solar** and select **`GSL Energy All-in-One Hybrid Inverter & LiFePO4 Storage (GSL48-5.5K)`** (`gsl_energy_aio`).
4. Enter the exact device parameters:
   - **Host / Serial Port:** Select your persistent USB-RS485 device path (`/dev/serial/by-id/usb-...`, `9600 bps`, `Parity = None`, `8N1`) **OR** the static IPv4 address of your RS-485 Ethernet DTU (`Port = 502`).
   - **Modbus Slave / Unit ID:** `1`
   - **Rated Power (kW):** `5.5`
   - **Battery Connected?:** **Checked** | **Battery Capacity (kWh):** `20.0`
   - **Grid Meter Connected?:** Leave **Unchecked** when using a separate utility P1/SDM meter (check only if relying solely on the GSL unit's internal AC-IN current sensor).
   - **Poll Interval:** `5 s` (wired RS-485 or wired Ethernet DTU).
5. Save and click **Debug** on the device card to verify live PV watts, `~48 V` battery voltage, `SoC %`, AC load watts, and `~230 V` grid voltage.

### 6.3 Daily Operation & Optimal GEMS Strategies (`Settings → Strategy`)
- **Eco / Self-Consumption Mode:** During sunny hours, PV supplies the `AC OUT` loads first and charges the 20 kWh LiFePO4 bank. Once the battery approaches full charge, surplus solar triggers GEMS-managed **Raedian** EV charging (`6A–32A`) and smart thermal relays.
- **EPEX Day-Ahead Dynamic Arbitrage (Winter / Low-Solar Days):** Configure your dynamic energy contract under **Settings → Energy Contract**. When day-ahead electricity prices dip to their cheapest/negative overnight hours and next-day Open-Meteo solar forecasts are low, GEMS automatically commands `ChargeBattery()` (`0xE204=1`, `0xE20F=2`, `0xE205=target A`) to top up the 20 kWh battery at cheap rates, then restores normal `SBU` self-consumption (`SetNormalMode()`) before morning peak hours.
- **Flanders Capacity Tariff Peak Shaving:** Set `Capacity Peak Limit` (e.g., `2.5–3.5 kW`) and `Buffer = 200 W`. GEMS prioritizes battery discharge (`0xE204=2`, `0xE20F=3`) to cover household loads and modulates EV wallbox current so 15-minute utility peaks stay below your monthly target.

---

## 7. Routine Maintenance & Fault-Code Troubleshooting

- **Quarterly Inspection:** Inspect intake/exhaust fan dust filters (clean gently with dry air), verify ventilation clearances, and check the GEMS **Logger** for zero RS-485 CRC/timeout errors.
- **Annual Inspection:** Verify AC/DC breaker operation, inspect terminal torque (with full zero-energy lockout), and export a GEMS configuration backup (`.json`).

| Fault Code / Symptom | Probable Cause | Corrective Action |
| :--- | :--- | :--- |
| **Fault `58` — BMS Communication Failure** | BMS cable plugged into wrong port, wrong protocol in Menu `33`, or DIP switches changed while ON | Power everything OFF; confirm Master Pack DIP = `1`, Slave = `2`; connect Master `BMS` → Inverter `BMS`; set Menu `32 = 485/CAN` and Menu `33 = GSL` (or `PYL`). |
| **Fault `06` — Charging Overvoltage Protection** | Wrong 16S (`L16`) battery profile selected on 15S (`48V`) pack | Immediately verify Menu `08 = L15` (or `USE` with Boost `≤ 53.8 V`, Float `≤ 52.5 V`). |
| **Fault `01` / `04` — Battery Undervoltage** | Battery drained below `44.5 V` / low SoC after prolonged outage | Restore `AC IN` grid power or PV input to recharge; verify Menu `59` discharge cutoff ≥ `10%` and Menu `14` ≥ `44.5 V`. |
| **Fault `09` — PV Overvoltage Protection** | Cold-weather solar string `Voc` exceeded `500 VDC` | Disconnect PV isolator immediately and split/shorten solar string so cold-corrected `Voc < 450 VDC`. |
| **Fault `13` / `14` — Overload Protection** | Loads on `AC OUT` exceeded `5.5 kW` continuous | Shed heavy inductive/resistive appliances from the `AC OUT` backup sub-panel (keep EV chargers upstream on `AC IN` grid side!). |
| **GEMS `i/o timeout` or CRC errors on RS-485** | Swapped `A+` / `B-`, wrong baud rate, or connected to BMS port instead of external RS-485 | Move adapter to external RS-485/COM port; verify `9600 bps, 8N1`, Menu `30 = 1`; swap `A+`/`B-` if RX shows zero frames; add `GND` reference. |
| **Battery stops charging from grid during GEMS force-charge** | Manual `OSO` (PV Only) lock or `0xE205` mains current capped too low | Confirm Menu `28` allows at least `40–60 A`, check BMS temperature (`> 0 °C`), and inspect GEMS **Logger** for `GslEnergyAioPoller` write confirmations. |
