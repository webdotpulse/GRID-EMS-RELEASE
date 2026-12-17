# GEMS : Manuel de Câblage, Configuration & Utilisation — Onduleur Hybride Tout-en-Un & Stockage LiFePO4 GSL Energy (`GSL48-5.5K-20KWH`)

> 🌐 **Language / Taal / Langue / Sprache:** [English](../gsl_energy_manual.md) | [Nederlands](../nl/gsl_energy_manual.md) | **Français** | [Deutsch](../de/gsl_energy_manual.md)

Ce manuel complet pour installateurs et propriétaires couvre l'**unité tout-en-un onduleur hybride & stockage LiFePO4 GSL Energy** (*Optical-Lithium-Storage Integrated Machine*, modèle **`GSL48-5.5K-20KWH`** — onduleur hybride monophasé 5,5 kW + stockage intégré 48 VDC / 20 kWh LiFePO4, ainsi que les séries `GSL-ESS` / `GSL-AIO` / `GSL-H`). Il détaille les caractéristiques nominales exactes, la **règle critique de tension 15S vs 16S LiFePO4**, le câblage AC / PV / DC / PE / RS-485 / CAN, la séquence obligatoire de mise sous/hors tension, les réglages du menu LCD, l'intégration **GRID-EMS (GEMS)** (`gsl_energy_aio`), l'exploitation quotidienne et le diagnostic des codes d'erreur.

> [!TIP]
> **Liens Documentation & Guide Web :**
> - 📕 **[Manuel GSL Energy Tout-en-Un (HTML Prêt à Imprimer / PDF)](../../manuals/fr/gems-gsl-energy-manual-fr.html)**
> - 💻 **[Guide Web Interactif GSL Energy](../../manuals/fr/gsl-energy.html)**
> - 🛠️ **[Hub de Documentation GEMS](../../manuals/fr/index.html)**

---

## 1. Présentation Matérielle & Plaque Signalétique (`GSL48-5.5K-20KWH`)

Le **`GSL48-5.5K-20KWH`** réunit un onduleur/chargeur hybride monophasé de 5,5 kW et un banc de batteries LiFePO4 modulaire de 20 kWh dans une armoire verticale unique.

| Paramètre | Spécification `GSL48-5.5K-20KWH` | Note Technique Installateur |
| :--- | :--- | :--- |
| **Désignation Produit** | Optical-Lithium-Storage Integrated Machine | Armoire tout-en-un onduleur hybride monophasé + stockage LiFePO4 |
| **Modèle** | **`GSL48-5.5K-20KWH`** | Vérifiez la plaque signalétique avant le dimensionnement des disjoncteurs |
| **Puissance AC Nominale** | **`5,5 kW`** (`5 500 W` en continu) | Sinusoïde pure monophasée, `220 VAC` / `230 VAC` configurable, `50/60 Hz` |
| **Entrée AC Réseau / Groupe** | **`170–280 VAC`**, `50/60 Hz` | Monophasé L + N + PE ; plage étroite (`UPS`) ou large (`APL`) |
| **Plage MPPT PV** | **`120–450 VDC`** *(Voc PV Max `500 VDC`)* | Dimensionnez la tension `Voc` strictement sous `450 VDC` à froid (`-10 °C`) |
| **Chimie & Cellules Batterie** | **LiFePO4 — `48 VDC` (`Li-3,2 VDC × 15`, 15S)** | **CRITIQUE :** Architecture 15 cellules (`48,0 V` nominal) — **PAS** 16S (`51,2 V`) ! |
| **Énergie Stockée Intégrée** | **`20 kWh`** (`200 Ah` nominal / modules empilés) | ~18 kWh utiles à 90 % DoD (`10 %` réserve SoC) |
| **Interface EMS Externe** | **RS-485 Modbus RTU (`9600 bps, 8N1`, ID `1`)** | Adaptateur USB-RS485 vers GEMS ou passerelle Modbus TCP (`Port 502`) |
| **Interface BMS Interne** | **CAN / RS-485** (protocole `GSL` / `PYL` / `PACE`) | Boucle fermée SoC %, tension, courant & protections thermiques |
| **Modèle GEMS** | **`gsl_energy_aio`** *(Expérimental — Pilotage Batterie Actif)* | Protocole principal SRNE V1.7 (`0x0100`/`0x0212`/`0xE204`) + secours GSL-H Deye-1P |

> [!CAUTION]
> **GARDE-FOU CRITIQUE 15S (`48,0 V`) vs 16S (`51,2 V`) !**
> La plaque signalétique `GSL48-5.5K-20KWH` indique explicitement **`48VDC (Li-3.2VDC*15)`** (15 cellules en série).
> - Ne sélectionnez **JAMAIS** un profil 16 cellules (`L16` / `51,2 V`) avec charge à `57,6–58,4 V` sur un pack 15S — cela applique `3,84–3,89 V/cellule`, provoquant des déclenchements de surtension BMS ou la dégradation des cellules !
> - Activez toujours la communication BMS en boucle fermée (`GSL` / `PYL` / `L15`) ou appliquez des seuils **15S stricts** : Absorption **`53,2–54,0 V`**, Float **`52,5 V`**, Coupure basse **`44,0–45,0 V`**.

---

## 2. Préparation, Dégagements & Protections Électriques

1. **Local Technique :** Installez en intérieur sec et ventilé (`0 °C` à `40 °C` ; ne jamais charger du LiFePO4 sous `0 °C`). Respectez **`300 mm`** de dégagement au-dessus et **`200 mm`** sur les côtés pour la ventilation.
2. **Charge au Sol :** Une armoire 20 kWh pèse **`180–230 kg`** — posez sur dalle plane porteuse et fixez les équerres anti-basculement.
3. **Protections Obligatoires (NF C 15-100 / RGIE) :**
   - **Entrée AC (`AC IN`) :** Disjoncteur bipolaire `32 A` courbe C + différentiel `30 mA` Type A (ou B selon norme locale), câble cuivre **`6 mm²`**.
   - **Sortie AC (`AC OUT / EPS`) :** Disjoncteur `32 A` + différentiel `30 mA` alimentant un sous-tableau secouru dédié (`6 mm²`). **Ne raccordez JAMAIS `AC OUT` en parallèle sur `AC IN` !**
   - **Entrée PV DC :** Sectionneur DC bipolaire non polarisé **`≥ 500–600 VDC / 25 A`** + **Parafoudre DC Type II**, câble solaire **`4–6 mm²`** (`EN 50618`).
   - **Protection DC Batterie :** Vérifiez le disjoncteur DC intégré (`125–150 A` 2P non polarisé) sur **OFF**. Extension externe : câbles identiques **`35–50 mm²`** via disjoncteur DC `150–200 A`.
   - **Terre (`⏚ PE`) :** Raccordez la borne de masse de l'armoire à la barrette de terre principale en cuivre vert/jaune **`≥ 6 mm²`** (`10 mm²` avec parafoudre).

---

## 3. Câblage Étape par Étape

> [!WARNING]
> **CONSIGNATION HORS TENSION :** Disjoncteurs `AC IN`, `AC OUT`, sectionneur PV, disjoncteur batterie et interrupteurs modules strictement sur **OFF**. Vérifiez `0 V` au multimètre CAT III avant tout raccordement.

### 3.1 Ordre de Raccordement Puissance
1. **Terre (`PE`) :** Raccordez la mise à la terre en premier (et débranchez-la en dernier).
2. **Modules Batterie (si empilés en interne) :** Interrupteurs **OFF** → réglez les micro-interrupteurs DIP `ADD` **hors tension** (**Maître 1 = Adresse `1`** `ON OFF OFF OFF`, **Esclave 2 = Adresse `2`** `OFF ON OFF OFF`) → serrez les câbles DC parallèles (`P+`/`P+`, `P-`/`P-` à `8–10 N·m`) → reliez `RS485-Link` entre modules → reliez le port **`BMS`** du Maître 1 au port **`BMS`** de l'onduleur.
3. **Chaîne Solaire PV (`120–450 VDC` MPPT) :** Mesurez `Voc` et polarité (`PV+`/`PV-`) ; vérifiez `Voc` corrigée à `-10 °C` strictement `< 480 VDC` (ex. 9–10 panneaux 450 Wc ≈ `400–442 V` à `-10 °C`).
4. **AC Réseau (`AC IN`) & Sortie Secourue (`AC OUT`) :** Raccordez `L`/`N`/`PE` depuis le tableau principal sur `AC IN`, et les charges secourues sur `AC OUT`. (Gardez les bornes VE en amont côté réseau `AC IN` !).

### 3.2 Câblage Communication (BMS Interne & RS-485 Modbus GEMS)

| Port / Bus | Connecteur | Brochage / Bornier | Paramètres & Rôle |
| :--- | :--- | :--- | :--- |
| **Liaison BMS Interne** *(Batterie Maître → Onduleur `BMS`)* | RJ45 (Câble BMS fourni) | **CAN :** Broche `4` = `CAN-H`, Broche `5` = `CAN-L`<br>**RS-485 :** Broche `1`/`8` = `B-`, `2`/`7` = `A+` *(vérifier l'étiquette)* | Télémétrie BMS en boucle fermée (`SoC %`, `V`, `I`, limites thermiques, `GSL`/`PYL`) |
| **Port EMS Externe** *(Onduleur `RS485 / WiFi COM` → GEMS)* | RJ45 ou bornier 2 pts | **`RS485-A (+)`** → USB-RS485 **`A / D+`**<br>**`RS485-B (-)`** → USB-RS485 **`B / D-`**<br>**`GND`** → USB-RS485 **`GND`** | **Modbus RTU**, **`9600 bps, 8N1`**, **Slave ID `1`** (paire torsadée blindée, résistance `120 Ω` sur longue distance) |
| **Passerelle Modbus TCP Optionnelle** | Ethernet RJ45 (Bail DHCP fixe) | Serveur Modbus TCP transparent **`Port 502`**, Unit ID `1` | Recommandé si le contrôleur GEMS est distant (> 15 m) sur le réseau local |

> [!IMPORTANT]
> **Ne partagez jamais le bus BMS interne :** Branchez l'adaptateur USB-RS485 GEMS (ou la passerelle DTU) uniquement sur le **port externe de supervision / RS-485 / Wi-Fi COM**, jamais sur la liaison BMS interne !

---

## 4. Séquence Obligatoire de Mise en Service & d'Arrêt

1. **Démarrage (Soft-Start) :** Contrôle polarité à froid → Fermez le disjoncteur DC batterie → Maintenez **`POWER / SW`** de la batterie Maître `2–3 s` (`RUN` vert, `ALM` éteint, attendre `5–10 s` de précharge) → Allumez l'interrupteur de l'onduleur → Vérifiez `~48 V` & `SoC %` sur LCD → Vérifiez les menus (Section 5) → Fermez le sectionneur **PV DC** → Fermez **`AC IN`**, puis **`AC OUT`**.
2. **Arrêt Sécurisé (Ordre Strictement Inverse) :** `AC OUT` OFF → `AC IN` OFF → Sectionneur PV OFF → Interrupteur onduleur OFF → Maintenez `POWER` batterie `3 s` puis ouvrez le disjoncteur DC batterie → Attendez **5 minutes minimum** (`< 5 VDC` mesuré) avant toute intervention.

---

## 5. Réglages Recommandés du Menu LCD

Maintenez **`ENTER`** (`3 s`) pour ouvrir les paramètres (`UP`/`DOWN`, `ENTER`, `ESC`) :

| Menu | Paramètre | Valeur Recommandée (`GSL48-5.5K-20KWH`) | Rôle & Interaction GEMS |
| :---: | :--- | :--- | :--- |
| **`01`** | **Priorité Source Sortie** | **`SBU`** *(Solaire → Batterie → Réseau)* | Autoconsommation maximale ; GEMS bascule `0xE204` vers `UTI (1)` en charge forcée EPEX puis restaure `SBU (2)`. |
| **`02`** | **Plage Tension AC** | **`UPS`** (`170–280 VAC`) | Transfert rapide (`~10 ms`) pour électronique sensible (`APL` uniquement sur groupe électrogène). |
| **`06`** | **Priorité Source Charge** | **`CSO`** *(Solaire d'abord)* | Charge solaire prioritaire ; GEMS bascule `0xE20F` sur `SNU (2)` (Hybride) en heures creuses EPEX et `OSO (3)` en décharge. |
| **`07`** | **Courant Charge Combiné Max** | **`80 A`** *(jusqu'à `100 A`)* | Taux sûr ~`0,2 C` pour 20 kWh 48 V (`~3,8 kW`). |
| **`08`** | **Type Batterie** | **`L15`** *(LiFePO4 15S)* ou **`USE`** | **CRITIQUE :** Conforme à `48VDC (Li-3.2VDC*15)` — jamais `L16` ! |
| **`09` / `11`** | **Tension Boost / Float** *(si `USE`)* | **`53,5 V`** Boost / **`52,5 V`** Float | Plafond strict 15S (`3,57 V` / `3,50 V` par cellule). |
| **`12` / `14`** | **Retour Réseau / Coupure Basse** | **`46,5 V`** Réseau / **`44,5 V`** Coupure | Protège les cellules 15S sous `2,97 V/cellule`. |
| **`28`** | **Courant Charge Secteur Max** | **`40–60 A`** (`~2,0–2,9 kW`) | GEMS module dynamiquement `0xE205` (`0,1 A`) lors des créneaux EPEX. |
| **`30`** | **Adresse Modbus RS-485** | **`1`** (`9600 bps, 8N1`) | Identifiant par défaut du pilote `gsl_energy_aio`. |
| **`32` / `33`** | **Communication & Protocole BMS** | **`485`** ou **`CAN`** → **`GSL`** *(ou `PYL`)* | Active la télémétrie BMS en boucle fermée (`SoC %`, limites dynamiques). |
| **`38`** | **Sortie AC** | **`230 V`** / **`50 Hz`** | Standard réseau européen. |
| **`58`–`62`** | **Seuils SoC BMS** | Alarme `15 %` • Coupure **`10 %`** • Max **`100 %`** | Préserve ~18 kWh utiles + ~2 kWh de secours EPS. |

---

## 6. Intégration & Exploitation dans GRID-EMS (GEMS)

1. **Ajoutez d'abord le compteur réseau** (`p1_serial`, `linky_tic_serial`, `eastron_sdm120_230` ou `chint_dtsu666`) dans **Paramètres → Appareils**.
2. **Ajoutez `gsl_energy_aio` :** Déverrouillez le **Mode Installateur Certifié 🔒**, activez **Afficher les Pilotes Expérimentaux**, puis ajoutez **`GSL Energy All-in-One Hybrid Inverter & LiFePO4 Storage (GSL48-5.5K)`** (`gsl_energy_aio`) avec `/dev/serial/by-id/usb-...` (`9600 8N1`) ou IP DTU `:502`, **`Unit ID = 1`**, **`Puissance Nominale = 5.5 kW`**, **`Batterie = Oui`**, **`Capacité = 20.0 kWh`**, **`Intervalle = 5 s`**. Vérifiez dans **Debug**.
3. **Stratégies GEMS :** En **Mode Éco**, le surplus PV remplit d'abord les 20 kWh puis pilote votre borne **Raedian** (`6A–32A`) et vos relais thermiques. En **Arbitrage EPEX / Heures Creuses**, GEMS pilote la charge forcée (`0xE204=1`, `0xE20F=2`, `0xE205`) aux heures les moins chères et restaure automatiquement `SBU`.

---

## 7. Maintenance & Codes d'Erreur

| Code / Symptôme | Cause Probable | Action Corrective |
| :--- | :--- | :--- |
| **Erreur `58` — Défaut Communication BMS** | Mauvais port BMS, protocole Menu `33` erroné ou DIP modifiés sous tension | Tout couper ; vérifier DIP Maître=`1` / Esclave=`2`, câble Maître `BMS` → Onduleur `BMS`, Menu `32=485/CAN`, Menu `33=GSL`/`PYL`. |
| **Erreur `06` — Surtension Charge** | Profil 16S (`L16`) choisi par erreur sur un pack 15S (`48V`) | Corriger immédiatement Menu `08 = L15` (ou `USE` Boost `≤ 53,8 V`, Float `≤ 52,5 V`). |
| **Erreur `01` / `04` — Sous-tension Batterie** | Décharge profonde sous `44,5 V` | Rétablir `AC IN` ou PV ; vérifier Menu `59 ≥ 10 %` et Menu `14 ≥ 44,5 V`. |
| **Erreur `09` — Surtension PV** | `Voc` à froid > `500 VDC` | Ouvrir le sectionneur PV immédiatement et réduire la longueur de chaîne (`Voc < 450 VDC` à `-10 °C`). |
| **Erreur `13` / `14` — Surcharge** | Charges sur `AC OUT` > `5,5 kW` | Délestez les gros appareils (laissez toujours les bornes VE sur `AC IN` amont). |
| **Timeout RS-485 dans GEMS** | Fils `A+`/`B-` inversés, débit erroné ou mauvais port | Raccordez sur le port RS-485/COM externe ; vérifiez `9600 8N1`, Menu `30 = 1`, inversez `A+`/`B-` si besoin et reliez `GND`. |
