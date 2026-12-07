# Manuel Compteurs Communicants P1 & Optiques SML/D0 GEMS

> 🌐 **Langue / Taal / Language / Sprache:** [English](../p1_port_manual.md) | [Nederlands](../nl/p1_port_manual.md) | **Français** | [Deutsch](../de/p1_port_manual.md)

Ce manuel fournit toutes les instructions pour raccorder le **Contrôleur GEMS** aux compteurs communicants au Benelux et en Allemagne — couvrant à la fois le **port P1** (DSMR 5.0.2 / e-MUCS belge v1.4 RJ12) et les **compteurs optiques IR allemands** (*moderne Messeinrichtung* `mME` & *intelligentes Messsystem* `iMSys` via USB SML v1 / IEC 62056-21 Mode D0), les modèles compatibles, les brochages, l'activation PIN/port et la configuration dans l'interface GEMS.

---

## 1. Comprendre le Port Utilisateur P1

Les compteurs électriques communicants modernes déployés en Belgique (**Fluvius, Sibelga, ORES, RESA**), aux Pays-Bas (**Liander, Enexis, Stedin**) et au Luxembourg (**Creos**) intègrent une prise client RJ12 identifiée **P1**.

Le port P1 transmet directement à GEMS les données métrologiques officielles du compteur de facturation à haute fréquence (toutes les secondes sur les compteurs DSMR 5.0 / Fluvius / ORES / RESA).

### Mesures Acquises par GEMS
| Mesure | Fréquence | Rôle dans l'Optimisation GEMS |
| :--- | :--- | :--- |
| **Puissance Active Prélevée (W)** | Toutes les 1 s | Déclenche l'écrêtage capacitaire flamand, la décharge batterie ou le bridage VE lors des appels de charge domestiques. |
| **Puissance Active Injectée (W)** | Toutes les 1 s | Routée vers la batterie domestique, la charge VE (6A–32A) ou le boost thermique SG-Ready pour maximiser l'autoconsommation solaire. |
| **Courant (A) & Tension (V) par Phase** | Toutes les 1 s | Surveillés sur les phases L1, L2 et L3 pour l'équilibrage de phase et la protection du disjoncteur principal. |
| **Pointe Quart-Horaire Mensuelle Max. (kW)**<br>`OBIS 1-0:1.6.0` | Chaque télégramme | Puissance moyenne maximale officielle sur 15 minutes du mois en cours, exploitée par le **Plafond Adaptatif Intelligent** de GEMS. |
| **Index Cumulés Import/Export (kWh)** | Chaque télégramme | Index fiscaux (Tarif 1 Jour / Plein & Tarif 2 Nuit / Creux) pour des rapports énergétiques 100 % exacts. |
| **Compteur Gaz Communicant (m³)**<br>`0-n:24.1.0(003)` + `24.2.1` / `24.2.3` | Toutes les 5–60 min | Consommation de gaz naturel relayée sans fil en M-Bus du compteur gaz vers le compteur électrique (y compris le volume compensé en température belge `24.2.3`). |
| **Compteur d'Eau Communicant (m³ / L)**<br>`0-n:24.1.0(007)` + `24.2.1` | Toutes les 5–60 min | Consommation d'eau potable transmise en M-Bus lorsque le distributeur d'eau est jumelé au compteur électrique (ex. Flandre : **Pidpa**, **De Watergroep**, **Farys**, **Water-link** via Fluvius ; capteurs d'eau autonomes HomeWizard, YouLess et ESPHome également pris en charge). |

---

## 2. Compteurs Compatibles & Paramètres de Transmission

| Région / Gestionnaire (GRD) | Modèles de Compteurs Courants | Norme | Débit Série |
| :--- | :--- | :--- | :--- |
| **Fluvius (Flandre, BE)** | Sagemcom T211 (triphasé), S211 (monophasé), Landis+Gyr E360 | e-MUCS v1.4 / DSMR 5.0.2 | **115 200 bauds** (8N1) |
| **Sibelga (Bruxelles, BE)** | Sagemcom T211 / S211 | e-MUCS v1.4 / DSMR 5.0.2 | **115 200 bauds** (8N1) |
| **ORES / RESA (Wallonie, BE)** | Sagemcom T211 / Landis+Gyr E360 | e-MUCS v1.4 / DSMR 5.0.2 | **115 200 bauds** (8N1) |
| **Pays-Bas (NL)** | Landis+Gyr E350/E360, Kaifa MA105/MA304, Iskra ME382 | DSMR 5.0.2 / DSMR 4.x | **115 200 bauds** (DSMR 5)<br>**9 600 bauds** (DSMR 4/3/2) |
| **Creos (Luxembourg)** | Sagemcom T210-D Smarty | e-MUCS / DSMR 5.0 | **115 200 bauds** (8N1) |
| **Allemagne (`DE` — MSB mME / iMSys)** | Holley DTZ541, ISKRAEMECO MT681/MT175, EMH eHZ/mME4.0, Easymeter Q3A, Landis+Gyr E320, Hager eHZ | Optique IR DIN 43863-5 (**SML v1** binaire & **IEC 62056-21 D0**) | **9 600 bauds** (8N1 ; 7E1 D0 en option) |

---

## 3. Brochage Physique & Électrique (RJ12 vs RJ11)

L'embase P1 du compteur communicant est une prise modulaire **6 positions, 6 contacts (6P6C)** de type RJ12.

### Peut-on Utiliser un Câble Téléphonique Standard RJ11 à 4 Fils ?
**Oui.** Les fiches téléphoniques standard sont au format **RJ11 (6P4C)**. Elles s'insèrent parfaitement au centre de la prise 6P6C et établissent le contact avec les **broches centrales 2, 3, 4 et 5**. Comme l'adaptateur USB est alimenté en 5 V directement par le port USB du GEMS Controller, la broche 1 (+5 V fournie par le compteur) est facultative !

### Comparaison du Brochage
| Broche | Nom du Signal | Fonction Électrique | RJ12 (6P6C) | RJ11 (6P4C) |
| :---: | :--- | :--- | :---: | :---: |
| **Broche 1** | **Alimentation +5V** | Sortie +5 VDC (jusqu'à 250 mA en DSMR 5.0) pour dongles autonomes. | Fil 1 | *Non connecté* |
| **Broche 2** | **Demande de données (RTS)** | Entrée. **Doit être maintenue à l'état HAUT (+5V)** pour activer l'envoi des télégrammes. | Fil 2 | Fil 1 |
| **Broche 3** | **Masse Données (GND)** | Masse de référence du signal. | Fil 3 | Fil 2 |
| **Broche 4** | **Réservé (NC)** | Non connecté. | Fil 4 | Fil 3 |
| **Broche 5** | **Sortie Données (TxD)** | Sortie série à collecteur ouvert inversé (0V = Repos / 1 logique). | Fil 5 | Fil 4 |
| **Broche 6** | **Masse Alimentation (GND)** | Masse de référence (reliée en interne à la broche 3 dans le compteur). | Fil 6 | *Non connecté* |

```
    Connecteur RJ12 (6P6C)                      Connecteur RJ11 (6P4C)
   ┌─────────────────────────┐                 ┌─────────────────────────┐
   │  [1] [2] [3] [4] [5] [6]│                 │  [ ] [1] [2] [3] [4] [ ]│
   │   │   │   │   │   │   │ │                 │       │   │   │   │     │
   │  +5V RTS GND  NC TXD GND│                 │      RTS GND  NC TXD    │
   │                         │                 │                         │
   │     Ergot plastique     │                 │     Ergot plastique     │
   │      (face arrière)     │                 │      (face arrière)     │
   └───────────┬─┬───────────┘                 └───────────┬─┬───────────┘
```

---

## 4. Raccorder le Câble Actif P1 Officiel

Les compteurs communicants délivrent un **signal série inversé à collecteur ouvert** sur la broche 5 et exigent que la broche 2 (RTS) soit active. Un câble téléphonique passif ne peut pas lire le port P1.

1. Insérez fermement la fiche **RJ12 (6P6C)** du **Câble Actif P1 Officiel GEMS** dans le port P1 de votre compteur communicant.
2. Branchez la prise **USB** sur un port USB libre du **Contrôleur GEMS**.
3. Éloignez le câble des conducteurs de puissance AC (onduleur ou borne VE).

## 5. Activer le Port P1 auprès de Votre Gestionnaire de Réseau

En Belgique (Fluvius, ORES, RESA, Sibelga), le port P1 est verrouillé électroniquement par défaut afin de protéger la vie privée de l'usager.

### Activation chez Fluvius (Flandre, Belgique)
1. Connectez-vous sur [Mijn Fluvius](https://www.fluvius.be).
2. Ouvrez **Meters & Aansluitingen** &rarr; Sélectionnez votre compteur électrique (code EAN).
3. Repérez **« Poorten digitaal beheer (P1 en S1) »** &rarr; Cliquez sur **« Activeer gebruikerspoorten »**.
4. L'activation à distance par réseau mobile prend entre 15 minutes et 72 heures.
5. **Confirmation sur l'Écran du Compteur :**
   - **VERROUILLÉ :** Icône cadenas plein (🔒) au-dessus de « P1 ».
   - **ACTIF :** Le cadenas disparaît et est remplacé par un triangle pointant vers le bas (▼) au-dessus de « P1 ».

*(En Wallonie et à Bruxelles, l'ouverture du port P1 s'effectue gratuitement via le portail client ORES, RESA ou Sibelga. Aux Pays-Bas, les compteurs DSMR 4 et DSMR 5 sont actifs par défaut).*

---

## 5b. Tête Optique IR Allemande mME / iMSys & Déverrouillage PIN (`sml_usb_ir`)

Les compteurs électriques numériques allemands (*moderne Messeinrichtungen* `mME` et *intelligente Messsysteme* `iMSys`) ne disposent pas de prise P1 RJ12 ; ils intègrent en façade une **interface optique infrarouge (IR) magnétique circulaire DIN 43863-5** qui transmet chaque seconde des télégrammes binaires **SML v1** (Smart Message Language) ou ASCII OBIS **IEC 62056-21 Mode D0**.

1. **Demander votre code PIN gratuit à 4 chiffres :** Contactez votre *Messstellenbetreiber (MSB)* / gestionnaire de réseau local pour obtenir le PIN à 4 chiffres du compteur.
2. **Déverrouiller la télémétrie étendue `INFO` par impulsions lumineuses :** Par défaut, les compteurs allemands n'émettent que les index arrondis en kWh (`1.8.0` / `2.8.0`) et masquent la puissance active instantanée (`16.7.0` / `15.7.0` en watts). Utilisez une lampe de poche sur le capteur optique du compteur pour saisir le code PIN à 4 chiffres, naviguez jusqu'à **`InF`** -> réglez **`InF = On`**, puis réglez **`PIn = OFF`** afin que la télémétrie en watts reste déverrouillée de façon permanente après toute coupure de courant.
3. **Fixer la tête optique USB IR magnétique :** Positionnez une tête de lecture optique USB IR compatible sur l'anneau métallique circulaire en façade du compteur, câble dirigé verticalement vers le bas (`position 6 heures`), et branchez la fiche USB sur le **Contrôleur GEMS**.
4. **Sélectionner le modèle `sml_usb_ir` dans GEMS :** Dans **Paramètres &rarr; Appareils &rarr; + Ajouter un appareil &rarr; Compteur intelligent**, sélectionnez **German mME / iMSys Optical IR Head (USB SML & IEC 62056-21 D0)**, choisissez le chemin USB persistant `/dev/serial/by-id/...`, vérifiez le débit **`9600`** (`8N1`) et réglez l'intervalle d'interrogation sur **`1` seconde**. GEMS décode automatiquement la puissance active nette (`16.7.0`, `15.7.0` ou `1.7.0 - 2.7.0`), les cumuls import/export (`1.8.0` / `2.8.0`) et les courants/tensions par phase (`31.7.0`/`51.7.0`/`71.7.0`, `32.7.0`/`52.7.0`/`72.7.0`) pour la régulation temps réel §14a EnWG *EMS-Steuerung*, le plafonnement d'injection à 60 % du *Solarspitzengesetz* et la protection *Schieflast* VDE-AR-N 4105.

---

## 6. Configurer le Compteur Communicant dans l'Interface GEMS

1. Ouvrez votre navigateur à l'adresse `http://ems.local`.
2. Rendez-vous dans **Paramètres &rarr; Appareils** (en déverrouillant le **Mode installateur certifié** via l'icône cadenas).
3. **Détection Automatique en Un Clic (Recommandée) :** Cliquez sur **Détecter les appareils série** dans l'en-tête d'ajout d'appareil (ou passez par **Scanner &rarr; Analyser les ports série &rarr; Configurer**). GEMS identifie automatiquement votre compteur DSMR / e-MUCS P1, le chemin persistant `/dev/serial/by-id/*` et le débit (`115200` ou `9600`), puis pré-remplit le formulaire.
4. **Sélection Manuelle :** Vous pouvez également choisir la catégorie **Compteur intelligent**, sélectionner le modèle matériel **DSMR P1 RJ12 Serial Dongle (/dev/serial/by-id)** et vérifier :
   - **Nom de l'appareil :** `Grid Main Smart Meter` (ou `Compteur Principal P1`)
   - **Port série :** Chemin persistant `/dev/serial/by-id/...` (ou cliquez sur **Détection auto** à côté du champ)
   - **Débit (Baud Rate) :** `115200` (pour Fluvius/ORES/RESA et DSMR 5) ou `9600` (pour DSMR 2/3/4)
   - **Intervalle d'interrogation :** `1` seconde
5. Cliquez sur **Enregistrer / Ajouter l'appareil**. La télémétrie remonte instantanément sur le **Tableau de bord** !

---

## 7. Guide de Dépannage

| Symptôme | Cause Probable | Résolution |
| :--- | :--- | :--- |
| **Caractères illisibles ou trames invalides** | Câble passif sans inversion ou mauvais débit | Utilisez un câble actif P1 officiel et réglez le débit sur `115200` (DSMR 5.0) ou `9600` (anciens compteurs). |
| **Compteur Hors Ligne / aucune donnée** | Port P1 verrouillé chez le GRD ou fiche mal enclenchée | Vérifiez la disparition du cadenas (🔒) et la présence du triangle (▼) sur l'écran du compteur. Réinsérez le RJ12 et lancez **Scanner &rarr; Scanner les Ports Série**. |
| **Changement de port après redémarrage** | Plusieurs adaptateurs USB série branchés | Ajoutez toujours via **Scanner &rarr; Scanner les Ports Série** pour enregistrer le lien persistant `/dev/serial/by-id/...`. |
| **`DSMR CRC mismatch` intermittents** | Interférences EMI ou répartiteur P1 passif | Éloignez le câble P1 des câbles AC et utilisez un répartiteur P1 actif alimenté en cas de partage. |
| **Le compteur allemand SML/D0 affiche `kWh` mais `0 W` en direct** | Le menu `INFO` du compteur reste verrouillé par PIN (`InF = OFF`) ou la tête IR est décalée | Déverrouillez le PIN MSB à 4 chiffres par impulsions lumineuses (`InF = On`, `PIn = OFF`) et alignez la tête USB IR magnétique câble droit vers le bas (`6 heures`). |
