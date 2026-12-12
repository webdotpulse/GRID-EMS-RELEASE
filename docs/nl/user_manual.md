# GEMS Gebruikershandleiding

> 🌐 **Taal / Langue / Language / Sprache:** [English](../user_manual.md) | **Nederlands** | [Français](../fr/user_manual.md) | [Deutsch](../de/user_manual.md)

Welkom bij de uitgebreide gebruikershandleiding van GEMS (Grid Energy Management System van New Energy Grid). GEMS is een lichtgewicht, uiterst responsief en volledig UI-gestuurd Energy Management System geoptimaliseerd voor energiezuinige edge-hardware zoals de GEMS Controller. Deze handleiding beschrijft stap voor stap hoe u uw slimme energie-installatie instelt, configureert en optimaliseert.

> [!TIP]
> **Download Officiële Veldhandleidingen (PDF):**
> - 📕 **[GEMS Installateurs- & Inbedrijfstellingshandleiding (PDF)](../../manuals/nl/gems-installer-manual-nl.pdf)** (5.8 MB)
> - 📗 **[GEMS Gebruikershandleiding voor Woningeigenaren (PDF)](../../manuals/nl/gems-user-manual-nl.pdf)** (3.6 MB)
> - ☁️ **[GEMS GRID-EMS-SERVER Verbindingshandleiding (PDF)](../../manuals/nl/gems-server-connection-manual-nl.pdf)** (1.0 MB)
> - 💻 **[Interactief Documentatieportaal](../../manuals/nl/index.html)**

---

## 1. Introductie & Architectuuroverzicht

GEMS vormt het centrale brein van uw energie-ecosysteem en verbindt het elektriciteitsnet, zonnepanelen, thuisbatterij, EV-laadpaal en slimme relais tot één samenwerkend geheel. Door realtime alle vermogensstromen te bewaken en slimme optimalisatiestrategieën toe te passen, verlaagt GEMS uw energiefactuur, verhoogt het uw zelfverbruik en beschermt het uw aansluiting tegen hoge capaciteitstarieven en overbelasting.

### Kernfilosofie
* **Volledig UI-gestuurd:** U hoeft nooit YAML- of tekstbestanden te bewerken. Elk energietoestel en elke optimalisatieregel wordt rechtstreeks vanuit de webinterface geconfigureerd.
* **234 Hardwaretemplates:** Directe ondersteuning voor 228 fysieke toestelprofielen (plus 6 ingebouwde simulatieprofielen) voor zonne-omvormers, thuisbatterijen (BESS), EV-laadpalen (Modbus TCP/RTU, OCPP 1.6-J, EEBUS, REST), digitale P1-, Duitse optische SML/D0 IR-, EEBUS- & Modbus-meters, FNN Steuerbox DNB-relais, lineaire zonneboilers, SG-Ready & EEBUS-warmtepompen en slimme relais.
* **Snelle Realtime Webinterface:** Responsieve browserinterface met live vermogensmetingen op desktop en smartphone.
* **Duurzame Lokale Opslag:** Ontworpen voor betrouwbare 24/7 werking met langdurige lokale energiehistoriek.
* **Privacy Eerst:** Alle meetgegevens worden lokaal in uw eigen woning of bedrijfspand verwerkt en opgeslagen.

---

## 2. Controlleropstart & Eerste Toegang

1. **Plaats de GEMS Controller**: Positioneer de voorgeconfigureerde GEMS Controller op een droge, geventileerde plek nabij de verdeelkast.
2. **Sluit Veldbuskabels aan (Spanning Uit)**: Verbind uw actieve P1 slimme meterkabel (USB-naar-RJ12), Duitse optische USB SML/D0 IR-leeskop (`9600 8N1`) en/of geïsoleerde USB-RS485 adapter met de USB-poorten van de controller.
3. **Verbind Ethernet & Meegeleverde Voeding**: Sluit een Cat5e/Cat6 Ethernetkabel aan op uw router of switch en steek daarna de officiële meegeleverde GEMS-voedingsadapter in.
4. **Open `http://ems.local`**: Open vanuit elke browser op hetzelfde lokale netwerk `http://ems.local` (of het lokale IP-adres van de controller).
5. **Doorloop de Begeleide Opstartwizard**: Bij de eerste toegang begeleidt de 4-stappen wizard u door taal & locatie (`NL`, `FR`, `EN`, `DE`), netlimieten (hoofdzekering, netstelsel, regionaal piekplafond), slimme meterdetectie, toestelkoppeling en energiecontract.

---

## 3. Dashboard & Realtime Monitoring

| Desktop Energiestroom-dashboard | Mobiele Responsieve Weergave |
| :---: | :---: |
| ![GEMS Dashboard](../../screenshots/dashboard.png) | ![Mobiel Dashboard](../../screenshots/dashboard_mobile.png) |

* **Interactief Energiestroomdiagram:** Toont de actieve energieknooppunten (Net, Zon, Batterij, Laadpaal, Woning). Niet-geconfigureerde onderdelen worden automatisch verborgen.
* **Lokaal Live Weer & Sfeerachtergrond:** Toont een subtiele luchtgloei en een kaderloze weerweergave linksboven in het PowerFlow-diagram (temperatuur, weertype, bewolkingsgraad en zonnestraling overdag of windsnelheid 's nachts op desktop; compact icoon, temperatuur en kort weertype op mobiel). Klikken opent de 24-uurs zonprognose; zonder internet of locatie blijft de weergave automatisch verborgen.
* **Klik-voor-Detail:** Klik op elk knooppunt in het energiestroomdiagram om gedetailleerde lijngrafieken, energiebalansen en tijdsbereiken (Dag, Week, Maand, Jaar) te openen.

| Zonneproductie Historie | Batterij-telemetrievenster |
| :---: | :---: |
| ![Zon Historie](../../screenshots/dashboard_modal_solar.png) | ![Batterij Historie](../../screenshots/dashboard_modal_battery.png) |

| Net Historievenster | EV-laadpaal Venster |
| :---: | :---: |
| ![Net Historie](../../screenshots/dashboard_modal_grid.png) | ![Laadpaal Venster](../../screenshots/dashboard_modal_charger.png) |

* **Energieoverzicht & Geschatte GRID-EMS Besparing:** Biedt een dagelijks/maandelijks/jaarlijks overzicht van zonne-opbrengst, netafname/-injectie, zelfvoorzieningsgraad én een kaart **Geschatte GRID-EMS Besparing** die de gerealiseerde besparing in euro's uitsplitst over **Zon-zelfverbruik**, **Batterij & Tariefsturing**, **Slim EV-laden & Terugregeling** en (uitsluitend in Vlaanderen) **Capaciteitspiek-besparing**.
* **Strikte Landspecifieke Weergave:** Vlaamse 15-minuten *Capaciteitstarief*-meters en Belgische Elia groene-energiemix-badges verschijnen uitsluitend op Belgische/Vlaamse locaties, terwijl Nederlandse (`NL`) installaties een zuiver overzicht van `3×25A` fasestromen en *Slim Salderen* tonen zonder buitenlandse tarieftermen.
* **Live Veiligheids- & Statusmeldingen:** Zowel op desktop als mobiel verschijnen duidelijke waarschuwingsbanners zodra de netmeter uitvalt (met veilige terugvalstroom voor EV-laden), live telemetrie veroudert of toestellen offline gaan (waarbij offline toestellen niet worden meegeteld in totale vermogens), de hoofdzekeringsbewaking over `1×230V`, `3×230V` Delta of `3×400V+N` actief ingrijpt of een energietoestel offline raakt.
* **24-uurs Batterijprognose & EV-vertrekdoel:** Klik op de Batterijkaart op het Dashboard om de piekbewuste 24-uurs prognose te bekijken (inclusief ochtend-zonneruimte `solar_hold` vóór middagen met negatieve prijzen), en stel optioneel **Sessiedoel (`+kWh`)** en **Vertrektijd (`UU:MM`)** in op laadpalen zoals **RAEDIAN** (gemeten via de laadpaalmeter zonder voertuig-API's).
* **Automatische P1 M-Bus Gas- (`m³`) & Watermeting (`m³` / `L`):** Zodra een digitale gasmeter (`0-n:24.1.0(003)`) of digitale drinkwatermeter (`0-n:24.1.0(007)`) aan uw P1-meter is gekoppeld — of uitgelezen wordt via HomeWizard, YouLess, ESPHome of Custom Modbus — tonen het Dashboard, het PowerFlow-diagram en het **Net Historievenster** automatisch **Nutsmeters (P1 M-Bus)** voor gas en water met dag-/maand-/jaarverbruik, actuele meterstanden en interactieve staafgrafieken (automatisch verborgen bij installaties met enkel elektriciteit).
* **Afdrukbare PDF-energierapporten:** Exporteer dag-, week-, maand- of jaarrapporten in PDF-formaat (inclusief financiële besparingsspecificatie én gas-/waterverbruik) rechtstreeks vanuit het Dashboard.

---

## 4. Globale Instellingen & Configuratie

Open **Instellingen** via de navigatiezijbalk (in- of uitklapbaar met de menuknop in de bovenbalk) om locatiebrede regels en energiecontracten in te stellen.

### 4.1 Site-optimalisatie (Strategiemodus)

| Overzicht Strategie-instellingen | Operationele Strategiemodi |
| :---: | :---: |
| ![Tabblad Strategie](../../screenshots/settings_strategy.png) | ![Strategiemodi](../../screenshots/settings_strategy_modes.png) |

* **`strategy_mode`**: Bepaalt het primaire regelgedrag van het systeem.
  * **Eco:** Maximaliseert eigen verbruik van zonne-energie. Geeft voorrang aan woningverbruik, thuisbatterij en EV-laden op zonne-overschot vóór injectie naar het net.
  * **Vlaanderen (`flanders`):** Activeert voorspellende piekbewaking voor het Vlaamse *Capaciteitstarief*. Berekent continu het geprojecteerde kwartiergemiddelde en stuurt EV-laadpalen en thuisbatterijen bij om onder `capacity_peak_limit_kw` te blijven.
  * **Nederland (`netherlands`):** Richt zich op `3×25A` hoofdzekeringbewaking per fase, vermijden van *terugleverkosten* en actieve terugregeling van omvormers wanneer `allowed_grid_export_kw` wordt bereikt of de terugleververgoeding negatief is.
* **`capacity_peak_limit_kw`**: Het ingestelde maximale kwartiergemiddelde voor netafname (bijv. `2.5` kW).
* **`peak_shaving_buffer_w`**: Veiligheidsmarge bij het naderen van het piekplafond (bijv. `200` W).
* **`peak_shaving_rampup_w`**: Opschaalstap wanneer weer vrije capaciteit ontstaat (standaard `500` W).
* **Slim Adaptief Plafond**: Past het piekplafond dynamisch aan op de hoogste reeds gemeten 15-minuten piek van de lopende maand, voor maximale laadsnelheid zonder hogere netfactuur.

### 4.2 Batterij-arbitrage & Laadschema's

* **`battery_grid_charge_strategy`**:
  * `price_only`: Laadt op uit het net wanneer de EPEX-spotprijs onder `force_charge_below_euro` zakt.
  * `super_dal_only`: Beperkt netladen tot superdal-vensters van de energieleverancier (bijv. Engie Superdal).
  * `hybrid`: Combineert spotprijsdrempels met superdal-contractvensters.
  * `dynamic_forecast`: Berekent optimale laad-/ontlaadschema's op basis van zonneprognoses en het verbruiksprofiel van de woning.
* **`force_charge_below_euro`**: Spotprijsdrempel (€/kWh) voor geforceerd netladen.
* **`force_discharge_above_euro`**: Spotprijsdrempel (€/kWh) waarboven batterij-injectie naar het net wordt toegestaan.
* **`min_battery_soc` & `max_battery_soc`**: Instelbare ondergrens (`0%–80%`, standaard `10%`) en laadplafond (`50%–100%`, standaard `100%`) om batterijreserve en levensduur te beschermen.
* **`solar_forecast_enabled`**: Schakelt de 24-uurs zonneprognose en ochtend-zonneruimte (`solar_hold`) in of uit.
* **EV-Vloot Prioriteitsniveaus (`fleet_priority`)**: In de laadcluster-modus `Priority Queue` gelden vijf geordende niveaus (`VIP > Hoog > Normaal > Laag > Enkel Zon`).

### 4.3 Energiecontracten & 24-uurs Tariefcurve

| Configuratie Energiecontract | 24-uurs Tariefcurve-visualisatie |
| :---: | :---: |
| ![Tabblad Energiecontract](../../screenshots/settings_contract.png) | ![Tariefvisualisatie](../../screenshots/settings_contract_tariffs.png) |

* **`contract_type`**: Ingebouwde profielen voor Duitse dynamische contracten (**`Dynamic-DE` §41a EnWG EPEX Spot DE-LU** met Tibber Deutschland, Ostrom SimplyDynamic, Octopus Energy Germany, Rabot Charge, aWATTar DE en E.ON / Vattenfall / EnBW Dynamic DE), Nederlandse dynamische contracten (**Vattenfall Nederland — FlexPrijs, Eneco Dynamisch, Frank Energie Dynamisch**), Belgische dynamische contracten (**TotalEnergies Pixel Dynamic, Mega Smart/Cosy Dynamic, Bolt Dynamisch, Engie Dynamic / Flextime, Luminus Dynamic, Ecopower, Dats 24, Octa+, Trevion, Aspiravi**), Belgisch Tweevoudig Tarief (Piek/Dal + 6% btw), Enovos Dynamic (Luxemburg) en vaste/dynamische tarieven (inclusief Nederlandse post-2027 *terugleverkosten* `fixed_feed_in_cost_kwh`, controle op de wettelijke `>= 50%`-minimumvergoeding en `15m`/`60m`-spotafrekenschaal).
* **Netbeheerder- & Belastingprofielen**: Ingebouwde regionale presets voor Duitse wettelijke heffingen 2026 + **§14a EnWG Modul 3 tijdvariabele *Netzentgelte*** (`NT`/`ST`/`HT` + `19% MwSt`), wettelijke Nederlandse *Energiebelasting* excl. btw (**2026: `€ 0,09161/kWh`** / **2027: `€ 0,08802/kWh`** + 21% btw), Fluvius (Vlaanderen), ORES & RESA (Wallonië vlak of CWaPE 7d/7 **`Tarif Impact`** `ECO`/`MEDIUM`/`PIC`), SIBELGA (Brussel) en Belgische bijzondere federale accijns 2027 (`€ 0,0392/kWh` excl. 6% btw).
* **Live 24-uurs Tariefvisualisatie**: Gestapelde `15m`/`60m`-prijscurve met kale EPEX-spotprijs, leveranciersopslag, netbeheer-/belastingcomponent (kleurgecodeerd per `NT`/`ST`/`HT` in Duitsland en `ECO`/`MEDIUM`/`PIC` in Wallonië), btw (`6%` BE / `21%` NL / `19%` DE), dynamische terugleververgoeding en waarschuwingen bij negatieve prijzen.

### 4.4 Begeleide Strategie-Adviseur & Automatisch Eerste Back-upprofiel

* **Automatische Eerste Back-up**: De allereerste **keer** dat u via de **Strategie-Adviseur** een plan toepast op een controller zonder opgeslagen profielen, maakt GEMS automatisch een **benoemd en gedateerd back-upprofiel** aan onder **Instellingen → Opgeslagen Profielen** (zonder duplicaten bij latere aanpassingen). U kunt die beginconfiguratie altijd met één klik herstellen.
* **Duitse §14a EnWG — Automatische Netsignalen vs. Handmatige / Test-override**: Op Duitse (`DE`) installaties reageert GEMS automatisch op live §14a-dimsignalen via **EEBUS (LPC)** of de **FNN Steuerbox (`fnn_steuerbox`)**. Laat de schakelaar **Handmatige / Test-override** tijdens normaal bedrijf op **Auto (Stand-by)** staan — gebruik **Nu Actief (24/7)** uitsluitend bij inbedrijfstelling of tests.

---

## 5. Toestelbeheer & Stapsgewijze Inbedrijfstelling

GEMS bevat **228 ingebouwde fysieke hardwaretemplates** (plus 6 simulatieprofielen — **234 in totaal**). Toestellen toevoegen verloopt 100% via de gebruikersinterface.

| Beheer Geconfigureerde Toestellen | Categoriekeuze Nieuw Toestel |
| :---: | :---: |
| ![Tabblad Toestellen](../../screenshots/settings_devices.png) | ![Venster Toestel Toevoegen](../../screenshots/settings_devices_add_modal.png) |

### Universeel 4-Stappenplan voor Koppeling

1. **Seriële Bus- & Subnetscan:** Klik op **Scanner** in de zijbalk (in de **Gecertificeerde installateursmodus**) om hardware automatisch te vinden:
   * **Seriële poorten scannen:** Detecteert automatisch DSMR / e-MUCS P1-slimme meters en RS-485 Modbus RTU-omvormers, laadpalen en energiemeters op vaste `/dev/serial/by-id/*` USB-adapters en onboard UART-poorten (inclusief baudrate, pariteit en Slave ID), met één klik op **Configureren** en een optionele **Geavanceerde RS-485 busscan**.
   * **Subnet scannen:** Herkent automatisch de GEMS-controller zelf (`THIS GEMS CONTROLLER`) en identificeert netwerktoestellen op IP-adres, hostnaam (mDNS/UPnP/NetBIOS), 24/28/36-bit IEEE MAC OUI-fabrikantcodes en open energiepoorten (`502`, `80/443`, `8080`, `8887`) voor onder meer Solis, RAEDIAN en Shelly.

   ![Hardwarescanner](../../screenshots/scanner.png)

2. **Hardware Voorbereiden:**
   * **Modbus-omvormers:** Schakel Modbus TCP of RS-485 Modbus RTU in via de dongle of het menu van uw omvormer (bijv. Solis S5/S6 Hybride, SMA Speedwire / SunSpec, SolarEdge SetApp poort 1502).
   * **EV-laadpalen:** Schakel Modbus TCP / RTU in op uw laadpaal (aanbevolen voor sub-seconde regeling & behoud van externe CPO-afrekening, bijv. RAEDIAN NEO / NEX / Gemini), of stel de OCPP Central System-URL in de laadpaal-app in op `ws://<GEMS-IP>:8887/<ChargePointID>`.
   * **Lokale REST-meters & Relais:** Activeer de *Lokale API* op netwerk-P1-meters of Gen2 RPC op Shelly-modules.
   * **Seriële P1- & RS485-kabels:** Sluit de RJ12- / USB-RS485-kabels aan op de GEMS Controller en klik op **Seriële toestellen detecteren** (of kies de voorgestelde `/dev/serial/by-id/*`-knop) zodat poortnamen nooit wisselen na een herstart.

3. **Toestel Toevoegen in de UI:** Ga naar **Instellingen &rarr; Toestellen** (ontgrendel eerst de **Installateursmodus** via het hangsloticoon bovenaan) en klik op **Nieuw energietoestel toevoegen**. Standaard worden alle **Geverifieerde** commerciële templates getoond; schakel **Experimentele drivers tonen** in wanneer u **Experimentele** of **Enkel uitlezing**-templates wilt weergeven. Onderaan de toestellenpagina vindt u tevens de module **EV-Laadcluster & Dynamic Load Balancing (DLB)**. Kies de categorie, selecteer de hardwaretemplate, vul de verbindingsparameters in en klik op **Opslaan**.

| Instellen Modbus-omvormer | Instellen Slimme Meter P1 | Instellen EV-laadpaal |
| :---: | :---: | :---: |
| ![Omvormerformulier](../../screenshots/settings_devices_inverter_form.png) | ![Meterformulier](../../screenshots/settings_devices_meter_form.png) | ![Laadpaalformulier](../../screenshots/settings_devices_charger_form.png) |

4. **Status Controleren:** Controleer dat de toestelkaart op <span style="color:#10b981; font-weight:bold;">● Online</span> springt en verifieer de live vermogens op het Dashboard.

---

### 5.1 Zonne- & Hybride Omvormers (44 Templates — Plus 22 Toegewijde BESS-templates)

| Template | Merk & Serie | Protocol | Standaardpoort | Slave ID | Terugregeling & Batterijsturing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `solis_hybrid` / `solis_inverter` | **Solis Hybride (S5 / S6 1- & 3-fasig)** *(Primair Referentieplatform)* | Modbus TCP | `502` / `8899` | `1` | Ja (Geverifieerd) |
| `solis_retrofit` | **Solis Retrofit Omvormer (RAI / S6-EA1P AC-opslag)** *(Primair Referentieplatform)* | Modbus TCP | `502` / `8899` | `1` | Ja (Geverifieerd) |
| `e3dc_hauskraftwerk` | E3/DC S10 Hauskraftwerk (E / X / SE / PRO / MINI) | Modbus TCP (Simple-Mode) | `502` | `1` | Alleen telemetrie (Alleen-lezen; RSCP-poort `5033` vereist voor sturing) |
| `rct_power` | RCT Power Storage DC / Storage AC | Native Binary TCP | `8899` | — | Ja (Batterij + PV-limiet) |
| `senec_home` *(BESS)* | SENEC.Home V2.1 / V3 hybrid / P4 | Lokale HTTPS JSON (`/lala.cgi`) | `443` / `80` | — | Ja (Geverifieerd BESS) |
| `huawei_inverter` | Huawei SUN2000 (L1/M1/M2/M3/MB0 + LUNA2000) | Modbus TCP | `502` | `1` (of `2`) | Ja (Geverifieerd) |
| `sma_inverter` | SMA Sunny Boy / Tripower / Storage | Modbus TCP | `502` | `126` (of `3`) | Ja (Geverifieerd) |
| `fronius_inverter` | Fronius Gen24 Plus / Symo / Primo | Modbus TCP SunSpec | `502` | `1` | Ja (M123 + M124 StorCtl) |
| `solaredge_inverter` / `solaredge_3phase` | SolarEdge 1- & 3-fasig (SetApp + StorEdge) | Modbus TCP SunSpec | `1502` (of `502`) | `1` | Ja (Limiet + Remote Storage) |
| `sungrow_inverter` | Sungrow Hybride (SH5.0 - SH10RT / SH25T) | Modbus TCP | `502` | `1` | Ja (Terugregeling + EMS Forced) |
| `victron_inverter` | Victron Cerbo GX / MultiPlus-II / Venus OS | Modbus TCP | `502` | `100` / `228` | Ja (ESS Grid Setpoint + PV-limiet) |
| `goodwe_inverter` | GoodWe Hybride (ET / EH / BT / BH) | Modbus TCP | `502` / `8899` | `247` | Ja (EMS Power Mode + Terugregeling) |
| `growatt_inverter` | Growatt (SPH / MIN / MOD / MID) | Modbus TCP | `502` | `1` | Ja (Active Rate + EMS Tijdslot) |
| `solax_inverter` | SolaX Hybride (X1 / X3 Gen 3/4) | Modbus TCP | `502` | `1` | Ja (Modbus Remote Control) |
| `sofarsolar_hybrid` | SofarSolar (HYD / G3 / AMASS) | Modbus TCP | `8899` / `502` | `1` | Ja (Passieve modus + Exportlimiet) |
| `deye_inverter` | Deye / Sunsynk Hybride Omvormers | Modbus TCP | `502` / `8899` | `1` | Ja (Sell Power + Remote Charge) |
| `foxess_inverter` | FoxESS Hybride (H1 / H3 / H3-Pro / AC1) | Modbus TCP | `502` | `1` / `247` | Ja (Work Mode + Laden/Ontladen) |
| `sigenergy_hybrid` | Sigenergy SigenStor (5-in-1 ESS) | Modbus TCP | `502` | `1` | Ja (Plant Remote EMS Control) |
| `kostal_plenticore` | KOSTAL Plenticore plus / G2 / G3 & BI | Modbus TCP SunSpec | `1502` | `71` | Ja (Batterij Laden/Ontladen + Limiet) |
| `fenecon_fems` | FENECON Home 10/20/30 (FEMS / OpenEMS) | Modbus TCP | `502` | `1` | Ja (ESS Actief Vermogen + PV-limiet) |
| `hoymiles_dtu` / `apsystems_ez1` | Hoymiles DTU-Pro-S & APsystems EZ1-M Micro-omvormers | Modbus TCP / Lokale REST | `502` / `8050` | `1` / — | Ja (Dynamische vermogenslimiet) |
| `enerlution_inverter` | Enerlution Hybride Omvormer | Modbus TCP | `502` | `1` | Ja |
| `alpha_ess_inverter` | Alpha ESS Storion (SMILE5 / SMILE-T10 / G3) | Modbus TCP | `502` / `8502` | `85` | Ja (Dispatch Mode) |
| `anker_inverter` | Anker SOLIX X1 Hybride | Modbus TCP | `502` | `1` | Ja |
| `abb_fimer_inverter` | ABB / Fimer Solar & Hybride (UNO-DM/REACT 2) | Modbus SunSpec | `502` | `1` | Ja (M123 + M124 StorCtl) |
| `autarco_inverter` | Autarco SX / MX / LX-serie Omvormers | Modbus TCP | `502` | `1` | Ja |
| `chisage_ess` | Chisage ESS Hybride Omvormers (3kW–50kW) | Modbus TCP | `502` | `1` | Enkel uitlezing (Experimenteel) |
| `delta_inverter` | Delta M6A / M8A / M10A / RPI-serie | Modbus SunSpec | `502` | `1` | Ja (SunSpec M123) |
| `hyxipower_inverter` | HYXiPOWER Residentiële & C&I Omvormers | Modbus TCP | `502` | `1` | Enkel uitlezing (Experimenteel) |
| `kstar_inverter` | KSTAR BluE-serie Hybride Omvormers | Modbus TCP | `502` | `1` | Ja |
| `saj_hybrid` / `senergy_inverter` | SAJ H1/H2/R5 & Senergy SE Hybride-serie | Modbus TCP | `502` | `1` | Ja |
| `afore_inverter` / `marstek_storage` | Afore AF/BNT Hybride & Marstek Venus AC BESS | Modbus TCP | `502` | `1` | Ja |
| `solinteg_inverter` | Solinteg Integ M OHT/OMT-serie (3kW–50kW) | Modbus TCP | `502` | `1` | Ja |
| `solplanet_inverter` | Solplanet / AISWEI 1- & 3-fasig | Modbus TCP | `502` | `1` | Ja |
| `lg_ess` | LG ESS Home (8 / 10 / 15) | Modbus TCP / REST | `502` / `443` | `1` | Ja |
| `enphase_envoy` | Enphase IQ Gateway / Envoy-S Metered (D5 / D7 / D8) | Lokale HTTPS / REST (Auto-JWT) | `443` / `80` | — | Enkel uitlezing (Auto Local JWT + 3F V/I) |

---

### 5.2 EV-laadpalen & Wallboxen (60+ Templates)

#### Modbus TCP / RS485 EV-laadpalen (Aanbevolen & Voorkeursoptie)
**Modbus TCP / RS485 heeft de voorkeur voor het aansturen van EV-laadpalen**:
* **Sub-seconde Regeling:** Directe register-writes passen de laadstroom onmiddellijk aan (6 A tot 32 A), cruciaal voor het Vlaamse capaciteitstarief en snel reageren op bewolking.
* **Behoud van Externe CPO-afrekening:** Is uw laadpaal via OCPP gekoppeld aan een werkgeversvergoedingsdienst of extern CPO-platform, dan regelt GEMS het vermogen lokaal via Modbus TCP *zonder uw zakelijke laadsessie of cloudverbinding te verstoren*.
* **Ondersteunde Modellen:**
  * **RAEDIAN NEO / NEX AC Wallbox:** Template `raedian_charger`, Poort `502`, Slave ID `1` (dynamische stroom + 1F/3F omschakeling).
  * **RAEDIAN Gemini Dual AC Wallbox:** Template `raedian_gemini`, Poort `502`, Slave ID `1` (dubbele aansluiting met geïntegreerde `#1` | `#2` dubbele laadkaart in de Interactieve Energiestroommatrix, onafhankelijke laadmodus per aansluiting en dynamische 0–64A load balancing; schakel *Load management with EMS* in via Gemini WebConfig voor actieve Modbus TCP-stroomregeling).
  * **SolaX Smart EV Charger G2:** Template `solax_evcharger`, Poort `502`, Slave ID `1` (0,01 A resolutie + 1F/3F omschakeling).
  * **KEBA KeContact P30 / P40:** Template `keba_charger`, Poort `502`, Slave ID `255` (1 mA nauwkeurigheid + S10 fase-omschakeling).
  * **Mennekes AMTRON Xtra / Charge Control / 4You:** Template `mennekes_modbus`, Poort `502`, Slave ID `1`.
  * **Heidelberg Energy Control / Amperfied connect.home:** Template `heidelberg_ampere`, Poort `502` of RS485, Slave ID `1`.
  * **Sungrow AC011E-01 / AC22E-01 & FoxESS Wallbox:** Templates `sungrow_evcharger`, `foxess_evcharger`, Poort `502`, Slave ID `1` / `247`.
  * **Vestel EVC04 Home / Smart Wallbox:** Template `vestel_evc04`, Poort `502`, Slave ID `255`.
  * **Webasto Next / Live:** Template `webasto_charger`, Poort `502`, Slave ID `1`.
  * **ABB Terra AC Wallbox:** Template `abb_charger`, Poort `502`, Slave ID `1`.
  * **Alfen Eve Single / Double Pro-Line:** Template `alfen_charger`, Poort `502`, Slave ID `1` (inclusief 1F/3F omschakeling).
  * **Peblar Home / Business EV Charger:** Template `peblar_charger`, Poort `502`, Slave ID `1` (inclusief 1F/3F omschakeling).
  * **Phoenix Contact EV-CC / CHARX / Veton:** Template `phoenix_contact_evcc` / `phoenix_charger` / `veton_charger`, Poort `502`, Slave ID `1`.
  * **GoodWe HCA Wallbox / Sigenergy SigenStor EVAC:** Template `goodwe_charger` / `sigenergy_evac`.
  * **SolarEdge Home EVSE:** Template `solaredge_evse`, Poort `502`, Slave ID `1`.

#### Ingebouwde OCPP 1.6-J EV-laadpalen (Direct & Proxy)
Voor laadpalen zonder Modbus TCP of zelfstandige residentiële installaties zonder externe CPO-afrekening:
* Stel de Central System-URL in uw laadpaal-app of webinterface in op:
  ```
  ws://<GEMS-IP>:8080/api/ocpp/<ChargePointID>
  ```
* **Ondersteunde Modellen:** Huawei FusionCharge (SCharger-7KS/22KT), Kempower Movable/Station/Satellite (`kempower_charger`), Wallbox Pulsar Plus / Commander (`wallbox_ocpp`), Teltonika TeltoCharge (`teltonika_teltocharge`), EVBox (Elvi/Livo/BusinessLine), Mennekes AMTRON (4You/4Business/ACU), Schneider Electric EVlink (Wallbox/Pro AC), Siemens VersiCharge GEN3, Elli / VW / Skoda / SEAT (ID. Charger Connect/Pro), Alpitronic Hypercharger, Autel MaxiCharger, Hager witty, BMW Wallbox Plus, Mercedes-Benz Wallbox, Porsche Wallbox, Fronius Wattpilot.
* **In de GEMS UI:** Kies EV-laadpaal &rarr; Selecteer Template: `OCPP Charger` (`ocpp_charger`) &rarr; Voer uw `ChargePointID` in (bijv. `WALLBOX-01`).

#### Lokale REST- & Cloud-API EV-laadpalen
* **go-e Charger Gemini / HOMEfix / PRO:** Template `goe_charger`, Lokale HTTP REST v2 Poort `80` (RAM-veilige stroomsturing & 1F/3F omschakeling).
* **WARP Charger 2 / 3 (Tinkerforge):** Template `warp_charger`, Lokale HTTP API Poort `80` (stroomregeling & 1F/3F omschakeling).
* **openWB Pro:** Template `openwb_pro`, Lokale HTTP `connect.php` API Poort `80` (0,1 A stroomsturing & 1F/3F omschakeling).
* **cFos Power Brain Solar / Wallbox:** Template `cfos_powerbrain`, Lokale HTTP JSON API Poort `80` (0,1 A stroomsturing & faserelais).
* **MyEnergi Zappi v2 / v2.1:** Template `myenergi_zappi`, Lokale Hub/Cloud Digest API (stroomsturing & Fast/Eco+/Stop).
* **Easee Home / Charge / Charge Lite:** Template `easee_charger`, Officiële Cloud API (`dynamicChargerCurrent` & 1F/3F `phaseMode`).
* **Zaptec Go / Pro:** Template `zaptec_charger`, Officiële OAuth2 Cloud API (`availableCurrentPhase1..3` & 1F/3F omschakeling).
* **Wallbox Pulsar Plus / Copper SB / Commander 2:** Template `wallbox_charger`, Officiële Cloud REST API (`max_charging_current` & pauze/hervatten).
* **Volt Time Source / Source Pro:** Template `volttime_source`, Officiële Cloud v2 API.
* **SmartEVSE v2 / v3 & Generic Local REST EVSE Gateway:** Templates `smartevse_charger`, `generic_rest_evse`, Poort `80`.

---

### 5.3 Net- & Slimme Energiemeters (43 Templates)

* **P1 Slimme Meter (USB / Serieel):** Template `p1_serial`. Seriële poort `/dev/serial/by-id/...` (of `/dev/ttyUSB0`), Baudrate `115200` (DSMR 4/5) of `9600` (DSMR 2/3). Steek de RJ12-stekker in de digitale meter en de USB-stekker in de GEMS Controller.
* **Duitse mME / iMSys Optische IR-leeskop (USB SML & IEC 62056-21 D0):** Template `sml_usb_ir`. Magnetische DIN 43863-5 optische USB IR-leeskop op `/dev/serial/by-id/...`, Baudrate `9600` (`8N1`). Decodeert automatisch binaire SML v1- en ASCII D0 OBIS-telegrammen (`16.7.0` / `1.7.0` / `2.7.0` W, `1.8.0` / `2.8.0` kWh en L1–L3 V/A).
* **EEBUS Slimme Meter / SMGW (`MA-MGCP` / `MA-MPC`):** Template `eebus_meter`. Gekoppeld via 40-tekens SKI.
* **P1 Slimme Meter (Netwerk / TCP-bridge):** Template `p1_network`. Host-IP en Poort (bijv. `23`, `8088`, `8234`).
* **HomeWizard Wi-Fi P1 Meter:** Template `homewizard_meter`. Host-IP, Poort `80` (activeer *Lokale API* in de HomeWizard Energy-app).
* **KOSTAL Smart Energy Meter (KSEM G1 / G2):** Template `kostal_ksem`. Modbus TCP Poort `502`, Slave ID `71` (SunSpec + float-registers).
* **Huawei EMMA-A02 Energy Management Assistant:** Template `huawei_emma`. Modbus TCP Poort `502`, Slave ID `1`.
* **Fronius Smart Meter IP / TS:** Template `fronius_smartmeter_ip`. Lokale Solar API v1 HTTP JSON op Poort `80`.
* **Tasmota SML / OBIS Optische IR-lezer:** Template `tasmota_sml`. Lokale HTTP `Status 10` JSON API op Poort `80`.
* **YouLess LS120 Puls- & P1-meter / Homey Energy Dongle:** Templates `youless_ls120`, `homey_p1`.
* **Chint DTSU666 / DTSU666-H 3-Fasemeter:** Template `chint_dtsu666`. Modbus TCP Poort `502`, Slave ID `1`.
* **Shelly 3EM / Pro 3EM / Gen3 3EM-63T:** Templates `shelly_3em`, `shelly_pro_3em`. Host-IP, Poort `80`.
* **Eastron SDM120 / SDM230 / SDM630 / SDM72D / SMART X96:** Templates `eastron_sdm120_230`, `eastron_sdm630`, `eastron_sdm72_x96`. Modbus TCP Poort `502`, Slave ID `1`.
* **Carlo Gavazzi EM112 / EM340 / EM540 / EM24:** Templates `carlogavazzi_em340`, `carlogavazzi_em24`. Modbus TCP Poort `502`, Slave ID `1`.
* **ABB A43 / A44 / B23 / B24, Schneider Acti9 iEM3000, Siemens SENTRON PAC2200, SMA Energy Meter 2.0, Socomec COUNTIS/DIRIS, WAGO 879, Accuenergy Acuvim/AcuRev, Algodue UPM, Hager ECR/ECM, Janitza UMG, Kamstrup OMNIPOWER/382, Landis+Gyr E350/E360/E650, Phoenix Contact EMpro, Weidmüller EM500/EM600, Eltako, Finder, Inepro, Lovato, Acrel, ESPHome, Loxone Miniserver, Niko Home Control.**

---

### 5.4 Slimme Relais, DNB Steuerbox, Zonneboilers & SG-Ready Warmtepompen (16 Templates)

| Beheer Relais & Schakelaars | Relais-automatiseringsregels |
| :---: | :---: |
| ![Tabblad Relais](../../screenshots/settings_relays.png) | ![Relaisregels](../../screenshots/settings_relays_rules.png) |

* **FNN Steuerbox / Rundsteuerempfänger (4-Relais Digitale Ingang):** Template `fnn_steuerbox`. Leest 4 potentiaalvrije DNB-contacten uit via Modbus TCP/RTU Discrete Inputs (`FC02`/`FC03`) of Shelly HTTP RPC (`K1`/`K2` -> `100% / 60% / 30% / 0%` §9 EEG PV-terugleverstappen; `K3`/`K4` -> §14a EnWG *SteuVE*-dimming).
* **Viessmann Vitocal 200-S / 250-A One Base & Vaillant aroTHERM plus / Bosch Compress:** Templates `viessmann_heatpump` en `vaillant_heatpump`. Modbus TCP Poort `502`. Volledige 4-standen SG-Ready-regeling (inclusief §14a EnWG Stand 1 *EVU-Sperre*) en comfort-/boost-doeltemperatuur voor tapwaterboiler.
* **EEBUS Warmtepomp / Stuurbare Verbruiker (`EG-LPC`):** Template `eebus_heatpump`. Gekoppeld via 40-tekens SKI.

* **my-PV AC•THOR / AC•THOR 9s / AC ELWA 2 Lineaire PV-diverter:** Template `mypv_acthor`. Modbus TCP Poort `502`. Traploze sturing van zonne-overschot op 1 Watt nauwkeurig (`0–9000 W`) en warmwater-doeltemperatuur.
* **Askoma ASKOHEAT+ Modbus TCP PV-weerstand:** Template `askoheat_diverter`. Modbus TCP Poort `502`.
* **Stiebel Eltron / Tecalor ISG web / ISG plus Warmtepomp:** Template `stiebel_eltron_isg`. Modbus TCP Poort `502`. Directe SG-Ready bedrijfsstandsturing en verhoging van tapwatercomfort.
* **NIBE S-serie Warmtepomp (S1155 / S1255 / S2125 / VVM S320):** Template `nibe_heatpump`. Modbus TCP Poort `502`. Smart Price Adaption / SG-Ready boost en warmwatervraag.
* **Daikin Altherma 3 / HomeHub (MMI-2):** Template `daikin_altherma`. Modbus TCP Poort `502`. Smart Grid gratis-energie-boost, vermogenslimiet en boiler-doeltemperatuur.
* **Tasmota Slimme Stekker / Relais (Nous A1T / Sonoff POW):** Template `tasmota_relay`. Host-IP, Poort `80` (`Power`-schakeling + live `ENERGY`-vermogensmeting).
* **Shelly Plus 1PM / Pro 1PM / Plug S:** Template `shelly_plus_1pm`. Host-IP, Poort `80`. Schakelt SG-Ready boostcontacten en elektrische boilers op basis van zonne-overschot en anti-pendeltimers.
* **Shelly Plus 1 / Pro 1 (Potentiaalvrij Contact):** Template `shelly_plus_1`. Potentiaalvrij schakelen van warmtepompingangen of externe vrijgavesignalen.
* **Shelly Plus 2PM / Pro 2PM (Dubbel Relais & Meter):** Template `shelly_plus_2pm`. Twee onafhankelijke schakelkanalen met actieve vermogensmeting.
* **SG-Ready Warmtepomp Boost:** Template `sgready_heatpump`. Schakelt tussen Stand 2 (Normaal) en Stand 3 (Thermische Boost) tijdens zonne-overschot of negatieve spotprijzen.
* **Modbus Digitale I/O-relaismodule:** Template `modbus_relay`. Industriële contactoraansturing via Modbus RTU/TCP-coils voor zware verbruikers.
* **Generic HTTP Relay:** Template `generic_relay`. Instelbare status- en schakel-URL's voor ESPHome en maatwerkactuatoren.

---

## 6. Systeemdiagnose & Software-updates

| Systeemidentiteit, Netwerk & Versie | Webhook-meldingen & Rapportage |
| :---: | :---: |
| ![Tabblad Systeeminformatie](../../screenshots/settings_system_info.png) | ![Tabblad Meldingen](../../screenshots/settings_notifications.png) |

* **Realtime Logboek & Toestel-templatediagnose:** Live diagnostische weergave van Modbus-pakketten, registeruitlezingen, OCPP-heartbeats en stuurbeslissingen, aangevuld met directe **Debug**-tests onder **Instellingen &rarr; Verbonden Toestellen** (beschikbaar in Normale Modus) om live meetwaarden te bekijken en diagnostische rapporten met één klik naar **GRID-EMS-SERVER** te verzenden.
* **Cryptografisch Geverifieerde OTA- & Handmatige `.deb`-updates + Herstarten:** Rechtstreeks toegankelijk onder **Instellingen &rarr; Systeeminformatie** in Normale Modus biedt GEMS een bevestigde knop **Systeem herstarten**, automatische controle op officiële releases én handmatige `.deb`-uploads — inclusief controle van de Ed25519-handtekening en SHA-256-hash van New Energy Grid met live voortgangsweergave.

![Diagnostisch Logboek](../../screenshots/logger.png)

---

## 7. Centraal Cloudplatform & Regionale Intelligentie

### 7.1 GRID-EMS-SERVER Integratie (100% Optioneel)

GEMS werkt volgens een strikte **local-first filosofie**: alle dynamic load balancing, batterijschema's, zonne-sturing en netbeveiligingen draaien volledig autonoom op de lokale GEMS Controller. Cloudkoppeling is 100% optioneel.

Wilt u of uw installateur de installatie op afstand beheren:
* **Portaal:** `https://ems.newenergygrid.com`
* **Geen Routerconfiguratie Nodig:** Uitsluitend uitgaande TLS 1.3-verbindingen maken port forwarding, dynamische DNS of een vast extern IP-adres overbodig.
* **Eenvoudig Koppelen:** Ga naar **Instellingen &rarr; Cloudserver**, vul het koppelingstoken van 16 tekens in en klik op **Koppelen & Verbinden**.
* **Vlootbeheer & Diagnose:** Bekijk op afstand live energiestromen, ontvang meldingen en pas strategiemodi aan vanaf elke browser of smartphone.

### 7.2 Regionale Intelligentie: Duitsland, Nederland & België

GEMS stemt zowel de rekenkern als de gebruikersinterface automatisch af op uw land en energiecontract:
* **🇩🇪 Duitsland-modus (`country: 'DE'`):**
  * Handhaaft **§14a EnWG BNetzA BK6-22-300 *EMS-Steuerung*** (`4,2 kW` basis geschaald met gelijktijdigheidsfactor *GZF*, realtime compensatie met lokaal PV-overschot en gecoördineerde SG-Ready Stand 1 warmtepompdimming via EEBUS `CS-LPC` of **FNN Steuerbox**).
  * Implementeert het ***Solarspitzengesetz* van februari 2025** (**§9 EEG 60% terugleverbeperking** na lokale batterij-/EV-opslag en **§51 EEG nulvergoeding bij negatieve spotprijs** met PV-terugregeling) plus **VDE-AR-N 4105 *Schieflastbegrenzung*** (`≤ 4,6 kVA` / `20 A`).
  * Ondersteunt **`Dynamic-DE` (§41a EnWG EPEX Spot DE-LU)**-contracten met `19% MwSt` en **§14a EnWG Modul 3** tijdvariabele *Netzentgelte* (`NT` / `ST` / `HT`).
* **🇳🇱 Nederland-modus (`country: 'NL'` / `strategy_mode: 'netherlands'`):**
  * Optimaliseert voor Nederlandse Day-Ahead dynamische energiecontracten op basis van de EPEX Spot NL-prijszone.
  * Neemt automatisch de Nederlandse *Energiebelasting* en leveranciersopslagen op in alle berekeningen.
  * Beschermt tegen *terugleverkosten* en regelt zonne-omvormers terug tijdens negatieve Day-Ahead prijzen.
  * Verbergt automatisch Belgisch-specifieke onderdelen (zoals het Vlaamse Capaciteitstarief en het Elia groene-stroomaandeel).
* **🇧🇪 België / Vlaanderen-modus (`country: 'BE'` / `strategy_mode: 'flanders'`):**
  * Bewaakt het rollende 15-minuten gemiddelde voor het Vlaamse *Capaciteitstarief* om maandelijkse netkosten te minimaliseren.
  * Ondersteunt Belgische dynamische contracten (TotalEnergies, Mega, Bolt, Engie, enz.) via de EPEX Spot BE-prijszone.
  * Bevat de Elia Groene Stroom Sync Boost om EV-laden en thermische opslag te stimuleren wanneer er veel hernieuwbare energie op het Belgische net beschikbaar is.
