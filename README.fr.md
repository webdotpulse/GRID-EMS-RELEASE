<p align="center">
  <a href="README.md"><img alt="🇬🇧 English (README.md)" src="https://img.shields.io/badge/🇬🇧_English-README.md-475569?style=for-the-badge" /></a>
  <a href="README.nl.md"><img alt="🇳🇱 Nederlands (README.nl.md)" src="https://img.shields.io/badge/🇳🇱_Nederlands-README.nl.md-475569?style=for-the-badge" /></a>
  <a href="README.fr.md"><img alt="🇫🇷 Français" src="https://img.shields.io/badge/🇫🇷_Français-Actif-0284c7?style=for-the-badge" /></a>
  <a href="README.de.md"><img alt="🇩🇪 Deutsch (README.de.md)" src="https://img.shields.io/badge/🇩🇪_Deutsch-README.de.md-475569?style=for-the-badge" /></a>
</p>

<p align="center">
  <a href="README.md">🇬🇧 English (<code>README.md</code>)</a> &nbsp;|&nbsp; <a href="README.nl.md">🇳🇱 Nederlands (<code>README.nl.md</code>)</a> &nbsp;|&nbsp; <strong>🇫🇷 Français</strong> &nbsp;|&nbsp; <a href="README.de.md">🇩🇪 Deutsch (<code>README.de.md</code>)</a>
</p>

<h1 align="center">⚡ GEMS (Grid Energy Management System)</h1>

<p align="center">Un système de gestion énergétique (EMS) léger, ultra-réactif et entièrement piloté par interface graphique, conçu pour superviser, piloter, automatiser et optimiser les installations solaires, batteries domestiques, bornes de recharge VE et réseaux électriques résidentiels et tertiaires.</p>

<p align="center">
  <img alt="Platform" src="https://img.shields.io/badge/Platform-GEMS%20Edge%20%2F%20Pro%20Fleet-0284c7?style=for-the-badge" />
  <img alt="Protocols" src="https://img.shields.io/badge/Protocols-Modbus%20%C2%B7%20OCPP%201.6--J%20%C2%B7%20P1%20%2F%20SML%20%C2%B7%20EEBUS-10b981?style=for-the-badge" />
  <img alt="Languages" src="https://img.shields.io/badge/Languages-EN%20%C2%B7%20NL%20%C2%B7%20FR%20%C2%B7%20DE-0d9488?style=for-the-badge" />
  <img alt="License" src="https://img.shields.io/badge/License-Proprietary-475569?style=for-the-badge" />
</p>

<p align="center">
  <a href="manuals/fr/gems-installer-manual-fr.pdf"><img alt="Manuel Installateur PDF" src="https://img.shields.io/badge/📕_Manuel_Installateur-PDF-0284c7?style=for-the-badge" /></a>
  <a href="manuals/fr/gems-user-manual-fr.pdf"><img alt="Manuel Utilisateur PDF" src="https://img.shields.io/badge/📗_Manuel_Utilisateur-PDF-10b981?style=for-the-badge" /></a>
  <a href="docs/fr/GRID-EMS-Return-On-Investment-fr.pdf"><img alt="Brochure Retour sur Investissement PDF" src="https://img.shields.io/badge/📈_Brochure_ROI-PDF-f59e0b?style=for-the-badge" /></a>
  <a href="docs/fr/GRID-EMS-Strategy-Guide-fr.pdf"><img alt="Guide des Stratégies Optimales PDF" src="https://img.shields.io/badge/🧭_Guide_Stratégies-PDF-059669?style=for-the-badge" /></a>
  <a href="manuals/fr/gems-server-connection-manual-fr.pdf"><img alt="Manuel Serveur Cloud PDF" src="https://img.shields.io/badge/☁️_Manuel_Serveur_Cloud-PDF-0284c7?style=for-the-badge" /></a>
  <a href="manuals/fr/gems-p1-meter-manual-fr.pdf"><img alt="Manuel Compteur P1 PDF" src="https://img.shields.io/badge/⚡_Manuel_Compteur_P1-PDF-10b981?style=for-the-badge" /></a>
  <a href="manuals/fr/gems-supported-hardware-manual-fr.pdf"><img alt="Référence Matériel PDF" src="https://img.shields.io/badge/🔌_Matériel_Compatible-PDF-0284c7?style=for-the-badge" /></a>
  <a href="manuals/fr/gems-fleet-dlb-manual-fr.pdf"><img alt="Manuel Flotte VE & DLB PDF" src="https://img.shields.io/badge/🚗_Flotte_VE_%26_DLB-PDF-10b981?style=for-the-badge" /></a>
  <a href="manuals/fr/gems-solis-easyway-manual-fr.pdf"><img alt="Manuel Solis & Easyway UNIV5200 PDF" src="https://img.shields.io/badge/🔋_Solis_%26_UNIV5200-PDF-ea580c?style=for-the-badge" /></a>
  <a href="manuals/fr/gems-huawei-manual-fr.pdf"><img alt="Manuel Huawei & FusionSolar PDF" src="https://img.shields.io/badge/☀️_Manuel_Huawei-PDF-dc2626?style=for-the-badge" /></a>
  <a href="manuals/fr/gems-enerlution-manual-fr.pdf"><img alt="Manuel Enerlution Hybride & Stockage PDF" src="https://img.shields.io/badge/⚡_Manuel_Enerlution-PDF-0d9488?style=for-the-badge" /></a>
  <a href="manuals/fr/gems-gsl-energy-manual-fr.pdf"><img alt="Manuel GSL Energy Tout-en-Un PDF" src="https://img.shields.io/badge/🔋_GSL_Energy_AIO-PDF-0284c7?style=for-the-badge" /></a>
  <a href="manuals/fr/index.html"><img alt="Portail Documentaire" src="https://img.shields.io/badge/💻_Portail-Documentation-8b5cf6?style=for-the-badge" /></a>
</p>

## Fonctionnalités Clés

- **Contrôleur Énergétique Local Dédié** : Équipement commercial préconfiguré fonctionnant à 100 % en local sans dépendance cloud.
- **Interface Web Temps Réel** : Interface réactive moderne diffusant les flux d'énergie à la seconde sur ordinateur, tablette et smartphone.
- **Intégration Cloud GRID-EMS-SERVER** : Synchronisation sortante exclusivement chiffrée en TLS 1.3 vers la plateforme centrale de gestion de flotte (`https://ems.newenergygrid.com`). Prend en charge la télémétrie haute fréquence, l'exécution d'ordres distants (`set_strategy_mode`, `set_battery_mode`, `throttle_ev_charger`, `set_relay`), l'authentification cryptographique par jeton matériel et une sécurité sans aucun port entrant ouvert.
- **Stockage Local Haute Fiabilité** : Conçu pour un fonctionnement commercial continu 24h/24 et 7j/7 avec historique énergétique durable.
- **Pilotage 100 % Graphique** : Aucune configuration YAML requise. Découverte, ajout, paramétrage, test et suppression des équipements entièrement depuis l'interface web intuitive (disponible en français, anglais, néerlandais et allemand — `EN` / `NL` / `FR` / `DE`).
- **262 Modèles Matériels Enregistrés** : Prise en charge native de 256 modèles d'équipements physiques (plus 6 profils de simulation intégrés) couvrant les onduleurs solaires et hybrides, batteries stationnaires (BESS), bornes de recharge VE (Modbus TCP/RTU, OCPP 1.6-J, EEBUS SHIP/SPINE, REST local), compteurs communicants P1, têtes optiques IR SML/D0 allemandes, EEBUS et Modbus, relais GRD FNN Steuerbox / FRE, routeurs solaires linéaires, pompes à chaleur SG-Ready 4 états et EEBUS, relais intelligents et profils Modbus personnalisés via l'UI.
- **Pilotage Réseau & Équipements Natif EEBUS (`SHIP 1.0.1` / `SPINE 1.3.0`)** : Pile Customer Energy Manager (CEM) complète avec identité ECDSA X.509 / SKI persistante, découverte mDNS, téléconduite GRD Smart Meter Gateway (`CS-LPC` écrêtage §14a EnWG avec mode repli + `CS-LPP` bridage injection PV), pilotage local des bornes VE EEBUS (`OPEV` / `OSCEV` / `EVCC` / `EVCEM`), modulation des pompes à chaleur (`EG-LPC` / `MA-MPC`) et mesure du point de raccordement réseau (`MA-MGCP`).
- **Plateformes Matérielles de Référence** : Conformément aux directives d'architecture système, **RAEDIAN** (gammes NEO, NEX et Gemini) constitue le modèle de référence principal pour les bornes de recharge VE et l'équilibrage dynamique de charge, et **Solis** (séries S5/S6 Hybride et Solis Retrofit) constitue le modèle de référence principal pour les onduleurs solaires hybrides et le stockage batterie.
- **Proxy OCPP 1.6-J Pass-Through pour Facturation Externe & DLB** : Moteur proxy OCPP 1.6-J bidirectionnel transparent permettant aux bornes (telles que Raedian et les wallbox OCPP 1.6-J) de se connecter directement aux plateformes de facturation CPO externes et aux services de remboursement employeur. GEMS achemine tous les messages OCPP sans altération tout en inspectant les télémesures, états de prise et transactions pour exécuter un équilibrage dynamique de charge (DLB) autonome à la seconde. Résilient en périphérie (edge) : en cas de coupure Internet, le délestage local continue sans interruption pour protéger l'installation électrique du site.
- **Cluster de Flotte VE Autonome & Dynamic Load Balancing (DLB) (Module Optionnel)** : Gestion multi-bornes prenant en charge jusqu'à **256 bornes de recharge** en OCPP 1.6-J (et jusqu'à 64 bornes en Modbus TCP sur un Contrôleur GEMS Pro Fleet ; plafond configurable par défaut de 32 jusqu'à 256) sous un plafond électrique partagé avec trois stratégies (`Equal Share`, `Priority Queue` à cinq niveaux `VIP > Haute > Normale > Basse > Solaire Seul` et `Solar First`), provisionnement automatique et cockpit dédié **Flotte EV**. Activable ou désactivable comme module optionnel dans **Paramètres &rarr; Appareils** afin de conserver une interface épurée sur les sites résidentiels.
- **Stratégies Dynamiques d'Optimisation du Site** :
  - *Mode Éco Solaire* : Maximise l'autoconsommation photovoltaïque et privilégie le stockage local et la charge VE plutôt que l'injection sur le réseau.
  - *Mode Flandre (Écrêtage Prédictif & Suivi du Pic Mensuel)* : Suit en continu la puissance quart-horaire glissante (15 minutes) localement. Réduit proactivement le courant des bornes VE et décharge la batterie domestique pour maintenir le pic quart-horaire projeté sous `capacity_peak_limit_kw`. Applique les tarifs moyens VNR flamands par année (`2026` : `53,39 €/kW/an`, `2027+` : `57,74 €/kW/an` HTVA, ou tarif personnalisé optionnel `capacity_tariff_kw_year` `20–150 €/kW/an` + TVA 6 %) pour des économies fidèles à la facture, intègre le **Plafond Adaptatif Intelligent** et protège les **Certificats Verts (GSC)** (90–450 €/MWh).
  - *Mode Pays-Bas (Saldering Intelligent, Règles d'Injection Post-2027 & Zéro-Injection)* : Protection par phase `3×25A` et limitation d'injection solaire (`min_profitable_export_price`), avec préréglages légaux HTVA 2026/2027 d'*Energiebelasting* (`0,09161 €` / `0,08802 €/kWh`), frais d'injection post-saldering (`fixed_feed_in_cost_kwh`) et vérification du plancher légal 2027–2029 (`>= 50 %` du tarif de fourniture nu).
  - *Conformité Marché Allemand (§14a EnWG BNetzA BK6-22-300, Solarspitzengesetz & VDE-AR-N 4105)* : Suite complète pour les installations allemandes incluant le pilotage **§14a EnWG *EMS-Steuerung*** (plafond réseau garanti de `4,2 kW` pondéré par le facteur de simultanéité légal BNetzA *GZF* sur `n` charges pilotables *SteuVE*, compensation en temps réel du surplus PV local afin que le solaire continue de charger les VE et batteries au-dessus du plafond réseau GRD, et modulation coordonnée **SG-Ready État 1** des pompes à chaleur via EEBUS `CS-LPC` ou contacts secs **FNN Steuerbox**), le ***Solarspitzengesetz* de février 2025** (**plafond d'injection §9 EEG à 60 %** des `kWp` installés après absorption locale VE/batterie et **rémunération nulle / écrêtement PV §51 EEG** lors des prix spot négatifs) et la protection **VDE-AR-N 4105 *Schieflastbegrenzung*** (`≤ 4,6 kVA` / `20 A` de déséquilibre monophasé sur raccordement triphasé).
  - *Arbitrage Dynamique de Batterie & Réserve Solaire Prix Négatifs* : Combine les tarifs EPEX Spot Day-Ahead quart-horaires (`15m`) ou horaires moyens (`60m`), la prévision solaire désactivable (`solar_forecast_enabled`) tenant compte de l'inclinaison/azimut de double toiture avec auto-étalonnage d'ombrage, des bornes SoC configurables (`min_battery_soc` `0 %–80 %`, `max_battery_soc` `50 %–100 %`) et l'apprentissage épuré de la charge domestique Semaine/Week-end sur 24 h — incluant le maintien **Réserve Solaire (`solar_hold`)** le matin afin de conserver de la capacité batterie libre pour absorber le photovoltaïque à prix négatif l'après-midi avant tout écrêtement.
  - *Objectif de Départ Borne VE (`+kWh avant HH:MM`, Sans API Véhicule)* : Cible énergétique et heure de départ optionnelles par borne (mesurées exclusivement par le compteur interne de la borne telle que **RAEDIAN**), sélectionnant le surplus solaire et les quarts d'heure les moins chers dans le respect du disjoncteur principal et du plafond capacitaire flamand.
  - *SG-Ready 4 États Double Relais & Préchauffage Thermique* : Associe deux canaux relais (ou REST local) en un contrôleur pompe à chaleur SG-Ready 4 états (`Délestage`, `Normal`, `Solaire/Creux Recommandé`, `Boost Forcé`) avec préchauffage confort et délestage de pointe en dernier recours.
- **Intégration Locale en Lecture Seule (MQTT & Modbus TCP)** : Client sortant MQTT v3.1.1 sans dépendance externe (avec auto-découverte Home Assistant en un clic) et serveur local LAN Modbus TCP en lecture seule (`FC03`/`FC04`, écritures refusées) sous **Paramètres &rarr; Réseau** — exposant puissances, courants/tensions par phase, index kWh et compteurs P1 M-Bus Gaz (`m³`) & Eau (`m³`).
- **Sous-Comptage Automatique Gaz (`m³`) & Eau (`m³` / `L`) via P1 M-Bus** : Décode automatiquement les canaux M-Bus gaz (`0-n:24.1.0(003)`, dont `24.2.3` belge) et eau potable (`0-n:24.1.0(007)`) des compteurs P1 DSMR / e-MUCS (ainsi que HomeWizard, YouLess, ESPHome et Custom Modbus), avec suivi journalier/mensuel/annuel, index fiscaux, graphiques historiques, rapports PDF et synchronisation 1:1 vers `GRID-EMS-SERVER`.
- **Marchés Benelux & Allemand 2026/2027, `Dynamic-DE` (§41a EnWG), Bihoraire Wallon 7j/7 & Préréglages GRD** : Modèles tarifaires natifs pour l'**Allemagne (assistant `Dynamic-DE` §41a EnWG EPEX Spot DE-LU** couvrant Tibber Deutschland, Ostrom SimplyDynamic, Octopus Energy Germany, Rabot Charge, aWATTar DE et E.ON / Vattenfall / EnBW Dynamic DE avec taxes légales 2026, **`19 % MwSt`** et ***Netzentgelte* variables §14a EnWG Modul 3** `NT` `00h00–06h00` & `11h00–15h00` / `ST` / `HT` `17h00–21h00`), Vattenfall Nederland FlexPrijs, Eneco Dynamic, Frank Energie, TotalEnergies Pixel Dynamic, Mega Smart/Cosy Dynamic, Bolt Dynamisch, Engie Dynamic / Flextime, Luminus Dynamic, Ecopower, Dats 24, Octa+, Trevion, Aspiravi et Bihoraire Belge (incluant la grille **Bihoraire Classique Wallonne 7j/7 obligatoire** : Heures creuses `22h00–07h00` & `11h00–17h00`, Heures pleines `07h00–11h00` & `17h00–22h00` lun–dim, strictement isolée de la Flandre, Bruxelles, NL et DE), avec préréglages GRD 2026/2027 pour la Flandre (Fluvius), Bruxelles (SIBELGA), la Wallonie (ORES & RESA fixe ou CWaPE `Tarif Impact` `ECO`/`MEDIUM`/`PIC`), l'accise fédérale belge par année (`2026` : `0,0422 €/kWh` ; `2027+` : `0,0392 €/kWh` HTVA 6 %), la **limite AC `800 W` Synergrid C10/11 pour stockage Plug & Play** en Belgique et l'*Energiebelasting* néerlandaise (TVA `21 %`).
- **Visualiseur Interactif de Courbe Tarifaire 24h** : Graphique `15m` / `60m` empilé détaillant le prix spot de gros, la marge fournisseur, les tarifs réseau GRD (y compris §14a Modul 3 allemand `NT`/`ST`/`HT`, les tranches wallonnes `ECO`/`MEDIUM`/`PIC` et le Bihoraire 7j/7 de midi), les accises et la TVA, le tarif d'injection dynamique et les alertes d'écrêtement à prix négatif.
- **Compatibilité DER SunSpec Série 700 (`Modèles 701 & 704`)** : Découverte automatique de repli des modèles SunSpec 701 (mesures AC DER) et 704 (limitation de puissance active `WMaxLimPct` et pilotage réactif `VarSet`) aux côtés des modèles 101–103 / 123 / 124 pour les onduleurs IEEE 1547, EN 50549 et Synergrid C10/11 avec rafraîchissement sans usure mémoire flash.
- **Intégration des Bornes VE (Modbus TCP Recommandé & OCPP 1.6-J Natif)** : Pilotage local direct prenant en charge la modulation dynamique de courant sous la seconde (pause 0 A et plage 6 A–32 A) pour l'écrêtage capacitaire et le suivi solaire. **Modbus TCP** est privilégié pour sa réactivité instantanée et permet aux bornes de rester connectées simultanément en OCPP aux plateformes CPO / split-billing (remboursement employeur). En alternative, un serveur WebSocket **OCPP 1.6-J** natif embarqué (`ws://<ems-ip>:8887/<ChargePointID>` et `ws://<ems-ip>:8080/api/ocpp/<ChargePointID>`) est disponible pour les bornes autonomes ou en mode proxy.
- **Scanner Réseau Local** : Scanner de sous-réseau local et bus RS-485 sans dépendance externe exploitant une base MAC OUI embarquée pour identifier instantanément les équipements compatibles.
- **Schéma Interactif des Flux Énergétiques (PowerFlow)** : Vue centrale du tableau de bord illustrant en direct les flux entre Réseau, Solaire, Batterie, Maison et Borne VE, enrichie d'une teinte atmosphérique **Living Sky** et d'un indicateur météo local sans bordure en temps réel (température, état du ciel, couverture nuageuse et irradiance sur ordinateur ; icône et état compacts sur mobile). Un clic sur chaque nœud ouvre ses courbes historiques et métriques détaillées.
- **Rapports PDF & Exportation de Journaux** : Exportation des journaux techniques structurés (`.txt`) depuis **Journal** et génération de rapports énergétiques PDF (Aujourd'hui, 7 derniers jours, 30 derniers jours, Année en cours) depuis le **Tableau de bord**.
- **Mises à Jour Logicielles OTA & Conformité EU CRA (`2024/2847`)** : Mises à jour OTA signées Ed25519 et téléversement hors ligne `.deb` depuis **Infos système**, nomenclatures CycloneDX 1.5 SBOM, garantie minimale de 5 ans de mises à jour de sécurité signées (au moins jusqu'au `2031-12-31`) et traitement coordonné des vulnérabilités en 24 h / 72 h selon RFC 9116 (`/.well-known/security.txt`).
- **Notifications & Alertes Webhook** : Alertes webhook configurables en cas d'erreur système, de perte de communication matérielle ou de dépassement de seuil capacitaire.

---

## 📸 Aperçu de l'Interface Utilisateur

### ⚡ Tableau de Bord & Flux d'Énergie en Direct
| Tableau de Bord PowerFlow (Bureau) | Vue Mobile Responsive |
| :---: | :---: |
| ![Tableau de bord](screenshots/dashboard.png) | ![Tableau de bord mobile](screenshots/dashboard_mobile.png) |

### 🚗 Cluster de Flotte VE & Dynamic Load Balancing (Module Optionnel)
| Cockpit Multi-Bornes Flotte EV | Arbitrage de Flotte & Limites Dynamiques |
| :---: | :---: |
| ![Cockpit Flotte](screenshots/fleet_dashboard.png) | ![Paramètres Flotte](screenshots/fleet_settings_modal.png) |

### 🔍 Fenêtres Historiques Détaillées au Clic
| Production Solaire & Écrêtement | Télémétrie Batterie & État de Charge (SOC) |
| :---: | :---: |
| ![Fenêtre Solaire](screenshots/dashboard_modal_solar.png) | ![Fenêtre Batterie](screenshots/dashboard_modal_battery.png) |

| Prélèvement/Injection Réseau & Pointe Capacitaire | Historique Borne VE & Consigne de Courant |
| :---: | :---: |
| ![Fenêtre Réseau](screenshots/dashboard_modal_grid.png) | ![Fenêtre Borne VE](screenshots/dashboard_modal_charger.png) |

### ⚙️ Stratégie & Optimisation Dynamique
| Écrêtage Capacitaire Flandre & Plafonds | Modes Opérationnels Multi-Stratégies |
| :---: | :---: |
| ![Onglet Stratégie](screenshots/settings_strategy.png) | ![Modes de Stratégie](screenshots/settings_strategy_modes.png) |

### 💶 Contrat d'Énergie Dynamique & Courbe Tarifaire 24h
| Formules Fournisseur & Taxes | Visualiseur Interactif des Tarifs sur 24h |
| :---: | :---: |
| ![Onglet Contrat](screenshots/settings_contract.png) | ![Visualiseur Tarifaire](screenshots/settings_contract_tariffs.png) |

### 🔌 Gestion des Appareils & Assistants de Configuration
| Gestion des Appareils Configurés | Assistant de Sélection de Catégorie |
| :---: | :---: |
| ![Onglet Appareils](screenshots/settings_devices.png) | ![Assistant Ajout Appareil](screenshots/settings_devices_add_modal.png) |

| Configuration Modbus TCP Onduleur | Formulaire Compteur P1 Série / Réseau |
| :---: | :---: |
| ![Formulaire Onduleur](screenshots/settings_devices_inverter_form.png) | ![Formulaire Compteur](screenshots/settings_devices_meter_form.png) |

| Configuration Borne VE (Modbus TCP & OCPP) | Relais Intelligents & Règles d'Automatisation |
| :---: | :---: |
| ![Formulaire Borne](screenshots/settings_devices_charger_form.png) | ![Règles Relais](screenshots/settings_relays_rules.png) |

### 🛠️ Diagnostics, Infos Système, Alertes Webhook & Serveur Cloud
| Scanner Réseau Local | Journal de Diagnostic en Temps Réel |
| :---: | :---: |
| ![Scanner Réseau](screenshots/scanner.png) | ![Journal](screenshots/logger.png) |

| Identité Système, Sauvegardes & Mises à Jour OTA | Alertes Webhook & Rapports Hebdomadaires |
| :---: | :---: |
| ![Infos Système](screenshots/settings_system_info.png) | ![Notifications](screenshots/settings_notifications.png) |

| Serveur Cloud Central (GRID-EMS-SERVER) | |
| :---: | :---: |
| ![Paramètres Cloud](screenshots/settings_cloud.png) | |

---

## 🔌 Équipements Compatibles & Mise en Service en 4 Étapes

GEMS intègre **256 modèles matériels natifs** (plus 6 profils de simulation — **262 au total**). L'ajout d'un équipement s'effectue en 4 étapes simples depuis l'interface web :

1. **Analyser le sous-réseau** : Ouvrez **Scanner** dans le menu latéral pour détecter l'adresse IP et le fabricant MAC de votre équipement.
2. **Préparer le matériel** : Activez Modbus TCP sur le dongle de votre onduleur (ex. Solis S5/S6 Hybride, Huawei SDongleA, SMA Speedwire, SolarEdge SetApp), activez Modbus TCP sur votre borne VE (recommandé pour le délestage sous la seconde et la coexistence avec un opérateur de facturation CPO, ex. RAEDIAN NEO/NEX/Gemini) ou renseignez l'URL du serveur OCPP (`ws://<IP-GEMS>:8887/<ID>`), ou activez l'*API Locale* dans l'application de votre compteur communicant / module Shelly.
3. **Ajouter l'appareil dans l'interface** : Rendez-vous dans **Paramètres &rarr; Appareils &rarr; + Ajouter un appareil énergétique**, choisissez la catégorie, sélectionnez le modèle matériel et saisissez les paramètres IP ou série.
4. **Vérifier la télémétrie** : Assurez-vous que la carte de l'appareil affiche <span style="color:#10b981; font-weight:bold;">● En ligne</span> et observez les flux énergétiques en direct sur le **Tableau de bord**.

### Matrice Récapitulative des Équipements

| Catégorie | Marques & Modèles Pris en Charge | Protocoles Principaux | Paramètres Clés |
| :--- | :--- | :--- | :--- |
| **Onduleurs Solaires & Hybrides** *(53 modèles)* | **Solis (Référence Principale)**, Huawei SUN2000, SMA Sunny Boy / Tripower / Hybrid / CORE1, Fronius Gen24/Symo, E3/DC S10 Hauskraftwerk, RCT Power Storage DC/AC, GoodWe, Growatt, SolarEdge, SolaX, SofarSolar, Sungrow, Victron GX, Deye, Sunsynk, FoxESS, SAJ, Senergy, Sigenergy, Enerlution, GSL Energy Tout-en-Un, Hopewind, Alpha ESS, Anker, Afore, Marstek, LG ESS, Enphase, ABB / Fimer, Autarco, Chisage ESS, Delta, HYXiPOWER, KACO blueplanet, KSTAR BluE, Solinteg, Solplanet, KOSTAL Plenticore, FENECON FEMS, Hoymiles DTU/HiOne, APsystems EZ1-M, Huawei SmartLogger, SMA Data Manager M, Solar-Log | Modbus TCP/RTU (Port 502 / 1502), SunSpec M123/M124/M704, TCP Binaire RCT (Port 8899), REST Local | IP hôte, Port, ID esclave Modbus (ex. `1` ou `126`), Puissance nominale (kW) |
| **Systèmes de Stockage Batterie Dédiés (BESS)** *(31 modèles)* | **Solis Retrofit & Easyway BESS (Référence Principale)**, SENEC.Home V2.1/V3/P4, Sessy, VARTA Pulse/Element, Zendure SolarFlow, Tesla Powerwall Gateway, Sonnen, Solarwatt, Siemens Junelight, Pylontech US/Force, Dyness, Duracell Energy, Elecnova C&I, Enerlution BESS, Goneo, Mastervolt MLI Ultra, Power Sonic C&I, Poweroad, Sinexcel PWS, Socomec SUNSYS, Sunwoda AtSmart, Pixii PowerShaper, Tesvolt, Kehua, ATESS, Octave Energy, iWell, Hoymiles HoyUltra | Modbus TCP, SunSpec, HTTPS/REST Local | IP hôte, Port, ID esclave Modbus, Capacité utile (kWh) |
| **Bornes de Recharge VE & Wallbox** *(71 modèles)* | **Modbus TCP / RS485 (Recommandé & DLB < 1s)** : **RAEDIAN NEO / NEX / Gemini (Référence Principale)**, KEBA P30/P40, Webasto Live/Next, Peblar, Phoenix Contact Charx / EV-CC, Veton, Alfen Eve, Mennekes AMTRON, ABB Terra AC, SolarEdge Home EVSE, ABL, Sigenergy, GoodWe HCA, Enovates, ETEK, Etrel, Hardy Barth cPµ1/cPµ2, Heidelberg Energy Control / Amperfied, Sungrow AC011E/AC22E, FoxESS Wallbox, SolaX EV Charger, Vestel EVC04.<br>**OCPP 1.6-J (Proxy Pass-Through & CSMS)** : Huawei FusionCharge, EVBox Elvi/Livo, Schneider EVlink, Siemens VersiCharge, Elli/VW ID. Charger, Alpitronic, Autel, Hager, BMW, Mercedes, Porsche, Fronius Wattpilot, Teltonika TeltoCharge, Wallbox Pulsar Plus/Supernova, Kempower, Ratio io6, EVChargeKing/ETAPpro, Smappee EV Line, Zerova DC, Borne CPO Externe.<br>**EEBUS & REST / Local** : Wallbox EEBUS (`OPEV`/`OSCEV`), go-e Charger Gemini, WARP Charger 2/3, openWB Pro, cFos Power Brain, SmartEVSE, MyEnergi Zappi, Easee, Zaptec, Volt Time Source, Wallbox Cloud, Passerelle REST Générique | Modbus TCP/RTU (Port 502 / RS485, recommandé pour modulation instantanée & coexistence facturation externe), Proxy OCPP Pass-Through, WebSocket OCPP 1.6-J Natif (`ws://<IP>:8887/<ID>`), EEBUS SHIP/SPINE, HTTP REST | IP hôte & ID esclave Modbus (pour Modbus), ChargePoint ID (pour OCPP) ou SKI (pour EEBUS), Mode de charge |
| **Compteurs Intelligents & Analyseurs Réseau** *(51 modèles)* | Fluvius / DSMR P1 Série & Réseau, Tête Optique IR mME / iMSys Allemande (USB SML & IEC 62056-21 D0), Compteur EEBUS / SMGW, HomeWizard Wi-Fi P1, Chargee Sparky/Flint P1, Shelly 3EM / Pro 3EM / Gen3 3EM-63T / PM1 Read-Only, Eastron (SDM120/230/630/72D/X96), Chint DTSU666, Carlo Gavazzi (EM112/340/540/24), ABB (A43/B23), Schneider Acti9 & PowerTag, Siemens PAC2200, SMA Energy Meter 2.0, KOSTAL KSEM, Huawei EMMA-A02, Fronius Smart Meter IP, Tasmota SML IR, Socomec, WAGO 879, Eltako, Finder, Inepro, Lovato, Acrel, ESPHome, Loxone, Niko, Accuenergy Acuvim/AcuRev, Algodue, Hager, Janitza UMG, Kamstrup, Landis+Gyr, Phoenix Contact EMpro, Weidmüller, YouLess LS120 | Série DSMR P1, USB Optique SML/D0 (`9600 8N1`), EEBUS, Modbus TCP/RTU, REST Local, UDP | Port série (`/dev/ttyUSB0`) & Débit (`115200` P1 / `9600` SML), ou IP hôte & Port |
| **Relais Intelligents, Routeurs PV & Pompes à Chaleur** *(28 modèles)* | FNN Steuerbox / Rundsteuerempfänger (4 entrées DI), Viessmann Vitocal 200-S / 250-A One Base, Vaillant aroTHERM plus / Bosch Compress, Pompe à Chaleur EEBUS (`EG-LPC`), Shelly Plus 1PM / Pro 1PM, Shelly Plus 1 / Pro 1, Shelly Plus 2PM / Pro 2PM, Shelly Pro 2/3 Dry Contact, Fronius Ohmpilot, Relais Tasmota, Routeur Linéaire my-PV AC•THOR / AC ELWA 2, Thermoplongeur PV Askoma ASKOHEAT+, Stiebel Eltron ISG, NIBE Série S, Daikin Altherma HomeHub, Boost PAC SG-Ready, Relais E/S Modbus, Relais HTTP Générique | REST Gen 2 Local, HTTP JSON, Modbus TCP/DI, EEBUS | IP hôte, Port `80` / `502`, Seuil de surplus solaire (W) ou Plancher de prix spot (€) |

> 📖 **Guides Détaillés Étape par Étape pour Chaque Appareil** : Consultez le [Manuel Interactif des Appareils](manuals/fr/devices.html), [Supported_devices.fr.md](Supported_devices.fr.md) ou [docs/fr/user_manual.md](docs/fr/user_manual.md).

---

## 📦 Gamme de Contrôleurs GEMS & Mise en Service Rapide

Chaque **Contrôleur GEMS** de **New Energy Grid** est livré préconfiguré et prêt à être installé près du tableau électrique—sans aucune installation logicielle ni ligne de commande.

| Modèle Produit | Usage Recommandé | Points Forts |
| :--- | :--- | :--- |
| **Contrôleur GEMS Edge** | Résidentiel &amp; PME | Optimisation énergétique locale à la seconde pour solaire PV, batterie, borne VE et pompe à chaleur SG-Ready avec moteurs tarifaires régionaux BE/NL/DE/LU. |
| **Contrôleur GEMS Pro Fleet** | Entreprises, Copropriétés &amp; Parcs VE | Délestage dynamique jusqu'à **256 bornes OCPP 1.6-J** (ou **64 Modbus TCP**) avec proxy OCPP split-billing transparent et protection du disjoncteur principal. |

### ⚡ Mise en Service Plug-and-Play en 4 Étapes

1. **Positionner le Contrôleur** : Installez le Contrôleur GEMS dans un emplacement sec et ventilé près du tableau électrique.
2. **Raccorder les Câbles Compteur &amp; Bus (Hors Tension)** : Branchez le **Câble Actif P1 Officiel GEMS** (USB vers RJ12 avec inversion de signal intégrée pour Fluvius/Sibelga/ORES/RESA/DSMR 5.0.2), une **tête de lecture optique USB SML / D0 IR** (anneau magnétique DIN 43863-5 pour compteurs allemands mME / iMSys, `9600 8N1`) ou un adaptateur USB-RS485 isolé sur un port USB de GEMS.
3. **Connecter Ethernet &amp; Alimentation Fournie** : Reliez un câble Ethernet Cat5e/Cat6 au routeur ou switch local, puis branchez l'adaptateur secteur officiel fourni.
4. **Ouvrir l'Interface Navigateur** : Rendez-vous sur `http://ems.local` (ou l'adresse IP locale) depuis un ordinateur, une tablette ou un smartphone pour suivre l'assistant guidé en 4 étapes et détecter automatiquement vos équipements.

### 📌 Référence Brochage RJ12 Compteur P1

| Broche RJ12 | Signal | Fonction |
| :---: | :--- | :--- |
| **Broche 1** | Alimentation +5V | Ligne d'alimentation optionnelle du compteur (DSMR 5.0+) |
| **Broche 2** | Data Request (RTS) | Maintenu HAUT (+5V) par le câble actif P1 pour demander les télégrammes |
| **Broche 3** | Masse Données (GND) | Référence de masse série |
| **Broche 4** | Non Connectée (NC) | Inutilisée |
| **Broche 5** | Données (TxD) | Flux série inversé (115200 8N1 en DSMR 5.0 ; 9600 7E1 sur anciens compteurs) |
| **Broche 6** | Masse Alimentation (GND) | Référence de masse d'alimentation |

> 📖 **Guide Complet Compteur P1** : Pour l'activation du port GRD (Fluvius / Sibelga / ORES / RESA), le raccordement du câble actif P1, les codes OBIS et la configuration GEMS, consultez le **[Manuel Compteur P1 (PDF)](manuals/fr/gems-p1-meter-manual-fr.pdf)**, **[Guide Web P1](manuals/fr/p1-meter.html)** ou **[Manuel Markdown P1](docs/fr/p1_port_manual.md)**.

---

## Bibliothèque Documentaire

| Guide / Manuel | Langues / Téléchargements | Description |
| :--- | :---: | :--- |
| ⚡ **[Guide de Démarrage Rapide GEMS — Du Déballage à la Gestion Active (PDF)](docs/fr/GRID-EMS-Quick-Start-Guide-fr.pdf)** | [🇫🇷 FR](docs/fr/GRID-EMS-Quick-Start-Guide-fr.pdf) · [🇬🇧 EN](docs/GRID-EMS-Quick-Start-Guide.pdf) · [🇳🇱 NL](docs/nl/GRID-EMS-Quick-Start-Guide-nl.pdf) · [🇩🇪 DE](docs/de/GRID-EMS-Quick-Start-Guide-de.pdf) | **Guide visuel clair en 4 pages** (Vérification du colis, checklist site 5 points, schéma de raccordement illustré, assistant local `http://ems.local`, appairage Cloud QR 1 clic et fiche de réception imprimable) |
| 📈 **[Brochure Retour sur Investissement (ROI) (PDF)](docs/fr/GRID-EMS-Return-On-Investment-fr.pdf)** | [🇫🇷 FR](docs/fr/GRID-EMS-Return-On-Investment-fr.pdf) · [🇬🇧 EN](docs/GRID-EMS-Return-On-Investment.pdf) · [🇳🇱 NL](docs/nl/GRID-EMS-Return-On-Investment-nl.pdf) · [🇩🇪 DE](docs/de/GRID-EMS-Return-On-Investment-de.pdf) | **Brochure exécutive & rentabilité client** (Analyse chiffrée du temps de retour, gain d'autoconsommation solaire, économies sur le tarif capacitaire, arbitrage §14a Modul 3 / EPEX et protection des certificats verts) |
| 🧭 **[Guide des Stratégies Optimales par Pays & Installation (PDF)](docs/fr/GRID-EMS-Strategy-Guide-fr.pdf)** | [🇫🇷 FR](docs/fr/GRID-EMS-Strategy-Guide-fr.pdf) · [🇬🇧 EN](docs/GRID-EMS-Strategy-Guide.pdf) · [🇳🇱 NL](docs/nl/GRID-EMS-Strategy-Guide-nl.pdf) · [🇩🇪 DE](docs/de/GRID-EMS-Strategy-Guide-de.pdf) | **Guide visuel de sélection en 4 pages** (Arbre de décision en 10 secondes, matrice Pays × Contrat pour Flandre, Wallonie, Bruxelles, Pays-Bas, Allemagne & Luxembourg, les 6 profils 1-Clic, schémas par équipement, modes DLB Flotte VE et checklist de mise en service en 5 minutes) |
| 🏡 **[Brochure Visuelle Propriétaires & Clients Finaux (PDF)](docs/fr/GRID-EMS-Client-Brochure-fr.pdf)** | [🇫🇷 FR](docs/fr/GRID-EMS-Client-Brochure-fr.pdf) · [🇬🇧 EN](docs/GRID-EMS-Client-Brochure.pdf) · [🇳🇱 NL](docs/nl/GRID-EMS-Client-Brochure-nl.pdf) · [🇩🇪 DE](docs/de/GRID-EMS-Client-Brochure-de.pdf) | **Brochure illustrée de 4 pages pour clients finaux** (Schéma clair de l’écosystème, journée type 24 h, aperçu app PowerFlow & mobile, tableau d’amortissement, vie privée, FAQ et encart revendeur) |
| 🔧 **[Brochure Visuelle Installateurs & Partenaires (PDF)](docs/fr/GRID-EMS-Installer-Brochure-fr.pdf)** | [🇫🇷 FR](docs/fr/GRID-EMS-Installer-Brochure-fr.pdf) · [🇬🇧 EN](docs/GRID-EMS-Installer-Brochure.pdf) · [🇳🇱 NL](docs/nl/GRID-EMS-Installer-Brochure-nl.pdf) · [🇩🇪 DE](docs/de/GRID-EMS-Installer-Brochure-de.pdf) | **Brochure partenaire visuelle de 4 pages** (Mise en service 15 min, 262 profils, 4 niveaux de protocoles, portail cloud marque blanche, DLB flotte jusqu’à 256 bornes, conformité européenne et fiche technique) |
| 📣 **[Kit Réseaux Sociaux Prêt à Copier (HTML)](social-media-kit/index.html)** | FR · NL · EN · DE | **Studio marketing prêt à publier** (`linkedin.html`, `instagram.html`, `facebook.html` — 24 visuels PNG haute résolution & 96 publications multilingues avec boutons copier 1 clic pour texte, hashtags, texte alternatif et images) |
| 📕 **[Manuel d'Installation & de Mise en Service (PDF)](manuals/fr/gems-installer-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-installer-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-installer-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-installer-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-installer-manual-de.pdf) | **Guide PDF imprimable officiel pour installateurs** (Installation plug-and-play du contrôleur, intégration des 262 modèles d'appareils, limites réseau, écrêtage capacitaire, §14a EnWG / Solarspitzengesetz allemand, protection GSC et alertes webhook) |
| 📗 **[Manuel Utilisateur & Propriétaire (PDF)](manuals/fr/gems-user-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-user-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-user-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-user-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-user-manual-de.pdf) | **Guide PDF imprimable officiel pour utilisateurs finaux** (Schéma PowerFlow, fenêtres historiques détaillées, modes de charge VE, courbe tarifaire 24h, relais intelligents et rapports PDF) |
| ☁️ **[Manuel de Connexion GRID-EMS-SERVER (PDF)](manuals/fr/gems-server-connection-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-server-connection-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-server-connection-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-server-connection-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-server-connection-manual-de.pdf) | **Guide PDF imprimable officiel pour l'intégration cloud & flotte** (Architecture sortante TLS 1.3, appairage par jeton matériel, ingestion JSON temps réel et commandes à distance) |
| ⚡ **[Manuel Compteur Intelligent P1 & Optique SML/D0 (PDF)](manuals/fr/gems-p1-meter-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-p1-meter-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-p1-meter-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-p1-meter-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-p1-meter-manual-de.pdf) | **Guide PDF imprimable officiel pour compteurs communicants** (Standard Fluvius/ORES/RESA/DSMR RJ12, tête optique USB SML/D0 allemande mME/iMSys & code PIN, activation du port et intégration GEMS) |
| 🔌 **[Manuel du Matériel & des Appareils Compatibles (PDF)](manuals/fr/gems-supported-hardware-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-supported-hardware-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-supported-hardware-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-supported-hardware-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-supported-hardware-manual-de.pdf) | **Référentiel PDF imprimable officiel du matériel supporté** (Spécifications complètes des registres, télémétrie lue, consignes pilotables et câblage pour les 256 profils matériels natifs) |
| ⚡ **[Manuel Cluster de Flotte VE & Dynamic Load Balancing (PDF)](manuals/fr/gems-fleet-dlb-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-fleet-dlb-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-fleet-dlb-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-fleet-dlb-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-fleet-dlb-manual-de.pdf) | **Guide PDF imprimable officiel pour flottes VE & DLB** (Équilibrage autonome en périphérie, seuil minimal 6 A IEC 61851, protection par phase du disjoncteur, surplus solaire et proxy OCPP pass-through) |
| 🔋 **[Manuel Solis Retrofit / Hybride & Easyway UNIV5200 (PDF)](manuals/fr/gems-solis-easyway-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-solis-easyway-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-solis-easyway-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-solis-easyway-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-solis-easyway-manual-de.pdf) | **Guide PDF imprimable officiel Solis & Easyway UNIV5200** (Câblage DC parallèle & jeu de barres, brochages CAN RJ45 isolés, commutateurs DIP ADD, compteurs Eastron `SDM72D-M` & `SDM630-M`, précharge et recettes GEMS) |
| ☀️ **[Manuel Huawei SUN2000, LUNA2000 & FusionSolar (PDF)](manuals/fr/gems-huawei-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-huawei-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-huawei-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-huawei-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-huawei-manual-de.pdf) | **Guide PDF imprimable officiel Huawei & FusionSolar** (Configuration installateur pas à pas dans FusionSolar pour SDongleA-05, EMMA-A02, batterie LUNA2000, brochages RS-485 et optimisation GEMS) |
| ⚡ **[Manuel Onduleurs Hybrides & Stockage Enerlution (PDF)](manuals/fr/gems-enerlution-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-enerlution-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-enerlution-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-enerlution-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-enerlution-manual-de.pdf) | **Guide PDF imprimable officiel Enerlution** (Câblage batteries 51,2 V BT parallèles & HT empilables, brochages CAN RJ45, adressage DIP à froid, borniers DTSU666/SDM630 et bridage solaire GEMS au watt près) |
| 🔋 **[Manuel Onduleur Hybride & Stockage LiFePO4 GSL Energy (PDF)](manuals/fr/gems-gsl-energy-manual-fr.pdf)** | [🇫🇷 FR](manuals/fr/gems-gsl-energy-manual-fr.pdf) · [🇬🇧 EN](manuals/gems-gsl-energy-manual.pdf) · [🇳🇱 NL](manuals/nl/gems-gsl-energy-manual-nl.pdf) · [🇩🇪 DE](manuals/de/gems-gsl-energy-manual-de.pdf) | **Guide PDF imprimable officiel GSL Energy `GSL48-5.5K-20KWH`** (Garde-fou tension LiFePO4 15S 48 V, câblage PV/AC-In/AC-Out EPS, brochage RS-485 RJ45 à `9600 8N1`, réglage LCD `L15`/`SBU`/`CSO` et pilotage GEMS) |
| 💻 [Portail Documentaire HTML Interactif](manuals/fr/index.html) | [🇫🇷 FR](manuals/fr/index.html) · [🇬🇧 EN](manuals/index.html) · [🇳🇱 NL](manuals/nl/index.html) · [🇩🇪 DE](manuals/de/index.html) | Suite documentaire web complète avec recherche plein texte (à ouvrir dans un navigateur) |
| 🛠️ [Manuel Installateur Interactif (HTML)](manuals/fr/gems-installer-manual-fr.html) | [🇫🇷 FR](manuals/fr/gems-installer-manual-fr.html) · [🇬🇧 EN](manuals/gems-installer-manual.html) · [🇳🇱 NL](manuals/nl/gems-installer-manual-nl.html) · [🇩🇪 DE](manuals/de/gems-installer-manual-de.html) | Guide complet de mise en service sur site avec captures haute résolution et schémas de câblage |
| 🏠 [Manuel Utilisateur Interactif (HTML)](manuals/fr/gems-user-manual-fr.html) | [🇫🇷 FR](manuals/fr/gems-user-manual-fr.html) · [🇬🇧 EN](manuals/gems-user-manual.html) · [🇳🇱 NL](manuals/nl/gems-user-manual-nl.html) · [🇩🇪 DE](manuals/de/gems-user-manual-de.html) | Manuel illustré pour propriétaires avec explorateur de paramètres et détail des courbes tarifaires |
| ⚡ [Manuel Cluster Flotte VE & DLB Interactif (HTML)](manuals/fr/gems-fleet-dlb-manual-fr.html) | [🇫🇷 FR](manuals/fr/gems-fleet-dlb-manual-fr.html) · [🇬🇧 EN](manuals/gems-fleet-dlb-manual.html) · [🇳🇱 NL](manuals/nl/gems-fleet-dlb-manual-nl.html) · [🇩🇪 DE](manuals/de/gems-fleet-dlb-manual-de.html) | Guide complet des grappes de recharge multi-bornes, stratégies DLB et proxy OCPP transparent |
| 🔋 [Guide Interactif Solis & Easyway UNIV5200 (HTML)](manuals/fr/solis.html) | [🇫🇷 FR](manuals/fr/solis.html) · [🇬🇧 EN](manuals/solis.html) · [🇳🇱 NL](manuals/nl/solis.html) · [🇩🇪 DE](manuals/de/solis.html) | Guide dédié Solis Retrofit/Hybride, câblage batterie Easyway UNIV5200, SolisCloud App et optimisation GEMS |
| ☀️ [Guide Interactif Huawei & FusionSolar (HTML)](manuals/fr/huawei.html) | [🇫🇷 FR](manuals/fr/huawei.html) · [🇬🇧 EN](manuals/huawei.html) · [🇳🇱 NL](manuals/nl/huawei.html) · [🇩🇪 DE](manuals/de/huawei.html) | Guide dédié Huawei SUN2000, LUNA2000, SDongleA-05, EMMA-A02 et optimisation GEMS |
| ⚡ [Guide Interactif Enerlution Hybride & Stockage (HTML)](manuals/fr/enerlution.html) | [🇫🇷 FR](manuals/fr/enerlution.html) · [🇬🇧 EN](manuals/enerlution.html) · [🇳🇱 NL](manuals/nl/enerlution.html) · [🇩🇪 DE](manuals/de/enerlution.html) | Guide dédié onduleurs Enerlution HY/HYTH, batteries LFPWall/Roller/GroundHV et optimisation GEMS |
| 🔋 [Guide Interactif GSL Energy Tout-en-Un (HTML)](manuals/fr/gsl-energy.html) | [🇫🇷 FR](manuals/fr/gsl-energy.html) · [🇬🇧 EN](manuals/gsl-energy.html) · [🇳🇱 NL](manuals/nl/gsl-energy.html) · [🇩🇪 DE](manuals/de/gsl-energy.html) | Guide dédié GSL Energy `GSL48-5.5K-20KWH` (câblage LiFePO4 15S 48 V, Modbus RS-485, écran LCD et pilotage GEMS) |
| ☁️ [Manuel Serveur Cloud Interactif (HTML)](manuals/fr/cloud-server.html) | [🇫🇷 FR](manuals/fr/cloud-server.html) · [🇬🇧 EN](manuals/cloud-server.html) · [🇳🇱 NL](manuals/nl/cloud-server.html) · [🇩🇪 DE](manuals/de/cloud-server.html) | Guide web pour relier les unités locales GEMS à la plateforme centrale GRID-EMS-SERVER |
| ⚡ [Guide Interactif Compteur P1 & SML (HTML)](manuals/fr/p1-meter.html) | [🇫🇷 FR](manuals/fr/p1-meter.html) · [🇬🇧 EN](manuals/p1-meter.html) · [🇳🇱 NL](manuals/nl/p1-meter.html) · [🇩🇪 DE](manuals/de/p1-meter.html) | Guide interactif d'activation P1 et compteurs optiques SML/D0 allemands, brochage RJ12 et intégration GEMS |
| 🔌 [Manuel Interactif du Matériel Compatible (HTML)](manuals/fr/gems-supported-hardware-manual-fr.html) | [🇫🇷 FR](manuals/fr/gems-supported-hardware-manual-fr.html) · [🇬🇧 EN](manuals/gems-supported-hardware-manual.html) · [🇳🇱 NL](manuals/nl/gems-supported-hardware-manual-nl.html) · [🇩🇪 DE](manuals/de/gems-supported-hardware-manual-de.html) | Répertoire matériel exhaustif des profils compatibles avec recherche instantanée et filtres |
| 🔌 [Manuels d'Appareils & Modèles (HTML)](manuals/fr/devices.html) | [🇫🇷 FR](manuals/fr/devices.html) · [🇬🇧 EN](manuals/devices.html) · [🇳🇱 NL](manuals/nl/devices.html) · [🇩🇪 DE](manuals/de/devices.html) | Procédures d'intégration détaillées pour chaque modèle d'équipement pris en charge |
| 📋 [Référentiel des Appareils Compatibles (Markdown)](Supported_devices.fr.md) | [🇫🇷 FR](Supported_devices.fr.md) · [🇬🇧 EN](Supported_devices.md) · [🇳🇱 NL](Supported_devices.nl.md) · [🇩🇪 DE](Supported_devices.de.md) | Spécification technique complète au niveau des registres pour les 256 profils matériels natifs |
