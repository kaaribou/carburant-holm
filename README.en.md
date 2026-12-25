# ⛽ Carburant HOLM

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
![Version](https://img.shields.io/github/v/release/kaaribou/carburant-holm)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2025.1%2B-03a9f4)

[🇫🇷 Français](README.md) · 🇬🇧 English

**Where to fill up at the best price near you, at a glance?**

Carburant HOLM (*carburant* means fuel) is a **Home Assistant** integration that continuously tracks **fuel prices in France** around your home, or around any town. It finds **the cheapest station in your zone**, follows the **price trend**, keeps an eye on **your favourite stations** and provides **a modern Lovelace card**, ready to use.

> ✨ **100 % automatic, 100 % visual, zero YAML.**
> Install it, choose your town and radius **on a map**, tick your stations: that's all.
> The card is added from the card picker and **all its settings are in the visual editor**.

> ℹ️ Data comes from the official French government feed: only **stations in France** are covered.

### At a glance

- 🗺️ **Your zone, drawn on a map**: a town or postcode, then the point and radius adjusted with the mouse (1 to 50 km). As many zones as you like: Home, Work, Holidays…
- 📍 **Mobile zone**: the zone can follow a person or a phone (companion app); nearby stations are reloaded as they move.
- 🧩 **Several zones in one card**: stations combined, ranking and best price computed over all of them.
- 🏆 **The cheapest, right away**: the best station of the zone for each fuel, its price, distance, gap to the average and a **Directions** button.
- 📈 **The trend**: 120-day history, change over 1 and 7 days and a “best price / average” curve in the card.
- ⭐ **Your stations**: price, rank in the zone, gap to the best price and to the average, and history for each one (with its curve in the station's details), favourites included **even outside the zone**: a search by town or postcode lets you add any station in France.
- 🧭 **One tap and off you go**:
  - **compact view**: tapping a station opens **Google Maps in directions mode**;
  - **full view**: tapping a station expands **its details** (address, prices of **all** its fuels, services, 24/7 pay at pump) with **Google Maps** and **Waze** buttons;
  - configurable: directions, details, or **read-only** (no link);
  - tapping the **price** always opens the station's **price history**.
- 🗺️ **Station map**: every station of the zone on a map, with its price; the cheapest in green, your favourites marked with a star.
- 🏷️ **Brand filter**: TotalEnergies, E.Leclerc, Intermarché… keep only the brands where you fill up (loyalty card, habit); the best price, the average and the ranking only take them into account, in the sensors and/or in the card.
- 💶 **Full-tank cost**: enter your tank sizes and the card shows the cost of a full tank and the differences in euros (“+€3.85 on 55 L”) instead of cents per litre.
- 🔤 **Stations with the same name told apart**: two “Super U Poitiers” show their address.
- 🏷️ **Names, brands and logos found automatically**, nothing to enter (OpenStreetMap and Wikimedia).
- 🚫 **No stale prices**: a price that is too old (adjustable threshold) no longer counts in the ranking, and each price shows its freshness.
- ⛔ **Shortages flagged**: a station out of stock is clearly shown.
- 🔔 **Ready for your automations**: rich sensors (station, distance, top 5, trends…) to be notified when diesel goes down or when the cheapest station changes.
- 🔄 **Always up to date**: prices are refreshed automatically (from 10 min to 24 h), with a ↻ button to force it, and new versions come through HACS.
- 🌍 **8 languages**: English, French, German, Spanish, Italian, Dutch, Portuguese and Polish (integration and card).

Official data: instant feed v2 of the French Ministry of the Economy ([data.economie.gouv.fr](https://data.economie.gouv.fr/explore/dataset/prix-des-carburants-en-france-flux-instantane-v2/)), updated continuously by the stations.

| Full card | Compact card | Compact · favourites |
|---|---|---|
| ![Full card](docs/images/carte-complete.png) | ![Compact card](docs/images/carte-compacte.png) | ![Favourites](docs/images/carte-compacte-favorites.png) |

*Screenshots in French — the card follows the language of your Home Assistant profile.*

### 🆕 What's new in 1.8.2

- 🗺️ **The station map no longer draws over the navigation bar** ([#20](https://github.com/kaaribou/carburant-holm/issues/20)): when scrolling the dashboard, the map (and the “Leaflet | © OpenStreetMap” credit) was drawn in front of a fixed navigation bar at the bottom of the screen. It now stays in place, behind it.
- Update: refresh your browser (Ctrl+F5); in the mobile app, reset the frontend cache.

### What's new in 1.8.1

- 🗺️ **Station map: still “Access blocked” for some** ([#19](https://github.com/kaaribou/carburant-holm/issues/19)): when another card on the dashboard had already loaded an older version of Leaflet (the map library), HOLM Carburant reused it, and that version did not send your Home Assistant's address, which OpenStreetMap requires. The card now always loads its own version, without disturbing other cards.
- 🧩 **“Custom element doesn't exist: holm-fuel-card”** ([#19](https://github.com/kaaribou/carburant-holm/issues/19)): if a zone could not start (price API unreachable at Home Assistant startup…), the card was not declared at all. It now is as soon as the integration loads; it simply shows a message until the zone starts.
- Update: **restart Home Assistant**, then refresh your browser (Ctrl+F5).

### What's new in 1.8.0

- 🏷️ **Brand filter** ([#18](https://github.com/kaaribou/carburant-holm/issues/18)): pick the brands you care about (TotalEnergies, E.Leclerc, Intermarché, Système U, Avia…).
  - **In the zone** (*Configure*, step *Favourite stations and brands*): the **Best price** and **Average price** sensors, the ranking and the card of that zone only take these brands into account. Ideal for a **mobile zone**: “the cheapest E.Leclerc or Intermarché station around me”.
  - **In the card** (*Brands* section of the editor): a card can show only some brands, even if the zone follows them all. A 🔽 badge in the header reminds you of the filter.
  - Variants of the same network are grouped: *Total Access* and *TotalEnergies*, *Super U* / *Hyper U* / *U Express*, *Carrefour Market* / *Carrefour Contact*…
  - **Include stations with no identified brand** option (when OpenStreetMap does not know a station's brand).
  - New **`by_brand`** attribute on the *Best price* sensors: the best price of **each** brand in the zone, for your templates and automations.

| Filter in the card and in the zone | Filtered compact view |
|---|---|
| ![All brands, card filter, zone filter](docs/images/enseignes-cartes.png) | ![Compact view with filter](docs/images/enseignes-compacte.png) |

| Zone setting | Card editor |
|---|---|
| ![Brands used in the zone options](docs/images/enseignes-options.png) | ![Brands section of the editor](docs/images/enseignes-editeur.png) |

### What's new in 1.7.1

- 🗺️ **Station map: no more “Access blocked”**. Home Assistant doesn't tell other sites which page a request comes from, and OpenStreetMap now refuses map tiles requested that way. The map now sends your Home Assistant address (without the page path), as OpenStreetMap's usage policy requires.
- 🧩 New `map_tiles` and `map_attribution` options to use another map background (for example a provider with your own key).

### What's new in 1.7.0

- 🗺️ **Station map** ([#16](https://github.com/kaaribou/carburant-holm/issues/16)): a List / Map button in the full and compact views, and a new **Map** layout (`layout: map`). Each station is a label with its logo and price; the cheapest is green, the most expensive has a red edge, your favourites have a ★ and the zone centre a house. Tapping a station opens its bubble: price, full-tank cost, price freshness, **Details** and **Directions** buttons.
- 💶 **Full-tank cost and differences in euros** ([#14](https://github.com/kaaribou/carburant-holm/issues/14)): enter your tank size per fuel (55 L of diesel, 45 L of E10…). The card shows the full-tank cost next to the price per litre (or instead of it) and the differences in euros on a full tank, compared with the cheapest station or the first one in the list.
- 📈 **History when tapping the price** ([#15](https://github.com/kaaribou/carburant-holm/issues/15)): in the compact view (and whenever a tap opens directions), tapping a station's **price** expands its details with its price curve; tapping the rest of the row still opens directions.
- 🏷️ **Curve legend** ([#13](https://github.com/kaaribou/carburant-holm/issues/13)): “this station” / “average” now sit on their own line below the dates and no longer wrap on a narrow screen.
- 📱 Narrow compact view: the fuel buttons move to a second line to leave room for the title.

| Station map | Full-tank cost | History (compact view) |
|---|---|---|
| ![Station map](docs/images/carte-stations.png) | ![Full-tank cost](docs/images/plein.png) | ![History in the compact view](docs/images/compacte-historique.png) |

### What's new in 1.6.1

- 🪟 **New "Glass" appearance** (`theme: glass`): a translucent dark background that blurs what's behind it (glassmorphism), keeping the card's colours.
- 🎨 **"My theme colours" really follows the theme** ([#12](https://github.com/kaaribou/carburant-holm/issues/12)): the card now uses your theme's card background, blur, border and shadow (`ha-card-background`, `ha-card-backdrop-filter`, `ha-card-border-color`, `ha-card-box-shadow`…). With a transparent theme, it becomes transparent like the other cards.
- 🧩 **card_mod finally works on the background**, without `!important` or editing the card file. See [Card background and card_mod](#card-background-and-card_mod).

![Dark, Glass, My theme colours and Light appearances](docs/images/apparences.png)

### What's new in 1.6.0

- 🌍 **8 languages**: the integration (setup, options, entities, actions) is translated into English, French, German, Spanish, Italian, Dutch, Portuguese and Polish, following the language of Home Assistant. The **HOLM Fuel** card too, editor included; its `language` option lets you force a language.
- 🇬🇧 English README.

### What's new in 1.5.0

- 📈 **Values on the curve** ([#9](https://github.com/kaaribou/carburant-holm/issues/9)): highest and lowest price of the period on the axis, best price and average of the day at the end of the curves, and a day's details (date, best price, average) on hover or tap. `chart_values` option to go back to the plain curve.
- 🏷️ **A curve per station**: in a station's expanded details, the curve of its price for the chosen fuel, compared with the zone average, with the same values. History is now recorded for all stations in the zone.

### What's new in 1.4.0

| | |
|---|---|
| ⭐ **Favourites outside the zone** | Add **any station in France** to your favourites: in the favourites step, type a town or postcode, tick the stations found. They show with an “outside zone” tag. |
| 🧩 **Several zones in one card** | Combine *Home* and *Work* (or more) in the same card: one ranking, one best price. |
| 📍 **Mobile zone** | The zone follows a person or a phone: nearby stations reload as you travel. |
| ↕️ **Sort of your choice** | Lowest price first (favourites and outside zone mixed), distance, update, name… and one-click sort on the compact view's headers. |
| 👆 **Tap on a station** | Directions, details, or **read-only** with no link. |
| 🔤 **Stations with the same name** | Two “Super U” in the same town? Their address is shown to tell them apart. |

---

## Contents

- [Why this integration?](#why-this-integration)
- [Installation](#installation)
- [Configuration](#configuration)
- [Editing a zone (options)](#editing-a-zone-options)
- [Entities created](#entities-created)
- [The `holm-fuel-card`](#the-holm-fuel-card)
  - [Station map](#station-map)
  - [Filtering by brand](#filtering-by-brand)
  - [Full-tank cost](#full-tank-cost)
  - [Card background and card_mod](#card-background-and-card_mod)
- [Automation examples](#automation-examples)
- [Template examples](#template-examples)
- [WebSocket API](#websocket-api)
- [How are prices computed?](#how-are-prices-computed)
- [FAQ / troubleshooting](#faq--troubleshooting)
- [Credits & licence](#credits--licence)

---

## Why this integration?

| Need | Carburant HOLM |
|---|---|
| **Easy install** | HACS, a restart, then a **step-by-step wizard** in *Settings → Devices & services*. **Not a line of YAML.** |
| **Pick a zone simply** | Type a **town or postcode** and adjust **the point and radius right on a map**. Change them later in two clicks in *Configure*. |
| **Pick stations without looking up IDs** | The wizard **lists all stations in the zone**, sorted by distance, with their name, town and current prices: tick your favourites. |
| **Know where it's cheapest** | A **“Best price”** sensor per fuel: station, brand, address, distance, price date, gap to average and **top 5**. |
| **Follow the trend** | **120-day history** (best price and zone average, price of each station in the zone and of your favourites) and **1- and 7-day trend**, shown in the card and usable in your automations. |
| **Don't get caught by an old price** | Prices older than *N* days (adjustable) are **ignored**; each price shows its freshness (● green, orange or grey, or *D+n*). |
| **A nice display, no setup** | The **`holm-fuel-card`** is **provided, served and registered automatically**: nothing to add to the Lovelace resources. It is in the card picker as **“HOLM Fuel”**. |
| **Everything with the mouse** | **Full visual editor**: zone, layout (full or compact), default fuel, tabs shown, number of stations, curve, favourites… |
| **Two layouts** | **Full**: tabs per fuel, cheapest station highlighted, curve, ranking and details on tap. **Compact**: a clean table (logo, station, price, *D+n*) whose rows open **Google Maps directions**. |
| **Leave right away** | **Directions in one gesture**: Google Maps from the compact view and the main card, **Google Maps or Waze** from a station's details. |
| **Recognisable stations** | **Names, brands and logos** fetched automatically and cached; otherwise clean initials. |
| **Several places** | **As many zones as needed**, each with its sensors, favourites and card. |

Supported fuels: **Diesel (Gazole), E10 (SP95-E10), SP98, SP95, E85, LPG (GPLc)**.

---

## Installation

### Via HACS (recommended)

1. HACS → **⋮** menu → **Custom repositories**.
2. Repository: `https://github.com/kaaribou/carburant-holm` — Type: **Integration** → **Add**.
3. Search for **Carburant HOLM** → **Download**.
4. **Restart** Home Assistant.

New versions then show in **Settings → Updates**.

### Manually

Copy the `custom_components/carburant_holm` folder to `/config/custom_components/`, then restart Home Assistant.

> The `holm-fuel-card` is included: **no Lovelace resource to add**, the integration registers it itself (and updates its version number on each update).

---

## Configuration

**Settings → Devices & services → Add integration → Carburant HOLM.**

| Step | What you do |
|---|---|
| 1. Zone | Give a **name** (e.g. *Home*, *Work*). Leave **Town** empty to centre on your home, type a **town / postcode**, or choose a **person / phone** for a **mobile zone**. |
| 2. Town | If several towns match, choose the right one (search via geo.api.gouv.fr). |
| 3. Map | **Move the point** and **adjust the circle**: all stations within this radius are compared (mobile zone: radius only). Choose the **fuels**, the **maximum age of a price** (default 7 days) and the **refresh interval** (10 min to 24 h, default 30 min). |
| 4. Favourites and brands | Tick your usual stations in the list (name, town, distance and current prices shown). **Station outside the zone**: type a town or postcode in the search box and submit; its stations are added to the list (“outside zone”). **Brands**: leave empty to compare all stations, or pick the brands used for the best price (see [Filtering by brand](#filtering-by-brand)). |

### Mobile zone

Choose a **person** (`person.*`) or a **device** (`device_tracker.*`, for example the phone with the companion app): the zone is centred on its position and stations are reloaded once it has moved about a third of the radius (at least 1 km, at most once every 2 minutes). At home without GPS, the home position is used. History and the trend curve make no sense for a moving zone: they are not computed.

You can create **as many zones as you like**: each zone is an independent entry with its own sensors.

### Settings

| Setting | Default | Role |
|---|---|---|
| Zone name | *Home* or the town's name | Name of the device and entities (“Carburant Maison”). |
| Centre & radius | Home, 10 km | Comparison zone (1 to 50 km). |
| Tracked fuels | Diesel, E10, SP98, E85 | One set of sensors per fuel. |
| Ignore prices older than | 7 days | A price not updated for longer doesn't enter the best price / average. |
| Refresh | 30 min | How often the API is queried (stations usually publish several times a day). |
| Favourite stations | — | Stations with dedicated sensors and history, even outside the zone. |
| Brands used for the best price | all | If you pick some, the best price, the average, the ranking (and the rank of favourites) only take these brands into account. List: brands present in the zone (with their number of stations), then the main networks. |
| Include stations with no identified brand | yes | With a brand filter, also keeps stations whose brand is unknown to OpenStreetMap. |

---

## Editing a zone (options)

**Settings → Devices & services → Carburant HOLM → Configure**:

1. Rename the zone and/or type a **new town** to re-centre it (empty = keep the current centre), or choose a **person / phone** to make it a **mobile zone** (clear the field to go back to a fixed zone);
2. Adjust the **point / radius** (mobile zone: the radius), the **fuels**, the max age and the refresh;
3. Update the **favourites**; for a **station outside the zone**, type a town or postcode in the search box, submit, tick the stations found and submit again. Pick the **brands** used for the best price (empty = all).

The integration reloads automatically.

---

## Entities created

Each zone creates a **“Carburant *Name*”** device and, for each favourite, a **station** device linked to the zone.

### Per fuel (zone)

| Entity | State | Main attributes |
|---|---|---|
| `sensor.carburant_<zone>_meilleur_prix_<fuel>` | Lowest price in the zone (€/L) | `station`, `brand`, `address`, `city`, `distance_km`, `latitude`, `longitude`, `updated`, `average`, `max`, `stations_count`, `trend_1d`, `trend_7d`, `top` (5 cheapest), `brands_filter` (brands used, or empty), `by_brand` (best price of each brand in the zone: `price`, `station`, `station_id`, `distance_km`), image = brand logo |
| `sensor.carburant_<zone>_prix_moyen_<fuel>` | Average price in the zone (€/L) | `stations_count`, `max` |

With a brand filter on the zone, these two sensors (and `top`, `stations_count`, `rank`, `delta_vs_best`…) only count stations of the selected brands. `by_brand` always lists every brand.

### Per favourite station and per fuel

| Entity | State | Main attributes |
|---|---|---|
| `sensor.<station>_<fuel>` | Pump price (€/L) | `station`, `brand`, `address`, `city`, `distance_km`, `updated`, `days_since_update`, `shortage`, `rank` (rank in the zone), `stations_count`, `delta_vs_best`, `delta_vs_average` |

### Others

| Entity | Role |
|---|---|
| `button.carburant_<zone>_actualiser_les_prix` | Forces an immediate refresh. |

All price values have `state_class: measurement`: they feed Home Assistant's **long-term statistics** (native graphs, *statistics-graph* card, etc.).

> Exact entity_ids depend on the zone and station names (and on the language when they were created); find them in the zone's device.

---

## The `holm-fuel-card`

Add a card → search for **“HOLM Fuel”**. Everything is set in the visual editor; no entity to choose, the card reads the zone data directly.

### Full view

- **Fuel tabs** with the best price of each;
- **Cheapest station**: logo, name, town, distance, price, price age, **7-day trend**, **gap to average**, **Directions** button;
- **Curve** of the zone's best price / average (up to 45 days), with extreme prices, the day's values and a day's details on hover or tap;
- **Ranking** with a relative bar, gap to the first, price freshness (● green < 48 h, ● orange ≤ 3 d, ● grey beyond), shortages;
- **Your favourites** pinned (★) even outside the top, including stations **outside the zone**;
- **Sort of your choice** (*Station sort* option): ranking then favourites, or a single list sorted by price, distance, update or name;
- **Several zones** combined if you choose several (ranking and best price over all); a **mobile zone** shows “around …” and hides the curve;
- **Tap a station**: address, **all its fuels**, services (car wash, shop, air, ATM…), 24/7 pay at pump, **Google Maps** and **Waze** links (or direct directions, or nothing: *Tap on a station* option);
- **Tap the price** of a station: its details with its price curve, even when tapping the row opens directions;
- **List / Map** buttons (☰ / 🗺) to the right of the ranking title: switch between the ranking and the [station map](#station-map);
- **↻** refresh button.

### Compact view

A “station list” table: logo · name (town, distance) · price · **Upd. as D+n**, ● green dot on the cheapest and ● red on the most expensive, fuel buttons, **List / Map** buttons and **↻**. Tapping a row opens directions (or the details, or nothing: *Tap on a station* option); tapping the **price** expands the station's details with its **price curve**. The *Station* (distance), *Price* and *Upd.* headers can be clicked to sort. *Favourites only* option. On a narrow card, the fuel buttons move to a second line.

### Station map

With the 🗺 button (full and compact views) or the **Map** layout (`layout: map`), stations are shown on an OpenStreetMap map:

| Element | What it is for |
|---|---|
| **Station label** | Brand logo and price per litre of the chosen fuel (or full-tank cost with `tank_display: tank_only`). |
| **Green label** | The cheapest station in the zone. |
| **Red edge** | The most expensive station. |
| **Faded label** | Station out of stock for this fuel. |
| **★** | One of your favourite stations. |
| **House** | The zone centre (not for a mobile zone or several zones). |
| **Station bubble** (on tap) | Name, town, distance, price per litre, full-tank cost if a tank is set, price freshness, **Details** (back to the list with the station's details expanded) and **Directions** (Google Maps) buttons. |
| **+ / −** | Zoom; the map fits the stations by itself and keeps your framing as long as the list doesn't change. The mouse wheel doesn't zoom, so page scrolling isn't hijacked. |

The map shows every station of the ranking plus your favourites (or only your favourites with *favourites only*). In dark mode, the map is darkened to match the card. The map and the [Leaflet](https://leafletjs.com) library are loaded from the internet the first time the map is shown.

### Filtering by brand

Two levels, usable together:

- **Zone** (*Configure* → *Favourite stations and brands*): applies to the **sensors** and to every card of the zone. For a mobile zone, this is what gives you “the cheapest station of my brands, wherever I am”.
- **Card** (editor → **Brands** section): applies to that card only. The card filter replaces the zone one (it can show a brand the zone leaves out). The list offers the brands present in your zones, most common first, with their number of stations.

| Element | What it is for |
|---|---|
| **🔽 “E.Leclerc, Intermarché” badge** under the title (full view) | Reminds you a filter is active; above two brands it reads “3 brands”. Hover it for the full list. |
| **🔽 2 badge** next to the title (compact view) | Same thing, short version: the number of selected brands. |
| **“Cheapest of your brands”** | Replaces “Cheapest in the zone” above the cheapest station when a filter is active. |
| **“5 stations”** in the header | Number of stations compared, after filtering. |
| **Ranking and differences** | Computed on the selected brands only (rank, bar, difference to the first, average). |
| **Favourite outside the filter** | Still shown under *Your stations*, with a “–” rank since it is not in the ranking. |
| **Chart and 7-day trend** | Stay those of the whole zone (history is not kept per brand). |

Variants of the same network are grouped under one name: TotalEnergies (Total, Total Access, Elf, Elan), E.Leclerc, Intermarché, Système U (Super U, Hyper U, U Express…), Carrefour (Market, Contact…), Auchan, Casino, Esso, BP, Shell, Avia, Eni / Agip, Dyneff, Cora, Match, Lidl, Netto, AD, Vito, Alvéa. Other brands appear as OpenStreetMap names them.

### Full-tank cost

In the editor, **Full tank and tanks** section, enter the size of your tanks (in litres) for the fuels you want. A fuel without a tank keeps the per-litre display.

| Element | What it is for |
|---|---|
| **“full tank 55 L · €112.15”** under the cheapest station's price | What a full tank costs at that price. |
| **Grey amount** under a station's price in the ranking or table | Full-tank cost at that station. |
| **Red amount “+€3.85”** | What you pay extra for a full tank compared with the reference station (the cheapest, or the first in the list). |
| **“−€3.79 vs avg” chip** | Difference between the cheapest full tank and the zone's average price. |
| **“full tank 55 L · €112.48”** in a station's details | Full-tank cost for each of its fuels. |
| **“Price · tank” header** (compact view) | Reminds you that the price's second line is the full tank. |

With **Full-tank cost only** (`tank_display: tank_only`), the full-tank amount becomes the main price and the price per litre moves below it in small type. **Price per litre only** (`per_liter`) turns the calculation off without clearing your tanks.

### Options

| Option | YAML | Default | Description |
|---|---|---|---|
| Language | `language` | the profile's | `fr`, `en`, `de`, `es`, `it`, `nl`, `pt`, `pl`. |
| Zones | `entry_ids` | first zone | One or more zones; several zones are combined in the same card (ranking and best price over all). The old `entry_id` is still accepted. |
| Station sort | `sort` | `default` | `default` (ranking then favourites), `price` (lowest first, favourites and outside zone included), `distance`, `updated` (most recent update) or `name`. In the compact view, clicking the *Station* / *Price* / *Upd.* headers also sorts on the fly. |
| Tap on a station | `station_click` | `details` (full) / `maps` (compact) | `details`, `maps` (Google Maps directions) or `none` (read-only, no link). |
| Layout | `layout` | `full` | `full`, `compact` or `map` (station map only). |
| Appearance | `theme` | `auto` | `auto` (follows Home Assistant's light / dark mode), `dark`, `light`, `theme` (your theme's card colours, background, blur, border and shadow) or `glass` (translucent, blurred background). |
| Title | `title` | “Fuel *zone*” / “Stations *zone*” | Custom title. |
| Default fuel | `fuel` | first tracked | `gazole`, `e10`, `sp98`, `sp95`, `e85`, `gplc`. |
| Tabs | `fuels` | all | List of fuels offered in the card. |
| Rows | `rows` | `6` | Number of stations in the ranking. |
| Curve | `show_chart` | `true` | Shows the trend (full view). |
| Values on the curve | `chart_values` | `true` | Extreme prices, the day's values and a day's details on hover. `false`: curve only. |
| Favourites | `show_favorites` | `true` | Adds your favourites outside the top. |
| Favourites only | `favorites_only` | `false` | Compact view (and map) limited to your favourites. |
| Map button | `show_map` | `true` | Shows the List / Map buttons (full and compact views). |
| Initial view | `default_view` | `list` | `list` (ranking / table) or `map` (station map). |
| Map background | `map_tiles` | OpenStreetMap | Leaflet tile URL (`https://…/{z}/{x}/{y}.png`) to use another provider. The background is then not darkened in dark mode. |
| Map background credit | `map_attribution` | — | Text (HTML allowed) shown at the bottom of the map with `map_tiles`, for example the provider's copyright. |
| Map height | `map_height` | `280` (`360` with the Map layout) | Map height in pixels (160 to 900). |
| Tanks | `tank_sizes` | — | Size per fuel, in litres: `{ gazole: 55, e10: 45 }`. Turns on the full-tank cost. |
| Price display | `tank_display` | `both` | `both` (per litre and full tank), `tank_only` (full tank only) or `per_liter` (per litre only). |
| € difference compared with | `tank_delta_ref` | `best` | `best` (cheapest station) or `first` (first station in the list, according to the sort). |
| Brands shown | `brands` | all (or the zone's) | List of brand keys: `totalenergies`, `leclerc`, `intermarche`, `systeme_u`, `carrefour`, `auchan`, `casino`, `esso`, `bp`, `shell`, `avia`, `agip`… (unknown brand: its name in lower case, spaces replaced by `_`). The card's ranking, best price and average are recomputed on these brands. |
| No brand | `include_unbranded` | `true` | With `brands`, also keeps stations whose brand is unknown. |

```yaml
# Full view, diesel by default, 8 stations
type: custom:holm-fuel-card
fuel: gazole
rows: 8

# Compact view limited to my stations, E10 and SP98 tabs
type: custom:holm-fuel-card
layout: compact
favorites_only: true
fuels: [e10, sp98]
title: My stations

# Two zones combined, read-only
type: custom:holm-fuel-card
entry_ids: [abc123, def456]
station_click: none

# Full-tank cost: 55 L of diesel, 45 L of E10, differences compared with the nearest station
type: custom:holm-fuel-card
tank_sizes:
  gazole: 55
  e10: 45
sort: distance
tank_delta_ref: first

# Only E.Leclerc and Intermarché, without stations of unknown brand
type: custom:holm-fuel-card
brands: [leclerc, intermarche]
include_unbranded: false

# Station map only
type: custom:holm-fuel-card
layout: map
map_height: 400
```

---

### Card background and card_mod

The **Appearance** option (`theme`) sets the card background:

| Appearance | Background |
|---|---|
| **Automatic** (`auto`) | Dark or light, following Home Assistant's mode. |
| **Dark** (`dark`) | Night-blue gradient, border in the fuel colour. |
| **Light** (`light`) | White gradient, dark text. |
| **My theme colours** (`theme`) | Exactly like your theme's other cards: `ha-card-background`, `ha-card-backdrop-filter` (blur), `ha-card-border-width` / `ha-card-border-color`, `ha-card-box-shadow`, `ha-card-border-radius`, `primary-text-color` / `secondary-text-color` text. A "glass" theme makes the card translucent. |
| **Glass** (`glass`) | Translucent dark background blurring what's behind, for a *glassmorphism* look without a special theme. |

**card_mod**: with Automatic, Dark and My theme colours, a `card_mod` style (or a card-mod theme's) on `ha-card` **wins over the card's own**, without `!important`:

```yaml
type: custom:holm-fuel-card
theme: theme
card_mod:
  style: |
    ha-card {
      background: rgba(15, 25, 35, .35);
      backdrop-filter: blur(14px);
    }
```

To change just one detail, whatever the appearance (Light and Glass included), use the card's variables:

| Variable | Purpose |
|---|---|
| `--holm-fuel-background` | Card background |
| `--holm-fuel-backdrop-filter` | Background blur (e.g. `blur(12px)`) |
| `--holm-fuel-border` | Border (e.g. `1px solid rgba(255,255,255,.2)`) |
| `--holm-fuel-box-shadow` | Shadow |

```yaml
card_mod:
  style: |
    ha-card { --holm-fuel-background: rgba(0, 0, 0, .25); }
```

These variables can also be set in your theme. The Light and Glass appearances, chosen on purpose, keep their background even if your card-mod theme changes other cards'.

## Automation examples

**Alert when diesel drops below a threshold**

```yaml
alias: Cheap diesel
triggers:
  - trigger: numeric_state
    entity_id: sensor.carburant_maison_meilleur_prix_gazole
    below: 1.70
actions:
  - action: notify.mobile_app_my_phone
    data:
      title: "⛽ Diesel at {{ states('sensor.carburant_maison_meilleur_prix_gazole') }} €"
      message: >
        {{ state_attr('sensor.carburant_maison_meilleur_prix_gazole', 'station') }}
        ({{ state_attr('sensor.carburant_maison_meilleur_prix_gazole', 'city') }},
        {{ state_attr('sensor.carburant_maison_meilleur_prix_gazole', 'distance_km') }} km)
```

**Notify when the cheapest station changes**

```yaml
alias: New cheapest station (E10)
triggers:
  - trigger: state
    entity_id: sensor.carburant_maison_meilleur_prix_e10
    attribute: station_id
actions:
  - action: notify.mobile_app_my_phone
    data:
      message: >
        The cheapest E10 is now {{ state_attr(trigger.entity_id, 'station') }}
        at {{ states(trigger.entity_id) }} €.
```

**Sharp rise over 7 days**

```yaml
alias: SP98 rising
triggers:
  - trigger: template
    value_template: "{{ (state_attr('sensor.carburant_maison_meilleur_prix_sp98', 'trend_7d') or 0) > 0.05 }}"
actions:
  - action: notify.mobile_app_my_phone
    data:
      message: "SP98 went up more than 5 cents in a week: fill up soon."
```

**Friday reminder: where to fill up?**

```yaml
alias: Weekend fill-up
triggers:
  - trigger: time
    at: "17:00:00"
conditions:
  - condition: time
    weekday: [fri]
actions:
  - action: notify.mobile_app_my_phone
    data:
      message: >
        {% set s = 'sensor.carburant_maison_meilleur_prix_e10' %}
        Top E10: {% for t in state_attr(s, 'top')[:3] %}{{ t.name }} {{ t.price }} €{{ ', ' if not loop.last }}{% endfor %}
```

---

## Template examples

```jinja
{# Savings on a 50 L fill-up at the cheapest station rather than my favourite #}
{{ ((states('sensor.templeuve_distribution_e10') | float - states('sensor.carburant_maison_meilleur_prix_e10') | float) * 50) | round(2) }} €

{# Best diesel price at E.Leclerc in the zone (by_brand attribute) #}
{{ state_attr('sensor.carburant_maison_meilleur_prix_gazole', 'by_brand')['E.Leclerc'].price }} €

{# Rank of my station #}
{{ state_attr('sensor.templeuve_distribution_e10', 'rank') }} / {{ state_attr('sensor.templeuve_distribution_e10', 'stations_count') }}
```

---

## WebSocket API

The card uses the `carburant_holm/data` command, available for your own cards / scripts:

```json
{ "type": "carburant_holm/data", "entry_id": "optional", "history_days": 60 }
```

Response: `version` and `zones[]` with, for each zone, `entry_id`, `title`, `zone`, `center`, `radius`, `fuels`, `favorites`, `brands` and `include_unbranded` (zone brand filter), `max_age_days`, `updated`, `stations[]` (id, name, brand, `brand_key` and `brand_label` (grouped network), logo, address, coordinates, distance, fuels with price / date / rank / shortage, services, 24/7 pay at pump), `stats` (per fuel: best, average, max, ranking, trends), `history` (per fuel: `date`, `min`, `avg`), `favorites_history` and `stations_history` (per station then per fuel: `date`, `price`).

---

## How are prices computed?

- **Source**: Opendatasoft API of the instant feed v2 (updated continuously by the stations). Geographic query `distance(geom, POINT, radius)` + favourite stations by ID.
- **Best price**: the lowest among the stations **in the zone** whose price is less than *N* days old; on a tie, the nearest wins.
- **Average / max**: over the same recent prices.
- **History**: one value per day (the day's last reading) kept **120 days** in Home Assistant's storage.
- **Trend**: difference in the best price between today and 1 / 7 days ago.
- **Names, brands & logos**: the official feed doesn't provide them. The integration reads them from **OpenStreetMap** (`amenity=fuel` stations, linked to the feed by the `ref:FR:prix-carburants` tag, otherwise by proximity within 150 m) and fetches the brand logo via **Wikidata / Wikimedia Commons**. Everything is cached (stations re-read weekly, logos monthly). Otherwise: “*Brand* *town*” or “Station *town*”, and initials instead of the logo.

---

## FAQ / troubleshooting

| Symptom | Solution |
|---|---|
| *“Config flow could not be loaded”* | Restart Home Assistant after installing; check the logs (`custom_components.carburant_holm`). |
| The station map shows “Access blocked” | OpenStreetMap refuses map tiles requested without the site's address. Since 1.8.1 the card always sends it; after updating, refresh the browser (Ctrl+F5), and clear the companion app cache if needed. An ad blocker or “anti-tracking” extension that strips the Referer header can also cause this message: allow `tile.openstreetmap.org`, or pick another background with `map_tiles`. |
| *“Custom element doesn't exist: holm-fuel-card”* | The browser hasn't loaded the card. Check in *Settings → Devices & services* that Carburant HOLM is loaded, then refresh (Ctrl+F5). In YAML mode, the `/carburant_holm/holm-fuel-card.js` resource is added automatically; if you declared it yourself with another address, remove it. |
| The station map draws over the navigation bar | Fixed in 1.8.2 ([#20](https://github.com/kaaribou/carburant-holm/issues/20)): update and refresh (Ctrl+F5). |
| The curve says “the history builds up” | Normal for the first days: 1 point per day. The 1-day trend appears the next day, the 7-day one after a week. |
| A station has no name / logo | It isn't (or is badly) entered in OpenStreetMap: add its name, brand (`brand`, `brand:wikidata`) and the `ref:FR:prix-carburants` tag = station ID. The fix shows at the weekly refresh. |
| A price looks old | See the `updated` attribute / the *Upd.* column; lower the max age in the options to exclude it from the ranking. |
| The zone map shows “API KEY REQUIRED” | A Home Assistant issue (the CARTO map tile provider now requires a key), fixed in Home Assistant versions released **after 2026.8.3**: update Home Assistant. |
| The wizard spins for a long time then “Unknown error” | Fixed in 1.3.3: update the integration from HACS. |
| Unreadable text (black on dark background) with a light theme | Fixed in 1.3.4: the card adapts to light / dark mode. You can also force the **Appearance** option (`theme`) to Light, Dark, “My theme colours” or Glass. |
| The card stays opaque with my transparent theme / card_mod has no effect on the background | Fixed in 1.6.1: choose **My theme colours** (or Glass), and see [Card background and card_mod](#card-background-and-card_mod). |
| The card doesn't refresh after an update | Reload the page without cache (Ctrl + F5) or clear the frontend cache in the mobile app. |
| Too many / not enough stations | Adjust the radius (options). Beyond 400 stations, only the first 400 are loaded. |
| Adding a station outside the zone | Options → favourites → type its town or postcode in the search box, submit, tick it (1.4.0). |
| Two stations have the same name | Their address is shown since 1.4.0. |
| A station has the wrong brand (or none) | The brand comes from OpenStreetMap (`brand` tag, otherwise `operator`). Fix it on [openstreetmap.org](https://www.openstreetmap.org): it is picked up at the weekly refresh. Meanwhile, the *Include stations with no identified brand* option keeps unbranded stations in the ranking. |
| The mobile zone doesn't move | Check that the person / device has a GPS position (`latitude` / `longitude` attributes): the companion app needs location enabled. At home without GPS, the home is used as the centre. |
| Show Home and Work in the same card | Card editor → *Zones*: tick both (1.4.0). |
| The station map stays on “Loading the map…” or shows “Map unavailable” | The map and Leaflet come from the internet (openstreetmap.org, cdn.jsdelivr.net): check internet access on the device showing the dashboard, or a content blocker. |
| The station map shows “Access blocked” or “App is not following the usage policy” | Fixed in 1.7.1: update, restart Home Assistant and reload the page (Ctrl + F5). If your browser blocks sending any address to other sites, choose another background with `map_tiles`. |
| See a station's history in the compact view | Tap its **price** (1.7.0). |

Detailed log:

```yaml
logger:
  logs:
    custom_components.carburant_holm: debug
```

---

## Credits & licence

- Data: French **Ministry of the Economy** — *Prix des carburants en France, flux instantané v2* — Licence Ouverte / Etalab 2.0.
- Towns: **geo.api.gouv.fr**.
- Station names and brands: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (ODbL).
- Logos: [Wikidata](https://www.wikidata.org) / [Wikimedia Commons](https://commons.wikimedia.org) (logos remain the property of their brands).
- Station map: [Leaflet](https://leafletjs.com) library (BSD-2), map tiles © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.

---

## Say thanks?

Like the integration? You can buy me a beer 🍺

[![Buy me a beer](https://img.shields.io/badge/Buy_me_a_beer-PayPal-0070ba?logo=paypal&logoColor=white)](https://paypal.me/kaaribou)

---

## License

Code: **MIT** license — © kaaribou. See the [CHANGELOG](CHANGELOG.md) (in French).

Part of **HOLM — Home Orchestration & Living Management**: smart management and orchestration of the home.

Other projects: [Volets HOLM](https://github.com/kaaribou/volets-holm) · [Climat HOLM](https://github.com/kaaribou/climat-holm) · [Commandes à la maison HOLM](https://github.com/kaaribou/commandes-holm) · [HOLM LaMetric](https://github.com/kaaribou/lametric-holm) · [HOLM My Menu](https://github.com/kaaribou/holm-mymenu) · [HOLM Lektrico](https://github.com/kaaribou/lektrico-holm) · [HOLM GitHub](https://github.com/kaaribou/github-holm) · [HOLM Cars](https://github.com/kaaribou/holm-cars) · [HOLM HP/HC](https://github.com/kaaribou/holm-tarif) · [HOLM Navbar Card](https://github.com/kaaribou/holm-navbar-card) · [HOLM Climate Card](https://github.com/kaaribou/climate-card-holm) · [HOLM Music Card](https://github.com/kaaribou/holm-music-card) · [HOLM Sentinel Card](https://github.com/kaaribou/holm-sentinel-card) · [HOLM Security Card](https://github.com/kaaribou/holm-security-card) · [HOLM Recordings Card](https://github.com/kaaribou/holm-recordings-card) · [HOLM Covers Card](https://github.com/kaaribou/holm-covers-card) · [HOLM Runtime Card](https://github.com/kaaribou/holm-runtime-card) · [HOLM Power Flow Card](https://github.com/kaaribou/holm-power-flow-card) · [HOLM Energy Cards](https://github.com/kaaribou/holm-energy-cards) · [HOLM Radiator Card](https://github.com/kaaribou/holm-radiator-card) · [HOLM Floor Card](https://github.com/kaaribou/holm-floor-card) · [HOLM Ecojoko Card](https://github.com/kaaribou/holm-ecojoko-card) · [HOLM Smoke Card](https://github.com/kaaribou/holm-smoke-card) · [HOLM Family Card](https://github.com/kaaribou/holm-family-card) · [HOLM Live Power Card](https://github.com/kaaribou/holm-live-power-card) · [HOLM Solar Optimizer Card](https://github.com/kaaribou/holm-solar-optimizer-card) · [HOLM Govee Light Card](https://github.com/kaaribou/holm-govee-light-card) · [HOLM Leapmotor Card](https://github.com/kaaribou/holm-leapmotor-card). · [HOLM Bins](https://github.com/kaaribou/holm-bins) · [HOLM FX](https://github.com/kaaribou/holm-fx-card) · [HOLM Theme Editor](https://github.com/kaaribou/holm-theme)
