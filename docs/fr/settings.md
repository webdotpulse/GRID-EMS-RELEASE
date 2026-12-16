# GEMS : Documentation des Paramètres

> 🌐 **Langue / Taal / Language / Sprache:** [English](../settings.md) | [Nederlands](../nl/settings.md) | **Français** | [Deutsch](../de/settings.md)

Ce document présente une explication complète et détaillée de l'ensemble des paramètres de configuration de GEMS (Grid Energy Management System). Ces réglages déterminent la façon dont GEMS supervise, optimise et protège votre installation énergétique résidentielle ou tertiaire.

---

## 1. Optimisation du Site & Stratégie Générale

Ce groupe de paramètres définit le comportement fondamental de l'EMS : son interaction avec le réseau public, le plafonnement des prélèvements/injections et l'ordre de priorité entre les équipements connectés.

| Aperçu de l'Onglet Stratégie | Modes de Stratégie Opérationnels |
| :---: | :---: |
| ![Onglet Stratégie](../../screenshots/settings_strategy.png) | ![Modes de Stratégie](../../screenshots/settings_strategy_modes.png) |

* **`country`** & **`region`**
  * **Description :** Juridiction géographique (`BE`, `NL`, `DE`, `LU`, `FR`, `AT`, `CH`, `UK`, `ES`, `IT`, `SE`, `DK`) et sous-région (`flanders`, `wallonia`, `brussels`). Impose une isolation stricte par pays tant dans l'interface que dans le moteur backend : l'écrêtage quart-horaire flamand *Capaciteitstarief* (`capacity_peak_limit_kw`) et les *Groenestroomcertificaten* (`gsc_value_eur_mwh`) s'exécutent uniquement sur `BE` + `flanders` ; la synchronisation renouvelable Elia, le Super-Creux (`01:00–07:00`) et le télécontrôle GRD IEC 60870-5-104 s'exécutent uniquement sur `BE` ; le mode `netherlands` s'exécute uniquement sur `NL` ; et la modulation allemande `§14a EnWG` s'exécute uniquement sur `DE`.
* **`strategy_mode`**
  * **Description :** Mode principal d'optimisation opérationnelle du système (automatiquement validé selon le couple `country`/`region`).
  * **Valeurs :**
    * `eco` : Privilégie l'autoconsommation solaire et réduit le prélèvement sur le réseau (universel dans tous les pays).
    * `flanders` : *(Flandre `BE` uniquement)* Active l'écrêtage prédictif des pointes 15 minutes selon le modèle flamand *Capaciteitstarief*, avec prise en charge du Plafond Adaptatif Intelligent.
    * `netherlands` : *(Pays-Bas `NL` uniquement)* Met l'accent sur la protection DLB par phase des disjoncteurs `3×25A`, l'évitement des frais d'injection (*terugleverkosten*), le seuil minimal d'export rentable, l'écrêtement actif lors des prix négatifs et l'arbitrage dynamique EPEX NL.
* **`capacity_peak_limit_kw`**
  * **Description :** *(Flandre `BE` uniquement)* Plafond cible de prélèvement moyen sur 15 minutes (par ex. `2.5` kW). Automatiquement désactivé (`0.0` kW) et masqué hors Flandre afin de ne jamais brider inutilement les installations non flamandes.
* **`capacity_tariff_kw_year`**
  * **Description :** *(Flandre `BE` uniquement)* Tarif capacitaire flamand personnalisé optionnel en `€/kW/an` HTVA (plage valide `0` ou `20,0`–`150,0` €/kW/an). À `0` (défaut), GEMS applique automatiquement la moyenne légale annuelle du **Vlaamse Nutsregulator (VNR)** (`2026` : `53,39 €/kW/an` ; `2027+` : `57,74 €/kW/an` HTVA) multipliée par `(1 + TVA effective)` (`6 %` BE par défaut) afin que les économies d'écrêtage correspondent à votre facture Fluvius. Automatiquement remis à `0` et masqué hors `BE` + `flanders`.
* **`peak_shaving_buffer_w`**
  * **Description :** Marge de sécurité en watts (par ex. 200 W) retranchée du plafond capacitaire afin de déclencher le délestage proactif avant tout dépassement quart-horaire.
* **`peak_shaving_rampup_w`**
  * **Description :** Pas d'hystérésis en puissance (par défaut `500` W) requis avant de ré-accélérer les bornes VE bridées ou de réduire la décharge batterie lorsque la marge réseau réaugmente.
* **`active_inverter_curtailment`**
  * **Description :** Autorise l'EMS à brider activement la puissance de sortie des onduleurs solaires via registres Modbus pour suivre la consommation domestique lorsque le tarif net d'injection devient négatif. Disponible dans tous les modes de stratégie.
* **`min_profitable_export_price`**
  * **Description :** Seuil de base de rentabilité pour l'injection solaire (€/kWh). L'injection est autorisée tant que le revenu net égale ou dépasse ce seuil diminué de la compensation GSC. En dessous, l'excédent charge la batterie/VE, puis les onduleurs sont écrêtés une fois le stockage plein. Sur les sites néerlandais (`NL`) et allemands (`DE`), régler `min_profitable_export_price >= 99` (par ex. `999` via Zéro Injection Nette / *Nulleinspeisung*) avec `active_inverter_curtailment: true` impose une injection nette stricte à `0 W` sur les contrats fixes, variables ou dynamiques.
* **`steuve_dimming_active`, `steuve_mode`, `steuve_count`, `steuve_limit_w`** *(Allemagne `DE` Uniquement)*
  * **Description :** Configure la limitation de puissance des consommateurs pilotables (*SteuVE*) conformément au **§14a EnWG BNetzA BK6-22-300**. `steuve_mode` sélectionne `"ems"` (**EMS-Steuerung** : quota net réseau `4,2 kW + (n - 1) × GZF × 4,2 kW` sur `steuve_count` `1–32` unités *SteuVE* enregistrées, compensé automatiquement par le surplus PV local en temps réel + modulation coordonnée **SG-Ready État 1** des pompes à chaleur) ou `"direct"` (**Direktsteuerung** : plafond strict par appareil à `steuve_limit_w`, par défaut `4200` W). Également déclenché automatiquement via EEBUS `CS-LPC` ou contacts secs **FNN Steuerbox** (`K3`/`K4`). Strictement désactivé hors `DE`.
* **`de_eeg_60pct_cap_enabled`** *(Allemagne `DE` Uniquement)*
  * **Description :** Applique le **plafonnement d'injection nette à `60 %` du *Solarspitzengesetz* §9 EEG** (février 2025) par rapport à la puissance crête PV totale installée (`kWp`) après avoir donné priorité à l'autoconsommation batterie, VE et thermique (et active automatiquement `active_inverter_curtailment`). Strictement réinitialisé à `false` hors `DE`.
* **`de_solarspitzen_neg_curtail`** *(Allemagne `DE` Uniquement)*
  * **Description :** Implémente le ***Solarspitzengesetz* §51 EEG** : rémunération d'injection nulle (`0,00 €/kWh`) durant les heures EPEX Spot DE-LU négatives et priorité à l'absorption locale et à l'écrêtement PV. Strictement réinitialisé à `false` hors `DE`.
* **`de_schieflast_limit_enabled`** *(Allemagne `DE` Uniquement)*
  * **Description :** Applique la limitation de déséquilibre de phase **VDE-AR-N 4105 *Schieflastbegrenzung*** (`≤ 4,6 kVA` / `20,0 A`) sur les bornes VE monophasées et onduleurs de stockage monophasés raccordés en triphasé. Strictement réinitialisé à `false` hors `DE`.
* **`gsc_value_eur_mwh`**
  * **Description :** Valeur garantie des Certificats Verts flamands/belges (GSC) en € par certificat ou €/MWh (par ex. 250, 350, 450). La production et l'injection restent rentables lors des prix spot négatifs tant que la pénalité ne dépasse pas la valeur du certificat. L'écrêtement ne s'active qu'en dessous de `min_profitable_export_price - (gsc_value_eur_mwh / 1000.0)` (par ex. à -251 €/MWh pour un GSC à 250 €/MWh).
* **`battery_grid_charge_strategy`**
  * **Description :** Définit la façon dont la batterie domestique utilise le réseau pour se charger et réaliser de l'arbitrage tarifaire.
  * **Valeurs :**
    * `price_only` : Charge/décharge strictement selon les seuils de prix spot EPEX (`force_charge_below_euro` / `force_discharge_above_euro`).
    * `price_and_solar` : Combine la réservation de capacité solaire Open-Meteo avec la charge sous plafond tarifaire (`force_charge_below_euro`).
    * `super_dal_only` : Restreint la charge réseau aux fenêtres super-creuses du fournisseur (par ex. Engie Superdal).
    * `hybrid` : Combine les seuils de prix spot avec les fenêtres super-creuses contractuelles.
    * `dynamic_forecast` : Calcule une trajectoire optimale sur 24 heures à partir des prévisions solaires Open-Meteo et de la consommation adaptative du foyer, réservant la capacité aux heures de pointe et couvrant la demande locale sans injection forcée.
* **`force_charge_below_euro`**
  * **Description :** Seuil de prix effectif (€/kWh, défaut `0.0`) déclenchant la charge forcée de la batterie depuis le réseau.
* **`force_discharge_above_euro`**
  * **Description :** Seuil explicite de pointe tarifaire (€/kWh, défaut `999.0` = désactivé) autorisant l'injection batterie vers le réseau. Lorsqu'il est désactivé (`999.0`), la batterie couvre uniquement la demande locale.
* **`min_battery_soc`**
  * **Description :** Plancher minimal de réserve d'état de charge batterie (`0`–`80 %`, défaut `10 %`, strictement inférieur à `max_battery_soc`). La décharge s'interrompt dès ce seuil pour préserver la réserve et la longévité des cellules.
* **`max_battery_soc`**
  * **Description :** Plafond maximal de charge batterie (`50`–`100 %`, défaut `100 %`, strictement supérieur à `min_battery_soc`) pour limiter le vieillissement en fin de charge lorsque le 100 % quotidien n'est pas nécessaire.
* **`solar_forecast_enabled`**
  * **Description :** Active ou désactive la prévision d'irradiance solaire Open-Meteo sur 24 heures (`true` par défaut) pour la planification dynamique batterie et la réserve solaire matinale (`solar_hold`).
* **`smart_ev_cheapest_hours`**
  * **Description :** Sélectionne automatiquement le nombre d'heures les moins chères de la journée (par ex. 3) pour recharger le véhicule électrique.
* **`grid_nominal_current_a`**
  * **Description :** Calibre nominal du disjoncteur principal de l'installation en ampères (par ex. 25, 32, 40). GEMS réduit le courant des bornes VE pour éviter tout déclenchement du disjoncteur.
* **`phase_limit_amps`**
  * **Description :** Courant maximal autorisé sur chaque phase individuelle ($L_1, L_2, L_3$) pour l'équilibrage dynamique par phase.
* **`grid_system`**
  * **Description :** Schéma physique de raccordement électrique du site.
  * **Valeurs :** `single_phase_230v`, `three_phase_400v` (400V + Neutre), ou `three_phase_230v_delta` (triphasé belge 3×230V sans neutre).
* **`allowed_grid_import_kw`**
  * **Description :** Limite stricte continue sur la puissance prélevée au réseau en kW.
* **`allowed_grid_export_kw`**
  * **Description :** Plafond continu optionnel sur la puissance injectée au réseau en kW (`0.0` = illimité / capacité physique du disjoncteur ; `0.0` n'active **pas** le zéro-export). Pour un zéro-export strict `0 W` (NL/DE/FR), activez `active_inverter_curtailment` et réglez `min_profitable_export_price` sur `999`.

---

## 2. Informations Système et Localisation

Paramètres relatifs à l'emplacement géographique, à la synchronisation horaire et aux diagnostics généraux.

![Onglet Infos système](../../screenshots/settings_system_info.png)

* **`timezone`**
  * **Description :** Fuseau horaire de l'installation (par ex. `Europe/Brussels`, `Europe/Amsterdam`, `Europe/Berlin`), indispensable pour synchroniser les prix Day-Ahead et les fenêtres quart-horaires.
* **`address`**
  * **Description :** Adresse postale du site.
* **`latitude`** & **`longitude`**
  * **Description :** Coordonnées GPS résolues automatiquement via le géocodage OpenStreetMap Nominatim, utilisées pour les prévisions d'ensoleillement Open-Meteo.
* **`log_level`**
  * **Description :** Niveau de détail des journaux de diagnostic backend (`INFO`, `DEBUG`, `WARN`, `ERROR`).
* **`language`**
  * **Description :** Langue de l'interface utilisateur (`nl`, `fr`, `en`, `de`).
* **`commissioning_completed`**
  * **Description :** Indique si l'**Assistant de mise en service initiale** en 5 étapes a été complété. L'installateur peut relancer cet assistant à tout moment depuis **Paramètres &rarr; Infos système**.
* **Code d'accès installateur & Mode Particulier Épuré (`Paramètres -> Infos système`)**
  * **Description :** En utilisation quotidienne (**Mode Normal** verrouillé), la page **Paramètres** présente une vue épurée regroupant les **Appareils connectés** (avec diagnostic **Debug** en direct et envoi en un clic d'un rapport de modèle vers **GRID-EMS-SERVER**) ainsi que les **Infos système** (incluant **Redémarrer le système** et la **Mise à jour logicielle** signée), aux côtés du **Tableau de bord**, du sélecteur de **mode de charge VE** et du **Journal** en lecture seule. Les fonctions d'ingénierie et d'administration — telles que le Scanner réseau, le raccourci les onglets Stratégie/Contrat d'énergie/Relais & Commutateurs/Réseau/Notifications/Serveur Cloud, l'ajout/modification/suppression d'appareils, l'Autorité CA locale & Certificat SSL, les sauvegardes et la réinitialisation d'usine — restent masquées tant que l'icône cadenas de l'en-tête **Paramètres** n'est pas cliquée et que le **Code PIN/mot de passe installateur** local (défini à l'étape 1 de l'assistant et modifiable sous **Paramètres &rarr; Infos système &rarr; Code d'accès installateur**) n'est pas saisi pour déverrouiller les 8 onglets du **Mode installateur certifié** (protégé contre les essais répétés après 5 échecs). En cas d'oubli du code PIN local sur un contrôleur associé au cloud, un installateur ou administrateur autorisé dans **GRID-EMS-SERVER** peut déclencher **Réinitialiser le PIN installateur** à distance pour envoyer uniquement l'empreinte unidirectionnelle d'un code temporaire à usage unique (ou d'un nouveau PIN personnalisé), révoquer les sessions locales actives et effacer les blocages.
* **Sauvegarde, Restauration & Réinitialisation d'usine (Mode Installateur)**
  * **Description :** Une fois le **Mode Installateur** déverrouillé via l'icône cadenas, vous pouvez exporter une sauvegarde JSON portable (paramètres du site, appareils, règles relais et règles tarifaires batterie), restaurer de façon atomique une sauvegarde sur une unité de remplacement, ou lancer une **Réinitialisation d'usine** confirmée effaçant proprement l'historique local, les identifiants et les appareils.

---

## 2.1 Configuration Réseau de l'Unité (`Paramètres -> Réseau`)

![Onglet Réseau](../../screenshots/settings_network.png)

* **Gestion Ethernet Filaire :** Configurez les interfaces Ethernet filaires (`eth0`) entre **Automatique (DHCP)** et **IPv4 Statique (Manuel)** (`IPv4/CIDR`, `Passerelle`, `DNS`) directement depuis le navigateur sans connexion SSH. Les interfaces sans fil (`wlan*`) sont exclues afin de garantir une fiabilité LAN industrielle déterministe.
* **Rétablissement Automatique après 60 Secondes :** L'application d'un changement réseau arme un compte à rebours de sécurité de 60 secondes. Si vous ne cliquez pas sur **Confirmer et conserver** depuis votre navigateur avant l'expiration du délai, GEMS rétablit automatiquement l'ancien profil IP dans NetworkManager afin d'éviter tout blocage d'accès sur site.
* **Auto-Réparation d'Adresse IP LAN des Équipements & Actualisation Cloud Automatique :** Bien que les réservations DHCP statiques sur le routeur restent recommandées pour les onduleurs, compteurs et bornes locales, GEMS mémorise automatiquement l'adresse MAC et le numéro de série matériel de chaque appareil LAN en ligne et met à jour son adresse IPv4 en toute sécurité (sans perturber les clés Modbus TCP actives) lorsqu'un redémarrage routeur lui attribue un nouveau bail DHCP — tout en actualisant immédiatement la propre adresse IP locale du contrôleur GEMS dans **GRID-EMS-SERVER** en cas de changement d'IP LAN.

---

## 3. Contrat d'Énergie & Tarification Dynamique Régionale

Configure la formule contractuelle de votre fournisseur afin de calculer en temps réel vos coûts nets de prélèvement et vos revenus d'injection.

| Configuration du Contrat d'Énergie | Courbe Tarifaire sur 24 Heures |
| :---: | :---: |
| ![Onglet Contrat d'énergie](../../screenshots/settings_contract.png) | ![Visualiseur Tarifaire](../../screenshots/settings_contract_tariffs.png) |

### 3.1 Types de Contrats (`contract_type`)
* `dynamic_de` : **Assistant Contrat Dynamique Allemand (§41a EnWG — EPEX Spot DE-LU)** couvrant **Tibber Deutschland**, **Ostrom SimplyDynamic**, **Octopus Energy Germany**, **Rabot Charge**, **aWATTar Hourly DE**, **E.ON / Vattenfall / EnBW Dynamic DE** et les tarifs dynamiques allemands personnalisés avec `19 % MwSt`, taxes légales allemandes 2026 (`0.15556` €/kWh forfaitaire tout compris ou `0.06656` €/kWh de base) et **§14a EnWG Modul 3** optionnel pour les *Netzentgelte* variables dans le temps.
* `vattenfall_dynamic` : **Vattenfall Nederland — FlexPrijs** (EPEX Spot NL `1,00×` + marge `0,0211 €/kWh`, abonnement fixe `95,40 €/an`, préréglages légaux hors TVA de l'*Energiebelasting* néerlandaise pour **2026 (`0,09161 €/kWh` HTVA 21 %)** et **2027 (`0,08802 €/kWh` HTVA 21 %)**, TVA `21 %` et injection `1,00×` EPEX Spot NL).
* `eneco_dynamic` : Eneco Dynamic (Pays-Bas / Belgique).
* `frank_energie_dynamic` : Frank Energie Dynamic (NL / BE).
* `totalenergies_dynamic` : TotalEnergies Pixel Dynamic (Belgique EPEX Spot BE).
* `mega_dynamic` : Mega Smart / Cosy Dynamic (Belgique).
* `bolt_dynamic` : Bolt Dynamisch (Belgique 100 % vert local).
* `engie_dynamic` : Engie Dynamic Day-Ahead (Belgique).
* `engie_flextime` : Engie Flextime à plages horaires (Belgique).
* `luminus_dynamic` : Luminus Dynamic (Belgique).
* `ecopower_dynamic` : Ecopower Dynamic (Belgique).
* `dats24_dynamic` : Dats 24 Dynamisch (Belgique).
* `octa_dynamic` : Octa+ Dynamic (Belgique).
* `trevion_dynamic` : Trevion Dynamisch (Belgique).
* `aspiravi_dynamic` : Aspiravi Dynamisch (Belgique).
* `belgium_dual_tariff` : Bi-horaire fixe belge (Heures Pleines/Creuses + TVA 6 %). Sur les installations en **Wallonie (`BE` + `wallonia`)**, les contrats `belgium_dual_tariff` comme `fixed` bi-horaires appliquent automatiquement la grille **Bihoraire Classique Wallonne 7j/7 obligatoire** (CWaPE / ORES / RESA) : **Heures creuses (lun–dim) :** `22h00–07h00` ET `11h00–17h00` ; **Heures pleines (lun–dim) :** `07h00–11h00` ET `17h00–22h00`. La Flandre, Bruxelles, les Pays-Bas et les autres régions conservent leur grille `lun–ven 07h00–22h00` Pleines / week-end Creuses.
* `fixed` : Tarif Fixe / Variable (incluant aux Pays-Bas `NL` le paramètre optionnel post-2027 `fixed_feed_in_cost_kwh` pour les *terugleverkosten* et la vérification du plancher légal d'injection `>= 50 %` du tarif de fourniture nu).
* `dynamic` : Tarif dynamique EPEX générique.
* `enovos_dynamic` : Enovos Dynamic (Luxembourg).

### 3.2 Formules Dynamiques, Granularité de Règlement & Tarifs GRD Régionaux
Pour les contrats dynamiques belges et néerlandais, le prix effectif d'importation est calculé selon :
$$\text{Prix}_{\text{import}} = \left( (\text{EPEX} \times \text{Multiplier}) + \text{Markup} + \frac{\text{BaseFee}}{8760} + \text{DNO}_{\text{tax}} \right) \times (1 + \text{VAT})$$

Et la rémunération dynamique d'injection solaire :
$$\text{Prix}_{\text{export}} = (\text{EPEX} \times \text{InjectMultiplier}) - \text{InjectMarkup}$$

* **`spot_settlement_granularity`** : Sélectionne `"15m"` (règlement quart-horaire natif EPEX SDAC 15 min, par défaut) ou `"60m"` (moyenne arithmétique des quatre quarts d'heure de chaque heure d'horloge pour les fournisseurs facturant au tarif horaire moyen). Aux Pays-Bas, `EnergyZeroProvider` récupère nativement les courbes 15 minutes avec repli automatique sur les courbes horaires.
* **`tax_kwh`** : Frais de réseau de distribution et taxes énergétiques légales HTVA par kWh consommé — incluant les préréglages d'*Energiebelasting* néerlandaise **2026 (`0.09161` €/kWh)** et **2027 (`0.08802` €/kWh)** HTVA 21 %, le **droit d'accise spécial fédéral belge par année (`2026` : `0.0422` €/kWh ; `2027+` : `0.0392` €/kWh = 39,20 €/MWh HTVA 6 %)** ainsi que les préréglages GRD 2026 vs. 2027 pour Fluvius Flandre, ORES/RESA Wallonie et SIBELGA Bruxelles. Toute valeur personnalisée enregistrée est intégralement préservée lors des mises à niveau.
* **`fixed_feed_in_cost_kwh`** *(Pays-Bas `NL` Fixe/Variable Uniquement)* : Frais d'injection par kWh (*terugleverkosten*) soustraits de `fixed_inject_price_kwh` pour le calcul du revenu net d'exportation et de l'écrêtement `min_profitable_export_price` après la suppression du *salderingsregeling* au 1er janvier 2027, accompagnés d'un contrôle du plancher légal 2027–2029 (`>= 50 %` du tarif de fourniture hors taxes et TVA).
* **`dno_tariff_mode`, `dno_impact_eco_kwh`, `dno_impact_medium_kwh`, `dno_impact_pic_kwh`** *(Wallonie `BE` & Allemagne `DE` Uniquement)* :
  * Sur les sites en **Wallonie (`BE` + `wallonia`)** (`"wallonia_impact"`) : Configure la grille officielle CWaPE **`Tarif Impact`** 7j/7 : **`ECO`** (`01:00–07:00` & `11:00–17:00`, ex. RESA `0.0252` / ORES `0.0284` €/kWh), **`MEDIUM`** (`07:00–11:00` & `22:00–01:00`, ex. RESA `0.0755` / ORES `0.0812` €/kWh) et **`PIC`** (`17:00–22:00`, ex. RESA `0.1258` / ORES `0.1345` €/kWh).
  * Sur les sites en **Allemagne (`DE`)** (`"de_modul3"`) : Configure les ***Netzentgelte* variables §14a EnWG Modul 3** (hors `19 % MwSt`) : **`NT` (Niedertarif)** `00:00–06:00` & `11:00–15:00` (`dno_impact_eco_kwh`, défaut `0.0178` €/kWh), **`ST` (Standardtarif)** `06:00–11:00`, `15:00–17:00` & `21:00–00:00` (`dno_impact_medium_kwh`, défaut `0.0890` €/kWh) et **`HT` (Hochtarif)** `17:00–21:00` (`dno_impact_pic_kwh`, défaut `0.1495` €/kWh). Strictement réinitialisé sur `"flat"` hors Wallonie et Allemagne.
* **`vat_rate`** : Taux de TVA saisi sous forme décimale (par ex. `0.19` pour 19 % MwSt en Allemagne, `0.21` pour 21 % aux Pays-Bas, `0.06` pour 6 % résidentiel en Belgique).
* **Multiplicateurs & Marges Fournisseurs** : Paramètres dédiés à chaque fournisseur (par ex. `vattenfall_multiplier`, `vattenfall_markup`, `vattenfall_base_fee`, `vattenfall_inject_multiplier`, `vattenfall_inject_markup`, `totalenergies_multiplier`, `totalenergies_markup`, `totalenergies_base_fee`, `totalenergies_inject_multiplier`, `totalenergies_inject_markup`).

---

## 4. Planifications Personnalisées & Optimisation

Forçages horaires manuels et fenêtres de charge programmées.

* **`custom_charge_schedule`**
  * **Description :** Chaîne JSON définissant des créneaux de charge batterie forcée avec heure de début, heure de fin et état de charge cible (SOC), par ex. `[{"start":"02:00","end":"05:00","target_soc":90}]`.
* **`superdal_optimization_enabled`**
  * **Description :** Active l'optimisation de charge vers un SOC cible durant les heures super-creuses du fournisseur (comme Engie Superdal).
* **`superdal_target_soc`**
  * **Description :** État de charge cible (SOC %) à atteindre à la fin du créneau super-creux.
* **`home_base_load_w`**
  * **Description :** Consommation de fond du foyer (en watts) utilisée par le solveur prévisionnel dynamique pour estimer la décharge de la batterie.

---

## 5. Mise à Jour Logicielle & Télédiagnostic

Configuration des mises à jour OTA automatisées, du téléversement de paquets `.deb` signés et du suivi des versions.

* **Mises à Jour Logicielles Signées (OTA Relayées par le Cloud & Téléversement Manuel `.deb`)**
  * **Description :** Accessibles directement dans **Paramètres &rarr; Infos système** aussi bien en **Mode Normal** qu'en **Mode installateur certifié** (ainsi qu'à distance via **GRID-EMS-SERVER**), les contrôleurs appliquent les mises à jour officielles signées en toute simplicité. Les mises à jour OTA comme les téléversements manuels via le navigateur vérifient l'intégrité de version, la signature cryptographique Ed25519 et l'empreinte SHA-256 de New Energy Grid avec restauration automatique intégrée.
* **Redémarrage Système & Diagnostic en Direct des Appareils/Modèles**
  * **Description :** Les propriétaires comme les installateurs peuvent redémarrer l'unité en toute sécurité (**Redémarrer le système**) depuis **Paramètres &rarr; Infos système** et lancer des sondes **Debug** en direct sur les équipements configurés dans **Paramètres &rarr; Appareils connectés** afin d'inspecter la télémétrie et d'envoyer un rapport de diagnostic directement à **GRID-EMS-SERVER** sans déverrouiller le Mode installateur certifié.
* **`github_token`**
  * **Description :** Jeton d'accès personnel GitHub optionnel destiné aux contrôleurs autonomes (non jumelés) accédant à des releases GitHub privées ou soumises aux limites de débit ; les contrôleurs jumelés à **GRID-EMS-SERVER** reçoivent leurs mises à jour directement via le relais cloud sans jeton local.
* **Politique de Sécurité EU Cyber Resilience Act (CRA `2024/2847`) & Cycle de Support (`/.well-known/security.txt`)**
  * **Description :** **Paramètres &rarr; Infos système** affiche la carte **Politique de Sécurité & Support Firmware** de New Energy Grid attestant un **cycle de support de mises à jour de sécurité signées d'au moins 5 ans** (au minimum jusqu'au `2031-12-31`), la vérification cryptographique Ed25519, la nomenclature CycloneDX 1.5 SBOM et le traitement coordonné des vulnérabilités (**alerte précoce 24 h / notification 72 h**) conforme au règlement (UE) 2024/2847 via `/.well-known/security.txt` — sans jamais exposer de charge CPU, RAM, température ni disque et en conservant le numéro de build dynamique issu de `git describe --tags --always`.

---

## 6. Alertes & Notifications Webhook

Configuration des alertes Webhook externes et des avertissements de seuils capacitaires.

![Onglet Notifications](../../screenshots/settings_notifications.png)

* **`alert_webhook_url`**
  * **Description :** URL Webhook HTTP(S) (Discord, Slack ou point de terminaison personnalisé) vers laquelle GEMS envoie des notifications instantanées en cas de perte de communication d'un équipement, d'erreurs répétées de lecture ou lorsque la pointe quart-horaire atteint 90 % du plafond.
* **`weekly_report_enabled`**
  * **Description :** Active ou désactive la génération et l'envoi automatiques par e-mail du rapport PDF énergétique hebdomadaire.
* **`report_email`**
  * **Description :** Adresse e-mail destinataire des rapports périodiques.
* **Paramètres SMTP (`smtp_host`, `smtp_port`, `smtp_username`, `smtp_password`, `smtp_sender`)**
  * **Description :** Identifiants du serveur d'envoi d'e-mails utilisé pour l'expédition des rapports.

---

## 7. Relais & Commutateurs Intelligents

Configuration des contacteurs, pompes à chaleur SG-Ready et chauffe-eau électriques.

| Gestion des Relais & Commutateurs | Règles d'Automatisation des Relais |
| :---: | :---: |
| ![Onglet Relais](../../screenshots/settings_relays.png) | ![Règles Relais](../../screenshots/settings_relays_rules.png) |

* **Moteur de Règles des Relais** : Conditions de déclenchement configurables (`excess_solar`, `negative_spot_price`, `time_schedule`), seuils de puissance/prix, temporisations d'anti-court-cycle (`min_run_time`, `min_off_time`) et actions automatisées (`turn_on`, `turn_off`).

---

## 9. Suite de Test de Mise en Service & de Pilotage Matériel

Disponible en **Mode installateur certifié** (`Paramètres -> Test de Mise en Service`) ainsi qu'à distance depuis **GRID-EMS-SERVER** (`/installer/device/{id}`), cette suite interactive valide de bout en bout la communication et le pilotage en boucle fermée des sous-systèmes **Onduleur**, **Batterie** et **Borne VE** :

![Test Installateur de Mise en Service & Pilotage](../../screenshots/settings_commissioning_test.png)

* **Vérification en 5 Étapes par Équipement** : Contrôle (1) la préparation de la configuration et des permissions de pilotage, (2) la joignabilité réseau/bus (Modbus TCP, série RS-485, OCPP 1.6-J ou REST local), (3) la cohérence électrique de la télémétrie en direct, (4) l'écriture de consigne active et sa relecture (impulsion d'écrêtement à 80 % sur l'onduleur, cycle maintenu de 2 minutes de charge active et 2 minutes de décharge active de la batterie avec relecture BMS en direct et consigne 6,0 A sur la borne VE), puis (5) la restauration sécurisée en fonctionnement autonome.
* **Corrections Guidées des Anomalies** : Détecte les erreurs de paramétrage ou de bus (écrêtement onduleur désactivé, capacité batterie hybride non renseignée, borne VE verrouillée en mode `Off`, disjoncteur de communication ouvert) et propose des actions en un clic **Corriger & Re-tester** en local comme depuis le portail cloud.
* **Certificat Officiel de Mise en Service** : Génère un certificat de mise en service PDF A4 téléchargeable (**Télécharger le Rapport PDF**) et une archive JSON vérifiable, tout en diffusant la progression étape par étape vers **GRID-EMS-SERVER**.

---

## 10. Géométrie Toiture PV, Objectif Départ VE, Modbus Personnalisé & Intégration Locale Lecture Seule

* **Géométrie PV Double Orientation (`Paramètres -> Appareils -> Onduleur`)** : Configurez la puissance crête DC primaire MPPT 1 (`pv_string1_kwp`, `0` = égale à la puissance nominale AC de l'onduleur en `kW`, ou saisissez les `kWc` réels des panneaux indépendamment de l'onduleur), l'inclinaison (`pv_tilt_deg`, `35°` par défaut) et l'azimut (`pv_azimuth_deg`, `0°` Sud, `-90°` Est, `+90°` Ouest) ainsi qu'une seconde chaîne MPPT optionnelle (`pv_string2_*`) sur les onduleurs tels que **Solis** pour une prévision solaire précise avec étalonnage automatique d'ombrage.
* **Objectif de Départ Borne VE (`Paramètres -> Appareils -> Borne VE` & Tableau de bord)** : Définissez une cible énergétique de session (`target_session_energy_kwh`, ex. `+20 kWh`) et une heure de départ (`departure_time`, ex. `07:00`) sur les bornes telles que **RAEDIAN** — suivies exclusivement par le compteur de la borne sans aucune API véhicule.
* **Niveaux de Priorité Flotte VE (`Paramètres -> Appareils -> Borne VE` & `Flotte`) :** Attribuez à chaque emplacement un niveau de priorité pour le mode DLB `Priority Queue` : **`vip`** (`VIP`), **`high`** (`Haute`), **`normal`** (`Normale`), **`low`** (`Basse`) ou **`solar_only`** (`Solaire Seul`) — strictement hiérarchisés `VIP > Haute > Normale > Basse > Solaire Seul`. Les bornes `Basse` conservent l'accès au réseau après les emplacements `Normale`, tandis que `Solaire Seul` se met en pause hors surplus PV.
* **SG-Ready 4 États Double Relais & Préchauffage Thermique Météo (`Paramètres -> Relais` & `Paramètres -> Stratégie`)** : Associez deux canaux relais (`sgready_relay1_id` + `sgready_relay2_id`) en un contrôleur pompe à chaleur SG-Ready 4 états (`État 1` Délestage, `État 2` Normal, `État 3` Solaire/Creux Recommandé, `État 4` Boost Prix Négatifs), configurez le préchauffage confort (`thermal_preheat_enabled`, `thermal_preheat_offset_c`) et activez le préchauffage anticipé par météo extérieure Open-Meteo `temperature_2m` (`thermal_weather_aware_enabled`, `thermal_cold_snap_threshold_c`, `3,0°C` par défaut).
* **Limite Stockage Plug & Play Synergrid C10/11 Belgique (`plug_in_800w_cap` — `Paramètres -> Appareils -> Batterie / Hybride`, `BE` Uniquement)** : Garde-fou booléen par appareil sur les batteries, onduleurs hybrides et systèmes rétrofit plafonnant strictement les consignes AC bidirectionnelles de charge et décharge à `800 W` (`800 VA`) pour les installations Plug & Play belges pilotées par P1 (avec rappel d'homologation Synergrid C10/26 et de notification obligatoire au GRD sous 30 jours au-delà de `800 VA`). Automatiquement désactivé hors `BE`.
* **Support DER SunSpec Série 700 (`Modèles 701 & 704`)** : Les pilotes SunSpec basculent automatiquement sur le **Modèle 701** (mesures AC DER) lorsque les Modèles `101–103` sont absents et sur le **Modèle 704** (contrôles AC DER : bridage actif `WMaxLimPct` et réactif `VarSet`) lorsque le Modèle `123` est absent, avec rafraîchissement sans usure mémoire flash (`120 s` / temporisation de repli `300 s`) conforme IEEE 1547 / EN 50549 / Synergrid C10/11.
* **Éditeur UI de Profils Modbus Personnalisés (`Paramètres -> Appareils`, Mode Installateur Certifié)** : Intégrez des compteurs, onduleurs, batteries et bornes VE Modbus TCP/RTU hors catalogue avec mappage UI des registres `FC03`/`FC04`, consignes optionnelles `FC06`/`FC16` sécurisées par watchdog/repli, bouton **Lire / Tester Registre** en direct et import/export JSON.
* **Surface d'Intégration Locale en Lecture Seule (`Paramètres -> Réseau`)** : Activez la publication sortante MQTT v3.1.1 (`mqtt_enabled`, TLS optionnel et auto-découverte Home Assistant en un clic) et/ou le serveur local LAN Modbus TCP en lecture seule (`local_modbus_tcp_enabled`, port `1502` par défaut, `FC03`/`FC04` uniquement, écritures externes refusées).
* **Télécontrôle GRD Belge & Préparation à la Certification (`Paramètres -> Stratégie`, `BE` Uniquement)** : Des profils en un clic pour **Fluvius Netflex**, **Fluvius Fall-Back Flex**, **ORES ST09**, **RESA** et **Sibelga** préconfigurent la limite active d'injection IEC 60870-5-104 (`5001`), le découplage d'urgence (`5002`), la consigne réactive Q (`5003`), le plafond flexible de prélèvement (`iec104_ioa_import_power_sp`, `5004` par défaut) et la puissance ferme de repli en cas de perte de liaison (`iec104_fallback_power_kw`, `0` = relâchement automatique, `> 0` = maintien du plafond ferme). Les sites équipés de RTU sans IEC 104 peuvent activer le **Serveur Esclave Modbus TCP GRD** (`dso_modbus_enabled`, port `2502`, liste blanche IP/CIDR fail-closed `dso_modbus_allowed_ip`, registres Holding `0–4` et Input `0–9` avec watchdog). La **Trace de Validation GRD en Direct** et le **Rapport de Validation JSON** téléchargeable (`/api/dso/validation-report`) consignent les ordres horodatés, le statut d'acceptation/rejet et les instantanés de consignes et télémétrie actifs pour la réception GRD. Les compteurs industriels belges **Fluvius eMUCS-A1** AMR (`1-0:1.8.0`/`2.8.0` et codes OBIS réactifs par phase) sont pris en charge nativement via P1/USB.
* **Enveloppe de Flexibilité VPP / Agrégateur Externe (`Paramètres -> Stratégie`)** : Interface authentifiée optionnelle (`vpp_dispatch_enabled`, `vpp_api_token`, `vpp_max_power_kw`, `vpp_reserve_soc_pct`, `vpp_max_soc_pct`, limite d'usure batterie `vpp_max_daily_cycles` et `vpp_allow_peak_override` isolé en Flandre) acceptant des consignes temporisées (`15–900s` deadman) `±kW` d'agrégateurs BRP/BSP externes agréés sous le contrôle strict des sécurités locales GEMS. Lorsqu'activée, la synchronisation cloud accélère automatiquement à `≤ 2 s`, les `kWh` délivrés et cycles quotidiens sont suivis localement et **GRID-EMS-SERVER** enregistre l'attribution physique quart-horaire exportable en CSV ou rapports **OpenADR 3.0** (aucun règlement financier ni facturation).
* **Partage Physique d'Énergie Multi-Sites Cloud (`Paramètres -> Cloud`)** : Synchronise la participation au cluster et exécute les consignes de partage de surplus (`CLUSTER_BOOST_EV`, `CLUSTER_CHARGE_BATTERY`, `CLUSTER_DISCHARGE_BATTERY`, `CLUSTER_REVERT_LOCAL`) coordonnées par **GRID-EMS-SERVER** avec repli autonome sous 30 secondes et priorité absolue des protections locales.
