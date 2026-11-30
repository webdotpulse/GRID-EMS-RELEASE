# GEMS P1 Slimme Meter & Kabelhandleiding

> 🌐 **Taal / Langue / Language:** [English](../p1_port_manual.md) | **Nederlands** | [Français](../fr/p1_port_manual.md)

Deze handleiding biedt volledige richtlijnen voor het aansluiten van de **GEMS Controller** op digitale elektriciteitsmeters via de **P1-poort** (DSMR 5.0.2 / Belgische e-MUCS v1.4), inclusief ondersteunde meters, RJ12 pinout, de officiële actieve P1-kabel, poortactivatie en GEMS UI-configuratie.

---

## 1. De P1-gebruikerspoort Begrijpen

Moderne digitale elektriciteitsmeters in België (**Fluvius, Sibelga, ORES, RESA**), Nederland (**Liander, Enexis, Stedin**) en Luxemburg (**Creos**) beschikken over een RJ12-klantinterface gemarkeerd met **P1**.

De P1-poort stuurt officiële, facturatienauwkeurige energiemetingen rechtstreeks vanuit de slimme meter met hoge frequentie naar GEMS (elke seconde op DSMR 5.0- en Fluvius-meters).

### Meetgegevens Verwerkt door GEMS
| Meetwaarde | Frequentie | Rol in GEMS-optimalisatie |
| :--- | :--- | :--- |
| **Actief Afnamevermogen uit het Net (W)** | Elke 1s | Activeert Vlaamse piekbewaking, batterij-ontlading of EV-terugregeling zodra het huisverbruik piekt. |
| **Actief Injectievermogen naar het Net (W)** | Elke 1s | Wordt gestuurd naar de thuisbatterij, EV-laden (6A–32A) of SG-Ready warmtepomp-boost voor maximaal zon-zelfverbruik. |
| **Fasestroom (A) & Fasespanning (V)** | Elke 1s | Bewaakt over fase L1, L2 en L3 voor fasebalancering en bescherming van de hoofdzekering. |
| **Maximale Maandelijkse Kwartierpiek (kW)**<br>`OBIS 1-0:1.6.0` | Elk telegram | Officieel geregistreerd maximaal 15-minuten kwartiervermogen van de lopende maand, gebruikt door het **Slim Adaptief Plafond**. |
| **Cumulatieve Afname/Injectie (kWh)** | Elk telegram | Fiscale telwerken (Tarief 1 Dag / Piek & Tarief 2 Nacht / Dal) voor 100% nauwkeurige energierapporten. |
| **Digitale Gasmeter (m³)**<br>`0-n:24.1.0(003)` + `24.2.1` / `24.2.3` | Elke 5–60 min | Aardgasverbruik draadloos via M-Bus doorgestuurd van de gasmeter naar de elektriciteitsmeter (inclusief Belgisch temperatuurgecompenseerd register `24.2.3`). |
| **Digitale Watermeter (m³ / L)**<br>`0-n:24.1.0(007)` + `24.2.1` | Elke 5–60 min | Drinkwaterverbruik via M-Bus wanneer de digitale watermeter aan de elektriciteitsmeter is gekoppeld (bijv. Vlaanderen: **Pidpa**, **De Watergroep**, **Farys**, **Water-link** via Fluvius; in Nederland worden daarnaast losse slimme watersensoren zoals HomeWizard Watermeter, YouLess of ESPHome ondersteund). |

---

## 2. Ondersteunde Meters & Transmissieparameters

| Regio / Netbeheerder | Veelvoorkomende Metermodellen | Standaard | Seriële Baudrate |
| :--- | :--- | :--- | :--- |
| **Fluvius (Vlaanderen, BE)** | Sagemcom T211 (3-fasig), S211 (1-fasig), Landis+Gyr E360 | e-MUCS v1.4 / DSMR 5.0.2 | **115.200 baud** (8N1) |
| **Sibelga (Brussel, BE)** | Sagemcom T211 / S211 | e-MUCS v1.4 / DSMR 5.0.2 | **115.200 baud** (8N1) |
| **ORES / RESA (Wallonië, BE)** | Sagemcom T211 / Landis+Gyr E360 | e-MUCS v1.4 / DSMR 5.0.2 | **115.200 baud** (8N1) |
| **Nederland (NL)** | Landis+Gyr E350/E360, Kaifa MA105/MA304, Iskra ME382 | DSMR 5.0.2 / DSMR 4.x | **115.200 baud** (DSMR 5)<br>**9.600 baud** (DSMR 4/3/2) |
| **Creos (Luxemburg)** | Sagemcom T210-D Smarty | e-MUCS / DSMR 5.0 | **115.200 baud** (8N1) |

---

## 3. Fysieke & Elektrische Pinbezetting (RJ12 vs. RJ11)

De P1-aansluiting op de slimme meter is een modulaire **6-positie, 6-contact (6P6C)** bus (RJ12).

### Kunt u een Standaard 4-aderige RJ11-telefoonkabel Gebruiken?
**Ja.** Standaard telefoonstekkers zijn **RJ11 (6P4C)**. Deze passen exact in de 6P6C-aansluiting en maken contact met de middelste **pinnen 2, 3, 4 en 5**. Omdat GEMS via USB met de GEMS Controller verbindt, haalt de USB-adapter zijn 5V-voeding uit de USB-poort van de Pi, waardoor Pin 1 (+5V uit de meter) niet nodig is!

### Vergelijking Pinbezetting
| Pin # | Signaalnaam | Elektrische Functie | RJ12 (6P6C) | RJ11 (6P4C) |
| :---: | :--- | :--- | :---: | :---: |
| **Pin 1** | **+5V Voeding** | +5 VDC uitgang (tot 250 mA bij DSMR 5.0). Voedt externe dongles. | Ader 1 | *Niet verbonden* |
| **Pin 2** | **Data Request (RTS)** | Ingang. **Moet HOOG (+5V) getrokken worden** om telegramoverdracht te starten. | Ader 2 | Ader 1 |
| **Pin 3** | **Data Ground (GND)** | Signaalreferentiemassa. | Ader 3 | Ader 2 |
| **Pin 4** | **Gereserveerd (NC)** | Niet aangesloten. | Ader 4 | Ader 3 |
| **Pin 5** | **Data Output (TxD)** | Geïnverteerde open-collector seriële uitgang (0V = Mark / Logisch 1). | Ader 5 | Ader 4 |
| **Pin 6** | **Power Ground (GND)** | Voedingsmassa (intern in de meter doorverbonden met Pin 3). | Ader 6 | *Niet verbonden* |

```
    RJ12 (6P6C) Stekkerindeling               RJ11 (6P4C) Stekkerindeling
   ┌─────────────────────────┐               ┌─────────────────────────┐
   │  [1] [2] [3] [4] [5] [6]│               │  [ ] [1] [2] [3] [4] [ ]│
   │   │   │   │   │   │   │ │               │       │   │   │   │     │
   │  +5V RTS GND  NC TXD GND│               │      RTS GND  NC TXD    │
   │                         │               │                         │
   │       Plastic lipje     │               │       Plastic lipje     │
   │     (aan achterzijde)   │               │     (aan achterzijde)   │
   └───────────┬─┬───────────┘               └───────────┬─┬───────────┘
```

---

## 4. De Officiële Actieve P1-Kabel Aansluiten

Digitale meters gebruiken een **geïnverteerd open-collector signaal** op Pin 5 en vereisen een actieve Pin 2 (RTS). Een standaard passief telefoonsnoer werkt niet op de P1-poort.

1. Klik de **RJ12 (6P6C)** stekker van de **Officiële GEMS Actieve P1-Kabel** stevig in de P1-poort van uw digitale meter.
2. Steek de **USB**-stekker in een vrije USB-poort van de **GEMS Controller**.
3. Houd de kabel uit de buurt van zware AC-voedingskabels van omvormers of laadpalen.

## 5. De P1-poort Activeren bij Uw Netbeheerder

In België is de P1-poort bij plaatsing standaard elektronisch vergrendeld ter bescherming van de privacy van de klant.

### Activatiestappen bij Fluvius (Vlaanderen, België)
1. Log in op [Mijn Fluvius](https://www.fluvius.be).
2. Ga naar **Meters & Aansluitingen** &rarr; Selecteer uw elektriciteitsmeter (EAN-code).
3. Zoek **"Poorten digitaal beheer (P1 en S1)"** &rarr; Klik op **"Activeer gebruikerspoorten"**.
4. De draadloze activering wordt binnen 15 minuten tot maximaal 72 uur uitgevoerd.
5. **Bevestiging op het Meterdisplay:**
   - **VERGRENDELD:** Dicht hangsloticoon (🔒) boven "P1".
   - **ACTIEF:** Het hangsloticoon verdwijnt en er verschijnt een pijltje naar beneden (▼) boven "P1".

*(In Nederland staan de P1-poorten op DSMR 4- en DSMR 5-meters standaard open).*

---

## 6. De Slimme Meter Configureren in de GEMS-interface

1. Open uw webbrowser en ga naar `http://ems.local`.
2. Navigeer naar **Instellingen &rarr; Toestellen** (ontgrendel eerst de **Gecertificeerde installateursmodus** via het hangsloticoon).
3. **Automatische Detectie met Één Klik (Aanbevolen):** Klik op **Seriële toestellen detecteren** bovenaan het venster *Nieuw energietoestel toevoegen* (of ga naar **Scanner &rarr; Seriële poorten scannen &rarr; Configureren**). GEMS herkent automatisch uw DSMR / e-MUCS P1-meter, het vaste `/dev/serial/by-id/*`-kabelpad en de juiste baudrate (`115200` of `9600`) en vult alle velden voor u in.
4. **Handmatige Selectie:** Of kies de categoriekaart **Slimme Meter**, selecteer de template **DSMR P1 RJ12 Serial Dongle (/dev/serial/by-id)** en controleer:
   - **Toestelnaam:** `Grid Main Smart Meter` (of `Hoofdmeter P1`)
   - **Seriële poort:** Vast pad `/dev/serial/by-id/...` (of klik op **Automatisch detecteren** naast het veld)
   - **Baudrate:** `115200` (voor Fluvius en DSMR 5) of `9600` (voor DSMR 2/3/4)
   - **Uitleesinterval (Poll Interval):** `1` seconde
5. Klik op **Opslaan / Toestel toevoegen**. De meetwaarden verschijnen onmiddellijk live op het **Dashboard**!

---

## 7. Probleemoplossing

| Symptoom | Waarschijnlijke Oorzaak | Oplossing |
| :--- | :--- | :--- |
| **Onleesbare tekens of ongeldige frames** | Passief snoer zonder signaalinversie of verkeerde baudrate | Gebruik een officiële actieve P1 USB-kabel en stel baudrate in op `115200` (DSMR 5.0) of `9600` (oudere meters). |
| **Meter Offline / geen data** | P1-poort nog vergrendeld bij de netbeheerder of stekker los | Controleer of het hangslotje (🔒) weg is en het driehoekje (▼) op het meterscherm staat. Klik RJ12 opnieuw vast en start **Scanner &rarr; Seriële Poorten Scannen**. |
| **Poort wisselt na herstart** | Meerdere USB-seriële adapters aangesloten | Koppel altijd via **Scanner &rarr; Seriële Poorten Scannen** zodat GEMS het vaste `/dev/serial/by-id/...` pad vastlegt. |
| **Af en toe `DSMR CRC mismatch`** | Elektromagnetische storing of passieve P1-splitter | Houd de P1-kabel weg van AC-kabels en gebruik een actieve gevoede P1-splitter wanneer u de poort deelt. |
