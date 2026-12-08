# GEMS: Inbetriebnahmehandbuch für Huawei SUN2000, LUNA2000 & FusionSolar

> 🌐 **Sprache / Language / Taal / Langue:** [English](../huawei_manual.md) | [Nederlands](../nl/huawei_manual.md) | [Français](../fr/huawei_manual.md) | **Deutsch**

Dieses detaillierte Praxis- und Benutzerhandbuch beschreibt alle erforderlichen Konfigurationseinstellungen in der **Huawei FusionSolar App** (und im Webportal) sowie die bewährten Geräte-, Netz-, Tarif- und Heimspeicher-Optimierungsparameter in **GRID-EMS (GEMS)** für private und gewerbliche Huawei-Anlagen.

> [!TIP]
> **Druckbares Praxishandbuch herunterladen (PDF):**
> - 📕 **[Huawei SUN2000, LUNA2000 & FusionSolar Handbuch (PDF)](../../manuals/de/gems-huawei-manual-de.pdf)**
> - 💻 **[Interaktiver Huawei Web-Leitfaden](../../manuals/de/huawei.html)**
> - 🛠️ **[GEMS Dokumentationsportal](../../manuals/de/index.html)**

---

## 1. Unterstütztes Huawei-Ökosystem & physische Topologien

GEMS kommuniziert lokal über Ihr LAN oder den RS-485-Bus mit Huawei-Wechselrichtern, Heimspeichern und Smart Power Sensors — ganz ohne Cloud-Abhängigkeit, während das reguläre **FusionSolar**-Cloud-Reporting unterbrechungsfrei weiterläuft.

### 1.1 Matrix der unterstützten Huawei-Hardware

| Komponentenfamilie | Unterstützte Huawei-Modelle | GEMS Template-ID | Unterstützte Funktionen |
| :--- | :--- | :--- | :--- |
| **1-phasige Hybrid-Wechselrichter** | `SUN2000-2KTL`–`6KTL-L1`, `SUN2000-8KTL`–`10KTL-LC0` | `huawei_inverter` | PV-Wirkleistung (W), kWh-Ertrag, LUNA2000-Steuerung, aktive PV-Abregelung, Phasentelemetrie |
| **3-phasige Hybrid-Wechselrichter** | `SUN2000-3KTL`–`10KTL-M1`, `SUN2000-5KTL`–`12KTL-MAP0`, `SUN2000-12KTL`–`25KTL-MB0` | `huawei_inverter` | 3-Phasen-Ströme/-Spannungen, bidirektionale LUNA2000-Steuerung, `0,1 %`-PV-Abregelung |
| **Gewerbliche String-Wechselrichter** | `SUN2000-12KTL`–`25KTL-M2/M5`, `SUN2000-30KTL`–`100KTL-M3` | `huawei_inverter` | PV-Erzeugungstelemetrie, 3-Phasen-Telemetrie, Wirkleistungsbegrenzung |
| **Heimspeicher (BESS)** | `LUNA2000-5/10/15-S0` (bis 30 kWh Doppelturm), `LUNA2000-7/14/21-S1` (bis 20,7 kWh/Turm) | `huawei_inverter` (`Battery Connected?`) | Live-SOC %, Lade-/Entladeleistung W, dynamische BMS-Limits, 10-Min-Hardware-Totmann-Timer |
| **Kommunikations-Gateways** | `SDongleA-05 (WLAN-FE)`, `EMMA-A02`, `SmartLogger3000` | Modbus TCP `:502` | Einzelne gepoolte TCP-Socket-Verbindung mit `250 ms` Inter-Frame-Pacing |
| **Smart Power Sensors** | Integrierter `EMMA-A02`-Zähler, `DTSU666-H` (3P), `DDSU666-H` (1P) | `huawei_emma` oder über `huawei_inverter` | Vorzeichenbehafteter Netzbezug/-einspeisung (W), Ströme L1–L3 (A), Spannungen L1–L3 (V), Bezug/Einspeisung kWh |
| **Wallbox (optional)** | **RAEDIAN** NEO / NEX / Gemini (bevorzugt Modbus TCP) oder Huawei `SCharger-7KS / 22KT` (OCPP 1.6-J) | `raedian_charger` / `huawei_scharger` | Dynamisches Lastmanagement 6 A–32 A, PV-Überschussladen, 1P/3P-Phasenumschaltung |

### 1.2 Wahl der richtigen Anschlusstopologie

1. **Topologie A — `SDongleA-05 (WLAN-FE)` über Ethernet-Kabel + `DTSU666-H` + digitaler Hauptzähler (empfohlener Goldstandard)**
   - Schrauben Sie die untere Kappe des `SDongleA-05` ab und stecken Sie ein **Cat5e/Cat6-Ethernet-Kabel** in die interne RJ45-Buchse, statt 2,4-GHz-WLAN zu verwenden. Kabelgebundenes Ethernet verhindert Paketverluste, Router-Energiespar-Latenzen und Modbus-Timeouts.
   - Schließen Sie ein P1-Smart-Meter-Kabel (`p1_serial`, bzw. einen optischen SML/D0-IR-Lesekopf `sml_usb_ir` an deutschen mME/iMSys) direkt per USB an GEMS an. GEMS nutzt den Hauptzähler des Messstellenbetreibers automatisch als abrechnungsgenaue Referenz für Spitzenlastkappung und Hausanschlussschutz, während der Huawei `DTSU666-H` bei einem eventuellen LAN-Ausfall den sofortigen Hardware-Fallback übernimmt.
2. **Topologie B — Huawei `EMMA-A02` Energy Management Assistant (Modbus TCP über LAN)**
   - Verbinden Sie `EMMA-A02` per Ethernet mit Ihrem LAN. Binden Sie `huawei_emma` (Netzzähler, TCP-Port `502`, Modbus-ID `1`) und `huawei_inverter` (TCP-Port `502`, Modbus-ID `1` für Wechselrichter 1, `2` für Wechselrichter 2) unter derselben EMMA-IP-Adresse ein. GEMS teilt automatisch **eine einzige gepoolte TCP-Verbindung** für alle Geräte unter dieser IP.
3. **Topologie C — Direkter USB-auf-RS485-Feldbus (nur Anlagen ohne Dongle)**
   - **Wichtig:** Nur zulässig, wenn **kein** `SDongleA-05` oder `EMMA-A02` am Wechselrichter angeschlossen ist (ein gesteckter Dongle beansprucht die Master-Kontrolle über den internen RS-485-Bus).
   - Verdrahten Sie ein geschirmtes, verdrilltes Kabel (`9600 bps, 8N1`, Slave-ID `1`) von einem USB-RS485-Adapter an GEMS (persistenter Pfad `/dev/serial/by-id/...`) zum COM-Stecker des Wechselrichters:
     - **`SUN2000-2KTL–6KTL-L1` (1-phasig):** `Pin 2` = `RS485A+` (`485A1`), `Pin 1` = `RS485B-` (`485B1`). *(Pins 3 & 4 bleiben für den DDSU666-H reserviert.)*
     - **`SUN2000-3KTL–10KTL-M1` (3-phasig):** `Pin 1` = `RS485A+` (`485A1-1`), `Pin 3` = `RS485B-` (`485B1-1`). *(Pins 7 & 9 bleiben für den DTSU666-H reserviert.)*
     - **`SUN2000-MAP0 / MB0 / LC0`:** Dediziertes EMS-Klemmenpaar `485A1 / 485B1`.
4. **Topologie D — `SUN2000 + LUNA2000` ohne Huawei Power Sensor (*P1-zählergeführter Betrieb*, ohne EMMA / ohne `DTSU666-H`)**
   - Verfügt Ihr Huawei-Hybrid-Wechselrichter über einen `LUNA2000`-Heimspeicher **ohne** `EMMA-A02` und **ohne** physischen `DTSU666-H / DDSU666-H`, binden Sie Ihren Hauptzähler in GEMS ein (`p1_serial`) und lassen Sie **`Grid Meter Connected?` beim `Huawei Hybrid Inverter` deaktiviert**.
   - Stellen Sie in der FusionSolar-Installateur-Inbetriebnahme sicher, dass **`Charge from AC` = `Enable`**, **`Grid Charge Cutoff SOC` = `100 %`** und **`Max Charge / Discharge Power` = Hardware-Nennmaximum** gesetzt sind. Lehnt FusionSolar *Maximum Self-Consumption* wegen fehlendem Huawei Power Sensor ab, wählen Sie als **Working Mode** **`Fixed Charge/Discharge`** *(ohne hinterlegte Zeitfenster)* oder **`Fully Fed to Grid`** — GEMS steuert dann PV-Überschussladung, Hauslast-Entladung und Netzarbitrage aktiv anhand der Live-Zählertelemetrie (inkl. automatischer Synchronisation schneller `1s`-Zählerwerte mit dem `10s`-Modbus-Zyklus des `SDongleA-05`, um Sollwert-Pendeln zu vermeiden und bei Netzeinspeisung sofort nachzuregeln).
5. **Warum das integrierte Wechselrichter-WLAN (`Port 6607 / Unit ID 0`) nicht empfohlen wird**
   - Der interne Inbetriebnahme-Hotspot (`SUN2000-<Seriennummer>`, Port `6607`, Unit-ID `0`) ist für kurze Wartungssitzungen der Elektrofachkraft konzipiert und nicht für den 24/7-EMS-Dauerbetrieb. Verwenden Sie stets `SDongleA-05`, `EMMA-A02`, `SmartLogger3000` oder direktes `RS-485`.

---

## 2. Zwingende Firmware- & Netzwerkvoraussetzungen

### 2.1 Mindest- & empfohlene Firmware-Versionen

| Huawei-Hardware | Mindest-Firmware | Empfohlene Firmware | Zentrale Anforderung |
| :--- | :--- | :--- | :--- |
| **`SDongleA-05 (WLAN-FE)`** | `V100R001C00SPC126` / `V200R022C10SPC108` | `V200R022C10SPC118` oder neuer | Schaltet uneingeschränktes Modbus TCP & zuverlässige Schreibzugriffe frei |
| **`SUN2000-L1` (1-phasig)** | `V200R001C00SPC130` | `V200R001C00SPC142` oder neuer | Zeitgesteuerte Zwangs-Lade-/Entladeregister für Batterie |
| **`SUN2000-M1` (3-phasig)** | `V100R001C00SPC153` | `V100R001C00SPC165` oder neuer | LUNA2000 AC-Ladung & `0,1 %`-Wirkleistungsabregelung |
| **`SUN2000-LC0 / MAP0 / MB0`** | `V200R023C10SPC100` | Neueste `SPC`-Version | Volle Unterstützung der S1-BMS-Leistungshüllkurve |
| **`LUNA2000-S0 / S1`** | `V100R002C00SPC119` (S0) | `V100R002C00SPC624+` (S0) / Neueste (S1) | Meldung dynamischer Lade-/Entladeleistungsgrenzen in Echtzeit |
| **`EMMA-A02`** | `V100R023C10SPC100` | `V100R023C10SPC120` oder neuer | Unverschlüsselter Port `502` + exakte GEMS-IPv4-Whitelist |

### 2.2 Statische IPv4-Reservierungen & Single-Master-Regel

> [!IMPORTANT]
> 1. **Nur ein einziger Modbus-TCP-Client:** Sowohl `SDongleA-05` als auch `EMMA-A02` akzeptieren **nur einen gleichzeitigen Modbus-TCP-Client** auf Port `502`. Beenden Sie vor der GEMS-Inbetriebnahme sämtliche parallelen Skripte, Monitoring-Server oder direkte Wallbox-Modbus-Abfragen.
> 2. **DHCP-Reservierungen / statische IPs:** Richten Sie im Router dauerhafte DHCP-MAC-Reservierungen sowohl für den **GEMS Controller** (`eth0`) als auch für **Huawei SDongleA-05 / EMMA-A02** ein. `EMMA-A02` filtert Port `502` strikt nach der Client-IPv4-Adresse von GEMS — ändert sich die GEMS-IP nach einem Router-Neustart, blockiert EMMA die Verbindung.

---

## 3. Schritt-für-Schritt-Konfiguration in der Huawei FusionSolar App

Endkundenkonten (*Anlagenansicht / Plant View*) können weder Modbus-Sicherheitseinstellungen noch Netzregelungs-Parameter ändern. Verbinden Sie sich lokal über **Geräteinbetriebnahme (Device Commissioning)** mit **Installateur**-Rechten.

### 3.1 Lokalen Inbetriebnahmemodus starten
1. **Schalten Sie mobile Daten AUS** auf Ihrem Smartphone (WLAN bleibt EIN, damit Android/iOS den Datenverkehr nicht am Offline-Hotspot des Wechselrichters vorbeileitet).
2. Öffnen Sie die **FusionSolar App** -> tippen Sie auf **Ich (Me)** (oder **Services**) -> wählen Sie **Geräteinbetriebnahme (Device Commissioning)**.
3. Scannen Sie den QR-Code seitlich am **SUN2000-Wechselrichter** (oder auf der Vorderseite des **EMMA-A02**-Moduls).
4. Wählen Sie **Installateur (Installer)** und melden Sie sich mit den lokalen Huawei-Installateurzugangsdaten der Anlage an.

### 3.2 Modbus TCP auf `SDongleA-05` freischalten (Topologie A)
1. Navigieren Sie zu: **`Einstellungen -> Kommunikationskonfiguration -> Dongle-Parametereinstellungen -> Modbus-TCP`** (*`Settings -> Communication Configuration -> Dongle Parameter Settings -> Modbus-TCP`*).
2. Ändern Sie **Verbindung (Connection)** von *Deaktiviert* auf **`Aktivieren (uneingeschränkt) / Enable (unrestricted)`** (oder *Aktivieren (eingeschränkt)* mit der exakten statischen IPv4 Ihrer GEMS-Appliance).
3. Tippen Sie auf **Bestätigen / Speichern**.
4. Prüfen Sie **`Einstellungen -> Kommunikationskonfiguration -> RS485_1`**: Bestätigen Sie **Protokoll** = `MODBUS`, **Baudrate** = `9600` und notieren Sie die **Kommunikationsadresse** (Standard `1`; kaskadierte Slave-Wechselrichter nutzen `2`, `3` usw.).
5. *(Alternative per Remote-Desktop)*: Im **FusionSolar Webportal** (Installateur-Login) unter **Anlagen -> Geräteverwaltung -> SDongle auswählen -> Konfiguration -> Verbindungsparameter -> Modbus TCP -> `Enable (unrestricted)`**.

### 3.3 Modbus TCP auf `EMMA-A02` freischalten (Topologie B)
1. Verbinden Sie sich in der **Geräteinbetriebnahme (Device Commissioning)** als **Installateur** mit dem **EMMA-A02**.
2. Navigieren Sie zu: **`Einstellungen -> Kommunikationskonfiguration -> Modbus TCP`**.
3. Setzen Sie **Verbindung (Connection)** = **`Aktivieren (Enable)`**.
4. Setzen Sie **TLS-Verschlüsselung (TLS Encryption)** = **`Deaktivieren (Disable / OFF)`** *(zwingend für Standard-Modbus-TCP auf Port `502`)*.
5. Setzen Sie **Client-IP-Adresse** = **Exakte statische IPv4 Ihres GEMS Controllers** (z. B. `192.168.1.50`). **Geben Sie niemals `0.0.0.0` ein** — `EMMA-A02` lehnt Wildcard-Adressen mit `TCP RST` ab.
6. Belassen Sie in den EMMA-Energiemoduseinstellungen **Betriebsmodus (Working Mode)** auf **`Maximaler Eigenverbrauch (Maximum Self-Consumption)`** und lassen Sie EMMAs Cloud-KI / zeitbasierte TOU-Steuerung **deaktiviert**, damit EMMA keine widersprüchlichen Batteriebefehle sendet.

### 3.4 Zwingende LUNA2000-Batterieparameter in FusionSolar

Navigieren Sie zu **`Einstellungen -> Energiesteuerung`** (bzw. **`Geräteüberwachung -> ESS (LUNA2000) -> Parametereinstellungen`**) und stellen Sie jeden nachfolgenden Parameter ein:

| FusionSolar-Parameter | Erforderliche Einstellung | Technischer Grund |
| :--- | :--- | :--- |
| **Betriebsmodus (`Working Mode`)** | **`Maximum Self-Consumption`** *(mit Huawei-Zähler / EMMA)*; **`Fixed Charge/Discharge` (0 Zeitfenster)** oder **`Fully Fed to Grid`** *(zählerlose Topologie D, falls Eigenverbrauch nicht wählbar)* | Dient als saubere Hardware-Basis (aktivieren Sie niemals interne *Time-of-Use (TOU)*-Timer, da diese gegen GEMS arbeiten). In Topologie D ohne Huawei-Zähler, wenn FusionSolar *Maximum Self-Consumption* sperrt, wählen Sie `Fixed Charge/Discharge` mit leerem Zeitplan, damit GEMS ungehindert per Modbus steuern kann. |
| **Aus AC laden (`Charge from AC`)** | **`Aktivieren (Enable)`** | Verursacht im normalen Eigenverbrauch *keine* spontane Netzladung, erteilt der Firmware jedoch die Freigabe, damit GEMS bei negativen/günstigen Börsenstrompreisen sowie zur Winter-Mindestladung aus dem Netz laden darf. |
| **Abschalt-SOC Netzladen (`Grid Charge Cutoff SOC`)** | **`100 %`** | Verhindert, dass die Huawei-Firmware die Netzladung z. B. bei 80 % vorzeitig abbricht, wenn GEMS in negativen Spot-Stunden 95–100 % ansteuert. GEMS setzt exakte Ziel-SOC-Werte je Regel durch. |
| **Maximale Ladeleistung** | **Hardware-Nennmaximum** *(z. B. `2500 W`, `5000 W`, `10500 W`)* | Sichert den vollen Ladedurchsatz für PV-Ertragsspitzen und Aufnahme günstiger Börsenstrompreise. |
| **Maximale Entladeleistung** | **Hardware-Nennmaximum** *(z. B. `2500 W`, `5000 W`, `10500 W`)* | Stellt sicher, dass sofortige volle Entladeleistung zur Spitzenlastkappung verfügbar ist. |
| **Ladeschluss-SOC (`End-of-Charge SOC`)** | **`100 %`** | Ermöglicht periodisches 100 %-Top-Balancing der LiFePO4-Zellen zur dauerhaften Kalibrierung des LUNA2000-BMS. |
| **Entladeschluss-SOC (`End-of-Discharge SOC` / Min-SOC)** | **`5 % – 10 %`** *(netzparallel)* / **`15 % – 20 %`** *(mit Backup Box)* | Nutzen Sie `5 %` im Frühjahr/Sommer für maximale nutzbare Kapazität, `10 %` im tiefen Winter gegen Tiefentladungs-Wartungsladungen oder `15–20 %`, falls eine Huawei Backup Box / SmartGuard verbaut ist. |

### 3.5 Wirkleistungssteuerung & Prüfung des Smart Power Sensors
- **Wirkleistungssteuerungsmodus** (`Settings -> Power Adjustment -> Active Power Control`): Auf **`Unbegrenzt (Unlimited / No limit)`** stellen, sofern Ihr Verteilnetzbetreiber kein festes Hardware-Limit vorschreibt. Eine statische *Nulleinspeisung* in FusionSolar blendet GEMS während rentabler Einspeisestunden (und flämischer GSC-Zeiten) aus — belassen Sie FusionSolar auf `Unlimited` und überlassen Sie GEMS die dynamische Einspeisebegrenzung und Negativpreis-Abregelung!
- **Closed-Loop-Controller:** Bei Einzelwechselrichtern auf **`Wechselrichter (Inverter)`** stellen (schnellster Hardware-Regelkreis), bei Master-Slave-Kaskaden auf **`SDongle / SmartLogger`**.
- **Polaritätsprüfung der CT-Klemmen (`DTSU666-H` / `DDSU666-H`):** Prüfen Sie in der Live-Energieflussansicht von FusionSolar, dass beim Einschalten einer ca. 2 kW starken ohmschen Last (z. B. Wasserkocher) der Netzbezug auf der passenden Phase um +2 kW ansteigt, und stellen Sie sicher, dass die physischen CT-Pfeile (`K -> L`) **vom Hauptzähler in Richtung Hausverbraucher** zeigen.

---

## 4. Einbindung der Huawei-Hardware in GEMS

Trennen Sie Ihr Smartphone vom Inbetriebnahme-WLAN des Wechselrichters, öffnen Sie GEMS im Browser, wechseln Sie zu **Einstellungen**, klicken Sie auf das **Schloss-Symbol 🔒** und geben Sie Ihre **Installateur-PIN** ein, um den **Zertifizierten Installateurmodus** zu entsperren.

### 4.1 Schritt 1 — Primären Netzzähler einbinden (`Einstellungen -> Geräte -> Smart Meter`)
- **Mit digitalem P1-Zähler (empfohlen):** Fügen Sie **`P1 Serial Meter`** (`p1_serial`) über seinen persistenten `/dev/serial/by-id/...`-Adapter-Chip hinzu (bei deutschen mME/iMSys entsprechend `sml_usb_ir`). GEMS priorisiert den eigenständigen Hauptzähler automatisch für Spitzenlastschutz und koordiniert sich nahtlos mit dem Huawei-Wechselrichter.
- **Mit Huawei `EMMA-A02` (ohne P1-Port):** Fügen Sie **`Huawei EMMA-A02 / DTSU666-H Smart Power Sensor`** (`huawei_emma`) mit der statischen EMMA-IP, TCP-Port `502` und Modbus-ID `1` hinzu (oder `/dev/serial/by-id/...` mit Modbus-ID `11` für einen direkt angeschlossenen RS-485 `DTSU666-H`).

### 4.2 Schritt 2 — `Huawei Hybrid Inverter` einbinden (`Einstellungen -> Geräte -> Wechselrichter / Solar`)

| GEMS-Gerätefeld | Empfohlener Wert | Bedeutung |
| :--- | :--- | :--- |
| **Gerätename** | `Huawei SUN2000 + LUNA2000` | Eindeutige Bezeichnung in Dashboard-Diagrammen, Logger und PDF-Berichten. |
| **Geräte-Template** | `Huawei Hybrid Inverter` (`huawei_inverter`) | Aktiviert natives `250 ms`-SDongle-Frame-Pacing, dynamische Live-BMS-Limits und 10-Min-Totmann-Sicherheit. |
| **IP-Adresse oder serieller Port** | Statische IP von SDongle / EMMA (z. B. `192.168.1.120`) oder `/dev/serial/by-id/...` | Reservierte LAN-IPv4-Adresse (oder persistenter serieller Adapterpfad für Topologie C). |
| **TCP-Port** | `502` | Standard-Modbus-TCP-Port für `SDongleA-05`, `EMMA-A02` und `SmartLogger3000`. |
| **Modbus-ID** | `1` *(Standard)*; `2, 3...` *(kaskadierte Slaves)* | Muss exakt der `RS485_1 Communication Address` in FusionSolar entsprechen (prüfen, ob `1`, `2` oder `16`). |
| **Nennleistung (`Rated Power`, kW)** | Exakte AC-Nennleistung laut Typenschild (z. B. `4.6`, `5.0`, `10.0`) | **Erforderlich**, damit GEMS exakte `0,1 %`-Prozent-Sollwerte bei der PV-Abregelung berechnet. |
| **Abregelung erlauben (`Allow Curtailment`)** | **`Aktiviert (✓)`** | Erlaubt GEMS, die SUN2000-Wirkleistung bei negativer Einspeisevergütung zu drosseln. |
| **Abfrageintervall (`Poll Interval`, s)** | **`10`** *(SDongleA-05)* / **`5`** *(EMMA-A02 oder RS-485)* | GEMS wählt für Huawei automatisch `10 s`, um die CPU des SDongleA-05 zu schonen und die FusionSolar-Cloud-Synchronisation zu erhalten. |
| **Phasenverdrahtung (`Phase Wiring`)** | `Dreiphasig — L1-L2-L3` *(M1/MAP0/MB0)* oder exakte Phase `L1 / L2 / L3` *(1P L1)* | Bei einem 1-phasigen `SUN2000-L1` an einem 3-phasigen Hausanschluss gewährleistet die exakte Phasenzuordnung präzisen Sicherungsschutz je Phase. |
| **Netzzähler verbunden? (`Grid Meter Connected?`)** | **`Aktiviert (✓)`** falls DTSU666-H / EMMA verdrahtet; **`Deaktiviert (☐)`** ohne Huawei-Zähler | Immer aktiviert lassen, wenn ein Huawei-Zähler am Wechselrichter hängt. *Nur* deaktivieren, wenn ausschließlich ein P1-Zähler den LUNA2000-Eigenverbrauch steuert. |
| **Batterie verbunden? (`Battery Connected?`)** | **`Aktiviert (✓)`** falls LUNA2000 angeschlossen | Aktiviert SOC- & Leistungsabfrage sowie bidirektionale Steuerung des LUNA2000. |
| **Batteriekapazität (`Battery Capacity`, kWh)** | Gesamte nutzbare kWh (z. B. `5.0`, `10.0`, `15.0`, `6.9`, `13.8`, `20.7`) | Erforderlich für den **dynamischen 24h-Prognose-Optimierer** und die Ladedauerberechnung des **Winter-Fallbacks**. |

---

## 5. Optimale GEMS-Einstellungen für den Bestbetrieb

### 5.1 Standort, Solarprognose & physische Netzlimits (`Einstellungen -> Strategie`)
1. **Geografischer Standort:** Stellen Sie die `Zeitzone` (`Europe/Berlin`, `Europe/Brussels` oder `Europe/Amsterdam`) ein, geben Sie die `Adresse` ein, klicken Sie auf **Koordinaten ermitteln (Lookup Lat/Lon)** und aktivieren Sie **`Open-Meteo Solarprognose aktivieren`**. So verhindert GEMS, dass der LUNA2000 nachts kostenpflichtig aus dem Netz geladen wird, wenn ein sonniger Tag bevorsteht.
2. **Hausanschluss & Limits:** Stellen Sie `Nennstrom (A)` und `Phasenlimit (A)` auf Ihre Hausanschlusssicherung ein (z. B. `25 A`, `32 A`, `40 A`), wählen Sie das exakte `Netzsystem` (`1-phasig 230V`, `3-phasig 400V` oder `3-phasig 230V Dreieck`) und belassen Sie den `Zähler-Offline-Fallback-Strom` auf **`0 A — EV-Laden pausieren`**.

### 5.2 Regionale Strategieprofile

- **Flandern / Belgien (`Flanders Mode — Spitzenlastkappung`):**
  - `Optimierungsmodus`: **`Flanders Mode (Peak Shaving)`**
  - `Kapazitätsspitzen-Limit (kW)`: **`2,5 kW`** (gesetzliches Minimum) oder **`3,0–3,5 kW`** bei Wärmepumpe + Wallbox. Die **intelligente adaptive Obergrenze** passt sich automatisch an, falls im Kalendermonat eine unvermeidbare höhere 15-Minuten-Spitze auftritt.
  - `Puffer Spitzenlastkappung (W)`: **`200 W`** bei Ethernet / EMMA-A02 (**`250 W`**, wenn SDongleA-05 per WLAN angebunden ist).
  - `Hochlauf-Hysterese (W)`: **`500 W`**.
  - `Aktive Wechselrichter-Abregelung`: **`Aktiviert (✓)`**, `Basis-Einspeisepreis-Schwelle`: **`0,00 €/kWh`** und **`Grünstromzertifikate (GSC)`**: **`0 €`** für moderne PV-Anlagen oder Ihren exakten Fördersatz (`250 €`, `350 €`, `450 €`), damit der SUN2000 niemals abregelt, solange Zertifikate die Netzeinspeisung netto rentabel halten.
- **Niederlande (`Netherlands Mode — Smart Saldering`):**
  - `Optimierungsmodus`: **`Netherlands Mode (Smart Saldering)`**
  - `Aktive Wechselrichter-Abregelung`: **`Aktiviert (✓)`**, `Basis-Einspeisepreis-Schwelle`: **`0,00 €/kWh`** (oder die Rückspeisekosten-Schwelle Ihres Anbieters). PV-Überschuss lädt zuerst LUNA2000 und E-Autos und regelt den SUN2000 bei vollem Speicher in Stunden mit negativer Vergütung stufenlos ab.
- **Festpreis- / Zweitarif (`Eco Mode`):**
  - `Optimierungsmodus`: **`Eco (Max Self-Consumption)`** — maximiert reinen PV-Eigenverbrauch und Sicherungsschutz ohne unnötige Netzzyklen.

### 5.3 Optimale LUNA2000-Arbitrage, Verschleißschutz & Wintereinstellungen
1. Konfigurieren Sie unter **`Einstellungen -> Energievertrag`** Ihr exaktes Anbieter-Preset, die Netzentgelte (`Fluvius`, `ORES`, `RESA`, `SIBELGA` bzw. deutsche Netzentgelte) sowie die Mehrwertsteuer (`6 %` BE / `21 %` NL / `19 %` DE).
2. Unter **`Einstellungen -> Strategie -> Batterie-Netzladen & Arbitrage`**:
   - **`Ladestrategie-Modus`**: **`Dynamic 24h Forecast (Solar- & Lastmodellierung)`** (optimal für dynamische Day-Ahead-Verträge).
   - **`Batterie-Verschleißkosten (€/kWh)`**: **`0,04 €/kWh`** (`0,03–0,05 €/kWh`). Berücksichtigt LiFePO4-Zellalterung sowie ca. 12–15 % AC-DC-AC-Umwandlungsverluste, sodass GEMS den LUNA2000 nicht bei winzigen Preisschwankungen zyklisiert.
   - **`Obergrenze Netzladen (€/kWh)`**: **`0,08 €/kWh`** (oder `0,00 €/kWh` für reines Netzladen bei Negativpreisen).
   - **`Untergrenze Netzentladen (€/kWh)`**: **`0,35 €/kWh`** (reserviert den Speicher für den Eigenverbrauch, solange Einspeisepreise nicht stark ansteigen).
   - **`Winter- / Schwachlicht-Netzladungs-Fallback`**: **`Aktiviert (✓)`** mit `Niedrig-SOC-Auslöser` = **`25 %`**, `Fallback-Ziel-SOC` = **`65 %`** und `Günstigste Stunden` = **`2 Stunden`** (`3 Stunden` bei LUNA2000-Türmen ≥ 15 kWh, damit die Ladeleistung sicher unter dem flämischen 2,5-kW-Limit bleibt).

### 5.4 Koordination mit Wallboxen (RAEDIAN) ohne Entladen des LUNA2000
- Verbinden Sie Ihre Wallbox (z. B. **RAEDIAN NEO / NEX / Gemini**) direkt über lokales **Modbus TCP** mit GEMS (`Einstellungen -> Geräte -> Wallbox / EV Charger`).
- Nutzen Sie im Dashboard `PV Only (Solar)` oder `Eco / Smart` für das PV-Überschussladen tagsüber.
- Um Ihr Elektrofahrzeug in günstigen Nachtstunden aus dem Netz zu laden, **ohne dabei den LUNA2000-Heimspeicher ins Auto zu entladen**, legen Sie eine **Batterie-Kostenoptimierungsregel** (`Einstellungen -> Strategie -> Regelbasierte Batterie-Kostenoptimierung`) mit **Aktion** = **`Halten (Hold / Leerlauf / kein Export)`** für Ihr nächtliches Ladefenster (z. B. `01:00 – 05:00`) an. So bleibt die volle LUNA2000-Kapazität für die teure Morgenspitze erhalten.

---

## 6. Prüf-Checkliste & Fehlerbehebung

### 6.1 Prüfung nach der Inbetriebnahme
1. Bestätigen Sie unter `Einstellungen -> Verbundene Geräte`, dass `Huawei Hybrid Inverter` **`● Online`** anzeigt, und prüfen Sie Live-Spannung, SOC %, Leistung sowie die erkannten **Firmware-Versionen von Dongle / EMMA / Wechselrichter / Batterie** direkt auf der Gerätekarte und über **Debug** (wird ebenso automatisch unter **Verbundene Modbus- & Netzwerk-Hardware** in **GRID-EMS-SERVER** angezeigt).
2. Schalten Sie einen ca. 2 kW starken Haushaltsverbraucher ein und verifizieren Sie im **Dashboard**, dass sich Hausverbrauch sowie Netzbezug bzw. Batterieentladung in die erwartete positive Richtung bewegen.
3. Prüfen Sie im Tab **Logger** den Eintrag `HuaweiInverterPoller` auf saubere Abfragen ohne Timeouts oder ungültige Registerfehler.
4. Vergewissern Sie sich, dass die **FusionSolar App** des Hausbesitzers weiterhin alle 5 Minuten Cloud-Telemetriedaten aktualisiert.
5. Exportieren Sie ein portables JSON-Backup (`Einstellungen -> Systeminfo -> Konfigurations-Backup exportieren`) und klicken Sie auf das Schloss-Symbol 🔒, um den **Zertifizierten Installateurmodus** wieder zu sperren.

### 6.2 Schnelle Fehlerbehebungs-Matrix

| Symptom | Ursache | Lösung |
| :--- | :--- | :--- |
| **`Connection refused` / `TCP RST` auf `:502`** | Modbus TCP in FusionSolar deaktiviert oder bei EMMA-A02 TLS EIN / falsche Client-IP | Auf dem SDongle `Modbus-TCP = Enable (unrestricted)` aktivieren; auf EMMA-A02 TLS deaktivieren und exakte GEMS-IPv4 freigeben (niemals `0.0.0.0`). |
| **Häufige `i/o timeout` / `request timed out` / `server device busy`** | Zweiter Modbus-Client fragt `:502` ab, schwaches 2,4-GHz-WLAN am `SDongleA-05` oder Abfrageintervall `< 8 s` | Zweiten Polling-Client stoppen, kabelgebundenes Ethernet am `SDongleA-05` anschließen und `Poll Interval` in GEMS auf **`10 s`** belassen. |
| **TCP verbindet, aber Lesezugriffe scheitern (`Slave failure`)** | Falsche `Modbus ID` | `Modbus ID` in GEMS an die `RS485_1 Communication Address` in FusionSolar anpassen (meist `1`, mitunter `2` oder `16`). |
| **LUNA2000 ignoriert Zwangs-Netzladung oder meldet `server device failure`** | `Charge from AC` deaktiviert, zu niedriger Abschalt-SOC, zählerlose Topologie D in zählerabhängigem Modus oder veraltete SDongle-/SUN2000-FW | `Charge from AC = Enable`, `Grid Charge Cutoff SOC = 100 %`, `Max Charge/Discharge Power = Nennmaximum` setzen; ohne Huawei-Zähler `Grid Meter Connected?` in GEMS deaktivieren (und `Fixed Charge/Discharge` mit 0 Zeitfenstern wählen, falls FusionSolar Eigenverbrauch blockiert); SDongle-FW auf `V200R022C10SPC118+` aktualisieren. |
| **Batterie lädt bei steigender Hauslast** | Verdrehte `DTSU666-H`-CT-Klemmen oder vertauschte Spannungspfad-Phasen | Sicherstellen, dass die CT-Pfeile (`K -> L`) **Netz -> Haus** zeigen und die Spannungsleitungen `L1/L2/L3` exakt zu `CT-A/B/C` passen. |
| **Offline nach Huawei-Firmware-Update** | Firmware-Update hat SDongle Modbus TCP auf *Deaktiviert* zurückgesetzt | `Modbus-TCP = Enable (unrestricted)` in den FusionSolar-Installateureinstellungen erneut aktivieren. |
