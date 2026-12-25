# Changelog

## 1.8.2
- **Carte des stations au-dessus de la barre de navigation** ([#20](https://github.com/kaaribou/carburant-holm/issues/20)) : les couches de Leaflet (z-index 400 à 800) n'étaient enfermées dans aucun contexte d'empilement et passaient devant les barres fixes du tableau de bord (holm-navbar-card…). Le conteneur `.mapw` crée maintenant son propre contexte (`isolation: isolate; z-index: 0`).
- README : nouvelle entrée de dépannage.

## 1.8.1
- **Carte des stations** ([#19](https://github.com/kaaribou/carburant-holm/issues/19)) : la carte réutilisait `window.L` quand une autre carte avait déjà chargé Leaflet ; une version antérieure à 1.9 ignore l'option `referrerPolicy` des tuiles, qui partaient alors sans en-tête Referer (« Access blocked » d'OpenStreetMap). La carte charge maintenant toujours Leaflet 1.9.4 (réutilisé seulement si `window.L` est déjà en 1.9.4) et rend l'ancienne `window.L` à son propriétaire (`noConflict`).
- **Carte déclarée dans `async_setup`** ([#19](https://github.com/kaaribou/carburant-holm/issues/19)) : fichier, ressource Lovelace et API WebSocket sont déclarés au chargement de l'intégration, avant le premier rafraîchissement des zones. Une zone qui échoue au démarrage (API injoignable → nouvel essai plus tard) ne laisse plus « Custom element doesn't exist: holm-fuel-card ».
- README : deux nouvelles entrées de dépannage.

## 1.8.0
- **Filtre par enseigne** ([#18](https://github.com/kaaribou/carburant-holm/issues/18)) :
  - **Zone** : nouveaux réglages *Enseignes retenues pour le meilleur prix* et *Inclure les stations sans enseigne identifiée* (étape « Stations favorites et enseignes » de l'assistant et des options). Meilleur prix, prix moyen, classement, `top`, rang et écarts des favorites ne tiennent compte que de ces enseignes. Liste proposée : enseignes présentes dans la zone avec leur nombre de stations, puis les grands réseaux (utile pour une zone mobile).
  - **Carte** : options `brands` et `include_unbranded`, section « Enseignes » dans l'éditeur (enseignes des zones, les plus représentées d'abord). Classement, meilleur prix et moyenne recalculés dans la carte ; le filtre de la carte remplace celui de la zone.
  - Pastille « filtre enseignes » dans l'en-tête (vue complète : noms ou nombre d'enseignes ; vue compacte : nombre), libellé « Moins cher de tes enseignes ».
  - Regroupement des variantes d'un même réseau (Total Access / TotalEnergies, Super U / Hyper U / U Express, Carrefour Market / Contact…). Chaque station porte `brand_key` et `brand_label` (API WebSocket).
  - Capteurs *Meilleur prix* : nouveaux attributs `brands_filter` et `by_brand` (meilleur prix de chaque enseigne de la zone), non enregistrés dans l'historique.
- Avec un filtre d'enseignes sur la zone, l'historique « meilleur prix / moyenne » de la zone enregistre désormais les valeurs filtrées.
- Traductions des nouveaux textes dans les 8 langues.

## 1.7.1
- Carte des stations : les fonds OpenStreetMap affichaient « Access blocked » (« App is not following the usage policy »). Home Assistant impose `referrer: same-origin` à ses pages, donc les tuiles partaient sans en-tête Referer, qu'OpenStreetMap exige désormais. Les tuiles sont maintenant demandées avec la politique `strict-origin-when-cross-origin` : seule l'origine de Home Assistant est envoyée.
- Nouvelles options `map_tiles` (adresse de tuiles d'un autre fournisseur) et `map_attribution`.

## 1.7.0
- **Carte des stations** ([#16](https://github.com/kaaribou/carburant-holm/issues/16)) : boutons Liste / Carte dans les vues complète et compacte, nouvelle présentation `layout: map`. Étiquettes avec logo et prix (moins chère en vert, plus chère cerclée de rouge, favorites ★, centre de la zone), bulle avec prix, coût du plein, fraîcheur, boutons Détails et Itinéraire. Fond OpenStreetMap et bibliothèque Leaflet chargés à la demande. Options `show_map`, `default_view`, `map_height`.
- **Coût du plein** ([#14](https://github.com/kaaribou/carburant-holm/issues/14)) : option `tank_sizes` (contenance par carburant) ; prix du plein dans la meilleure station, le classement, le tableau compact et la fiche d'une station ; écarts en euros sur le plein. Options `tank_display` (`both`, `tank_only`, `per_liter`) et `tank_delta_ref` (`best`, `first`). Section « Plein et réservoirs » dans l'éditeur.
- **Historique au toucher du prix** ([#15](https://github.com/kaaribou/carburant-holm/issues/15)) : toucher le prix d'une station déplie sa fiche avec la courbe de son prix, y compris quand le clic sur la ligne ouvre l'itinéraire (vue compacte par défaut).
- **Légende des courbes** ([#13](https://github.com/kaaribou/carburant-holm/issues/13)) : sur sa propre ligne, sous les dates ; ne se coupe plus sur un écran étroit.
- Vue compacte étroite : les boutons carburants passent sur une deuxième ligne.
- Traductions des nouveaux textes dans les 8 langues.

## 1.6.1
- **« Couleurs de mon thème » suit vraiment le thème** ([#12](https://github.com/kaaribou/carburant-holm/issues/12)) : fond, flou (`ha-card-backdrop-filter`), bordure et ombre des cartes du thème, et non plus seulement la couleur de fond. Un thème transparent / « verre » rend la carte translucide.
- **card_mod sur le fond** : en Automatique, Sombre et Couleurs de mon thème, un style card_mod (ou un thème card-mod) sur `ha-card` passe devant celui de la carte, sans `!important` (règles de fond placées dans une couche CSS `@layer`).
- **Nouvelle apparence « Verre »** (`theme: glass`) : fond sombre translucide et flou de l'arrière-plan, couleurs de la carte conservées. Traduite dans les 8 langues.
- Variables CSS `--holm-fuel-background`, `--holm-fuel-backdrop-filter`, `--holm-fuel-border`, `--holm-fuel-box-shadow` pour ajuster le fond quelle que soit l'apparence.
- Les apparences Automatique, Sombre et Clair sont inchangées sans thème card-mod.

## 1.6.0
- **8 langues** : traductions allemand, espagnol, italien, néerlandais, portugais et polonais ajoutées (configuration, options, entités, actions), en plus du français et de l'anglais. Carte HOLM Carburant traduite elle aussi (éditeur compris), avec une nouvelle option `language` ; elle suit sinon la langue du profil Home Assistant (anglais si la langue n'est pas traduite).
- README en anglais (`README.en.md`).

## 1.5.2
- **Correction** ([#11](https://github.com/kaaribou/carburant-holm/issues/11)) : avec plusieurs zones, l'erreur `Added route will never be executed, method GET is already registered` n'apparaît plus dans les journaux au démarrage. La carte est déclarée une seule fois pour toutes les zones (et sa ressource Lovelace n'est plus créée deux fois).
- Le journal indique l'adresse de la carte quand sa ressource Lovelace est créée ou mise à jour, pour faciliter le diagnostic si la carte n'apparaît pas.

## 1.5.1
- **iPhone / iPad : la page ne remonte plus toute seule.** Changer de carburant ou déplier une station faisait parfois remonter la page d'un coup sur iOS (Safari et application Home Assistant). La carte garde maintenant sa hauteur pendant qu'elle se redessine, et la position de défilement est conservée.

## 1.5.0
- **Valeurs sur la courbe de tendance** ([#9](https://github.com/kaaribou/carburant-holm/issues/9)) : prix le plus haut et le plus bas de la période sur l'axe (avec des lignes de repère), meilleur prix et moyenne du jour au bout des courbes, et bulle avec la date, le meilleur prix et la moyenne d'un jour en passant la souris ou en touchant la courbe.
- **Courbe par station** : la fiche dépliée d'une station affiche la courbe de son prix pour le carburant choisi, avec la moyenne de la zone en pointillés pour comparer, les mêmes valeurs et le détail d'un jour au survol.
- L'historique des prix est maintenant enregistré pour **toutes les stations de la zone** (avant : seulement les favorites). Il est fourni à la carte dans `stations_history`. Pour une zone mobile, seules les favorites restent suivies.
- Nouvelle option de carte **Valeurs sur la courbe** (`chart_values`, activée par défaut) pour revenir à la courbe seule.

## 1.4.0
- **Favorites hors zone** : dans l'étape des favorites, une recherche par commune ou code postal ajoute n'importe quelle station de France à la liste (marquée « hors zone ») ([#1](https://github.com/kaaribou/carburant-holm/issues/1)).
- **Plusieurs zones dans une même carte** (`entry_ids`) : stations réunies, classement, meilleur prix et tendance calculés sur l'ensemble ; le bouton ↻ actualise toutes les zones ([#1](https://github.com/kaaribou/carburant-holm/issues/1)).
- **Clic sur une station** (`station_click`) : itinéraire, fiche détaillée ou lecture seule (aucun lien), en vue compacte comme en vue complète ([#2](https://github.com/kaaribou/carburant-holm/issues/2)).
- **Zone mobile** : une zone peut suivre une personne ou un téléphone ; les stations proches sont rechargées quand elle se déplace. Pas d'historique ni de courbe pour une zone mobile ([#3](https://github.com/kaaribou/carburant-holm/issues/3)).
- **Stations homonymes** : deux stations au même nom dans la même ville (ex. deux « Super U Poitiers ») affichent leur adresse, dans la carte comme dans l'assistant. C'était l'origine de l'apparente incohérence entre classement et favorites : il s'agissait de deux stations différentes ([#4](https://github.com/kaaribou/carburant-holm/issues/4)).
- Les stations hors zone sont signalées « hors zone » dans la carte.
- **Tri des stations** (`sort`) : classement puis favorites (par défaut), prix le plus bas d'abord (tout mélangé : favorites et hors zone compris), distance, mise à jour la plus récente ou nom. En vue compacte, les en-têtes *Station* / *Prix* / *MàJ* trient aussi d'un clic.
- Assistant : les stations trouvées par la recherche hors zone s'affichent en cases à cocher (une seule station trouvée = déjà cochée).

## 1.3.5
- **Mise à jour de la carte toujours prise en compte** : l'adresse de la ressource Lovelace dépendait d'un numéro de version qui pouvait rester en retard (1.3.3 alors que la 1.3.4 était installée), et un navigateur pouvait continuer d'afficher l'ancienne carte depuis son cache. Elle contient maintenant la version de l'intégration et une empreinte du fichier de la carte : toute nouvelle carte change l'adresse et force le rechargement.

## 1.3.4
- **Carte : thèmes clairs pris en charge.** Le texte ne s'affiche plus en noir sur le fond sombre de la carte avec un thème clair (Google, thème par défaut…).
- Nouvelle option **Apparence** (`theme`) : Automatique (suit le mode clair / sombre, par défaut), Sombre, Clair, ou Couleurs de mon thème Home Assistant.

## 1.3.3
- **Assistant de configuration plus robuste** : la liste des stations ne dépend plus de la vitesse d'OpenStreetMap. Si OSM est lent ou indisponible, l'assistant continue aussitôt (noms récupérés en arrière-plan) au lieu de tourner puis d'échouer sur « Erreur inconnue » (notamment derrière un proxy qui coupe au bout de 60 s).
- Délais réseau réduits dans l'assistant ; toute erreur inattendue affiche un message clair au lieu d'une erreur inconnue.
- La mise à jour des prix n'attend plus OpenStreetMap plus de 20 s.

## 1.3.2
- Validation HACS complète (plus aucune vérification désactivée), préparation à l'inscription dans la liste officielle HACS.

## 1.3.1
- Icône de l'intégration fournie avec l'intégration (dossier `brand`), affichée par Home Assistant 2026.3 et plus.

## 1.3.0
- **Intégration autonome** : noms, enseignes et logos des stations issus d'OpenStreetMap et de Wikidata / Wikimedia Commons (mis en cache), plus aucune dépendance à une autre intégration.
- Attribution des sources sur les capteurs.

## 1.2.0
- Noms et enseignes des stations téléchargés depuis la liste communautaire et mis en cache chaque semaine (plus besoin du fichier local).
- Publication sur GitHub, compatible HACS (mises à jour depuis Home Assistant).
- Documentation complète.

## 1.1.1
- Carte : bouton d'actualisation dans la vue compacte.

## 1.1.0
- Carte : nouvelle **vue compacte** (tableau des stations, J+n, pastilles moins cher / plus cher, option « uniquement mes favorites »).
- Actualisation réglable jusqu'à 24 h.

## 1.0.0
- Première version : zones autour d'une ville (carte + rayon), favorites, meilleur prix / moyenne / top 5 par carburant, historique 120 jours et tendances, carte `holm-fuel-card` enregistrée automatiquement.
