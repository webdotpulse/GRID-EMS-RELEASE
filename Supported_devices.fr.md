# Appareils Compatibles & Référence d'Intégration Matérielle

> 🌐 **Langue** : [🇬🇧 English (`Supported_devices.md`)](Supported_devices.md) | [🇳🇱 Nederlands (`Supported_devices.nl.md`)](Supported_devices.nl.md) | **🇫🇷 Français** | [🇩🇪 Deutsch (`Supported_devices.de.md`)](Supported_devices.de.md)

> **GEMS (Grid Energy Management System)** — Référentiel complet de compatibilité matérielle, registres de télémétrie, consignes pilotables et automatisations concrètes pour l'ensemble des 256 profils matériels (262 modèles enregistrés).

---

## Table des Matières

1. [Vue d'Ensemble & Architecture Système](#vue-densemble-architecture-système)
2. [Rôle Concret de GEMS avec Vos Appareils](#rôle-concret-de-gems-avec-vos-appareils)
3. [Matrice Récapitulative par Catégorie](#matrice-récapitulative-par-catégorie)
   - [Onduleurs Solaires & Hybrides (53 Appareils)](#tableau-récapitulatif-onduleurs-solaires-hybrides-53-appareils)
   - [Systèmes Dédiés de Stockage par Batterie (38 Appareils)](#tableau-récapitulatif-systèmes-dédiés-de-stockage-dénergie-par-batterie-bess-38-appareils)
   - [Bornes de Recharge VE & Wallbox (79 Appareils)](#tableau-récapitulatif-bornes-de-recharge-pour-véhicules-électriques-ve-wallbox-79-appareils)
   - [Compteurs Intelligents & Analyseurs de Réseau (52 Appareils)](#tableau-récapitulatif-compteurs-intelligents-analyseurs-de-réseau-52-appareils)
   - [Relais Intelligents & Actionneurs Thermiques (34 Appareils)](#tableau-récapitulatif-relais-intelligents-actionneurs-thermiques-34-appareils)
4. [Spécifications Détaillées par Appareil](#spécifications-détaillées-par-appareil)
   - [1. Onduleurs Solaires & Hybrides (53 Appareils)](#1-onduleurs-solaires-hybrides-53-appareils)
   - [2. Systèmes Dédiés de Stockage par Batterie (38 Appareils)](#2-systèmes-dédiés-de-stockage-dénergie-par-batterie-bess-38-appareils)
   - [3. Bornes de Recharge VE & Wallbox (79 Appareils)](#3-bornes-de-recharge-pour-véhicules-électriques-ve-wallbox-79-appareils)
   - [4. Compteurs Intelligents & Analyseurs de Réseau (52 Appareils)](#4-compteurs-intelligents-analyseurs-de-réseau-52-appareils)
   - [5. Relais Intelligents & Actionneurs Thermiques (34 Appareils)](#5-relais-intelligents-actionneurs-thermiques-34-appareils)
5. [Protocoles de Communication & Configuration Réseau](#protocoles-de-communication-configuration-réseau)

---

## Vue d'Ensemble & Architecture Système

GEMS est un système de gestion de l'énergie (EMS) léger, à très faible latence et intégralement piloté par interface graphique, conçu pour fonctionner localement sur le Contrôleur GEMS. L'ensemble du système fonctionne en **priorité locale (local-first)** et exécute chaque seconde une boucle de régulation fermée. Aucun fichier YAML ni script manuel n'est requis : la découverte, la configuration, l'étalonnage et le pilotage des équipements s'effectuent entièrement depuis l'interface web.

### Niveaux de Support Commercial & Badges de Capacité
Chaque pilote matériel natif dans GEMS est classé selon un niveau de validation commerciale explicite :
- **Vérifié (`verified`)** : Pilotes commerciaux de rang 1 validés sur le terrain (incluant les plateformes de référence **Solis** et **RAEDIAN**, les onduleurs SunSpec standards, les compteurs DSMR/P1, les compteurs Modbus Eastron/Carlo Gavazzi/Chint/Siemens, les bornes OCPP 1.6-J et les relais Shelly/SG-Ready). Affichés par défaut lors de la mise en service.
- **Expérimental (`experimental`)** : Équipements régionaux secondaires et passerelles cloud accessibles via l'option **Afficher les pilotes expérimentaux** dans **Paramètres &rarr; Appareils** (avec le **Mode Installateur** déverrouillé).
- **Lecture seule (`monitor_only`)** : Pilotes d'acquisition télémétrique en lecture seule pour matériels à registres de commande fermés. GEMS intègre leurs flux de puissance, d'énergie et de courants de phase dans l'équilibrage global du site sans émettre d'écritures non vérifiées.

### Profils Fonctionnels Matériels Standardisés
Chaque intégration matérielle dans GEMS expose un socle normalisé de télémétrie et de contrôle actif :

- **Acquisition Télémétrique Universelle** : Prise en charge sur les 256 profils matériels (262 modèles enregistrés), normalisant la supervision de connectivité, la puissance active en temps réel (W), le flux batterie (W), l'échange réseau (W), l'énergie cumulée (kWh) et l'état de charge batterie (%).
- **Modulation Dynamique du Courant VE & Commutation de Phases** : Implémentée par les bornes VE intelligentes pour moduler l'intensité en temps réel (6 A–32 A) et basculer automatiquement le contacteur entre monophasé et triphasé.
- **Pilotage Bidirectionnel de Stockage & Limites BMS Dynamiques** : Implémenté par les onduleurs hybrides et systèmes BESS pour forcer la charge ou la décharge tout en respectant en direct les limites thermiques et d'intensité du BMS.
- **Bridage Solaire Actif (Écrêtement)** : Implémenté par les onduleurs photovoltaïques pour réduire proportionnellement la production lors des prix spot négatifs, des ordres de téléconduite gestionnaire de réseau ou des contraintes zéro-injection.
- **Pilotage de Relais Intelligents & SG-Ready** : Implémenté par les contacteurs connectés, interfaces de pompes à chaleur et routeurs solaires linéaires pour valoriser les excédents en eau chaude sanitaire et chauffage.
- **Mesure Directionnelle des Courants & Tensions par Phase** : Implémentée par les compteurs intelligents et bornes avancées pour remonter les courants ($I_{L1}, I_{L2}, I_{L3}$) et tensions ($V_{L1}, V_{L2}, V_{L3}$) nécessaires à la protection du disjoncteur général.
- **Comptage Fiscal & Pointe Quart-Horaire** : Implémenté par les compteurs numériques DSMR/P1 et compteurs d'énergie pour suivre les index d'injection, le gaz ($m^3$) et la pointe moyenne glissante sur 15 minutes du tarif capacitaire (W).
- **Coordination Multi-Connecteurs EVSE** : Implémentée par les bornes doubles (telles que RAEDIAN Gemini) afin de gérer indépendamment la télémétrie et le partage dynamique de courant sur plusieurs prises.

---

## Rôle Concret de GEMS avec Vos Appareils

GEMS orchestre l'ensemble des appareils raccordés au sein d'un écosystème énergétique unifié. Voici les actions automatisées concrètes exécutées en temps réel par le moteur stratégique GEMS :

### 1. 🌞 Mode Eco (100 % Autoconsommation Solaire)
- **Fonctionnement** : Le moteur surveille en permanence l'excédent photovoltaïque instantané disponible derrière le compteur.
- **Action** : Le surplus solaire est orienté selon une cascade de priorités :
  1. Charge prioritaire de la batterie domestique (BESS) jusqu'à sa consigne cible.
  2. Modulation fine du courant de charge VE de 6 A à 32 A (ou bascule de monophasé vers triphasé) pour absorber le surplus restant.
  3. Enclenchement des relais intelligents pour alimenter les ballons ECS, routeurs solaires ou pompes à chaleur SG-Ready.
- **Résultat** : Évite l'injection sur le réseau à faible valorisation et maximise l'autoconsommation directe d'énergie verte gratuite.


### 2. 🇧🇪 Écrêtement du Tarif Capacitaire Flamand & Plafond Adaptatif Dynamique
- **Fonctionnement** : Prévient les surcoûts mensuels liés au tarif capacitaire flamand (*Capaciteitstarief*) en surveillant la demande moyenne sur chaque fenêtre réglementaire synchronisée de 15 minutes.
- **Action** : Dès que la puissance quart-horaire projetée approche le plafond configuré diminué de la marge de sécurité :
  1. Réduit immédiatement la charge VE jusqu'à 6 A ou met la session en pause (0 A).
  2. Commande la décharge de la batterie hybride vers l'habitation pour raboter la pointe.
  3. Coupe temporairement les relais thermiques non prioritaires.
- **Plafond Adaptatif Dynamique** : Si une pointe domestique inévitable survient au cours du mois (p. ex. 4,8 kW liés au four et aux plaques à induction), GEMS relève automatiquement son plafond opérationnel à ce pic déjà enregistré jusqu'à la fin du mois civil. Le véhicule peut ainsi recharger plus rapidement sans ajouter le moindre euro à la facture capacitaire mensuelle.


### 3. 🇳🇱 Zéro-Injection Pays-Bas & Bridage Solaire
- **Fonctionnement** : Protège les installations néerlandaises contre les frais d'injection réseau et la fin progressive du mécanisme de compensation (*salderingsregeling*).
- **Action** : Priorise le stockage local et la charge VE. Lorsque la batterie est pleine et que l'injection dépasse le seuil autorisé, GEMS écrit en Modbus des consignes de limitation (`SetActivePowerLimit`) dans les onduleurs solaires afin de brider ou stopper l'exportation.


### 4. 💶 Protection contre les Prix Spot Négatifs & Bouclier Certificats Verts (GSC)
- **Fonctionnement** : Protège les titulaires de contrats dynamiques (EPEX Spot Day-Ahead) contre les pénalités financières d'injection lors des heures à prix négatifs (week-ends ensoleillés à faible demande industrielle).
- **Action** : Bride automatiquement les onduleurs photovoltaïques dès que le prix spot d'exportation descend sous `min_profitable_export_price`.
- **Bouclier Subventions Certificats Verts (GSC)** : Pour les installations belges bénéficiant encore de certificats verts (p. ex. 250 €/MWh soit 0,25 €/kWh), un bridage dès 0,00 €/kWh ferait perdre d'importants revenus de certificats. GEMS applique automatiquement la formule :
  $$\text{Seuil Effectif de Bridage} = \text{min\_profitable\_export\_price} - \frac{\text{gsc\_value\_eur\_mwh}}{1000.0}$$
  Avec une aide de 250 €/MWh, GEMS maintient la production solaire active jusqu'à **-0,250 €/kWh** et ne bride l'onduleur que si la pénalité négative dépasse la valeur du certificat.


### 5. 🔋 Arbitrage Batterie Dynamique EPEX Day-Ahead
- **Fonctionnement** : Croise les tarifs horaires Day-Ahead du marché spot (récupérés chaque jour à 14h00 CET) avec les prévisions d'ensoleillement Open-Meteo sur 24 heures.
- **Action** :
  - **Charge Forcée sur Réseau** : Commande la recharge de la batterie depuis le réseau pendant les heures les moins chères ou négatives (p. ex. 02h00–05h00 ou creux méridiens) ainsi que durant les plages super-creuses du fournisseur.
  - **Décharge en Pointe** : Préserve ou décharge l'énergie stockée lors des pointes tarifaires du soir (18h00–21h00) pour couvrir les besoins du foyer sans soutirer d'électricité coûteuse.

### 6. 🚗 Recharge VE Intelligente (Boost Heures les Moins Chères)
- **Fonctionnement** : Analyse automatiquement la courbe EPEX sur 24 heures afin d'identifier les $N$ heures les plus économiques de la journée (`smart_ev_cheapest_hours`).
- **Action** : Accélère la charge VE à pleine puissance disponible (16 A ou 32 A) durant ces créneaux optimaux et met la charge en veille (0 A) pendant les heures chères, sauf dérogation d'un planning utilisateur.

### 7. ⚡ Équilibrage Dynamique par Phase (DLB) & Protection Fusible Principal
- **Fonctionnement** : Contrôle en continu le courant individuel de chaque phase ($I_{L1}, I_{L2}, I_{L3}$) au compteur de tête par rapport au calibre du disjoncteur général (`grid_nominal_current_a`, p. ex. 25 A, 32 A, 40 A ou 63 A).
- **Action** : Si l'une des phases dépasse 90 % du calibre nominal, GEMS réduit la consigne de la borne VE en quelques millisecondes afin d'éviter toute disjonction générale.

### 8. 🔌 Commutation Dynamique de Phases (Monophasé / Triphasé)
- **Fonctionnement** : La norme CEI 61851 impose un courant minimal de charge de 6 A. En triphasé, 3 × 6 A = 18 A (~4,1 kW), ce qui empêche d'exploiter un petit surplus solaire inférieur à 4,1 kW sans tirer sur le réseau.
- **Action** : Sur les bornes compatibles (go-e, RAEDIAN, Alfen, Mennekes, Peblar, Huawei, cFos, openWB, Tinkerforge), GEMS enclenche le mode monophasé (1,4 kW à 7,4 kW) dès les premiers excédents solaires, puis bascule automatiquement en triphasé (4,1 kW à 22 kW) lorsque le surplus dépasse 4,2 kW.

### 9. 🚰 Stockage Thermique & Automatisation par Relais Intelligents
- **Fonctionnement** : Pilote les équipements thermiques via contacts secs libres de potentiel, prises connectées ou registres Modbus directs.
- **Action** : Ferme les contacteurs des chauffe-eau ECS ou pompes de piscine, ou active **l'État de fonctionnement SG-Ready 3 (mode Boost)** des pompes à chaleur lorsque l'exportation solaire dépasse un seuil configurable (p. ex. > 1 500 W pendant 2 minutes), tout en imposant des temps minimaux de marche et d'arrêt pour préserver les compresseurs.

### 10. 🇩🇪 Allemagne §14a EnWG, Solarspitzengesetz (§9 / §51 EEG) & Conformité VDE-AR-N 4105
- **§14a EnWG Charges Pilotables (BNetzA BK6-22-300)** : Traite les signaux d'abaissement (dimming) des gestionnaires de réseau allemands via **EEBUS natif (`SHIP/SPINE` `CS-LPC`)** ou contacts secs **FNN Steuerbox** (`4,2 kW` garantis avec facteur de simultanéité réglementaire *Gleichzeitigkeitsfaktor* `GZF` sur plusieurs équipements SteuVE). En mode **EMS-Steuerung**, GEMS additionne dynamiquement le surplus photovoltaïque local au quota réseau de `4,2 kW` afin que bornes VE et pompes à chaleur continuent de valoriser le solaire en toiture tout en respectant strictement la limite de soutirage réseau, avec optimisation des tarifs réseau horaires **Modul 3** (`HT`/`ST`/`NT`).
- **Solarspitzengesetz (§9 & §51 EEG — Règles d'Injection)** : Intègre la suppression de rémunération EEG lors des heures spot EPEX Day-Ahead négatives, applique le **plafond légal d'injection nette à 60 %** avant pose d'iMSys/Steuerbox (en tenant compte de l'autoconsommation domestique instantanée) et exécute le bridage actif PV à 4 paliers `100 % / 60 % / 30 % / 0 %` via EEBUS `CS-LPP` ou relais FNN Steuerbox / télécommande centralisée.
- **Protection contre le Déséquilibre de Phases VDE-AR-N 4105 / VDE-AR-N 4100 (*Schieflastbegrenzung*)** : Surveille en continu les courants `L1`, `L2` et `L3` et limite automatiquement la charge VE monophasée ou les charges asymétriques afin de ne jamais dépasser l'écart maximal allemand de **4,6 kVA (`20 A`)** entre phases.

---

## Matrice Récapitulative par Catégorie

### Tableau Récapitulatif : Onduleurs Solaires & Hybrides (53 Appareils)

| Nom de l'Appareil | Identifiant | Marque | Protocole | Port / Bus par Défaut | Données Lues | Consignes Pilotées | Rôle d'Automatisation GEMS |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Afore Onduleur Hybride** | `afore_inverter` | Afore | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Production solaire PV en temps réel (W), Puissance de charge/décharge batterie (W), Puissance réseau prélevée/injectée (W), Production solaire cumulée (kWh), État de charge de la batterie (SOC %), Courants de sortie triphasés de l'onduleur (L1, L2, L3 en A). | Mode énergétique EMS & consignes de charge/décharge forcée (Holding `3000`/`3002`), plus Limite de réduction de puissance active (`0–100%`). | Pilotage hybride en boucle fermée pour onduleurs Afore AF-S et AF-T : charge et décharge dynamiquement la batterie pour l'écrêtage capacitaire flamand et l'arbitrage spot EPEX, tout en bridant l'injection PV lors des heures à prix négatifs. |
| **Alpha ESS Storion SMILE** | `alpha_ess_inverter` | Alpha ESS | `MODBUS` | Port par défaut : 502 ou 8502, ID esclave : 85 | Puissance solaire PV active (W), Puissance de charge/décharge batterie (W), Prélèvement/injection réseau net (W), Énergie cumulée (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A). | Pilotage du mode Dispatch (`0x084F`), consigne d'offset de puissance active (`0x0850`–`0x0851` avec biais de 32 000 W), cible SOC et limite d'injection réseau. | Pilotage complet en boucle fermée pour Alpha ESS Storion SMILE : envoie des consignes précises de charge/décharge en watts pour l'arbitrage EPEX Day-Ahead et la protection du plafond capacitaire flamand, avec écrêtement solaire actif. |
| **Anker SOLIX X1 Onduleur Hybride** | `anker_inverter` | Anker | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV (W), Flux batterie (W), Puissance d'échange réseau (W), Énergie totale cumulée (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Mode de fonctionnement EMS Anker SOLIX X1 et consignes de charge/décharge forcée (W), ainsi que bridage actif d'injection. | Régulation hybride résidentielle triphasée en boucle fermée pour Anker SOLIX X1 : exécute automatiquement l'écrêtage des pointes par batterie, la charge spot en heures creuses et le bridage solaire à prix négatifs. |
| **Deye / Sunsynk Onduleur Hybride** | `deye_inverter` | Deye | `MODBUS` | Port par défaut : 502 ou 8899, ID esclave : 1 | Production solaire PV (W), Puissance de charge/décharge batterie (W), Puissance du compteur réseau (W), Énergie totale cumulée (kWh), SOC batterie (%), Courants triphasés de l'onduleur (L1, L2, L3 en A). | Consignes Time-of-Use de charge et décharge réseau, plages SOC min./cible et limite dynamique max. de revente solaire (Holding `143` / `340`, mise à l'échelle auto BT & HT). | Pilotage intégral en boucle fermée des onduleurs hybrides BT/HT Deye et Sunsynk : assure l'écrêtage capacitaire flamand sous la seconde, l'arbitrage batterie EPEX Day-Ahead et le bridage zéro-injection ou à prix négatifs. |
| **Enerlution Onduleur Hybride** | `enerlution_inverter` | Enerlution | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV (W), Puissance batterie (W), Puissance réseau (W), Énergie cumulée (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A). | Limite de bridage de puissance active (W ou % via Modbus registers 40400/40441). | Intégration complète de bridage actif : réduit automatiquement la puissance de l'onduleur durant les heures spot EPEX Day-Ahead négatives (Mode Pays-Bas / Zéro-Injection) tout en respectant la valeur des certificats verts flamands (GSC), et route le surplus solaire vers la batterie et le VE. |
| **Enphase IQ Gateway / Envoy** | `enphase_envoy` | Enphase | `REST` | Port par défaut : 80 / 443, Endpoints: /api/v1/production, /ivp/livedata/status | Production solaire PV agrégée des micro-onduleurs (W), Puissance de charge/décharge IQ Battery (W), Prélèvement/injection réseau net (W), Production totale cumulée (kWh), SOC batterie (%), Courants et tensions par phase. | Limitation dynamique d'injection HTTPS locale (jeton Bearer JWT) sur Enphase IQ Gateway et pilotage des modes de stockage IQ Battery. | Intégration locale prioritaire avec Enphase IQ Gateway Metered et IQ Battery : collecte localement les flux de production, consommation et stockage et coordonne la limitation d'injection lors des prix négatifs sans dépendance au cloud. |
| **FoxESS H1 / H3 / H3-Pro Onduleur Hybride** | `foxess_inverter` | FoxESS | `MODBUS` | Port par défaut : 502, ID esclave : 1 ou 247 | Production solaire PV (W), Puissance batterie (W), Puissance active réseau (W), Énergie totale (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A). | Mode de travail FoxESS (`41000` / `44000`), consignes de puissance EMS à distance (W), seuil SOC minimal et limite active d'injection. | Pilotage complet en boucle fermée des gammes hybrides FoxESS H1, H3 et H3-Pro : commande la charge/décharge forcée pour l'arbitrage spot et l'écrêtage des pointes ainsi que la limitation active d'injection PV. |
| **Fronius Gen24 Onduleur** | `fronius_inverter` | Fronius | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Production solaire PV (W), Puissance de charge/décharge batterie (W), Flux de puissance réseau (W), Énergie cumulée (kWh), BYD / Fronius SOC batterie (%). | Limite de puissance active SunSpec Modèle 123 (`WMaxLimPct` registre simple FC06) et pilotage charge/décharge SunSpec Modèle 124 (`StorCtl_Mod`, `OutWRte`, `InWRte`). | Contrôle complet en boucle fermée pour Fronius Symo / Primo / Gen24 Plus : régule la puissance de charge/décharge des batteries BYD Battery-Box HVS/HVM pour l'arbitrage spot et l'écrêtage, et bride la production PV lors des prix négatifs. |
| **GoodWe Onduleur** | `goodwe_inverter` | GoodWe | `MODBUS` | Port par défaut : 502 ou 8899, ID esclave : 247 | Puissance solaire PV (W), Puissance de charge/décharge batterie (W), Flux réseau net (W), Énergie totale cumulée (kWh), SOC batterie (%). | Mode de puissance EMS GoodWe ET/EH/BT/BH (`47511` modes `1`/`2`/`8`/`9`), consigne EMS (`47512` W) et activation/valeur de limite d'injection réseau (`47509`–`47510`). | Pilotage hybride vérifié en boucle fermée pour onduleurs GoodWe ET/EH/BT/BH : automatise l'écrêtage des pointes par batterie, l'arbitrage spot Day-Ahead et la limitation dynamique d'exportation PV. |
| **Growatt Onduleur** | `growatt_inverter` | Growatt | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV active (W), Puissance batterie (W), Injection/consommation réseau (W), kWh cumulés, SOC batterie (%). | Mode de priorité Growatt SPH / MOD TL3-XH (`1044` / `3049`), taux de charge/décharge & SOC d'arrêt (`1070`–`1092`) et taux de puissance active / limite d'injection (`3`, `122`–`123`). | Contrôle vérifié en boucle fermée pour onduleurs hybrides et string Growatt SPH et MOD : gère la charge forcée batterie, la décharge en pointe et l'écrêtement PV à prix spot négatifs. |
| **Huawei Onduleur Hybride** | `huawei_inverter` | Huawei | `MODBUS` | Ethernet/WLAN | Production solaire PV active (W, reg 32080), Puissance de charge/décharge batterie LUNA2000 (W, reg 37001), Puissance réseau prélevée/injectée via DTSU666-H (W, reg 37113), Production cumulée (kWh, reg 32106), SOC batterie (%, reg 37004). | Consigne de charge / décharge forcée batterie (W, reg 40118/40120), Limite de bridage de puissance active (W ou % de la puissance nominale, reg 40118/40125). | Pilotage bidirectionnel complet de la batterie et de l'écrêtement : commande la décharge de la LUNA2000 lors des pointes domestiques (tarif capacitaire flamand), force la charge réseau durant les heures EPEX creuses/négatives et bride la puissance PV lors des prix d'injection négatifs ou en mode zéro-injection. |
| **LG ESS Home (8 / 10 / 15)** | `lg_ess` | LG | `REST` | Port par défaut : 80 / 443, JSON endpoints: /v1/user/setting/network | Production solaire PV (W), Flux de puissance batterie (W), Prélèvement/injection réseau (W), Énergie cumulée (kWh), SOC batterie (%). | Pilotage local LG ESS Home `/v1/user/setting/batt` (charge forcée / autoconsommation) et bridage de puissance PCS. | Intégration HTTPS locale sans cloud pour systèmes LG ESS Home 8 / 10 / 15 avec charge batterie automatisée en heures creuses et équilibrage des flux réseau. |
| **Marstek Venus / Jupiter Storage** | `marstek_storage` | Marstek | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV (W), Puissance de charge/décharge batterie (W), Puissance d'échange réseau (W), Énergie totale (kWh), SOC batterie (%). | Activation du mode passif Marstek Venus C / E / Jupiter (`42000 = 0x55AA`), contrôle de direction (`42010`) et consignes exactes de charge/décharge en Watts (`42020`–`42021`). | Régulation complète en boucle fermée du stockage couplé AC Marstek Venus C/E et Jupiter : absorbe le surplus solaire, écrête les pointes capacitaires domestiques et exécute l'arbitrage spot Day-Ahead. |
| **SAJ eSolar (H1 / H2 / R5 / R6 Onduleur Hybride)** | `saj_hybrid` | SAJ | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Production solaire PV (W), Puissance batterie (W), Puissance active réseau (W), Énergie totale (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A). | Consignes passives de charge et décharge (W) SAJ H1 / H2 / R5 / R6 AppMode et limite de réduction de puissance active (`0.1%`). | Gestion hybride en boucle fermée des systèmes SAJ H1/H2 : coordonne le bridage PV triphasé, la charge forcée en heures creuses et l'écrêtage des pointes de demande. |
| **SMA Sunny Boy / Tripower / Onduleur de Stockage** | `sma_inverter` | SMA | `MODBUS` | Port par défaut : 502, ID esclave : 126 ou 3 | Production solaire PV (W, reg 30775), Puissance de charge/décharge batterie (W, reg 31393), Puissance active réseau (W, reg 30865), Énergie totale (kWh, reg 30513), SOC batterie (%, reg 30845), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Limite de puissance active SMA (`WModCfg` / `WMaxLimPct`) et pilotage bidirectionnel de batterie pour Sunny Island / Sunny Boy Storage (`40151=802`, `40149`) et Sunny Tripower Smart Energy (`40236`, `40793`–`40801`). | Bridage solaire complet en boucle fermée et arbitrage batterie sur toute la gamme SMA Sunny Boy, Sunny Tripower, Sunny Tripower Smart Energy (STP-SE) et Sunny Boy Storage. |
| **Senergy (SE Series / Onduleur Hybride)** | `senergy_inverter` | Senergy | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV active (W), Puissance de charge/décharge batterie (W), Échange réseau (W), Énergie cumulée (kWh), SOC batterie (%). | Consignes passives de puissance de charge/décharge (W) Senergy SE Hybrid et limite de puissance active de sortie (%). | Contrôle en boucle fermée des onduleurs hybrides Senergy : automatise l'écrêtage des pointes par batterie, la charge en heures creuses et le bridage PV à prix négatifs. |
| **Sigenergy SigenStor (Onduleur Hybride & Stockage)** | `sigenergy_hybrid` | Sigenergy | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV (W), Flux batterie Sigen (W), Puissance d'échange réseau (W), Énergie totale (kWh), Sigen SOC batterie (%), Courants triphasés (L1, L2, L3 en A). | Activation Remote EMS SigenStor (`40029`), mode de fonctionnement (`40031`), consignes max. de charge/décharge (`40032`–`40034` U32 W) et limite de bridage PV (`40038`). | Pilotage EMS haute précision en boucle fermée pour systèmes 5-en-1 Sigenergy SigenStor : assure l'écrêtage capacitaire sous la seconde, l'arbitrage spot EPEX et la limitation d'injection PV. |
| **SofarSolar (HYD / G3 / AMASS Onduleur Hybride)** | `sofarsolar_hybrid` | SofarSolar | `MODBUS` | Port par défaut : 8899 ou 502, ID esclave : 1 | Puissance solaire PV (W), Puissance de charge/décharge batterie (W), Flux de puissance réseau (W), Énergie totale cumulée (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A). | Consignes de stockage passif SofarSolar HYD 5K–20KTL-3PH (`0x1187` mode, `0x1189`–`0x118D` S32 signé W) et limite de puissance active / anti-reflux. | Pilotage vérifié en boucle fermée pour systèmes hybrides SofarSolar HYD 3PH G3 et ME3000SP : régule la puissance de charge/décharge batterie et le bridage solaire. |
| **SolaX Onduleur** | `solax_inverter` | SolaX | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV active (W), Puissance batterie (W), Puissance active réseau (W), Énergie totale (kWh), SOC batterie (%). | Mode Remote Control SolaX X1/X3-Hybrid G4 (`0x007C`–`0x0080`, cible exacte de puissance active W + chien de garde) avec repli sur mode manuel `0x001F` et limite utilisateur d'injection (`0x0042`). | Pilotage vérifié sous la seconde en boucle fermée pour systèmes SolaX X1/X3-Hybrid et Fit : optimise l'autoconsommation solaire, l'arbitrage tarifaire spot et l'écrêtement PV. |
| **SolarEdge Triphasé Onduleur** | `solaredge_3phase` | SolarEdge | `MODBUS` | Port par défaut : 1502 ou 502, ID esclave : 1 | Production solaire PV (W), Puissance de charge/décharge batterie (W), Puissance du compteur réseau (W), Énergie totale (kWh), SOC de la batterie Energy Bank connectée (%). | Mode de contrôle StorEdge `4` (Remote) SolarEdge, limite de charge/décharge (`0xE00E`/`0xE010` float32 W), commande de mode (`0xE00D`) et Advanced Power Control (`0xF001` / SunSpec M123). | Contrôle triphasé complet en boucle fermée SolarEdge Home Hub & StorEdge : module la puissance de charge/décharge batterie et bride la production PV lors des prix spot négatifs. |
| **SolarEdge Onduleur** | `solaredge_inverter` | SolarEdge | `MODBUS` | Port par défaut : 1502 ou 502, ID esclave : 1 | Production solaire PV (W), Puissance de charge/décharge batterie (W), Puissance active réseau (W), Énergie totale (kWh), SOC batterie (%). | Mode de contrôle StorEdge `4` (Remote) SolarEdge, limite de charge/décharge (`0xE00E`/`0xE010` float32 W), commande de mode (`0xE00D`) et Advanced Power Control (`0xF001` / SunSpec M123). | Contrôle monophasé complet en boucle fermée SolarEdge HD-Wave & Home Hub : pilote les consignes de charge/décharge StorEdge / Home Battery et limite la production solaire si nécessaire. |
| **Solis Onduleurs Hybrides & Retrofit (Référence Principale)** | `solis_hybrid` | Solis | `MODBUS` | Port par défaut : 502 ou 8899, ID esclave : 1 | Puissance DC de production PV (W, reg 33057) & Puissance AC active de l'onduleur (W, reg 33079), Puissance de charge du port Backup/EPS (W, reg 33148), Puissance de charge/décharge batterie (W, reg 33149), SOC batterie (%, reg 33139), Puissance active du compteur réseau (W, reg 33130), Production énergétique cumulée totale (kWh, reg 33029), Courants AC triphasés (0.1A, regs 33073-33075), Tensions triphasées (0.1V, regs 33076-33078). | Mode et limite de bridage de puissance active (W / % via registres Holding 43052/43070 sur Hybride et 3051/3052 sur String), consigne de charge et décharge forcée batterie (W via registres 43110/43129/43135/43136). | Plateforme de référence principale désignée pour les onduleurs solaires hybrides et le stockage par batterie. Exécute un bridage actif en boucle fermée sous la seconde durant les heures spot négatives (Mode Pays-Bas / Zéro-Injection), stocke automatiquement le surplus photovoltaïque, ajuste la puissance lors de l'écrêtage capacitaire flamand et orchestre l'arbitrage EPEX Day-Ahead (charge forcée en heures creuses et décharge en pointe). Les modèles Solis Retrofit fonctionnent de manière transparente en stockage couplé AC indépendant de toute chaîne PV. |
| **Sungrow Onduleur** | `sungrow_inverter` | Sungrow | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Production solaire PV (W, reg 5016), Puissance de charge/décharge batterie (W, reg 13021), Puissance d'échange réseau (W, reg 13009), Production cumulée (kWh, reg 5003), SBR SOC batterie (%, reg 13022). | Sélection du mode EMS Sungrow SH-RS / SH-RT / SH-T (`13049`), commande charge/décharge (`13050` `0xAA`/`0xBB`/`0xCC`), consigne de puissance (`13051` W) et limitation de puissance active (`5006`–`5007`). | Pilotage haute vitesse vérifié en boucle fermée pour onduleurs hybrides Sungrow SH et string SG : assure l'écrêtage sous la seconde, l'arbitrage batterie EPEX et le bridage PV. |
| **Victron Onduleur/GX** | `victron_inverter` | Victron | `MODBUS` | Port par défaut : 502, ID d'unité : 100 pour System Calc / 228 pour l'onduleur | Puissance solaire PV DC/AC (W, reg 811), Puissance de charge/décharge batterie (W, reg 842), Prélèvement/injection réseau AC net (W, reg 820), Énergie totale (kWh), SOC batterie (%, reg 843). | Consigne réseau ESS Victron Venus OS / Cerbo GX (`2700` S16 / `2703` S32 W), désactivation de décharge ESS et limite signée max. d'injection PV (`2706` par pas de 100 W). | Intégration approfondie en boucle fermée avec les systèmes Victron MultiPlus-II / Quattro GX ESS : pilote la consigne réseau AC pour l'arbitrage batterie et l'écrêtage, et limite l'injection excédentaire. |
| **ABB / Fimer Onduleur Solaire & Hybride** | `abb_fimer_inverter` | ABB / Fimer | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV active (W, registre standard SunSpec 40083), État de charge de la batterie (SOC %), Puissance de charge / décharge batterie (W), Puissance injectée sur le réseau (W), Énergie produite cumulée (kWh). | SunSpec Model 123 Bridage de puissance active (écrêtement) (`WMaxLimPct`, `WMaxLim_Ena`) et Pilotage du taux de charge/décharge SunSpec Modèle 124 (`StorCtl_Mod`, `OutWRte`, `InWRte`). | Contrôle SunSpec complet en boucle fermée pour installations PV et hybrides ABB / Fimer REACT 2 : exécute le bridage solaire à prix spot négatifs, la limitation zéro-injection, l'écrêtage des pointes et l'arbitrage Day-Ahead. |
| **Autarco Onduleur Solaire** | `autarco_inverter` | Autarco | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV active (W), Production journalière et totale cumulée (kWh), Tension AC réseau (V), Fréquence AC (Hz). | Consignes à distance de puissance de charge/décharge batterie (`43129` / `43135`–`43136`) et Limite de bridage de puissance active (`43052` / `0–100%`). | Pilotage complet en boucle fermée de l'onduleur hybride et du bridage PV pour systèmes Autarco S2.x / MH / LX : coordonne l'autoconsommation solaire, l'arbitrage spot batterie et l'écrêtage capacitaire flamand. |
| **Chisage ESS Onduleur Hybride** | `chisage_ess` | Chisage ESS | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV active (W), Puissance de charge / décharge batterie (W), SOC batterie (%), Puissance réseau prélevée / injectée (W), Énergie cumulée de l'onduleur (kWh). | Lecture seule (Télémétrie uniquement — table de pilotage propriétaire fermée). | Intègre la télémétrie solaire et batterie hybride résidentielle, tertiaire et industrielle Chisage ESS dans l'équilibrage énergétique local GEMS. |
| **Delta Electronics Onduleur Solaire** | `delta_inverter` | Delta Electronics | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance générée solaire PV (W), Tensions et courants des chaînes DC, Production cumulée (kWh), Puissance AC réseau (W). | SunSpec Model 123 Bridage de puissance active (écrêtement) (`WMaxLimPct`, `WMaxLim_Ena`) et Pilotage de stockage SunSpec Modèle 124. | Télémétrie normalisée SunSpec en boucle fermée et bridage actif de puissance pour onduleurs solaires et hybrides résidentiels et tertiaires Delta. |
| **HYXiPOWER Onduleur Hybride** | `hyxipower_inverter` | HYXiPOWER | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Production solaire PV (W), Puissance de charge / décharge batterie (W), SOC batterie (%), Échange réseau (W), Énergie cumulée (kWh). | Autonome / Acquisition télémétrique en lecture seule. | Transmet en continu les mesures de production PV et de stockage batterie vers le schéma PowerFlow et le moteur de télémétrie GEMS. |
| **KSTAR BluE Onduleur Hybride** | `kstar_inverter` | KSTAR | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV active (W), Puissance de charge / décharge batterie (W), SOC batterie (%), Flux de puissance réseau (W), Courants de phase (L1, L2, L3 en A). | Autonome / Acquisition télémétrique en lecture seule. | Alimente l'équilibreur de charge et le moteur d'optimisation multi-tarifs GEMS avec les mesures hybrides solaires et batterie. |
| **Solinteg Integ M Onduleur Hybride** | `solinteg_inverter` | Solinteg | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV active (W), Puissance de charge / décharge batterie (W), SOC batterie (%), Puissance nette d'échange réseau (W), Production cumulée (kWh). | Mode EMS à distance Solinteg série Integ M, consignes de puissance charge/décharge et limite de puissance active. | Pilotage hybride haute tension triphasé vérifié en boucle fermée pour onduleurs résidentiels et tertiaires Solinteg Integ M (4–50 kW). |
| **Solplanet / AISWEI Onduleur** | `solplanet_inverter` | Solplanet (AISWEI) | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance solaire PV active (W), Production énergétique totale (kWh), Tension et courant AC par phase, prélèvement/injection réseau (W). | Mode batterie AISWEI / Solplanet (`1103` bus / `41104` doc), consigne signée de charge/décharge (`1152` S16 W) et contrôle de puissance active (`4000` / `5402` `0,01 %`). | Pilotage vérifié en boucle fermée pour onduleurs Solplanet ASW H-T2/T3 et KACO blueplanet hybrid NH3 : applique des consignes batterie exactes en watts et un bridage PV dynamique. |
| **APsystems EZ1-M / EZ1-D Micro-onduleur Local** | `apsystems_ez1` | APsystems | `REST` | Port par défaut : 8050, Endpoints: `/getOutputData`, `/setMaxPower` | Puissance active PV Canal 1 & Canal 2 (W), Énergie totale produite cumulée (kWh). | Consigne locale directe de puissance AC maximale (`/setMaxPower?p=30..800` W). | Télémétrie locale de micro-onduleur 100 % sans cloud et limitation continue de puissance active lors des prix spot EPEX négatifs ou en mode zéro-injection. |
| **FENECON Home / OpenEMS Edge (FEMS)** | `fenecon_fems` | FENECON | `REST` | Port par défaut : 8084, `/rest/channel/_sum/*` & `/rest/channel/ess0/*` | Puissance de production solaire PV (W), Énergie PV cumulée (kWh), Puissance de charge/décharge batterie (W), SOC batterie (%), Puissance active réseau (W). | Consigne exacte de puissance active charge / décharge ESS (`ess0/SetActivePowerEquals` W) et Bridage de puissance active PV (`pvInverter0/SetActivePowerLimit` W). | Intégration locale complète en boucle fermée pour systèmes FENECON Home & OpenEMS : coordonne l'arbitrage batterie EPEX Day-Ahead, l'écrêtage capacitaire flamand et le bridage à prix négatifs. |
| **Hoymiles DTU-Pro / OpenDTU Micro-onduleur** | `hoymiles_dtu` | Hoymiles | `MODBUS` | Port par défaut : 502, ID d'unité : 1 | Puissance active PV agrégée et par entrée (W), Rendement solaire cumulé (kWh). | Limite de puissance active de sortie (`0xC006` % sur DTU-Pro Modbus ; RAM volatile `limit_type=1` % sur OpenDTU sans usure mémoire flash). | Supervision sans cloud des micro-onduleurs et bridage dynamique de la production PV durant les heures de marché spot à prix négatifs. |
| **KOSTAL Plenticore Plus / G2 / G3 Hybrid** | `kostal_plenticore` | KOSTAL | `MODBUS` | Port par défaut : 1502, ID d'unité : 71, Détection automatique CDAB/ABCD IEEE-754 Float32 | Puissance DC PV totale (W), Rendement cumulé (kWh), Puissance de charge/décharge batterie (W), SOC batterie (%), Puissance du capteur réseau (W), Tensions & courants triphasés. | Consigne signée de gestion externe de batterie (Holding `1034` Float32 W) et SunSpec Model 123 Bridage de puissance active (écrêtement) (`WMaxLimPct`). | Pilotage complet en boucle fermée des installations hybrides KOSTAL Plenticore : exécute l'écrêtage des pointes par batterie, l'arbitrage spot Day-Ahead et le bridage solaire à prix négatifs. |
| **KACO blueplanet hybrid NH3 / gridsave TL3** | `kaco_inverter` | KACO | `MODBUS` | Port par défaut : 502, ID d'unité : 1, SunSpec Models 103/123/124 & NH3 Storage Block `40200`–`40203` | Puissance solaire PV active (W), Énergie cumulée (kWh), Puissance de charge/décharge batterie (W), SOC batterie (%), Limites de puissance charge/décharge BMS en direct (`40202`–`40203` W), Courants & tensions triphasés. | SunSpec Model 123 Bridage de puissance active (écrêtement) (`WMaxLimPct`, `WMaxLim_Ena`) et Pilotage de stockage Modèle 124 (`WChaMax`, `WChaGra`, `WDisChaGra`, `StorCtl_Mod`, `WChaMaxRvrtTms=300s` Watchdog) plus repli EMS NH3 (`40210`–`40212`). | Pilotage complet en boucle fermée pour installations KACO blueplanet hybrid NH3 et tertiaires gridsave TL3 : assure l'écrêtage par batterie, l'arbitrage spot EPEX Day-Ahead et le bridage solaire à prix négatifs. |
| **Onduleur Modbus Personnalisé (Profil Registres UI)** | `custom_modbus_inverter` | Custom Modbus | `MODBUS` | Port configurable / Bus RS485 | Puissance PV (W), Puissance batterie (W), SOC (%), Puissance réseau (W), Énergie (kWh), U/I 3P mappés via l'UI. | Limite optionnelle d'écrêtement (W / %), Charge/décharge batterie (W) et Watchdog fail-safe. | Éditeur UI certifié de profils registres pour onduleurs Modbus string, micro et hybrides hors catalogue. |
| **E3/DC S10 Hauskraftwerk** | `e3dc_hauskraftwerk` | HagerEnergy / E3/DC | `MODBUS` | Port par défaut : 502 / ID d'unité : 1 | Puissance solaire PV (`40068` W), Charge/décharge batterie (`40070` W), Puissance réseau (`40074` W), SOC batterie (`40083` %), U/I 3P. | Aucune (Télémétrie Simple-Mode en lecture seule ; le pilotage actif requiert le protocole chiffré RSCP sur le port `5033`). | Télémétrie locale Modbus TCP Simple-Mode en lecture seule pour systèmes allemands E3/DC S10 Hauskraftwerk : alimente GEMS en surplus PV, SOC batterie et échanges réseau pour la charge VE solaire, la compensation PV §14a EnWG et les rapports. |
| **Huawei SmartLogger 3000A / 1000A (Plant Controller)** | `huawei_smartlogger` | Huawei | `MODBUS` | Modbus TCP Port 502 (Default Logical Unit ID: 0) | Plant AC Active Power (`40525` W), DC Input Fallback (`40521` W), Total/Daily Yield (`40560`/`40562` `0.1 kWh`), Reactive Power (`40544` var), Phase Currents (`40572..40574` A), Line Voltages (`40575..40577` `0.1 V`). | Limitation dynamique de puissance active centrale (`40420` UInt32 `0,1 kW` / secours `40428` UInt16 `0,1 %`, dédupliquée — ne touche jamais `40200..40204`). | Télémétrie de centrale PV commerciale et écrêtage dynamique zéro-injection / prix négatifs en Modbus TCP local (Unit ID logique `0` par défaut). |
| **SMA Data Manager M (EDMM-10 Plant Controller)** | `sma_data_manager` | SMA | `MODBUS` | Modbus TCP Port 502 (Default Plant Control Unit ID: 2) | SunSpec Model `101–103` / `701` Active Power (W), Energy (kWh), Phase V/I — or SMA Modbus `30775` (W) & `30529` (Wh) with NaN sentinel guards. | Écrêtage actif volatil exclusivement via SunSpec Modèle `123` / `704` (aucune écriture cyclique sur les paramètres EEPROM). | Agrégation Modbus TCP locale pour sites PV commerciaux équipés d'un SMA Data Manager M (Unit ID `2` par défaut) avec profil SunSpec ou SMA Modbus. |
| **Solar-Log Base / 300 / 1200 / 2000 Gateway** | `solarlog_gateway` | Solar-Log | `MODBUS` | Modbus TCP Port 502, FC04 Input Registers (Slave ID: 1, 32-bit LE word order) | Total Plant AC Power (`3502` W), Daily Yield (`3508` Wh), Total Yield (`3516` Wh). | Supervision seule (Télémétrie en lecture seule) | Intégration SCADA locale en lecture seule pour centrales PV Solar-Log existantes avec décodage des mots 32 bits little-endian sur registres FC04. |
| **Hoymiles HiOne Hybrid Inverter & Storage** | `hoymiles_hione` | Hoymiles | `MODBUS` | Modbus TCP Port 502 / RS485 9600 8N1 (DTS stick) | Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé | Supervision seule (Télémétrie en lecture seule) | Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle. |
| **Ingeteam INGECON SUN (1Play / 3Play Storage Modbus TCP)** | `ingeteam_inverter` | Ingeteam | `MODBUS` | Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1) | PV generation (W), battery power (W) & SoC (%), grid active power (W), 3-phase currents/voltages. | Télémétrie lecture seule (Monitor-Only) | Local Modbus telemetry integration for Ingeteam INGECON SUN hybrid and PV inverters into live GEMS site balancing. (`expérimental`) |
| **KOSTAL PIKO CI (30 / 50 / 60 / 100 Commercial Modbus TCP)** | `kostal_piko_ci` | KOSTAL | `MODBUS` | Modbus TCP Port 1502 (SunSpec map 40000+, Unit ID: 71) | Commercial PV active power (W), cumulative yield (kWh), and 3-phase AC voltages & currents via SunSpec. | Télémétrie lecture seule (Monitor-Only) | Read-only SunSpec Modbus TCP monitoring for commercial KOSTAL PIKO CI rooftop solar arrays. (`expérimental`) |
| **Luxpower LXP-LB Hybrid Inverter (Modbus RTU / TCP)** | `luxpower_inverter` | Luxpower | `MODBUS` | Modbus RTU 19200 8N1 / TCP Port 502 (Unit ID: 1, FC04) | Solar PV power (W), battery charge/discharge power (W), battery SoC (%), grid power (W), cumulative energy (kWh). | Télémétrie lecture seule (Monitor-Only) | Local FC04 input-register telemetry ingestion for Luxpower hybrid solar & battery systems. (`expérimental`) |
| **Megarevo R / REVO Hybrid Inverter (Modbus RTU / TCP)** | `megarevo_inverter` | Megarevo | `MODBUS` | Modbus RTU 9600 8N1 / TCP Port 502 (Unit ID: 1) | PV generation (W), battery power (W) & SoC (%), grid import/export power (W), and cumulative energy (kWh). | Télémétrie lecture seule (Monitor-Only) | Local Modbus telemetry monitoring for Megarevo residential and light-commercial hybrid inverters. (`expérimental`) |
| **Onduleur SMA Sunny Boy** | `sma_sunnyboy` | SMA | `MODBUS` | Port par défaut : 502, Unit ID : 3 | Puissance active PV (W), production cumulée (kWh), courants & tensions AC. | Limite de bridage actif (W / %) via SMA Modbus. | Supervision locale PV et bridage solaire actif pour onduleurs string SMA Sunny Boy. |
| **SMA Sunny Tripower / Smart Energy** | `sma_tripower` | SMA | `MODBUS` | Port par défaut : 502, Unit ID : 3 | Puissance PV (W), puissance batterie hybride (W) & SOC (%), puissance réseau (W), courants & tensions triphasés. | Limite de bridage actif (W / %) et consignes charge/décharge batterie Smart Energy. | Intégration triphasée SMA Tripower & Smart Energy pour écrêtage de pointe, arbitrage et bridage solaire. |
| **Onduleur Solaire String Solis** *(Référence Principale)* | `solis_inverter` | Solis | `MODBUS` | Port par défaut : 502 ou 8899, Slave ID : 1 | Puissance active PV DC & AC (W), rendement cumulé (kWh), courants & tensions AC. | Mode et limite de bridage actif (W / % via registres `3051`–`3052`). | Profil de référence principal pour onduleurs string Solis : bridage sous la seconde en heures spot négatives et zéro-injection. |
| **Onduleur Solis Retrofit (Stockage AC)** *(Référence Principale)* | `solis_retrofit` | Solis | `MODBUS` | Port par défaut : 502 ou 8899, Slave ID : 1 | Puissance charge/décharge batterie couplée AC (W), SOC batterie (%), limites BMS temps réel (W), puissance réseau (W). | Consignes de charge/décharge forcée batterie (W) et écrêtage dynamique. | Profil de référence principal pour onduleurs retrofit couplés AC Solis sur installations PV existantes. |
| **Onduleur Hybride Tout-en-Un & Stockage LiFePO4 GSL Energy (GSL48-5.5K)** | `gsl_energy_aio` | GSL Energy | `MODBUS` | Modbus RTU 9600 8N1 / TCP Port 502 (Unit ID : 1) | Puissance PV (W), puissance batterie LiFePO4 15S 48V (W) & SoC (%), puissance réseau/charge (W), tension & courant 1P, production PV journalière (kWh). | Pilotage actif charge/décharge batterie via SRNE V1.7 (`0xE204`, `0xE20F`, `0xE205`) avec restauration automatique des réglages d'origine. | Supervision locale en boucle fermée et pilotage batterie EPEX/écrêtage pour systèmes tout-en-un GSL Energy GSL48-5.5K-20KWH (avec secours GSL-H Deye-1P). (`expérimental`) |
| **Onduleur String Tertiaire / Centrale Hopewind (HSHV / HSNV / hopeSun)** | `hopewind_inverter` | Hopewind | `MODBUS` | Modbus RTU 9600 8N1 / TCP Port 502 (Unit ID : 1) | Puissance active PV & AC (W jusqu'à 385+ kW), puissance réactive (var), rendement journalier & cumulé (kWh), tensions & courants 3P. | Écrêtage actif (`40011` / `40013` au pas 0,01 %) et pilotage réactif (`40002` / `40005`), plus secours SunSpec M123. | Supervision solaire tertiaire/centrale et bridage dynamique actif/réactif pour centrales Hopewind HSHV385K-G02 (PLC03 / RS-485), HSNV, hopeSun et HopeComBox. (`expérimental`) |

### Tableau Récapitulatif : Systèmes Dédiés de Stockage d'Énergie par Batterie (BESS) (38 Appareils)

| Nom de l'Appareil | Identifiant | Marque | Protocole | Port / Bus par Défaut | Données Lues | Consignes Pilotées | Rôle d'Automatisation GEMS |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Siemens Junelight Batterie Intelligente** | `siemens_junelight` | Siemens | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge/décharge batterie (W), État de charge de la batterie (SOC %), Flux net de puissance réseau (W), État interne de la batterie. | Mode de fonctionnement EMS Siemens Junelight Batterie Intelligente et consignes de charge/décharge forcée (W). | Intégration vérifiée avec le stockage résidentiel Siemens Junelight pour l'autoconsommation solaire, l'écrêtage des pointes et la charge en heures creuses. |
| **Solarwatt (EnergyManager / MyReserve Matrix)** | `solarwatt_storage` | Solarwatt | `REST` | Port par défaut : 80, JSON endpoint: /rest/kiwigrid/private/items | Flux de puissance batterie (W), SOC batterie (%), Production solaire (W), Échange réseau (W), Énergie cumulée (kWh). | Pilotage local charge/décharge `/rest/items` et acquisition télémétrique Solarwatt EnergyManager / Reserve. | Intégration LAN locale vérifiée sans cloud pour systèmes de stockage Solarwatt EnergyManager Pro et MyReserve / Battery flex. |
| **sonnenBatterie (eco 6 / 8 / 10 / hybrid)** | `sonnen_batterie` | Sonnen | `REST` | Port par défaut : 80, JSON endpoint: /api/v2/status | Puissance de charge/décharge batterie (W), SOC batterie (%), Production solaire PV (W), Injection / consommation réseau (W). | API locale v2 sonnenBatterie `PUT /api/v2/configurations` (`EM_OperatingMode=1` Manuel / `2` Autoconsommation) et `POST /api/v2/setpoint/charge\|discharge/{W}`. | Contrôle complet en boucle fermée pour sonnenBatterie eco 8 / 10 / performance : bascule proprement en mode API manuel lors de l'arbitrage forcé ou de l'écrêtage, puis rétablit l'autoconsommation autonome. |
| **Duracell Energy Stockage Résidentiel** | `duracell_energy` | Duracell Energy | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge / décharge batterie (W), État de charge de la batterie (SOC %), Flux de puissance réseau (W), Puissance AC onduleur (W). | Lecture seule (Télémétrie uniquement). | Supervise l'état de charge (SOC) et les échanges de puissance des batteries résidentielles Duracell pour l'équilibrage du site et le routage du surplus solaire vers le VE. |
| **Dyness Système de Stockage par Batterie** | `dyness_battery` | Dyness | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge / décharge batterie (W), État de charge de la batterie (SOC %), Tension totale du pack (V), Courant (A), Températures des cellules (°C). | Mode EMS Modbus Dyness Tower / Powerbox / Junior Box et limites de puissance de charge/décharge (W). | Intégration vérifiée BMS & PCS pour batteries Dyness HT/BT avec pilotage de charge et décharge en boucle fermée. |
| **Elecnova Système BESS Tertiaire & Industriel** | `elecnova_bess` | Elecnova | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active batterie (W), État de charge de la batterie (SOC %), Puissance d'échange réseau (W), Énergie entrante / sortante cumulée (kWh). | Lecture seule (Télémétrie uniquement). | Supervise les flux de puissance, l'état de charge (SOC) et l'énergie cumulée des systèmes BESS tertiaires et industriels sur le tableau de bord en direct. |
| **Goneo Système de Stockage Résidentiel** | `goneo_storage` | Goneo | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge / décharge batterie (W), SOC batterie (%), Flux de puissance réseau (W), Énergie totale (kWh). | Lecture seule (Télémétrie uniquement). | Suit l'état de charge (SOC) et les flux de puissance du stockage résidentiel pour coordonner l'équilibrage des bornes VE et des relais. |
| **Mastervolt MLI Ultra / Combi CZone** | `mastervolt_storage` | Mastervolt | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance batterie (W), SOC batterie (%), Puissance de sortie AC onduleur (W), tension du bus DC (V), courant batterie (A). | Lecture seule (Télémétrie uniquement). | Assure le suivi télémétrique des systèmes batteries Mastervolt / CZone résidentiels, marins et sites isolés. |
| **Power Sonic Stockage d'Énergie C&I** | `powersonic_bess` | Power Sonic | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active batterie (W), État de charge de la batterie (SOC %), Flux de puissance réseau (W), Registres d'état de défaut. | Lecture seule (Télémétrie uniquement). | Supervise les flux de puissance et l'état de charge (SOC) des systèmes BESS commerciaux sur le tableau de bord GEMS en direct. |
| **Poweroad Stockage Résidentiel & C&I** | `poweroad_storage` | Poweroad | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance batterie (W), État de charge de la batterie (SOC %), Flux réseau (W), Énergie entrante / sortante cumulée (kWh). | Lecture seule (Télémétrie uniquement). | Assure la supervision télémétrique des systèmes de stockage batterie résidentiels et tertiaires Poweroad. |
| **Pylontech Stockage Batterie (US / Force)** | `pylontech_storage` | Pylontech | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge / décharge batterie (W), État de charge (SOC %), Tension du pack (V), Courant du pack (A), SOH (%). | Consignes BMS/EMS de puissance de charge et décharge Pylontech US2000/US3000/US5000 & Force-H1/H2 via Modbus TCP/RTU. | Télémétrie et pilotage de puissance vérifiés en boucle fermée pour baies de stockage stationnaires basse et haute tension Pylontech. |
| **Socomec SUNSYS C-System / HES BESS** | `socomec_bess` | Socomec | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active batterie (W), SOC batterie (%), Limites max. de charge/décharge BMS en direct (`0xC008`–`0xC009` W), Flux de puissance active réseau (W), Énergie cumulée (kWh). | Pilotage distant de puissance active PCS Socomec SUNSYS (`0xC100` Mode, `0xC101`–`0xC102` consigne S32 0,1 kW, chien de garde matériel `0xC103=300s`) avec repli SunSpec Modèle 124. | Pilotage batterie C&I vérifié en boucle fermée pour Socomec SUNSYS HES L/XL et PCS+ : exécute l'écrêtage industriel des pointes, la protection capacitaire et l'arbitrage spot EPEX. |
| **Sunwoda AtSmart Stockage d'Énergie** | `sunwoda_energy` | Sunwoda Energy | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge / décharge batterie (W), État de charge de la batterie (SOC %), Flux de puissance réseau (W), Température (°C). | Lecture seule (Télémétrie uniquement). | Supervise l'état de charge et les échanges de puissance des batteries Sunwoda sur le tableau de bord GEMS en direct. |
| **Sessy Batterie Intelligente (Stockage Domestique AC)** | `sessy_battery` | Sessy | `REST` | `/api/v1/power/status`, `/api/v1/power/active_strategy`, `/api/v1/power/setpoint` | Puissance de charge/décharge batterie (W), État de charge (SOC %), Énergie injectée (kWh), Tensions (V) & courants (A) efficaces par phase. | Sélection dynamique de stratégie (`POWER_STRATEGY_API` vs `POWER_STRATEGY_NOM`) et consigne signée en Watts (`-W` Charge / `+W` Décharge). | Pilotage local sans cloud des batteries domestiques retrofit Sessy pour l'autoconsommation solaire, l'écrêtage capacitaire flamand et l'arbitrage spot EPEX. |
| **Tesla Powerwall 2 / 3 & Backup Gateway (HTTPS local)** | `tesla_powerwall` | Tesla Energy | `REST` | `POST /api/login/Basic`, `GET /api/meters/aggregates`, `GET /api/system_status/soe` | Puissance batterie (W), État d'énergie utile (SOC %), Puissance réseau du site (W), Puissance solaire (W), Énergie cumulée (kWh), Courants & tensions triphasés du site. | Lecture seule (Le micrologiciel local Gateway v23+ impose une télémétrie en lecture seule). | Acquisition HTTPS locale haute vitesse des flux réseau, solaires et batterie Powerwall pour piloter la charge VE au surplus et la protection contre les pointes capacitaires. |
| **VARTA pulse / neo / element Stockage Domestique** | `varta_storage` | VARTA | `MODBUS` | Port par défaut : 502, ID d'unité : 255, Registres Holding `1066`–`1102` & `2065`–`2066` | Puissance de charge/décharge batterie (W), SOC batterie (%), Énergie chargée cumulée (kWh), Puissance du capteur réseau (W), Puissance du capteur PV raccordé (W). | Pilotage de puissance active EMS VARTA (`2065` Commande : Charge/Décharge/Auto, `2066` Puissance W ; registre de repli `1074`). | Contrôle Modbus TCP local en boucle fermée pour systèmes de stockage couplés AC VARTA : automatise la charge spot en heures creuses et l'écrêtage des pointes domestiques. |
| **Zendure SolarFlow AC / Hyper 2000** | `zendure_solarflow` | Zendure | `REST` | `GET /properties/report`, `POST /properties/write` | Puissance d'entrée solaire (W), Puissance de charge et décharge du pack batterie (W), État de charge (`electricLevel` %). | Mode Smart AC (`acMode` Charge/Décharge) et consignes progressives `inputLimit` / `outputLimit` en Watts (`0–2400 W`). | Pilotage local 100 % sans cloud pour systèmes Zendure plug-in et couplés AC : absorbe le surplus photovoltaïque et décharge pour couvrir les pointes résidentielles du soir. |
| **Sinexcel PWS PCS Bidirectionnel / BESS Tertiaire** | `sinexcel_bess` | Sinexcel | `MODBUS` | Port par défaut : 502, ID d'unité : 1, Holding `100`–`113` & `600`–`610` | Puissance active batterie (`106` 0.1 kW), SOC batterie (`109` 0.1%), Énergie déchargée cumulée (`110`–`111` 0.1 kWh), Limites max. de puissance charge/décharge BMS en direct (`112`–`113` 0.1 kW), Tensions & courants triphasés. | Marche/Veille PCS à distance (`600`), mode PQ à puissance constante (`601`), consigne signée de puissance active (`602` S16 0,1 kW) et chien de garde fail-safe de 60 s (`610`). | Contrôle batterie industriel et C&I en boucle fermée pour convertisseurs de stockage Sinexcel PWS : automatise l'écrêtage haute puissance, la protection du transformateur réseau et l'arbitrage spot Day-Ahead. |
| **Stockage Batterie Modbus Personnalisé (Profil Registres UI)** | `custom_modbus_battery` | Custom Modbus | `MODBUS` | Port configurable / Bus RS485 | Puissance batterie (W), SOC (%), Limites BMS en direct (W), Énergie (kWh), U/I 3P mappés via l'UI. | Consignes batterie signées/directionnelles optionnelles (W), bornes de sécurité et Watchdog. | Éditeur UI certifié de profils registres pour batteries stationnaires BESS et convertisseurs PCS Modbus hors catalogue. |
| **RCT Power Storage DC / AC** | `rct_power` | RCT Power | `HTTP` | Port par défaut : 8899 (Protocole Binaire TCP) | Puissance PV double MPPT (W), Charge/décharge batterie (W), Puissance réseau (W), SOC batterie (%). | Offset externe de puissance EMS (`0xBD008E29` Float32 W) & Ratio d'écrêtement d'injection PV (`0x54B4684E`). | Pilotage local sans cloud sur port TCP 8899 (trames CRC16) pour systèmes allemands RCT Power Storage DC/AC : arbitrage spot, écrêtage de pointe et bridage PV. |
| **SENEC.Home V2.1 / V3 / P4** | `senec_home` | SENEC | `HTTP` | Port par défaut : 80 / 443 (`POST /lala.cgi`) | Puissance PV (W), Puissance batterie (W), Puissance réseau (W), SOC batterie (%), Tensions & courants 3P EnfluRi (`ENERGY` / `PM1OBJ1` hex IEEE-754). | Pilotage local `lala.cgi` charge/décharge batterie (`SAFE_CHARGE_FORCE` / `SAFE_CHARGE_PROHIBIT`). | Intégration LAN locale zéro-cloud pour batteries SENEC.Home V2.1/V3/P4 : décodage hexadécimal IEEE-754 à la seconde, écrêtage des pointes et arbitrage tarifaire. |
| **Pixii PowerShaper BESS (SunSpec TCP)** | `pixii_powershaper` | Pixii | `MODBUS` | Modbus TCP Port 502, SunSpec (Base 40000, Unit ID: 1) | SunSpec Model `101–103` / `701` AC Charge/Discharge Power (W), Lifetime Energy (kWh), Phase V/I, Model `124` SOC (%) & Dynamic `WChaMax` Limits (W). | Pilotage charge/décharge SunSpec Modèle `124` sécurisé (watchdog 300 s, dédupliqué avec rafraîchissement 120 s, retour sûr à `StorCtl_Mod = 0`). | Supervision SunSpec TCP locale, limites dynamiques de puissance, écrêtage de pointe et arbitrage tarifaire dynamique pour armoires BESS Pixii PowerShaper. |
| **Tesvolt TS / TPS / E-Series Commercial BESS** | `tesvolt_bess` | Tesvolt | `MODBUS` | Modbus TCP Port 502 (Default Unit ID: 3) | SunSpec Model `101–103` / `701` + `124` SOC (%), with fallback to SMA Modbus storage registers (`31393`/`31395` W, `30775` W, `30845` %, `30529` Wh). | Supervision seule (Télémétrie en lecture seule) | Supervision Modbus TCP locale expérimentale en lecture seule (SunSpec 101–103 / 701 + 124 avec secours registres SMA ; Unit ID `3` par défaut). Les écritures restent désactivées jusqu'à validation APU. |
| **Kehua Tech iStoragE / BCS Commercial BESS** | `kehua_bess` | Kehua | `MODBUS` | Modbus TCP Port 502 / RS485 9600 8N1 | Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé | Supervision seule (Télémétrie en lecture seule) | Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle. |
| **ATESS HPS / PCS Commercial BESS** | `atess_bess` | ATESS | `MODBUS` | Modbus TCP Port 502 / RS485 9600 8N1 | Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé | Supervision seule (Télémétrie en lecture seule) | Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle. |
| **Octave Energy Commercial BESS** | `octave_bess` | Octave Energy | `MODBUS` | Modbus TCP Port 5021 (cycle recommandé 3 s) | Puissance active AC (W), SOC batterie (%), limites dynamiques de charge/décharge (W), état BMS via SunSpec Modèle 65301 ; puissance réseau (W) optionnelle via Modèle 65303 | Consigne de puissance active (Charge / Décharge / Maintien), consigne réactive (VAr), retour au mode par défaut, rafraîchissement watchdog 10 s | Implémenté selon la spécification officielle Octave SunSpec Modèle 65301 (Octave Circular, One, One Plus) sur le port TCP 5021 avec rafraîchissement automatique du watchdog 10 s, bridage selon les limites BMS dynamiques et retour sécurisé au mode par défaut à l'arrêt. Conservé en statut `experimental` jusqu'à validation sur matériel réel. |
| **iWell Cube / Mega Commercial BESS** | `iwell_bess` | iWell | `MODBUS` | Modbus TCP Port 502 | Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé | Supervision seule (Télémétrie en lecture seule) | Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle. |
| **Hoymiles HoyUltra Commercial ESS** | `hoymiles_hoyultra` | Hoymiles | `MODBUS` | Modbus TCP Port 502 / RS485 9600 8N1 | Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé | Supervision seule (Télémétrie en lecture seule) | Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle. |
| **Atmoce M-Gateway / M-ELV Batterie AC & Micro-onduleur** | `atmoce_bess` | Atmoce | `MODBUS` | Modbus TCP Port 502 (ID d'unité par défaut : 1, Registres Holding Big-Endian `60027`–`60322`) | Puissance PV (`60069` U32 W), Puissance batterie (`60071` I32 W), Puissance réseau optionnelle (`60073` I32 W), SoC batterie (`60095` %), Énergie cumulée déchargée (`60172` U64 `0,01 kWh`, secours PV `60160`), Limites dynamiques charge/décharge (`60200`/`60202` U32 `10 W`). | Mode commande distante (`60301` : `0` local, `1` distant), Consigne batterie charge/décharge/maintien (`60316` I32 W) et Écrêtage puissance active PV (`60322` U32 W, `0xFFFFFFFF` illimité). Restaure le mode local à l'arrêt. | Orchestration locale Modbus TCP pour stockage AC et micro-onduleurs Atmoce (`expérimental`, en attente de validation terrain). |
| **EcoFlow PowerOcean (Modbus TCP)** | `ecoflow_powerocean` | EcoFlow | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1) | PV generation (W), battery power (W), battery SoC (%), grid active power (W), 3-phase currents/voltages. | EMS battery charge/discharge power setpoints and active PV export curtailment. | Closed-loop residential PowerOcean storage dispatch for peak shaving, self-consumption, and dynamic tariff arbitrage. (`expérimental`) |
| **BLUETTI EnergyPro 2000 / Balco 260 & 500 (Modbus TCP)** | `bluetti_storage` | BLUETTI | `MODBUS` | Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1) | Battery power (W), battery SoC (%), PV input power (W), and grid exchange power (W). | Télémétrie lecture seule (Monitor-Only) | Local zero-cloud telemetry ingestion for BLUETTI residential and balcony energy storage units. (`expérimental`) |
| **Ferroamp EnergyHub & EnergyBank (Modbus TCP)** | `ferroamp_energyhub` | Ferroamp | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1) | DC nanogrid solar PV power (W), battery power (W), SoC (%), 3-phase grid active power & currents. | Bidirectional battery charge/discharge power dispatch and active power limit control. | Closed-loop Ferroamp DC nanogrid storage peak shaving, phase balancing, and dynamic spot-price optimization. (`expérimental`) |
| **JK BMS (Jikong RS-485 Modbus V1.1)** | `jk_bms` | JK BMS | `MODBUS` | Modbus RTU 115200/9600 8N1 or TCP gateway Port 502 (Unit ID: 1) | Pack voltage (V), pack current (A), calculated battery power (W), and pack SoC (%). | Télémétrie lecture seule (Monitor-Only) | Direct local BMS telemetry monitoring for Jikong LiFePO4 battery packs without cloud dependency. (`expérimental`) |
| **Seplos BMS 3.0 (BMS48100 / BMS48200 RS-485)** | `seplos_bms` | Seplos | `MODBUS` | Modbus RTU 19200 8N1 or TCP gateway Port 502 (Unit ID: 1) | Pack voltage (V), pack current (A), computed battery power (W), and battery SoC (%). | Télémétrie lecture seule (Monitor-Only) | Local RS-485 Modbus telemetry for Seplos V3 rack battery banks in hybrid installations. (`expérimental`) |
| **PACE BMS Rack Battery (RS-485 Modbus)** | `pace_bms` | PACE | `MODBUS` | Modbus RTU 9600 8N1 or TCP gateway Port 502 (Unit ID: 1) | Pack voltage (V), pack current (A), battery power (W), and state of charge (%). | Télémétrie lecture seule (Monitor-Only) | Direct RS-485 Modbus battery pack monitoring for PACE BMS rack storage modules. (`expérimental`) |
| **Felicity Solar LiFePO4 (FLB48 / LPBF48 RS-485)** | `felicity_battery` | Felicity Solar | `MODBUS` | Modbus RTU 9600 8N1 or TCP gateway Port 502 (Unit ID: 1) | Battery pack voltage (V), current (A), active power (W), and state of charge (%). | Télémétrie lecture seule (Monitor-Only) | Local RS-485 telemetry ingestion for Felicity Solar LiFePO4 residential and commercial packs. (`expérimental`) |
| **SMA Sunny Boy Storage** | `sma_storage` | SMA | `MODBUS` | Port par défaut : 502, Unit ID : 3 | Puissance charge/décharge batterie (W), SOC batterie (%), puissance réseau (W), tensions & courants AC. | Consignes bidirectionnelles charge/décharge batterie (W) et retour au mode autonome. | Pilotage dédié batterie couplée AC SMA Sunny Boy Storage pour écrêtage capacitaire et arbitrage EPEX. |
| **Système de Stockage Solis Retrofit** *(Référence Principale)* | `solis_retrofit_battery` | Solis | `MODBUS` | Port par défaut : 502 ou 8899, Slave ID : 1 | Puissance charge/décharge batterie (W), SOC batterie (%), limites BMS temps réel (W), puissance réseau (W), énergie cumulée (kWh). | Consignes de charge/décharge forcée (W) respectant les limites BMS en temps réel. | Profil de référence principal de stockage batterie dédié pour les systèmes Solis RAI / S6-EA couplés AC. |

### Tableau Récapitulatif : Bornes de Recharge pour Véhicules Électriques (VE) & Wallbox (79 Appareils)

| Nom de l'Appareil | Identifiant | Marque | Protocole | Port / Bus par Défaut | Données Lues | Consignes Pilotées | Rôle d'Automatisation GEMS |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ABB Charger** | `abb_charger` | ABB | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active de charge (W, reg 0x401C), Énergie de session cumulée (kWh, reg 0x401E). | Modulation dynamique du courant de charge (A, reg 0x4100, 6 A à 32 A par pas de 1 mA). | Modulation de courant sous la seconde via Modbus TCP : ajuste dynamiquement la charge selon le surplus solaire (mode Éco) et réduit instantanément lors des pointes capacitaires (mode Flandre), en parfaite coexistence avec les plateformes externes de facturation et remboursement. |
| **ABL eM4 Single/Twin (SBCx)** | `abl_em4_charger` | ABL | `MODBUS` | Port par défaut : 502, ID d'unité : 255 ou 1 | Puissance active de charge (W, reg 0x300D), Énergie totale (kWh, reg 0x300F). | Modulation dynamique du courant de charge (A, reg 0x3001, 6 A à 32 A). | Contrôle Modbus direct : module le courant sur borne simple ou double prise pour suivre le surplus solaire et respecter les limites capacitaires flamandes sans interrompre la facturation professionnelle. |
| **ABL eMH1 / eMH2 / eMH3** | `abl_emh_charger` | ABL | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge en temps réel (W), Énergie de session (kWh). | Modulation du courant de charge (A, 6 A à 32 A). | Intègre les bornes ABL eMH existantes et récentes pour offrir une charge asservie au surplus solaire et un écrêtage automatisé des pointes. |
| **AUTEL AC MaxiCharger** | `autel_charger` | AUTEL | `OCPP` | Port : 8887, ws://<EMS-IP>:8887/<ChargePointID> | Puissance de charge en temps réel (W), Énergie de session (kWh), État de connexion du véhicule, Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P). | Charge résidentielle autonome via OCPP natif : adapte la vitesse de charge à l'excédent solaire et suspend la session durant les périodes de pointe tarifaire. |
| **Alfen NG9xx** | `alfen_charger` | Alfen | `MODBUS` | Port par défaut : 502, ID esclave : 1 (détection auto prise 2 Eve Double sur Unit ID 2) | Puissance active de charge (W), Énergie totale (kWh), Courants de charge par phase (A), Télémétrie double prise. | Courant max. esclave Modbus (`1210` Float32 IEEE-754 en A avec chien de garde), commutation de phases (`1215`: `1` = Monophasé, `3` = Triphasé) et pilotage par prise. | Intégration Modbus TCP privilégiée au Benelux pour Alfen NG9xx (Eve Single & Double Pro-line) : détection automatique 2 prises, suivi du surplus solaire sous la seconde, protection du disjoncteur principal et commutation automatique 1P/3P. |
| **Alpitronic Hypercharger (HYC50–400 DC / ISO 15118)** | `alpitronic_charger` | Alpitronic | `MODBUS` | Port par défaut : 502, Unit ID : 1 (Baie 1–8) | Puissance DC (W), Énergie de session (kWh), État connecteur, SoC EV ISO 15118 en direct (`0,01 %`), Garde puissance min/max EV, EVCCID & RFID | Limite de puissance DC dynamique avec protection plancher véhicule | Écrêtage de pointe pour bornes rapides DC avec garde automatique du seuil minimal véhicule et télémétrie SoC ISO 15118. |
| **BMW i Wallbox (Connect/Pro)** | `bmw_charger` | BMW | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge (W), Énergie de session (kWh). | Consigne dynamique de courant (A, 6 A à 32 A). | Régulation locale du courant sur réseau LAN ; coordonne la charge avec la production solaire domestique et les heures creuses EPEX. |
| **Bender CC612 / CC613 / MENNEKES AMTRON (Modbus TCP / ISO 15118)** | `bender_charger` | Bender | `MODBUS` | Port par défaut : 502, Unit ID : 255 | Puissance de charge (W), Énergie cumulée (kWh), État CP (`122`), SoC EV ISO 15118 local (`740`/`730` & MENNEKES `2200`), EVCCID (`741`), RFID (`720`) | Modulation dynamique du courant (6A–32A) & commutation 1P/3P | Modulation Modbus TCP directe, écrêtage de pointe et lecture SoC EV ISO 15118 locale pour la charge cible par heure de départ. |
| **Blitzpower / Phoenix CharX** | `blitzpower_charger` | Blitzpower | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge (W), Énergie cumulée (kWh). | Modulation du courant de charge (A, 6 A à 32 A). | Régulation rapide par registres Modbus : module les consignes de courant pour la charge au surplus solaire et l'écrêtage des pointes. |
| **Delta AC MAX / SLIM / Chargeur Ultra-Rapide** | `delta_charger` | Delta | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active de charge (W), Énergie totale (kWh). | Consigne de courant de charge (A, 6 A à 32 A). | Module la consigne de courant de la wallbox Delta via Modbus TCP ; optimise la vitesse de charge pour absorber la production solaire sans prélever d'électricité coûteuse sur le réseau. |
| **EN+ Borne de Recharge VE AC** | `enplus_charger` | EN+ | `OCPP` | Port : 8887 | Puissance de charge (W), Énergie (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées. | Modulation du courant de charge (A, 6 A à 32 A), Commutation de phases (1P / 3P). | Suivi solaire autonome et écrêtage des pointes via des commandes locales OCPP SetChargingProfile. |
| **ETEK EKEPC2-C/S Contrôleur de Charge** | `etek_charger` | ETEK | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge (W), Énergie de session (kWh). | Modulation dynamique du courant (A, 6 A à 32 A). | Écriture directe de registres Modbus ajustant l'intensité de charge en temps réel selon le bilan énergétique du bâtiment. |
| **EVBox Elvi / Livo / BusinessLine** | `evbox_charger` | EVBox | `OCPP` | Port : 8887, ws://<EMS-IP>:8887/<ChargePointID> | Puissance de charge en temps réel (W), Énergie totale délivrée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État du connecteur. | Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P). | Prise en charge OCPP native complète pour EVBox : module dynamiquement le courant par pas de 1 A pour absorber le solaire en toiture et éviter les pénalités capacitaires. |
| **Easee Charger** | `easee_charger` | Easee | `CLOUD` | Authentification par identifiants cloud | Puissance active de charge (W), Énergie totale de session (kWh), État de la borne. | Courant dynamique circuit/borne via API Easee (6–32 A), `pause_charging` / `resume_charging` de session et commutation automatique `phaseMode` monophasé / triphasé. | Pilotage intelligent vérifié pour Easee Home, Charge et Charge Lite/Up : module l'intensité, met en pause/reprend proprement la session et bascule automatiquement entre 1 phase et 3 phases. |
| **Enovates SingleWallBox** | `enovates_charger` | Enovates | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge (W), Énergie totale (kWh). | Consigne dynamique de courant (A, 6 A à 32 A). | Contrôle Modbus local direct ; fonctionne en harmonie avec les plateformes de facturation CPO externes pendant que GEMS assure l'équilibrage local et l'écrêtage. |
| **Ensto Chago Wallbox / Pro** | `ensto_charger` | Ensto | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active de charge (W), Énergie totale (kWh). | Modulation du courant de charge (A, 6 A à 32 A). | Borne résidentielle et tertiaire scandinave haute fiabilité ; ajuste le courant de charge pour respecter le raccordement électrique et capter le surplus solaire. |
| **Etrel INCH / sonnenCharger** | `etrel_charger` | Etrel | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active (W), Énergie de session (kWh). | Consigne dynamique de courant (A, 6 A à 32 A). | Régulation locale Modbus TCP ; optimise la charge en coordination avec l'état des batteries domestiques et la production solaire. |
| **Fronius Wattpilot (Home / Go)** | `fronius_wattpilot` | Fronius | `OCPP` | Port : 8887 | Puissance active (W), Énergie (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P). | Pilote le Wattpilot en mode 100 % sans cloud directement connecté à GEMS ; prend en charge la commutation dynamique monophasé/triphasé et le suivi du surplus solaire. |
| **GoodWe HCA Series EV Wallbox (Gen 2)** | `goodwe_charger` | GoodWe | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge (W), Énergie de session (kWh). | Consigne de courant de charge (A, 6 A à 32 A). | Coordonne les wallbox GoodWe avec les onduleurs hybrides GoodWe ; priorise la charge de la batterie domestique avant de diriger l'excédent vers le véhicule. |
| **Hager witty (one / plus / pro / park 2)** | `hager_charger` | Hager | `OCPP` | Port : 8887 | Puissance active (W), Énergie de session (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées. | Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P). | Gestion résidentielle sans cloud des bornes Hager witty avec suivi de l'excédent solaire et écrêtage du tarif capacitaire flamand. |
| **Huawei FusionCharge (SCharger-7KS / 22KT)** | `huawei_scharger` | Huawei | `OCPP` | Port : 8887, ws://<EMS-IP>:8887/<ChargePointID> | Puissance active de charge (W), Énergie de session (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État du câble. | Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P). | Pilotage local direct de la borne Huawei FusionCharge sans cloud FusionSolar requis : se coordonne parfaitement avec les onduleurs Huawei SUN2000 et batteries LUNA2000 pour charger à 100 % à l'énergie solaire. |
| **KEBA KeContact P30/P40** | `keba_charger` | KEBA | `MODBUS` | Port par défaut : 502, ID d'unité : 255 | Puissance active de charge (W, reg 1020), Énergie totale (kWh, reg 1036). | Courant de charge en milliampères (`5004`), autorisation (`5014`) et commutation de phases KeContact S10 (`5050=3`, `5052=0/1`) sur KEBA KeContact P30 séries x/c & P40. | Contrôle Modbus TCP haute précision au milliampère (1 mA) et commutation de phases 1P/3P pour bornes KEBA KeContact P30 et P40. |
| **Mennekes AMTRON (4You / 4Business / ACU / AMEDIO)** | `mennekes_ocpp` | Mennekes | `OCPP` | Port : 8887 | Puissance active (W), Énergie totale (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées. | Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P). | Pilotage OCPP universel des gammes modernes Mennekes ; permet la charge 100 % solaire et la prévention des pointes capacitaires flamandes. |
| **Mennekes AMTRON (Xtra / Premium / HCC3 Modbus)** | `mennekes_modbus` | Mennekes | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active de charge (W), Énergie cumulée (kWh). | Modulation dynamique du courant de charge (A, 6 A à 32 A). | Contrôle Modbus local direct pour bornes Mennekes premium ; élimine toute latence cloud pour un écrêtage instantané des pointes. |
| **Mercedes-Benz Wallbox** | `mercedes_wallbox` | Mercedes-Benz | `OCPP` | Port : 8887 | Puissance active (W), Énergie (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées. | Modulation du courant de charge (A, 6 A à 32 A), Commutation de phases (1P / 3P). | Recharge domestique autonome pour Mercedes-Benz Wallbox ; s'intègre directement dans l'équilibrage dynamique de charge GEMS. |
| **NRGkick (Gen 2)** | `nrgkick_gen2` | NRGkick | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge en temps réel (W), Énergie délivrée (kWh). | Modulation du courant de charge (A, 6 A à 32 A), Commutation de phases (1P / 3P). | Régulation Modbus TCP locale pour chargeurs mobiles/muraux NRGkick ; ajuste automatiquement la consigne de courant selon le surplus solaire. |
| **OCPP Charger (1.6-J / 2.0.1)** | `ocpp_charger` | Générique | `OCPP` | `ws://<EMS-IP>:8887/<ChargePointID>` ou `ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>` | Puissance active (W), Énergie délivrée (kWh), Courants et tensions triphasés (L1–L3), État du connecteur, SoC VE local ISO 15118 (`SoC` / `EVRESSSOC`). | Profil standardisé OCPP 1.6-J & 2.0.1 `SetChargingProfile` (pause 0 A et 6 A à 32 A). | Système central agnostique : prend en charge les bornes OCPP 1.6-J & 2.0.1 (dont RAEDIAN NEX / Gemini Pro, Prodrive Peblar, Alfen Eve, Phoenix Contact CHARX) avec SoC câble local pour la planification SoC cible. |
| **Peblar Borne de Recharge VE (Home / Business / Plus)** | `peblar_charger` | Peblar | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), État CP (`30110`). | Consigne dynamique de courant (A, 6 A à 32 A par pas de 0,1 A), Commutation de phases (1P / 3P). | Régulation locale Modbus TCP pour Prodrive Peblar tout en maintenant la refacturation split-billing ; le SoC VE local ISO 15118 est pris en charge en complément via OCPP 1.6-J / 2.0.1. |
| **Phoenix Contact CHARX SEC-3050 / SEC-3150 Charger** | `phoenix_charger` | Phoenix Contact | `MODBUS` | Port par défaut : 502, ID esclave : 255 / 1 | Puissance de charge (W), Énergie totale de session (kWh), État CP (`1299`), SoC VE local ISO 15118 (`1264`). | Limite de courant de charge Modbus et autorisation sur Phoenix Contact CHARX SEC-3050 / SEC-3150 / EV-CC. | Équilibrage de charge industriel local en Modbus TCP, recharge solaire et lecture locale du SoC VE ISO 15118 sur contrôleurs Phoenix Contact CHARX SEC-3050 / SEC-3150. |
| **Phoenix Contact EV-CC / CHARX SEC-3050 / SEC-3150 (Modbus TCP / ISO 15118)** | `phoenix_contact_evcc` | Phoenix Contact | `MODBUS` | Port par défaut : 502, ID esclave : 255 / 1 | Puissance active de charge (W), Énergie totale (kWh), État CP (`1299`), SoC VE local ISO 15118 (`1264`). | Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P). | Pilotage direct Modbus TCP et lecture native du SoC VE ISO 15118 pour l'écrêtage, le suivi solaire et la planification de départ par SoC cible. |
| **Borne CPO Externe (OCPP 1.6-J)** | `generic_cpo_ocpp` | OCPP Générique | `OCPP` | `ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>` | Puissance active (W), Énergie délivrée (kWh), Courants et tensions triphasés. | Modulation dynamique du courant (A, 6 A à 32 A). | Recharge intelligente locale et arbitrage de charge via proxy OCPP transparent avec les plateformes de facturation CPO externes selon le surplus solaire et les limites du disjoncteur. |
| **Porsche Wallbox / Mobile Charger Connect** | `porsche_wallbox` | Porsche | `OCPP` | Port : 8887 | Puissance active de charge (W), Énergie délivrée (kWh), Courants et tensions triphasés. | Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P). | Connecte directement les bornes Porsche à GEMS sans abonnement et applique strictement les plafonds capacitaires flamands. |
| **RAEDIAN Gemini AC Wallbox** | `raedian_gemini` | RAEDIAN | `MODBUS` | Modbus TCP uniquement (Port : 502, ID esclave : 1 ; FW V1.0.3+) | Puissance active combinée (W), Puissance de charge individuelle Prise 1 & Prise 2 (W), Énergie de session par prise (kWh), Courants et tensions triphasés par prise, état CEI 61851, verrouillage câble & codes d'erreur. | Modulation dynamique du courant global de la borne (0 A à 64 A par pas de 1 A ; <6 A suspend, 6–12 A active 1 prise, >=12 A répartit également sur les deux prises), Démarrage/Arrêt & mode indépendants par prise (Eco / Rapide / Arrêt). | Gestion dynamique avancée double prise : pilote la limite globale de 0 A à 64 A pour une répartition équilibrée, arrête chaque prise indépendamment sans interrompre l'autre et protège les fusibles principaux tout en maximisant l'autoconsommation solaire. |
| **RAEDIAN NEO / NEX AC Wallbox** *(Référence Principale)* | `raedian_charger` | RAEDIAN | `MODBUS` | Modbus TCP (Port : 502) ou RS-485 RTU (9600 8N1 ; ID esclave : 1 ou 2 ; FW V1.3.3+) | Puissance active de charge en temps réel (W), Énergie de session (kWh), Courants de charge triphasés (L1, L2, L3 en A), Tensions de charge triphasées (L1, L2, L3 en V), État CEI 61851, verrouillage câble & codes d'erreur. | Modulation dynamique du courant (6 A à 32 A par pas de 1 A ; <6 A met en pause), Démarrage/Arrêt & pause/reprise automatiques de session. | Intégration phare Modbus TCP/RTU de référence : interroge les tensions, courants triphasés et états CEI 61851 en une seule requête groupée ; la modulation sous la seconde réagit instantanément au surplus solaire et aux pointes capacitaires flamandes. |
| **SMA Borne de Recharge VE (7.4 / 22 / eCharger)** | `sma_evcharger` | SMA | `REST` | Port par défaut : 80 / 443 | Puissance active (W), Énergie cumulée (kWh), Courants triphasés (L1, L2, L3 en A). | Lecture seule (Télémétrie uniquement — la borne SMA Borne de Recharge VE requiert SEMP/SHM2 pour le pilotage actif). | Supervise en temps réel la puissance appelée et l'énergie de session du SMA EV Charger pour le bilan énergétique global du foyer. |
| **Schneider Electric EVlink (Wallbox / Pro AC)** | `schneider_evlink` | Schneider Electric | `OCPP` | Port : 8887 | Puissance active de charge (W), Énergie (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées. | Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P). | Régulation native des consignes OCPP assurant une charge fluide au surplus solaire et la prévention des pointes capacitaires. |
| **Siemens VersiCharge GEN3 Wallbox** | `siemens_versicharge` | Siemens | `OCPP` | Port : 8887, ws://<EMS-IP>:8887/<ChargePointID> | Puissance en temps réel (W), Énergie cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées. | Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P). | Relie la borne Siemens VersiCharge GEN3 à GEMS via OCPP pour exécuter l'écrêtage flamand et le suivi du surplus solaire. |
| **Sigenergy SigenStor EVAC / EVDC Charger** | `sigenergy_evac` | Sigenergy | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge (W), Énergie de session (kWh), Courants et tensions triphasés. | Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P). | Contrôle Modbus direct de la charge VE Sigen en parfaite coordination avec la batterie SigenStor pour absorber l'excédent photovoltaïque. |
| **SmartEVSE v2 / v3 (HTTP / Modbus)** | `smartevse_charger` | SmartEVSE | `MODBUS` | Port par défaut : 80, REST endpoint: /add | Puissance active (W), Énergie totale (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État du signal pilote. | Modulation dynamique du courant (A, 6 A à 32 A via /add?current=X), Commutation de phases (1P / 3P). | Modulation locale des consignes via API REST permettant aux contrôleurs open-source de charger à 100 % au surplus solaire sans compte cloud. |
| **SolarEdge Borne de Recharge VE** | `solaredge_evse` | SolarEdge | `MODBUS` | Port par défaut : 502 / 1502, ID esclave : 1 | Puissance active de charge (W), Énergie cumulée (kWh). | Consigne dynamique de courant (A, 6 A à 32 A). | Synchronise la vitesse de charge avec la production de l'onduleur SolarEdge tout en protégeant le disjoncteur principal du logement. |
| **Veton / Phoenix CharX** | `veton_charger` | Veton | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active de charge (W), Énergie de session (kWh). | Modulation dynamique du courant de charge (A, 6 A à 32 A). | Écriture directe de registres Modbus TCP assurant une charge au surplus solaire fluide et un écrêtage précis sur les bornes architecturales Veton. |
| **Volkswagen / Elli / Skoda / SEAT (ID. Charger Connect / Pro)** | `elli_charger` | Volkswagen / Elli | `OCPP` | Port : 8887, ws://<EMS-IP>:8887/<ChargePointID> | Puissance active de charge (W), Énergie totale de session (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État du câble. | Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P). | Intégration directe au serveur OCPP natif : permet aux bornes ID. Charger du groupe VW de charger au pur surplus solaire et d'éviter les pointes capacitaires sans abonnement cloud constructeur. |
| **Wallbox Pulsar/Commander** | `wallbox_charger` | Wallbox | `CLOUD` | Authentification par identifiants Wallbox Cloud | Puissance active de charge (W), Énergie totale (kWh), État de la borne. | Limite dynamique d'intensité (6–32 A) via API Wallbox `PUT /v2/charger/{id}` et `POST /v3/chargers/{id}/remote-action` (`action: 1` Reprise / `2` Pause). | Modulation de courant vérifiée en boucle fermée et mise en pause/reprise automatique de session pour Wallbox Pulsar Plus, Pulsar Max, Copper SB et Commander 2. |
| **Webasto Next Charger** | `webasto_charger` | Webasto | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active de charge (W, reg 5000), Énergie fournie sur la session (kWh, reg 5002). | Modulation dynamique du courant de charge (A, reg 5004, 6 A à 32 A). | Contrôle Modbus direct : réduit le courant de la borne Webasto en quelques millisecondes pour protéger les fusibles et éviter les pointes capacitaires tout en conservant la facturation professionnelle. |
| **Zaptec Pro/Go** | `zaptec_charger` | Zaptec | `CLOUD` | Authentification OAuth2 Zaptec | Puissance active (W), Énergie cumulée (kWh), État de la session. | API OAuth2 Zaptec `/api/chargers/{id}/update` (`maxChargeCurrent` 0,1 A, `maxChargePhases` 1/3, Go 2 `threeToOnePhaseSwitchCurrent`) et `/sendCommand/506` (Pause) & `507` (Reprise). | Pilotage de précision vérifié pour bornes Zaptec Go, Go 2 et Pro avec décodage énergétique OCMF, pause/reprise et commutation solaire 1P/3P. |
| **go-e Charger Gemini / HOMEfix / PRO** | `goe_charger` | go-e | `REST` | Port par défaut : 80, JSON endpoints: /api/status, /api/set | Puissance de charge (W), Énergie de session (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État d'autorisation. | Modulation du courant en RAM volatile (6 A à 32 A via `/api/set?amx=X` + pause/reprise `frc` — zéro usure flash NVS), commutation de phases (1P / 3P via `/api/set?psm=X`). | API HTTP locale haute vitesse : permet à GEMS de basculer dynamiquement entre monophasé (dès 1,4 kW solaire) et triphasé (jusqu'à 22 kW) et de délester en quelques millisecondes lors de pointes domestiques. |
| **Passerelle Locale EVSE REST Générique** | `generic_rest_evse` | REST Générique | `REST` | Port par défaut : 80, REST endpoint: /api/v1 | Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), État de la borne de recharge. | Modulation dynamique du courant de charge (A, 6 A à 32 A). | Orchestration distribuée multi-bornes et gestion dynamique de charge équilibrant la puissance totale de la flotte par rapport aux limites du raccordement. |
| **Kempower Infrastructure de Charge Rapide** | `kempower_charger` | Kempower | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge en temps réel (W), Énergie de session (kWh), Courants de charge triphasés (L1, L2, L3 en A). | Modulation locale OCPP 1.6-J `SetChargingProfile` puissance/courant avec repli automatique sur le registre Modbus TCP `200` (`0,1 A`). | Gestion dynamique vérifiée de charge rapide tertiaire et de flotte pour bornes Kempower Satellite et Station. |
| **MyEnergi Zappi Borne de Recharge VE** | `myenergi_zappi` | MyEnergi | `REST` | Port par défaut : 80, Endpoint: /cgi-jstatus | Puissance de charge en temps réel (W), Énergie ajoutée durant la session (kWh), État de charge, mode (Fast, Eco, Eco+). | Commandes CGI HTTP Digest authentifiées (`/cgi-zappi-mode-Z{sno}-{mode}-...`) avec suivi de redirection ASN, basculant dynamiquement entre les modes Stop, Eco+, Eco et Fast. | Pilotage local/hub vérifié pour bornes myenergi Zappi v2/v2.1 avec télémétrie triphasée complète, lecture du mode de phase et modulation active de session. |
| **SolaX Borne de Recharge VE Intelligente** | `solax_evcharger` | SolaX | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants de phase (L1, L2, L3 en A). | Courant max. SolaX X1/X3-EVC (`0x0628` par pas de `0,01 A`), mode distant (`0x060D=1`), Arrêt/Marche (`0x0627`) et commutation monophasé / triphasé (`0xA105`). | Contrôle local Modbus TCP/RTU vérifié en boucle fermée pour bornes SolaX Smart EV Charger avec suivi solaire précis à 10 mA et commutation de contacteur 1P/3P. |
| **Teltonika TeltoCharge** | `teltonika_teltocharge` | Teltonika Energy | `OCPP` | Port : 8887, ws://<EMS-IP>:8887/<ChargePointID> | Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions (V). | Modulation dynamique du courant de charge (A, 6 A à 32 A via SetChargingProfile). | Intégration OCPP native pour installations résidentielles européennes ; optimise la recharge face aux pointes capacitaires flamandes et aux tarifs spot EPEX. |
| **Volt Time Source Borne de Recharge VE** | `volttime_source` | Volt Time | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants de phase (L1, L2, L3 en A). | Limite d'intensité dynamique & pause/reprise via API v3 Volt Time / Plugchoice avec repli sur registre Modbus TCP local `1020`. | Équilibrage dynamique actif vérifié et modulation au surplus solaire pour bornes VE Volt Time Source et Plugchoice. |
| **Wallbox Pulsar Plus / Commander (OCPP)** | `wallbox_ocpp` | Wallbox | `OCPP` | Port : 8887, ws://<EMS-IP>:8887/<ChargePointID> | Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions (V). | Modulation dynamique du courant de charge (A, 6 A à 32 A via SetChargingProfile). | Intégration OCPP locale directe sans cloud pour matériel Wallbox ; supprime toute dépendance et latence cloud pour une automatisation résidentielle réactive. |
| **cFos Power Brain Wallbox / Solar** | `cfos_powerbrain` | cFos | `MODBUS` | Port par défaut : 4701, EVSE ID d'unité : 1, Registres Holding `8058`–`8094` | Puissance de charge en temps réel (W), Énergie prélevée cumulée (kWh), Courants de charge triphasés (0.1 A), État du relais de phases actif. | Limite de courant de charge à 0,1 A (`8093`), autorisation de charge (`8094`) et commutation de contacteur monophasé / triphasé (`8087`). | Suivi haute précision du surplus solaire au dixième d'ampère (0,1 A), protection du disjoncteur principal et commutation automatique de contacteur 1P/3P. |
| **FoxESS Borne de Recharge VE A7300 / A011K / A022K** | `foxess_evcharger` | FoxESS | `MODBUS` | Port par défaut : 502, ID d'unité : 1, Holding `0x1003`–`0x1017` & `0x3002` | Puissance de charge (W), Énergie cumulée (kWh), Courants triphasés (A), Tensions triphasées (V), État de la borne. | Limite de puissance par pas de 0,1 kW (`0x3002` : plage monophasée `1,4–4,1 kW`, plage triphasée `4,2–22,0 kW`, `0` Pause) & commutation auto de phases (`0x300A`). | Complément idéal des onduleurs hybrides FoxESS offrant une modulation fine du surplus solaire et une commutation automatique 1P/3P. |
| **Heidelberg Energy Control / Amperfied connect.solar** | `heidelberg_ampere` | Amperfied (Heidelberg) | `MODBUS` | Port : 502, ID d'unité : 255 | Puissance active de charge (W), Énergie totale (kWh), Courants triphasés (0.1 A), Tensions triphasées (V), État véhicule CEI, nombre de phases actives. | Limite de courant de charge à 0,1 A (Holding `261`), gestion veille/verrouillage (`258`–`259`) et commutation monophasé / triphasé (`501` sur `connect.solar`). | Modulation de courant à 0,1 A sous la seconde pour l'écrêtage capacitaire flamand et la recharge solaire fluide 1P/3P. |
| **openWB Pro / openWB series2 (HTTP & Modbus)** | `openwb_pro` | openWB | `MODBUS` | `/connect.php` | Puissance de charge en temps réel (W), Énergie prélevée (kWh), Courants triphasés (A), Tensions triphasées (V), État branchement & charge, phases actives. | Limite dynamique de courant à 0,1 A / 0,01 A (`ampere` / Holding `10171`) et commutation automatique de contacteur monophasé / triphasé (`phasetarget` / `10180`). | Suivi ultra-fin du surplus solaire (10–100 mA) et commutation matérielle de phases 1P/3P sans aucune dépendance au cloud. |
| **Sungrow AC011E-01 / AC22E-01 Borne de Recharge VE** | `sungrow_evcharger` | Sungrow | `MODBUS` | Port par défaut : 502, ID d'unité par défaut : 248, Input `21269`–`21316` & Holding `21202`–`21211` | Puissance active de charge (W), Énergie cumulée (kWh), Courants triphasés (0.1 A), Tensions triphasées (0.1 V), État de commutation de phases. | Limite de courant de sortie à 0,1 A (`21202`), commande Marche/Arrêt (`21211`) et commutation monophasé / triphasé (`21203`). | Partenaire Modbus local direct des installations Sungrow SH/SG avec régulation du surplus à 0,1 A et commutation 1P/3P. |
| **Tinkerforge WARP Charger 2 / 3 (Smart & Pro)** | `warp_charger` | Tinkerforge | `REST` | `/evse/state`, `/meter/values`, `/evse/external_current`, `/power_manager/external_control` | Puissance active de charge (W), Compteur d'énergie absolue (kWh), Courants triphasés (A), Tensions triphasées (V), État CEI 61851, état du contacteur 1P/3P. | Limite externe de courant à résolution 1 mA (`6000–32000 mA`, `0` Pause) et commutation de contacteur monophasé / triphasé WARP3 (`phases_wanted`). | Intégration industrielle à interface ouverte offrant un suivi solaire précis à 1 mA et un pilotage automatisé des contacteurs 1P/3P. |
| **Vestel EVC04 Home Smart / Mobility** | `vestel_evc04` | Vestel | `MODBUS` | Port par défaut : 502, ID d'unité par défaut : 255, Lifebit Watchdog `6000=1` | Puissance active totale (W), Énergie cumulée (kWh), Courants triphasés (mA), Tensions triphasées (V), État de la borne & du câble. | Limite dynamique de courant de charge (`5004`, `0` ou `6–32 A`), chien de garde fail-safe (`6000`) et commutation monophasé / triphasé (`405`). | Équilibrage de charge local fiable en Modbus TCP, protection du disjoncteur principal et commutation solaire 1P/3P pour bornes Vestel EVC04. |
| **Hardy Barth cPµ1 / cPµ2 (Salia / eCB1) Wallbox** | `hardy_barth_charger` | Hardy Barth | `REST` | Port par défaut : 80, `/api/v1/chargecontrols/1` & `/api/secc` | Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants de charge triphasés (`L1, L2, L3` en A) & Voltages (`L1, L2, L3` en V). | Limite dynamique locale REST de courant (`PUT /api/v1/chargecontrols/1/mode` avec `manualmodeamp=6..32 A` ou `mode=stop` ; repli Salia `PUT /api/secc` `grid_current_limit`). | Modulation locale du courant 100 % sans cloud pour bornes Hardy Barth Salia et eCB1 : adapte la vitesse de charge VE au surplus solaire et déleste lors des pointes disjoncteur ou capacitaires. |
| **Borne VE Modbus Personnalisée (Profil Registres UI)** | `custom_modbus_charger` | Custom Modbus | `MODBUS` | Port configurable / Bus RS485 | Puissance de charge (W), Énergie de session (kWh), État prise, Courants & tensions 3P mappés via l'UI. | Limite dynamique optionnelle de courant (`ev_max_current_a`), Watchdog et repli sécurisé. | Éditeur UI certifié de profils registres pour bornes de recharge VE AC et contrôleurs Modbus hors catalogue. |
| **Ratio io6 / iO6 Pro MID / Solar (OCPP 1.6-J)** | `ratio_io6_charger` | Ratio Electric | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`) | Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V) | Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile) | Intégration OCPP 1.6-J strictement locale (sans cloud) via le hub WebSocket intégré à GEMS pour la charge sur surplus solaire, le délestage dynamique et l'écrêtage de puissance. |
| **EVChargeKing / ETAPpro AC EV Charger (OCPP 1.6-J)** | `evchargeking_charger` | EVChargeKing | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`) | Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V) | Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile) | Intégration OCPP 1.6-J strictement locale (sans cloud) via le hub WebSocket intégré à GEMS pour la charge sur surplus solaire, le délestage dynamique et l'écrêtage de puissance. |
| **Smappee EV Line (Local OCPP 1.6-J Pass-Through)** | `smappee_charger` | Smappee | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`, local CSMS allowlisting required) | Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V) | Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile) | Intégration expérimentale OCPP 1.6-J strictement locale en pass-through (zéro polling cloud). Nécessite l'autorisation (allowlisting) de l'URL CSMS locale sur les bornes Smappee verrouillées. |
| **Wallbox Supernova DC Fast Charger (OCPP 1.6-J)** | `wallbox_supernova` | Wallbox | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`) | Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V) | Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile) | Intégration OCPP 1.6-J strictement locale (sans cloud) via le hub WebSocket intégré à GEMS pour la charge sur surplus solaire, le délestage dynamique et l'écrêtage de puissance. |
| **Zerova (Phihong) DS / DQ / DZ DC Fast Charger (OCPP 1.6-J)** | `zerova_dc_charger` | Zerova | `OCPP` | Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`) | Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V) | Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile) | Intégration OCPP 1.6-J strictement locale (sans cloud) via le hub WebSocket intégré à GEMS pour la charge sur surplus solaire, le délestage dynamique et l'écrêtage de puissance. |
| **Smappee Genius Flex EV Line (Modbus TCP Local)** | `smappee_genius_flex` | Smappee | `MODBUS` | Modbus TCP Port par défaut 5020 (configurable ; ID d'unité `1..N` par connecteur, `FLOAT32` Big-Endian) | Type de connecteur (`30` AC/DC), Courant AC / Puissance DC max. (`32`/`34`), Puissance active (`107` W), Courants L1–L3 (`109`/`111`/`113` A), Énergie totale (`123` Wh), Phases AC actives (`261`) et SoC EV DC (`260` %). | Consigne courant AC (`257` `FLOAT32 BE` via FC16, `6..max A`) et pause/reprise (`255`) ; consigne puissance DC (`259` U16 kW) et arrêt/marche (`256`). | Gestion locale du surplus solaire et de la charge dynamique sur bornes Smappee AC et DC EV Line sans limite API cloud ni liste blanche OCPP (`expérimental`, en attente de validation terrain). |
| **Spelsberg Wallbox Smart Pro (Modbus TCP / ISO 15118)** | `spelsberg_charger` | Spelsberg | `MODBUS` | Modbus TCP Port 502 (ID d'unité par défaut : 1, Registres Holding `U32` Big-Endian `133`–`1000`) | Courant matériel max. (`133` A), Version firmware (`153`–`155`), Courants L1–L3 (`212`/`214`/`216` mA), Énergie totale (`218` Wh), Puissance totale (`220` W), Tensions L1–L3 (`222`/`224`/`226` V) et SoC EV local ISO 15118 (`730` % si `740 = 1`). | Limite de courant HEMS (`1000` U16, ampères entiers : `0` arrête la charge, `6..max A` module le courant ; arrondi inférieur pour la protection disjoncteur). | Pilotage local Modbus TCP avec filtrage `0xFFFFFFFF`, lecture firmware et télémétrie SoC câble ISO 15118 (`expérimental`, en attente de validation terrain). |
| **PCE EV11.3 Wallbox (Modbus TCP)** | `pce_ev11_charger` | PCE | `MODBUS` | Modbus TCP Port 502 (ID d'unité par défaut : 1, Registres Holding PDU base 0 `100`–`106` & `200`–`203`) | État de charge IEC 61851 (`100`), État relais phases (`101`), Drapeau DIP commutation (`103`), Courant pilote appliqué (`104` mA + bit 15 3P), Énergie session (`106`, `1000 imp = 1 kWh`) et puissance estimée en état C2. | Consigne courant & phase (`200` : `0` pause, `6000`–`16000` mA 1P, `0x8000 | mA` = `38768`–`48768` 3P) plus heartbeat tournant automatique (`203`, renouvelé toutes les 20 s pour le watchdog 60 s). | Modulation locale du surplus solaire 1P/3P (si le DIP autoswitch est activé) avec maintien continu du watchdog heartbeat (`expérimental`, en attente de validation terrain). |
| **Victron EV Charging Station (EVCS / NS Modbus TCP)** | `victron_evcs` | Victron | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1) | Per-phase & total charging power (W), charging status, actual current (A), cumulative energy (kWh), active phase mode. | Manual charge start/stop (`5010`), dynamic current setpoint (`5016`, 6–32A), and 1P/3P phase switching (`5055`). | Full local solar-surplus charging, 1P/3P phase switching, and peak-shaving modulation for Victron EVCS stations. (`expérimental`) |
| **Schneider Electric EVlink Pro AC (Modbus TCP)** | `schneider_evlink_modbus` | Schneider Electric | `MODBUS` | Modbus TCP Port 502 (Unit ID: 255) | EV connection state, 3-phase Float32 currents & voltages, total active power (W), and session energy (kWh). | Dynamic current setpoint (`4004`, 6–32A), suspend/restart command (`4001`), and automatic watchdog lifebit (`4000`). | Reliable local Modbus TCP load balancing and peak shaving for commercial Schneider EVlink Pro AC wallboxes. (`expérimental`) |
| **Siemens VersiCharge Gen 3 (Modbus RTU / TCP)** | `siemens_versicharge_modbus` | Siemens | `MODBUS` | Modbus RTU 38400 8E1 or TCP Port 502 (Unit ID: 2) | Charger phase configuration (`1642`), 3-phase currents & voltages (`1647`–`1653`), and charging power sum (`1665` W). | Maximum charging current sum setpoint (`1633` A, automatically scaled across active phases). | Local Modbus load management and grid fuse protection for Siemens VersiCharge Gen 3 chargers. (`expérimental`) |
| **DEFA Power EV Charger (Modbus TCP)** | `defa_power_charger` | DEFA | `MODBUS` | Modbus TCP Port 502 (Unit ID: 255) | 3-phase currents (`mA`), CP status (`A`–`F`), and active charging power (`mW`). | High-resolution eMS current limit (`2000`, `UInt32 mA`) and automatic keepalive register (`2008`). | Local Modbus TCP solar-surplus and peak-shaving control for DEFA Power installations. (`expérimental`) |
| **VOOL EV Charger (Modbus TCP)** | `vool_charger` | VOOL | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1) | Charger state, active phase bitmask, 3-phase currents & voltages, active power (W), and cumulative energy (kWh). | Start/stop command (`500`), high-resolution current limit (`501`, `0.01 A`), and 1P/3P bitmask phase switching (`502`). | Dynamic solar-divert charging with automatic 1-phase/3-phase switching and main-breaker protection. (`expérimental`) |
| **Compleo SOLO / DUO EV Charger (Modbus TCP)** | `compleo_solo_charger` | Compleo | `MODBUS` | Modbus TCP Port 502 (Unit ID: 255, Bay 1–2) | Per-connector status, active power (`100 W`), 3-phase currents & voltages, charged energy (`0.1 kWh`), and RFID tag. | Per-connector maximum power setpoint (`base+0` in `100 W` steps). | Local commercial fleet load balancing and peak shaving for Compleo SOLO and DUO charge points. (`expérimental`) |
| **DaheimLaden Smart / Touch / PRO EV Charger (Modbus TCP)** | `daheimladen_charger` | DaheimLaden | `MODBUS` | Modbus TCP Port 502 (Unit ID: 255) | Charging state, 3-phase currents & voltages, total power (W), cumulative meter energy (`0.1 kWh`), and active phase status. | Current limit (`91`, `0.1 A`), start/stop command (`95`), and 1P/3P phase switching (`186` on PRO models). | Local solar-surplus modulation, 1P/3P switching, and capacity-peak protection for DaheimLaden wallboxes. (`expérimental`) |
| **KATHREIN KWB-AC40 / KWB-AC60 EV Charger (Modbus TCP)** | `kathrein_charger` | KATHREIN | `MODBUS` | Modbus TCP Port 502 (Unit ID: 0 or 1) | Float32 3-phase voltages & currents, active power (W), cumulative energy (kWh), CP state (`99`), and relay matrix (`100`). | EMS enable (`160` = `0x8000`), 1P/3P relay matrix (`161`), and charging current setpoint (`162`, `mA`). | Local EMS Modbus control with dynamic 1P/3P relay switching and grid fuse protection for KATHREIN AC wallboxes. (`expérimental`) |
| **Borne VE EEBUS (SHIP/SPINE — OPEV / OSCEV / EVCEM / EVSOC)** | `eebus_evse` | EEBUS | `EEBUS` | Port TLS `4712` (SHIP 1.0.1 / SPINE 1.3.0, mDNS) | Puissance de charge active (W), courants par phase (A), énergie de session cumulée (kWh), état de connexion et SOC véhicule (`EVSOC` %). | Limites anti-surcharge `CEM OPEV` (A/W) et consignes d'autoconsommation solaire `OSCEV`. | Pilotage local normalisé EEBUS pour charge sur surplus solaire, protection disjoncteur et conformité §14a EnWG. |

### Tableau Récapitulatif : Compteurs Intelligents & Analyseurs de Réseau (52 Appareils)

| Nom de l'Appareil | Identifiant | Marque | Protocole | Port / Bus par Défaut | Données Lues | Consignes Pilotées | Rôle d'Automatisation GEMS |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ABB A43 / A44 / B23 / B24 Meter** | `abb_meter` | ABB | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active réseau prélevée/injectée (W), Énergie active totale prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Fréquence (Hz). | Télémétrie réseau en lecture seule. | Mesure haute précision au point de raccordement ; fournit en continu les courants triphasés au moteur d'équilibrage par phase GEMS pour protéger les fusibles principaux et piloter le calcul quart-horaire flamand. |
| **Acrel ADW300 Meter** | `acrel_adw300` | Acrel | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active totale (W), Énergie prélevée/injectée (kWh), Puissance active par phase (W), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Surveille le raccordement principal ou les tableaux divisionnaires ; informe GEMS des charges exactes par phase pour moduler les bornes VE et protéger les disjoncteurs. |
| **B+GE-TECH WS100 / DS100 Meter** | `bgetech_ws100` | B+GE-TECH | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance prélevée/injectée en temps réel (W), Énergie active totale (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Mesure directe en tête d'installation ; fournit la puissance temps réel pour le suivi solaire VE en boucle fermée et l'écrêtage capacitaire flamand. |
| **Carlo Gavazzi EM112 / EM340 / EM540** | `carlogavazzi_em340` | Carlo Gavazzi | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active nette (W), kWh totaux prélevés/injectés, Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Compteur de tête ultra-rapide sous la seconde (notamment l'EM540) ; essentiel au délestage réactif instantané des bornes VE lors des pointes domestiques pour protéger le disjoncteur principal. |
| **Carlo Gavazzi EM24 (RS485/Ethernet)** | `carlogavazzi_em24` | Carlo Gavazzi | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active totale (W, signée : + prélèvement, - injection), Registres d'énergie cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Compteur de référence dans les installations solaires et VE professionnelles ; fournit une télémétrie déterministe à la seconde pour l'écrêtage et le DLB GEMS. |
| **ESPHome DSMR / DLMS Compteur Intelligent** | `esphome_meter` | ESPHome | `REST` | Port par défaut : 80, Endpoint: /sensor/grid_power ou /text_sensor/dsmr | Puissance réseau en temps réel (W), Énergie totale prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Consommation de gaz (m³). | Télémétrie REST en lecture seule. | Intègre les lecteurs P1 open-hardware dans GEMS et transmet les télégrammes numériques complets en Wi-Fi sans aucune dépendance cloud. |
| **Eastron SDM120 / SDM220 / SDM230 (Compteur Monophasé)** | `eastron_sdm120_230` | Eastron | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active (W), Énergie totale prélevée/injectée (kWh), Courant de phase (A), Tension de ligne (V), Facteur de puissance (cos φ). | Télémétrie en lecture seule. | Surveille les raccordements monophasés, les circuits dédiés de pompes à chaleur ou les onduleurs PV monophasés au sein de l'analyse de charge GEMS. |
| **Eastron SDM630 Compteur Triphasé** | `eastron_sdm630` | Eastron | `MODBUS` | Port par défaut : 502, ID esclave : 1, Débit : 9600 | Puissance active totale nette (W, reg 0x0034), Énergie totale prélevée/injectée (kWh), Courants individuels par phase (L1, L2, L3 en A, reg 0x0006), Tensions individuelles par phase (L1, L2, L3 en V, reg 0x0000). | Télémétrie réseau en lecture seule. | Compteur triphasé largement déployé ; fournit la télémétrie fondamentale pour la gestion du tarif capacitaire flamand, le suivi du déséquilibre de phases et le routage solaire. |
| **Eastron SDM72D / SMART X96 Compteur Triphasé** | `eastron_sdm72_x96` | Eastron | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active totale (W), Énergie active prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Comptage compact sur rail DIN ; alimente la boucle de régulation GEMS en mesures temps réel pour moduler les bornes et générer les rapports énergétiques. |
| **Eltako DSZ15DZMOD / DSZ16 Meter** | `eltako_meter` | Eltako | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active (W), Énergie prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Sous-comptage allemand de précision ; fournit en temps réel les courants de phase et les flux prélèvement/injection pour la protection anti-surcharge GEMS. |
| **Finder 7M.24 / 7M.38 Meter** | `finder_7m` | Finder | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active (W), Énergie active prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Comptage fiable certifié MID ; transmet les grandeurs électriques en direct à GEMS pour la régulation dynamique du courant en boucle fermée. |
| **HomeWizard Meter** | `homewizard_meter` | HomeWizard | `REST` | Port par défaut : 80, JSON Endpoint: /api/v1/data | Puissance active réseau (W), Énergie totale prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Consommation du compteur de gaz couplé (m³). | API REST locale en lecture seule. | Lecteur P1 Wi-Fi prêt à l'emploi : permet à GEMS d'interroger les télégrammes du compteur numérique toutes les 1 à 2 secondes sans câblage, avec suivi complet des pointes capacitaires. |
| **Homey Energy Dongle (P1)** | `homey_p1` | Homey | `NETWORK` | Port par défaut : 80 | Puissance active réseau (W), Énergie totale prélevée/injectée (kWh), Courants et tensions triphasés. | Télémétrie en lecture seule. | Capte les diffusions télémétriques locales des dongles P1 Homey et affiche en direct les flux réseau du foyer sur le tableau de bord GEMS. |
| **Inepro PRO380-MOD / PRO1-MOD Meter** | `inepro_pro380` | Inepro | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active totale (W), Registres kWh prélevés/injectés, Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Compteur sur rail DIN haute précision ; fournit les courants triphasés pour l'équilibrage dynamique de charge et la protection disjoncteur GEMS. |
| **Lovato DMG610 Compteur Triphasé** | `lovato_dmg610` | Lovato | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active totale (W), Énergie prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Analyseur réseau de classe industrielle ; fournit des mesures électriques rapides pour protéger les arrivées principales contre toute surcharge. |
| **Loxone Miniserver** | `loxone_miniserver` | Loxone | `REST` | Port par défaut : 80 / 443, Endpoints: /jdev/sfs/getstatus | Puissance domestique agrégée (W), puissances des sous-compteurs (W), Compteurs d'énergie totale (kWh). | Télémétrie REST en lecture seule. | Relie les installations domotiques Loxone Miniserver à GEMS, permettant d'utiliser les mesures compteur Loxone comme référence réseau principale. |
| **Niko Home Control (NHC II)** | `niko_nhc` | Niko | `REST` | Port par défaut : 8884 ou 80, JSON Endpoint: /hobby/v1/devices | Puissance réseau prélevée/injectée en temps réel (W), Puissance consommée par sous-circuit (W), Énergie cumulée (kWh). | API locale en lecture seule. | Intégration transparente avec les installations belges Niko Home Control II ; lit localement les pinces ampèremétriques pour piloter l'écrêtage GEMS. |
| **P1 Compteur Intelligent (Network/TCP)** | `p1_network` | Générique | `NETWORK` | Port par défaut : 23, 8088, ou 8260, Télégrammes DSMR bruts | Puissance active en temps réel (+ prélèvement / - injection en Watts, OBIS 1.7.0 & 2.7.0), énergie cumulée tarifs 1 & 2 (kWh, OBIS 1.8.1/2 & 2.8.1/2), Courants triphasés (L1, L2, L3 en A, OBIS 31.7.0, 51.7.0, 71.7.0), Tensions triphasées (L1, L2, L3 en V, OBIS 32.7.0, 52.7.0, 72.7.0), Registre flamand de pointe quart-horaire (17 min) (W, OBIS 1.6.0), Consommation de gaz (m³, OBIS 0-1:24.2.1). | Flux de télégrammes numériques en lecture seule. | Interface réseau principale pour compteurs P1 distants sur LAN : décode les télégrammes officiels Fluvius/ORES/RESA (Belgique) et DSMR 4.x/5.x (Pays-Bas) pour alimenter le moteur prédictif capacitaire et le plafond adaptatif. |
| **P1 Compteur Intelligent (USB/Serial)** | `p1_serial` | Générique | `SERIAL` | /dev/ttyUSB0 ou /dev/ttyAMA0, Débit : 115200 pour DSMR 4/5, 9600 pour DSMR 2/3 | Puissance active en temps réel (W, OBIS 1.7.0/2.7.0), énergie prélevée/injectée tarifs 1/2 (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Pointe quart-horaire maximale belge (W, OBIS 1.6.0), Volume du compteur de gaz (m³). | Flux de télégrammes numériques en lecture seule. | Liaison matérielle directe sans latence avec les compteurs communicants belges et néerlandais ; fournit chaque seconde des télégrammes validés par CRC pour le délestage VE sous la seconde et l'écrêtage capacitaire. |
| **SMA Compteur d'Énergie 2.0 / Data Manager M (Modbus TCP)** | `sma_energymeter` | SMA | `MODBUS` | Port par défaut : 502, ID esclave : 2 ou 126 | Puissance active réseau prélevée/injectée (W), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Pilotage du bridage de puissance active (commande des onduleurs SMA via Data Manager). | Mesure la puissance au point de raccordement et agit comme passerelle ; informe GEMS du bilan net et transmet les consignes de bridage solaire aux onduleurs SMA. |
| **Schneider Electric Acti9 iEM3000 / PM3200 Series** | `schneider_iem3000` | Schneider Electric | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active totale (W), Énergie active prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Comptage résidentiel et tertiaire de précision ; fournit une télémétrie déterministe des courants de phase pour protéger les tableaux électriques. |
| **Shelly 3EM (Gen 1 Compteur Triphasé)** | `shelly_3em` | Shelly | `REST` | Port par défaut : 80, JSON Endpoint: /status | Puissance active totale (W), Puissance par phase (W), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Énergie cumulée injectée/consommée (kWh). | Sortie contacteur 10 A intégrée (Activation / Désactivation via /relay/0?turn=on). | Lit à haute fréquence les pinces ampèremétriques triphasées en Wi-Fi ; le contacteur intégré peut enclencher des charges thermiques ou délester des équipements non prioritaires lors des pointes. |
| **Shelly Pro 3EM / Gen3 3EM-63T (Compteur Triphasé)** | `shelly_pro_3em` | Shelly | `REST` | Port par défaut : 80, JSON Endpoint: /rpc/EM.GetStatus | Puissance active nette sur les trois phases (W), Puissance active par phase (W), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Compteurs d'énergie 4 quadrants (kWh). | Sortie relais auxiliaire intégrée (Activation / Désactivation via /rpc/Switch.Set). | Compteur rail DIN Ethernet haute fiabilité : fournit une télémétrie de phase instantanée pour le délestage VE sous la seconde, tandis que sa sortie relais auxiliaire pilote le boost PAC ou l'eau chaude sanitaire. |
| **Siemens SENTRON (PAC2200 / 7KT1665 Meter)** | `siemens_pac2200` | Siemens | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active totale (W), Énergie prélevée/injectée cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Comptage industriel haut de gamme ; surveille la capacité de raccordement et alimente GEMS pour le délestage actif et le calcul des économies. |
| **Socomec COUNTIS E24/E34/E44 / DIRIS A-40** | `socomec_meter` | Socomec | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active totale (W), Énergie active prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Comptage triphasé précis pour sites résidentiels et tertiaires ; renseigne GEMS sur la répartition par phase afin d'équilibrer la charge VE et protéger les fusibles. |
| **WAGO 879 Series (879-3000 / 879-3020 / 879-3040)** | `wago_879` | WAGO | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active (W), Énergie active totale (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V). | Télémétrie réseau en lecture seule. | Compteur rail DIN de précision ; transmet tensions et courants triphasés à GEMS pour la protection temps réel des fusibles, le calcul du surplus solaire et la visualisation PowerFlow. |
| **Accuenergy AcuRev / Acuvim Series Meter** | `accuenergy_meter` | Accuenergy | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active nette réseau en temps réel (W), Énergie totale (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V). | Autonome / Télémétrie réseau en lecture seule. | Surveillance triphasée haute précision du point de livraison et équilibrage de charge par phase pour sites tertiaires et résidentiels. |
| **Algodue UPM209 / UPM309 Series Meter** | `algodue_meter` | Algodue | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active nette réseau en temps réel (W), Énergie totale (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V). | Autonome / Télémétrie réseau en lecture seule. | Mesure continue des échanges réseau, suivi du facteur de puissance et protection contre la surcharge du disjoncteur principal. |
| **Chint DTSU666 / DTSU666-H Compteur Triphasé** | `chint_dtsu666` | Chint | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance active nette réseau en temps réel (W), Énergie totale prélevée & injectée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V). | Autonome / Télémétrie réseau en lecture seule. | Intégration standard de compteur réseau bidirectionnel triphasé ; pilote le calcul du surplus photovoltaïque et la modulation des bornes VE. |
| **Hager ECM / ECR / ECP Compteur d'Énergie** | `hager_meter` | Hager | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V). | Autonome / Télémétrie réseau en lecture seule. | Surveillance sur rail DIN du tableau résidentiel fournissant une télémétrie de phase sous la seconde à la protection anti-surcharge GEMS. |
| **Janitza UMG Series Analyseur de Réseau** | `janitza_umg` | Janitza | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions composées/simples (V), Fréquence (Hz). | Autonome / Télémétrie réseau en lecture seule. | Intégration d'analyseur de réseau industriel haute précision capturant à haute fréquence les flux électriques et les déséquilibres de phases. |
| **Kamstrup Compteur d'Énergie (Modbus Gateway)** | `kamstrup_meter` | Kamstrup | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V). | Autonome / Télémétrie réseau en lecture seule. | Intègre les compteurs électriques et thermiques de chauffage urbain dans la supervision énergétique globale GEMS. |
| **Landis+Gyr Compteur Industriel de Réseau** | `landisgyr_meter` | Landis+Gyr | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance nette réseau en temps réel (W), Énergie totale prélevée & injectée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V). | Autonome / Télémétrie réseau en lecture seule. | Surveille les points de raccordement tertiaires et industriels de forte puissance afin de garantir le respect des plafonds d'écrêtage. |
| **Phoenix Contact EMpro Compteur d'Énergie** | `phoenix_empro` | Phoenix Contact | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V). | Autonome / Télémétrie réseau en lecture seule. | Transmet en temps réel les mesures triphasées en tête d'installation à GEMS pour un suivi instantané du surplus solaire. |
| **Weidmüller Compteur d'Énergie (500 / 600 / 700)** | `weidmuller_meter` | Weidmüller | `MODBUS` | Port par défaut : 502, ID esclave : 1 | Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V). | Autonome / Télémétrie réseau en lecture seule. | Supervision énergétique de classe industrielle pour bâtiments tertiaires et tableaux divisionnaires multi-départs. |
| **YouLess LS120 Compteur à Impulsions & P1** | `youless_ls120` | YouLess | `REST` | Port par défaut : 80, Endpoint: /a?f=j | Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh). | Autonome / Télémétrie réseau en lecture seule. | Se connecte sur le réseau local aux ports P1 des compteurs numériques ou par lecteur optique aux compteurs électromécaniques sans abonnement cloud. |
| **Fronius Compteur Intelligent IP / Solar API v1** | `fronius_smartmeter_ip` | Fronius | `HTTP` | `GET /solar_api/v1/GetMeterRealtimeData.cgi?Scope=Device&DeviceId=0` | Puissance nette réseau signée (W), Énergie totale prélevée & injectée (kWh), Courants signés par phase (L1, L2, L3 en A), Tensions de phase (V). | Autonome / Lecture seule | Comptage réseau HTTP local sans câblage additionnel pour écosystèmes Fronius, fournissant les courants signés par phase pour la protection fusibles et l'écrêtage. |
| **Huawei EMMA-A02 / DTSU666-H Capteur de Puissance Intelligent** | `huawei_emma` | Huawei | `MODBUS` | Port : 502, Holding `31633`–`31666` sur EMMA-A02 & `2102`–`2175` Float32 sur DTSU666-H | Puissance signée au point de raccordement (W), Énergie totale prélevée & injectée (kWh), Courants triphasés signés (A), Tensions triphasées (V). | Autonome / Lecture seule | Télémétrie haute vitesse au point de raccordement pour sites Huawei SUN2000 & LUNA2000 équipés d'EMMA-A02 ou de capteurs RS485 dédiés. |
| **KOSTAL Compteur d'Énergie Intelligent (KSEM G1 / G2)** | `kostal_ksem` | KOSTAL | `MODBUS` | Port par défaut : 502, ID d'unité par défaut : 71, Registres Holding `0`–`143` & `512`–`519` | Puissance active prélevée & injectée (0.1 W), Énergie totale prélevée & injectée (0.1 Wh -> kWh), Courants directionnels par phase (A) & tensions (V). | Autonome / Lecture seule | Mesure réseau rail DIN Ethernet sous la seconde avec courants directionnels par phase pour l'équilibrage DLB et l'écrêtage capacitaire. |
| **Tasmota SML / OBIS Lecteur Optique Infrarouge & EcoTracker** | `tasmota_sml` | Tasmota | `REST` | `/cm?cmnd=Status%208` StatusSNS & EcoTracker `/v1/json` | Puissance nette réseau en temps réel (W), Compteurs d'énergie totale prélevée & injectée (kWh), Courants de phase (A) & Tensions (V). | Autonome / Lecture seule | Lecture optique infrarouge sans cloud pour compteurs numériques européens dépourvus de port RJ12 P1. |
| **Compteur Intelligent Modbus Personnalisé (Profil Registres UI)** | `custom_modbus_meter` | Custom Modbus | `MODBUS` | Port configurable / Bus RS485 | Puissance nette réseau / PV (W), Énergie prélevée & injectée (kWh), Courants & tensions par phase mappés via l'UI. | Autonome / Lecture seule | Éditeur UI certifié de profils registres pour compteurs réseau principaux et sous-compteurs PV Modbus. |
| **Compteur Intelligent Allemand (Tête Optique IR SML / D0 mME / iMSys)** | `sml_usb_ir` | Volkszähler / Weidmann / Hichi / Iskra / EMH / Landis+Gyr / Holley / EasyMeter | `SERIAL` | `/dev/ttyUSB0`, 9600 8N1 | Puissance nette réseau (`16.7.0` W), Index prélèvement & injection (`1.8.0`, `2.8.0` kWh), Puissances/courants par phase (`36.7.0`/`56.7.0`/`76.7.0`), Tensions (`32.7.0`/`52.7.0`/`72.7.0` V). | Autonome / Lecture seule | Lecture optique USB directe SML (`1b1b1b1b`) & CEI 62056-21 D0 pour compteurs allemands mME/iMSys assurant la compensation PV §14a EnWG et l'équilibrage VDE-AR-N 4105. |
| **Compteur Enedis Linky TIC (USB Série)** | `linky_tic_serial` | Enedis Linky (Mode Historique 1200 7E1 & Mode Standard 9600 7E1) | `SERIAL` | `/dev/ttyUSB0`, 9600 7E1 | Puissance réseau (`SINSTS`/`SINSTI`/`PAPP`), Énergie soutirée/injectée (`EAST`/`EAIT`/`BBRH*` kWh), Courants/tensions par phase, Couleurs EDF Tempo en direct (`PTEC`/`DEMAIN`/`STGE`). | Autonome / Lecture seule | Lecture USB TIC directe avec validation checksum Enedis et décodage temps réel des jours Tempo Bleu/Blanc/Rouge. |
| **Passerelle Enedis Linky TIC (LAN TCP / HTTP JSON local)** | `linky_tic_network` | Tasmota / Denky / ESPHome / Passerelles TIC LAN | `NETWORK` | TCP `23` ou URL HTTP locale | Télémétrie Linky TIC complète et couleurs EDF Tempo en direct via flux TCP ou JSON HTTP local (`StatusSNS.TIC`). | Autonome / Lecture seule | Intégration locale sans cloud pour l’automatisation EDF Tempo et les plages Heures Creuses Enedis. |
| **Compteur Autriche / Suisse DLMS AES-128 (USB P1 / M-Bus)** | `austria_smartmeter_serial` | Wiener Netze / Netz NÖ / EVN / Energie AG / EKZ / BKW / ewz / Landis+Gyr / Kaifa / Iskra / Sagemcom | `SERIAL` | `/dev/ttyUSB0`, 115200 8N1 ou 2400 8E1 (M-Bus) | Puissance active (`1.7.0`/`2.7.0` W), Énergie (`1.8.0`/`2.8.0` kWh), Tensions et courants triphasés. | Autonome / Lecture seule | Prise en charge HDLC (`0x7E`, CRC-16/X-25) & M-Bus avec déchiffrement local DLMS AES-128-GCM / AES-128-CTR (clé hex 32 caractères). |
| **Passerelle Autriche / Suisse DLMS (LAN TCP / HTTP SHRDZM)** | `austria_smartmeter_network` | SHRDZM / ESPHome / Passerelles DLMS LAN | `NETWORK` | TCP ou HTTP JSON local | Puissance active (`1.7.0`/`2.7.0` W), Énergie (`1.8.0`/`2.8.0` kWh), Tensions et courants triphasés. | Autonome / Lecture seule | Lit les trames DLMS chiffrées en TCP LAN ou les passerelles locales SHRDZM HTTP JSON. |
| **Shelly PM1 / Plus PM Mini / Pro PM (Read-Only Sub-Meter)** | `shelly_pm_meter` | Shelly | `REST` | Local HTTP RPC Port 80 (`/rpc/PM1.GetStatus` / `/rpc/Switch.GetStatus`) | Active Power (`apower` W), Voltage (V), Signed Current (A), Import Energy (`aenergy.total` Wh → kWh), Returned Energy (`ret_aenergy.total` Wh → kWh). | Autonome / Lecture seule | Sous-compteur monophasé strictement en lecture seule via `/rpc/PM1.GetStatus` (secours mis en cache sur `/rpc/Switch.GetStatus`). Aucune interface de coupure exposée pour protéger les charges critiques. |
| **Schneider Electric PowerTag Energy (Panel Server / Smartlink)** | `schneider_powertag` | Schneider Electric | `MODBUS` | Modbus TCP Port 502 (Virtual Unit IDs `100+`) | Total Active Power (`0x0BF3` Float32 W), Per-Phase Power (`0x0BED` W), Phase Currents (`0x0BB7` A), L-N Voltages (`0x0BD3` V), Delivered Energy (`0x0C87` Int64 Wh), Received Energy (`0x0C8B` Int64 Wh). | Autonome / Lecture seule | Supervision en lecture seule des capteurs sans fil Schneider Electric PowerTag Energy derrière EcoStruxure Panel Server ou PowerTag Link (Unit ID virtuels `100+`, lecture directe en watts, garde-fous `NaN`/sentinelles). |
| **Chargee Sparky / Flint P1 Smart Meter (Local HTTP)** | `chargee_sparky_p1` | Chargee | `REST` | Local Wi-Fi HTTP Port 80 (`/api/v1/data` JSON & `/api/v1/telegram` DSMR) | Net Grid Power (W), Import & Export Energy (kWh), Phase Voltages (V) & Currents (A), Gas/Water (m³), Quarter-Hour & Monthly Peak (W), Serial Number (`/api`). | Autonome / Lecture seule | Intégration compteur P1 Wi-Fi locale sans cloud lisant `/api/v1/data` JSON avec secours automatique vers les télégrammes DSMR bruts sur `/api/v1/telegram` et lecture du numéro de série sur `/api`. |
| **Compteur Smappee Genius Flex (MQTTS Local)** | `smappee_genius_flex_mqtt` | Smappee | `NETWORK` | MQTTS Local Port 443 (TLS, certificat LAN auto-signé, identifiants MQTT v3.1.1, abonnement `metering/#`) | Puissances agrégées réseau/production/stockage (`metering/totals/power`, toutes les 5 s), courants/tensions par phase (`metering/grid/<id>/*`) et énergies cumulées import/export (Wh -> kWh). | Abonnement télémétrie en lecture seule (aucune écriture ; associer à `smappee_genius_flex` Modbus TCP pour le pilotage de borne VE). | Mesure énergétique locale LAN pour sites Smappee Genius Flex (rôle compteur PV pris en charge) sans interrogation cloud (`expérimental`, en attente de validation terrain). |
| **Accuenergy AcuRev 2100 / 4100 Multi-Circuit Submeter (Modbus TCP)** | `accuenergy_multicircuit` | Accuenergy | `MODBUS` | Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1) | Float32 total active power (W), import/export energy (kWh), and 3-phase line voltages & currents (`16384+`). | Télémétrie lecture seule (Monitor-Only) | Commercial multi-circuit PCC and PV sub-metering over Modbus TCP/RTU for site energy balancing. (`expérimental`) |
| **Compteur Intelligent / SMGW EEBUS (SHIP/SPINE — MA-MGCP / MA-MPC)** | `eebus_meter` | EEBUS | `EEBUS` | Port TLS `4712` (SHIP 1.0.1 / SPINE 1.3.0, mDNS) | Puissance nette soutirée/injectée (W), énergies cumulées import/export (kWh), courants triphasés (A) et tensions (V). | Lecture Seule (Télémétrie Uniquement) | Acquisition locale normalisée (`MA-MGCP` / `MA-MPC`) au point de livraison depuis les passerelles Smart Meter EEBUS. |

### Tableau Récapitulatif : Relais Intelligents & Actionneurs Thermiques (34 Appareils)

| Nom de l'Appareil | Identifiant | Marque | Protocole | Port / Bus par Défaut | Données Lues | Consignes Pilotées | Rôle d'Automatisation GEMS |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Relais HTTP Générique** | `generic_relay` | Générique | `REST` | Port par défaut : 80 / 8080, URL configurables pour l'état et la commutation | Consommation active de l'appareil raccordé (W, optionnel si comptabilisé). | État de sortie du contacteur relais (Activation / Désactivation). | Pilotage automatisé de contacteur : enclenche les chauffe-eau électriques, pompes de piscine ou chauffages résistifs lorsque l'injection solaire dépasse un seuil configurable (ex. > 1500 W pendant 2 minutes), avec hystérésis stricte de durée minimale de marche et d'arrêt. |
| **Shelly Plus 1PM / Pro 1PM / Plug S (Relais & Mesure de Puissance)** | `shelly_plus_1pm` | Shelly | `REST` | Port par défaut : 80, Endpoints: /rpc/Switch.Set, /rpc/Switch.GetStatus | Puissance active de l'appareil raccordé (W), Consommation d'énergie cumulée (kWh), Température interne de l'appareil (°C), Tension d'alimentation (V). | État de sortie du contacteur relais (Activation / Désactivation via /rpc/Switch.Set). | Boost Pompe à Chaleur SG-Ready & Automatisation d'Appareils : enclenche l'état SG-Ready 3 (mode boost thermique) des pompes à chaleur ou ballons ECS lors de surplus solaires ou d'heures à prix négatifs, tout en journalisant la puissance réelle dans GEMS. |
| **Module Relais E/S Numériques Modbus** | `modbus_relay` | Relais / E/S Modbus | `MODBUS` | Port par défaut : 502, ID esclave : 1 | États des entrées / bobines numériques (Ouvert / Fermé). | Commande des bobines de relais (Bobines 1–8 Marche / Arrêt). | Commutation industrielle de contacteurs pour charges de forte intensité, batteries thermiques triphasées et délestage de machines lors des pointes. |
| **SG-Ready Pompe à Chaleur (Daikin/Nibe/Bosch/Vaillant/Panasonic)** | `sgready_heatpump` | SG-Ready (Daikin, Nibe, Bosch/Nefit, Vaillant, Panasonic, Mitsubishi, Stiebel Eltron, Wolf) | `REST` | Port par défaut : 80, REST Endpoint: /api/sgready | État de fonctionnement SG-Ready (État 1 : Délestage / État 2 : Normal / État 3 : Boost / État 4 : Marche forcée), puissance consommée (W). | Mode de fonctionnement SG-Ready (État 2 Normal vs État 3 Boost thermique). | Stockage thermique automatisé par pompe à chaleur : commande l'état 3 (consigne thermique relevée) durant les surplus solaires ou heures à prix négatifs pour préchauffer l'ECS et les ballons tampons, puis revient à l'état 2 lors des pointes réseau. |
| **Shelly Plus 1 / Pro 1 (Relais à Contact Sec)** | `shelly_plus_1` | Shelly | `REST` | Port par défaut : 80, Endpoint: /rpc/Switch.Set | État du relais (Marche / Arrêt), température interne (°C), état de l'entrée. | État de sortie du relais à contact sec (Activation / Désactivation). | Contact sec libre de potentiel permettant de piloter les entrées SG-Ready de pompes à chaleur, les bornes d'inhibition externes de wallbox VE ou les circulateurs. |
| **Shelly Plus 2PM / Pro 2PM (Double Relais & Compteur)** | `shelly_plus_2pm` | Shelly | `REST` | Port par défaut : 80, Endpoints: /rpc/Switch.Set, /rpc/Switch.GetStatus | Puissance active Canal 1 & Canal 2 (W), énergie cumulée par canal (kWh), Tension d'alimentation (V). | États des deux sorties relais (Canal 0 & Canal 1 Marche / Arrêt indépendants). | Automatisation indépendante à deux canaux : commande et mesure plusieurs étages de chauffe résistifs ou pilote les deux relais d'une interface PAC SG-Ready complète (États 1 à 4). |
| **Daikin Altherma 3 & HomeHub (Smart Grid Modbus)** | `daikin_altherma` | Daikin | `MODBUS` | Port par défaut : 502, ID d'unité : 1, Input `21`–`50` & Holding `2`, `53` | Puissance électrique instantanée de la pompe à chaleur (W), température du ballon ECS (°C), température de départ d'eau (°C), état Smart Grid. | Mode Smart Grid (`53` : fonctionnement normal vs Boost surplus PV recommandé) & consigne de température ECS (`2`). | Automatisation thermique native en Modbus TCP pour pompes à chaleur Daikin Altherma 3 : convertit le surplus PV et l'électricité à prix négatif en eau chaude sanitaire et chauffage. |
| **my-PV AC•THOR / AC•THOR 9s / AC ELWA 2 Routeur Solaire** | `mypv_acthor` | my-PV | `MODBUS` | Port par défaut : 502, ID d'unité : 1, Registres Holding `1000`–`1003` | Puissance réelle de chauffe du thermoplongeur (W), température du ballon d'eau chaude sanitaire (`0,1 °C`), état de fonctionnement. | Consigne linéaire progressive de puissance thermique (`1000` : `0–9000 W`), état relais Boost et consigne de température maximale du ballon (`1002`). | Stockage thermique proportionnel zéro-injection : dérive au watt près tout le surplus photovoltaïque vers les ballons d'eau chaude avant toute injection réseau ou bridage. |
| **NIBE S-Series Pompe à Chaleur (S1155 / S1255 / S2125 / VVM)** | `nibe_heatpump` | NIBE | `MODBUS` | Port par défaut : 502, ID d'unité : 1, Input `8`, `2166`, `2285` & Holding `697`, `707` | Puissance électrique instantanée du compresseur (`2166` W), Énergie électrique consommée cumulée (`2285` kWh), Température haute du ballon ECS (`8` °C). | Boost ECS SG-Ready / Smart Price Luxury (`697` / `47`) et consigne de température de confort (`707` `0,1 °C`). | Intégration directe Modbus TCP Wi-Fi/Ethernet pour pompes à chaleur NIBE Série S : renforce le stockage thermique durant les surplus solaires et les heures creuses EPEX. |
| **Stiebel Eltron / Tecalor ISG Web & Plus (WPM)** | `stiebel_eltron_isg` | Stiebel Eltron | `MODBUS` | Port par défaut : 502, ID d'unité : 1, Input `521`, `2500`, `3506` & Holding `1509`, `4000`–`4002` | Température du préparateur ECS (`521` °C), état compresseur & circulateur ECS (`2500`), Énergie électrique cumulée (kWh). | Activation gestion énergétique SG-Ready (`4000=1`), État 2 / État 3 Boost PV SG-Ready (`4001`–`4002`) et consigne ECS Confort (`1509`). | Pilotage normalisé Modbus TCP du boost SG-Ready et de la consigne de confort ECS pour pompes à chaleur Stiebel Eltron et Tecalor. |
| **Tasmota Prise Connectée / Relais de Puissance DIN** | `tasmota_relay` | Tasmota | `REST` | `/cm?cmnd=Power%20On\|Off` & `/cm?cmnd=Status%208` | Puissance active appelée (W), Énergie cumulée (kWh), Tension d'alimentation (V), Courant de charge (A). | État de sortie des canaux relais (`Power{1..8} On` / `Off` avec protection par hystérésis). | Commutation et mesure de puissance locales 100 % sans cloud pour chauffe-eau résistifs, pompes de piscine, chargeurs VAE et relais auxiliaires. |
| **Askoma ASKOHEAT+ Modbus TCP Thermoplongeur Solaire PV** | `askoheat_diverter` | Askoma | `MODBUS` | Port par défaut : 502, ID d'unité : 1, Registres Holding `100`, `200`–`202`, `300`–`304` | Puissance réelle du thermoplongeur (`300` W), température d'eau du ballon (`302` `0,1 °C`), masque binaire des étages actifs (`301`), Énergie thermique cumulée (`304` `0.1 kWh`). | Consigne progressive de surplus/charge (`200`–`201` W), commande à 7 étages (`100` étages 0–7), boost anti-légionellose et consigne de température maximale d'eau (`202` `0,1 °C`). | Dérivation électrothermique solaire proportionnelle à 7 étages et continue pour thermoplongeurs Askoma ASKOHEAT+ : convertit l'excédent solaire et l'électricité à prix négatif en eau chaude sanitaire. |
| **FNN Steuerbox / Récepteur de Télécommande Centralisée (Relais §14a / §9 EEG)** | `fnn_steuerbox` | FNN / VNB | `HTTP` | Port 80 / 502 (HTTP RPC / GPIO Local / Contact Sec Modbus) | Contacts à 4 paliers d'écrêtement PV §9 EEG (`100%`/`60%`/`30%`/`0%`) & contact d'abaissement SteuVE §14a EnWG. | Bobine de retour d'acquittement GRD & application automatique §14a LPC / §9 EEG LPP sur le site. | Interface matérielle à contacts secs pour FNN Steuerbox et Rundsteuerempfänger (FRE) allemands : applique le bridage PV §9 EEG à 4 paliers et l'écrêtement §14a EnWG. |
| **Viessmann Vitocal (OneBase / Vitotronic Modbus & SG-Ready)** | `viessmann_heatpump` | Viessmann | `MODBUS` | Port par défaut : 502 / ID d'unité : 1 | Puissance électrique compresseur (`100` W), Températures ECS & départ (`17` `0,1 °C`), État SG-Ready (`200`). | SG-Ready 4 états (`1` EVU-Sperre §14a, `2` Normal, `3` Boost Solaire, `4` Boost Forcé) & Consigne ECS (`18`). | Pilotage thermique local Modbus TCP pour pompes à chaleur Viessmann Vitocal : stockage surplus PV & heures creuses Modul 3 NT avec conformité §14a EnWG État 1. |
| **Vaillant aroTHERM / flexoTHERM (Passerelle VR 921 / eBUS & SG-Ready)** | `vaillant_heatpump` | Vaillant | `MODBUS` | Port par défaut : 502 / ID d'unité : 1 | Puissance électrique active (`300` W), Télémétrie thermique ballon ECS & départ (`301` `0,1 °C`), État SG-Ready (`310`). | SG-Ready 4 états (`1` EVU-Sperre §14a, `2` Normal, `3` Boost Solaire, `4` Boost Forcé) & Consigne ECS (`302`). | Gestion thermique Modbus TCP sans cloud pour pompes à chaleur Vaillant aroTHERM et flexoTHERM : boost solaire, absorption à prix négatifs et conformité §14a EnWG. |
| **Fronius Ohmpilot PV Solar Diverter (Solar API v1)** | `fronius_ohmpilot` | Fronius | `REST` | Local HTTP Port 80 (`/solar_api/v1/GetOhmPilotRealtimeData.cgi`) | Diverted Active Power (`PowerReal_PAC_Sum` W), Consumed Energy (`EnergyReal_WAC_Sum_Consumed` Wh → kWh), Tank Temperature (`Temperature_Channel_1` °C). | Supervision seule (Télémétrie en lecture seule) | Supervision locale en lecture seule de la puissance dérivée Fronius Ohmpilot, de l'énergie thermique cumulée et de la température du ballon via Fronius Solar API v1. |
| **Shelly Pro 2 / Pro 3 (Dry Contact Multi-Relay)** | `shelly_pro_2` | Shelly | `REST` | Local HTTP RPC Port 80 (`/rpc/Switch.GetStatus` & `/rpc/Switch.Set`, channels `1–3`) | Relay Channel Power (W, when reported) and Cumulative Energy (kWh). | État de sortie contact sec libre de potentiel (Marche / Arrêt via `/rpc/Switch.Set`, canal `1–3` mappé vers RPC `id=0..2`). | Commutation sécurisée par contacts secs rail DIN multi-canaux pour pompes à chaleur SG-Ready, entrées chauffe-eau et contacteurs externes via HTTP RPC Gen2+ local. |
| **Pompe à chaleur iDM (Navigator 2.0 Modbus TCP)** | `idm_heatpump` | iDM | `MODBUS` | Modbus TCP Port 502 (ID d'unité par défaut : 1, FC04 `FLOAT32 CDAB` lecture / FC16 écriture) | Puissance électrique absorbée (`4122` `FLOAT32 CDAB` kW, convertie en W) et Température ECS haut B48 (`1014` °C). | Écritures FC16 dédupliquées (protection EEPROM) pour mode système (`1005`), demande ECS externe (`1712`, secours coil) et consigne ECS (`1032`, `35–70 °C`). | Pilotage local sans cloud (boost ECS, veille/blocage et consigne température) pour pompes à chaleur iDM Navigator 2.0 (`expérimental`, en attente de validation terrain). |
| **Pompe à chaleur Alpha Innotec / Novelan (Luxtronik 2.0 Modbus TCP)** | `alpha_innotec_heatpump` | Alpha Innotec | `MODBUS` | Modbus TCP Port 502 (ID d'unité par défaut : 1, lecture FC04 / écriture FC06) | État système (`37` FC04) et Température ballon ECS TBW (`4` FC04, `0,1 °C`). (Associer un sous-compteur pour la puissance électrique en W.) | Consigne ECS (`5`, `0,1 °C`, `30–65 °C`), Mode chauffage (`7`) et Mode ECS (`8` : `0` Auto, `2` Party/Boost, `4` Arrêt). | Pilotage local 4 états (Auto/Party/Arrêt) et rehausse de consigne ECS pour Alpha Innotec et Novelan (`expérimental`, en attente de validation terrain). |
| **Pompe à chaleur Samsung EHS (MIM-B19N / MIM-B19NT Modbus RTU)** | `samsung_ehs_heatpump` | Samsung | `MODBUS` | Modbus RTU `9600 8E1` (ou passerelle TCP/RS485 Port 502, ID d'unité par défaut : 1) | État pompe à chaleur (`52` FC04, secours FC03) et température ECS actuelle (`75` FC03, `0,1 °C`). | Marche/Arrêt PAC (`52`), Activation ECS (`72`), Mode ECS (`73` : `0` Eco, `1` Standard, `2` Power, `3` Force) et consigne ECS (`74`, `0,1 °C`, `30–70 °C`). | Pilotage local du boost ECS solaire (modes Power/Force), verrouillage Eco et consigne via Samsung MIM-B19N(T) (`expérimental`, en attente de validation terrain). |
| **Pompe à chaleur Hoval (TopTronic E Modbus TCP / RTU)** | `hoval_heatpump` | Hoval | `MODBUS` | Modbus TCP Port 502 ou RS-485 `9600 8N1` (ID d'unité par défaut : 1, Holding Big-Endian) | Puissance électrique active (`25611` I16 `0,1 kW`, secours `18737`), Énergie électrique totale (`25613` U32 BE kWh) et Temp. ECS haut SF1 (`1500` `0,1 °C`). | Mode ECS (`1496` : `0` Veille, `1` Semaine 1, `4` Constant boost) et Consigne ECS (`1497`, `0,1 °C`, `30–70 °C`). | Mesure électrique locale et optimisation du ballon ECS sur pompes à chaleur Hoval TopTronic E (`expérimental`, en attente de validation terrain). |
| **Pompe à chaleur Kermi x-change (x-center pro Modbus TCP / RTU)** | `kermi_heatpump` | Kermi | `MODBUS` | Modbus TCP Port 502 ou RS-485 `38400 8N1` (**ID d'unité par défaut : `40`**) | Puissance électrique totale active (`108` I16, `0,1 kW` = `100 W/LSB`). | Puissance surplus PV modulation (`301` W, remise à `0` à l'arrêt) et Consigne ECS PV (`303`, `1 °C`, `30–65 °C`). | Active la modulation PV native Kermi avec retour de puissance électrique (pré-remplit ID `40` et `38400 8N1` ; `expérimental`, en attente de validation terrain). |
| **Pompe à chaleur OCHSNER Air Falcon / Hawk (OTS >= V3.0 Modbus TCP / RTU)** | `ochsner_ots_heatpump` | OCHSNER | `MODBUS` | Modbus TCP Port 502 ou RS-485 `9600 8N1` (ID d'unité par défaut : 1, registres écriture `1`–`4` recopiés sur `11`–`14`) | État système (`49`), Temp. ECS T-WW (`29`, `1 °C`) et compteurs d'énergie électrique cumulés (`97`/`99`/`101`/`103` U32 CDAB kWh). | Registres écriture seule Mode installation (`1` : `0` Arrêt, `1` Chauffage), Mode ECS (`3` : `0`/`1`) et Consigne ECS (`4`, `0,1 °C`, `30–70 °C`). | Suivi énergétique Modbus local, boost ECS solaire et effacement pour pompes à chaleur OCHSNER OTS >= V3.0 (`expérimental`, en attente de validation terrain). |
| **Pompe à chaleur M-TEC (WPD / WPS / WPL / WPLK Modbus TCP)** | `mtec_heatpump` | M-TEC | `MODBUS` | Modbus TCP Port 502 (ID d'unité par défaut : 1, lecture FC03 / écriture FC16) | Puissance électrique active (`707` U16 W), Énergie électrique totale (`702` I32 CDAB kWh) et température ECS actuelle (`401` `0,1 °C`). | Écritures FC16 pour consigne ECS (`402`, `0,1 °C`, `30–52 °C`), mode ECS (`403` : `0`–`3`), mode système (`1500`, restaure le mode précédent après blocage) et remise à zéro surplus PV (`1000 = 0`). | Mesure de puissance en direct, charge ECS forcée et effacement pour pompes à chaleur M-TEC tout en préservant le mode système initial (`expérimental`, en attente de validation terrain). |
| **Pompe à chaleur KNV Greenline (IO7 Modbus TCP / RTU)** | `knv_greenline_heatpump` | KNV | `MODBUS` | Modbus TCP Port 502 ou RS-485 `9600 8N1` (**ID d'unité par défaut : `241`**, FC04 lecture / FC16 écriture) | État pompe à chaleur (`34` FC04) et Température ECS (`12` FC04, `0,1 °C`). (Le compteur thermique `52` n'est pas confondu avec la puissance électrique.) | Écritures FC16 pour activation chauffage HC1 (`100`), activation ECS (`124`) et consigne ECS (`125`, `0,1 °C`, `30–65 °C`). | Pilotage local chauffage/ECS et consigne de température sur régulateurs KNV IO7 avec ID `241` pré-rempli automatiquement (`expérimental`, en attente de validation terrain). |
| **Pompe à chaleur Gree Versati (Split / Monobloc / Tout-en-un Modbus RTU)** | `gree_versati_heatpump` | Gree | `MODBUS` | Modbus RTU `9600 8N1` (ou passerelle TCP/RS485 Port 502, ID d'unité par défaut : 1 ; éviter `0` et `126`) | État unité (`117` FC03) et température de régulation ballon (`128` FC03, `1 °C`). | Consigne ballon d'eau chaude (`13` FC06, `1 °C`, `40–75 °C`) et Marche/Arrêt (`42` FC06 : `0xAA` ON / `0x55` OFF). | Pilotage BMS local marche/arrêt et rehausse de température ballon ECS pour pompes à chaleur Gree Versati (`expérimental`, en attente de validation terrain). |
| **Pompe à chaleur ThermannPro (THE-006F1 - THE-024F3 Modbus RTU / TCP)** | `thermannpro_heatpump` | ThermannPro | `MODBUS` | Modbus RTU `9600 8N1` (ou convertisseur TCP COM2 Port 502, ID d'unité par défaut : 1) | Fréquence compresseur (`0x0040` Hz), Temp. ballon ECS T16 (`0x0054` °C) et consommation 6 min optionnelle (`0x00E1` Wh convertie en W moyen). | Consigne ECS (`0x0302`, `20–75 °C`, `1 °C`), Marche/Arrêt (`0x0305`) et Mode utilisateur (`0x0307` : `0` Standard, `1` Powerful boost, `2` Silencieux). | Commutation locale Standard/Powerful, coupure de blocage et boost ECS pour pompes à chaleur ThermannPro (`expérimental`, en attente de validation terrain). |
| **Panasonic Aquarea Heat Pump (PAW-AW-MBS-H / Intesis Modbus)** | `panasonic_aquarea` | Panasonic | `MODBUS` | Modbus RTU 9600 8N2 / TCP Port 502 (Unit ID: 1) | Tank, heating, and cooling electrical consumption (`45`–`47` W) and DHW tank temperature (`32` °C). | 4-state SG-Ready lockout/boost (`0`, `4`, `30`) and direct DHW tank target setpoint (`33`, `40–65 °C`). | Solar-surplus DHW boosting, cheap-hour thermal storage, and grid lockout control for Panasonic Aquarea heat pumps. (`expérimental`) |
| **Weishaupt Heat Pump (WEM / Aeroblock / Biblock Modbus TCP)** | `weishaupt_heatpump` | Weishaupt | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1, max 5 regs/read) | DHW tank temperature (`2101`, `0.1 °C`) and daily total energy (`6100` kWh). | System mode (`0`), PV surplus wattage setpoint (`1` W), timed DHW push (`2101` min), and DHW setpoint (`2102`, `0.1 °C`). | Native PV-surplus power signaling and timed domestic hot water boosting for Weishaupt heat pumps. (`expérimental`) |
| **Lambda Heat Pump (EU08L / EU10L / EU13L / EU15L Modbus TCP)** | `lambda_heatpump` | Lambda | `MODBUS` | Modbus TCP Port 502 (Unit ID: 1, FC16 writes) | E-Manager / compressor electrical input power (`103`/`1012` W), cumulative energy (`1020` Wh), and boiler top temp (`2002`). | E-Manager grid surplus signal (`102` W, cyclic 5-min refresh), heating curve offset (`5050`), and DHW setpoint (`2050`). | Closed-loop E-Manager solar-surplus and dynamic-tariff thermal optimization for Lambda heat pumps via FC16 writes. (`expérimental`) |
| **Thermia Heat Pump (Genesis / Mega / Calibra / Atlas Modbus)** | `thermia_heatpump` | Thermia | `MODBUS` | Modbus RTU 19200 8E1 / TCP Port 502 (Unit ID: 1) | Tap water top temperature (`15`, `0.01 °C`), compressor RPM (`5`), and auxiliary heater demand (`6`). | Tap water & heating enable coils (`8`, `9`) and DHW start/stop temperature band (`22`, `23`, `0.01 °C`). | Local Modbus DHW temperature band shifting and lockout control for Thermia Genesis heat pumps. (`expérimental`) |
| **HMS Intesis AC / HVAC Modbus Gateway (Daikin / Mitsubishi / Fujitsu / Samsung)** | `intesis_hvac_gateway` | HMS Intesis | `MODBUS` | Modbus RTU 9600 8N1/8N2 / TCP Port 502 (Unit ID: 1) | Unit on/off state (`0`), operating mode (`1`), user setpoint (`4` °C), and ambient reference temperature (`5` °C). | Unit on/off switch (`0`) and direct room temperature setpoint (`4`, `16–30 °C`). | Pre-heating and pre-cooling HVAC zones during surplus solar or low-tariff hours via standard HMS Intesis gateways. (`expérimental`) |
| **Industrial Modbus I/O Relay (Advantech ADAM / Moxa ioLogik / Brainboxes / Waveshare)** | `industrial_modbus_io` | Advantech / Moxa / Waveshare | `MODBUS` | Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1, Bay -> Coil channel) | Live digital output coil status (`FC01`). | Single-coil relay actuation (`FC05`) on configurable channel (`Bay 1` = Coil `0`; `Bay 17` = Coil `16` for ADAM-6050/6060 DO0). | Industrial DIN-rail relay control for boilers, SG-Ready dry contacts, contactors, and commercial load shedding. (`expérimental`) |
| **Pompe à Chaleur / Charge Pilotable EEBUS (SHIP/SPINE — EG-LPC / MA-MPC)** | `eebus_heatpump` | EEBUS | `EEBUS` | Port TLS `4712` (SHIP 1.0.1 / SPINE 1.3.0, mDNS) | Puissance électrique consommée (W), courants par phase (A) et état de confirmation de limitation active. | Plafond de consommation `EG-LPC` (W) et recommandations boost thermique SG-Ready / solaire. | Intégration locale normalisée EEBUS pour pompes à chaleur : conformité bridage §14a EnWG et stockage thermique sur surplus solaire. |

---

## Spécifications Détaillées par Appareil

Vous trouverez ci-dessous la spécification technique exhaustive des 256 profils matériels pris en charge nativement par GEMS.

## 1. Onduleurs Solaires & Hybrides (53 Appareils)

Les modèles d'onduleurs communiquent directement en Modbus TCP (clés Ethernet / Wi-Fi), selon les standards industriels SunSpec ou via des API HTTP REST locales. Ils supervisent en temps réel la production photovoltaïque (PV), l'état de charge batterie (SOC %), la puissance de charge/décharge et les flux réseau. Les pilotes avancés assurent le bridage actif de puissance lors des heures à prix spot négatifs ainsi que le forçage charge/décharge pour l'arbitrage tarifaire.

### 1.1 Afore Onduleur Hybride

- **Identifiant du Modèle**: `afore_inverter`
- **Fabricant / Marque**: Afore
- **Modèles Matériels Compatibles**: Afore AF-T (Triphasé) & AF-S (Monophasé) Series Onduleurs Hybrides (1kW – 30kW)
- **Interface de Communication**: Modbus TCP via dongle Ethernet / Wi-Fi (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Production solaire PV en temps réel (W), Puissance de charge/décharge batterie (W), Puissance réseau prélevée/injectée (W), Production solaire cumulée (kWh), État de charge de la batterie (SOC %), Courants de sortie triphasés de l'onduleur (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Mode énergétique EMS & consignes de charge/décharge forcée (Holding `3000`/`3002`), plus Limite de réduction de puissance active (`0–100%`).

#### Rôle Pratique & Automatisation GEMS
Pilotage hybride en boucle fermée pour onduleurs Afore AF-S et AF-T : charge et décharge dynamiquement la batterie pour l'écrêtage capacitaire flamand et l'arbitrage spot EPEX, tout en bridant l'injection PV lors des heures à prix négatifs.

---

### 1.2 Alpha ESS Storion SMILE

- **Identifiant du Modèle**: `alpha_ess_inverter`
- **Fabricant / Marque**: Alpha ESS
- **Modèles Matériels Compatibles**: Alpha ESS Storion SMILE5, SMILE-T10, SMILE-G3 Systèmes Onduleurs Hybrides & Stockage
- **Interface de Communication**: Modbus TCP via dongle réseau local (Port par défaut : 502 ou 8502, ID esclave : 85)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Puissance de charge/décharge batterie (W), Prélèvement/injection réseau net (W), Énergie cumulée (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage du mode Dispatch (`0x084F`), consigne d'offset de puissance active (`0x0850`–`0x0851` avec biais de 32 000 W), cible SOC et limite d'injection réseau.

#### Rôle Pratique & Automatisation GEMS
Pilotage complet en boucle fermée pour Alpha ESS Storion SMILE : envoie des consignes précises de charge/décharge en watts pour l'arbitrage EPEX Day-Ahead et la protection du plafond capacitaire flamand, avec écrêtement solaire actif.

---

### 1.3 Anker SOLIX X1 Onduleur Hybride

- **Identifiant du Modèle**: `anker_inverter`
- **Fabricant / Marque**: Anker
- **Modèles Matériels Compatibles**: Anker SOLIX X1 Système Hybride de Stockage Énergétique (Monophasé & Triphasé)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV (W), Flux batterie (W), Puissance d'échange réseau (W), Énergie totale cumulée (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Mode de fonctionnement EMS Anker SOLIX X1 et consignes de charge/décharge forcée (W), ainsi que bridage actif d'injection.

#### Rôle Pratique & Automatisation GEMS
Régulation hybride résidentielle triphasée en boucle fermée pour Anker SOLIX X1 : exécute automatiquement l'écrêtage des pointes par batterie, la charge spot en heures creuses et le bridage solaire à prix négatifs.

---

### 1.4 Deye / Sunsynk Onduleur Hybride

- **Identifiant du Modèle**: `deye_inverter`
- **Fabricant / Marque**: Deye
- **Modèles Matériels Compatibles**: Deye SUN-(3-12)K-SG04LP3 / SUN-(5-16)K-SG01LP1, Sunsynk Onduleurs Hybrides
- **Interface de Communication**: Modbus TCP via Ethernet LAN ou Solarman/Deye Wi-Fi logger (Port par défaut : 502 ou 8899, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W), Puissance de charge/décharge batterie (W), Puissance du compteur réseau (W), Énergie totale cumulée (kWh), SOC batterie (%), Courants triphasés de l'onduleur (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Consignes Time-of-Use de charge et décharge réseau, plages SOC min./cible et limite dynamique max. de revente solaire (Holding `143` / `340`, mise à l'échelle auto BT & HT).

#### Rôle Pratique & Automatisation GEMS
Pilotage intégral en boucle fermée des onduleurs hybrides BT/HT Deye et Sunsynk : assure l'écrêtage capacitaire flamand sous la seconde, l'arbitrage batterie EPEX Day-Ahead et le bridage zéro-injection ou à prix négatifs.

---

### 1.5 Enerlution Onduleur Hybride

- **Identifiant du Modèle**: `enerlution_inverter`
- **Fabricant / Marque**: Enerlution
- **Modèles Matériels Compatibles**: Enerlution Onduleurs Hybrides de Stockage Énergétique (L3-L12 Series)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV (W), Puissance batterie (W), Puissance réseau (W), Énergie cumulée (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Limite de bridage de puissance active (W ou % via Modbus registers 40400/40441).

#### Rôle Pratique & Automatisation GEMS
Intégration complète de bridage actif : réduit automatiquement la puissance de l'onduleur durant les heures spot EPEX Day-Ahead négatives (Mode Pays-Bas / Zéro-Injection) tout en respectant la valeur des certificats verts flamands (GSC), et route le surplus solaire vers la batterie et le VE.

---

### 1.6 Enphase IQ Gateway / Envoy

- **Identifiant du Modèle**: `enphase_envoy`
- **Fabricant / Marque**: Enphase
- **Modèles Matériels Compatibles**: Enphase IQ Gateway, Envoy-S Standard / Metered, IQ System Controller (IQ Battery 3T/10T)
- **Interface de Communication**: API HTTP REST locale avec authentification par jeton/digest (Port par défaut : 80 / 443, Endpoints: /api/v1/production, /ivp/livedata/status)

#### Données de Télémétrie Lues par GEMS
Production solaire PV agrégée des micro-onduleurs (W), Puissance de charge/décharge IQ Battery (W), Prélèvement/injection réseau net (W), Production totale cumulée (kWh), SOC batterie (%), Courants et tensions par phase.

#### Consignes Pilotables & Données Écrites par GEMS
Limitation dynamique d'injection HTTPS locale (jeton Bearer JWT) sur Enphase IQ Gateway et pilotage des modes de stockage IQ Battery.

#### Rôle Pratique & Automatisation GEMS
Intégration locale prioritaire avec Enphase IQ Gateway Metered et IQ Battery : collecte localement les flux de production, consommation et stockage et coordonne la limitation d'injection lors des prix négatifs sans dépendance au cloud.

---

### 1.7 FoxESS H1 / H3 / H3-Pro Onduleur Hybride

- **Identifiant du Modèle**: `foxess_inverter`
- **Fabricant / Marque**: FoxESS
- **Modèles Matériels Compatibles**: FoxESS H1, AC1, H3, H3-Pro, AIO Series Onduleurs Hybrides de Stockage
- **Interface de Communication**: Modbus TCP via LAN ou RS485 Ethernet converter (Port par défaut : 502, ID esclave : 1 ou 247)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W), Puissance batterie (W), Puissance active réseau (W), Énergie totale (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Mode de travail FoxESS (`41000` / `44000`), consignes de puissance EMS à distance (W), seuil SOC minimal et limite active d'injection.

#### Rôle Pratique & Automatisation GEMS
Pilotage complet en boucle fermée des gammes hybrides FoxESS H1, H3 et H3-Pro : commande la charge/décharge forcée pour l'arbitrage spot et l'écrêtage des pointes ainsi que la limitation active d'injection PV.

---

### 1.8 Fronius Gen24 Onduleur

- **Identifiant du Modèle**: `fronius_inverter`
- **Fabricant / Marque**: Fronius
- **Modèles Matériels Compatibles**: Fronius Primo Gen24, Symo Gen24 Plus, Symo Hybrid, Tauro (SunSpec Modbus)
- **Interface de Communication**: Modbus TCP via protocole SunSpec (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W), Puissance de charge/décharge batterie (W), Flux de puissance réseau (W), Énergie cumulée (kWh), BYD / Fronius SOC batterie (%).

#### Consignes Pilotables & Données Écrites par GEMS
Limite de puissance active SunSpec Modèle 123 (`WMaxLimPct` registre simple FC06) et pilotage charge/décharge SunSpec Modèle 124 (`StorCtl_Mod`, `OutWRte`, `InWRte`).

#### Rôle Pratique & Automatisation GEMS
Contrôle complet en boucle fermée pour Fronius Symo / Primo / Gen24 Plus : régule la puissance de charge/décharge des batteries BYD Battery-Box HVS/HVM pour l'arbitrage spot et l'écrêtage, et bride la production PV lors des prix négatifs.

---

### 1.9 GoodWe Onduleur

- **Identifiant du Modèle**: `goodwe_inverter`
- **Fabricant / Marque**: GoodWe
- **Modèles Matériels Compatibles**: GoodWe ET, EH, ES, EM, Lynx Home F Series Onduleurs Hybrides (ARM/DSP)
- **Interface de Communication**: Modbus TCP / UDP via LAN ou Wi-Fi+LAN kit (Port par défaut : 502 ou 8899, ID esclave : 247)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV (W), Puissance de charge/décharge batterie (W), Flux réseau net (W), Énergie totale cumulée (kWh), SOC batterie (%).

#### Consignes Pilotables & Données Écrites par GEMS
Mode de puissance EMS GoodWe ET/EH/BT/BH (`47511` modes `1`/`2`/`8`/`9`), consigne EMS (`47512` W) et activation/valeur de limite d'injection réseau (`47509`–`47510`).

#### Rôle Pratique & Automatisation GEMS
Pilotage hybride vérifié en boucle fermée pour onduleurs GoodWe ET/EH/BT/BH : automatise l'écrêtage des pointes par batterie, l'arbitrage spot Day-Ahead et la limitation dynamique d'exportation PV.

---

### 1.10 Growatt Onduleur

- **Identifiant du Modèle**: `growatt_inverter`
- **Fabricant / Marque**: Growatt
- **Modèles Matériels Compatibles**: Growatt SPH, MIN, MOD, MID Series Onduleurs Hybrides et Réseau (ShineLAN-X)
- **Interface de Communication**: Modbus TCP via ShineLAN-X Ethernet dongle (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Puissance batterie (W), Injection/consommation réseau (W), kWh cumulés, SOC batterie (%).

#### Consignes Pilotables & Données Écrites par GEMS
Mode de priorité Growatt SPH / MOD TL3-XH (`1044` / `3049`), taux de charge/décharge & SOC d'arrêt (`1070`–`1092`) et taux de puissance active / limite d'injection (`3`, `122`–`123`).

#### Rôle Pratique & Automatisation GEMS
Contrôle vérifié en boucle fermée pour onduleurs hybrides et string Growatt SPH et MOD : gère la charge forcée batterie, la décharge en pointe et l'écrêtement PV à prix spot négatifs.

---

### 1.11 Huawei Onduleur Hybride

- **Identifiant du Modèle**: `huawei_inverter`
- **Fabricant / Marque**: Huawei
- **Modèles Matériels Compatibles**: Huawei SUN2000 Series (2KTL-6KTL-L1, 3KTL-10KTL-M1, 12KTL-25KTL-M2/M5, 30KTL-100KTL-M3, MAP0, MB0) avec LUNA2000 Battery (5kWh-30kWh)
- **Interface de Communication**: Modbus TCP via SDongleA-05 (Ethernet/WLAN) ou SmartLogger3000 (Port par défaut : 502, ID esclave : 1 ou 2)

#### Données de Télémétrie Lues par GEMS
Production solaire PV active (W, reg 32080), Puissance de charge/décharge batterie LUNA2000 (W, reg 37001), Puissance réseau prélevée/injectée via DTSU666-H (W, reg 37113), Production cumulée (kWh, reg 32106), SOC batterie (%, reg 37004).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne de charge / décharge forcée batterie (W, reg 40118/40120), Limite de bridage de puissance active (W ou % de la puissance nominale, reg 40118/40125).

#### Rôle Pratique & Automatisation GEMS
Pilotage bidirectionnel complet de la batterie et de l'écrêtement : commande la décharge de la LUNA2000 lors des pointes domestiques (tarif capacitaire flamand), force la charge réseau durant les heures EPEX creuses/négatives et bride la puissance PV lors des prix d'injection négatifs ou en mode zéro-injection.

---

### 1.12 LG ESS Home (8 / 10 / 15)

- **Identifiant du Modèle**: `lg_ess`
- **Fabricant / Marque**: LG
- **Modèles Matériels Compatibles**: LG ESS Home 8, Home 10, Home 15 Systèmes Hybrides de Stockage Énergétique
- **Interface de Communication**: API HTTP REST locale (Port par défaut : 80 / 443, JSON endpoints: /v1/user/setting/network)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W), Flux de puissance batterie (W), Prélèvement/injection réseau (W), Énergie cumulée (kWh), SOC batterie (%).

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage local LG ESS Home `/v1/user/setting/batt` (charge forcée / autoconsommation) et bridage de puissance PCS.

#### Rôle Pratique & Automatisation GEMS
Intégration HTTPS locale sans cloud pour systèmes LG ESS Home 8 / 10 / 15 avec charge batterie automatisée en heures creuses et équilibrage des flux réseau.

---

### 1.13 Marstek Venus / Jupiter Storage

- **Identifiant du Modèle**: `marstek_storage`
- **Fabricant / Marque**: Marstek
- **Modèles Matériels Compatibles**: Marstek Venus Series, Jupiter Hybrid Stockage d'Énergie Batterie Tout-en-Un
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV (W), Puissance de charge/décharge batterie (W), Puissance d'échange réseau (W), Énergie totale (kWh), SOC batterie (%).

#### Consignes Pilotables & Données Écrites par GEMS
Activation du mode passif Marstek Venus C / E / Jupiter (`42000 = 0x55AA`), contrôle de direction (`42010`) et consignes exactes de charge/décharge en Watts (`42020`–`42021`).

#### Rôle Pratique & Automatisation GEMS
Régulation complète en boucle fermée du stockage couplé AC Marstek Venus C/E et Jupiter : absorbe le surplus solaire, écrête les pointes capacitaires domestiques et exécute l'arbitrage spot Day-Ahead.

---

### 1.14 SAJ eSolar (H1 / H2 / R5 / R6 Onduleur Hybride)

- **Identifiant du Modèle**: `saj_hybrid`
- **Fabricant / Marque**: SAJ
- **Modèles Matériels Compatibles**: SAJ eSolar H1, H2, R5, R6 Series Onduleurs Hybrides & Stockage (B1/B2 Batteries)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W), Puissance batterie (W), Puissance active réseau (W), Énergie totale (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Consignes passives de charge et décharge (W) SAJ H1 / H2 / R5 / R6 AppMode et limite de réduction de puissance active (`0.1%`).

#### Rôle Pratique & Automatisation GEMS
Gestion hybride en boucle fermée des systèmes SAJ H1/H2 : coordonne le bridage PV triphasé, la charge forcée en heures creuses et l'écrêtage des pointes de demande.

---

### 1.15 SMA Sunny Boy / Tripower / Onduleur de Stockage

- **Identifiant du Modèle**: `sma_inverter`
- **Fabricant / Marque**: SMA
- **Modèles Matériels Compatibles**: SMA Sunny Boy (1.5-6.0), Sunny Tripower (3.0-25000TL, X, CORE1 STP 50-40/50-41, Smart Energy Hybride), Sunny Island, Sunny Boy Storage
- **Interface de Communication**: Modbus TCP via Speedwire / SunSpec (Port par défaut : 502, ID esclave : 126 ou 3)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W, reg 30775), Puissance de charge/décharge batterie (W, reg 31393), Puissance active réseau (W, reg 30865), Énergie totale (kWh, reg 30513), SOC batterie (%, reg 30845), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Limite de puissance active SMA (`WModCfg` / `WMaxLimPct`) et pilotage bidirectionnel de batterie pour Sunny Island / Sunny Boy Storage (`40151=802`, `40149`) et Sunny Tripower Smart Energy (`40236`, `40793`–`40801`).

#### Rôle Pratique & Automatisation GEMS
Bridage solaire complet en boucle fermée et arbitrage batterie sur toute la gamme SMA Sunny Boy, Sunny Tripower, Sunny Tripower Smart Energy (STP-SE) et Sunny Boy Storage.

---

### 1.16 Senergy (SE Series / Onduleur Hybride)

- **Identifiant du Modèle**: `senergy_inverter`
- **Fabricant / Marque**: Senergy
- **Modèles Matériels Compatibles**: Senergy SE Series Onduleurs Hybrides & Stockage (3kW – 15kW)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Puissance de charge/décharge batterie (W), Échange réseau (W), Énergie cumulée (kWh), SOC batterie (%).

#### Consignes Pilotables & Données Écrites par GEMS
Consignes passives de puissance de charge/décharge (W) Senergy SE Hybrid et limite de puissance active de sortie (%).

#### Rôle Pratique & Automatisation GEMS
Contrôle en boucle fermée des onduleurs hybrides Senergy : automatise l'écrêtage des pointes par batterie, la charge en heures creuses et le bridage PV à prix négatifs.

---

### 1.17 Sigenergy SigenStor (Onduleur Hybride & Stockage)

- **Identifiant du Modèle**: `sigenergy_hybrid`
- **Fabricant / Marque**: Sigenergy
- **Modèles Matériels Compatibles**: Sigenergy SigenStor Système de Stockage 5-en-1 (Onduleur, Batterie, EVDC/EVAC)
- **Interface de Communication**: Modbus TCP via Sigen Gateway / Onduleur (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV (W), Flux batterie Sigen (W), Puissance d'échange réseau (W), Énergie totale (kWh), Sigen SOC batterie (%), Courants triphasés (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Activation Remote EMS SigenStor (`40029`), mode de fonctionnement (`40031`), consignes max. de charge/décharge (`40032`–`40034` U32 W) et limite de bridage PV (`40038`).

#### Rôle Pratique & Automatisation GEMS
Pilotage EMS haute précision en boucle fermée pour systèmes 5-en-1 Sigenergy SigenStor : assure l'écrêtage capacitaire sous la seconde, l'arbitrage spot EPEX et la limitation d'injection PV.

---

### 1.18 SofarSolar (HYD / G3 / AMASS Onduleur Hybride)

- **Identifiant du Modèle**: `sofarsolar_hybrid`
- **Fabricant / Marque**: SofarSolar
- **Modèles Matériels Compatibles**: SofarSolar HYD 3000-6000-ES, HYD 5K-20KTL-3PH, G3 Series, AMASS StoreEdge Batteries
- **Interface de Communication**: Modbus TCP via clé Ethernet / Wi-Fi (Port par défaut : 8899 ou 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV (W), Puissance de charge/décharge batterie (W), Flux de puissance réseau (W), Énergie totale cumulée (kWh), SOC batterie (%), Courants triphasés (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Consignes de stockage passif SofarSolar HYD 5K–20KTL-3PH (`0x1187` mode, `0x1189`–`0x118D` S32 signé W) et limite de puissance active / anti-reflux.

#### Rôle Pratique & Automatisation GEMS
Pilotage vérifié en boucle fermée pour systèmes hybrides SofarSolar HYD 3PH G3 et ME3000SP : régule la puissance de charge/décharge batterie et le bridage solaire.

---

### 1.19 SolaX Onduleur

- **Identifiant du Modèle**: `solax_inverter`
- **Fabricant / Marque**: SolaX
- **Modèles Matériels Compatibles**: SolaX Power X1-Hybrid, X3-Hybrid Gen 2/3/4, X1/X3-Fit, Triple Power Batteries
- **Interface de Communication**: Modbus TCP via Pocket LAN ou Pocket Wi-Fi (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Puissance batterie (W), Puissance active réseau (W), Énergie totale (kWh), SOC batterie (%).

#### Consignes Pilotables & Données Écrites par GEMS
Mode Remote Control SolaX X1/X3-Hybrid G4 (`0x007C`–`0x0080`, cible exacte de puissance active W + chien de garde) avec repli sur mode manuel `0x001F` et limite utilisateur d'injection (`0x0042`).

#### Rôle Pratique & Automatisation GEMS
Pilotage vérifié sous la seconde en boucle fermée pour systèmes SolaX X1/X3-Hybrid et Fit : optimise l'autoconsommation solaire, l'arbitrage tarifaire spot et l'écrêtement PV.

---

### 1.20 SolarEdge Triphasé Onduleur

- **Identifiant du Modèle**: `solaredge_3phase`
- **Fabricant / Marque**: SolarEdge
- **Modèles Matériels Compatibles**: SolarEdge Triphasé Onduleurs (SE3K – SE33.3K, StorEdge Triphasé avec SetApp)
- **Interface de Communication**: Modbus TCP via protocole SunSpec (Port par défaut : 1502 ou 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W), Puissance de charge/décharge batterie (W), Puissance du compteur réseau (W), Énergie totale (kWh), SOC de la batterie Energy Bank connectée (%).

#### Consignes Pilotables & Données Écrites par GEMS
Mode de contrôle StorEdge `4` (Remote) SolarEdge, limite de charge/décharge (`0xE00E`/`0xE010` float32 W), commande de mode (`0xE00D`) et Advanced Power Control (`0xF001` / SunSpec M123).

#### Rôle Pratique & Automatisation GEMS
Contrôle triphasé complet en boucle fermée SolarEdge Home Hub & StorEdge : module la puissance de charge/décharge batterie et bride la production PV lors des prix spot négatifs.

---

### 1.21 SolarEdge Onduleur

- **Identifiant du Modèle**: `solaredge_inverter`
- **Fabricant / Marque**: SolarEdge
- **Modèles Matériels Compatibles**: SolarEdge Monophasé HD-Wave Onduleurs (SE2200H – SE6000H, StorEdge Monophasé)
- **Interface de Communication**: Modbus TCP via protocole SunSpec (Port par défaut : 1502 ou 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W), Puissance de charge/décharge batterie (W), Puissance active réseau (W), Énergie totale (kWh), SOC batterie (%).

#### Consignes Pilotables & Données Écrites par GEMS
Mode de contrôle StorEdge `4` (Remote) SolarEdge, limite de charge/décharge (`0xE00E`/`0xE010` float32 W), commande de mode (`0xE00D`) et Advanced Power Control (`0xF001` / SunSpec M123).

#### Rôle Pratique & Automatisation GEMS
Contrôle monophasé complet en boucle fermée SolarEdge HD-Wave & Home Hub : pilote les consignes de charge/décharge StorEdge / Home Battery et limite la production solaire si nécessaire.

---

### 1.22 Solis Onduleurs Hybrides & Retrofit (Référence Principale)

- **Identifiant du Modèle**: `solis_hybrid`
- **Fabricant / Marque**: Solis
- **Modèles Matériels Compatibles**: Solis S5-EH1P, S6-EH1P Series (Hybride Monophasé), S6-EH3P Series (Hybride Triphasé 5kW-20kW), Solis RAI-3K-48V-5G, S6-EA1P3.6K-L, S6-EA1P5K-L Series (Stockage Retrofit Couplé AC)
- **Interface de Communication**: Modbus TCP via port Ethernet interne direct / Ginlong Wi-Fi/LAN stick (Port par défaut : 502 ou 8899, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance DC de production PV (W, reg 33057) & Puissance AC active de l'onduleur (W, reg 33079), Puissance de charge du port Backup/EPS (W, reg 33148), Puissance de charge/décharge batterie (W, reg 33149), SOC batterie (%, reg 33139), Puissance active du compteur réseau (W, reg 33130), Production énergétique cumulée totale (kWh, reg 33029), Courants AC triphasés (0.1A, regs 33073-33075), Tensions triphasées (0.1V, regs 33076-33078).

#### Consignes Pilotables & Données Écrites par GEMS
Mode et limite de bridage de puissance active (W / % via registres Holding 43052/43070 sur Hybride et 3051/3052 sur String), consigne de charge et décharge forcée batterie (W via bloc RAM Ver3.4 Remote Dispatch 44100–44112 lorsque reg 34502=0xAA55 ou registres Remote Control 43110/43135/43129/43136, avec débridage unique à la connexion des plafonds 43117/43118, 43130/43131, 43141/43142 et préservation isolée de la protection Backflow/FailSafe 43073 lorsqu'un compteur Solis est raccordé).

#### Rôle Pratique & Automatisation GEMS
Plateforme de référence principale désignée pour les onduleurs solaires hybrides et le stockage par batterie. Exécute un bridage actif en boucle fermée sous la seconde durant les heures spot négatives (Mode Pays-Bas / Zéro-Injection), stocke automatiquement le surplus photovoltaïque, ajuste la puissance lors de l'écrêtage capacitaire flamand et orchestre l'arbitrage EPEX Day-Ahead (charge forcée en heures creuses et décharge en pointe). Les modèles Solis Retrofit fonctionnent de manière transparente en stockage couplé AC indépendant de toute chaîne PV.

---

### 1.23 Sungrow Onduleur

- **Identifiant du Modèle**: `sungrow_inverter`
- **Fabricant / Marque**: Sungrow
- **Modèles Matériels Compatibles**: Sungrow SH5.0RT, SH6.0RT, SH8.0RT, SH10RT, SH15T, SH20T Onduleurs Hybrides (SBR096-SBR256)
- **Interface de Communication**: Modbus TCP via port RJ45 LAN interne direct (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W, reg 5016), Puissance de charge/décharge batterie (W, reg 13021), Puissance d'échange réseau (W, reg 13009), Production cumulée (kWh, reg 5003), SBR SOC batterie (%, reg 13022).

#### Consignes Pilotables & Données Écrites par GEMS
Sélection du mode EMS Sungrow SH-RS / SH-RT / SH-T (`13049`), commande charge/décharge (`13050` `0xAA`/`0xBB`/`0xCC`), consigne de puissance (`13051` W) et limitation de puissance active (`5006`–`5007`).

#### Rôle Pratique & Automatisation GEMS
Pilotage haute vitesse vérifié en boucle fermée pour onduleurs hybrides Sungrow SH et string SG : assure l'écrêtage sous la seconde, l'arbitrage batterie EPEX et le bridage PV.

---

### 1.24 Victron Onduleur/GX

- **Identifiant du Modèle**: `victron_inverter`
- **Fabricant / Marque**: Victron
- **Modèles Matériels Compatibles**: Victron Energy MultiPlus-II, Quattro, Cerbo GX, Ekrano GX, Color Control GX (Venus OS)
- **Interface de Communication**: Modbus TCP via Venus OS (Port par défaut : 502, ID d'unité : 100 pour System Calc / 228 pour l'onduleur)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV DC/AC (W, reg 811), Puissance de charge/décharge batterie (W, reg 842), Prélèvement/injection réseau AC net (W, reg 820), Énergie totale (kWh), SOC batterie (%, reg 843).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne réseau ESS Victron Venus OS / Cerbo GX (`2700` S16 / `2703` S32 W), désactivation de décharge ESS et limite signée max. d'injection PV (`2706` par pas de 100 W).

#### Rôle Pratique & Automatisation GEMS
Intégration approfondie en boucle fermée avec les systèmes Victron MultiPlus-II / Quattro GX ESS : pilote la consigne réseau AC pour l'arbitrage batterie et l'écrêtage, et limite l'injection excédentaire.

---

### 1.25 ABB / Fimer Onduleur Solaire & Hybride

- **Identifiant du Modèle**: `abb_fimer_inverter`
- **Fabricant / Marque**: ABB / Fimer
- **Modèles Matériels Compatibles**: ABB UNO-DM-PLUS, REACT 2, TRIO, PVI, et Fimer onduleurs string et hybrides
- **Interface de Communication**: Modbus SunSpec sur TCP/RTU (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W, registre standard SunSpec 40083), État de charge de la batterie (SOC %), Puissance de charge / décharge batterie (W), Puissance injectée sur le réseau (W), Énergie produite cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
SunSpec Model 123 Bridage de puissance active (écrêtement) (`WMaxLimPct`, `WMaxLim_Ena`) et Pilotage du taux de charge/décharge SunSpec Modèle 124 (`StorCtl_Mod`, `OutWRte`, `InWRte`).

#### Rôle Pratique & Automatisation GEMS
Contrôle SunSpec complet en boucle fermée pour installations PV et hybrides ABB / Fimer REACT 2 : exécute le bridage solaire à prix spot négatifs, la limitation zéro-injection, l'écrêtage des pointes et l'arbitrage Day-Ahead.

---

### 1.26 Autarco Onduleur Solaire

- **Identifiant du Modèle**: `autarco_inverter`
- **Fabricant / Marque**: Autarco
- **Modèles Matériels Compatibles**: Autarco SX, MX, et LX series onduleurs solaires monophasés et triphasés
- **Interface de Communication**: Modbus TCP via dongle/passerelle réseau local (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Production journalière et totale cumulée (kWh), Tension AC réseau (V), Fréquence AC (Hz).

#### Consignes Pilotables & Données Écrites par GEMS
Consignes à distance de puissance de charge/décharge batterie (`43129` / `43135`–`43136`) et Limite de bridage de puissance active (`43052` / `0–100%`).

#### Rôle Pratique & Automatisation GEMS
Pilotage complet en boucle fermée de l'onduleur hybride et du bridage PV pour systèmes Autarco S2.x / MH / LX : coordonne l'autoconsommation solaire, l'arbitrage spot batterie et l'écrêtage capacitaire flamand.

---

### 1.27 Chisage ESS Onduleur Hybride

- **Identifiant du Modèle**: `chisage_ess`
- **Fabricant / Marque**: Chisage ESS
- **Modèles Matériels Compatibles**: Chisage ESS Onduleurs Hybrides Résidentiels, Tertiaires & Industriels (3kW – 50kW)
- **Interface de Communication**: Modbus TCP / RTU via passerelle RS485-Ethernet (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Puissance de charge / décharge batterie (W), SOC batterie (%), Puissance réseau prélevée / injectée (W), Énergie cumulée de l'onduleur (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Télémétrie uniquement — table de pilotage propriétaire fermée).

#### Rôle Pratique & Automatisation GEMS
Intègre la télémétrie solaire et batterie hybride résidentielle, tertiaire et industrielle Chisage ESS dans l'équilibrage énergétique local GEMS.

---

### 1.28 Delta Electronics Onduleur Solaire

- **Identifiant du Modèle**: `delta_inverter`
- **Fabricant / Marque**: Delta Electronics
- **Modèles Matériels Compatibles**: Delta M6A, M8A, M10A, M15A, M50A, et RPI gammes tertiaires et résidentielles
- **Interface de Communication**: Modbus SunSpec sur TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance générée solaire PV (W), Tensions et courants des chaînes DC, Production cumulée (kWh), Puissance AC réseau (W).

#### Consignes Pilotables & Données Écrites par GEMS
SunSpec Model 123 Bridage de puissance active (écrêtement) (`WMaxLimPct`, `WMaxLim_Ena`) et Pilotage de stockage SunSpec Modèle 124.

#### Rôle Pratique & Automatisation GEMS
Télémétrie normalisée SunSpec en boucle fermée et bridage actif de puissance pour onduleurs solaires et hybrides résidentiels et tertiaires Delta.

---

### 1.29 HYXiPOWER Onduleur Hybride

- **Identifiant du Modèle**: `hyxipower_inverter`
- **Fabricant / Marque**: HYXiPOWER
- **Modèles Matériels Compatibles**: HYXiPOWER Onduleurs Hybrides Monophasés & Triphasés Résidentiels et Tertiaires
- **Interface de Communication**: Modbus TCP via dongle Wi-Fi / Ethernet (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Production solaire PV (W), Puissance de charge / décharge batterie (W), SOC batterie (%), Échange réseau (W), Énergie cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Acquisition télémétrique en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Transmet en continu les mesures de production PV et de stockage batterie vers le schéma PowerFlow et le moteur de télémétrie GEMS.

---

### 1.30 KSTAR BluE Onduleur Hybride

- **Identifiant du Modèle**: `kstar_inverter`
- **Fabricant / Marque**: KSTAR
- **Modèles Matériels Compatibles**: KSTAR BluE-S, BluE-H3, et BluE-G systèmes hybrides résidentiels et C&I
- **Interface de Communication**: Modbus RTU / TCP via convertisseur RS485-Ethernet (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Puissance de charge / décharge batterie (W), SOC batterie (%), Flux de puissance réseau (W), Courants de phase (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Acquisition télémétrique en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Alimente l'équilibreur de charge et le moteur d'optimisation multi-tarifs GEMS avec les mesures hybrides solaires et batterie.

---

### 1.31 Solinteg Integ M Onduleur Hybride

- **Identifiant du Modèle**: `solinteg_inverter`
- **Fabricant / Marque**: Solinteg
- **Modèles Matériels Compatibles**: Solinteg Integ M OHT/OMT Series (3kW – 50kW) Triphasé Onduleurs Hybrides
- **Interface de Communication**: Modbus RTU / TCP via clé LAN / Wi-Fi (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Puissance de charge / décharge batterie (W), SOC batterie (%), Puissance nette d'échange réseau (W), Production cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Mode EMS à distance Solinteg série Integ M, consignes de puissance charge/décharge et limite de puissance active.

#### Rôle Pratique & Automatisation GEMS
Pilotage hybride haute tension triphasé vérifié en boucle fermée pour onduleurs résidentiels et tertiaires Solinteg Integ M (4–50 kW).

---

### 1.32 Solplanet / AISWEI Onduleur

- **Identifiant du Modèle**: `solplanet_inverter`
- **Fabricant / Marque**: Solplanet (AISWEI)
- **Modèles Matériels Compatibles**: Solplanet ASW H-S2, ASW H-T2, ASW-LT-G2/G3 Onduleurs Monophasés et Triphasés
- **Interface de Communication**: Modbus RTU / TCP via Ethernet/Wi-Fi Ai-Dongle (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Production énergétique totale (kWh), Tension et courant AC par phase, prélèvement/injection réseau (W).

#### Consignes Pilotables & Données Écrites par GEMS
Mode batterie AISWEI / Solplanet (`1103` bus / `41104` doc), consigne signée de charge/décharge (`1152` S16 W) et contrôle de puissance active (`4000` / `5402` `0,01 %`).

#### Rôle Pratique & Automatisation GEMS
Pilotage vérifié en boucle fermée pour onduleurs Solplanet ASW H-T2/T3 et KACO blueplanet hybrid NH3 : applique des consignes batterie exactes en watts et un bridage PV dynamique.

---

### 1.33 APsystems EZ1-M / EZ1-D Micro-onduleur Local

- **Identifiant du Modèle**: `apsystems_ez1`
- **Fabricant / Marque**: APsystems
- **Modèles Matériels Compatibles**: APsystems EZ1-M, EZ1-D Micro-onduleurs Wi-Fi Balcon & Toiture (Mode Local)
- **Interface de Communication**: API HTTP JSON locale (Port par défaut : 8050, Endpoints: `/getOutputData`, `/setMaxPower`)

#### Données de Télémétrie Lues par GEMS
Puissance active PV Canal 1 & Canal 2 (W), Énergie totale produite cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne locale directe de puissance AC maximale (`/setMaxPower?p=30..800` W).

#### Rôle Pratique & Automatisation GEMS
Télémétrie locale de micro-onduleur 100 % sans cloud et limitation continue de puissance active lors des prix spot EPEX négatifs ou en mode zéro-injection.

---

### 1.34 FENECON Home / OpenEMS Edge (FEMS)

- **Identifiant du Modèle**: `fenecon_fems`
- **Fabricant / Marque**: FENECON
- **Modèles Matériels Compatibles**: FENECON Home 6, Home 10, Home 15, Home 20, Home 30 & OpenEMS Edge Controllers
- **Interface de Communication**: API HTTP REST locale (Port par défaut : 8084, `/rest/channel/_sum/*` & `/rest/channel/ess0/*`)

#### Données de Télémétrie Lues par GEMS
Puissance de production solaire PV (W), Énergie PV cumulée (kWh), Puissance de charge/décharge batterie (W), SOC batterie (%), Puissance active réseau (W).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne exacte de puissance active charge / décharge ESS (`ess0/SetActivePowerEquals` W) et Bridage de puissance active PV (`pvInverter0/SetActivePowerLimit` W).

#### Rôle Pratique & Automatisation GEMS
Intégration locale complète en boucle fermée pour systèmes FENECON Home & OpenEMS : coordonne l'arbitrage batterie EPEX Day-Ahead, l'écrêtage capacitaire flamand et le bridage à prix négatifs.

---

### 1.35 Hoymiles DTU-Pro / OpenDTU Micro-onduleur

- **Identifiant du Modèle**: `hoymiles_dtu`
- **Fabricant / Marque**: Hoymiles
- **Modèles Matériels Compatibles**: Hoymiles HM / HMS / HMT Series Micro-onduleurs via DTU-Pro, DTU-Pro-S, OpenDTU, ou AhoyDTU
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité : 1) ou API HTTP REST locale OpenDTU (`/api/livedata/status`, `/api/limit/config`)

#### Données de Télémétrie Lues par GEMS
Puissance active PV agrégée et par entrée (W), Rendement solaire cumulé (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Limite de puissance active de sortie (`0xC006` % sur DTU-Pro Modbus ; RAM volatile `limit_type=1` % sur OpenDTU sans usure mémoire flash).

#### Rôle Pratique & Automatisation GEMS
Supervision sans cloud des micro-onduleurs et bridage dynamique de la production PV durant les heures de marché spot à prix négatifs.

---

### 1.36 KOSTAL Plenticore Plus / G2 / G3 Hybrid

- **Identifiant du Modèle**: `kostal_plenticore`
- **Fabricant / Marque**: KOSTAL
- **Modèles Matériels Compatibles**: KOSTAL Plenticore Plus, Plenticore BI, Plenticore G2, et Plenticore G3 Onduleurs Hybrides
- **Interface de Communication**: Modbus TCP (Port par défaut : 1502, ID d'unité : 71, Détection automatique CDAB/ABCD IEEE-754 Float32)

#### Données de Télémétrie Lues par GEMS
Puissance DC PV totale (W), Rendement cumulé (kWh), Puissance de charge/décharge batterie (W), SOC batterie (%), Puissance du capteur réseau (W), Tensions & courants triphasés.

#### Consignes Pilotables & Données Écrites par GEMS
Consigne signée de gestion externe de batterie (Holding `1034` Float32 W) et SunSpec Model 123 Bridage de puissance active (écrêtement) (`WMaxLimPct`).

#### Rôle Pratique & Automatisation GEMS
Pilotage complet en boucle fermée des installations hybrides KOSTAL Plenticore : exécute l'écrêtage des pointes par batterie, l'arbitrage spot Day-Ahead et le bridage solaire à prix négatifs.

---

### 1.37 KACO blueplanet hybrid NH3 / gridsave TL3

- **Identifiant du Modèle**: `kaco_inverter`
- **Fabricant / Marque**: KACO
- **Modèles Matériels Compatibles**: KACO blueplanet hybrid 6.0 / 8.0 / 10.0 / 12.0 NH3, blueplanet TL3, et gridsave 50.0 / 92.0 TL3-S Onduleurs de Stockage Tertiaires
- **Interface de Communication**: Modbus TCP / RTU (Port par défaut : 502, ID d'unité : 1, SunSpec Models 103/123/124 & NH3 Storage Block `40200`–`40203`)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV active (W), Énergie cumulée (kWh), Puissance de charge/décharge batterie (W), SOC batterie (%), Limites de puissance charge/décharge BMS en direct (`40202`–`40203` W), Courants & tensions triphasés.

#### Consignes Pilotables & Données Écrites par GEMS
SunSpec Model 123 Bridage de puissance active (écrêtement) (`WMaxLimPct`, `WMaxLim_Ena`) et Pilotage de stockage Modèle 124 (`WChaMax`, `WChaGra`, `WDisChaGra`, `StorCtl_Mod`, `WChaMaxRvrtTms=300s` Watchdog) plus repli EMS NH3 (`40210`–`40212`).

#### Rôle Pratique & Automatisation GEMS
Pilotage complet en boucle fermée pour installations KACO blueplanet hybrid NH3 et tertiaires gridsave TL3 : assure l'écrêtage par batterie, l'arbitrage spot EPEX Day-Ahead et le bridage solaire à prix négatifs.

---

### 1.38 Onduleur Modbus Personnalisé (Profil Registres UI)

- **Identifiant du Modèle**: `custom_modbus_inverter`
- **Fabricant / Marque**: Custom Modbus
- **Modèles Matériels Compatibles**: Tout onduleur photovoltaïque string, micro ou hybride Modbus TCP ou RS-485 RTU configuré via l'Éditeur UI de Profils Registres certifié
- **Interface de Communication**: Modbus TCP / RTU (Port configurable ou bus `/dev/serial/by-id/*`, ID d'unité, lectures `FC03`/`FC04` & écritures optionnelles `FC06`/`FC16`)

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV (W), Puissance batterie (W), SOC batterie (%), Puissance nette réseau (W), Énergie cumulée (kWh), Tensions & courants triphasés mappés via l'UI (`int16`, `uint16`, `int32`, `uint32`, `float32` ou facteur d'échelle SunSpec `ABCD`/`CDAB`/`BADC`/`DCBA`).

#### Consignes Pilotables & Données Écrites par GEMS
Limite optionnelle de bridage de puissance active (`curtailment_limit_w` / `curtailment_limit_pct`), Puissance de charge/décharge batterie (`battery_power_w`), battement périodique Watchdog matériel et registre de repli sécurisé à l'arrêt.

#### Rôle Pratique & Automatisation GEMS
Permet aux installateurs certifiés d'intégrer des onduleurs solaires et hybrides hors catalogue directement depuis l'interface web avec test de registre en direct, import/export JSON et repli fail-safe.

---

### 1.39 E3/DC S10 Hauskraftwerk

- **Identifiant du Modèle**: `e3dc_hauskraftwerk`
- **Fabricant / Marque**: HagerEnergy / E3/DC
- **Modèles Matériels Compatibles**: Systèmes solaires et de stockage tout-en-un E3/DC S10 E, S10 X, S10 SE, S10 PRO et S10 MINI Hauskraftwerk
- **Interface de Communication**: Modbus TCP — Port par défaut : 502 / ID d'unité : 1, Registres Simple-Mode E3/DC en lecture seule `40068`–`40083` (En-tête `0xE3DC`)

#### Données de Télémétrie Lues par GEMS
Puissance active solaire PV (`40068`–`40069` Int32 LSW-first W), Puissance de charge / décharge batterie (`40070`–`40071` Int32 W), Puissance de prélèvement / injection réseau (`40074`–`40075` Int32 W), État de charge batterie (`40083` SOC %), Courants & tensions triphasés.

#### Consignes Pilotables & Données Écrites par GEMS
*Aucune (Surveillance en lecture seule).* Le mode Simple-Mode Modbus TCP d'E3/DC expose uniquement des registres de télémétrie pour l'onduleur/stockage (les registres au-delà de `40083` correspondent aux wallbox E3/DC et ne sont jamais écrits par GEMS). Le pilotage actif de la batterie ou la limitation d'injection doivent être configurés directement dans le Hauskraftwerk (ou nécessitent le protocole chiffré RSCP sur le port `5033`).

#### Rôle Pratique & Automatisation GEMS
Intégration locale sûre de télémétrie Modbus TCP en lecture seule pour les centrales domestiques allemandes E3/DC S10 Hauskraftwerk : fournit la production PV, les flux batterie, le SOC et les échanges réseau en direct afin que GEMS détourne le surplus vers les bornes VE **Raedian**, pompes à chaleur SG-Ready et relais intelligents, calcule correctement la compensation PV §14a EnWG et affiche le flux PowerFlow et les rapports.

---

### 1.40 Huawei SmartLogger 3000A / 1000A (Plant Controller)

- **Identifiant du Modèle**: `huawei_smartlogger`
- **Fabricant / Marque**: Huawei
- **Modèles Matériels Compatibles**: SmartLogger 3000A / 3000B / 1000A
- **Interface de Communication**: Modbus TCP Port 502 (Default Logical Unit ID: 0)

#### Données de Télémétrie Lues par GEMS
Plant AC Active Power (`40525` W), DC Input Fallback (`40521` W), Total/Daily Yield (`40560`/`40562` `0.1 kWh`), Reactive Power (`40544` var), Phase Currents (`40572..40574` A), Line Voltages (`40575..40577` `0.1 V`).

#### Consignes Pilotables & Données Écrites par GEMS
Limitation dynamique de puissance active centrale (`40420` UInt32 `0,1 kW` / secours `40428` UInt16 `0,1 %`, dédupliquée — ne touche jamais `40200..40204`).

#### Rôle Pratique & Automatisation GEMS
Télémétrie de centrale PV commerciale et écrêtage dynamique zéro-injection / prix négatifs en Modbus TCP local (Unit ID logique `0` par défaut).

---

### 1.41 SMA Data Manager M (EDMM-10 Plant Controller)

- **Identifiant du Modèle**: `sma_data_manager`
- **Fabricant / Marque**: SMA
- **Modèles Matériels Compatibles**: SMA Data Manager M (EDMM-10 / EDMM-20)
- **Interface de Communication**: Modbus TCP Port 502 (Default Plant Control Unit ID: 2)

#### Données de Télémétrie Lues par GEMS
SunSpec Model `101–103` / `701` Active Power (W), Energy (kWh), Phase V/I — or SMA Modbus `30775` (W) & `30529` (Wh) with NaN sentinel guards.

#### Consignes Pilotables & Données Écrites par GEMS
Écrêtage actif volatil exclusivement via SunSpec Modèle `123` / `704` (aucune écriture cyclique sur les paramètres EEPROM).

#### Rôle Pratique & Automatisation GEMS
Agrégation Modbus TCP locale pour sites PV commerciaux équipés d'un SMA Data Manager M (Unit ID `2` par défaut) avec profil SunSpec ou SMA Modbus.

---

### 1.42 Solar-Log Base / 300 / 1200 / 2000 Gateway

- **Identifiant du Modèle**: `solarlog_gateway`
- **Fabricant / Marque**: Solar-Log
- **Modèles Matériels Compatibles**: Solar-Log Base 15 / 100 / 2000, 300, 1200, 2000
- **Interface de Communication**: Modbus TCP Port 502, FC04 Input Registers (Slave ID: 1, 32-bit LE word order)

#### Données de Télémétrie Lues par GEMS
Total Plant AC Power (`3502` W), Daily Yield (`3508` Wh), Total Yield (`3516` Wh).

#### Consignes Pilotables & Données Écrites par GEMS
Supervision seule (Télémétrie en lecture seule)

#### Rôle Pratique & Automatisation GEMS
Intégration SCADA locale en lecture seule pour centrales PV Solar-Log existantes avec décodage des mots 32 bits little-endian sur registres FC04.

---

### 1.43 Hoymiles HiOne Hybrid Inverter & Storage

- **Identifiant du Modèle**: `hoymiles_hione`
- **Fabricant / Marque**: Hoymiles
- **Modèles Matériels Compatibles**: Hoymiles HiOne Hybrid Series (Experimental)
- **Interface de Communication**: Modbus TCP Port 502 / RS485 9600 8N1 (DTS stick)

#### Données de Télémétrie Lues par GEMS
Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé

#### Consignes Pilotables & Données Écrites par GEMS
Supervision seule (Télémétrie en lecture seule)

#### Rôle Pratique & Automatisation GEMS
Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle.

---

### 1.44 Ingeteam INGECON SUN (1Play / 3Play Storage Modbus TCP)

- **Identifiant du Modèle**: `ingeteam_inverter`
- **Fabricant / Marque**: Ingeteam
- **Modèles Matériels Compatibles**: INGECON SUN Storage 1Play / 3Play TL
- **Interface de Communication**: Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
PV generation (W), battery power (W) & SoC (%), grid active power (W), 3-phase currents/voltages.

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Local Modbus telemetry integration for Ingeteam INGECON SUN hybrid and PV inverters into live GEMS site balancing. (`expérimental`).

---

### 1.45 KOSTAL PIKO CI (30 / 50 / 60 / 100 Commercial Modbus TCP)

- **Identifiant du Modèle**: `kostal_piko_ci`
- **Fabricant / Marque**: KOSTAL
- **Modèles Matériels Compatibles**: PIKO CI 30 / 50 / 60 / 100 Commercial PV Inverters
- **Interface de Communication**: Modbus TCP Port 1502 (SunSpec map 40000+, Unit ID: 71)

#### Données de Télémétrie Lues par GEMS
Commercial PV active power (W), cumulative yield (kWh), and 3-phase AC voltages & currents via SunSpec.

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Read-only SunSpec Modbus TCP monitoring for commercial KOSTAL PIKO CI rooftop solar arrays. (`expérimental`).

---

### 1.46 Luxpower LXP-LB Hybrid Inverter (Modbus RTU / TCP)

- **Identifiant du Modèle**: `luxpower_inverter`
- **Fabricant / Marque**: Luxpower
- **Modèles Matériels Compatibles**: LuxpowerTek LXP-LB / SNA / ECO Hybrid Series
- **Interface de Communication**: Modbus RTU 19200 8N1 / TCP Port 502 (Unit ID: 1, FC04)

#### Données de Télémétrie Lues par GEMS
Solar PV power (W), battery charge/discharge power (W), battery SoC (%), grid power (W), cumulative energy (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Local FC04 input-register telemetry ingestion for Luxpower hybrid solar & battery systems. (`expérimental`).

---

### 1.47 Megarevo R / REVO Hybrid Inverter (Modbus RTU / TCP)

- **Identifiant du Modèle**: `megarevo_inverter`
- **Fabricant / Marque**: Megarevo
- **Modèles Matériels Compatibles**: Megarevo R8K / R10K / R15K / REVO Hybrid Inverters
- **Interface de Communication**: Modbus RTU 9600 8N1 / TCP Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
PV generation (W), battery power (W) & SoC (%), grid import/export power (W), and cumulative energy (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Local Modbus telemetry monitoring for Megarevo residential and light-commercial hybrid inverters. (`expérimental`).

---

### 1.48 Onduleur SMA Sunny Boy

- **Identifiant du Modèle**: `sma_sunnyboy`
- **Fabricant / Marque**: SMA
- **Modèles Matériels Compatibles**: Onduleurs string monophasés SMA Sunny Boy 1.5 / 2.0 / 2.5 / 3.0 / 3.6 / 4.0 / 5.0 / 6.0 & Smart Energy
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, Unit ID : 3)

#### Données de Télémétrie Lues par GEMS
Puissance active PV produite (W), rendement cumulé (kWh), courants AC par phase (A) et tensions réseau (V).

#### Consignes Pilotables & Données Écrites par GEMS
Limite de bridage actif de puissance (W / %) via les registres de contrôle SMA Modbus.

#### Rôle Pratique & Automatisation GEMS
Supervision locale en boucle fermée et bridage solaire sous la seconde pour les onduleurs string SMA Sunny Boy lors des prix spot négatifs, du mode zéro-injection et des ordres GRD.

---

### 1.49 SMA Sunny Tripower / Smart Energy

- **Identifiant du Modèle**: `sma_tripower`
- **Fabricant / Marque**: SMA
- **Modèles Matériels Compatibles**: SMA Sunny Tripower 3.0–25000TL, STP X, Sunny Tripower CORE1 (STP 50-40 / 50-41, 6 MPPT) et Sunny Tripower Smart Energy Hybride (5.0 / 6.0 / 8.0 / 10.0 SE)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, Unit ID : 3)

#### Données de Télémétrie Lues par GEMS
Puissance active PV (W), puissance charge/décharge batterie hybride (W), SOC batterie (%), puissance réseau (W), rendement cumulé (kWh), courants & tensions triphasés.

#### Consignes Pilotables & Données Écrites par GEMS
Limite de bridage actif (W / %) et consignes bidirectionnelles de charge/décharge batterie sur les modèles hybrides Smart Energy.

#### Rôle Pratique & Automatisation GEMS
Intégration triphasée résidentielle et tertiaire SMA Sunny Tripower assurant l'équilibrage du surplus solaire, le bridage sur prix négatifs, l'écrêtage de pointe et l'arbitrage EPEX.

---

### 1.50 Onduleur Solaire String Solis (Référence Principale)

- **Identifiant du Modèle**: `solis_inverter`
- **Fabricant / Marque**: Solis
- **Modèles Matériels Compatibles**: Onduleurs string réseau monophasés et triphasés Solis S5 / S6 (S5-GR1P, S5-GR3P, S6-GR1P, S6-GR3P)
- **Interface de Communication**: Modbus TCP via LAN / dongle Ginlong Wi-Fi/LAN ou RS-485 (Port par défaut : 502 ou 8899, Slave ID : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active PV DC & AC (W), énergie cumulée produite (kWh), courants AC triphasés (A) et tensions ligne (V).

#### Consignes Pilotables & Données Écrites par GEMS
Mode et consigne de bridage actif (W / % via les registres holding `3051`–`3052`) avec relâchement sécurisé automatique.

#### Rôle Pratique & Automatisation GEMS
Profil de référence principal pour les onduleurs string Solis : exécute un bridage actif sous la seconde durant les heures spot négatives, en zéro-injection et lors d'ordres d'effacement GRD.

---

### 1.51 Onduleur Solis Retrofit (Stockage AC) (Référence Principale)

- **Identifiant du Modèle**: `solis_retrofit`
- **Fabricant / Marque**: Solis
- **Modèles Matériels Compatibles**: Onduleurs de stockage retrofit couplés AC Solis RAI-3K-48ES-5G, S6-EA1P3.6K-L, S6-EA1P5K-L
- **Interface de Communication**: Modbus TCP via LAN / dongle Ginlong ou RS-485 (Port par défaut : 502 ou 8899, Slave ID : 1)

#### Données de Télémétrie Lues par GEMS
Puissance charge/décharge batterie couplée AC (W), SOC batterie (%), limites de puissance BMS temps réel (W), puissance compteur réseau (W) et énergie cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consignes de charge/décharge forcée (W) et mode opératoire dynamique respectant strictement les limites BMS.

#### Rôle Pratique & Automatisation GEMS
Profil de référence principal pour onduleurs retrofit couplés AC : ajoute l'écrêtage de pointe, l'absorption du surplus solaire et l'arbitrage EPEX Day-Ahead aux installations PV existantes.

---

### 1.52 Onduleur Hybride Tout-en-Un & Stockage LiFePO4 GSL Energy (GSL48-5.5K)

- **Identifiant du Modèle**: `gsl_energy_aio`
- **Fabricant / Marque**: GSL Energy
- **Modèles Matériels Compatibles**: GSL Energy GSL48-5.5K-20KWH (Unité Intégrée 5,5 kW / 48 VDC 15S LiFePO4 / 20 kWh), GSL-ESS, GSL-AIO et Série Hybride BT GSL-H
- **Interface de Communication**: RS-485 Modbus RTU (`9600 bps, 8N1`, Unit ID : `1`) ou Modbus TCP (`Port 502`) via passerelle Ethernet/Wi-Fi RS-485 DTU

#### Données de Télémétrie Lues par GEMS
Puissance PV solaire (W, adaptation automatique 1-MPPT / 2-MPPT), tension batterie LiFePO4 15S 48 V (V), puissance charge/décharge (W) & état de charge (SoC %), tension (V) & courant (A) AC réseau/onduleur, puissance charge (W), puissance réseau (W) et production PV du jour (kWh) via SRNE V1.7 (`0x0100`–`0x0111`, `0x0212`–`0x021F`, `0xF02F`) avec secours télémétrique automatique GSL-H Deye-1P.

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage actif charge/décharge batterie via registres SRNE V1.7 (`0xE204` Priorité de sortie, `0xE20F` Priorité de charge, `0xE205` Courant max charge secteur en `0,1 A`) avec déduplication d'écriture et restauration automatique des paramètres d'origine.

#### Rôle Pratique & Automatisation GEMS
Intègre les armoires tout-en-un GSL Energy dans l'autoconsommation locale GEMS, l'écrêtage capacitaire et la charge forcée EPEX heures creuses sans dépendance cloud. (`expérimental`).

---

### 1.53 Onduleur String Tertiaire / Centrale Hopewind (HSHV / HSNV / hopeSun)

- **Identifiant du Modèle**: `hopewind_inverter`
- **Fabricant / Marque**: Hopewind
- **Modèles Matériels Compatibles**: Hopewind HSHV385K-G02 (385 kW 1500 V PLC03/RS-485), Onduleurs String Tertiaires & Centrales HSHV / HSNV, Série hopeSun et HopeComBox PLC
- **Interface de Communication**: RS-485 Modbus RTU (`9600 bps, 8N1`, Unit ID : `1`) ou Modbus TCP (`Port 502`) via HopeComBox / PLC03 ou passerelle RS-485 Ethernet

#### Données de Télémétrie Lues par GEMS
Puissance active PV DC & AC (W, décodage haute capacité pour unités 385+ kW), puissance réactive AC (var), production journalière & cumulée (kWh) et tensions (V) & courants (A) triphasés via Protocole Hopewind 0237 (`40532`–`40551`, `40645`–`40647`) avec secours automatique vers `40300`, HopeComBox PLC (`2600`–`2617`) et SunSpec Modèles `101–103`.

#### Consignes Pilotables & Données Écrites par GEMS
Écrêtage dynamique de puissance active (`40011` Mode de régulation + `40013` Ratio `0,01 %` avec libération propre) et pilotage réactif (`40002` / `40005`), plus secours SunSpec Modèle `123`.

#### Rôle Pratique & Automatisation GEMS
Assure la supervision locale en boucle fermée, le bridage solaire sur prix négatifs, le zéro-injection et la conformité réactive GRD pour les centrales photovoltaïques Hopewind. (`expérimental`).

---

## 2. Systèmes Dédiés de Stockage d'Énergie par Batterie (BESS) (38 Appareils)

Les systèmes dédiés de stockage stationnaire (BESS) s'interfacent en Modbus TCP/RTU ou via des API HTTP REST locales pour superviser et piloter les batteries résidentielles et tertiaires indépendamment des onduleurs solaires. Ils fournissent en temps réel l'état de charge (SOC %), la puissance active et les limites dynamiques du BMS afin d'alimenter les algorithmes d'arbitrage, d'autoconsommation et d'écrêtement de pointe.

### 2.1 Siemens Junelight Batterie Intelligente

- **Identifiant du Modèle**: `siemens_junelight`
- **Fabricant / Marque**: Siemens
- **Modèles Matériels Compatibles**: Siemens Junelight Système Intelligent de Stockage d'Énergie par Batterie (3.3kWh – 19.8kWh)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge/décharge batterie (W), État de charge de la batterie (SOC %), Flux net de puissance réseau (W), État interne de la batterie.

#### Consignes Pilotables & Données Écrites par GEMS
Mode de fonctionnement EMS Siemens Junelight Batterie Intelligente et consignes de charge/décharge forcée (W).

#### Rôle Pratique & Automatisation GEMS
Intégration vérifiée avec le stockage résidentiel Siemens Junelight pour l'autoconsommation solaire, l'écrêtage des pointes et la charge en heures creuses.

---

### 2.2 Solarwatt (EnergyManager / MyReserve Matrix)

- **Identifiant du Modèle**: `solarwatt_storage`
- **Fabricant / Marque**: Solarwatt
- **Modèles Matériels Compatibles**: Solarwatt EnergyManager Pro, MyReserve Matrix Système de Stockage par Batterie
- **Interface de Communication**: API HTTP REST locale (Port par défaut : 80, JSON endpoint: /rest/kiwigrid/private/items)

#### Données de Télémétrie Lues par GEMS
Flux de puissance batterie (W), SOC batterie (%), Production solaire (W), Échange réseau (W), Énergie cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage local charge/décharge `/rest/items` et acquisition télémétrique Solarwatt EnergyManager / Reserve.

#### Rôle Pratique & Automatisation GEMS
Intégration LAN locale vérifiée sans cloud pour systèmes de stockage Solarwatt EnergyManager Pro et MyReserve / Battery flex.

---

### 2.3 sonnenBatterie (eco 6 / 8 / 10 / hybrid)

- **Identifiant du Modèle**: `sonnen_batterie`
- **Fabricant / Marque**: Sonnen
- **Modèles Matériels Compatibles**: sonnenBatterie eco 6, eco 8, eco 8.2, eco 10, sonnenBatterie hybrid 9.53
- **Interface de Communication**: API HTTP REST locale v1/v2 (Port par défaut : 80, JSON endpoint: /api/v2/status)

#### Données de Télémétrie Lues par GEMS
Puissance de charge/décharge batterie (W), SOC batterie (%), Production solaire PV (W), Injection / consommation réseau (W).

#### Consignes Pilotables & Données Écrites par GEMS
API locale v2 sonnenBatterie `PUT /api/v2/configurations` (`EM_OperatingMode=1` Manuel / `2` Autoconsommation) et `POST /api/v2/setpoint/charge|discharge/{W}`.

#### Rôle Pratique & Automatisation GEMS
Contrôle complet en boucle fermée pour sonnenBatterie eco 8 / 10 / performance : bascule proprement en mode API manuel lors de l'arbitrage forcé ou de l'écrêtage, puis rétablit l'autoconsommation autonome.

---

### 2.4 Duracell Energy Stockage Résidentiel

- **Identifiant du Modèle**: `duracell_energy`
- **Fabricant / Marque**: Duracell Energy
- **Modèles Matériels Compatibles**: Duracell Energy Dura5, DuraCharge, et Durai systèmes de stockage
- **Interface de Communication**: Modbus RTU / TCP via passerelle (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge / décharge batterie (W), État de charge de la batterie (SOC %), Flux de puissance réseau (W), Puissance AC onduleur (W).

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Télémétrie uniquement).

#### Rôle Pratique & Automatisation GEMS
Supervise l'état de charge (SOC) et les échanges de puissance des batteries résidentielles Duracell pour l'équilibrage du site et le routage du surplus solaire vers le VE.

---

### 2.5 Dyness Système de Stockage par Batterie

- **Identifiant du Modèle**: `dyness_battery`
- **Fabricant / Marque**: Dyness
- **Modèles Matériels Compatibles**: Dyness Tower, Powerbox F, DL5.0C, et A48100 batteries lithium résidentielles
- **Interface de Communication**: Modbus RTU / TCP via passerelle / Onduleur BMS Port (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge / décharge batterie (W), État de charge de la batterie (SOC %), Tension totale du pack (V), Courant (A), Températures des cellules (°C).

#### Consignes Pilotables & Données Écrites par GEMS
Mode EMS Modbus Dyness Tower / Powerbox / Junior Box et limites de puissance de charge/décharge (W).

#### Rôle Pratique & Automatisation GEMS
Intégration vérifiée BMS & PCS pour batteries Dyness HT/BT avec pilotage de charge et décharge en boucle fermée.

---

### 2.6 Elecnova Système BESS Tertiaire & Industriel

- **Identifiant du Modèle**: `elecnova_bess`
- **Fabricant / Marque**: Elecnova
- **Modèles Matériels Compatibles**: Elecnova ECO Series Armoires Extérieures BESS Tertiaires & Industrielles (50kW – 500kW)
- **Interface de Communication**: Modbus TCP via passerelle industrielle (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active batterie (W), État de charge de la batterie (SOC %), Puissance d'échange réseau (W), Énergie entrante / sortante cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Télémétrie uniquement).

#### Rôle Pratique & Automatisation GEMS
Supervise les flux de puissance, l'état de charge (SOC) et l'énergie cumulée des systèmes BESS tertiaires et industriels sur le tableau de bord en direct.

---

### 2.7 Goneo Système de Stockage Résidentiel

- **Identifiant du Modèle**: `goneo_storage`
- **Fabricant / Marque**: Goneo
- **Modèles Matériels Compatibles**: Goneo Systèmes Résidentiels Tout-en-Un de Stockage d'Énergie
- **Interface de Communication**: Modbus TCP / RTU via Wi-Fi/Ethernet Module (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge / décharge batterie (W), SOC batterie (%), Flux de puissance réseau (W), Énergie totale (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Télémétrie uniquement).

#### Rôle Pratique & Automatisation GEMS
Suit l'état de charge (SOC) et les flux de puissance du stockage résidentiel pour coordonner l'équilibrage des bornes VE et des relais.

---

### 2.8 Mastervolt MLI Ultra / Combi CZone

- **Identifiant du Modèle**: `mastervolt_storage`
- **Fabricant / Marque**: Mastervolt
- **Modèles Matériels Compatibles**: Mastervolt MLI Ultra Lithium-ion series, Mass Combi Ultra, CZone Modbus Bridge
- **Interface de Communication**: Modbus RTU / TCP via CZone Bridge / MasterBus gateway (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance batterie (W), SOC batterie (%), Puissance de sortie AC onduleur (W), tension du bus DC (V), courant batterie (A).

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Télémétrie uniquement).

#### Rôle Pratique & Automatisation GEMS
Assure le suivi télémétrique des systèmes batteries Mastervolt / CZone résidentiels, marins et sites isolés.

---

### 2.9 Power Sonic Stockage d'Énergie C&I

- **Identifiant du Modèle**: `powersonic_bess`
- **Fabricant / Marque**: Power Sonic
- **Modèles Matériels Compatibles**: Power Sonic PS-C&I et PowerBlock Système BESS Tertiaire & Industriel
- **Interface de Communication**: Modbus TCP via BMS/PCS Controller (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active batterie (W), État de charge de la batterie (SOC %), Flux de puissance réseau (W), Registres d'état de défaut.

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Télémétrie uniquement).

#### Rôle Pratique & Automatisation GEMS
Supervise les flux de puissance et l'état de charge (SOC) des systèmes BESS commerciaux sur le tableau de bord GEMS en direct.

---

### 2.10 Poweroad Stockage Résidentiel & C&I

- **Identifiant du Modèle**: `poweroad_storage`
- **Fabricant / Marque**: Poweroad
- **Modèles Matériels Compatibles**: Poweroad ERA, Centauri, et H-ES systèmes de stockage d'énergie résidentiels et tertiaires
- **Interface de Communication**: Modbus RTU / TCP via passerelle (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance batterie (W), État de charge de la batterie (SOC %), Flux réseau (W), Énergie entrante / sortante cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Télémétrie uniquement).

#### Rôle Pratique & Automatisation GEMS
Assure la supervision télémétrique des systèmes de stockage batterie résidentiels et tertiaires Poweroad.

---

### 2.11 Pylontech Stockage Batterie (US / Force)

- **Identifiant du Modèle**: `pylontech_storage`
- **Fabricant / Marque**: Pylontech
- **Modèles Matériels Compatibles**: Pylontech US2000, US3000, US5000, Force-H1, Force-H2, et Pelio series
- **Interface de Communication**: Modbus RTU / TCP via Onduleur Gateway ou SC0500/SC1000 controller (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge / décharge batterie (W), État de charge (SOC %), Tension du pack (V), Courant du pack (A), SOH (%).

#### Consignes Pilotables & Données Écrites par GEMS
Consignes BMS/EMS de puissance de charge et décharge Pylontech US2000/US3000/US5000 & Force-H1/H2 via Modbus TCP/RTU.

#### Rôle Pratique & Automatisation GEMS
Télémétrie et pilotage de puissance vérifiés en boucle fermée pour baies de stockage stationnaires basse et haute tension Pylontech.

---

### 2.12 Socomec SUNSYS C-System / HES BESS

- **Identifiant du Modèle**: `socomec_bess`
- **Fabricant / Marque**: Socomec
- **Modèles Matériels Compatibles**: Socomec SUNSYS C-System et SUNSYS HES L / XL Systèmes Industriels de Stockage d'Énergie
- **Interface de Communication**: Modbus TCP via Diris Digiware / BESS Controller (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active batterie (W), SOC batterie (%), Limites max. de charge/décharge BMS en direct (`0xC008`–`0xC009` W), Flux de puissance active réseau (W), Énergie cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage distant de puissance active PCS Socomec SUNSYS (`0xC100` Mode, `0xC101`–`0xC102` consigne S32 0,1 kW, chien de garde matériel `0xC103=300s`) avec repli SunSpec Modèle 124.

#### Rôle Pratique & Automatisation GEMS
Pilotage batterie C&I vérifié en boucle fermée pour Socomec SUNSYS HES L/XL et PCS+ : exécute l'écrêtage industriel des pointes, la protection capacitaire et l'arbitrage spot EPEX.

---

### 2.13 Sunwoda AtSmart Stockage d'Énergie

- **Identifiant du Modèle**: `sunwoda_energy`
- **Fabricant / Marque**: Sunwoda Energy
- **Modèles Matériels Compatibles**: Sunwoda AtSmart Système Batterie Résidentiel et Noah C&I BESS
- **Interface de Communication**: Modbus TCP via BMS Communication Hub (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge / décharge batterie (W), État de charge de la batterie (SOC %), Flux de puissance réseau (W), Température (°C).

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Télémétrie uniquement).

#### Rôle Pratique & Automatisation GEMS
Supervise l'état de charge et les échanges de puissance des batteries Sunwoda sur le tableau de bord GEMS en direct.

---

### 2.14 Sessy Batterie Intelligente (Stockage Domestique AC)

- **Identifiant du Modèle**: `sessy_battery`
- **Fabricant / Marque**: Sessy
- **Modèles Matériels Compatibles**: Sessy 5 kWh Batterie Domestique Modulaire Retrofit Couplée AC
- **Interface de Communication**: API HTTP REST locale avec authentification Basic (`/api/v1/power/status`, `/api/v1/power/active_strategy`, `/api/v1/power/setpoint`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge/décharge batterie (W), État de charge (SOC %), Énergie injectée (kWh), Tensions (V) & courants (A) efficaces par phase.

#### Consignes Pilotables & Données Écrites par GEMS
Sélection dynamique de stratégie (`POWER_STRATEGY_API` vs `POWER_STRATEGY_NOM`) et consigne signée en Watts (`-W` Charge / `+W` Décharge).

#### Rôle Pratique & Automatisation GEMS
Pilotage local sans cloud des batteries domestiques retrofit Sessy pour l'autoconsommation solaire, l'écrêtage capacitaire flamand et l'arbitrage spot EPEX.

---

### 2.15 Tesla Powerwall 2 / 3 & Backup Gateway (HTTPS local)

- **Identifiant du Modèle**: `tesla_powerwall`
- **Fabricant / Marque**: Tesla Energy
- **Modèles Matériels Compatibles**: Tesla Powerwall 2, Powerwall+, Powerwall 3 & Backup Gateway 2 (Stockage Domestique Stationnaire)
- **Interface de Communication**: API HTTPS locale de passerelle (`POST /api/login/Basic`, `GET /api/meters/aggregates`, `GET /api/system_status/soe`)

#### Données de Télémétrie Lues par GEMS
Puissance batterie (W), État d'énergie utile (SOC %), Puissance réseau du site (W), Puissance solaire (W), Énergie cumulée (kWh), Courants & tensions triphasés du site.

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Le micrologiciel local Gateway v23+ impose une télémétrie en lecture seule).

#### Rôle Pratique & Automatisation GEMS
Acquisition HTTPS locale haute vitesse des flux réseau, solaires et batterie Powerwall pour piloter la charge VE au surplus et la protection contre les pointes capacitaires.

---

### 2.16 VARTA pulse / neo / element Stockage Domestique

- **Identifiant du Modèle**: `varta_storage`
- **Fabricant / Marque**: VARTA
- **Modèles Matériels Compatibles**: VARTA pulse, VARTA pulse neo, VARTA element, VARTA element backup, VARTA link
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité : 255, Registres Holding `1066`–`1102` & `2065`–`2066`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge/décharge batterie (W), SOC batterie (%), Énergie chargée cumulée (kWh), Puissance du capteur réseau (W), Puissance du capteur PV raccordé (W).

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage de puissance active EMS VARTA (`2065` Commande : Charge/Décharge/Auto, `2066` Puissance W ; registre de repli `1074`).

#### Rôle Pratique & Automatisation GEMS
Contrôle Modbus TCP local en boucle fermée pour systèmes de stockage couplés AC VARTA : automatise la charge spot en heures creuses et l'écrêtage des pointes domestiques.

---

### 2.17 Zendure SolarFlow AC / Hyper 2000

- **Identifiant du Modèle**: `zendure_solarflow`
- **Fabricant / Marque**: Zendure
- **Modèles Matériels Compatibles**: Zendure Hyper 2000, SolarFlow 800, SolarFlow AB1000/AB2000, SolarFlow 2400 AC
- **Interface de Communication**: API HTTP JSON locale (`GET /properties/report`, `POST /properties/write`)

#### Données de Télémétrie Lues par GEMS
Puissance d'entrée solaire (W), Puissance de charge et décharge du pack batterie (W), État de charge (`electricLevel` %).

#### Consignes Pilotables & Données Écrites par GEMS
Mode Smart AC (`acMode` Charge/Décharge) et consignes progressives `inputLimit` / `outputLimit` en Watts (`0–2400 W`).

#### Rôle Pratique & Automatisation GEMS
Pilotage local 100 % sans cloud pour systèmes Zendure plug-in et couplés AC : absorbe le surplus photovoltaïque et décharge pour couvrir les pointes résidentielles du soir.

---

### 2.18 Sinexcel PWS PCS Bidirectionnel / BESS Tertiaire

- **Identifiant du Modèle**: `sinexcel_bess`
- **Fabricant / Marque**: Sinexcel
- **Modèles Matériels Compatibles**: Sinexcel PWS1-30K / 50K / 100K / 250K / 500K / 630K Convertisseurs PCS Bidirectionnels & Baies BESS Tertiaires
- **Interface de Communication**: Modbus TCP / RTU (Port par défaut : 502, ID d'unité : 1, Holding `100`–`113` & `600`–`610`)

#### Données de Télémétrie Lues par GEMS
Puissance active batterie (`106` 0.1 kW), SOC batterie (`109` 0.1%), Énergie déchargée cumulée (`110`–`111` 0.1 kWh), Limites max. de puissance charge/décharge BMS en direct (`112`–`113` 0.1 kW), Tensions & courants triphasés.

#### Consignes Pilotables & Données Écrites par GEMS
Marche/Veille PCS à distance (`600`), mode PQ à puissance constante (`601`), consigne signée de puissance active (`602` S16 0,1 kW) et chien de garde fail-safe de 60 s (`610`).

#### Rôle Pratique & Automatisation GEMS
Contrôle batterie industriel et C&I en boucle fermée pour convertisseurs de stockage Sinexcel PWS : automatise l'écrêtage haute puissance, la protection du transformateur réseau et l'arbitrage spot Day-Ahead.

---

### 2.19 Stockage Batterie Modbus Personnalisé (Profil Registres UI)

- **Identifiant du Modèle**: `custom_modbus_battery`
- **Fabricant / Marque**: Custom Modbus
- **Modèles Matériels Compatibles**: Toute batterie domestique stationnaire, convertisseur PCS ou passerelle BMS Modbus TCP ou RS-485 RTU configurée via l'Éditeur UI de Profils Registres certifié
- **Interface de Communication**: Modbus TCP / RTU (Port configurable ou bus `/dev/serial/by-id/*`, ID d'unité, lectures `FC03`/`FC04` & écritures optionnelles `FC06`/`FC16`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge/décharge batterie (W), SOC batterie (%), Limites max. BMS charge/décharge en direct (W), Énergie cumulée (kWh) et tensions/courants triphasés mappés via l'UI.

#### Consignes Pilotables & Données Écrites par GEMS
Consignes optionnelles signées ou séparées de puissance batterie (`battery_power_w`, `battery_charge_w`, `battery_discharge_w`), bornes min/max de sécurité, battement Watchdog et repli sécurisé en autoconsommation.

#### Rôle Pratique & Automatisation GEMS
Intègre des systèmes BESS Modbus résidentiels et tertiaires sur mesure dans l'arbitrage dynamique 24 h GEMS, l'écrêtement capacitaire flamand et l'absorption solaire à prix négatifs sans développement spécifique.

---

### 2.20 RCT Power Storage DC / AC

- **Identifiant du Modèle**: `rct_power`
- **Fabricant / Marque**: RCT Power
- **Modèles Matériels Compatibles**: Systèmes de stockage hybrides RCT Power Storage DC (4.0 / 6.0 / 8.0 / 10.0) & RCT Power Storage AC (4.0 / 6.0)
- **Interface de Communication**: Protocole Binaire Série sur TCP / HTTP Local — Port par défaut : 8899, Trames `0x2B` avec bourrage d'octets et contrôle CRC16-CCITT

#### Données de Télémétrie Lues par GEMS
Puissance solaire PV double MPPT (OID `0xB5317B78` & `0xAA9AA253` Float32 W), Puissance de charge / décharge batterie (OID `0x400F015B` W), Puissance active réseau (OID `0x91617C58` W), État de charge batterie (OID `0x959930BF` SOC %).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne externe d'offset de puissance batterie EMS (OID `0xBD008E29` Float32 W pour charge / décharge forcée) et Ratio proportionnel d'écrêtement d'injection solaire (OID `0x54B4684E` `0,0–1,0`).

#### Rôle Pratique & Automatisation GEMS
Pilotage local 100 % sans cloud sur port TCP 8899 pour systèmes allemands RCT Power Storage DC et Storage AC : orchestre l'arbitrage dynamique EPEX Spot, l'écrêtage des pointes résidentielles et la limitation d'injection PV Solarspitzengesetz / prix négatifs.

---

### 2.21 SENEC.Home V2.1 / V3 / P4

- **Identifiant du Modèle**: `senec_home`
- **Fabricant / Marque**: SENEC
- **Modèles Matériels Compatibles**: Systèmes de stockage d'énergie SENEC.Home V2.1, SENEC.Home V3 hybrid, SENEC.Home V3 hybrid duo et SENEC.Home P4
- **Interface de Communication**: API JSON Locale HTTPS / HTTP `lala.cgi` — Port par défaut : 80 / 443, Décodage typé Hex-IEEE754 (`fl_`, `u8_`, `i32_`) des objets `ENERGY` & `PM1OBJ1`

#### Données de Télémétrie Lues par GEMS
Puissance de production onduleur PV (`ENERGY.GUI_INVERTER_POWER` W), Puissance de charge / décharge batterie (`ENERGY.GUI_BAT_DATA_POWER` W), Puissance nette réseau prélevée / injectée (`ENERGY.GUI_GRID_POW` W), État de charge batterie (`ENERGY.GUI_BAT_DATA_FUEL_CHARGE` %), Tensions & courants directionnels triphasés EnfluRi (`PM1OBJ1.U_AC`, `I_AC`, `P_AC`).

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage local `POST /lala.cgi` de charge et décharge batterie (`ENERGY.SAFE_CHARGE_FORCE` & `ENERGY.SAFE_CHARGE_PROHIBIT`) pour la recharge spot en heures creuses et l'écrêtage de pointe.

#### Rôle Pratique & Automatisation GEMS
Intégration LAN locale zéro-cloud pour systèmes de stockage SENEC.Home : décode chaque seconde la télémétrie float32 hex-IEEE754 afin de piloter la recharge VE avec compensation solaire §14a EnWG, l'écrêtage de pointe et l'arbitrage tarifaire EPEX.

---

### 2.22 Pixii PowerShaper BESS (SunSpec TCP)

- **Identifiant du Modèle**: `pixii_powershaper`
- **Fabricant / Marque**: Pixii
- **Modèles Matériels Compatibles**: Pixii PowerShaper / PowerShaper2 C&I Cabinets
- **Interface de Communication**: Modbus TCP Port 502, SunSpec (Base 40000, Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
SunSpec Model `101–103` / `701` AC Charge/Discharge Power (W), Lifetime Energy (kWh), Phase V/I, Model `124` SOC (%) & Dynamic `WChaMax` Limits (W).

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage charge/décharge SunSpec Modèle `124` sécurisé (watchdog 300 s, dédupliqué avec rafraîchissement 120 s, retour sûr à `StorCtl_Mod = 0`).

#### Rôle Pratique & Automatisation GEMS
Supervision SunSpec TCP locale, limites dynamiques de puissance, écrêtage de pointe et arbitrage tarifaire dynamique pour armoires BESS Pixii PowerShaper.

---

### 2.23 Tesvolt TS / TPS / E-Series Commercial BESS

- **Identifiant du Modèle**: `tesvolt_bess`
- **Fabricant / Marque**: Tesvolt
- **Modèles Matériels Compatibles**: Tesvolt TS / TPS / TS-I / E-Series (Experimental)
- **Interface de Communication**: Modbus TCP Port 502 (Default Unit ID: 3)

#### Données de Télémétrie Lues par GEMS
SunSpec Model `101–103` / `701` + `124` SOC (%), with fallback to SMA Modbus storage registers (`31393`/`31395` W, `30775` W, `30845` %, `30529` Wh).

#### Consignes Pilotables & Données Écrites par GEMS
Supervision seule (Télémétrie en lecture seule)

#### Rôle Pratique & Automatisation GEMS
Supervision Modbus TCP locale expérimentale en lecture seule (SunSpec 101–103 / 701 + 124 avec secours registres SMA ; Unit ID `3` par défaut). Les écritures restent désactivées jusqu'à validation APU.

---

### 2.24 Kehua Tech iStoragE / BCS Commercial BESS

- **Identifiant du Modèle**: `kehua_bess`
- **Fabricant / Marque**: Kehua
- **Modèles Matériels Compatibles**: Kehua iStoragE / BCS C&I Series (Experimental)
- **Interface de Communication**: Modbus TCP Port 502 / RS485 9600 8N1

#### Données de Télémétrie Lues par GEMS
Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé

#### Consignes Pilotables & Données Écrites par GEMS
Supervision seule (Télémétrie en lecture seule)

#### Rôle Pratique & Automatisation GEMS
Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle.

---

### 2.25 ATESS HPS / PCS Commercial BESS

- **Identifiant du Modèle**: `atess_bess`
- **Fabricant / Marque**: ATESS
- **Modèles Matériels Compatibles**: ATESS HPS / PCS Commercial Series (Experimental)
- **Interface de Communication**: Modbus TCP Port 502 / RS485 9600 8N1

#### Données de Télémétrie Lues par GEMS
Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé

#### Consignes Pilotables & Données Écrites par GEMS
Supervision seule (Télémétrie en lecture seule)

#### Rôle Pratique & Automatisation GEMS
Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle.

---

### 2.26 Octave Energy Commercial BESS

- **Identifiant du Modèle**: `octave_bess`
- **Fabricant / Marque**: Octave Energy
- **Modèles Matériels Compatibles**: Octave Energy Circular, One, One Plus C&I Storage Systems (Experimental)
- **Interface de Communication**: Modbus TCP Port 5021 (cycle recommandé 3 s)

#### Données de Télémétrie Lues par GEMS
Puissance active AC (W), SOC batterie (%), limites dynamiques de charge/décharge (W), état BMS via SunSpec Modèle 65301 ; puissance réseau (W) optionnelle via Modèle 65303

#### Consignes Pilotables & Données Écrites par GEMS
Consigne de puissance active (Charge / Décharge / Maintien), consigne réactive (VAr), retour au mode par défaut, rafraîchissement watchdog 10 s

#### Rôle Pratique & Automatisation GEMS
Implémenté selon la spécification officielle Octave SunSpec Modèle 65301 (Octave Circular, One, One Plus) sur le port TCP 5021 avec rafraîchissement automatique du watchdog 10 s, bridage selon les limites BMS dynamiques et retour sécurisé au mode par défaut à l'arrêt. Conservé en statut `experimental` jusqu'à validation sur matériel réel.

---

### 2.27 iWell Cube / Mega Commercial BESS

- **Identifiant du Modèle**: `iwell_bess`
- **Fabricant / Marque**: iWell
- **Modèles Matériels Compatibles**: iWell Cube / Mega Commercial ESS (Experimental)
- **Interface de Communication**: Modbus TCP Port 502

#### Données de Télémétrie Lues par GEMS
Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé

#### Consignes Pilotables & Données Écrites par GEMS
Supervision seule (Télémétrie en lecture seule)

#### Rôle Pratique & Automatisation GEMS
Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle.

---

### 2.28 Hoymiles HoyUltra Commercial ESS

- **Identifiant du Modèle**: `hoymiles_hoyultra`
- **Fabricant / Marque**: Hoymiles
- **Modèles Matériels Compatibles**: Hoymiles HoyUltra C&I Cabinet (Experimental)
- **Interface de Communication**: Modbus TCP Port 502 / RS485 9600 8N1

#### Données de Télémétrie Lues par GEMS
Puissance active AC (W), énergie cumulée (kWh), SOC batterie (%) lorsque SunSpec Modèle 101–103 / 701 + 124 est activé

#### Consignes Pilotables & Données Écrites par GEMS
Supervision seule (Télémétrie en lecture seule)

#### Rôle Pratique & Automatisation GEMS
Supervision Modbus locale expérimentale en lecture seule (aucune écriture de consigne). Fonctionne dès que SunSpec Modbus est actif ; utilisez un profil Modbus personnalisé pour les tables de registres spécifiques au site en attendant la validation matérielle.

---

### 2.29 Atmoce M-Gateway / M-ELV Batterie AC & Micro-onduleur

- **Identifiant du Modèle**: `atmoce_bess`
- **Fabricant / Marque**: Atmoce
- **Modèles Matériels Compatibles**: Atmoce MC100, MC100-T, MG100 Gateway, SCU, M-ELV AC Battery & Microinverter (Modbus TCP v1.6)
- **Interface de Communication**: Modbus TCP Port 502 (ID d'unité par défaut : 1, Registres Holding Big-Endian `60027`–`60322`)

#### Données de Télémétrie Lues par GEMS
Puissance PV (`60069` U32 W), Puissance batterie (`60071` I32 W), Puissance réseau optionnelle (`60073` I32 W), SoC batterie (`60095` %), Énergie cumulée déchargée (`60172` U64 `0,01 kWh`, secours PV `60160`), Limites dynamiques charge/décharge (`60200`/`60202` U32 `10 W`).

#### Consignes Pilotables & Données Écrites par GEMS
Mode commande distante (`60301` : `0` local, `1` distant), Consigne batterie charge/décharge/maintien (`60316` I32 W) et Écrêtage puissance active PV (`60322` U32 W, `0xFFFFFFFF` illimité). Restaure le mode local à l'arrêt.

#### Rôle Pratique & Automatisation GEMS
Orchestration locale Modbus TCP pour stockage AC et micro-onduleurs Atmoce (`expérimental`, en attente de validation terrain).

---

### 2.30 EcoFlow PowerOcean (Modbus TCP)

- **Identifiant du Modèle**: `ecoflow_powerocean`
- **Fabricant / Marque**: EcoFlow
- **Modèles Matériels Compatibles**: EcoFlow PowerOcean 3-Phase Hybrid & DC Fit Storage
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
PV generation (W), battery power (W), battery SoC (%), grid active power (W), 3-phase currents/voltages.

#### Consignes Pilotables & Données Écrites par GEMS
EMS battery charge/discharge power setpoints and active PV export curtailment.

#### Rôle Pratique & Automatisation GEMS
Closed-loop residential PowerOcean storage dispatch for peak shaving, self-consumption, and dynamic tariff arbitrage. (`expérimental`).

---

### 2.31 BLUETTI EnergyPro 2000 / Balco 260 & 500 (Modbus TCP)

- **Identifiant du Modèle**: `bluetti_storage`
- **Fabricant / Marque**: BLUETTI
- **Modèles Matériels Compatibles**: BLUETTI EnergyPro 2000 / EP600 / EP760 / Balco Storage
- **Interface de Communication**: Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Battery power (W), battery SoC (%), PV input power (W), and grid exchange power (W).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Local zero-cloud telemetry ingestion for BLUETTI residential and balcony energy storage units. (`expérimental`).

---

### 2.32 Ferroamp EnergyHub & EnergyBank (Modbus TCP)

- **Identifiant du Modèle**: `ferroamp_energyhub`
- **Fabricant / Marque**: Ferroamp
- **Modèles Matériels Compatibles**: Ferroamp EnergyHub Wall / XL & EnergyBank DC Nanogrid
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
DC nanogrid solar PV power (W), battery power (W), SoC (%), 3-phase grid active power & currents.

#### Consignes Pilotables & Données Écrites par GEMS
Bidirectional battery charge/discharge power dispatch and active power limit control.

#### Rôle Pratique & Automatisation GEMS
Closed-loop Ferroamp DC nanogrid storage peak shaving, phase balancing, and dynamic spot-price optimization. (`expérimental`).

---

### 2.33 JK BMS (Jikong RS-485 Modbus V1.1)

- **Identifiant du Modèle**: `jk_bms`
- **Fabricant / Marque**: JK BMS
- **Modèles Matériels Compatibles**: JK-PB / Jikong Inverter BMS (RS-485 Modbus V1.1)
- **Interface de Communication**: Modbus RTU 115200/9600 8N1 or TCP gateway Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Pack voltage (V), pack current (A), calculated battery power (W), and pack SoC (%).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Direct local BMS telemetry monitoring for Jikong LiFePO4 battery packs without cloud dependency. (`expérimental`).

---

### 2.34 Seplos BMS 3.0 (BMS48100 / BMS48200 RS-485)

- **Identifiant du Modèle**: `seplos_bms`
- **Fabricant / Marque**: Seplos
- **Modèles Matériels Compatibles**: Seplos V3 48V LiFePO4 Rack BMS (100A / 200A)
- **Interface de Communication**: Modbus RTU 19200 8N1 or TCP gateway Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Pack voltage (V), pack current (A), computed battery power (W), and battery SoC (%).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Local RS-485 Modbus telemetry for Seplos V3 rack battery banks in hybrid installations. (`expérimental`).

---

### 2.35 PACE BMS Rack Battery (RS-485 Modbus)

- **Identifiant du Modèle**: `pace_bms`
- **Fabricant / Marque**: PACE
- **Modèles Matériels Compatibles**: PACE 48V LiFePO4 Rack BMS (Pylontech-class OEM packs)
- **Interface de Communication**: Modbus RTU 9600 8N1 or TCP gateway Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Pack voltage (V), pack current (A), battery power (W), and state of charge (%).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Direct RS-485 Modbus battery pack monitoring for PACE BMS rack storage modules. (`expérimental`).

---

### 2.36 Felicity Solar LiFePO4 (FLB48 / LPBF48 RS-485)

- **Identifiant du Modèle**: `felicity_battery`
- **Fabricant / Marque**: Felicity Solar
- **Modèles Matériels Compatibles**: Felicity Solar LPBF48 / FLB48 / LUX-E LiFePO4 Batteries
- **Interface de Communication**: Modbus RTU 9600 8N1 or TCP gateway Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Battery pack voltage (V), current (A), active power (W), and state of charge (%).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Local RS-485 telemetry ingestion for Felicity Solar LiFePO4 residential and commercial packs. (`expérimental`).

---

### 2.37 SMA Sunny Boy Storage

- **Identifiant du Modèle**: `sma_storage`
- **Fabricant / Marque**: SMA
- **Modèles Matériels Compatibles**: Onduleurs batterie couplés AC SMA Sunny Boy Storage 2.5 / 3.7 / 5.0 / 6.0
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, Unit ID : 3)

#### Données de Télémétrie Lues par GEMS
Puissance charge/décharge batterie (W), SOC batterie (%), puissance réseau (W), énergie cumulée (kWh), courants & tensions AC.

#### Consignes Pilotables & Données Écrites par GEMS
Consignes bidirectionnelles de charge/décharge batterie (W) et restauration du mode autonome via les registres SMA Modbus.

#### Rôle Pratique & Automatisation GEMS
Pilotage en boucle fermée pour batteries couplées AC SMA Sunny Boy Storage : écrête les pics quart-horaires capacitaires, stocke le surplus photovoltaïque et exécute l'arbitrage EPEX.

---

### 2.38 Système de Stockage Solis Retrofit (Référence Principale)

- **Identifiant du Modèle**: `solis_retrofit_battery`
- **Fabricant / Marque**: Solis
- **Modèles Matériels Compatibles**: Systèmes de stockage batterie couplés AC Solis RAI-3K-48ES-5G & S6-EA1P
- **Interface de Communication**: Modbus TCP via LAN / dongle Ginlong ou RS-485 (Port par défaut : 502 ou 8899, Slave ID : 1)

#### Données de Télémétrie Lues par GEMS
Puissance charge/décharge batterie (W), SOC batterie (%), limites BMS temps réel (W), puissance compteur réseau (W) et énergie cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consignes de charge/décharge forcée (W) et maintien de la réserve minimale dans le respect des limites BMS.

#### Rôle Pratique & Automatisation GEMS
Profil de référence principal pour batteries dédiées Solis Retrofit couplées AC : offre écrêtage de pointe sous la seconde, autoconsommation solaire et arbitrage dynamique EPEX.

---

## 3. Bornes de Recharge pour Véhicules Électriques (VE) & Wallbox (79 Appareils)

Les bornes de recharge VE communiquent via **bus de terrain Modbus TCP/RTU (intégration recommandée et privilégiée)**, **serveur WebSocket natif OCPP 1.6-J** ou **API HTTP REST locales**. Elles prennent en charge la modulation dynamique infra-seconde du courant (6 A à 32 A par pas de 0,1 A ou 1 A), la commutation automatique monophasé / triphasé (1,4 kW à 22 kW sur matériel compatible), le suivi du surplus solaire (mode Eco), l'écrêtement du tarif capacitaire flamand et la protection du disjoncteur principal. Point essentiel : l'intégration Modbus TCP permet à GEMS de réguler localement la vitesse de charge sans interrompre la connexion OCPP vers les plateformes externes de facturation CPO ou de remboursement employeur.

### 3.1 ABB Charger

- **Identifiant du Modèle**: `abb_charger`
- **Fabricant / Marque**: ABB
- **Modèles Matériels Compatibles**: ABB Terra AC Wallbox (TAC-W7, TAC-W11, TAC-W22 Series)
- **Interface de Communication**: Modbus TCP via Ethernet / Wi-Fi (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W, reg 0x401C), Énergie de session cumulée (kWh, reg 0x401E).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant de charge (A, reg 0x4100, 6 A à 32 A par pas de 1 mA).

#### Rôle Pratique & Automatisation GEMS
Modulation de courant sous la seconde via Modbus TCP : ajuste dynamiquement la charge selon le surplus solaire (mode Éco) et réduit instantanément lors des pointes capacitaires (mode Flandre), en parfaite coexistence avec les plateformes externes de facturation et remboursement.

---

### 3.2 ABL eM4 Single/Twin (SBCx)

- **Identifiant du Modèle**: `abl_em4_charger`
- **Fabricant / Marque**: ABL
- **Modèles Matériels Compatibles**: ABL Wallbox eM4 Single & eM4 Twin (avec contrôleur SBCx interne)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité : 255 ou 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W, reg 0x300D), Énergie totale (kWh, reg 0x300F).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant de charge (A, reg 0x3001, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Contrôle Modbus direct : module le courant sur borne simple ou double prise pour suivre le surplus solaire et respecter les limites capacitaires flamandes sans interrompre la facturation professionnelle.

---

### 3.3 ABL eMH1 / eMH2 / eMH3

- **Identifiant du Modèle**: `abl_emh_charger`
- **Fabricant / Marque**: ABL
- **Modèles Matériels Compatibles**: ABL Wallbox eMH1, eMH2, eMH3 Series (avec RS485-to-Ethernet Bridge)
- **Interface de Communication**: Pont Modbus RTU sur TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation du courant de charge (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Intègre les bornes ABL eMH existantes et récentes pour offrir une charge asservie au surplus solaire et un écrêtage automatisé des pointes.

---

### 3.4 AUTEL AC MaxiCharger

- **Identifiant du Modèle**: `autel_charger`
- **Fabricant / Marque**: AUTEL
- **Modèles Matériels Compatibles**: Autel MaxiCharger AC Compact / MaxiCharger AC Wallbox (7.4kW, 11kW, 22kW)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887, ws://<EMS-IP>:8887/<ChargePointID>)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session (kWh), État de connexion du véhicule, Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Charge résidentielle autonome via OCPP natif : adapte la vitesse de charge à l'excédent solaire et suspend la session durant les périodes de pointe tarifaire.

---

### 3.5 Alfen NG9xx

- **Identifiant du Modèle**: `alfen_charger`
- **Fabricant / Marque**: Alfen
- **Modèles Matériels Compatibles**: Alfen NG9xx — Eve Single Pro-line, Eve Single S-line, Eve Double Pro-line (Direct Modbus TCP)
- **Interface de Communication**: Modbus TCP / licence Active Load Balancing (Port par défaut : 502, ID esclave : 1 ; détecte automatiquement la prise 2 sur l'Unit ID 2 sur Alfen Eve Double Pro-line, ou ajoutez la prise 2 séparément en Unit ID 2 pour des baies Fleet indépendantes)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie totale (kWh), Courants de charge par phase (A) et statut/puissance en direct par prise sur les bornes Eve Double.

#### Consignes Pilotables & Données Écrites par GEMS
Courant max. esclave Modbus (`1210` Float32 IEEE-754 en A avec chien de garde), commutation de phases par contacteur (`1215`: `1` = Monophasé, `3` = Triphasé) et pilotage de mode indépendant par prise sur Eve Double.

#### Rôle Pratique & Automatisation GEMS
Intégration Modbus TCP privilégiée au Benelux pour Alfen Eve Single & Double Pro-line : détection automatique 2 prises sur Eve Double, suivi du surplus solaire sous la seconde, protection du disjoncteur principal et commutation automatique 1P/3P.

---

### 3.6 Alpitronic Hypercharger

- **Identifiant du Modèle**: `alpitronic_charger`
- **Fabricant / Marque**: Alpitronic
- **Modèles Matériels Compatibles**: Alpitronic Hypercharger HYC50, HYC150, HYC300, HYC400 Chargeurs Rapides DC
- **Interface de Communication**: Modbus TCP / OCPP 1.6-J (Port par défaut : 502 ou 8887, ID d'unité : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge DC (kW/W), Énergie délivrée cumulée (kWh), État du connecteur.

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique de puissance de charge (kW / A consignes).

#### Rôle Pratique & Automatisation GEMS
Limite dynamiquement la puissance de charge rapide DC afin de rester strictement sous la capacité de raccordement du site et les plafonds capacitaires flamands.

---

### 3.7 BMW i Wallbox (Connect/Pro)

- **Identifiant du Modèle**: `bmw_charger`
- **Fabricant / Marque**: BMW
- **Modèles Matériels Compatibles**: BMW i Wallbox Connect, BMW i Wallbox Pro (Modbus TCP / UDP)
- **Interface de Communication**: Modbus TCP via LAN (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie de session (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne dynamique de courant (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Régulation locale du courant sur réseau LAN ; coordonne la charge avec la production solaire domestique et les heures creuses EPEX.

---

### 3.8 Bender Charger

- **Identifiant du Modèle**: `bender_charger`
- **Fabricant / Marque**: Bender
- **Modèles Matériels Compatibles**: Bender CC612, CC613 Contrôleurs de Charge (intégrés dans diverses bornes OEM)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie de session (kWh), État du signal pilote.

#### Consignes Pilotables & Données Écrites par GEMS
Limite HEMSw Bender CC612 / CC613 (`1001` 0,1 A sur FW >= 4.70, repli `1000` 1 A) et commutation dynamique monophasé / triphasé (`1002`).

#### Rôle Pratique & Automatisation GEMS
Pilotage Modbus TCP local direct des contrôleurs de charge Bender CC612/CC613 (OEM EBEE, Compleo, Mennekes) avec modulation au dixième d'ampère et commutation solaire 1P/3P.

---

### 3.9 Blitzpower / Phoenix CharX

- **Identifiant du Modèle**: `blitzpower_charger`
- **Fabricant / Marque**: Blitzpower
- **Modèles Matériels Compatibles**: Blitzpower AC Wallbox Series (Phoenix Contact CHARX architecture)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation du courant de charge (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Régulation rapide par registres Modbus : module les consignes de courant pour la charge au surplus solaire et l'écrêtage des pointes.

---

### 3.10 Delta AC MAX / SLIM / Chargeur Ultra-Rapide

- **Identifiant du Modèle**: `delta_charger`
- **Fabricant / Marque**: Delta
- **Modèles Matériels Compatibles**: Delta AC MAX Basic/Smart (7.4kW/11kW/22kW), Delta SLIM, Chargeurs VE Ultra-Rapides
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie totale (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne de courant de charge (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Module la consigne de courant de la wallbox Delta via Modbus TCP ; optimise la vitesse de charge pour absorber la production solaire sans prélever d'électricité coûteuse sur le réseau.

---

### 3.11 EN+ Borne de Recharge VE AC

- **Identifiant du Modèle**: `enplus_charger`
- **Fabricant / Marque**: EN+
- **Modèles Matériels Compatibles**: EN+ Borne de Recharge VE AC Series (Home / Commercial Series)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation du courant de charge (A, 6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Suivi solaire autonome et écrêtage des pointes via des commandes locales OCPP SetChargingProfile.

---

### 3.12 ETEK EKEPC2-C/S Contrôleur de Charge

- **Identifiant du Modèle**: `etek_charger`
- **Fabricant / Marque**: ETEK
- **Modèles Matériels Compatibles**: ETEK EKEPC2-C / EKEPC2-S Contrôleur de Charge Intelligent (Modbus RTU/TCP)
- **Interface de Communication**: Modbus TCP via passerelle (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie de session (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Écriture directe de registres Modbus ajustant l'intensité de charge en temps réel selon le bilan énergétique du bâtiment.

---

### 3.13 EVBox Elvi / Livo / BusinessLine

- **Identifiant du Modèle**: `evbox_charger`
- **Fabricant / Marque**: EVBox
- **Modèles Matériels Compatibles**: EVBox Elvi, EVBox Livo, EVBox BusinessLine (OCPP 1.6-J)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887, ws://<EMS-IP>:8887/<ChargePointID>)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie totale délivrée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État du connecteur.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Prise en charge OCPP native complète pour EVBox : module dynamiquement le courant par pas de 1 A pour absorber le solaire en toiture et éviter les pénalités capacitaires.

---

### 3.14 Easee Charger

- **Identifiant du Modèle**: `easee_charger`
- **Fabricant / Marque**: Easee
- **Modèles Matériels Compatibles**: Easee Home, Easee Charge (Cloud REST API)
- **Interface de Communication**: Easee Cloud REST API (Authentification par identifiants cloud)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie totale de session (kWh), État de la borne.

#### Consignes Pilotables & Données Écrites par GEMS
Courant dynamique circuit/borne via API Easee (6–32 A), `pause_charging` / `resume_charging` de session et commutation automatique `phaseMode` monophasé / triphasé.

#### Rôle Pratique & Automatisation GEMS
Pilotage intelligent vérifié pour Easee Home, Charge et Charge Lite/Up : module l'intensité, met en pause/reprend proprement la session et bascule automatiquement entre 1 phase et 3 phases.

---

### 3.15 Enovates SingleWallBox

- **Identifiant du Modèle**: `enovates_charger`
- **Fabricant / Marque**: Enovates
- **Modèles Matériels Compatibles**: Enovates SingleWallBox (Modbus TCP)
- **Interface de Communication**: Modbus TCP via LAN (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie totale (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne dynamique de courant (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Contrôle Modbus local direct ; fonctionne en harmonie avec les plateformes de facturation CPO externes pendant que GEMS assure l'équilibrage local et l'écrêtage.

---

### 3.16 Ensto Chago Wallbox / Pro

- **Identifiant du Modèle**: `ensto_charger`
- **Fabricant / Marque**: Ensto
- **Modèles Matériels Compatibles**: Ensto Chago Wallbox, Ensto One, Ensto Pro Series (Modbus TCP)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie totale (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation du courant de charge (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Borne résidentielle et tertiaire scandinave haute fiabilité ; ajuste le courant de charge pour respecter le raccordement électrique et capter le surplus solaire.

---

### 3.17 Etrel INCH / sonnenCharger

- **Identifiant du Modèle**: `etrel_charger`
- **Fabricant / Marque**: Etrel
- **Modèles Matériels Compatibles**: Etrel INCH Pro, Etrel INCH Lite, sonnenCharger (Modbus TCP)
- **Interface de Communication**: Modbus TCP via Ethernet (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie de session (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne dynamique de courant (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Régulation locale Modbus TCP ; optimise la charge en coordination avec l'état des batteries domestiques et la production solaire.

---

### 3.18 Fronius Wattpilot (Home / Go)

- **Identifiant du Modèle**: `fronius_wattpilot`
- **Fabricant / Marque**: Fronius
- **Modèles Matériels Compatibles**: Fronius Wattpilot Home (11J/22J), Fronius Wattpilot Go (11J/22J)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Pilote le Wattpilot en mode 100 % sans cloud directement connecté à GEMS ; prend en charge la commutation dynamique monophasé/triphasé et le suivi du surplus solaire.

---

### 3.19 GoodWe HCA Series EV Wallbox (Gen 2)

- **Identifiant du Modèle**: `goodwe_charger`
- **Fabricant / Marque**: GoodWe
- **Modèles Matériels Compatibles**: GoodWe HCA Series EV Wallbox (Gen 2 Modbus TCP)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie de session (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne de courant de charge (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Coordonne les wallbox GoodWe avec les onduleurs hybrides GoodWe ; priorise la charge de la batterie domestique avant de diriger l'excédent vers le véhicule.

---

### 3.20 Hager witty (one / plus / pro / park 2)

- **Identifiant du Modèle**: `hager_charger`
- **Fabricant / Marque**: Hager
- **Modèles Matériels Compatibles**: Hager witty, witty one, witty plus, witty pro, witty park 2 (OCPP 1.6-J)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie de session (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Gestion résidentielle sans cloud des bornes Hager witty avec suivi de l'excédent solaire et écrêtage du tarif capacitaire flamand.

---

### 3.21 Huawei FusionCharge (SCharger-7KS / 22KT)

- **Identifiant du Modèle**: `huawei_scharger`
- **Fabricant / Marque**: Huawei
- **Modèles Matériels Compatibles**: Huawei FusionCharge AC Wallbox (SCharger-7KS Monophasé, SCharger-22KT Triphasé)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887, ws://<EMS-IP>:8887/<ChargePointID>)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie de session (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État du câble.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Pilotage local direct de la borne Huawei FusionCharge sans cloud FusionSolar requis : se coordonne parfaitement avec les onduleurs Huawei SUN2000 et batteries LUNA2000 pour charger à 100 % à l'énergie solaire.

---

### 3.22 KEBA KeContact P30/P40

- **Identifiant du Modèle**: `keba_charger`
- **Fabricant / Marque**: KEBA
- **Modèles Matériels Compatibles**: KEBA KeContact P30 (c-series, x-series), KeContact P40 Series (Modbus TCP / UDP)
- **Interface de Communication**: Modbus TCP via LAN (Port par défaut : 502, ID d'unité : 255)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W, reg 1020), Énergie totale (kWh, reg 1036).

#### Consignes Pilotables & Données Écrites par GEMS
Courant de charge en milliampères (`5004`), autorisation (`5014`) et commutation de phases KeContact S10 (`5050=3`, `5052=0/1`) sur KEBA KeContact P30 séries x/c & P40.

#### Rôle Pratique & Automatisation GEMS
Contrôle Modbus TCP haute précision au milliampère (1 mA) et commutation de phases 1P/3P pour bornes KEBA KeContact P30 et P40.

---

### 3.23 Mennekes AMTRON (4You / 4Business / ACU / AMEDIO)

- **Identifiant du Modèle**: `mennekes_ocpp`
- **Fabricant / Marque**: Mennekes
- **Modèles Matériels Compatibles**: Mennekes AMTRON 4You, AMTRON 4Business, AMTRON Professional, AMEDIO (OCPP 1.6-J)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie totale (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Pilotage OCPP universel des gammes modernes Mennekes ; permet la charge 100 % solaire et la prévention des pointes capacitaires flamandes.

---

### 3.24 Mennekes AMTRON (Xtra / Premium / HCC3 Modbus)

- **Identifiant du Modèle**: `mennekes_modbus`
- **Fabricant / Marque**: Mennekes
- **Modèles Matériels Compatibles**: Mennekes AMTRON Xtra, AMTRON Premium, HCC3 Controller Series (Modbus TCP)
- **Interface de Communication**: Modbus TCP via LAN (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant de charge (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Contrôle Modbus local direct pour bornes Mennekes premium ; élimine toute latence cloud pour un écrêtage instantané des pointes.

---

### 3.25 Mercedes-Benz Wallbox

- **Identifiant du Modèle**: `mercedes_wallbox`
- **Fabricant / Marque**: Mercedes-Benz
- **Modèles Matériels Compatibles**: Mercedes-Benz Wallbox (Home AC Charger, jusqu'à 22kW)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation du courant de charge (A, 6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Recharge domestique autonome pour Mercedes-Benz Wallbox ; s'intègre directement dans l'équilibrage dynamique de charge GEMS.

---

### 3.26 NRGkick (Gen 2)

- **Identifiant du Modèle**: `nrgkick_gen2`
- **Fabricant / Marque**: NRGkick
- **Modèles Matériels Compatibles**: NRGkick Gen 2 Chargeur VE Intelligent Mobile & Mural (Local Modbus TCP / Wi-Fi)
- **Interface de Communication**: Modbus TCP via Wi-Fi local (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie délivrée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation du courant de charge (A, 6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Régulation Modbus TCP locale pour chargeurs mobiles/muraux NRGkick ; ajuste automatiquement la consigne de courant selon le surplus solaire.

---

### 3.27 OCPP Charger

- **Identifiant du Modèle**: `ocpp_charger`
- **Fabricant / Marque**: Générique
- **Modèles Matériels Compatibles**: Universelle Générique OCPP 1.6-J Borne de Recharge VE Intelligente (Toute borne compatible OCPP 1.6-J)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (`ws://<EMS-IP>:8887/<ChargePointID>` ou `ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>`)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie délivrée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État du connecteur et de la transaction.

#### Consignes Pilotables & Données Écrites par GEMS
Profil standardisé OCPP 1.6-J SetChargingProfile (consignes de courant : pause 0 A et 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Système central agnostique : prend en charge des centaines de bornes résidentielles et tertiaires conformes OCPP 1.6-J et applique des profils de charge dynamiques selon la stratégie GEMS.

---

### 3.28 Peblar Borne de Recharge VE (Home / Business / Plus)

- **Identifiant du Modèle**: `peblar_charger`
- **Fabricant / Marque**: Peblar
- **Modèles Matériels Compatibles**: Peblar Home, Peblar Business, Peblar Plus (Modbus TCP Direct)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne dynamique de courant (A, 6 A à 32 A par pas de 0,1 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Wallbox d'ingénierie néerlandaise : permet à GEMS d'ajuster le courant sous la seconde en Modbus TCP tout en maintenant la refacturation professionnelle split-billing en parallèle.

---

### 3.29 Phoenix Contact Charx Charger

- **Identifiant du Modèle**: `phoenix_charger`
- **Fabricant / Marque**: Phoenix Contact
- **Modèles Matériels Compatibles**: Phoenix Contact CHARX SEC / EV-CC-AC1-M3 Series (Modbus TCP)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie totale de session (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Limite de courant de charge Modbus et registre/bobine d'autorisation sur Phoenix Contact CHARX SEC-3000 / EV-CC.

#### Rôle Pratique & Automatisation GEMS
Équilibrage de charge industriel local en Modbus TCP et recharge au surplus solaire pour contrôleurs Phoenix Contact CHARX.

---

### 3.30 Phoenix Contact EV-CC / CHARX (Modbus TCP)

- **Identifiant du Modèle**: `phoenix_contact_evcc`
- **Fabricant / Marque**: Phoenix Contact
- **Modèles Matériels Compatibles**: Phoenix Contact EV-CC-AC1-M3 / CHARX Control Modular (Modbus TCP)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie totale (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Écritures directes de registres Modbus pour moduler l'intensité de charge aux fins d'écrêtage et de suivi solaire.

---

### 3.31 Borne CPO Externe (OCPP 1.6-J)

- **Identifiant du Modèle**: `generic_cpo_ocpp`
- **Fabricant / Marque**: OCPP Générique
- **Modèles Matériels Compatibles**: AC Wallbox Series compatible OCPP 1.6-J et remboursement CPO externe
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (`ws://<EMS-IP>:8080/api/ocpp/<ChargePointID>`)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie délivrée (kWh), Courants et tensions triphasés.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Recharge intelligente locale et arbitrage de charge via proxy OCPP transparent avec les plateformes de facturation CPO externes selon le surplus solaire et les limites du disjoncteur.

---

### 3.32 Porsche Wallbox / Mobile Charger Connect

- **Identifiant du Modèle**: `porsche_wallbox`
- **Fabricant / Marque**: Porsche
- **Modèles Matériels Compatibles**: Porsche Mobile Charger Connect, Porsche Wallbox (OCPP 1.6-J)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie délivrée (kWh), Courants et tensions triphasés.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Connecte directement les bornes Porsche à GEMS sans abonnement et applique strictement les plafonds capacitaires flamands.

---

### 3.33 RAEDIAN Gemini AC Wallbox

- **Identifiant du Modèle**: `raedian_gemini`
- **Fabricant / Marque**: RAEDIAN
- **Modèles Matériels Compatibles**: RAEDIAN Gemini Borne AC Double Prise Tertiaire & Flotte (Jusqu'à 2x 22kW, 44kW total)
- **Interface de Communication**: Modbus TCP uniquement via LAN (Port par défaut : 502, ID esclave : 1 ; Firmware V1.0.3+ ; max. 1 connexion TCP simultanée ; Modbus RTU non pris en charge)

#### Données de Télémétrie Lues par GEMS
Puissance active combinée (W), Puissance de charge individuelle Prise 1 & Prise 2 (W), Énergie de session par prise (kWh), Courants triphasés individuels pour Prise 1 (L1, L2, L3) et Prise 2 (L1, L2, L3 en A), tensions triphasées, état CEI 61851 par prise, verrouillage câble & codes d'erreur.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant global de la borne (0 A à 64 A par pas de 1 A ; <6 A suspend la charge, 6 A–12 A active une prise, >=12 A répartit équitablement sur les deux prises), Démarrage/Arrêt & mode indépendants par prise (Eco / Rapide / Arrêt).

#### Rôle Pratique & Automatisation GEMS
Gestion dynamique avancée double prise : coordonne la limite globale de 0 A à 64 A afin que les deux véhicules partagent équitablement la capacité disponible, gère le démarrage/arrêt indépendant par prise sans interrompre l'autre prise et protège les fusibles principaux tout en maximisant l'autoconsommation solaire.

---

### 3.34 RAEDIAN NEO / NEX AC Wallbox

- **Identifiant du Modèle**: `raedian_charger`
- **Fabricant / Marque**: RAEDIAN
- **Modèles Matériels Compatibles**: RAEDIAN NEO Series, RAEDIAN NEX Series AC Smart Wallbox (7.4kW, 11kW, 22kW)
- **Interface de Communication**: Modbus TCP via LAN ou Wi-Fi (Port par défaut : 502) ou RS-485 Modbus RTU (9600 8N1 ; ID esclave par défaut : 1 ou 2 ; Firmware V1.3.3+ ; max. 1 connexion TCP simultanée)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge en temps réel (W), Énergie de session (kWh), Courants de charge triphasés (L1, L2, L3 en A), Tensions de charge triphasées (L1, L2, L3 en V), État CEI 61851, verrouillage câble & codes d'erreur.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (6 A à 32 A par pas de 1 A ; <6 A met la session en pause), Démarrage/Arrêt & pause/reprise automatiques de session.

#### Rôle Pratique & Automatisation GEMS
Intégration phare Modbus TCP/RTU de référence : interroge les tensions, courants triphasés et états CEI 61851 en une seule requête groupée ; la modulation sous la seconde par pas de 1 A réagit instantanément au surplus solaire et aux pointes capacitaires flamandes.

---

### 3.35 SMA Borne de Recharge VE (7.4 / 22 / eCharger)

- **Identifiant du Modèle**: `sma_evcharger`
- **Fabricant / Marque**: SMA
- **Modèles Matériels Compatibles**: SMA Borne de Recharge VE 7.4, SMA Borne de Recharge VE 22
- **Interface de Communication**: API HTTP REST locale (Port par défaut : 80 / 443)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie cumulée (kWh), Courants triphasés (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Lecture seule (Télémétrie uniquement — la borne SMA Borne de Recharge VE requiert SEMP/SHM2 pour le pilotage actif).

#### Rôle Pratique & Automatisation GEMS
Supervise en temps réel la puissance appelée et l'énergie de session du SMA EV Charger pour le bilan énergétique global du foyer.

---

### 3.36 Schneider Electric EVlink (Wallbox / Pro AC)

- **Identifiant du Modèle**: `schneider_evlink`
- **Fabricant / Marque**: Schneider Electric
- **Modèles Matériels Compatibles**: Schneider Electric EVlink Wallbox, EVlink Pro AC, EVlink Smart Wallbox (OCPP 1.6-J)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Régulation native des consignes OCPP assurant une charge fluide au surplus solaire et la prévention des pointes capacitaires.

---

### 3.37 Siemens VersiCharge GEN3 Wallbox

- **Identifiant du Modèle**: `siemens_versicharge`
- **Fabricant / Marque**: Siemens
- **Modèles Matériels Compatibles**: Siemens VersiCharge GEN3 AC Smart Wallbox (Commercial & Residential 7.4kW - 22kW)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887, ws://<EMS-IP>:8887/<ChargePointID>)

#### Données de Télémétrie Lues par GEMS
Puissance en temps réel (W), Énergie cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Relie la borne Siemens VersiCharge GEN3 à GEMS via OCPP pour exécuter l'écrêtage flamand et le suivi du surplus solaire.

---

### 3.38 Sigenergy SigenStor EVAC / EVDC Charger

- **Identifiant du Modèle**: `sigenergy_evac`
- **Fabricant / Marque**: Sigenergy
- **Modèles Matériels Compatibles**: Sigenergy Sigen EVAC AC Wallbox, Sigen EVDC Chargeur Rapide Bidirectionnel
- **Interface de Communication**: Modbus TCP via Sigen Gateway (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie de session (kWh), Courants et tensions triphasés.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (A, 6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Contrôle Modbus direct de la charge VE Sigen en parfaite coordination avec la batterie SigenStor pour absorber l'excédent photovoltaïque.

---

### 3.39 SmartEVSE v2 / v3 (HTTP / Modbus)

- **Identifiant du Modèle**: `smartevse_charger`
- **Fabricant / Marque**: SmartEVSE
- **Modèles Matériels Compatibles**: SmartEVSE v2, SmartEVSE v3 Contrôleur de Charge VE Open-Source
- **Interface de Communication**: API HTTP REST locale / Modbus TCP (Port par défaut : 80, REST endpoint: /add)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie totale (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État du signal pilote.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant (A, 6 A à 32 A via /add?current=X), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Modulation locale des consignes via API REST permettant aux contrôleurs open-source de charger à 100 % au surplus solaire sans compte cloud.

---

### 3.40 SolarEdge Borne de Recharge VE

- **Identifiant du Modèle**: `solaredge_evse`
- **Fabricant / Marque**: SolarEdge
- **Modèles Matériels Compatibles**: SolarEdge Home Borne de Recharge VE (Onduleur-chargeur intégré & borne AC autonome)
- **Interface de Communication**: Modbus TCP via onduleur SolarEdge ou module autonome (Port par défaut : 502 / 1502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne dynamique de courant (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Synchronise la vitesse de charge avec la production de l'onduleur SolarEdge tout en protégeant le disjoncteur principal du logement.

---

### 3.41 Veton / Phoenix CharX

- **Identifiant du Modèle**: `veton_charger`
- **Fabricant / Marque**: Veton
- **Modèles Matériels Compatibles**: Veton One, Veton Two, Veton Wallbox Series (Bornes Design Haut de Gamme)
- **Interface de Communication**: Modbus TCP via contrôleur Phoenix Contact CHARX interne (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie de session (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant de charge (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Écriture directe de registres Modbus TCP assurant une charge au surplus solaire fluide et un écrêtage précis sur les bornes architecturales Veton.

---

### 3.42 Volkswagen / Elli / Skoda / SEAT (ID. Charger Connect / Pro)

- **Identifiant du Modèle**: `elli_charger`
- **Fabricant / Marque**: Volkswagen / Elli
- **Modèles Matériels Compatibles**: Volkswagen ID. Charger Connect / Pro, Elli Charger, Skoda iV Charger, SEAT Charger
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887, ws://<EMS-IP>:8887/<ChargePointID>)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie totale de session (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État du câble.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant via SetChargingProfile (6 A à 32 A), Commutation de phases (1P / 3P).

#### Rôle Pratique & Automatisation GEMS
Intégration directe au serveur OCPP natif : permet aux bornes ID. Charger du groupe VW de charger au pur surplus solaire et d'éviter les pointes capacitaires sans abonnement cloud constructeur.

---

### 3.43 Wallbox Pulsar/Commander

- **Identifiant du Modèle**: `wallbox_charger`
- **Fabricant / Marque**: Wallbox
- **Modèles Matériels Compatibles**: Wallbox Pulsar Plus, Pulsar Max, Commander 2, Copper SB (Wallbox Cloud REST API)
- **Interface de Communication**: Cloud REST API (Authentification par identifiants Wallbox Cloud)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie totale (kWh), État de la borne.

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique d'intensité (6–32 A) via API Wallbox `PUT /v2/charger/{id}` et `POST /v3/chargers/{id}/remote-action` (`action: 1` Reprise / `2` Pause).

#### Rôle Pratique & Automatisation GEMS
Modulation de courant vérifiée en boucle fermée et mise en pause/reprise automatique de session pour Wallbox Pulsar Plus, Pulsar Max, Copper SB et Commander 2.

---

### 3.44 Webasto Next Charger

- **Identifiant du Modèle**: `webasto_charger`
- **Fabricant / Marque**: Webasto
- **Modèles Matériels Compatibles**: Webasto Next, Webasto Live, Webasto Unite (Modbus TCP Direct)
- **Interface de Communication**: Modbus TCP via LAN ou Wi-Fi (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W, reg 5000), Énergie fournie sur la session (kWh, reg 5002).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant de charge (A, reg 5004, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Contrôle Modbus direct : réduit le courant de la borne Webasto en quelques millisecondes pour protéger les fusibles et éviter les pointes capacitaires tout en conservant la facturation professionnelle.

---

### 3.45 Zaptec Pro/Go

- **Identifiant du Modèle**: `zaptec_charger`
- **Fabricant / Marque**: Zaptec
- **Modèles Matériels Compatibles**: Zaptec Go, Zaptec Pro (Zaptec Cloud REST API)
- **Interface de Communication**: Cloud REST API (Authentification OAuth2 Zaptec)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie cumulée (kWh), État de la session.

#### Consignes Pilotables & Données Écrites par GEMS
API OAuth2 Zaptec `/api/chargers/{id}/update` (`maxChargeCurrent` 0,1 A, `maxChargePhases` 1/3, Go 2 `threeToOnePhaseSwitchCurrent`) et `/sendCommand/506` (Pause) & `507` (Reprise).

#### Rôle Pratique & Automatisation GEMS
Pilotage de précision vérifié pour bornes Zaptec Go, Go 2 et Pro avec décodage énergétique OCMF, pause/reprise et commutation solaire 1P/3P.

---

### 3.46 go-e Charger Gemini / HOMEfix / PRO

- **Identifiant du Modèle**: `goe_charger`
- **Fabricant / Marque**: go-e
- **Modèles Matériels Compatibles**: go-e Charger Gemini, Gemini flex, HOMEfix, HOME+ (Local HTTP API v2)
- **Interface de Communication**: API HTTP REST locale v2 (Port par défaut : 80, JSON endpoints: /api/status, /api/set)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie de session (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), État d'autorisation.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation du courant en RAM volatile (6 A à 32 A via `/api/set?amx=X` + pause/reprise `frc` — zéro usure flash NVS), commutation de phases (1P / 3P via `/api/set?psm=X`).

#### Rôle Pratique & Automatisation GEMS
API HTTP locale haute vitesse : permet à GEMS de basculer dynamiquement entre monophasé (dès 1,4 kW solaire) et triphasé (jusqu'à 22 kW) et de délester en quelques millisecondes lors de pointes domestiques.

---

### 3.47 Passerelle Locale EVSE REST Générique

- **Identifiant du Modèle**: `generic_rest_evse`
- **Fabricant / Marque**: REST Générique
- **Modèles Matériels Compatibles**: Contrôleurs EVSE REST Locaux Ouverts et Passerelles de Charge
- **Interface de Communication**: API HTTP REST locale (Port par défaut : 80, REST endpoint: /api/v1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), État de la borne de recharge.

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant de charge (A, 6 A à 32 A).

#### Rôle Pratique & Automatisation GEMS
Orchestration distribuée multi-bornes et gestion dynamique de charge équilibrant la puissance totale de la flotte par rapport aux limites du raccordement.

---

### 3.48 Kempower Infrastructure de Charge Rapide

- **Identifiant du Modèle**: `kempower_charger`
- **Fabricant / Marque**: Kempower
- **Modèles Matériels Compatibles**: Kempower C-Series et S-Series Satellites de Charge Rapide & Unités de Puissance
- **Interface de Communication**: Modbus TCP via Kempower Central Controller (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session (kWh), Courants de charge triphasés (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation locale OCPP 1.6-J `SetChargingProfile` puissance/courant avec repli automatique sur le registre Modbus TCP `200` (`0,1 A`).

#### Rôle Pratique & Automatisation GEMS
Gestion dynamique vérifiée de charge rapide tertiaire et de flotte pour bornes Kempower Satellite et Station.

---

### 3.49 MyEnergi Zappi Borne de Recharge VE

- **Identifiant du Modèle**: `myenergi_zappi`
- **Fabricant / Marque**: MyEnergi
- **Modèles Matériels Compatibles**: MyEnergi Zappi v2 et v2.1 avec Hub / built-in Wi-Fi
- **Interface de Communication**: API HTTP REST / CGI locale (Port par défaut : 80, Endpoint: /cgi-jstatus)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie ajoutée durant la session (kWh), État de charge, mode (Fast, Eco, Eco+).

#### Consignes Pilotables & Données Écrites par GEMS
Commandes CGI HTTP Digest authentifiées (`/cgi-zappi-mode-Z{sno}-{mode}-...`) avec suivi de redirection ASN, basculant dynamiquement entre les modes Stop, Eco+, Eco et Fast.

#### Rôle Pratique & Automatisation GEMS
Pilotage local/hub vérifié pour bornes myenergi Zappi v2/v2.1 avec télémétrie triphasée complète, lecture du mode de phase et modulation active de session.

---

### 3.50 SolaX Borne de Recharge VE Intelligente

- **Identifiant du Modèle**: `solax_evcharger`
- **Fabricant / Marque**: SolaX
- **Modèles Matériels Compatibles**: SolaX Borne de Recharge VE Intelligente X1-EVC / X3-EVC (7.2kW – 22kW)
- **Interface de Communication**: Modbus TCP via Wi-Fi/Ethernet (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants de phase (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Courant max. SolaX X1/X3-EVC (`0x0628` par pas de `0,01 A`), mode distant (`0x060D=1`), Arrêt/Marche (`0x0627`) et commutation monophasé / triphasé (`0xA105`).

#### Rôle Pratique & Automatisation GEMS
Contrôle local Modbus TCP/RTU vérifié en boucle fermée pour bornes SolaX Smart EV Charger avec suivi solaire précis à 10 mA et commutation de contacteur 1P/3P.

---

### 3.51 Teltonika TeltoCharge

- **Identifiant du Modèle**: `teltonika_teltocharge`
- **Fabricant / Marque**: Teltonika Energy
- **Modèles Matériels Compatibles**: Teltonika TeltoCharge EVC1 Series (7.4kW – 22kW)
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887, ws://<EMS-IP>:8887/<ChargePointID>)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant de charge (A, 6 A à 32 A via SetChargingProfile).

#### Rôle Pratique & Automatisation GEMS
Intégration OCPP native pour installations résidentielles européennes ; optimise la recharge face aux pointes capacitaires flamandes et aux tarifs spot EPEX.

---

### 3.52 Volt Time Source Borne de Recharge VE

- **Identifiant du Modèle**: `volttime_source`
- **Fabricant / Marque**: Volt Time
- **Modèles Matériels Compatibles**: Volt Time Source et Source Pro Bornes de Recharge Intelligentes
- **Interface de Communication**: Modbus TCP / OCPP 1.6-J (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants de phase (L1, L2, L3 en A).

#### Consignes Pilotables & Données Écrites par GEMS
Limite d'intensité dynamique & pause/reprise via API v3 Volt Time / Plugchoice avec repli sur registre Modbus TCP local `1020`.

#### Rôle Pratique & Automatisation GEMS
Équilibrage dynamique actif vérifié et modulation au surplus solaire pour bornes VE Volt Time Source et Plugchoice.

---

### 3.53 Wallbox Pulsar Plus / Commander (OCPP)

- **Identifiant du Modèle**: `wallbox_ocpp`
- **Fabricant / Marque**: Wallbox
- **Modèles Matériels Compatibles**: Wallbox Pulsar Plus, Pulsar Max, Commander 2 / 2s
- **Interface de Communication**: Serveur WebSocket OCPP 1.6-J natif (Port : 8887, ws://<EMS-IP>:8887/<ChargePointID>)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Modulation dynamique du courant de charge (A, 6 A à 32 A via SetChargingProfile).

#### Rôle Pratique & Automatisation GEMS
Intégration OCPP locale directe sans cloud pour matériel Wallbox ; supprime toute dépendance et latence cloud pour une automatisation résidentielle réactive.

---

### 3.54 cFos Power Brain Wallbox / Solar

- **Identifiant du Modèle**: `cfos_powerbrain`
- **Fabricant / Marque**: cFos
- **Modèles Matériels Compatibles**: cFos Power Brain Wallbox 11kW / 22kW, cFos Power Brain Solar (1P/3P Relay)
- **Interface de Communication**: Modbus TCP (Port par défaut : 4701, EVSE ID d'unité : 1, Registres Holding `8058`–`8094`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie prélevée cumulée (kWh), Courants de charge triphasés (0.1 A), État du relais de phases actif.

#### Consignes Pilotables & Données Écrites par GEMS
Limite de courant de charge à 0,1 A (`8093`), autorisation de charge (`8094`) et commutation de contacteur monophasé / triphasé (`8087`).

#### Rôle Pratique & Automatisation GEMS
Suivi haute précision du surplus solaire au dixième d'ampère (0,1 A), protection du disjoncteur principal et commutation automatique de contacteur 1P/3P.

---

### 3.55 FoxESS Borne de Recharge VE A7300 / A011K / A022K

- **Identifiant du Modèle**: `foxess_evcharger`
- **Fabricant / Marque**: FoxESS
- **Modèles Matériels Compatibles**: FoxESS A7300 (7.3 kW), A011K (11 kW), et A022K (22 kW) Bornes AC Intelligentes
- **Interface de Communication**: Modbus TCP / RTU (Port par défaut : 502, ID d'unité : 1, Holding `0x1003`–`0x1017` & `0x3002`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie cumulée (kWh), Courants triphasés (A), Tensions triphasées (V), État de la borne.

#### Consignes Pilotables & Données Écrites par GEMS
Limite de puissance par pas de 0,1 kW (`0x3002` : plage monophasée `1,4–4,1 kW`, plage triphasée `4,2–22,0 kW`, `0` Pause) & commutation auto de phases (`0x300A`).

#### Rôle Pratique & Automatisation GEMS
Complément idéal des onduleurs hybrides FoxESS offrant une modulation fine du surplus solaire et une commutation automatique 1P/3P.

---

### 3.56 Heidelberg Energy Control / Amperfied connect.solar

- **Identifiant du Modèle**: `heidelberg_ampere`
- **Fabricant / Marque**: Amperfied (Heidelberg)
- **Modèles Matériels Compatibles**: Heidelberg Energy Control, Amperfied Wallbox connect.home, connect.solar, connect.business
- **Interface de Communication**: Modbus TCP (Port : 502, ID d'unité : 255) & Modbus RTU RS485 (19200 8E1, ID d'unité : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie totale (kWh), Courants triphasés (0.1 A), Tensions triphasées (V), État véhicule CEI, nombre de phases actives.

#### Consignes Pilotables & Données Écrites par GEMS
Limite de courant de charge à 0,1 A (Holding `261`), gestion veille/verrouillage (`258`–`259`) et commutation monophasé / triphasé (`501` sur `connect.solar`).

#### Rôle Pratique & Automatisation GEMS
Modulation de courant à 0,1 A sous la seconde pour l'écrêtage capacitaire flamand et la recharge solaire fluide 1P/3P.

---

### 3.57 openWB Pro / openWB series2 (HTTP & Modbus)

- **Identifiant du Modèle**: `openwb_pro`
- **Fabricant / Marque**: openWB
- **Modèles Matériels Compatibles**: openWB Pro, openWB series2 standard+, custom, duo (2.0 Modbus TCP & Pro HTTP)
- **Interface de Communication**: API HTTP JSON/Form locale (`/connect.php`) et openWB 2.0 Modbus TCP (Port : 1502, ID d'unité : 1)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie prélevée (kWh), Courants triphasés (A), Tensions triphasées (V), État branchement & charge, phases actives.

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique de courant à 0,1 A / 0,01 A (`ampere` / Holding `10171`) et commutation automatique de contacteur monophasé / triphasé (`phasetarget` / `10180`).

#### Rôle Pratique & Automatisation GEMS
Suivi ultra-fin du surplus solaire (10–100 mA) et commutation matérielle de phases 1P/3P sans aucune dépendance au cloud.

---

### 3.58 Sungrow AC011E-01 / AC22E-01 Borne de Recharge VE

- **Identifiant du Modèle**: `sungrow_evcharger`
- **Fabricant / Marque**: Sungrow
- **Modèles Matériels Compatibles**: Sungrow AC011E-01 (11 kW) et AC22E-01 (22 kW) Bornes Intelligentes Triphasées
- **Interface de Communication**: Modbus TCP / RTU (Port par défaut : 502, ID d'unité par défaut : 248, Input `21269`–`21316` & Holding `21202`–`21211`)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Énergie cumulée (kWh), Courants triphasés (0.1 A), Tensions triphasées (0.1 V), État de commutation de phases.

#### Consignes Pilotables & Données Écrites par GEMS
Limite de courant de sortie à 0,1 A (`21202`), commande Marche/Arrêt (`21211`) et commutation monophasé / triphasé (`21203`).

#### Rôle Pratique & Automatisation GEMS
Partenaire Modbus local direct des installations Sungrow SH/SG avec régulation du surplus à 0,1 A et commutation 1P/3P.

---

### 3.59 Tinkerforge WARP Charger 2 / 3 (Smart & Pro)

- **Identifiant du Modèle**: `warp_charger`
- **Fabricant / Marque**: Tinkerforge
- **Modèles Matériels Compatibles**: Tinkerforge WARP Charger 2 Smart/Pro & WARP Charger 3 Smart/Pro (11 kW / 22 kW)
- **Interface de Communication**: API HTTP REST locale (`/evse/state`, `/meter/values`, `/evse/external_current`, `/power_manager/external_control`)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), Compteur d'énergie absolue (kWh), Courants triphasés (A), Tensions triphasées (V), État CEI 61851, état du contacteur 1P/3P.

#### Consignes Pilotables & Données Écrites par GEMS
Limite externe de courant à résolution 1 mA (`6000–32000 mA`, `0` Pause) et commutation de contacteur monophasé / triphasé WARP3 (`phases_wanted`).

#### Rôle Pratique & Automatisation GEMS
Intégration industrielle à interface ouverte offrant un suivi solaire précis à 1 mA et un pilotage automatisé des contacteurs 1P/3P.

---

### 3.60 Vestel EVC04 Home Smart / Mobility

- **Identifiant du Modèle**: `vestel_evc04`
- **Fabricant / Marque**: Vestel
- **Modèles Matériels Compatibles**: Vestel EVC04-AC11 / EVC04-AC22 Home Smart, Mobility, et Bornes OEM Compatibles
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité par défaut : 255, Lifebit Watchdog `6000=1`)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W), Énergie cumulée (kWh), Courants triphasés (mA), Tensions triphasées (V), État de la borne & du câble.

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique de courant de charge (`5004`, `0` ou `6–32 A`), chien de garde fail-safe (`6000`) et commutation monophasé / triphasé (`405`).

#### Rôle Pratique & Automatisation GEMS
Équilibrage de charge local fiable en Modbus TCP, protection du disjoncteur principal et commutation solaire 1P/3P pour bornes Vestel EVC04.

---

### 3.61 Hardy Barth cPµ1 / cPµ2 (Salia / eCB1) Wallbox

- **Identifiant du Modèle**: `hardy_barth_charger`
- **Fabricant / Marque**: Hardy Barth
- **Modèles Matériels Compatibles**: Hardy Barth cPµ1 (eCB1), cPµ2 (Salia PLCC), Wallbox cPH1 / cPH2 / cPP2 Series
- **Interface de Communication**: API HTTP REST locale (Port par défaut : 80, `/api/v1/chargecontrols/1` & `/api/secc`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge en temps réel (W), Énergie de session cumulée (kWh), Courants de charge triphasés (`L1, L2, L3` en A) & Voltages (`L1, L2, L3` en V).

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique locale REST de courant (`PUT /api/v1/chargecontrols/1/mode` avec `manualmodeamp=6..32 A` ou `mode=stop` ; repli Salia `PUT /api/secc` `grid_current_limit`).

#### Rôle Pratique & Automatisation GEMS
Modulation locale du courant 100 % sans cloud pour bornes Hardy Barth Salia et eCB1 : adapte la vitesse de charge VE au surplus solaire et déleste lors des pointes disjoncteur ou capacitaires.

---

### 3.62 Borne VE Modbus Personnalisée (Profil Registres UI)

- **Identifiant du Modèle**: `custom_modbus_charger`
- **Fabricant / Marque**: Custom Modbus
- **Modèles Matériels Compatibles**: Toute borne de recharge VE AC ou contrôleur de charge Modbus TCP ou RS-485 RTU configuré via l'Éditeur UI de Profils Registres certifié
- **Interface de Communication**: Modbus TCP / RTU (Port configurable ou bus `/dev/serial/by-id/*`, ID d'unité, lectures `FC03`/`FC04` & écritures optionnelles `FC06`/`FC16`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge (W), Énergie de session cumulée (kWh), État prise/session et courants/tensions triphasés mappés via l'UI (`int16`/`uint16`/`int32`/`uint32`/`float32` + SunSpec SF).

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique optionnelle du courant de charge (`ev_max_current_a`, bornée aux limites du disjoncteur), battement Watchdog périodique et courant de repli sécurisé à l'arrêt.

#### Rôle Pratique & Automatisation GEMS
Intègre des bornes VE Modbus hors catalogue dans l'équilibrage dynamique infra-seconde GEMS, la charge solaire, la planification d'échéance de départ (`+kWh avant HH:MM`) et la protection des fusibles principaux.

---

### 3.63 Ratio io6 / iO6 Pro MID / Solar (OCPP 1.6-J)

- **Identifiant du Modèle**: `ratio_io6_charger`
- **Fabricant / Marque**: Ratio Electric
- **Modèles Matériels Compatibles**: Ratio io6, iO6 Pro MID, Ratio Solar
- **Interface de Communication**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V)

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile)

#### Rôle Pratique & Automatisation GEMS
Intégration OCPP 1.6-J strictement locale (sans cloud) via le hub WebSocket intégré à GEMS pour la charge sur surplus solaire, le délestage dynamique et l'écrêtage de puissance.

---

### 3.64 EVChargeKing / ETAPpro AC EV Charger (OCPP 1.6-J)

- **Identifiant du Modèle**: `evchargeking_charger`
- **Fabricant / Marque**: EVChargeKing
- **Modèles Matériels Compatibles**: EVChargeKing / ETAPpro AC Series
- **Interface de Communication**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V)

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile)

#### Rôle Pratique & Automatisation GEMS
Intégration OCPP 1.6-J strictement locale (sans cloud) via le hub WebSocket intégré à GEMS pour la charge sur surplus solaire, le délestage dynamique et l'écrêtage de puissance.

---

### 3.65 Smappee EV Line (Local OCPP 1.6-J Pass-Through)

- **Identifiant du Modèle**: `smappee_charger`
- **Fabricant / Marque**: Smappee
- **Modèles Matériels Compatibles**: Smappee EV Wall / EV Base / EV One (Experimental)
- **Interface de Communication**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`, local CSMS allowlisting required)

#### Données de Télémétrie Lues par GEMS
Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V)

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile)

#### Rôle Pratique & Automatisation GEMS
Intégration expérimentale OCPP 1.6-J strictement locale en pass-through (zéro polling cloud). Nécessite l'autorisation (allowlisting) de l'URL CSMS locale sur les bornes Smappee verrouillées.

---

### 3.66 Wallbox Supernova DC Fast Charger (OCPP 1.6-J)

- **Identifiant du Modèle**: `wallbox_supernova`
- **Fabricant / Marque**: Wallbox
- **Modèles Matériels Compatibles**: Wallbox Supernova 60 / 150 / 220 DC
- **Interface de Communication**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V)

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile)

#### Rôle Pratique & Automatisation GEMS
Intégration OCPP 1.6-J strictement locale (sans cloud) via le hub WebSocket intégré à GEMS pour la charge sur surplus solaire, le délestage dynamique et l'écrêtage de puissance.

---

### 3.67 Zerova (Phihong) DS / DQ / DZ DC Fast Charger (OCPP 1.6-J)

- **Identifiant du Modèle**: `zerova_dc_charger`
- **Fabricant / Marque**: Zerova
- **Modèles Matériels Compatibles**: Zerova / Phihong DS, DQ, DZ Series DC
- **Interface de Communication**: Local OCPP 1.6-J WebSocket (`ws://<IP>:8887/<ID>`)

#### Données de Télémétrie Lues par GEMS
Puissance de charge instantanée (W), énergie de session et cumulée (kWh), courants par phase (L1/L2/L3 A), tensions par phase (L1/L2/L3 V)

#### Consignes Pilotables & Données Écrites par GEMS
Limite dynamique de courant de charge (6A–Max via OCPP 1.6-J SetChargingProfile)

#### Rôle Pratique & Automatisation GEMS
Intégration OCPP 1.6-J strictement locale (sans cloud) via le hub WebSocket intégré à GEMS pour la charge sur surplus solaire, le délestage dynamique et l'écrêtage de puissance.

---

### 3.68 Smappee Genius Flex EV Line (Modbus TCP Local)

- **Identifiant du Modèle**: `smappee_genius_flex`
- **Fabricant / Marque**: Smappee
- **Modèles Matériels Compatibles**: Smappee EV Wall, EV Base, EV One & EV Ultra (AC & DC connectors via Smappee Genius Flex local Modbus TCP app)
- **Interface de Communication**: Modbus TCP Port par défaut 5020 (configurable ; ID d'unité `1..N` par connecteur, `FLOAT32` Big-Endian)

#### Données de Télémétrie Lues par GEMS
Type de connecteur (`30` AC/DC), Courant AC / Puissance DC max. (`32`/`34`), Puissance active (`107` W), Courants L1–L3 (`109`/`111`/`113` A), Énergie totale (`123` Wh), Phases AC actives (`261`) et SoC EV DC (`260` %).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne courant AC (`257` `FLOAT32 BE` via FC16, `6..max A`) et pause/reprise (`255`) ; consigne puissance DC (`259` U16 kW) et arrêt/marche (`256`).

#### Rôle Pratique & Automatisation GEMS
Gestion locale du surplus solaire et de la charge dynamique sur bornes Smappee AC et DC EV Line sans limite API cloud ni liste blanche OCPP (`expérimental`, en attente de validation terrain).

---

### 3.69 Spelsberg Wallbox Smart Pro (Modbus TCP / ISO 15118)

- **Identifiant du Modèle**: `spelsberg_charger`
- **Fabricant / Marque**: Spelsberg
- **Modèles Matériels Compatibles**: Spelsberg Wallbox Smart Pro (11 kW & 22 kW, Modbus TCP register map v1.0.0)
- **Interface de Communication**: Modbus TCP Port 502 (ID d'unité par défaut : 1, Registres Holding `U32` Big-Endian `133`–`1000`)

#### Données de Télémétrie Lues par GEMS
Courant matériel max. (`133` A), Version firmware (`153`–`155`), Courants L1–L3 (`212`/`214`/`216` mA), Énergie totale (`218` Wh), Puissance totale (`220` W), Tensions L1–L3 (`222`/`224`/`226` V) et SoC EV local ISO 15118 (`730` % si `740 = 1`).

#### Consignes Pilotables & Données Écrites par GEMS
Limite de courant HEMS (`1000` U16, ampères entiers : `0` arrête la charge, `6..max A` module le courant ; arrondi inférieur pour la protection disjoncteur).

#### Rôle Pratique & Automatisation GEMS
Pilotage local Modbus TCP avec filtrage `0xFFFFFFFF`, lecture firmware et télémétrie SoC câble ISO 15118 (`expérimental`, en attente de validation terrain).

---

### 3.70 PCE EV11.3 Wallbox (Modbus TCP)

- **Identifiant du Modèle**: `pce_ev11_charger`
- **Fabricant / Marque**: PCE
- **Modèles Matériels Compatibles**: PCE EV11.3 11 kW Wallbox (Modbus TCP protocol V1.1, optional DIP-switch automatic 1P/3P switching)
- **Interface de Communication**: Modbus TCP Port 502 (ID d'unité par défaut : 1, Registres Holding PDU base 0 `100`–`106` & `200`–`203`)

#### Données de Télémétrie Lues par GEMS
État de charge IEC 61851 (`100`), État relais phases (`101`), Drapeau DIP commutation (`103`), Courant pilote appliqué (`104` mA + bit 15 3P), Énergie session (`106`, `1000 imp = 1 kWh`) et puissance estimée en état C2.

#### Consignes Pilotables & Données Écrites par GEMS
Consigne courant & phase (`200` : `0` pause, `6000`–`16000` mA 1P, `0x8000 | mA` = `38768`–`48768` 3P) plus heartbeat tournant automatique (`203`, renouvelé toutes les 20 s pour le watchdog 60 s).

#### Rôle Pratique & Automatisation GEMS
Modulation locale du surplus solaire 1P/3P (si le DIP autoswitch est activé) avec maintien continu du watchdog heartbeat (`expérimental`, en attente de validation terrain).

---

### 3.71 Victron EV Charging Station (EVCS / NS Modbus TCP)

- **Identifiant du Modèle**: `victron_evcs`
- **Fabricant / Marque**: Victron
- **Modèles Matériels Compatibles**: Victron EV Charging Station & EVCS NS
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Per-phase & total charging power (W), charging status, actual current (A), cumulative energy (kWh), active phase mode.

#### Consignes Pilotables & Données Écrites par GEMS
Manual charge start/stop (`5010`), dynamic current setpoint (`5016`, 6–32A), and 1P/3P phase switching (`5055`).

#### Rôle Pratique & Automatisation GEMS
Full local solar-surplus charging, 1P/3P phase switching, and peak-shaving modulation for Victron EVCS stations. (`expérimental`).

---

### 3.72 Schneider Electric EVlink Pro AC (Modbus TCP)

- **Identifiant du Modèle**: `schneider_evlink_modbus`
- **Fabricant / Marque**: Schneider Electric
- **Modèles Matériels Compatibles**: Schneider Electric EVlink Pro AC / EVB3 Series
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 255)

#### Données de Télémétrie Lues par GEMS
EV connection state, 3-phase Float32 currents & voltages, total active power (W), and session energy (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Dynamic current setpoint (`4004`, 6–32A), suspend/restart command (`4001`), and automatic watchdog lifebit (`4000`).

#### Rôle Pratique & Automatisation GEMS
Reliable local Modbus TCP load balancing and peak shaving for commercial Schneider EVlink Pro AC wallboxes. (`expérimental`).

---

### 3.73 Siemens VersiCharge Gen 3 (Modbus RTU / TCP)

- **Identifiant du Modèle**: `siemens_versicharge_modbus`
- **Fabricant / Marque**: Siemens
- **Modèles Matériels Compatibles**: Siemens VersiCharge AC Gen 3 (11 kW / 22 kW)
- **Interface de Communication**: Modbus RTU 38400 8E1 or TCP Port 502 (Unit ID: 2)

#### Données de Télémétrie Lues par GEMS
Charger phase configuration (`1642`), 3-phase currents & voltages (`1647`–`1653`), and charging power sum (`1665` W).

#### Consignes Pilotables & Données Écrites par GEMS
Maximum charging current sum setpoint (`1633` A, automatically scaled across active phases).

#### Rôle Pratique & Automatisation GEMS
Local Modbus load management and grid fuse protection for Siemens VersiCharge Gen 3 chargers. (`expérimental`).

---

### 3.74 DEFA Power EV Charger (Modbus TCP)

- **Identifiant du Modèle**: `defa_power_charger`
- **Fabricant / Marque**: DEFA
- **Modèles Matériels Compatibles**: DEFA Power 22 kW Smart Wallbox
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 255)

#### Données de Télémétrie Lues par GEMS
3-phase currents (`mA`), CP status (`A`–`F`), and active charging power (`mW`).

#### Consignes Pilotables & Données Écrites par GEMS
High-resolution eMS current limit (`2000`, `UInt32 mA`) and automatic keepalive register (`2008`).

#### Rôle Pratique & Automatisation GEMS
Local Modbus TCP solar-surplus and peak-shaving control for DEFA Power installations. (`expérimental`).

---

### 3.75 VOOL EV Charger (Modbus TCP)

- **Identifiant du Modèle**: `vool_charger`
- **Fabricant / Marque**: VOOL
- **Modèles Matériels Compatibles**: VOOL 22 kW 3-Phase Smart EV Charger
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Charger state, active phase bitmask, 3-phase currents & voltages, active power (W), and cumulative energy (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Start/stop command (`500`), high-resolution current limit (`501`, `0.01 A`), and 1P/3P bitmask phase switching (`502`).

#### Rôle Pratique & Automatisation GEMS
Dynamic solar-divert charging with automatic 1-phase/3-phase switching and main-breaker protection. (`expérimental`).

---

### 3.76 Compleo SOLO / DUO EV Charger (Modbus TCP)

- **Identifiant du Modèle**: `compleo_solo_charger`
- **Fabricant / Marque**: Compleo
- **Modèles Matériels Compatibles**: Compleo SOLO / DUO Commercial AC Charging Stations
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 255, Bay 1–2)

#### Données de Télémétrie Lues par GEMS
Per-connector status, active power (`100 W`), 3-phase currents & voltages, charged energy (`0.1 kWh`), and RFID tag.

#### Consignes Pilotables & Données Écrites par GEMS
Per-connector maximum power setpoint (`base+0` in `100 W` steps).

#### Rôle Pratique & Automatisation GEMS
Local commercial fleet load balancing and peak shaving for Compleo SOLO and DUO charge points. (`expérimental`).

---

### 3.77 DaheimLaden Smart / Touch / PRO EV Charger (Modbus TCP)

- **Identifiant du Modèle**: `daheimladen_charger`
- **Fabricant / Marque**: DaheimLaden
- **Modèles Matériels Compatibles**: DaheimLaden Smart / Touch / PRO 11–22 kW Wallboxes
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 255)

#### Données de Télémétrie Lues par GEMS
Charging state, 3-phase currents & voltages, total power (W), cumulative meter energy (`0.1 kWh`), and active phase status.

#### Consignes Pilotables & Données Écrites par GEMS
Current limit (`91`, `0.1 A`), start/stop command (`95`), and 1P/3P phase switching (`186` on PRO models).

#### Rôle Pratique & Automatisation GEMS
Local solar-surplus modulation, 1P/3P switching, and capacity-peak protection for DaheimLaden wallboxes. (`expérimental`).

---

### 3.78 KATHREIN KWB-AC40 / KWB-AC60 EV Charger (Modbus TCP)

- **Identifiant du Modèle**: `kathrein_charger`
- **Fabricant / Marque**: KATHREIN
- **Modèles Matériels Compatibles**: KATHREIN KWB-AC40 / KWB-AC60 Wallboxes
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 0 or 1)

#### Données de Télémétrie Lues par GEMS
Float32 3-phase voltages & currents, active power (W), cumulative energy (kWh), CP state (`99`), and relay matrix (`100`).

#### Consignes Pilotables & Données Écrites par GEMS
EMS enable (`160` = `0x8000`), 1P/3P relay matrix (`161`), and charging current setpoint (`162`, `mA`).

#### Rôle Pratique & Automatisation GEMS
Local EMS Modbus control with dynamic 1P/3P relay switching and grid fuse protection for KATHREIN AC wallboxes. (`expérimental`).

---

### 3.79 Borne VE EEBUS (SHIP/SPINE — OPEV / OSCEV / EVCEM / EVSOC)

- **Identifiant du Modèle**: `eebus_evse`
- **Fabricant / Marque**: EEBUS
- **Modèles Matériels Compatibles**: Bornes de recharge AC/DC certifiées EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0` : `OPEV`, `OSCEV`, `EVCEM`, `EVCC`, `EVSOC`)
- **Interface de Communication**: EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0` sur port TLS `4712` avec découverte mDNS & appairage SKI)

#### Données de Télémétrie Lues par GEMS
Puissance active de charge (W), courants par phase (A), énergie de session cumulée (kWh), état de connexion du véhicule et niveau de charge véhicule (`EVSOC` % lorsque disponible).

#### Consignes Pilotables & Données Écrites par GEMS
Limites de courant/puissance anti-surcharge par phase `CEM OPEV` et recommandations de charge sur surplus solaire `OSCEV`.

#### Rôle Pratique & Automatisation GEMS
Pilotage local normalisé EEBUS sans dépendance cloud : module la charge VE selon le surplus photovoltaïque, protège le disjoncteur principal, applique le bridage §14a EnWG et gère la charge cible par SOC.

---

## 4. Compteurs Intelligents & Analyseurs de Réseau (52 Appareils)

Les compteurs de tête constituent la base télémétrique de toute la boucle de régulation GEMS. Ils mesurent en continu la puissance nette prélevée/injectée, les courants par phase (L1, L2, L3 en A), les tensions simples/composées (L1, L2, L3 en V), les index d'énergie (kWh), le volume de gaz couplé (m³) et le registre officiel flamand de pointe quart-horaire (W). Cette lecture infra-seconde garantit un délestage instantané, le respect du zéro-injection et la protection des fusibles principaux.

### 4.1 ABB A43 / A44 / B23 / B24 Meter

- **Identifiant du Modèle**: `abb_meter`
- **Fabricant / Marque**: ABB
- **Modèles Matériels Compatibles**: ABB A43, A44 (Triphasé Direct/CT), B23, B24 (Triphasé Compact) Modbus Meters
- **Interface de Communication**: Modbus RTU via passerelle RS485-vers-Ethernet ou Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active réseau prélevée/injectée (W), Énergie active totale prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Fréquence (Hz).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Mesure haute précision au point de raccordement ; fournit en continu les courants triphasés au moteur d'équilibrage par phase GEMS pour protéger les fusibles principaux et piloter le calcul quart-horaire flamand.

---

### 4.2 Acrel ADW300 Meter

- **Identifiant du Modèle**: `acrel_adw300`
- **Fabricant / Marque**: Acrel
- **Modèles Matériels Compatibles**: Acrel ADW300 Series Wireless / Ethernet Triphasé Compteur d'Énergie Multifonction
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W), Énergie prélevée/injectée (kWh), Puissance active par phase (W), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Surveille le raccordement principal ou les tableaux divisionnaires ; informe GEMS des charges exactes par phase pour moduler les bornes VE et protéger les disjoncteurs.

---

### 4.3 B+GE-TECH WS100 / DS100 Meter

- **Identifiant du Modèle**: `bgetech_ws100`
- **Fabricant / Marque**: B+GE-TECH
- **Modèles Matériels Compatibles**: B+GE-TECH WS100, DS100 Series Triphasé DIN-Rail Modbus Compteurs Intelligents
- **Interface de Communication**: Modbus TCP / RTU Gateway (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance prélevée/injectée en temps réel (W), Énergie active totale (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Mesure directe en tête d'installation ; fournit la puissance temps réel pour le suivi solaire VE en boucle fermée et l'écrêtage capacitaire flamand.

---

### 4.4 Carlo Gavazzi EM112 / EM340 / EM540

- **Identifiant du Modèle**: `carlogavazzi_em340`
- **Fabricant / Marque**: Carlo Gavazzi
- **Modèles Matériels Compatibles**: Carlo Gavazzi EM112 (Monophasé), EM340 (Triphasé Direct), EM540 (Ultra-Fast Triphasé) Meters
- **Interface de Communication**: Modbus RTU via passerelle RS485 USB/Ethernet (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active nette (W), kWh totaux prélevés/injectés, Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Compteur de tête ultra-rapide sous la seconde (notamment l'EM540) ; essentiel au délestage réactif instantané des bornes VE lors des pointes domestiques pour protéger le disjoncteur principal.

---

### 4.5 Carlo Gavazzi EM24 (RS485/Ethernet)

- **Identifiant du Modèle**: `carlogavazzi_em24`
- **Fabricant / Marque**: Carlo Gavazzi
- **Modèles Matériels Compatibles**: Carlo Gavazzi EM24 Series Triphasé Compteur d'Énergie (RS485 & Ethernet LAN versions)
- **Interface de Communication**: Modbus TCP / Modbus RTU Gateway (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W, signée : + prélèvement, - injection), Registres d'énergie cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Compteur de référence dans les installations solaires et VE professionnelles ; fournit une télémétrie déterministe à la seconde pour l'écrêtage et le DLB GEMS.

---

### 4.6 ESPHome DSMR / DLMS Compteur Intelligent

- **Identifiant du Modèle**: `esphome_meter`
- **Fabricant / Marque**: ESPHome
- **Modèles Matériels Compatibles**: ESPHome Compteur Intelligent Gateway (P1 DSMR Reader / DLMS / SML IR Optical Heads on ESP8266/ESP32)
- **Interface de Communication**: API JSON HTTP REST locale (Port par défaut : 80, Endpoint: /sensor/grid_power ou /text_sensor/dsmr)

#### Données de Télémétrie Lues par GEMS
Puissance réseau en temps réel (W), Énergie totale prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Consommation de gaz (m³).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie REST en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Intègre les lecteurs P1 open-hardware dans GEMS et transmet les télégrammes numériques complets en Wi-Fi sans aucune dépendance cloud.

---

### 4.7 Eastron SDM120 / SDM220 / SDM230 (Compteur Monophasé)

- **Identifiant du Modèle**: `eastron_sdm120_230`
- **Fabricant / Marque**: Eastron
- **Modèles Matériels Compatibles**: Eastron SDM120, SDM220, SDM230 Series Monophasé DIN-Rail Modbus Compteurs Intelligents
- **Interface de Communication**: Modbus RTU via pont RS485-vers-Ethernet ou USB dongle (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie totale prélevée/injectée (kWh), Courant de phase (A), Tension de ligne (V), Facteur de puissance (cos φ).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Surveille les raccordements monophasés, les circuits dédiés de pompes à chaleur ou les onduleurs PV monophasés au sein de l'analyse de charge GEMS.

---

### 4.8 Eastron SDM630 Compteur Triphasé

- **Identifiant du Modèle**: `eastron_sdm630`
- **Fabricant / Marque**: Eastron
- **Modèles Matériels Compatibles**: Eastron SDM630 Modbus V2 / V3 / MCT Triphasé Compteur d'Énergie Multifonction
- **Interface de Communication**: Modbus RTU via passerelle RS485 ou Modbus TCP (Port par défaut : 502, ID esclave : 1, Débit : 9600)

#### Données de Télémétrie Lues par GEMS
Puissance active totale nette (W, reg 0x0034), Énergie totale prélevée/injectée (kWh), Courants individuels par phase (L1, L2, L3 en A, reg 0x0006), Tensions individuelles par phase (L1, L2, L3 en V, reg 0x0000).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Compteur triphasé largement déployé ; fournit la télémétrie fondamentale pour la gestion du tarif capacitaire flamand, le suivi du déséquilibre de phases et le routage solaire.

---

### 4.9 Eastron SDM72D / SMART X96 Compteur Triphasé

- **Identifiant du Modèle**: `eastron_sdm72_x96`
- **Fabricant / Marque**: Eastron
- **Modèles Matériels Compatibles**: Eastron SDM72D-M / SDM72D-M-2, SDM72DR, SMART X96-1 / X96-5 Compteurs Multifonctions
- **Interface de Communication**: USB-RS485 RTU direct (`/dev/serial/by-id/...`, 9600 8N1) ou Modbus TCP via pont RS485-vers-Ethernet (Port par défaut : 502, ID esclave : 1 ou 2)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W, registre bidirectionnel `0x0034`), Énergie active prélevée et injectée (`0x0048` / `0x004A` kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau ou sous-compteur photovoltaïque en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Prend en charge deux rôles via **Rôle de Mesure du Compteur** : (1) **Compteur Principal Réseau (PCC)** pour l'équilibrage dynamique des bornes, ou (2) **Compteur de Production Solaire / PV** (`pv_production`) câblé sur le départ AC d'un onduleur photovoltaïque existant dépourvu de port Modbus/API — mesurant la production solaire en direct (W), les courants par phase et le rendement cumulé (kWh) avec détection automatique du sens de câblage et filtrage de la veille nocturne.

---

### 4.10 Eltako DSZ15DZMOD / DSZ16 Meter

- **Identifiant du Modèle**: `eltako_meter`
- **Fabricant / Marque**: Eltako
- **Modèles Matériels Compatibles**: Eltako DSZ15DZMOD-3x80A, DSZ16 Series Triphasé Modbus Compteurs d'Énergie
- **Interface de Communication**: Modbus RTU via passerelle RS485 (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Sous-comptage allemand de précision ; fournit en temps réel les courants de phase et les flux prélèvement/injection pour la protection anti-surcharge GEMS.

---

### 4.11 Finder 7M.24 / 7M.38 Meter

- **Identifiant du Modèle**: `finder_7m`
- **Fabricant / Marque**: Finder
- **Modèles Matériels Compatibles**: Finder 7M Series (7M.24 Monophasé, 7M.38 Triphasé Compteurs Modbus Bidirectionnels)
- **Interface de Communication**: Modbus RTU via pont RS485 (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie active prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Comptage fiable certifié MID ; transmet les grandeurs électriques en direct à GEMS pour la régulation dynamique du courant en boucle fermée.

---

### 4.12 HomeWizard Meter

- **Identifiant du Modèle**: `homewizard_meter`
- **Fabricant / Marque**: HomeWizard
- **Modèles Matériels Compatibles**: HomeWizard Wi-Fi P1 Meter (HWE-P1), HomeWizard Wi-Fi kWh Meter (Monophasé & Triphasé)
- **Interface de Communication**: API HTTP REST locale v1 (Port par défaut : 80, JSON Endpoint: /api/v1/data)

#### Données de Télémétrie Lues par GEMS
Puissance active réseau (W), Énergie totale prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Consommation du compteur de gaz couplé (m³).

#### Consignes Pilotables & Données Écrites par GEMS
API REST locale en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Lecteur P1 Wi-Fi prêt à l'emploi : permet à GEMS d'interroger les télégrammes du compteur numérique toutes les 1 à 2 secondes sans câblage, avec suivi complet des pointes capacitaires.

---

### 4.13 Homey Energy Dongle (P1)

- **Identifiant du Modèle**: `homey_p1`
- **Fabricant / Marque**: Homey
- **Modèles Matériels Compatibles**: Homey Energy Dongle (P1 Wi-Fi Gateway)
- **Interface de Communication**: Diffusion UDP réseau local / HTTP (Port par défaut : 80)

#### Données de Télémétrie Lues par GEMS
Puissance active réseau (W), Énergie totale prélevée/injectée (kWh), Courants et tensions triphasés.

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Capte les diffusions télémétriques locales des dongles P1 Homey et affiche en direct les flux réseau du foyer sur le tableau de bord GEMS.

---

### 4.14 Inepro PRO380-MOD / PRO1-MOD Meter

- **Identifiant du Modèle**: `inepro_pro380`
- **Fabricant / Marque**: Inepro
- **Modèles Matériels Compatibles**: Inepro PRO380-MOD, PRO1-MOD Series Triphasé & Monophasé DIN-Rail Modbus Meters
- **Interface de Communication**: Modbus RTU via passerelle RS485 (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W), Registres kWh prélevés/injectés, Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Compteur sur rail DIN haute précision ; fournit les courants triphasés pour l'équilibrage dynamique de charge et la protection disjoncteur GEMS.

---

### 4.15 Lovato DMG610 Compteur Triphasé

- **Identifiant du Modèle**: `lovato_dmg610`
- **Fabricant / Marque**: Lovato
- **Modèles Matériels Compatibles**: Lovato Electric DMG610, DMG800 Series Multimètres Numériques
- **Interface de Communication**: Modbus TCP / RTU (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W), Énergie prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Analyseur réseau de classe industrielle ; fournit des mesures électriques rapides pour protéger les arrivées principales contre toute surcharge.

---

### 4.16 Loxone Miniserver

- **Identifiant du Modèle**: `loxone_miniserver`
- **Fabricant / Marque**: Loxone
- **Modèles Matériels Compatibles**: Loxone Miniserver Gen 1 / Gen 2, Miniserver Compact (HTTP JSON API)
- **Interface de Communication**: API HTTP JSON locale (Port par défaut : 80 / 443, Endpoints: /jdev/sfs/getstatus)

#### Données de Télémétrie Lues par GEMS
Puissance domestique agrégée (W), puissances des sous-compteurs (W), Compteurs d'énergie totale (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie REST en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Relie les installations domotiques Loxone Miniserver à GEMS, permettant d'utiliser les mesures compteur Loxone comme référence réseau principale.

---

### 4.17 Niko Home Control (NHC II)

- **Identifiant du Modèle**: `niko_nhc`
- **Fabricant / Marque**: Niko
- **Modèles Matériels Compatibles**: Niko Home Control II (Connected Controller avec Energy Module / Electricity Clamps)
- **Interface de Communication**: API locale Hobby / REST (Port par défaut : 8884 ou 80, JSON Endpoint: /hobby/v1/devices)

#### Données de Télémétrie Lues par GEMS
Puissance réseau prélevée/injectée en temps réel (W), Puissance consommée par sous-circuit (W), Énergie cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
API locale en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Intégration transparente avec les installations belges Niko Home Control II ; lit localement les pinces ampèremétriques pour piloter l'écrêtage GEMS.

---

### 4.18 P1 Compteur Intelligent (Network/TCP)

- **Identifiant du Modèle**: `p1_network`
- **Fabricant / Marque**: Générique
- **Modèles Matériels Compatibles**: P1 Compteur Intelligent Network Bridge (TCP/Ethernet P1 Readers, Telnet Bridges, ESP-P1, Ser2Net)
- **Interface de Communication**: Flux socket TCP brut (Port par défaut : 23, 8088, ou 8260, Télégrammes DSMR bruts)

#### Données de Télémétrie Lues par GEMS
Puissance active en temps réel (+ prélèvement / - injection en Watts, OBIS 1.7.0 & 2.7.0), énergie cumulée tarifs 1 & 2 (kWh, OBIS 1.8.1/2 & 2.8.1/2), Courants triphasés (L1, L2, L3 en A, OBIS 31.7.0, 51.7.0, 71.7.0), Tensions triphasées (L1, L2, L3 en V, OBIS 32.7.0, 52.7.0, 72.7.0), Registre flamand de pointe quart-horaire (17 min) (W, OBIS 1.6.0), Consommation de gaz (m³, OBIS 0-1:24.2.1).

#### Consignes Pilotables & Données Écrites par GEMS
Flux de télégrammes numériques en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Interface réseau principale pour compteurs P1 distants sur LAN : décode les télégrammes officiels Fluvius/ORES/RESA (Belgique) et DSMR 4.x/5.x (Pays-Bas) pour alimenter le moteur prédictif capacitaire et le plafond adaptatif.

---

### 4.19 P1 Compteur Intelligent (USB/Serial)

- **Identifiant du Modèle**: `p1_serial`
- **Fabricant / Marque**: Générique
- **Modèles Matériels Compatibles**: P1 Compteur Intelligent Câble série direct (Official Active USB-to-RJ12 P1 Cable)
- **Interface de Communication**: Port série TTY direct (/dev/ttyUSB0 ou /dev/ttyAMA0, Débit : 115200 pour DSMR 4/5, 9600 pour DSMR 2/3)

#### Données de Télémétrie Lues par GEMS
Puissance active en temps réel (W, OBIS 1.7.0/2.7.0), énergie prélevée/injectée tarifs 1/2 (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Pointe quart-horaire maximale belge (W, OBIS 1.6.0), Volume du compteur de gaz (m³).

#### Consignes Pilotables & Données Écrites par GEMS
Flux de télégrammes numériques en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Liaison matérielle directe sans latence avec les compteurs communicants belges et néerlandais ; fournit chaque seconde des télégrammes validés par CRC pour le délestage VE sous la seconde et l'écrêtage capacitaire.

---

### 4.20 SMA Compteur d'Énergie 2.0 / Data Manager M (Modbus TCP)

- **Identifiant du Modèle**: `sma_energymeter`
- **Fabricant / Marque**: SMA
- **Modèles Matériels Compatibles**: SMA Compteur d'Énergie 2.0, SMA Data Manager M (Modbus TCP Speedwire)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 2 ou 126)

#### Données de Télémétrie Lues par GEMS
Puissance active réseau prélevée/injectée (W), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage du bridage de puissance active (commande des onduleurs SMA via Data Manager).

#### Rôle Pratique & Automatisation GEMS
Mesure la puissance au point de raccordement et agit comme passerelle ; informe GEMS du bilan net et transmet les consignes de bridage solaire aux onduleurs SMA.

---

### 4.21 Schneider Electric Acti9 iEM3000 / PM3200 Series

- **Identifiant du Modèle**: `schneider_iem3000`
- **Fabricant / Marque**: Schneider Electric
- **Modèles Matériels Compatibles**: Schneider Electric Acti9 iEM3150, iEM3155, iEM3255, PowerLogic PM3200 Series
- **Interface de Communication**: Modbus RTU via passerelle RS485 ou Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W), Énergie active prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Comptage résidentiel et tertiaire de précision ; fournit une télémétrie déterministe des courants de phase pour protéger les tableaux électriques.

---

### 4.22 Shelly 3EM (Gen 1 Compteur Triphasé)

- **Identifiant du Modèle**: `shelly_3em`
- **Fabricant / Marque**: Shelly
- **Modèles Matériels Compatibles**: Shelly 3EM (Gen 1 Triphasé Wi-Fi Compteur d'Énergie avec 120A CT Clamps)
- **Interface de Communication**: API HTTP REST locale (Port par défaut : 80, JSON Endpoint: /status)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W), Puissance par phase (W), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Énergie cumulée injectée/consommée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Sortie contacteur 10 A intégrée (Activation / Désactivation via /relay/0?turn=on).

#### Rôle Pratique & Automatisation GEMS
Lit à haute fréquence les pinces ampèremétriques triphasées en Wi-Fi ; le contacteur intégré peut enclencher des charges thermiques ou délester des équipements non prioritaires lors des pointes.

---

### 4.23 Shelly Pro 3EM / Gen3 3EM-63T (Compteur Triphasé)

- **Identifiant du Modèle**: `shelly_pro_3em`
- **Fabricant / Marque**: Shelly
- **Modèles Matériels Compatibles**: Shelly Pro 3EM, Shelly Pro 3EM-400, Shelly Gen3 3EM-63T (DIN-Rail Ethernet/Wi-Fi)
- **Interface de Communication**: RPC HTTP local Gen 2/3 (Port par défaut : 80, JSON Endpoint: /rpc/EM.GetStatus)

#### Données de Télémétrie Lues par GEMS
Puissance active nette sur les trois phases (W), Puissance active par phase (W), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V), Compteurs d'énergie 4 quadrants (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Sortie relais auxiliaire intégrée (Activation / Désactivation via /rpc/Switch.Set).

#### Rôle Pratique & Automatisation GEMS
Compteur rail DIN Ethernet haute fiabilité : fournit une télémétrie de phase instantanée pour le délestage VE sous la seconde, tandis que sa sortie relais auxiliaire pilote le boost PAC ou l'eau chaude sanitaire.

---

### 4.24 Siemens SENTRON (PAC2200 / 7KT1665 Meter)

- **Identifiant du Modèle**: `siemens_pac2200`
- **Fabricant / Marque**: Siemens
- **Modèles Matériels Compatibles**: Siemens SENTRON PAC2200, 7KT1665 Series Triphasé Modbus Compteurs Intelligents
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W), Énergie prélevée/injectée cumulée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Comptage industriel haut de gamme ; surveille la capacité de raccordement et alimente GEMS pour le délestage actif et le calcul des économies.

---

### 4.25 Socomec COUNTIS E24/E34/E44 / DIRIS A-40

- **Identifiant du Modèle**: `socomec_meter`
- **Fabricant / Marque**: Socomec
- **Modèles Matériels Compatibles**: Socomec COUNTIS E24, E34, E44 Series, DIRIS A-40 Compteurs d'Énergie Multifonctions
- **Interface de Communication**: Modbus RTU via passerelle RS485 (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active totale (W), Énergie active prélevée/injectée (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Comptage triphasé précis pour sites résidentiels et tertiaires ; renseigne GEMS sur la répartition par phase afin d'équilibrer la charge VE et protéger les fusibles.

---

### 4.26 WAGO 879 Series (879-3000 / 879-3020 / 879-3040)

- **Identifiant du Modèle**: `wago_879`
- **Fabricant / Marque**: WAGO
- **Modèles Matériels Compatibles**: WAGO 879 Series (879-3000, 879-3020, 879-3040 Triphasé DIN-Rail Compteurs d'Énergie)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active (W), Énergie active totale (kWh), Courants triphasés (L1, L2, L3 en A), Tensions triphasées (L1, L2, L3 en V).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Compteur rail DIN de précision ; transmet tensions et courants triphasés à GEMS pour la protection temps réel des fusibles, le calcul du surplus solaire et la visualisation PowerFlow.

---

### 4.27 Accuenergy AcuRev / Acuvim Series Meter

- **Identifiant du Modèle**: `accuenergy_meter`
- **Fabricant / Marque**: Accuenergy
- **Modèles Matériels Compatibles**: Accuenergy Acuvim II, AcuRev 1310, AcuRev 2100 Sous-compteur Multi-départs
- **Interface de Communication**: Modbus TCP / RTU via passerelle RS485 (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active nette réseau en temps réel (W), Énergie totale (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Surveillance triphasée haute précision du point de livraison et équilibrage de charge par phase pour sites tertiaires et résidentiels.

---

### 4.28 Algodue UPM209 / UPM309 Series Meter

- **Identifiant du Modèle**: `algodue_meter`
- **Fabricant / Marque**: Algodue
- **Modèles Matériels Compatibles**: Algodue UPM209, UPM309 Triphasé Analyseurs de Réseau
- **Interface de Communication**: Modbus RTU / TCP via passerelle RS485 (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active nette réseau en temps réel (W), Énergie totale (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Mesure continue des échanges réseau, suivi du facteur de puissance et protection contre la surcharge du disjoncteur principal.

---

### 4.29 Chint DTSU666 / DTSU666-H Compteur Triphasé

- **Identifiant du Modèle**: `chint_dtsu666`
- **Fabricant / Marque**: Chint
- **Modèles Matériels Compatibles**: Chint DTSU666, DTSU666-H Triphasé Direct & CT Compteurs Intelligents
- **Interface de Communication**: Modbus RTU via RS485 / Modbus TCP Gateway (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance active nette réseau en temps réel (W), Énergie totale prélevée & injectée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Intégration standard de compteur réseau bidirectionnel triphasé ; pilote le calcul du surplus photovoltaïque et la modulation des bornes VE.

---

### 4.30 Hager ECM / ECR / ECP Compteur d'Énergie

- **Identifiant du Modèle**: `hager_meter`
- **Fabricant / Marque**: Hager
- **Modèles Matériels Compatibles**: Hager ECM, ECR, ECP, et SM103E Monophasé et Triphasé Compteurs d'Énergie
- **Interface de Communication**: Modbus RTU / TCP via Agardio / IP Gateway (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Surveillance sur rail DIN du tableau résidentiel fournissant une télémétrie de phase sous la seconde à la protection anti-surcharge GEMS.

---

### 4.31 Janitza UMG Series Analyseur de Réseau

- **Identifiant du Modèle**: `janitza_umg`
- **Fabricant / Marque**: Janitza
- **Modèles Matériels Compatibles**: Janitza UMG 96RM, UMG 604, UMG 509 Analyseurs de Qualité de Réseau
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions composées/simples (V), Fréquence (Hz).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Intégration d'analyseur de réseau industriel haute précision capturant à haute fréquence les flux électriques et les déséquilibres de phases.

---

### 4.32 Kamstrup Compteur d'Énergie (Modbus Gateway)

- **Identifiant du Modèle**: `kamstrup_meter`
- **Fabricant / Marque**: Kamstrup
- **Modèles Matériels Compatibles**: Kamstrup OMNIPOWER et MULTICAL Compteurs Électriques & Thermiques
- **Interface de Communication**: Modbus RTU / TCP via M-Bus / Modbus Gateway (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Intègre les compteurs électriques et thermiques de chauffage urbain dans la supervision énergétique globale GEMS.

---

### 4.33 Landis+Gyr Compteur Industriel de Réseau

- **Identifiant du Modèle**: `landisgyr_meter`
- **Fabricant / Marque**: Landis+Gyr
- **Modèles Matériels Compatibles**: Landis+Gyr E550, E650, E850 Compteurs Industriels & Tertiaires
- **Interface de Communication**: Modbus RTU / TCP via Communication Unit (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau en temps réel (W), Énergie totale prélevée & injectée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Surveille les points de raccordement tertiaires et industriels de forte puissance afin de garantir le respect des plafonds d'écrêtage.

---

### 4.34 Phoenix Contact EMpro Compteur d'Énergie

- **Identifiant du Modèle**: `phoenix_empro`
- **Fabricant / Marque**: Phoenix Contact
- **Modèles Matériels Compatibles**: Phoenix Contact EMpro EEM-MA370, EEM-MB370 Series
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Transmet en temps réel les mesures triphasées en tête d'installation à GEMS pour un suivi instantané du surplus solaire.

---

### 4.35 Weidmüller Compteur d'Énergie (500 / 600 / 700)

- **Identifiant du Modèle**: `weidmuller_meter`
- **Fabricant / Marque**: Weidmüller
- **Modèles Matériels Compatibles**: Weidmüller Compteur d'Énergie 525, 610, 700 Series
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh), Courants de phase (L1, L2, L3 en A), Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Supervision énergétique de classe industrielle pour bâtiments tertiaires et tableaux divisionnaires multi-départs.

---

### 4.36 YouLess LS120 Compteur à Impulsions & P1

- **Identifiant du Modèle**: `youless_ls120`
- **Fabricant / Marque**: YouLess
- **Modèles Matériels Compatibles**: YouLess LS120 Dongle Optique à Impulsions & P1
- **Interface de Communication**: API HTTP REST locale (Port par défaut : 80, Endpoint: /a?f=j)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau en temps réel (W), Énergie totale prélevée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Télémétrie réseau en lecture seule.

#### Rôle Pratique & Automatisation GEMS
Se connecte sur le réseau local aux ports P1 des compteurs numériques ou par lecteur optique aux compteurs électromécaniques sans abonnement cloud.

---

### 4.37 Fronius Compteur Intelligent IP / Solar API v1

- **Identifiant du Modèle**: `fronius_smartmeter_ip`
- **Fabricant / Marque**: Fronius
- **Modèles Matériels Compatibles**: Fronius Compteur Intelligent IP, TS 65A-3, TS 5kA-3, TS 100A-1 (Direct IP ou via onduleur Fronius)
- **Interface de Communication**: API HTTP locale Fronius Solar v1 (`GET /solar_api/v1/GetMeterRealtimeData.cgi?Scope=Device&DeviceId=0`)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau signée (W), Énergie totale prélevée & injectée (kWh), Courants signés par phase (L1, L2, L3 en A), Tensions de phase (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Lecture seule

#### Rôle Pratique & Automatisation GEMS
Comptage réseau HTTP local sans câblage additionnel pour écosystèmes Fronius, fournissant les courants signés par phase pour la protection fusibles et l'écrêtage.

---

### 4.38 Huawei EMMA-A02 / DTSU666-H Capteur de Puissance Intelligent

- **Identifiant du Modèle**: `huawei_emma`
- **Fabricant / Marque**: Huawei
- **Modèles Matériels Compatibles**: Huawei EMMA-A02 Energy Management Assistant, Huawei Capteur de Puissance Intelligent DTSU666-H / DDSU666-H
- **Interface de Communication**: Modbus TCP / RTU (Port : 502, Holding `31633`–`31666` sur EMMA-A02 & `2102`–`2175` Float32 sur DTSU666-H)

#### Données de Télémétrie Lues par GEMS
Puissance signée au point de raccordement (W), Énergie totale prélevée & injectée (kWh), Courants triphasés signés (A), Tensions triphasées (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Lecture seule

#### Rôle Pratique & Automatisation GEMS
Télémétrie haute vitesse au point de raccordement pour sites Huawei SUN2000 & LUNA2000 équipés d'EMMA-A02 ou de capteurs RS485 dédiés.

---

### 4.39 KOSTAL Compteur d'Énergie Intelligent (KSEM G1 / G2)

- **Identifiant du Modèle**: `kostal_ksem`
- **Fabricant / Marque**: KOSTAL
- **Modèles Matériels Compatibles**: KOSTAL Compteur d'Énergie Intelligent G1 & G2 (DIN-Rail Ethernet / RS485 Compteur Réseau)
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité par défaut : 71, Registres Holding `0`–`143` & `512`–`519`)

#### Données de Télémétrie Lues par GEMS
Puissance active prélevée & injectée (0.1 W), Énergie totale prélevée & injectée (0.1 Wh -> kWh), Courants directionnels par phase (A) & tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Lecture seule

#### Rôle Pratique & Automatisation GEMS
Mesure réseau rail DIN Ethernet sous la seconde avec courants directionnels par phase pour l'équilibrage DLB et l'écrêtage capacitaire.

---

### 4.40 Tasmota SML / OBIS Lecteur Optique Infrarouge & EcoTracker

- **Identifiant du Modèle**: `tasmota_sml`
- **Fabricant / Marque**: Tasmota
- **Modèles Matériels Compatibles**: Tasmota SML / OBIS / DLMS Têtes de Lecture Optiques IR (Hichi, BitShake) & everHome EcoTracker
- **Interface de Communication**: API HTTP JSON locale (`/cm?cmnd=Status%208` StatusSNS & EcoTracker `/v1/json`)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau en temps réel (W), Compteurs d'énergie totale prélevée & injectée (kWh), Courants de phase (A) & Tensions (V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Lecture seule

#### Rôle Pratique & Automatisation GEMS
Lecture optique infrarouge sans cloud pour compteurs numériques européens dépourvus de port RJ12 P1.

---

### 4.41 Compteur Intelligent Modbus Personnalisé (Profil Registres UI)

- **Identifiant du Modèle**: `custom_modbus_meter`
- **Fabricant / Marque**: Custom Modbus
- **Modèles Matériels Compatibles**: Tout analyseur réseau rail DIN ou sous-compteur de production PV Modbus TCP ou RS-485 RTU configuré via l'Éditeur UI de Profils Registres certifié
- **Interface de Communication**: Modbus TCP / RTU (Port configurable ou bus `/dev/serial/by-id/*`, ID d'unité, registres d'entrée et de maintien `FC03`/`FC04`)

#### Données de Télémétrie Lues par GEMS
Puissance nette réseau ou PV (W), Compteurs d'énergie prélevée & injectée (kWh), Courants de phase (`L1, L2, L3` en A) & Tensions (`L1, L2, L3` en V) mappés via l'UI selon tous les ordres d'octets (`ABCD`, `CDAB`, `BADC`, `DCBA`).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Lecture seule

#### Rôle Pratique & Automatisation GEMS
Permet un mappage de registres vérifié avec test de lecture en un clic pour les compteurs d'énergie Modbus industriels et régionaux (en compteur principal réseau ou sous-compteur de production PV).

---

### 4.42 Compteur Intelligent Allemand (Tête Optique IR SML / D0 mME / iMSys)

- **Identifiant du Modèle**: `sml_usb_ir`
- **Fabricant / Marque**: Volkszähler / Weidmann / Hichi / Iskra / EMH / Landis+Gyr / Holley / EasyMeter
- **Modèles Matériels Compatibles**: Compteurs numériques allemands Moderne Messeinrichtung (mME) & Intelligentes Messsystem (iMSys) (Iskra MT681/MT175, EMH eHZ/mMe4.0, Landis+Gyr E320, Holley DTZ541, EasyMeter Q3A/Q3M) via tête de lecture optique infrarouge USB (Volkszähler, Weidmann Elektronik, Hichi USB IR)
- **Interface de Communication**: Interface Série USB Optique Infrarouge — Port par défaut : `/dev/ttyUSB0` ou `/dev/serial/by-id/*`, 9600 bauds `8N1` (option `7E1` D0), SML binaire v1 (`1b1b1b1b`) & CEI 62056-21 Mode D0

#### Données de Télémétrie Lues par GEMS
Puissance active nette réseau instantanée (OBIS `16.7.0`, `15.7.0` ou `1.7.0`–`2.7.0` W), Énergie cumulée prélevée & injectée (OBIS `1.8.0` & `2.8.0` kWh), Puissances actives & courants par phase (OBIS `36.7.0`/`56.7.0`/`76.7.0` & `31.7.0`/`51.7.0`/`71.7.0`), Tensions par phase (OBIS `32.7.0`/`52.7.0`/`72.7.0` V).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Lecture seule

#### Rôle Pratique & Automatisation GEMS
Lecture optique USB directe sans cloud des compteurs allemands mME et iMSys (interface optique INFO déverrouillée par code PIN) : fournit chaque seconde (1 Hz) la puissance nette et les charges par phase pour la compensation PV §14a EnWG EMS-Steuerung, la limitation de déséquilibre VDE-AR-N 4105 (4,6 kVA) et le plafond d'injection 60 % §9 EEG.

---

### 4.43 Compteur Enedis Linky TIC (USB Série)

- **Identifiant du modèle**: `linky_tic_serial`
- **Fabricant / Fournisseur**: Enedis
- **Modèles matériels pris en charge**: Compteurs communicants Enedis Linky (monophasé & triphasé) via optocoupleur USB TIC (Mode Historique `1200 7E1` & Mode Standard `9600 7E1`)
- **Interface de communication**: USB Série TIC — `/dev/ttyUSB0`, `9600` bauds `7E1` (ou `1200` bauds `7E1`), validation checksum Enedis

#### Données de télémétrie lues par GEMS
Puissance réseau instantanée (`SINSTS`/`SINSTI`/`PAPP`), Énergie soutirée/injectée (`EAST`/`EAIT`/`BBRH*` kWh), Courants et tensions par phase, Couleurs EDF Tempo en direct (`PTEC`/`DEMAIN`/`STGE`).

#### Consignes pilotables et écrites par GEMS
Autonome / Lecture seule

#### Ce que GEMS fait concrètement avec cet équipement
Lecture USB TIC locale sans cloud avec décodage prioritaire des jours EDF Tempo Bleu/Blanc/Rouge pour la précharge nocturne batterie, le délestage VE/PAC en Heures Pleines Rouges et le zéro-injection CACSI.

---

### 4.44 Passerelle Enedis Linky TIC (LAN TCP / HTTP JSON local)

- **Identifiant du modèle**: `linky_tic_network`
- **Fabricant / Fournisseur**: Enedis
- **Modèles matériels pris en charge**: Passerelles Linky TIC LAN / Wi-Fi (Tasmota `StatusSNS.TIC`, Denky D4, ESPHome, TCP port `23`)
- **Interface de communication**: TCP LAN local (port `23`) ou endpoint HTTP JSON local

#### Données de télémétrie lues par GEMS
Puissance instantanée (`SINSTS`/`SINSTI`/`PAPP`), Énergie cumulée (`EAST`/`EAIT`/`BBRH*` kWh), Courants/tensions par phase, Couleurs EDF Tempo en direct.

#### Consignes pilotables et écrites par GEMS
Autonome / Lecture seule

#### Ce que GEMS fait concrètement avec cet équipement
Collecte la télémétrie Linky TIC et les couleurs EDF Tempo sur le réseau local sans câble USB direct vers le compteur.

---

### 4.45 Compteur Autriche / Suisse DLMS AES-128 (USB P1 / M-Bus)

- **Identifiant du modèle**: `austria_smartmeter_serial`
- **Fabricant / Fournisseur**: DLMS / DACH
- **Modèles matériels pris en charge**: Compteurs autrichiens et suisses avec interface client P1 / M-Bus (Landis+Gyr E450/E350, Kaifa MA309, Iskra AM550, Sagemcom T210 — Wiener Netze, EVN, EKZ, BKW, ewz)
- **Interface de communication**: USB Série — `115200` bauds `8N1` (P1) ou `2400` bauds `8E1` (M-Bus), HDLC (`0x7E`, CRC-16/X-25) & M-Bus, déchiffrement local DLMS AES-128-GCM / AES-128-CTR

#### Données de télémétrie lues par GEMS
Puissance active (`1.7.0`/`2.7.0` W), Énergie cumulée (`1.8.0`/`2.8.0` kWh), Tensions et courants triphasés (`32.7.0`/`52.7.0`/`72.7.0` V, `31.7.0`/`51.7.0`/`71.7.0` A).

#### Consignes pilotables et écrites par GEMS
Autonome / Lecture seule (clé hexadécimale AES-128 32 caractères optionnelle stockée localement)

#### Ce que GEMS fait concrètement avec cet équipement
Déchiffre localement les trames DLMS autrichiennes et suisses pour l’équilibrage de charge 1 Hz, l’autoconsommation et les communautés énergétiques physiques ZEV/LEG/EEG.

---

### 4.46 Passerelle Autriche / Suisse DLMS (LAN TCP / HTTP SHRDZM)

- **Identifiant du modèle**: `austria_smartmeter_network`
- **Fabricant / Fournisseur**: DLMS / DACH
- **Modèles matériels pris en charge**: Modules SHRDZM SmartMeter, passerelles ESPHome DLMS et convertisseurs Série-Ethernet TCP
- **Interface de communication**: Flux TCP LAN (clé AES-128 optionnelle) ou endpoint HTTP JSON SHRDZM local

#### Données de télémétrie lues par GEMS
Puissance active (`1.7.0`/`2.7.0` W), Énergie cumulée (`1.8.0`/`2.8.0` kWh), Tensions et courants triphasés.

#### Consignes pilotables et écrites par GEMS
Autonome / Lecture seule

#### Ce que GEMS fait concrètement avec cet équipement
Intègre les compteurs autrichiens et suisses via le réseau local pour la protection du disjoncteur général et l’optimisation tarifaire EPEX `AT`/`CH` et HP/HC suisse.
---

### 4.47 Shelly PM1 / Plus PM Mini / Pro PM (Read-Only Sub-Meter)

- **Identifiant du Modèle**: `shelly_pm_meter`
- **Fabricant / Marque**: Shelly
- **Modèles Matériels Compatibles**: Shelly PM Mini Gen3, Plus PM Mini, Pro PM (Gen2+)
- **Interface de Communication**: Local HTTP RPC Port 80 (`/rpc/PM1.GetStatus` / `/rpc/Switch.GetStatus`)

#### Données de Télémétrie Lues par GEMS
Active Power (`apower` W), Voltage (V), Signed Current (A), Import Energy (`aenergy.total` Wh → kWh), Returned Energy (`ret_aenergy.total` Wh → kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Lecture seule

#### Rôle Pratique & Automatisation GEMS
Sous-compteur monophasé strictement en lecture seule via `/rpc/PM1.GetStatus` (secours mis en cache sur `/rpc/Switch.GetStatus`). Aucune interface de coupure exposée pour protéger les charges critiques.

---

### 4.48 Schneider Electric PowerTag Energy (Panel Server / Smartlink)

- **Identifiant du Modèle**: `schneider_powertag`
- **Fabricant / Marque**: Schneider Electric
- **Modèles Matériels Compatibles**: Acti9 PowerTag Energy 63 / M250 / M630 / F160 / Rope via PAS600 / PAS800 / Smartlink
- **Interface de Communication**: Modbus TCP Port 502 (Virtual Unit IDs `100+`)

#### Données de Télémétrie Lues par GEMS
Total Active Power (`0x0BF3` Float32 W), Per-Phase Power (`0x0BED` W), Phase Currents (`0x0BB7` A), L-N Voltages (`0x0BD3` V), Delivered Energy (`0x0C87` Int64 Wh), Received Energy (`0x0C8B` Int64 Wh).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Lecture seule

#### Rôle Pratique & Automatisation GEMS
Supervision en lecture seule des capteurs sans fil Schneider Electric PowerTag Energy derrière EcoStruxure Panel Server ou PowerTag Link (Unit ID virtuels `100+`, lecture directe en watts, garde-fous `NaN`/sentinelles).

---

### 4.49 Chargee Sparky / Flint P1 Smart Meter (Local HTTP)

- **Identifiant du Modèle**: `chargee_sparky_p1`
- **Fabricant / Marque**: Chargee
- **Modèles Matériels Compatibles**: Chargee Sparky (fw 95+), Chargee Flint (fw 105+)
- **Interface de Communication**: Local Wi-Fi HTTP Port 80 (`/api/v1/data` JSON & `/api/v1/telegram` DSMR)

#### Données de Télémétrie Lues par GEMS
Net Grid Power (W), Import & Export Energy (kWh), Phase Voltages (V) & Currents (A), Gas/Water (m³), Quarter-Hour & Monthly Peak (W), Serial Number (`/api`).

#### Consignes Pilotables & Données Écrites par GEMS
Autonome / Lecture seule

#### Rôle Pratique & Automatisation GEMS
Intégration compteur P1 Wi-Fi locale sans cloud lisant `/api/v1/data` JSON avec secours automatique vers les télégrammes DSMR bruts sur `/api/v1/telegram` et lecture du numéro de série sur `/api`.

---

### 4.50 Compteur Smappee Genius Flex (MQTTS Local)

- **Identifiant du Modèle**: `smappee_genius_flex_mqtt`
- **Fabricant / Marque**: Smappee
- **Modèles Matériels Compatibles**: Smappee Genius Flex Energy Controller (Local MQTT API App, Port 443)
- **Interface de Communication**: MQTTS Local Port 443 (TLS, certificat LAN auto-signé, identifiants MQTT v3.1.1, abonnement `metering/#`)

#### Données de Télémétrie Lues par GEMS
Puissances agrégées réseau/production/stockage (`metering/totals/power`, toutes les 5 s), courants/tensions par phase (`metering/grid/<id>/*`) et énergies cumulées import/export (Wh -> kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Abonnement télémétrie en lecture seule (aucune écriture ; associer à `smappee_genius_flex` Modbus TCP pour le pilotage de borne VE).

#### Rôle Pratique & Automatisation GEMS
Mesure énergétique locale LAN pour sites Smappee Genius Flex (rôle compteur PV pris en charge) sans interrogation cloud (`expérimental`, en attente de validation terrain).

---

### 4.51 Accuenergy AcuRev 2100 / 4100 Multi-Circuit Submeter (Modbus TCP)

- **Identifiant du Modèle**: `accuenergy_multicircuit`
- **Fabricant / Marque**: Accuenergy
- **Modèles Matériels Compatibles**: Accuenergy AcuRev 2100 / 2000 / 4100 Multi-Circuit Meters
- **Interface de Communication**: Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Float32 total active power (W), import/export energy (kWh), and 3-phase line voltages & currents (`16384+`).

#### Consignes Pilotables & Données Écrites par GEMS
Télémétrie lecture seule (Monitor-Only)

#### Rôle Pratique & Automatisation GEMS
Commercial multi-circuit PCC and PV sub-metering over Modbus TCP/RTU for site energy balancing. (`expérimental`).

---

### 4.52 Compteur Intelligent / SMGW EEBUS (SHIP/SPINE — MA-MGCP / MA-MPC)

- **Identifiant du Modèle**: `eebus_meter`
- **Fabricant / Marque**: EEBUS
- **Modèles Matériels Compatibles**: Passerelles Smart Meter (SMGW), compteurs CLS et compteurs au point de livraison compatibles EEBUS `MA-MGCP` / `MA-MPC`
- **Interface de Communication**: EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0` sur port TLS `4712` avec découverte mDNS & appairage SKI)

#### Données de Télémétrie Lues par GEMS
Puissance nette soutirée/injectée (W), énergies cumulées import & export (kWh), courants triphasés (A) et tensions de phase (V).

#### Consignes Pilotables & Données Écrites par GEMS
Lecture Seule (Télémétrie Uniquement)

#### Rôle Pratique & Automatisation GEMS
Intègre la télémétrie locale normalisée EEBUS `MA-MGCP` / `MA-MPC` au point de livraison dans la boucle de régulation 1 Hz de GEMS pour le calcul du surplus solaire, la protection du disjoncteur et l'écrêtage.

---

## 5. Relais Intelligents & Actionneurs Thermiques (34 Appareils)

Les relais intelligents, routeurs solaires et contacteurs pilotent les charges thermiques importantes — pompes à chaleur (via contacts secs SG-Ready ou Modbus TCP direct), ballons d'eau chaude sanitaire (ECS), pompes de filtration de piscine et thermoplongeurs électriques. GEMS enclenche ces équipements dès que le surplus solaire dépasse les seuils configurés ou lorsque les prix spot deviennent négatifs, avec une hystérésis stricte anti-court-cycle pour protéger les compresseurs.

### 5.1 Relais HTTP Générique

- **Identifiant du Modèle**: `generic_relay`
- **Fabricant / Marque**: Générique
- **Modèles Matériels Compatibles**: Relais HTTP REST Générique (ESP8266, ESP32, Tasmota, Shelly Gen1, Custom Microcontrollers)
- **Interface de Communication**: HTTP REST local (Port par défaut : 80 / 8080, URL configurables pour l'état et la commutation)

#### Données de Télémétrie Lues par GEMS
Consommation active de l'appareil raccordé (W, optionnel si comptabilisé).

#### Consignes Pilotables & Données Écrites par GEMS
État de sortie du contacteur relais (Activation / Désactivation).

#### Rôle Pratique & Automatisation GEMS
Pilotage automatisé de contacteur : enclenche les chauffe-eau électriques, pompes de piscine ou chauffages résistifs lorsque l'injection solaire dépasse un seuil configurable (ex. > 1500 W pendant 2 minutes), avec hystérésis stricte de durée minimale de marche et d'arrêt.

---

### 5.2 Shelly Plus 1PM / Pro 1PM / Plug S (Relais & Mesure de Puissance)

- **Identifiant du Modèle**: `shelly_plus_1pm`
- **Fabricant / Marque**: Shelly
- **Modèles Matériels Compatibles**: Shelly Plus 1PM, Shelly Pro 1PM, Shelly Plug S, Shelly Pro 2PM (Gen 2 / Gen 3 Mongoose OS)
- **Interface de Communication**: RPC HTTP local Gen 2/3 (Port par défaut : 80, Endpoints: /rpc/Switch.Set, /rpc/Switch.GetStatus)

#### Données de Télémétrie Lues par GEMS
Puissance active de l'appareil raccordé (W), Consommation d'énergie cumulée (kWh), Température interne de l'appareil (°C), Tension d'alimentation (V).

#### Consignes Pilotables & Données Écrites par GEMS
État de sortie du contacteur relais (Activation / Désactivation via /rpc/Switch.Set).

#### Rôle Pratique & Automatisation GEMS
Boost Pompe à Chaleur SG-Ready & Automatisation d'Appareils : enclenche l'état SG-Ready 3 (mode boost thermique) des pompes à chaleur ou ballons ECS lors de surplus solaires ou d'heures à prix négatifs, tout en journalisant la puissance réelle dans GEMS.

---

### 5.3 Module Relais E/S Numériques Modbus

- **Identifiant du Modèle**: `modbus_relay`
- **Fabricant / Marque**: Relais / E/S Modbus
- **Modèles Matériels Compatibles**: Waveshare Modbus RTU/TCP Relay, ADAM-4000/6000, Moxa ioLogik, Kincony Modbus Relay
- **Interface de Communication**: Modbus TCP / RTU via RS485 (Port par défaut : 502, ID esclave : 1)

#### Données de Télémétrie Lues par GEMS
États des entrées / bobines numériques (Ouvert / Fermé).

#### Consignes Pilotables & Données Écrites par GEMS
Commande des bobines de relais (Bobines 1–8 Marche / Arrêt).

#### Rôle Pratique & Automatisation GEMS
Commutation industrielle de contacteurs pour charges de forte intensité, batteries thermiques triphasées et délestage de machines lors des pointes.

---

### 5.4 SG-Ready Pompe à Chaleur (Daikin/Nibe/Bosch/Vaillant/Panasonic)

- **Identifiant du Modèle**: `sgready_heatpump`
- **Fabricant / Marque**: SG-Ready (Daikin, Nibe, Bosch/Nefit, Vaillant, Panasonic, Mitsubishi, Stiebel Eltron, Wolf)
- **Modèles Matériels Compatibles**: Pompes à chaleur standard SG-Ready 4 états via deux canaux RelayController liés (`sgready_relay1_id` + `sgready_relay2_id`, ex. relais Shelly ou Modbus) ou passerelle HTTP REST locale
- **Interface de Communication**: Liaison Double Relais 4 États (`[1,0]`, `[0,0]`, `[0,1]`, `[1,1]`) ou API HTTP REST locale (`/api/sgready`)

#### Données de Télémétrie Lues par GEMS
État de fonctionnement SG-Ready 4 états (État 1 `[1,0]` : Délestage réseau / État 2 `[0,0]` : Normal / État 3 `[0,1]` : Solaire & tarif creux recommandé / État 4 `[1,1]` : Boost thermique forcé), puissance électrique cumulée (W).

#### Consignes Pilotables & Données Écrites par GEMS
Pilotage complet SG-Ready 4 états (`État 1` délestage de pointe limité à 2 h max., `État 2` Normal, `État 3` préchauffage confort solaire/pré-pointe, `État 4` boost forcé à prix négatifs) avec temporisation anti-court-cycle compresseur de 600 s.

#### Rôle Pratique & Automatisation GEMS
Stockage thermique 4 états & protection de pointe : préchauffe l'ECS et les ballons tampons lors de surplus solaires ou de créneaux peu coûteux avant les pointes du soir (`État 3`), maximise le stockage thermique en cas de prix négatifs (`État 4`) et ne déleste le compresseur (`État 1`) qu'en dernier recours lorsque les VE sont en pause et l'appui batterie épuisé.

---

### 5.5 Shelly Plus 1 / Pro 1 (Relais à Contact Sec)

- **Identifiant du Modèle**: `shelly_plus_1`
- **Fabricant / Marque**: Shelly
- **Modèles Matériels Compatibles**: Shelly Plus 1, Shelly Pro 1 (Gen 2 / Gen 3 relais à contact sec libre de potentiel)
- **Interface de Communication**: RPC HTTP local (Port par défaut : 80, Endpoint: /rpc/Switch.Set)

#### Données de Télémétrie Lues par GEMS
État du relais (Marche / Arrêt), température interne (°C), état de l'entrée.

#### Consignes Pilotables & Données Écrites par GEMS
État de sortie du relais à contact sec (Activation / Désactivation).

#### Rôle Pratique & Automatisation GEMS
Contact sec libre de potentiel permettant de piloter les entrées SG-Ready de pompes à chaleur, les bornes d'inhibition externes de wallbox VE ou les circulateurs.

---

### 5.6 Shelly Plus 2PM / Pro 2PM (Double Relais & Compteur)

- **Identifiant du Modèle**: `shelly_plus_2pm`
- **Fabricant / Marque**: Shelly
- **Modèles Matériels Compatibles**: Shelly Plus 2PM, Shelly Pro 2PM (Relais double canal avec mesure de puissance indépendante)
- **Interface de Communication**: RPC HTTP local (Port par défaut : 80, Endpoints: /rpc/Switch.Set, /rpc/Switch.GetStatus)

#### Données de Télémétrie Lues par GEMS
Puissance active Canal 1 & Canal 2 (W), énergie cumulée par canal (kWh), Tension d'alimentation (V).

#### Consignes Pilotables & Données Écrites par GEMS
États des deux sorties relais (Canal 0 & Canal 1 Marche / Arrêt indépendants).

#### Rôle Pratique & Automatisation GEMS
Automatisation indépendante à deux canaux : commande et mesure plusieurs étages de chauffe résistifs ou pilote les deux relais d'une interface PAC SG-Ready complète (États 1 à 4).

---

### 5.7 Daikin Altherma 3 & HomeHub (Smart Grid Modbus)

- **Identifiant du Modèle**: `daikin_altherma`
- **Fabricant / Marque**: Daikin
- **Modèles Matériels Compatibles**: Daikin Altherma 3 R / H / M & Daikin HomeHub (`EKRHH`) Systèmes de Pompe à Chaleur
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité : 1, Input `21`–`50` & Holding `2`, `53`)

#### Données de Télémétrie Lues par GEMS
Puissance électrique instantanée de la pompe à chaleur (W), température du ballon ECS (°C), température de départ d'eau (°C), état Smart Grid.

#### Consignes Pilotables & Données Écrites par GEMS
Mode Smart Grid (`53` : fonctionnement normal vs Boost surplus PV recommandé) & consigne de température ECS (`2`).

#### Rôle Pratique & Automatisation GEMS
Automatisation thermique native en Modbus TCP pour pompes à chaleur Daikin Altherma 3 : convertit le surplus PV et l'électricité à prix négatif en eau chaude sanitaire et chauffage.

---

### 5.8 my-PV AC•THOR / AC•THOR 9s / AC ELWA 2 Routeur Solaire

- **Identifiant du Modèle**: `mypv_acthor`
- **Fabricant / Marque**: my-PV
- **Modèles Matériels Compatibles**: my-PV AC•THOR (3 kW), AC•THOR 9s (9 kW), AC ELWA 2, AC ELWA-E Thermoplongeurs Photovoltaïques Linéaires
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité : 1, Registres Holding `1000`–`1003`)

#### Données de Télémétrie Lues par GEMS
Puissance réelle de chauffe du thermoplongeur (W), température du ballon d'eau chaude sanitaire (`0,1 °C`), état de fonctionnement.

#### Consignes Pilotables & Données Écrites par GEMS
Consigne linéaire progressive de puissance thermique (`1000` : `0–9000 W`), état relais Boost et consigne de température maximale du ballon (`1002`).

#### Rôle Pratique & Automatisation GEMS
Stockage thermique proportionnel zéro-injection : dérive au watt près tout le surplus photovoltaïque vers les ballons d'eau chaude avant toute injection réseau ou bridage.

---

### 5.9 NIBE S-Series Pompe à Chaleur (S1155 / S1255 / S2125 / VVM)

- **Identifiant du Modèle**: `nibe_heatpump`
- **Fabricant / Marque**: NIBE
- **Modèles Matériels Compatibles**: NIBE S1155, S1255, S1156, S1256, S2125, SMO S40, VVM S320 Pompes à Chaleur Inverter
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité : 1, Input `8`, `2166`, `2285` & Holding `697`, `707`)

#### Données de Télémétrie Lues par GEMS
Puissance électrique instantanée du compresseur (`2166` W), Énergie électrique consommée cumulée (`2285` kWh), Température haute du ballon ECS (`8` °C).

#### Consignes Pilotables & Données Écrites par GEMS
Boost ECS SG-Ready / Smart Price Luxury (`697` / `47`) et consigne de température de confort (`707` `0,1 °C`).

#### Rôle Pratique & Automatisation GEMS
Intégration directe Modbus TCP Wi-Fi/Ethernet pour pompes à chaleur NIBE Série S : renforce le stockage thermique durant les surplus solaires et les heures creuses EPEX.

Note : Sur NIBE Série S (et KNV Topline S) firmware 4.7.5+ / 4.13.12+, GEMS prend également en charge le SG-Ready 4 états natif sur Holding `6008` (retour Input `1911`) et la limitation externe de puissance sur `2741` / `6007` (pas de `0,1 kW`), avec secours `697` / `47`.

---

### 5.10 Stiebel Eltron / Tecalor ISG Web & Plus (WPM)

- **Identifiant du Modèle**: `stiebel_eltron_isg`
- **Fabricant / Marque**: Stiebel Eltron
- **Modèles Matériels Compatibles**: Stiebel Eltron & Tecalor WPM3, WPM3i, WPMsystem Pompes à Chaleur via ISG web / ISG plus Gateway
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité : 1, Input `521`, `2500`, `3506` & Holding `1509`, `4000`–`4002`)

#### Données de Télémétrie Lues par GEMS
Température du préparateur ECS (`521` °C), état compresseur & circulateur ECS (`2500`), Énergie électrique cumulée (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Activation gestion énergétique SG-Ready (`4000=1`), État 2 / État 3 Boost PV SG-Ready (`4001`–`4002`) et consigne ECS Confort (`1509`).

#### Rôle Pratique & Automatisation GEMS
Pilotage normalisé Modbus TCP du boost SG-Ready et de la consigne de confort ECS pour pompes à chaleur Stiebel Eltron et Tecalor.

---

### 5.11 Tasmota Prise Connectée / Relais de Puissance DIN

- **Identifiant du Modèle**: `tasmota_relay`
- **Fabricant / Marque**: Tasmota
- **Modèles Matériels Compatibles**: Tasmota Wi-Fi / Ethernet Prises Connectées, Sonoff POW, Nous A1T, et Contacteurs DIN Multi-canaux
- **Interface de Communication**: API HTTP de commandes locale (`/cm?cmnd=Power%20On|Off` & `/cm?cmnd=Status%208`)

#### Données de Télémétrie Lues par GEMS
Puissance active appelée (W), Énergie cumulée (kWh), Tension d'alimentation (V), Courant de charge (A).

#### Consignes Pilotables & Données Écrites par GEMS
État de sortie des canaux relais (`Power{1..8} On` / `Off` avec protection par hystérésis).

#### Rôle Pratique & Automatisation GEMS
Commutation et mesure de puissance locales 100 % sans cloud pour chauffe-eau résistifs, pompes de piscine, chargeurs VAE et relais auxiliaires.

---

### 5.12 Askoma ASKOHEAT+ Modbus TCP Thermoplongeur Solaire PV

- **Identifiant du Modèle**: `askoheat_diverter`
- **Fabricant / Marque**: Askoma
- **Modèles Matériels Compatibles**: Askoma ASKOHEAT+ (AHIR-BI-PLUS 1.75 kW – 19.25 kW) Thermoplongeurs PV à Bride et à Visser à 7 Étages
- **Interface de Communication**: Modbus TCP (Port par défaut : 502, ID d'unité : 1, Registres Holding `100`, `200`–`202`, `300`–`304`)

#### Données de Télémétrie Lues par GEMS
Puissance réelle du thermoplongeur (`300` W), température d'eau du ballon (`302` `0,1 °C`), masque binaire des étages actifs (`301`), Énergie thermique cumulée (`304` `0.1 kWh`).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne progressive de surplus/charge (`200`–`201` W), commande à 7 étages (`100` étages 0–7), boost anti-légionellose et consigne de température maximale d'eau (`202` `0,1 °C`).

#### Rôle Pratique & Automatisation GEMS
Dérivation électrothermique solaire proportionnelle à 7 étages et continue pour thermoplongeurs Askoma ASKOHEAT+ : convertit l'excédent solaire et l'électricité à prix négatif en eau chaude sanitaire.

---

### 5.13 FNN Steuerbox / Récepteur de Télécommande Centralisée (Relais §14a / §9 EEG)

- **Identifiant du Modèle**: `fnn_steuerbox`
- **Fabricant / Marque**: FNN / VNB
- **Modèles Matériels Compatibles**: Interfaces relais allemandes FNN Steuerbox & contacts secs de récepteurs de télécommande centralisée Rundsteuerempfänger (FRE) via passerelles HTTP RPC multi-entrées (Shelly Pro/Plus I4), GPIO local ou modules Modbus TCP/RTU 4 entrées numériques (WAGO, Phoenix Contact, Waveshare)
- **Interface de Communication**: Interface Relais Contact Sec HTTP RPC Local / GPIO Local / Modbus — Port par défaut : 502 (Modbus `FC02`/`FC03`) ou 80 (`/rpc/Shelly.GetStatus` Contacts `K1`–`K4`)

#### Données de Télémétrie Lues par GEMS
Matrice relais d'écrêtement d'injection PV §9 EEG à 4 paliers (`K1`/`K2` : `100 %` sans restriction, `60 %` Palier 1, `30 %` Palier 2, `0 %` arrêt total d'injection) et contact d'abaissement SteuVE §14a EnWG (`K3`/`K4`).

#### Consignes Pilotables & Données Écrites par GEMS
Bobine relais optionnelle de retour d'acquittement / test GRD (`DO0`) et application automatique sur tout le site des consignes §14a EnWG `LPC` et §9 EEG `LPP`.

#### Rôle Pratique & Automatisation GEMS
Passerelle matérielle pour boîtiers allemands FNN Steuerbox et récepteurs Rundsteuerempfänger (FRE) des gestionnaires de réseau (VNB) : applique automatiquement l'écrêtement PV obligatoire §9 EEG à 4 paliers (`100 %`/`60 %`/`30 %`/`0 %`) et la limitation de charge §14a EnWG à `4,2 kW` (`GZF`) tout en préservant l'autoconsommation photovoltaïque locale.

---

### 5.14 Viessmann Vitocal (OneBase / Vitotronic Modbus & SG-Ready)

- **Identifiant du Modèle**: `viessmann_heatpump`
- **Fabricant / Marque**: Viessmann
- **Modèles Matériels Compatibles**: Pompes à chaleur Viessmann Vitocal 200-S, Vitocal 250-A, Vitocal 150-A / 151-A (One Base & Vitotronic 200 via passerelle Vitogate 200/300 Modbus TCP & SG-Ready)
- **Interface de Communication**: Modbus TCP — Port par défaut : 502 / ID d'unité : 1, Puissance compresseur reg `100`, Temp./consigne ECS regs `17`–`18`, État SG-Ready 4 états reg `200`

#### Données de Télémétrie Lues par GEMS
Puissance électrique instantanée du compresseur (`100` W), Températures d'eau chaude sanitaire (ECS) & de départ (`17` `0,1 °C`), Mode de fonctionnement actif SG-Ready 4 états (`200`).

#### Consignes Pilotables & Données Écrites par GEMS
Mode de fonctionnement SG-Ready 4 états (`200` : État `1` EVU-Sperre §14a EnWG, État `2` Normal, État `3` Boost Solaire / Modul 3 NT recommandé, État `4` Boost Thermique Forcé) et Consigne de température cible ECS (`18` `0,1 °C`).

#### Rôle Pratique & Automatisation GEMS
Automatisation thermique locale directe en Modbus TCP pour pompes à chaleur Viessmann Vitocal : valorise l'excédent photovoltaïque et les heures creuses §14a Modul 3 NT dans le ballon ECS et le tampon thermique tout en assurant un abaissement §14a EnWG État 1 conforme avec protection anti-court-cycle de 600 s.

---

### 5.15 Vaillant aroTHERM / flexoTHERM (Passerelle VR 921 / eBUS & SG-Ready)

- **Identifiant du Modèle**: `vaillant_heatpump`
- **Fabricant / Marque**: Vaillant
- **Modèles Matériels Compatibles**: Pompes à chaleur Vaillant aroTHERM plus, aroTHERM split, flexoTHERM exclusive, recoCOMPACT (via passerelle sensoNET VR 921 / eBUS-Modbus TCP & SG-Ready)
- **Interface de Communication**: Modbus TCP — Port par défaut : 502 / ID d'unité : 1, Puissance active reg `300`, Temp./consigne ECS regs `301`–`302`, État SG-Ready 4 états reg `310`

#### Données de Télémétrie Lues par GEMS
Puissance électrique active en direct (`300` W), Télémétrie thermique du ballon ECS & de départ (`301` `0,1 °C`), Mode de fonctionnement actif SG-Ready 4 états (`310`).

#### Consignes Pilotables & Données Écrites par GEMS
Mode de fonctionnement SG-Ready 4 états (`310` : État `1` EVU-Sperre §14a EnWG, État `2` Normal, État `3` Boost Solaire / Heures Creuses, État `4` Boost Forcé) et Consigne de température confort ECS (`302` `0,1 °C`).

#### Rôle Pratique & Automatisation GEMS
Pilotage local Modbus TCP sans cloud pour pompes à chaleur Vaillant aroTHERM et flexoTHERM : préchauffe l'eau chaude sanitaire et les ballons tampons durant les surplus solaires ou heures EPEX négatives et applique en toute sécurité les ordres d'abaissement SteuVE §14a EnWG.

---

### 5.16 Fronius Ohmpilot PV Solar Diverter (Solar API v1)

- **Identifiant du Modèle**: `fronius_ohmpilot`
- **Fabricant / Marque**: Fronius
- **Modèles Matériels Compatibles**: Fronius Ohmpilot 9.0-3 via Symo / GEN24 / Primo
- **Interface de Communication**: Local HTTP Port 80 (`/solar_api/v1/GetOhmPilotRealtimeData.cgi`)

#### Données de Télémétrie Lues par GEMS
Diverted Active Power (`PowerReal_PAC_Sum` W), Consumed Energy (`EnergyReal_WAC_Sum_Consumed` Wh → kWh), Tank Temperature (`Temperature_Channel_1` °C).

#### Consignes Pilotables & Données Écrites par GEMS
Supervision seule (Télémétrie en lecture seule)

#### Rôle Pratique & Automatisation GEMS
Supervision locale en lecture seule de la puissance dérivée Fronius Ohmpilot, de l'énergie thermique cumulée et de la température du ballon via Fronius Solar API v1.

---

### 5.17 Shelly Pro 2 / Pro 3 (Dry Contact Multi-Relay)

- **Identifiant du Modèle**: `shelly_pro_2`
- **Fabricant / Marque**: Shelly
- **Modèles Matériels Compatibles**: Shelly Pro 2, Shelly Pro 3 (Potential-Free DIN Relay)
- **Interface de Communication**: Local HTTP RPC Port 80 (`/rpc/Switch.GetStatus` & `/rpc/Switch.Set`, channels `1–3`)

#### Données de Télémétrie Lues par GEMS
Relay Channel Power (W, when reported) and Cumulative Energy (kWh).

#### Consignes Pilotables & Données Écrites par GEMS
État de sortie contact sec libre de potentiel (Marche / Arrêt via `/rpc/Switch.Set`, canal `1–3` mappé vers RPC `id=0..2`).

#### Rôle Pratique & Automatisation GEMS
Commutation sécurisée par contacts secs rail DIN multi-canaux pour pompes à chaleur SG-Ready, entrées chauffe-eau et contacteurs externes via HTTP RPC Gen2+ local.

---


### 5.18 Pompe à chaleur iDM (Navigator 2.0 Modbus TCP)

- **Identifiant du Modèle**: `idm_heatpump`
- **Fabricant / Marque**: iDM
- **Modèles Matériels Compatibles**: iDM AERO / TERRA Heat Pumps with Navigator 2.0 controller
- **Interface de Communication**: Modbus TCP Port 502 (ID d'unité par défaut : 1, FC04 `FLOAT32 CDAB` lecture / FC16 écriture)

#### Données de Télémétrie Lues par GEMS
Puissance électrique absorbée (`4122` `FLOAT32 CDAB` kW, convertie en W) et Température ECS haut B48 (`1014` °C).

#### Consignes Pilotables & Données Écrites par GEMS
Écritures FC16 dédupliquées (protection EEPROM) pour mode système (`1005`), demande ECS externe (`1712`, secours coil) et consigne ECS (`1032`, `35–70 °C`).

#### Rôle Pratique & Automatisation GEMS
Pilotage local sans cloud (boost ECS, veille/blocage et consigne température) pour pompes à chaleur iDM Navigator 2.0 (`expérimental`, en attente de validation terrain).

---

### 5.19 Pompe à chaleur Alpha Innotec / Novelan (Luxtronik 2.0 Modbus TCP)

- **Identifiant du Modèle**: `alpha_innotec_heatpump`
- **Fabricant / Marque**: Alpha Innotec
- **Modèles Matériels Compatibles**: Alpha Innotec & Novelan Heat Pumps with Luxtronik 2.0 controller (Modbus/GLT interface enabled)
- **Interface de Communication**: Modbus TCP Port 502 (ID d'unité par défaut : 1, lecture FC04 / écriture FC06)

#### Données de Télémétrie Lues par GEMS
État système (`37` FC04) et Température ballon ECS TBW (`4` FC04, `0,1 °C`). (Associer un sous-compteur pour la puissance électrique en W.)

#### Consignes Pilotables & Données Écrites par GEMS
Consigne ECS (`5`, `0,1 °C`, `30–65 °C`), Mode chauffage (`7`) et Mode ECS (`8` : `0` Auto, `2` Party/Boost, `4` Arrêt).

#### Rôle Pratique & Automatisation GEMS
Pilotage local 4 états (Auto/Party/Arrêt) et rehausse de consigne ECS pour Alpha Innotec et Novelan (`expérimental`, en attente de validation terrain).

---

### 5.20 Pompe à chaleur Samsung EHS (MIM-B19N / MIM-B19NT Modbus RTU)

- **Identifiant du Modèle**: `samsung_ehs_heatpump`
- **Fabricant / Marque**: Samsung
- **Modèles Matériels Compatibles**: Samsung EHS Mono / Split / TDM Plus via MIM-B19N or MIM-B19NT Modbus Interface
- **Interface de Communication**: Modbus RTU `9600 8E1` (ou passerelle TCP/RS485 Port 502, ID d'unité par défaut : 1)

#### Données de Télémétrie Lues par GEMS
État pompe à chaleur (`52` FC04, secours FC03) et température ECS actuelle (`75` FC03, `0,1 °C`).

#### Consignes Pilotables & Données Écrites par GEMS
Marche/Arrêt PAC (`52`), Activation ECS (`72`), Mode ECS (`73` : `0` Eco, `1` Standard, `2` Power, `3` Force) et consigne ECS (`74`, `0,1 °C`, `30–70 °C`).

#### Rôle Pratique & Automatisation GEMS
Pilotage local du boost ECS solaire (modes Power/Force), verrouillage Eco et consigne via Samsung MIM-B19N(T) (`expérimental`, en attente de validation terrain).

---

### 5.21 Pompe à chaleur Hoval (TopTronic E Modbus TCP / RTU)

- **Identifiant du Modèle**: `hoval_heatpump`
- **Fabricant / Marque**: Hoval
- **Modèles Matériels Compatibles**: Hoval Belaria / Thermalia / UltraSource with TopTronic E & HovalConnect Modbus Gateway
- **Interface de Communication**: Modbus TCP Port 502 ou RS-485 `9600 8N1` (ID d'unité par défaut : 1, Holding Big-Endian)

#### Données de Télémétrie Lues par GEMS
Puissance électrique active (`25611` I16 `0,1 kW`, secours `18737`), Énergie électrique totale (`25613` U32 BE kWh) et Temp. ECS haut SF1 (`1500` `0,1 °C`).

#### Consignes Pilotables & Données Écrites par GEMS
Mode ECS (`1496` : `0` Veille, `1` Semaine 1, `4` Constant boost) et Consigne ECS (`1497`, `0,1 °C`, `30–70 °C`).

#### Rôle Pratique & Automatisation GEMS
Mesure électrique locale et optimisation du ballon ECS sur pompes à chaleur Hoval TopTronic E (`expérimental`, en attente de validation terrain).

---

### 5.22 Pompe à chaleur Kermi x-change (x-center pro Modbus TCP / RTU)

- **Identifiant du Modèle**: `kermi_heatpump`
- **Fabricant / Marque**: Kermi
- **Modèles Matériels Compatibles**: Kermi x-change dynamic pro / fresh with x-center pro controller (Heat Pump module)
- **Interface de Communication**: Modbus TCP Port 502 ou RS-485 `38400 8N1` (**ID d'unité par défaut : `40`**)

#### Données de Télémétrie Lues par GEMS
Puissance électrique totale active (`108` I16, `0,1 kW` = `100 W/LSB`).

#### Consignes Pilotables & Données Écrites par GEMS
Puissance surplus PV modulation (`301` W, remise à `0` à l'arrêt) et Consigne ECS PV (`303`, `1 °C`, `30–65 °C`).

#### Rôle Pratique & Automatisation GEMS
Active la modulation PV native Kermi avec retour de puissance électrique (pré-remplit ID `40` et `38400 8N1` ; `expérimental`, en attente de validation terrain).

---

### 5.23 Pompe à chaleur OCHSNER Air Falcon / Hawk (OTS >= V3.0 Modbus TCP / RTU)

- **Identifiant du Modèle**: `ochsner_ots_heatpump`
- **Fabricant / Marque**: OCHSNER
- **Modèles Matériels Compatibles**: OCHSNER Air Falcon, Air Hawk, Terra DX/SW with OTS controller >= V3.0 (ZBH-Modbus)
- **Interface de Communication**: Modbus TCP Port 502 ou RS-485 `9600 8N1` (ID d'unité par défaut : 1, registres écriture `1`–`4` recopiés sur `11`–`14`)

#### Données de Télémétrie Lues par GEMS
État système (`49`), Temp. ECS T-WW (`29`, `1 °C`) et compteurs d'énergie électrique cumulés (`97`/`99`/`101`/`103` U32 CDAB kWh).

#### Consignes Pilotables & Données Écrites par GEMS
Registres écriture seule Mode installation (`1` : `0` Arrêt, `1` Chauffage), Mode ECS (`3` : `0`/`1`) et Consigne ECS (`4`, `0,1 °C`, `30–70 °C`).

#### Rôle Pratique & Automatisation GEMS
Suivi énergétique Modbus local, boost ECS solaire et effacement pour pompes à chaleur OCHSNER OTS >= V3.0 (`expérimental`, en attente de validation terrain).

---

### 5.24 Pompe à chaleur M-TEC (WPD / WPS / WPL / WPLK Modbus TCP)

- **Identifiant du Modèle**: `mtec_heatpump`
- **Fabricant / Marque**: M-TEC
- **Modèles Matériels Compatibles**: M-TEC WPD, WPS, WPL & WPLK Series Heat Pumps
- **Interface de Communication**: Modbus TCP Port 502 (ID d'unité par défaut : 1, lecture FC03 / écriture FC16)

#### Données de Télémétrie Lues par GEMS
Puissance électrique active (`707` U16 W), Énergie électrique totale (`702` I32 CDAB kWh) et température ECS actuelle (`401` `0,1 °C`).

#### Consignes Pilotables & Données Écrites par GEMS
Écritures FC16 pour consigne ECS (`402`, `0,1 °C`, `30–52 °C`), mode ECS (`403` : `0`–`3`), mode système (`1500`, restaure le mode précédent après blocage) et remise à zéro surplus PV (`1000 = 0`).

#### Rôle Pratique & Automatisation GEMS
Mesure de puissance en direct, charge ECS forcée et effacement pour pompes à chaleur M-TEC tout en préservant le mode système initial (`expérimental`, en attente de validation terrain).

---

### 5.25 Pompe à chaleur KNV Greenline (IO7 Modbus TCP / RTU)

- **Identifiant du Modèle**: `knv_greenline_heatpump`
- **Fabricant / Marque**: KNV
- **Modèles Matériels Compatibles**: KNV Greenline Heat Pumps with IO7 controller
- **Interface de Communication**: Modbus TCP Port 502 ou RS-485 `9600 8N1` (**ID d'unité par défaut : `241`**, FC04 lecture / FC16 écriture)

#### Données de Télémétrie Lues par GEMS
État pompe à chaleur (`34` FC04) et Température ECS (`12` FC04, `0,1 °C`). (Le compteur thermique `52` n'est pas confondu avec la puissance électrique.)

#### Consignes Pilotables & Données Écrites par GEMS
Écritures FC16 pour activation chauffage HC1 (`100`), activation ECS (`124`) et consigne ECS (`125`, `0,1 °C`, `30–65 °C`).

#### Rôle Pratique & Automatisation GEMS
Pilotage local chauffage/ECS et consigne de température sur régulateurs KNV IO7 avec ID `241` pré-rempli automatiquement (`expérimental`, en attente de validation terrain).

---

### 5.26 Pompe à chaleur Gree Versati (Split / Monobloc / Tout-en-un Modbus RTU)

- **Identifiant du Modèle**: `gree_versati_heatpump`
- **Fabricant / Marque**: Gree
- **Modèles Matériels Compatibles**: Gree Versati III / IV Split, Monoblock & All-in-One Air-to-Water Heat Pumps (Modbus RTU V1.7)
- **Interface de Communication**: Modbus RTU `9600 8N1` (ou passerelle TCP/RS485 Port 502, ID d'unité par défaut : 1 ; éviter `0` et `126`)

#### Données de Télémétrie Lues par GEMS
État unité (`117` FC03) et température de régulation ballon (`128` FC03, `1 °C`).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne ballon d'eau chaude (`13` FC06, `1 °C`, `40–75 °C`) et Marche/Arrêt (`42` FC06 : `0xAA` ON / `0x55` OFF).

#### Rôle Pratique & Automatisation GEMS
Pilotage BMS local marche/arrêt et rehausse de température ballon ECS pour pompes à chaleur Gree Versati (`expérimental`, en attente de validation terrain).

---

### 5.27 Pompe à chaleur ThermannPro (THE-006F1 - THE-024F3 Modbus RTU / TCP)

- **Identifiant du Modèle**: `thermannpro_heatpump`
- **Fabricant / Marque**: ThermannPro
- **Modèles Matériels Compatibles**: ThermannPro THE-006F1 through THE-024F3 Air-to-Water Heat Pumps (Protocol V1.0)
- **Interface de Communication**: Modbus RTU `9600 8N1` (ou convertisseur TCP COM2 Port 502, ID d'unité par défaut : 1)

#### Données de Télémétrie Lues par GEMS
Fréquence compresseur (`0x0040` Hz), Temp. ballon ECS T16 (`0x0054` °C) et consommation 6 min optionnelle (`0x00E1` Wh convertie en W moyen).

#### Consignes Pilotables & Données Écrites par GEMS
Consigne ECS (`0x0302`, `20–75 °C`, `1 °C`), Marche/Arrêt (`0x0305`) et Mode utilisateur (`0x0307` : `0` Standard, `1` Powerful boost, `2` Silencieux).

#### Rôle Pratique & Automatisation GEMS
Commutation locale Standard/Powerful, coupure de blocage et boost ECS pour pompes à chaleur ThermannPro (`expérimental`, en attente de validation terrain).

---


### 5.28 Panasonic Aquarea Heat Pump (PAW-AW-MBS-H / Intesis Modbus)

- **Identifiant du Modèle**: `panasonic_aquarea`
- **Fabricant / Marque**: Panasonic
- **Modèles Matériels Compatibles**: Panasonic Aquarea Generation H / J / K / L via PAW-AW-MBS-H
- **Interface de Communication**: Modbus RTU 9600 8N2 / TCP Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Tank, heating, and cooling electrical consumption (`45`–`47` W) and DHW tank temperature (`32` °C).

#### Consignes Pilotables & Données Écrites par GEMS
4-state SG-Ready lockout/boost (`0`, `4`, `30`) and direct DHW tank target setpoint (`33`, `40–65 °C`).

#### Rôle Pratique & Automatisation GEMS
Solar-surplus DHW boosting, cheap-hour thermal storage, and grid lockout control for Panasonic Aquarea heat pumps. (`expérimental`).

---

### 5.29 Weishaupt Heat Pump (WEM / Aeroblock / Biblock Modbus TCP)

- **Identifiant du Modèle**: `weishaupt_heatpump`
- **Fabricant / Marque**: Weishaupt
- **Modèles Matériels Compatibles**: Weishaupt Aeroblock / Biblock / Geoblock (WEM Modbus TCP)
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 1, max 5 regs/read)

#### Données de Télémétrie Lues par GEMS
DHW tank temperature (`2101`, `0.1 °C`) and daily total energy (`6100` kWh).

#### Consignes Pilotables & Données Écrites par GEMS
System mode (`0`), PV surplus wattage setpoint (`1` W), timed DHW push (`2101` min), and DHW setpoint (`2102`, `0.1 °C`).

#### Rôle Pratique & Automatisation GEMS
Native PV-surplus power signaling and timed domestic hot water boosting for Weishaupt heat pumps. (`expérimental`).

---

### 5.30 Lambda Heat Pump (EU08L / EU10L / EU13L / EU15L Modbus TCP)

- **Identifiant du Modèle**: `lambda_heatpump`
- **Fabricant / Marque**: Lambda
- **Modèles Matériels Compatibles**: Lambda EU08L / EU10L / EU13L / EU15L Heat Pumps
- **Interface de Communication**: Modbus TCP Port 502 (Unit ID: 1, FC16 writes)

#### Données de Télémétrie Lues par GEMS
E-Manager / compressor electrical input power (`103`/`1012` W), cumulative energy (`1020` Wh), and boiler top temp (`2002`).

#### Consignes Pilotables & Données Écrites par GEMS
E-Manager grid surplus signal (`102` W, cyclic 5-min refresh), heating curve offset (`5050`), and DHW setpoint (`2050`).

#### Rôle Pratique & Automatisation GEMS
Closed-loop E-Manager solar-surplus and dynamic-tariff thermal optimization for Lambda heat pumps via FC16 writes. (`expérimental`).

---

### 5.31 Thermia Heat Pump (Genesis / Mega / Calibra / Atlas Modbus)

- **Identifiant du Modèle**: `thermia_heatpump`
- **Fabricant / Marque**: Thermia
- **Modèles Matériels Compatibles**: Thermia Genesis / Calibra / Atlas / Mega Heat Pumps
- **Interface de Communication**: Modbus RTU 19200 8E1 / TCP Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Tap water top temperature (`15`, `0.01 °C`), compressor RPM (`5`), and auxiliary heater demand (`6`).

#### Consignes Pilotables & Données Écrites par GEMS
Tap water & heating enable coils (`8`, `9`) and DHW start/stop temperature band (`22`, `23`, `0.01 °C`).

#### Rôle Pratique & Automatisation GEMS
Local Modbus DHW temperature band shifting and lockout control for Thermia Genesis heat pumps. (`expérimental`).

---

### 5.32 HMS Intesis AC / HVAC Modbus Gateway (Daikin / Mitsubishi / Fujitsu / Samsung)

- **Identifiant du Modèle**: `intesis_hvac_gateway`
- **Fabricant / Marque**: HMS Intesis
- **Modèles Matériels Compatibles**: HMS Intesis INMBSDAI / INMBSMIT / INMBSPAN / INMBSFGL / INMBSSAM / INMBSTOS
- **Interface de Communication**: Modbus RTU 9600 8N1/8N2 / TCP Port 502 (Unit ID: 1)

#### Données de Télémétrie Lues par GEMS
Unit on/off state (`0`), operating mode (`1`), user setpoint (`4` °C), and ambient reference temperature (`5` °C).

#### Consignes Pilotables & Données Écrites par GEMS
Unit on/off switch (`0`) and direct room temperature setpoint (`4`, `16–30 °C`).

#### Rôle Pratique & Automatisation GEMS
Pre-heating and pre-cooling HVAC zones during surplus solar or low-tariff hours via standard HMS Intesis gateways. (`expérimental`).

---

### 5.33 Industrial Modbus I/O Relay (Advantech ADAM / Moxa ioLogik / Brainboxes / Waveshare)

- **Identifiant du Modèle**: `industrial_modbus_io`
- **Fabricant / Marque**: Advantech / Moxa / Waveshare
- **Modèles Matériels Compatibles**: Advantech ADAM-6050/6052/6060, Moxa ioLogik E1212/E1214, Brainboxes ED-588, Waveshare 8CH IO
- **Interface de Communication**: Modbus TCP Port 502 / RS-485 9600 8N1 (Unit ID: 1, Bay -> Coil channel)

#### Données de Télémétrie Lues par GEMS
Live digital output coil status (`FC01`).

#### Consignes Pilotables & Données Écrites par GEMS
Single-coil relay actuation (`FC05`) on configurable channel (`Bay 1` = Coil `0`; `Bay 17` = Coil `16` for ADAM-6050/6060 DO0).

#### Rôle Pratique & Automatisation GEMS
Industrial DIN-rail relay control for boilers, SG-Ready dry contacts, contactors, and commercial load shedding. (`expérimental`).

---


*Document maintenu automatiquement par GEMS (Grid Energy Management System). Référentiel canonique des 245 profils d'intégration matérielle (262 modèles enregistrés au total, incluant les alias multi-modèles, les profils EEBUS et les 6 modèles de simulation).*

---

### 5.34 Pompe à Chaleur / Charge Pilotable EEBUS (SHIP/SPINE — EG-LPC / MA-MPC)

- **Identifiant du Modèle**: `eebus_heatpump`
- **Fabricant / Marque**: EEBUS
- **Modèles Matériels Compatibles**: Pompes à chaleur et charges thermiques pilotables certifiées EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0` : `EG-LPC`, `MA-MPC`, `OHPCF`)
- **Interface de Communication**: EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0` sur port TLS `4712` avec découverte mDNS & appairage SKI)

#### Données de Télémétrie Lues par GEMS
Puissance électrique consommée en temps réel (W), courants par phase (A) et état de confirmation de limitation active.

#### Consignes Pilotables & Données Écrites par GEMS
Plafond de puissance consommée `EG-LPC` (W) pour le bridage réseau et recommandations de boost thermique SG-Ready / surplus solaire.

#### Rôle Pratique & Automatisation GEMS
Assure une coordination locale sans cloud des pompes à chaleur EEBUS : applique de manière fiable les limitations §14a EnWG tout en préchauffant l'ECS et le ballon tampon lors des surplus solaires ou heures creuses EPEX.

---

## Protocoles de Communication & Configuration Réseau

### 1. Recommandations Passerelles Modbus TCP & RTU (Privilégié pour Bornes & Onduleurs)
- **Latence Infra-Seconde** : Le protocole Modbus TCP permet à GEMS de lire les registres et d'appliquer les consignes de courant en 200 à 500 millisecondes. Cette réactivité est indispensable pour absorber instantanément les appels de puissance domestiques (four électrique, table à induction).
- **Bus RS485 Multipoint Partagé & Passerelles Mono-Socket** : Plusieurs esclaves Modbus RTU raccordés sur un même adaptateur USB-RS485 (ou derrière une passerelle Ethernet-RS485 mono-connexion) partagent automatiquement un verrou de bus sérialisé et thread-safe avec débit et parité configurables (`8N1` / `8E1` / `8O1`).
- **Liaison USB Persistante `/dev/serial/by-id/*`** : Lorsque plusieurs câbles USB-RS485 et USB-P1 sont branchés sur le Contrôleur GEMS, GEMS détecte et affiche les liens matériels persistants (`/dev/serial/by-id/usb-FTDI_...`) sous forme de pastilles cliquables afin d'éviter toute inversion de ports au redémarrage.
- **Coexistence avec la Facturation CPO Externe** : Pour les véhicules de société dont la borne reste connectée en OCPP à un opérateur de facturation tiers ou un service de remboursement employeur, GEMS module localement le courant via Modbus TCP sans jamais interrompre la session ni le canal de facturation.
- **Ports Standards** : Le Modbus TCP standard utilise le port `502`. SolarEdge et KOSTAL utilisent généralement le port `1502`. Les clés Wi-Fi/LAN Solis, SofarSolar et GoodWe utilisent fréquemment le port `8899`.

### 2. Serveur WebSocket Natif OCPP 1.6-J
- **Serveur CSMS Embarqué** : GEMS intègre nativement un serveur WebSocket OCPP 1.6-J à l'écoute sur le port dédié `8887` ainsi que sur le port `8080` (`/api/ocpp/<ChargePointID>`).
- **Exploitation 100 % Locale Résidentielle & Flotte** : Les bornes dépourvues de Modbus TCP ouvert (p. ex. Huawei FusionCharge, EVBox, VW ID. Charger, Schneider EVlink) pointent simplement leur URL OCPP vers :
  ```text
  ws://<IP-Controleur-GEMS>:8887/<ChargePointID>
  ws://<IP-Controleur-GEMS>:8080/api/ocpp/<ChargePointID>
  ```
- **Mécanisme de Pilotage** : GEMS émet des profils `SetChargingProfile` avec une résolution de 0,1 A / 1 A (incluant la mise en pause à `0,0 A`) pour réguler finement la puissance de charge.

### 3. Interfaces Compteurs Intelligents (P1 DSMR & RS485)
- **Câble Série P1 USB** : Câble direct USB vers RJ12 branché sur le Contrôleur GEMS (`/dev/ttyUSB0`). Le débit standard est de `115200` bauds pour DSMR 4.x/5.x et Fluvius (Belgique), ou `9600` bauds pour les anciens compteurs DSMR 2.x/3.x. En Belgique, le port client P1 doit être activé via *Mijn Fluvius*.
- **Passerelle Réseau P1** : Les lecteurs P1 réseau (HomeWizard Wi-Fi P1, ponts TCP sur les ports `23`, `8088` ou `8260`) diffusent les télégrammes DSMR sur le réseau local sans câblage jusqu'au contrôleur GEMS.

### 4. API Locales REST & JSON-RPC
- Les équipements tels que HomeWizard (`/api/v1/data`), Shelly Gen 2/3 (`/rpc/EM.GetStatus`), go-e Charger (`/api/status`), APsystems EZ1 (`:8050/getOutputData`) et Enphase Envoy (`/ivp/livedata/status`) sont interrogés et pilotés directement sur le LAN en HTTP GET/POST sans aucune dépendance aux serveurs cloud des fabricants.

### 5. Pilotage Réseau & Équipements Natif EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0`)
- **Identité X.509 / SKI Persistante & Découverte mDNS** : GEMS opère en tant que Customer Energy Manager (CEM) EEBUS sur le port TLS configurable `4712` avec un certificat ECDSA persistant et une clé Subject Key Identifier (SKI) hexadécimale de 40 caractères.
- **Téléconduite GRD / Smart Meter Gateway (`CS-LPC` & `CS-LPP`)** : Se connecte aux passerelles Smart Meter Gateway / boîtiers FNN Steuerbox (incluant l'écrêtage Allemagne **§14a EnWG**) pour appliquer automatiquement les limites de consommation (`LPC`), les plafonds de repli sur perte de heartbeat (`4,2 kW` par défaut, durée minimale `2h–24h`) et le bridage d'injection (`LPP`).
- **Modèles Natifs EEBUS** :
  - `eebus_evse` : **Borne de Recharge VE EEBUS** (`CEM OPEV` protection surcharge, `OSCEV` autoconsommation solaire, télémétrie `EVCC` / `EVCEM` / `EVSECC`).
  - `eebus_heatpump` : **Pompe à Chaleur / Charge Pilotable EEBUS** (`EG-LPC` relié aux états SG-Ready + mesure `MA-MPC`).
  - `eebus_meter` : **Compteur Intelligent / SMGW EEBUS** (mesures du point de raccordement réseau `MA-MGCP` / `MA-MPC`).

### 6. Récapitulatif des Ports Réseau

| Port | Protocole | Équipements Associés par Défaut |
| :--- | :--- | :--- |
| `502` | Modbus TCP | Huawei, SMA, Fronius, Sungrow, Victron, Deye, ABL, ABB, RAEDIAN, KEBA, Eastron, Carlo Gavazzi |
| `1502` | Modbus TCP (SunSpec) | Onduleurs & Bornes SolarEdge, KOSTAL Plenticore, openWB 2.0 |
| `8899` | Modbus TCP | Clés Wi-Fi/LAN Solis, SofarSolar, GoodWe |
| `8502` | Modbus TCP | Gamme Alpha ESS Storion |
| `4712` | EEBUS (`SHIP 1.0.1` / TLS) | Smart Meter Gateways (Steuerbox), Bornes VE EEBUS (`eebus_evse`), Pompes à chaleur (`eebus_heatpump`), Compteurs EEBUS (`eebus_meter`) |
| `8887` / `8080` | WebSocket (OCPP 1.6-J) | Serveur OCPP embarqué GEMS (`:8887/<ID>` ou `:8080/api/ocpp/<ID>`) |
| `80` / `443` | HTTP REST / JSON Local | HomeWizard P1, Shelly 3EM / Pro 3EM, go-e Charger, Enphase Envoy, SmartEVSE, sonnenBatterie, Sessy |
| `8884` | API JSON Locale | Contrôleur connecté Niko Home Control II |
| `8088` / `8260` / `23` | Flux TCP DSMR Brut | Passerelles TCP P1, Ser2Net, passerelles ESP-P1 |

### 7. Moteur de Test & Simulation (Modèles Démo Sans Matériel)

Pour les environnements de pré-configuration, les démonstrations commerciales et les tests automatisés sans matériel physique raccordé, GEMS propose six modèles simulés natifs couvrant les cinq catégories d'appareils :

| Modèle Démo | Identifiant | Catégorie | Télémétrie & Dynamique Simulées | Consignes Interactives |
| :--- | :--- | :--- | :--- | :--- |
| **Compteur Intelligent Numérique Démo (DSMR/P1)** | `demo_meter` | `meter` | Charge résidentielle de base, pointes matin/soir, courants & tensions triphasés asymétriques (230 V ±2 V), index prélèvement/injection kWh, gaz $m^3$, pointe quart-horaire flamande (`currentQuarterPeakW`). Équilibre automatiquement le bilan réseau selon la production PV, la batterie et la borne simulées. | Lecture seule (Bilan réseau synchronisé) |
| **Onduleur Solaire Démo (PV)** | `demo_solar` | `inverter` | Courbe solaire journalière en cloche (lever au coucher du soleil) mise à l'échelle de la puissance crête (p. ex. 5,0 kW) avec micro-fluctuations nuageuses (±3 %–10 %) et mesures triphasées. | `SetActivePowerLimit(W)` : bride dynamiquement la production active lors des prix négatifs ou du mode zéro-injection. |
| **Batterie Stationnaire Démo (BESS)** | `demo_battery` | `battery` | Intégration réaliste de l'état de charge ($dE/dt = P \cdot \eta$) entre le seuil de réserve de 10 % et 100 %, avec absorption autonome des excédents PV et couverture du déficit domestique. | `ChargeBattery(W)` et `DischargeBattery(W)` : répond aux ordres d'arbitrage EPEX et d'écrêtement de pointe. |
| **Onduleur Hybride & Stockage Démo** | `demo_hybrid_inverter` | `inverter` | Combinaison de production photovoltaïque et de stockage batterie intégré dans un seul équipement hybride. | `SetActivePowerLimit(W)`, `ChargeBattery(W)`, `DischargeBattery(W)`. |
| **Borne VE Intelligente Démo** | `demo_charger` | `charger` | Simulation d'un véhicule connecté appelant une puissance proportionnelle à la consigne ($P \approx \text{phases} \times 230\text{V} \times I$) avec variations réalistes et cumul d'énergie de session. | `SetChargeCurrent(A)` (6 A–32 A), `SetPhaseMode` (monophasé / triphasé). Entièrement compatible avec les modes DLB du Cluster de Flotte VE. |
| **Relais Intelligent / Pompe à Chaleur Démo** | `demo_relay` | `relay` | Simulation de compresseur thermique (~2,1 kW en marche, ~3 W en veille) avec suivi de température d'eau/ambiance. | `SetState(bool)` : commute le contact selon les règles d'automatisation. |

*Provisionnement Rapide :* Les installateurs peuvent déployer ou supprimer en un clic un kit complet coordonné de 4 appareils (Compteur Intelligent + Onduleur Solaire + Batterie + Borne VE) via le bouton **« 🧪 Ajout Rapide Kit Démo »** dans **Paramètres &rarr; Appareils**.
