# GEMS: Handleiding Strategie & Energie-optimalisatie

> 🌐 **Taal / Langue / Language / Sprache:** [English](../strategy_manual.md) | **Nederlands** | [Français](../fr/strategy_manual.md) | [Deutsch](../de/strategy_manual.md)

Deze handleiding biedt een diepgaande uitleg over het configureren en gebruiken van de strategie-engine binnen GEMS (Grid Energy Management System). De strategie-engine vormt het kloppende hart van uw energie-installatie en coördineert het elektriciteitsnet, zonnepanelen, thuisbatterijen, EV-laadpalen en slimme relais om het verbruik te optimaliseren, zelfverbruik te maximaliseren, hoge capaciteitstarieven te vermijden en rendabele tariefsturing (arbitrage) uit te voeren.

> [!TIP]
> **Download Officiële Veldhandleidingen & Strategiegids (PDF):**
> - 🧭 **[GRID-EMS Beste Strategie per Land & Installatie (PDF)](GRID-EMS-Strategy-Guide-nl.pdf)** (`NL` | [EN](../GRID-EMS-Strategy-Guide.pdf) | [FR](../fr/GRID-EMS-Strategy-Guide-fr.pdf) | [DE](../de/GRID-EMS-Strategy-Guide-de.pdf))
> - 📕 **[GEMS Installateurs- & Inbedrijfstellingshandleiding (PDF)](../../manuals/nl/gems-installer-manual-nl.pdf)** (5.7 MB)
> - 📗 **[GEMS Gebruikershandleiding voor Woningeigenaren (PDF)](../../manuals/nl/gems-user-manual-nl.pdf)** (3.5 MB)
> - ☁️ **[GEMS GRID-EMS-SERVER Verbindingshandleiding (PDF)](../../manuals/nl/gems-server-connection-manual-nl.pdf)** (1.1 MB)
> - 💻 **[Interactief Documentatieportaal](../../manuals/nl/index.html)**

---

## 1. Overzicht van de Strategie-engine

De strategie-engine evalueert continu de energiestromen van uw woning of bedrijfspand vanuit één overzichtelijke gebruikersinterface. Er zijn geen YAML- of tekstconfiguratiebestanden nodig.

De centrale regellus wordt elke seconde uitgevoerd:
1. **Leest Live Telemetrie**: Haalt het actieve vermogen op uit slimme meters (P1/Modbus), zonne-omvormers, batterijopslag (BESS) en EV-laadpalen.
2. **Berekent het Voortschrijdend Kwartiergemiddelde**: Werkt het actuele 15-minuten gemiddelde van de netafname bij en registreert maandelijkse piekwaarden in lokale opslag.
3. **Past Regionale & Locatieregels toe**: Evalueert de actieve strategiemodus (Eco, Vlaanderen, Nederland), drempelwaarden voor batterij-arbitrage en geplande tijdvensters.
4. **Verstuurt Dynamische Stuurcommando's**: Stuurt niet-blokkerende Modbus-, OCPP- of REST-setpoints naar omvormers, EV-laadpalen en slimme relais.

---

## 2. Globale Site-optimalisatie (Strategiemodi)

| Begeleide Strategie-Adviseur (1-Klik Configuratie) | Overzicht Tabblad Strategie |
| :---: | :---: |
| ![Strategie-Adviseur](../../screenshots/strategy_advisor.png) | ![Tabblad Strategie](../../screenshots/settings_strategy.png) |

### 2.0 Begeleide Strategie-Adviseur (Stapsgewijze Configurator per Land & Installatie)
Om **Instellingen → Strategie** overzichtelijk te houden, beschikt GEMS over een aparte pagina **Strategie-Adviseur** in de hoofdnavigatie (**Configuratie → Strategie-Adviseur**, ook bereikbaar via de banner bovenaan **Instellingen → Strategie**). Deze doorloopt vier korte stappen en activeert de volledige configuratie met **één klik**:
1. **Locatie & Automatische Landherkenning:** Vul het installatieadres of postcode + woonplaats in om automatisch **Land** (`BE`, `NL`, `DE`, `LU` of `OTHER`), **Netbeheerregio** (`flanders`, `wallonia`, `brussels`, `netherlands`, `de-lu`, `luxembourg`, `other`), **Tijdzone** en **Open-Meteo Zonnecoördinaten** in te stellen (zowel online als offline via postcode-/stadsherkenning).
2. **Fysieke Netaansluiting & Regionale Netregels:** Configureert uw fasetopologie (`1×230V`, `3×400V+N`, `3×230V Delta`) en hoofdzekering, en toont uitsluitend de regels voor uw regio (Fluvius 15-minuten *Capaciteitstarief* + Vlaamse GSC, Waalse CWaPE *Tarif Impact* `ORES / RESA`, Nederlandse zekeringbewaking of Duitse `§14a EnWG` BNetzA *EMS-Steuerung* + *Solarspitzengesetz* §9/§51 EEG + VDE-AR-N 4105 *Schieflast*).
3. **Elektriciteitscontract:** Selecteert **Dynamisch Spotcontract (`15m` / `60m`)**, **Vast / Variabel** of **Dag-/Nachttarief**, inclusief leveranciersformules (waaronder Duits `Dynamic-DE` §41a EnWG met `19% MwSt` en §14a Modul 3 variabele *Netzentgelte* `NT`/`ST`/`HT`), alle vier Nederlandse Post-Saldering (1 jan 2027) terugleveropties (`Strikte 0 W Nul-Teruglevering`, `Jaarplafond / Terugleverstaffel (kWh/jr)`, vaste *terugleverkosten* per kWh of onbegrensd) of Belgisch `Super-Dal` (`01:00–07:00`).
4. **Aanwezige Toestellen & 1-Klik Toepassen:** Herkent automatisch gekoppelde **Solis** omvormers/batterijen (met onderscheid tussen stuurbare omvormers en alleen-lezen PV-gateways), **Raedian** EV-laadpalen, SG-Ready warmtepompen en laadpleinen, waarschuwt duidelijk wanneer lokale gateway Zero-Export / PEL vereist is, en past alle parameters én stuurbare toestelopties met één klik toe:
   - **Puur Zon-Zelfverbruik (`ECO`):** Automatisch bij vaste/variabele contracten zonder terugleverboete (`0 W` betaald netladen, `force_discharge_above_euro = 999`).
   - **Nederland Zero Net Export (`0-Export Schild` — `NL`) & Jaarlijks Terugleverplafond (*Terugleverstaffel*):** Stuurt zonne-overschot eerst naar EV & batterij (inclusief vloeiende terugregeling tijdens BMS CV-taper nabij 100% SoC) en regelt stuurbare PV-omvormers terug naar `0 W` export—direct (`Strikt 0 W`) of automatisch zodra de cumulatieve jaarteruglevering uw ingestelde `kWh/jr`-staffelgrens bereikt.
   - **Vlaanderen Capaciteitspiek-Schild / 24u Slimme Prognose (`Fluvius` — Vlaanderen):** Bewaakt uw rollende kwartierpiek (`2,50 kW` minimum + `200 W` marge) met GSC-bewuste aftopping en winterreserve.
   - **Wallonië `Tarif Impact` Sturing (`ORES / RESA` — Wallonië):** Laadt bij tijdens goedkope `ECO`-uren (`01:00–07:00` & `11:00–17:00`) en overbrugt de dure `17:00–22:00` `PIC`-avondpiek.
   - **Dynamisch Tarief — Slimme 24u Prognose & Actieve Spread-Arbitrage (`10+ kWh` BESS):** Combineert Open-Meteo zonneprognoses, verbruiksprofiel en EPEX-spotprijzen (inclusief actieve export bij avondpieken `> €0,35/kWh` voor grotere batterijen).

### 2.1 Eco-modus (Maximaal Zelfverbruik)
**Doel:** Het directe zelfverbruik van opgewekte zonne-energie maximaliseren en netafname minimaliseren.
- **Werking:** Stuurt overtollige zonne-energie eerst naar het opladen van de thuisbatterij en de EV-laadpaal voordat er naar het net wordt geïnjecteerd. Zodra de zonproductie afneemt, ontlaadt de thuisbatterij automatisch om het basisverbruik van de woning te dekken.
- **Toepassing:** Ideaal voor installaties met een vast of enkel/dubbel tarief of gunstige terugleververgoedingen.

### 2.2 Vlaanderen-modus (Voorspellende Piekbewaking & Adaptief Plafond)
**Doel:** Hoge kosten voor het Vlaamse *Capaciteitstarief* actief voorkomen door kwartierpieken in het gemiddelde afnamevermogen af te vlakken.
- **Mechanisme:**
  - Bewaakt continu de geprojecteerde gemiddelde kwartierafname binnen elk facturatiekwartier.
  - Zodra de voorspelde kwartierpiek het ingestelde piekplafond min de veiligheidsmarge nadert, verlaagt het systeem onmiddellijk de EV-laadstroom en stuurt het de thuisbatterij aan om bij te springen.
- **Slim Adaptief Plafond (*Smart Adaptive Ceiling*):**
  - GEMS bewaart het hoogste maandelijkse kwartierpiekrecord lokaal op de controller.
  - Treedt er tijdens de maand een onvermijdelijke huishoudelijke piek op (bijv. 4,2 kW door oven + inductiekookplaat tegelijk), dan verhoogt GEMS het operationele plafond automatisch tot die reeds bereikte maandpiek voor de rest van de kalendermaand.
  - Zo laadt uw elektrische wagen sneller op en benut u de reeds gefactureerde capaciteitsruimte maximaal zonder extra capaciteitstariefkosten.
- **Belangrijkste Parameters:**
  - `capacity_peak_limit_kw`: Basisdoel voor het 15-minuten piekplafond (bijv. `2.5` kW).
  - `peak_shaving_buffer_w`: Proactieve veiligheidsmarge in watt (bijv. `200` W) onder het plafond om doorschieten te voorkomen.
  - `peak_shaving_rampup_w`: Hysterese-vermogensstap (standaard `500` W) voordat geknepen toestellen weer mogen opschalen.

### 2.3 Nederland-modus (Slim Salderen, Terugleverkosten-schild & 3×25A Hoofdzekeringbewaking)
**Doel:** De optimale energiestrategie bieden voor Nederlandse huishoudens en het MKB — met bescherming van `3×25A` huisaansluitingen tegen dure netverzwaring, vermijden van terugleverkosten, actief terugregelen bij negatieve EPEX NL-prijzen en maximale day-ahead arbitrage voor en na de afbouw van de *salderingsregeling*.
- **Waarom Nederlandse Optimalisatie Verschilt van Vlaanderen:**
  - Anders dan in Vlaanderen (waar Fluvius een rollende 15-minuten kwartierpiek boven `2,50 kW` aanrekent), hanteren Nederlandse netbeheerders (**Liander**, **Enexis**, **Stedin**) een vast jaarlijks *vastrecht aansluitcapaciteit*. Verzwaren van een standaard **`3×25A`** (`17,25 kW`) aansluiting naar **`3×35A`** kost circa **€ 1.000+ per jaar** extra aan vaste netbeheerkosten.
  - Daarom combineert de Nederlandse modus vier pijlers zonder het woningvermogen kunstmatig op een kwartierlimiet van `2,50 kW` af te knijpen:
    1. **Per-fase `3×25A` Dynamic Load Balancing (DLB):** Bewaakt continu de fasestromen `L1`, `L2` en `L3` uit de DSMR P1-meter zodat **Raedian** EV-laadpalen, **Solis** hybride batterijopslag, warmtepompen en inductiekoken veilig samenwerken op een `3×25A` hoofdzekering zonder verzwaring naar `3×35A`.
    2. **Direct Zon-zelfverbruik & Thermische/EV-buffering:** Stuurt elke overtollige watt zonne-energie eerst naar woningverbruik, **Solis** thuisbatterijen, **Raedian** 1F/3F zonneladen en SG-Ready warmtepompen om teruglevervolumes en leveranciers-*terugleverkosten* te minimaliseren.
    3. **Terugregeling bij Negatieve EPEX NL-prijzen (`min_profitable_export_price` & `active_inverter_curtailment`):** Staat teruglevering aan het net alleen toe zolang de netto terugleververgoeding rendabel is, en regelt het omvormervermogen traploos terug tot het eigen huisverbruik zodra alle buffers vol zijn en de netto exportprijs negatief wordt.
    4. **EPEX NL Day-Ahead Arbitrage (`dynamic_forecast`):** Laadt thuisbatterijen en EV's op tijdens de goedkoopste EPEX NL-uren en ontlaadt tijdens dure avondpieken (`17:00–21:00`).

### 2.3b Duitse Marktconformiteit (§14a EnWG BNetzA BK6-22-300, *Solarspitzengesetz* & VDE-AR-N 4105)
**Doel:** Kant-en-klare naleving van de Duitse regelgeving en tariefarbitrage bieden voor Duitse residentiële en commerciële installaties (`country: "DE"`):
- **§14a EnWG Stuurbare Verbruikers (*SteuVE*) — *EMS-Steuerung* vs. *Direktsteuerung*:**
  - Implementeert het wettelijke besluit **Bundesnetzagentur BK6-22-300** voor `steuve_count` (`n = 1..32`) geregistreerde stuurbare verbruikers (EV-laadpalen, batterijladen uit het net, warmtepompen `> 4,2 kW`), waarbij de gegarandeerde minimumafname van `4,2 kW` wordt geschaald met de wettelijke gelijktijdigheidsfactor (*Gleichzeitigkeitsfaktor*, **GZF**: `1,00` bij `n=1`, `0,80` bij `n=2`, `0,75` bij `n=3`, `0,70` bij `n=4`, aflopend tot `0,45` bij `n ≥ 9`).
  - In **`EMS-Steuerung` (`steuve_mode: "ems"`)** telt GEMS het realtime lokale PV-dakoverschot rechtstreeks op bij de toegestane netafname — zodat EV's en thuisbatterijen ook tijdens actieve netbeheerder-dimming op vol zonnevermogen blijven laden — en coördineert het **SG-Ready Stand 1 (*EVU-Sperre*)** warmtepompdimming bij activering via EEBUS `CS-LPC` of **FNN Steuerbox** (`fnn_steuerbox` contacten `K3`/`K4`).
- **Februari 2025 *Solarspitzengesetz* (§9 EEG 60% Terugleverlimiet & §51 EEG Nulvergoeding bij Negatieve Spotprijs):**
  - **`de_eeg_60pct_cap_enabled` (§9 EEG):** Begrenst de netto netinjectie dynamisch tot `60%` van het geïnstalleerde PV-piekvermogen (`kWp`), *nadat* overschot is opgevangen in thuisbatterijen, EV-laden en thermische buffers (en respecteert tevens `100% / 60% / 30% / 0%`-trapsignalen van een **FNN Steuerbox** `K1`/`K2` of EEBUS `CS-LPP`).
  - **`de_solarspitzen_neg_curtail` (§51 EEG):** Waardeert de terugleververgoeding automatisch op `€ 0,00/kWh` zodra EPEX Spot DE-LU-prijzen negatief worden en geeft voorrang aan lokale absorptie in batterij/EV/warmte en omvormer-terugregeling.
- **VDE-AR-N 4105 *Schieflastbegrenzung* (`de_schieflast_limit_enabled`):** Begrenst 1-fasige EV-laadpalen en 1-fasige opslagomvormers automatisch tot `≤ 4,6 kVA` (`20,0 A`) asymmetrische fase-onbalans op 3-fasige aansluitingen.

### 2.4 Strikte Land- & Regio-isolatiegarantie
**Doel:** Garanderen dat landspecifieke netregels nooit zichtbaar zijn of ingrijpen op installaties in een ander land.
- **Vlaanderen (`BE` + `flanders`):** Activeert exclusief de 15-minuten *Capaciteitstarief*-piekbewaker (`capacity_peak_limit_kw`, wettelijk minimum `2,50 kW`), jaarbewuste VNR-*Capaciteitstarief*-waardering (`2026`: `€ 53,39/kW/jr`; `2027+`: `€ 57,74/kW/jr` excl. btw + 6% btw, plus optioneel `capacity_tariff_kw_year` `20–150 €/kW/jr`), het Slim Adaptief Plafond, piekwaarschuwingen en Vlaamse *Groenestroomcertificaten* (GSC).
- **Wallonië (`BE` + `wallonia`):** Activeert exclusief zowel het verplichte **Waalse 7d/7 klassieke Bihoraire**-schema voor tweevoudige / vaste piek-dalcontracten (**Daluren:** `22:00–07:00` & `11:00–17:00`; **Piekuren:** `07:00–11:00` & `17:00–22:00`, ma–zo) als het optionele CWaPE **`Tarif Impact`**-distributietarief (7 dagen/week: `ECO` `01:00–07:00` & `11:00–17:00`; `MEDIUM` `07:00–11:00` & `22:00–01:00`; `PIC` `17:00–22:00`), waardoor `dynamic_forecast` batterijladen en Slim EV-laden automatisch naar goedkope nacht- en middagvensters verschuiven en tijdens `17:00–22:00` ontladen.
- **België (`BE` — Vlaanderen, Wallonië, Brussel):** Activeert exclusief de Belgische Elia hernieuwbare energiemix-synchronisatie, Belgische Super-Dal-optimalisatie (`01:00–07:00`), jaarbewuste Belgische bijzondere federale accijnspresets (`2026`: `€ 0,0422/kWh`; `2027+`: `€ 0,0392/kWh` excl. 6% btw), optionele **Synergrid C10/11 Plug & Play `800 W` AC-batterijbegrenzing (`plug_in_800w_cap`)** en DNB IEC 60870-5-104 telecontrole.
- **Duitsland (`DE`):** Activeert exclusief §14a EnWG BNetzA BK6-22-300 *SteuVE*-dimming (`steuve_dimming_active`, `steuve_mode`, `steuve_count`, `steuve_limit_w`), *Solarspitzengesetz* §9 EEG `60%`-terugleverbeperking (`de_eeg_60pct_cap_enabled`) & §51 EEG nulvergoeding/terugregeling bij negatieve spotprijzen (`de_solarspitzen_neg_curtail`), VDE-AR-N 4105 *Schieflastbegrenzung* (`de_schieflast_limit_enabled`) en §14a EnWG Modul 3 variabele *Netzentgelte* (`dno_tariff_mode: "de_modul3"`), en ondersteunt daarnaast strikte Zero-Export (*Nulleinspeisung*) net als `NL`.
- **Nederland (`NL`), Luxemburg (`LU`) en Overige Regio's:** Bij keuze van een niet-Vlaams land worden Vlaamse *Capaciteitstarief*-piekbewaking en GSC-compensaties automatisch uitgeschakeld en verborgen, worden Belgische Elia/Super-Dal/IEC-104-diensten gedeactiveerd, blijven post-2027 *terugleverkosten* (`fixed_feed_in_cost_kwh`), jaarlijkse terugleverplafonds (`annual_export_limit_kwh`) en de `>= 50%`-minimumvergoeding strikt beperkt tot `NL`, en worden alle Duitse EnWG/EEG/VDE-opties buiten `DE` automatisch uitgeschakeld.

### 2.5 Bescherming van Vlaamse Groenestroomcertificaten (GSC — Enkel Vlaanderen)
**Doel:** Onterecht terugregelen van zonnepanelen voorkomen en certificaatinkomsten beschermen voor bestaande Vlaamse PV-installaties tijdens uren met negatieve Day-Ahead spotprijzen.
- **Probleem:** Veel oudere installaties ontvangen € 90, € 210, € 230, € 250, € 270, € 330, € 350 of € 450 per 1.000 kWh opgewekte zonne-energie. Als de spotprijs voor injectie zakt naar -€ 0,10/kWh, zou een simpele terugregeling de omvormer uitschakelen en € 0,25/kWh aan GSC-opbrengst mislopen — een nettoverlies van € 0,15/kWh!
- **Formule:**
  $$\text{Effectieve Terugregeldrempel} = \text{min\_profitable\_export\_price} - \frac{\text{gsc\_value\_eur\_mwh}}{1000.0}$$
- **Werking:** Met `gsc_value_eur_mwh: 250` en `min_profitable_export_price: 0.00` blijft teruglevering actief en rendabel tot **-250,0 €/MWh (-0,250 €/kWh)**. De omvormer wordt pas teruggeregeld wanneer de negatieve injectieboete groter is dan de certificaatwaarde.

---

## 3. Dynamische Batterij-arbitrage & Tijdschema's

GEMS integreert EPEX Spot Day-Ahead elektriciteitsprijzen (dagelijks opgehaald om 14:00 CET) en Open-Meteo zonnestralingsprognoses om thuisbatterijen slim aan te sturen.

### 3.1 Netlaadstrategieën (`battery_grid_charge_strategy`)
- **`price_only`**: Laadt de batterij geforceerd op vanuit het net zodra de spotprijs onder `force_charge_below_euro` daalt, en ontlaadt naar het net wanneer de prijs boven `force_discharge_above_euro` piekt.
- **`super_dal_only`**: Beperkt netladen uitsluitend tot superdal-vensters van de energieleverancier (bijv. Engie Superdal).
- **`hybrid`**: Combineert prijsgestuurde drempels met de superdal-vensters van het contract.
- **`dynamic_forecast`**: Berekent een kostenoptimaal 24-uurs laad-/ontlaadschema door uurlijkse/kwartier-EPEX-prijzen te combineren met zonneprognoses (`solar_forecast_enabled`, standaard `true`) en afzonderlijke **weekdag- versus weekend-verbruiksprofielen** op basis van de afgelopen 30 dagen (met `home_base_load_w` als terugvalwaarde), waarbij batterijcapaciteit wordt gereserveerd voor avondpieken, gratis zonne-overschot voorrang krijgt en enkel het lokale verbruik wordt gedekt tenzij `force_discharge_above_euro` expliciet is ingesteld.
- **Ingestelde Batterij SoC-grenzen (`min_battery_soc` & `max_battery_soc`)**: Ontladen stopt automatisch bij `min_battery_soc` (`0%–80%`, standaard `10%`), terwijl laden de bovengrens `max_battery_soc` (`50%–100%`, standaard `100%`, met `min_battery_soc < max_battery_soc`) respecteert om cellevensduur en noodreserve te waarborgen.

### 3.2 Live BMS Vermogensgrenzen, Zonne-ruimte & Multi-batterij SOC-balancering
- **Live BMS- & Hybride AC-vermogensbegrenzing**: Zowel de realtime batterijsturing als de 24-uurs dynamische prognose gebruiken de live maximale laad- en ontlaadvermogens uit het BMS en begrenzen batterij-ontlading op hybride omvormers tot de resterende AC-uitgangsruimte zodat actieve zonneproductie nooit wordt afgetopt.
- **SOC-gewogen Verdeling bij Meerdere Batterijen**: Op locaties met meerdere hybride omvormers of BESS-eenheden verdeelt GEMS het totale laadvermogen naar rato van de resterende laadruimte ($\text{MaxCap}_i \times (100 - \text{SOC}_i)$) en het ontlaadvermogen naar rato van de bruikbare energie boven de ondergrens ($\text{MaxCap}_i \times (\text{SOC}_i - \text{MinSOC})$), zodat alle batterijbanken gelijkmatig naar dezelfde SOC convergeren.
- **Gedempte Closed-Loop Regeling**: Bij het compenseren van het netto woningverbruik of bij zero-export PV-terugregeling op basis van een externe slimme meter past GEMS closed-loop demping toe om oscillaties tussen meter en omvormer te elimineren.

### 3.3 Aangepaste Laadvensters & Winter / Weinig-Zon Terugvalmodus
- **Aangepaste Laadvensters**: Gebruikers kunnen meerdere vaste laadvensters instellen met exacte start-/eindtijden en doel-SOC-percentages (bijv. 02:00 – 05:00 tot 90% SOC). Deze handmatige tijdvensters krijgen voorrang op algemene arbitrageregels.
- **Winter / Weinig-Zon Terugvalmodus (`winter_fallback_enabled`)**: Wanneer de batterij door aanhoudend bewolkt winterweer op of onder `winter_fallback_trigger_soc` (standaard `25%`) blijft en de 24-uurs zonneprognose (of de PV-opbrengst van de afgelopen 24 uur) onvoldoende is om de batterij te vullen, laadt GEMS de batterij automatisch bij tijdens de `winter_fallback_cheapest_hours` (standaard `2` uur) goedkoopste momenten van de dag tot `winter_fallback_target_soc` (standaard `65%`, zodat er ruimte blijft voor onverwachte middagzon). Zowel de realtime regeling als de 24-uurs prognose respecteren hierbij strikt het Vlaamse kwartierpiekplafond en de hoofdzekering per fase.

---

## 4. Slim EV-laden (Aanbevolen Modbus TCP & Ingebouwde OCPP)

GEMS stuurt slimme EV-laadpalen aan via **Modbus TCP/RTU-veldbus (aanbevolen)** of via de ingebouwde **Native OCPP 1.6-J WebSocket-server** (`ws://<EMS-IP>:8887/<ChargePointID>` en `ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>`):

- **Waarom Modbus TCP de Voorkeur Heeft**: Modbus-registers bieden directe, sub-seconde stroomregeling (6 A tot 32 A). Dit is essentieel voor reactieve Vlaamse piekbewaking en nauwkeurig zonneladen. Bovendien kan de laadpaal tegelijkertijd via OCPP verbonden blijven met een extern CPO-afrekenplatform of werkgeversvergoedingsdienst zonder enige verstoring.
- **Ingebouwde OCPP-server**: Beschikbaar voor laadpalen zonder Modbus TCP of voor volledig zelfstandige thuisinstallaties zonder cloud-CPO.
- **`smart_ev_cheapest_hours`**: Analyseert automatisch de 24-uurs EPEX-tariefcurve en verhoogt het EV-laadvermogen tijdens de $N$ goedkoopste uren van het etmaal.
- **Dynamic Load Balancing & Prioriteitsniveaus**: Balanceert continu de laadstroom ten opzichte van de hoofdzekering (`grid_nominal_current_a`) en individuele fasestromen (`phase_limit_amps`) over `1×230V`, `3×230V` Delta en `3×400V+N` netstelsels. In de vlootmodus `Priority Queue` gelden vijf strikte niveaus (`VIP > Hoog > Normaal > Laag > Enkel Zon`), waarbij `Laag` bij schaarste voorrang verleent aan `Normaal` maar wel op net- of dalstroom mag blijven laden.

---

## 5. 24-uurs Effectieve Tariefcurve, Regionale Contracten & Besparingsberekening

| Configuratie Energiecontract | 24-uurs Tariefcurve-visualisatie |
| :---: | :---: |
| ![Tabblad Energiecontract](../../screenshots/settings_contract.png) | ![Tariefvisualisatie](../../screenshots/settings_contract_tariffs.png) |

### 5.1 Ondersteunde Duitse, Belgische & Nederlandse Leveranciersprofielen
- **`Dynamic-DE` (§41a EnWG EPEX Spot DE-LU, `DE`)**: Kwartier- (`15m`) of uurlijkse (`60m`) EPEX Spot DE-LU dynamische wizard met presets voor **Tibber Deutschland**, **Ostrom SimplyDynamic**, **Octopus Energy Germany**, **Rabot Charge**, **aWATTar Hourly DE** en **E.ON / Vattenfall / EnBW Dynamic DE**, **`19% MwSt`**, Duitse wettelijke heffingen 2026 (`€ 0,06656/kWh` basisheffingen of `€ 0,15556/kWh` vlakke heffingen + *Netzentgelt* excl. MwSt) en optionele **§14a EnWG Modul 3** tijdvariabele *Netzentgelte*.
- **Vattenfall Nederland — FlexPrijs (`vattenfall_dynamic`, NL)**: Kwartier- (`15m`) of klokuurgemiddelde (`60m`) EPEX Spot NL (`1,00×`) doorgifte + `€ 0,0211/kWh` *Inkoopvergoeding*, `€ 95,40/jaar` *Vastrecht*, wettelijke Nederlandse *Energiebelasting* excl. btw (**2026: `€ 0,09161/kWh`** / **2027: `€ 0,08802/kWh`** excl. `21%` btw), `21%` btw en `1,00×` EPEX Spot NL terugleververgoeding (`€ 0,0000/kWh` inhouding).
- **Eneco Dynamisch & Frank Energie Dynamisch (`NL` / `BE`)**: Regionale EPEX NL- of EPEX BE-spotformules met keuze tussen `15m`- en `60m`-spotafrekening, automatische btw (`21%` NL / `6%` BE) en wettelijke heffingen.
- **TotalEnergies Pixel Dynamic**: Factor, opslag (€/kWh), jaarlijkse abonnementskost en injectieformule.
- **Mega Smart / Cosy Dynamic**: Transparante dynamische formule met instelbare factor en leveranciersopslag.
- **Bolt Dynamisch**: 100% lokaal groen dynamisch contract met realtime spotdoorgifte.
- **Engie Dynamic & Flextime**: EPEX-doorgifte en tijdgebonden tariefschijven.
- **Luminus Dynamic, Ecopower, Dats 24, Octa+, Trevion, Aspiravi**.
- **Belgisch Tweevoudig Tarief (Piek/Dal) & Nederlandse Post-2027 Vaste Contracten**: Dag-/nachttarieven met DNB-presets, plus optionele Nederlandse *terugleverkosten* (`fixed_feed_in_cost_kwh`) en controle op de wettelijke `>= 50%`-minimumvergoeding van het kale leveringstarief.

### 5.2 Netbeheerder- & Heffingsprofielen (DNB)
- **Duitsland (§14a EnWG Modul 3 Tijdvariabele *Netzentgelte* — `dno_tariff_mode: "de_modul3"`, Enkel `DE`)**: 3-traps Duitse distributienettarieven (`NT` Laag `00:00–06:00` & `11:00–15:00`, standaard `€ 0,0178/kWh`; `ST` Standaard `06:00–11:00`, `15:00–17:00` & `21:00–00:00`, standaard `€ 0,0890/kWh`; `HT` Hoog `17:00–21:00`, standaard `€ 0,1495/kWh` excl. `19% MwSt`) boven op `€ 0,06656/kWh` wettelijke heffingen, waarmee batterij- en EV-laden automatisch naar `NT`-vensters verschuiven en tijdens `HT`-avondpieken wordt ontladen.
- **Nederland (Liander / Enexis / Stedin)**: Wettelijke Nederlandse *Energiebelasting*-presets excl. btw (**2026: `€ 0,09161/kWh`** / **2027: `€ 0,08802/kWh`**) + `21%` btw (`3×25A` aansluitbewaking via per-fase DLB).
- **Fluvius (Vlaanderen)**: € 0,0204/kWh distributienettarief of gecombineerde 2027 nettarief + federale accijnspreset (`€ 0,0392/kWh` = € 39,20/MWh) + 6% btw.
- **ORES & RESA (Wallonië — Vlak of CWaPE `Tarif Impact`)**: Vlakke nettarieven (€ 0,0950 / € 0,0920/kWh + 2027 federale accijns) of het CWaPE **`Tarif Impact`** 7 dagen/week (`ECO`: `01:00–07:00` & `11:00–17:00`, RESA `€ 0,0252` / ORES `€ 0,0284`; `MEDIUM`: `07:00–11:00` & `22:00–01:00`, RESA `€ 0,0755` / ORES `€ 0,0812`; `PIC`: `17:00–22:00`, RESA `€ 0,1258` / ORES `€ 0,1345` €/kWh excl. 6% btw).
- **SIBELGA (Brussel)**: € 0,0820/kWh nettarief (inclusief 2027 federale accijnspreset) + 6% btw.

### 5.3 Live 24-uurs Tariefcurve-visualisatie
- **Gestapelde Kostenopbouw**: Toont per uur de 4 prijscomponenten: kale EPEX Spot-groothandelsprijs, leveranciersopslag, netbeheer-/energiebelasting en btw (`6%` BE residentieel / `21%` NL).
- **Dynamische Terugleverlijn**: Toont de werkelijke netto terugleververgoeding en markeert uren met negatief rendement met een **Terugregeladvies**.

### 5.4 Op Telemetrie Gebaseerde Financiële Besparingsberekening
GEMS berekent de live **Geschatte GRID-EMS Besparing** (`Dag`, `Maand`, `Jaar` en `Totaal`) rechtstreeks uit gemeten slimme-meter-, omvormer-, batterij- en laadpaaldata gekoppeld aan uw geconfigureerde stroomcontract — zonder hypothetische aannames:
- **Zon-zelfverbruik (`solar_savings_eur`)**: Direct verbruikte of lokaal opgeslagen zonne-energie gewaardeerd tegen het uitgespaarde afnametarief min een eventueel gederfde positieve terugleververgoeding.
- **Batterij & Tariefsturing (`battery_savings_eur`)**: Opgeslagen batterij-energie die tijdens dure uren wordt ontladen, afgezet tegen de werkelijke laadkost van die opgeslagen energie.
- **Slim EV-laden & Terugregeling (`smart_dispatch_savings_eur`)**: Gerealiseerd tariefvoordeel door laden in daluren t.o.v. het daggemiddelde plus vermeden negatieve terugleverkosten dankzij actieve PV-terugregeling en lokale sturing.
- **Capaciteitspiek-besparing (`peak_shaving_savings_eur`, enkel Vlaanderen)**: Vermeden maandelijkse *Capaciteitstarief*-toeslagen doordat batterij- en EV-piekbewaking de kwartierpiek lager houdt dan de ongestuurde belasting, gewaardeerd tegen het jaarbewuste VNR-gemiddelde (`2026`: `€ 53,39/kW/jr`, `2027+`: `€ 57,74/kW/jr` excl. btw) of uw eigen `capacity_tariff_kw_year` plus `6%` btw (strikt `€ 0,00` en verborgen buiten Vlaanderen).

---

## 6. 24-uurs Dynamische Batterijplanner, EV-vertrekplanning & Thermische Buffering
- **Piekbewuste 24-uurs Batterijplanning & Ochtend-zonneruimte (`solar_hold`)**: Combineert 15-minuten (`15m`) en uurlijkse (`60m`) effectieve afname- en teruglevertarieven met zuivere weekdag/weekend basislastprofielen en dakoriëntatie-bewuste PV-voorspellingen. Bij onrendabele of negatieve middagprijzen houdt GEMS 's ochtends batterijruimte vrij (`solar_hold`) tijdens rendabele teruglevering zodat de batterij 's middags gratis zonnestroom opvangt vóór terugregeling nodig is.
- **Laadpaal-gestuurd EV-vertrekdoel (`+kWh tegen UU:MM`)**: Selecteert zonne-overschot en de goedkoopste kwartieren vóór `departure_time` binnen het Vlaamse piekplafond en de hoofdzekering, met automatische piekveilige inhaalsturing zodra de resterende tijd dit vereist.
- **4-Standen SG-Ready & Thermische Voorverwarming / Noodafschakeling**: Verhoogt thermische comfortdoelen bij zonne-overschot, negatieve prijzen of goedkope uren vóór avondpieken (`Stand 3` / `Stand 4`) en schakelt enkel als laatste redmiddel terug (`Stand 1` met compressorbescherming) wanneer EV-laden reeds op `0 A` staat en batterijsteun volledig benut is.
