# GEMS P1- & Optisches SML/D0-Smart-Meter-Handbuch

> 🌐 **Sprache / Language / Taal / Langue:** [English](../p1_port_manual.md) | [Nederlands](../nl/p1_port_manual.md) | [Français](../fr/p1_port_manual.md) | **Deutsch**

Dieses Handbuch bietet eine vollständige Anleitung zum Anschluss des **GEMS Controllers** an digitale Stromzähler in Deutschland und den Benelux-Staaten — sowohl über den **P1-Port** (DSMR 5.0.2 / belgisches e-MUCS v1.4 RJ12) als auch über **deutsche optische IR-Smart-Meter** (*moderne Messeinrichtung* `mME` & *intelligentes Messsystem* `iMSys` per USB SML v1 / IEC 62056-21 Modus D0), einschließlich unterstützter Zählermodelle, Pinbelegungen, PIN-/Port-Freischaltung und Konfiguration in der GEMS-Weboberfläche.

---

## 1. Funktionsweise der P1-Kundenschnittstelle

Moderne digitale Stromzähler in Belgien (**Fluvius, Sibelga, ORES, RESA**), den Niederlanden (**Liander, Enexis, Stedin**) und Luxemburg (**Creos**) verfügen über eine mit **P1** gekennzeichnete RJ12-Kundenschnittstelle. *(Für deutsche mME-/iMSys-Zähler mit optischer DIN-43863-5-IR-Schnittstelle siehe Abschnitt 5b.)*

Der P1-Port überträgt geeichte, abrechnungsrelevante Energiedaten direkt aus dem Zähler mit hoher Frequenz an GEMS (im 1-Sekunden-Takt bei DSMR-5.0- / Fluvius-Zählern).

### Von GEMS erfasste Messwerte
| Messgröße | Intervall | Rolle in der GEMS-Optimierung |
| :--- | :--- | :--- |
| **Aktuelle Wirkleistung Netzbezug (W)** | Jede 1 s | Aktiviert Spitzenlastkappung (Flandern), Heimspeicher-Entladung oder Wallbox-Drosselung bei Lastspitzen. |
| **Aktuelle Wirkleistung Netzeinspeisung (W)** | Jede 1 s | Speist Überschuss gezielt in Heimspeicher, Wallbox (6 A–32 A) oder SG-Ready-Wärmepumpe zur Maximierung des Eigenverbrauchs. |
| **Phasenstrom (A) & Spannung (V)** | Jede 1 s | Überwachung von L1, L2 und L3 für Phasen-Lastausgleich, VDE-AR-N-4105-*Schieflastbegrenzung* und Hauptsicherungsschutz. |
| **Maximale monatliche 15-Min-Spitzenlast (kW)**<br>`OBIS 1-0:1.6.0` | Jedes Telegramm | Offizieller 15-Minuten-Spitzenmittelwert des laufenden Monats, genutzt durch die **Smart Adaptive Ceiling** in GEMS. |
| **Kumulierter Netzbezug / Netzeinspeisung (kWh)** | Jedes Telegramm | Geeichte Abrechnungszählwerke (Tarif 1 Tag / HT & Tarif 2 Nacht / NT) für exakte Energieberichte. |
| **Digitaler Gaszähler (m³)**<br>`0-n:24.1.0(003)` + `24.2.1` / `24.2.3` | Alle 5–60 min | Erdgasverbrauch, drahtlos per M-Bus vom Gaszähler an den Stromzähler übertragen (inkl. belgischem temperaturkompensiertem Register `24.2.3`). |
| **Digitaler Wasserzähler (m³ / L)**<br>`0-n:24.1.0(007)` + `24.2.1` | Alle 5–60 min | Trinkwasserverbrauch über M-Bus, sofern der Wasserversorger mit dem Stromzähler gekoppelt ist (z. B. Flandern **Pidpa**, **De Watergroep**, **Farys**, **Water-link** über Fluvius; in NL werden auch separate WLAN-/P1-Wassersensoren wie HomeWizard Watermeter, YouLess oder ESPHome unterstützt). |

---

## 2. Unterstützte Zähler & Übertragungsparameter

| Region / Netzbetreiber | Gängige Zählermodelle | Standard | Serielle Baudrate |
| :--- | :--- | :--- | :--- |
| **Fluvius (Flandern, BE)** | Sagemcom T211 (3-phasig), S211 (1-phasig), Landis+Gyr E360 | e-MUCS v1.4 / DSMR 5.0.2 | **115.200 Baud** (8N1) |
| **Sibelga (Brüssel, BE)** | Sagemcom T211 / S211 | e-MUCS v1.4 / DSMR 5.0.2 | **115.200 Baud** (8N1) |
| **ORES / RESA (Wallonie, BE)** | Sagemcom T211 / Landis+Gyr E360 | e-MUCS v1.4 / DSMR 5.0.2 | **115.200 Baud** (8N1) |
| **Niederlande (NL)** | Landis+Gyr E350/E360, Kaifa MA105/MA304, Iskra ME382 | DSMR 5.0.2 / DSMR 4.x | **115.200 Baud** (DSMR 5)<br>**9.600 Baud** (DSMR 4/3/2) |
| **Creos (Luxemburg)** | Sagemcom T210-D Smarty | e-MUCS / DSMR 5.0 | **115.200 Baud** (8N1) |
| **Deutschland (`DE` — MSB mME / iMSys)** | Holley DTZ541, ISKRAEMECO MT681/MT175, EMH eHZ/mME4.0, Easymeter Q3A, Landis+Gyr E320, Hager eHZ | Optisch IR nach DIN 43863-5 (Binäres **SML v1** & **IEC 62056-21 D0**) | **9.600 Baud** (8N1; optional 7E1 D0) |

---

## 3. Physische & Elektrische Pinbelegung (RJ12 vs. RJ11)

Die P1-Buchse am Smart Meter ist eine modulare **6P6C**-Buchse (6 Positionen, 6 Kontakte — RJ12).

### Kann ein 4-adriges Standard-RJ11-Kabel verwendet werden?
**Ja.** Standard-Telefonstecker sind **RJ11 (6P4C)**. Sie passen in die 6P6C-Buchse und kontaktieren die mittleren **Pins 2, 3, 4 und 5**. Da GEMS über USB mit dem GEMS Controller verbunden ist, bezieht der USB-Adapter seine 5-V-Versorgung über den USB-Port des Controllers — Pin 1 (+5 V vom Zähler) ist daher optional.

### Vergleich der Pinbelegung
| Pin | Signalname | Elektrische Funktion | RJ12 (6P6C) | RJ11 (6P4C) |
| :---: | :--- | :--- | :---: | :---: |
| **Pin 1** | **+5V Versorgung** | +5 VDC Ausgang (bis 250 mA bei DSMR 5.0). Versorgt externe Dongles. | Ader 1 | *Nicht belegt* |
| **Pin 2** | **Data Request (RTS)** | Eingang. **Muss auf HIGH (+5 V) liegen**, um die Telegrammübertragung zu starten. | Ader 2 | Ader 1 |
| **Pin 3** | **Data Ground (GND)** | Signal-Bezugsmasse. | Ader 3 | Ader 2 |
| **Pin 4** | **Reserviert (NC)** | Nicht verbunden. | Ader 4 | Ader 3 |
| **Pin 5** | **Data Output (TxD)** | Invertierter Open-Collector-Seriellausgang (0 V = Mark / Logisch 1). | Ader 5 | Ader 4 |
| **Pin 6** | **Power Ground (GND)** | Versorgungsmasse (im Zähler intern mit Pin 3 verbunden). | Ader 6 | *Nicht belegt* |

```
   RJ12 (6P6C) Steckerbelegung             RJ11 (6P4C) Steckerbelegung
  ┌─────────────────────────┐             ┌─────────────────────────┐
  │  [1] [2] [3] [4] [5] [6]│             │  [ ] [1] [2] [3] [4] [ ]│
  │   │   │   │   │   │   │ │             │       │   │   │   │     │
  │  +5V RTS GND  NC TXD GND│             │      RTS GND  NC TXD    │
  │                         │             │                         │
  │       Rastnase          │             │       Rastnase          │
  │     (Rückseite)         │             │     (Rückseite)         │
  └───────────┬─┬───────────┘             └───────────┬─┬───────────┘
```

---

## 4. Anschluss des offiziellen aktiven P1-Kabels

Digitale P1-Zähler liefern ein **invertiertes Open-Collector-Seriellsignal** auf Pin 5 und verlangen einen aktiven Pegel auf Pin 2 (RTS). Passive Standard-Telefonkabel können den P1-Port nicht auslesen.

1. Stecken Sie den **RJ12-(6P6C-)Stecker** des **offiziellen aktiven GEMS P1-Kabels** in den P1-Port Ihres digitalen Zählers.
2. Verbinden Sie den **USB-Stecker** mit einem freien USB-Port am **GEMS Controller**.
3. Verlegen Sie das Kabel mit Abstand zu hochstromführenden AC-Leitungen von Wechselrichtern oder Wallboxen.

## 5. Freischaltung des P1-Ports beim Netzbetreiber

In Belgien ist der P1-Port bei Auslieferung aus Datenschutzgründen elektronisch gesperrt.

### Freischaltung bei Fluvius (Flandern, Belgien)
1. Melden Sie sich bei [Mijn Fluvius](https://www.fluvius.be) an.
2. Öffnen Sie **Meters & Aansluitingen** &rarr; wählen Sie Ihren Stromzähler (EAN-Code).
3. Suchen Sie **„Poorten digitaal beheer (P1 en S1)“** &rarr; klicken Sie auf **„Activeer gebruikerspoorten“**.
4. Die Funk-Freischaltung erfolgt innerhalb von 15 Minuten bis 72 Stunden.
5. **Bestätigung im Zählerdisplay:**
   - **GESPERRT:** Geschlossenes Schloss-Symbol (🔒) über „P1“.
   - **AKTIV:** Das Schloss-Symbol verschwindet; stattdessen erscheint ein nach unten zeigendes Dreieck (▼) über „P1“.

*(In den Niederlanden sind Smart Meter nach DSMR 4 und DSMR 5 standardmäßig freigeschaltet.)*

---

## 5b. Deutscher mME-/iMSys-Optik-IR-Lesekopf & PIN-Freischaltung (`sml_usb_ir`)

Deutsche digitale Stromzähler (*moderne Messeinrichtungen* `mME` und *intelligente Messsysteme* `iMSys`) besitzen keine RJ12-P1-Buchse, sondern eine runde **magnetische optische Infrarot-(IR-)Schnittstelle nach DIN 43863-5** auf der Gerätefront, die im Sekundentakt binäre **SML-v1**- (Smart Message Language) oder **IEC-62056-21-Modus-D0**-ASCII-OBIS-Telegramme sendet.

1. **Kostenlose 4-stellige Zähler-PIN anfordern:** Fordern Sie die 4-stellige PIN Ihres Zählers bei Ihrem *Messstellenbetreiber (MSB)* bzw. lokalen Verteilnetzbetreiber (VNB) an.
2. **Erweiterte `INFO`-Telemetrie per Taschenlampe freischalten:** Standardmäßig übertragen deutsche Zähler nur gerundete kWh-Zählwerke (`1.8.0` / `2.8.0`) und blenden die aktuelle Wirkleistung (`16.7.0` / `15.7.0` in Watt) aus. Geben Sie die 4-stellige PIN über Lichtimpulse mit einer Taschenlampe am optischen Sensor des Zählers ein, navigieren Sie zu **`InF`** -> setzen Sie **`InF = On`**, und stellen Sie **`PIn = OFF`**, damit die Live-Wattleistung auch nach einem Stromausfall dauerhaft freigeschaltet bleibt.
3. **Magnetischen USB-IR-Lesekopf aufsetzen:** Setzen Sie einen kompatiblen optischen USB-IR-Lesekopf so auf den runden Metallring an der Zählerfront, dass das Kabel gerade nach unten zeigt (`6-Uhr-Ausrichtung`), und stecken Sie den USB-Stecker in den **GEMS Controller**.
4. **Template `sml_usb_ir` in GEMS auswählen:** Wählen Sie unter **Einstellungen &rarr; Geräte &rarr; + Gerät hinzufügen &rarr; Smart Meter** das Template **German mME / iMSys Optical IR Head (USB SML & IEC 62056-21 D0)**, wählen Sie den persistenten USB-Pfad `/dev/serial/by-id/...`, prüfen Sie die Baudrate **`9600`** (`8N1`) und setzen Sie das Abfrageintervall auf **`1` Sekunde**. GEMS dekodiert automatisch die Netto-Wirkleistung (`16.7.0`, `15.7.0` oder `1.7.0 - 2.7.0`), Gesamt-Netzbezug/-einspeisung (`1.8.0` / `2.8.0`) sowie Phasenströme und -spannungen (`31.7.0`/`51.7.0`/`71.7.0`, `32.7.0`/`52.7.0`/`72.7.0`) für Echtzeit-**§14a-EnWG-*EMS-Steuerung***, die **60-%-Einspeisebegrenzung nach *Solarspitzengesetz*** und die ***Schieflastbegrenzung* nach VDE-AR-N 4105**.

---

## 6. Smart Meter in der GEMS-Weboberfläche konfigurieren

1. Öffnen Sie im Browser `http://ems.local`.
2. Gehen Sie zu **Einstellungen &rarr; Geräte** (entsperren Sie den **Zertifizierten Installateurmodus** für Elektrofachkräfte über das Schloss-Symbol).
3. **1-Klick-Auto-Erkennung (Empfohlen):** Klicken Sie in der Kopfzeile *Gerät hinzufügen* auf **Serielle Geräte automatisch erkennen** (oder nutzen Sie **Scanner &rarr; Serielle Ports scannen &rarr; + Konfigurieren**). GEMS erkennt Ihren DSMR-/e-MUCS-P1-Zähler bzw. deutschen SML/D0-IR-Lesekopf, den persistenten `/dev/serial/by-id/*`-Kabelpfad sowie die Baudrate (`115200` oder `9600`) automatisch und füllt das Formular vor.
4. **Manuelle Auswahl:** Alternativ wählen Sie die Kategorie **Smart Meter**, selektieren **DSMR P1 RJ12 Serial Dongle (/dev/serial/by-id)** (bzw. `sml_usb_ir` für Deutschland) und prüfen:
   - **Gerätename:** `Hauptnetzanschlusszähler` (z. B. `Grid Main Smart Meter`)
   - **Serieller Port:** Persistenter Pfad `/dev/serial/by-id/...` (oder **Automatisch erkennen** neben dem Feld anklicken)
   - **Baudrate:** `115200` (Fluvius / DSMR 5) bzw. `9600` (DSMR 2/3/4 oder deutsches SML/D0)
   - **Abfrageintervall:** `1` Sekunde
5. Klicken Sie auf **Gerät hinzufügen**. Die Live-Telemetrie erscheint sofort auf dem Dashboard.

---

## 7. Fehlerbehebung

| Symptom | Wahrscheinliche Ursache | Lösung |
| :--- | :--- | :--- |
| **Unlesbare Zeichen oder ungültige Frames** | Passives Kabel ohne Signalinvertierung oder falsche Baudrate | Offizielles aktives P1-USB-Kabel verwenden und Baudrate auf `115200` (DSMR 5.0) bzw. `9600` (ältere Zähler) setzen. |
| **Zähler offline / keine Daten** | P1-Port noch beim Netzbetreiber gesperrt oder Stecker nicht eingerastet | Prüfen, ob das Schloss-Symbol (🔒) verschwunden und das Dreieck (▼) im Display sichtbar ist. RJ12 neu einstecken und **Scanner &rarr; Serielle Ports scannen** ausführen. |
| **Port-Tausch nach Neustart** | Mehrere USB-Seriell-Adapter angeschlossen | Immer über **Scanner &rarr; Serielle Ports scannen** einbinden, damit GEMS den persistenten Pfad `/dev/serial/by-id/...` speichert. |
| **Sporadische `DSMR CRC mismatch`-Meldungen** | Elektromagnetische Störungen oder passiver P1-Splitter | P1-Kabel entfernt von AC-Leistungsleitungen verlegen und bei Mehrfachnutzung einen aktiven, extern versorgten P1-Splitter einsetzen. |
| **Deutscher SML/D0-Zähler zeigt `kWh`, aber `0 W` Live-Leistung** | Zähler-`INFO`-Menü noch PIN-gesperrt (`InF = OFF`) oder IR-Lesekopf verdreht | 4-stellige MSB-PIN per Taschenlampenimpulsen entsperren (`InF = On`, `PIn = OFF`) und magnetischen USB-IR-Lesekopf mit Kabel gerade nach unten (`6 Uhr`) ausrichten. |
