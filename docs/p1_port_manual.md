# GEMS P1 & Optical SML/D0 Smart Meter Manual

> 🌐 **Language / Taal / Langue / Sprache:** **English** | [Nederlands](nl/p1_port_manual.md) | [Français](fr/p1_port_manual.md) | [Deutsch](de/p1_port_manual.md)

This manual provides complete guidance for connecting the **GEMS Controller** to digital utility smart meters across Benelux and Germany—covering the **P1 Port** (DSMR 5.0.2 / Belgian e-MUCS v1.4 RJ12) as well as **German Optical IR Smart Meters** (*moderne Messeinrichtung* `mME` & *intelligentes Messsystem* `iMSys` via USB SML v1 / IEC 62056-21 Mode D0), supported meters, pinouts, PIN/port activation, and GEMS UI configuration.

---

## 1. Understanding the P1 User Port

Modern digital utility electricity meters in Belgium (**Fluvius, Sibelga, ORES, RESA**), the Netherlands (**Liander, Enexis, Stedin**), and Luxembourg (**Creos**) feature an RJ12 customer interface labeled **P1**.

The P1 port streams authoritative fiscal energy telemetry directly from the utility revenue meter to GEMS at high frequency (1-second intervals on DSMR 5.0 / Fluvius meters).

### Telemetry Acquired by GEMS
| Metric | Frequency | Role in GEMS Optimization |
| :--- | :--- | :--- |
| **Active Grid Import Power (W)** | Every 1s | Triggers Flanders peak shaving, battery discharge, or EV throttle when household loads spike. |
| **Active Grid Export Power (W)** | Every 1s | Sunk into home battery, EV charging (6A–32A), or SG-Ready heat pump thermal boost to maximize solar self-consumption. |
| **Phase Current (A) & Voltage (V)** | Every 1s | Monitored across Phase L1, L2, L3 for phase balancing and domestic fuse protection. |
| **Maximum Monthly Peak Demand (kW)**<br>`OBIS 1-0:1.6.0` | Every telegram | Official maximum 15-minute average demand for the active month, used by GEMS **Smart Adaptive Ceiling**. |
| **Cumulative Import/Export (kWh)** | Every telegram | Fiscal billing registers (Tariff 1 Day / Peak & Tariff 2 Night / Off-Peak) for 100% accurate energy reports. |
| **Digital Gas Meter (m³)**<br>`0-n:24.1.0(003)` + `24.2.1` / `24.2.3` | Every 5–60 min | Natural gas consumption forwarded wirelessly via M-Bus from the digital gas meter to the electricity meter (including Belgian temperature-compensated `24.2.3`). |
| **Digital Water Meter (m³ / L)**<br>`0-n:24.1.0(007)` + `24.2.1` | Every 5–60 min | Drinking water consumption forwarded via M-Bus where the water utility pairs to the electricity meter (e.g. Flanders **Pidpa**, **De Watergroep**, **Farys**, **Water-link** with Fluvius; in NL, standalone Wi-Fi/P1 water sensors such as HomeWizard Watermeter, YouLess, or ESPHome are also supported). |

---

## 2. Supported Meters & Transmission Parameters

| Region / Operator | Common Meter Models | Standard | Serial Baud Rate |
| :--- | :--- | :--- | :--- |
| **Fluvius (Flanders, BE)** | Sagemcom T211 (3-phase), S211 (1-phase), Landis+Gyr E360 | e-MUCS v1.4 / DSMR 5.0.2 | **115,200 baud** (8N1) |
| **Sibelga (Brussels, BE)** | Sagemcom T211 / S211 | e-MUCS v1.4 / DSMR 5.0.2 | **115,200 baud** (8N1) |
| **ORES / RESA (Wallonia, BE)** | Sagemcom T211 / Landis+Gyr E360 | e-MUCS v1.4 / DSMR 5.0.2 | **115,200 baud** (8N1) |
| **Netherlands (NL)** | Landis+Gyr E350/E360, Kaifa MA105/MA304, Iskra ME382 | DSMR 5.0.2 / DSMR 4.x | **115,200 baud** (DSMR 5)<br>**9,600 baud** (DSMR 4/3/2) |
| **Creos (Luxembourg)** | Sagemcom T210-D Smarty | e-MUCS / DSMR 5.0 | **115,200 baud** (8N1) |
| **Germany (`DE` — MSB mME / iMSys)** | Holley DTZ541, ISKRAEMECO MT681/MT175, EMH eHZ/mME4.0, Easymeter Q3A, Landis+Gyr E320, Hager eHZ | DIN 43863-5 Optical IR (Binary **SML v1** & **IEC 62056-21 D0**) | **9,600 baud** (8N1; optional 7E1 D0) |

---

## 3. Physical & Electrical Pinouts (RJ12 vs RJ11)

The P1 receptacle on the smart meter is a **6-position, 6-contact (6P6C)** modular socket (RJ12).

### Can You Use a Standard 4-Wire RJ11 Cable?
**Yes.** Standard telephone plugs are **RJ11 (6P4C)**. They fit into the 6P6C socket and make contact with center **Pins 2, 3, 4, and 5**. Because GEMS connects via USB to the GEMS Controller, the USB dongle draws its 5V power from the GEMS Controller USB port, meaning Pin 1 (+5V from meter) is optional!

### Pinout Comparison
| Pin # | Signal Name | Electrical Function | RJ12 (6P6C) | RJ11 (6P4C) |
| :---: | :--- | :--- | :---: | :---: |
| **Pin 1** | **+5V Power** | +5 VDC output (up to 250 mA on DSMR 5.0). Powers external dongles. | Wire 1 | *Not connected* |
| **Pin 2** | **Data Request (RTS)** | Input. **Must be pulled HIGH (+5V)** to start telegram transmission. | Wire 2 | Wire 1 |
| **Pin 3** | **Data Ground (GND)** | Signal reference ground. | Wire 3 | Wire 2 |
| **Pin 4** | **Reserved (NC)** | Not connected. | Wire 4 | Wire 3 |
| **Pin 5** | **Data Output (TxD)** | Inverted open-collector serial output (0V = Mark / Logic 1). | Wire 5 | Wire 4 |
| **Pin 6** | **Power Ground (GND)** | Ground reference (internally tied to Pin 3 on the meter). | Wire 6 | *Not connected* |

```
   RJ12 (6P6C) Plug Layout                 RJ11 (6P4C) Plug Layout
  ┌─────────────────────────┐             ┌─────────────────────────┐
  │  [1] [2] [3] [4] [5] [6]│             │  [ ] [1] [2] [3] [4] [ ]│
  │   │   │   │   │   │   │ │             │       │   │   │   │     │
  │  +5V RTS GND  NC TXD GND│             │      RTS GND  NC TXD    │
  │                         │             │                         │
  │       Plastic Clip      │             │       Plastic Clip      │
  │       (on backside)     │             │       (on backside)     │
  └───────────┬─┬───────────┘             └───────────┬─┬───────────┘
```

---

## 4. Connecting the Official Active P1 Cable

Digital utility meters output an **inverted open-collector serial signal** on Pin 5 and require Pin 2 (RTS) to be held active. Standard passive telephone cords cannot read the P1 port.

1. Plug the **RJ12 (6P6C)** end of the **Official GEMS Active P1 Cable** into your digital meter's P1 port.
2. Plug the **USB** end into any available USB port on the **GEMS Controller**.
3. Route the cable away from high-current AC inverter or EV charger conductors.

## 5. Activating the P1 Port with Your Grid Operator

In Belgium, the P1 port is electronically locked at installation for customer privacy.

### Fluvius Activation Steps (Flanders, Belgium)
1. Log in to [Mijn Fluvius](https://www.fluvius.be).
2. Go to **Meters & Aansluitingen** &rarr; Select your electricity meter (EAN code).
3. Find **"Poorten digitaal beheer (P1 en S1)"** &rarr; Click **"Activeer gebruikerspoorten"**.
4. Over-the-air cellular activation completes within 15 minutes to 72 hours.
5. **Meter Display Confirmation:**
   - **LOCKED:** Solid padlock icon (🔒) above "P1".
   - **ACTIVE:** Padlock icon disappears, replaced by a downward triangle (▼) above "P1".

*(In the Netherlands, smart meters under DSMR 4 and DSMR 5 are active by default).*

---

## 5b. German mME / iMSys Optical IR Read-Head & PIN Unlock (`sml_usb_ir`)

German digital utility meters (*moderne Messeinrichtungen* `mME` and *intelligente Messsysteme* `iMSys`) do not use an RJ12 P1 socket; instead, they feature a circular **DIN 43863-5 magnetic optical infrared (IR) interface** on the front faceplate that pushes binary **SML v1** (Smart Message Language) or **IEC 62056-21 Mode D0** ASCII OBIS telegrams every second.

1. **Request Your Free 4-Digit Meter PIN:** Contact your *Messstellenbetreiber (MSB)* / local distribution grid operator to obtain the meter's 4-digit PIN.
2. **Unlock Extended `INFO` Telemetry via Flashlight Pulses:** By default, German meters transmit rounded kWh counters (`1.8.0` / `2.8.0`) only and hide instantaneous active power (`16.7.0` / `15.7.0` in Watts). Use a flashlight against the meter's optical light sensor to enter the 4-digit PIN, navigate to **`InF`** -> set **`InF = On`**, and set **`PIn = OFF`** so live Watt telemetry remains permanently unlocked across power cycles.
3. **Attach the Magnetic USB IR Read-Head:** Snap a compatible USB optical IR read-head onto the circular steel ring on the meter front with the cable exiting straight downward (`6 o'clock` orientation) and plug the USB connector into the **GEMS Controller**.
4. **Select Template `sml_usb_ir` in GEMS:** In **Settings &rarr; Devices &rarr; + Add Device &rarr; Smart Meter**, choose **German mME / iMSys Optical IR Head (USB SML & IEC 62056-21 D0)**, select the persistent `/dev/serial/by-id/...` USB path, verify Baud Rate **`9600`** (`8N1`), and set Poll Interval to **`1` second**. GEMS automatically decodes active net power (`16.7.0`, `15.7.0`, or `1.7.0 - 2.7.0`), total import/export (`1.8.0` / `2.8.0`), and per-phase currents/voltages (`31.7.0`/`51.7.0`/`71.7.0`, `32.7.0`/`52.7.0`/`72.7.0`) for real-time §14a EnWG *EMS-Steuerung*, *Solarspitzengesetz* 60% export capping, and VDE-AR-N 4105 *Schieflast* protection.

---

## 6. Configuring the Smart Meter in GEMS UI

1. Open your browser to `http://ems.local`.
2. Go to **Settings &rarr; Devices** (unlocking **Certified Installer Mode** via the padlock icon).
3. **One-Click Auto-Detection (Recommended):** Click **Auto-Detect Serial Devices** in the Add Device header (or go to **Scanner &rarr; Scan Serial Ports &rarr; + Configure**). GEMS automatically detects your DSMR / e-MUCS P1 smart meter, persistent `/dev/serial/by-id/*` cable path, and baud rate (`115200` or `9600`) and fills in the form automatically.
4. **Manual Selection:** Alternatively, select the **Smart Meter** category card, choose template **DSMR P1 RJ12 Serial Dongle (/dev/serial/by-id)**, and verify:
   - **Device Name:** `Grid Main Smart Meter`
   - **Serial Port:** Persistent path `/dev/serial/by-id/...` (or click **Auto-Detect Device** next to the Serial Port field)
   - **Baud Rate:** `115200` (for Fluvius and DSMR 5) or `9600` (for DSMR 2/3/4)
   - **Poll Interval:** `1` second
5. Click **Add Device**. Telemetry immediately flows into the Dashboard!

---

## 7. Troubleshooting Guide

| Symptom | Likely Cause | Resolution |
| :--- | :--- | :--- |
| **Garbled characters or invalid frames** | Passive cord without signal inversion, or wrong baud rate | Use an official active P1 USB cable and set baud rate to `115200` (DSMR 5.0) or `9600` (older meters). |
| **Meter Offline / no data** | P1 user port is still locked by the grid operator, or plug not seated | Confirm the padlock icon (🔒) is gone and the triangle (▼) appears on the meter LCD. Re-seat RJ12 and run **Scanner &rarr; Scan Serial Ports**. |
| **Port swaps after reboot** | Multiple USB serial adapters connected | Always onboard via **Scanner &rarr; Scan Serial Ports** so GEMS binds the persistent `/dev/serial/by-id/...` cable path. |
| **Intermittent `DSMR CRC mismatch`** | Electromagnetic interference or passive P1 splitter | Route the P1 cable away from AC power cables and use an active powered P1 splitter if sharing the port. |
| **German SML/D0 meter shows `kWh` but `0 W` live power** | Meter `INFO` menu is still PIN-locked (`InF = OFF`) or IR head rotated | Unlock the 4-digit MSB PIN via flashlight pulses (`InF = On`, `PIn = OFF`) and align the magnetic USB IR head with cable pointing straight down (`6 o'clock`). |
