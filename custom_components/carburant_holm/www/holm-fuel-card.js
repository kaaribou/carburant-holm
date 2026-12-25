/* HOLM Fuel Card — carte de l'intégration Carburant HOLM
 * Meilleur prix de la zone, tendance, classement des stations, favorites,
 * détails station (autres carburants, services, itinéraire).
 * Données : websocket carburant_holm/data (aucune entité à configurer).
 */
(() => {
  // ---- HOLM i18n : textes écrits en français, traduits à l'affichage (en, de, es, it, nl, pt, pl) ----
  // Langue : option `language` de la carte, sinon celle du profil Home Assistant ; anglais si la langue n'est pas traduite.
  const HOLM_LANGS = ["en", "de", "es", "it", "nl", "pt", "pl"];
  const LANG_NAMES = { fr: "Français", en: "English", de: "Deutsch", es: "Español", it: "Italiano", nl: "Nederlands", pt: "Português", pl: "Polski" };
  const LOCALES = { fr: "fr-FR", en: "en-GB", de: "de-DE", es: "es-ES", it: "it-IT", nl: "nl-NL", pt: "pt-PT", pl: "pl-PL" };
  const I18N = {
    "Automatique (profil)": ["Automatic (profile)", "Automatisch (Profil)", "Automático (perfil)", "Automatica (profilo)", "Automatisch (profiel)", "Automático (perfil)", "Automatycznie (profil)"],
    "Langue": ["Language", "Sprache", "Idioma", "Lingua", "Taal", "Idioma", "Język"],
    "Titre": ["Title", "Titel", "Título", "Titolo", "Titel", "Título", "Tytuł"],
    "Titre (optionnel)": ["Title (optional)", "Titel (optional)", "Título (opcional)", "Titolo (facoltativo)", "Titel (optioneel)", "Título (opcional)", "Tytuł (opcjonalnie)"],
    "Nom": ["Name", "Name", "Nombre", "Nome", "Naam", "Nome", "Nazwa"],
    "Nom affiché": ["Display name", "Anzeigename", "Nombre mostrado", "Nome visualizzato", "Weergavenaam", "Nome apresentado", "Wyświetlana nazwa"],
    "Icône": ["Icon", "Symbol", "Icono", "Icona", "Pictogram", "Ícone", "Ikona"],
    "Couleur": ["Colour", "Farbe", "Color", "Colore", "Kleur", "Cor", "Kolor"],
    "Couleurs": ["Colours", "Farben", "Colores", "Colori", "Kleuren", "Cores", "Kolory"],
    "Entité": ["Entity", "Entität", "Entidad", "Entità", "Entiteit", "Entidade", "Encja"],
    "Entités": ["Entities", "Entitäten", "Entidades", "Entità", "Entiteiten", "Entidades", "Encje"],
    "Chargement…": ["Loading…", "Wird geladen…", "Cargando…", "Caricamento…", "Laden…", "A carregar…", "Ładowanie…"],
    "Erreur": ["Error", "Fehler", "Error", "Errore", "Fout", "Erro", "Błąd"],
    "Fermer": ["Close", "Schließen", "Cerrar", "Chiudi", "Sluiten", "Fechar", "Zamknij"],
    "Annuler": ["Cancel", "Abbrechen", "Cancelar", "Annulla", "Annuleren", "Cancelar", "Anuluj"],
    "Enregistrer": ["Save", "Speichern", "Guardar", "Salva", "Opslaan", "Guardar", "Zapisz"],
    "Supprimer": ["Delete", "Löschen", "Eliminar", "Elimina", "Verwijderen", "Eliminar", "Usuń"],
    "Ajouter": ["Add", "Hinzufügen", "Añadir", "Aggiungi", "Toevoegen", "Adicionar", "Dodaj"],
    "Monter": ["Move up", "Nach oben", "Subir", "Sposta su", "Omhoog", "Mover para cima", "W górę"],
    "Descendre": ["Move down", "Nach unten", "Bajar", "Sposta giù", "Omlaag", "Mover para baixo", "W dół"],
    "Afficher le cadre de la carte": ["Show the card frame", "Kartenrahmen anzeigen", "Mostrar el marco de la tarjeta", "Mostra la cornice della scheda", "Kaartkader tonen", "Mostrar a moldura do cartão", "Pokaż ramkę karty"],
    "Indisponible": ["Unavailable", "Nicht verfügbar", "No disponible", "Non disponibile", "Niet beschikbaar", "Indisponível", "Niedostępne"],
    "Aujourd'hui": ["Today", "Heute", "Hoy", "Oggi", "Vandaag", "Hoje", "Dziś"],
    "Hier": ["Yesterday", "Gestern", "Ayer", "Ieri", "Gisteren", "Ontem", "Wczoraj"],
    "Demain": ["Tomorrow", "Morgen", "Mañana", "Domani", "Morgen", "Amanhã", "Jutro"],
    "Batterie": ["Battery", "Batterie", "Batería", "Batteria", "Batterij", "Bateria", "Bateria"],
    "Aucune donnée sur cette période.": ["No data for this period.", "Keine Daten für diesen Zeitraum.", "No hay datos en este periodo.", "Nessun dato per questo periodo.", "Geen gegevens voor deze periode.", "Sem dados neste período.", "Brak danych w tym okresie."],
    "à l'instant": ["just now", "gerade eben", "ahora mismo", "proprio ora", "zojuist", "agora mesmo", "przed chwilą"],
    "il y a {n} min": ["{n} min ago", "vor {n} Min.", "hace {n} min", "{n} min fa", "{n} min geleden", "há {n} min", "{n} min temu"],
    "il y a {n} h": ["{n} h ago", "vor {n} Std.", "hace {n} h", "{n} h fa", "{n} u geleden", "há {n} h", "{n} godz. temu"],
    "il y a {n} j": ["{n} d ago", "vor {n} T.", "hace {n} d", "{n} g fa", "{n} d geleden", "há {n} d", "{n} dni temu"],
    "aujourd'hui {t}": ["today {t}", "heute {t}", "hoy {t}", "oggi {t}", "vandaag {t}", "hoje {t}", "dziś {t}"],
    "hier": ["yesterday", "gestern", "ayer", "ieri", "gisteren", "ontem", "wczoraj"],
    "hier {t}": ["yesterday {t}", "gestern {t}", "ayer {t}", "ieri {t}", "gisteren {t}", "ontem {t}", "wczoraj {t}"],
    "Aucune zone configurée : ajoute l'intégration Carburant HOLM.": ["No zone set up: add the Carburant HOLM integration.", "Keine Zone eingerichtet: Fügen Sie die Integration Carburant HOLM hinzu.", "Ninguna zona configurada: añade la integración Carburant HOLM.", "Nessuna zona configurata: aggiungi l'integrazione Carburant HOLM.", "Geen zone ingesteld: voeg de integratie Carburant HOLM toe.", "Nenhuma zona configurada: adicione a integração Carburant HOLM.", "Brak skonfigurowanej strefy: dodaj integrację Carburant HOLM."],
    "Intégration Carburant HOLM introuvable ou indisponible.": ["Carburant HOLM integration not found or unavailable.", "Integration Carburant HOLM nicht gefunden oder nicht verfügbar.", "Integración Carburant HOLM no encontrada o no disponible.", "Integrazione Carburant HOLM non trovata o non disponibile.", "Integratie Carburant HOLM niet gevonden of niet beschikbaar.", "Integração Carburant HOLM não encontrada ou indisponível.", "Integracja Carburant HOLM nie znaleziona lub niedostępna."],
    "Chargement des prix…": ["Loading prices…", "Preise werden geladen…", "Cargando precios…", "Caricamento dei prezzi…", "Prijzen laden…", "A carregar os preços…", "Ładowanie cen…"],
    "Aucun prix récent pour ce carburant dans la zone.": ["No recent price for this fuel in the zone.", "Kein aktueller Preis für diesen Kraftstoff in der Zone.", "Ningún precio reciente para este carburante en la zona.", "Nessun prezzo recente per questo carburante nella zona.", "Geen recente prijs voor deze brandstof in de zone.", "Nenhum preço recente para este combustível na zona.", "Brak aktualnej ceny tego paliwa w strefie."],
    "Moins cher à proximité": ["Cheapest nearby", "Am günstigsten in der Nähe", "Más barato cerca", "Più economico nei dintorni", "Goedkoopst in de buurt", "Mais barato por perto", "Najtaniej w pobliżu"],
    "Moins cher de vos zones": ["Cheapest of your zones", "Am günstigsten in Ihren Zonen", "Más barato de tus zonas", "Più economico delle tue zone", "Goedkoopst van je zones", "Mais barato das suas zonas", "Najtaniej w Twoich strefach"],
    "Moins cher de la zone": ["Cheapest in the zone", "Am günstigsten in der Zone", "Más barato de la zona", "Più economico della zona", "Goedkoopst in de zone", "Mais barato da zona", "Najtaniej w strefie"],
    "{c} / 7 j": ["{c} / 7 d", "{c} / 7 T", "{c} / 7 d", "{c} / 7 g", "{c} / 7 d", "{c} / 7 d", "{c} / 7 d"],
    "{c} vs moy.": ["{c} vs avg", "{c} vs. Ø", "{c} vs media", "{c} vs media", "{c} vs gem.", "{c} vs média", "{c} vs śr."],
    "Itinéraire": ["Directions", "Route", "Ruta", "Percorso", "Route", "Itinerário", "Trasa"],
    "Tes stations": ["Your stations", "Ihre Tankstellen", "Tus estaciones", "I tuoi distributori", "Je tankstations", "Os seus postos", "Twoje stacje"],
    "Carburant {z}": ["Fuel {z}", "Kraftstoff {z}", "Carburante {z}", "Carburante {z}", "Brandstof {z}", "Combustível {z}", "Paliwo {z}"],
    "autour de {n}": ["around {n}", "rund um {n}", "alrededor de {n}", "intorno a {n}", "rond {n}", "à volta de {n}", "wokół {n}"],
    "{n} stations": ["{n} stations", "{n} Tankstellen", "{n} estaciones", "{n} distributori", "{n} tankstations", "{n} postos", "{n} stacji"],
    "{n} zones": ["{n} zones", "{n} Zonen", "{n} zonas", "{n} zone", "{n} zones", "{n} zonas", "{n} stref"],
    "Actualiser": ["Refresh", "Aktualisieren", "Actualizar", "Aggiorna", "Vernieuwen", "Atualizar", "Odśwież"],
    "Stations · {s}": ["Stations · {s}", "Tankstellen · {s}", "Estaciones · {s}", "Distributori · {s}", "Tankstations · {s}", "Postos · {s}", "Stacje · {s}"],
    "par prix": ["by price", "nach Preis", "por precio", "per prezzo", "op prijs", "por preço", "wg ceny"],
    "par distance": ["by distance", "nach Entfernung", "por distancia", "per distanza", "op afstand", "por distância", "wg odległości"],
    "par mise à jour": ["by update", "nach Aktualisierung", "por actualización", "per aggiornamento", "op update", "por atualização", "wg aktualizacji"],
    "par nom": ["by name", "nach Name", "por nombre", "per nome", "op naam", "por nome", "wg nazwy"],
    "Classement": ["Ranking", "Rangliste", "Clasificación", "Classifica", "Ranglijst", "Classificação", "Ranking"],
    "Aucune station.": ["No stations.", "Keine Tankstelle.", "Ninguna estación.", "Nessun distributore.", "Geen tankstations.", "Nenhum posto.", "Brak stacji."],
    " · hors zone": [" · outside zone", " · außerhalb der Zone", " · fuera de zona", " · fuori zona", " · buiten zone", " · fora da zona", " · poza strefą"],
    "Rupture": ["Out of stock", "Ausverkauft", "Agotado", "Esaurito", "Uitverkocht", "Esgotado", "Brak"],
    "rupture": ["out of stock", "ausverkauft", "agotado", "esaurito", "uitverkocht", "esgotado", "brak"],
    "J+": ["D+", "T+", "D+", "G+", "D+", "D+", "D+"],
    "Stations {z}": ["Stations {z}", "Tankstellen {z}", "Estaciones {z}", "Distributori {z}", "Tankstations {z}", "Postos {z}", "Stacje {z}"],
    "Station": ["Station", "Tankstelle", "Estación", "Distributore", "Tankstation", "Posto", "Stacja"],
    "Prix": ["Price", "Preis", "Precio", "Prezzo", "Prijs", "Preço", "Cena"],
    "MàJ": ["Upd.", "Akt.", "Act.", "Agg.", "Bijg.", "Atual.", "Akt."],
    "Trier": ["Sort", "Sortieren", "Ordenar", "Ordina", "Sorteren", "Ordenar", "Sortuj"],
    "cette station": ["this station", "diese Tankstelle", "esta estación", "questo distributore", "dit tankstation", "este posto", "ta stacja"],
    "meilleur": ["best", "bester", "mejor", "migliore", "beste", "melhor", "najlepsza"],
    "moyenne": ["average", "Durchschnitt", "media", "media", "gemiddeld", "média", "średnia"],
    "Automate 24 h/24": ["24/7 pay at pump", "24-h-Automat", "Autoservicio 24 h", "Self 24 h/24", "24/7 betaalautomaat", "Automático 24 h", "Automat 24 h/dobę"],
    "L'historique se construit jour après jour (tendance dès demain).": ["The history builds up day by day (trend from tomorrow).", "Der Verlauf baut sich Tag für Tag auf (Trend ab morgen).", "El historial se construye día a día (tendencia a partir de mañana).", "Lo storico si costruisce giorno dopo giorno (tendenza da domani).", "De geschiedenis bouwt zich dag na dag op (trend vanaf morgen).", "O histórico constrói-se dia após dia (tendência a partir de amanhã).", "Historia buduje się dzień po dniu (trend od jutra)."],
    "L'historique de cette station se construit jour après jour.": ["This station's history builds up day by day.", "Der Verlauf dieser Tankstelle baut sich Tag für Tag auf.", "El historial de esta estación se construye día a día.", "Lo storico di questo distributore si costruisce giorno dopo giorno.", "De geschiedenis van dit tankstation bouwt zich dag na dag op.", "O histórico deste posto constrói-se dia após dia.", "Historia tej stacji buduje się dzień po dniu."],
    " (mobile)": [" (mobile)", " (mobil)", " (móvil)", " (mobile)", " (mobiel)", " (móvel)", " (ruchoma)"],
    "Complète (meilleur prix, tendance, classement)": ["Full (best price, trend, ranking)", "Vollständig (bester Preis, Trend, Rangliste)", "Completa (mejor precio, tendencia, clasificación)", "Completa (miglior prezzo, tendenza, classifica)", "Volledig (beste prijs, trend, ranglijst)", "Completa (melhor preço, tendência, classificação)", "Pełna (najlepsza cena, trend, ranking)"],
    "Compacte (tableau des stations)": ["Compact (station table)", "Kompakt (Tankstellentabelle)", "Compacta (tabla de estaciones)", "Compatta (tabella dei distributori)", "Compact (tabel met tankstations)", "Compacta (tabela de postos)", "Kompaktowa (tabela stacji)"],
    "Automatique (suit le mode clair / sombre)": ["Automatic (follows light / dark mode)", "Automatisch (folgt hellem / dunklem Modus)", "Automático (sigue el modo claro / oscuro)", "Automatico (segue la modalità chiara / scura)", "Automatisch (volgt lichte / donkere modus)", "Automático (segue o modo claro / escuro)", "Automatycznie (zgodnie z trybem jasnym / ciemnym)"],
    "Sombre": ["Dark", "Dunkel", "Oscuro", "Scuro", "Donker", "Escuro", "Ciemny"],
    "Clair": ["Light", "Hell", "Claro", "Chiaro", "Licht", "Claro", "Jasny"],
    "Verre (fond transparent et flou)": ["Glass (transparent, blurred background)", "Glas (transparenter, unscharfer Hintergrund)", "Vidrio (fondo transparente y desenfocado)", "Vetro (sfondo trasparente e sfocato)", "Glas (transparante, vervaagde achtergrond)", "Vidro (fundo transparente e desfocado)", "Szkło (przezroczyste, rozmyte tło)"],
    "Couleurs de mon thème Home Assistant": ["My Home Assistant theme colours", "Farben meines Home-Assistant-Themes", "Colores de mi tema de Home Assistant", "Colori del mio tema Home Assistant", "Kleuren van mijn Home Assistant-thema", "Cores do meu tema do Home Assistant", "Kolory mojego motywu Home Assistant"],
    "Classement, puis mes favorites (par défaut)": ["Ranking, then my favourites (default)", "Rangliste, dann meine Favoriten (Standard)", "Clasificación y luego mis favoritas (predeterminado)", "Classifica, poi i miei preferiti (predefinito)", "Ranglijst, daarna mijn favorieten (standaard)", "Classificação, depois os meus favoritos (padrão)", "Ranking, potem moje ulubione (domyślnie)"],
    "Prix le plus bas d'abord (tout mélangé)": ["Lowest price first (all mixed)", "Niedrigster Preis zuerst (alles gemischt)", "Precio más bajo primero (todo mezclado)", "Prezzo più basso prima (tutto insieme)", "Laagste prijs eerst (alles door elkaar)", "Preço mais baixo primeiro (tudo misturado)", "Najniższa cena najpierw (wszystko razem)"],
    "Plus proche d'abord": ["Nearest first", "Nächste zuerst", "Más cercana primero", "Più vicino prima", "Dichtstbijzijnde eerst", "Mais próximo primeiro", "Najbliższe najpierw"],
    "Mise à jour la plus récente d'abord": ["Most recently updated first", "Zuletzt aktualisiert zuerst", "Actualización más reciente primero", "Aggiornamento più recente prima", "Meest recent bijgewerkt eerst", "Atualização mais recente primeiro", "Ostatnio aktualizowane najpierw"],
    "Nom (A → Z)": ["Name (A → Z)", "Name (A → Z)", "Nombre (A → Z)", "Nome (A → Z)", "Naam (A → Z)", "Nome (A → Z)", "Nazwa (A → Z)"],
    "Afficher le détail de la station": ["Show the station details", "Details der Tankstelle anzeigen", "Mostrar el detalle de la estación", "Mostra il dettaglio del distributore", "Details van het tankstation tonen", "Mostrar o detalhe do posto", "Pokaż szczegóły stacji"],
    "Ouvrir l'itinéraire (Google Maps)": ["Open directions (Google Maps)", "Route öffnen (Google Maps)", "Abrir la ruta (Google Maps)", "Apri il percorso (Google Maps)", "Route openen (Google Maps)", "Abrir o itinerário (Google Maps)", "Otwórz trasę (Google Maps)"],
    "Rien (lecture seule, aucun lien)": ["Nothing (read-only, no link)", "Nichts (nur lesen, kein Link)", "Nada (solo lectura, sin enlace)", "Niente (sola lettura, nessun link)", "Niets (alleen lezen, geen link)", "Nada (só leitura, sem ligação)", "Nic (tylko odczyt, bez linku)"],
    "Tri des stations": ["Station sort", "Sortierung der Tankstellen", "Orden de las estaciones", "Ordinamento dei distributori", "Sortering van tankstations", "Ordenação dos postos", "Sortowanie stacji"],
    "Zones (une ou plusieurs, réunies dans la carte)": ["Zones (one or more, combined in the card)", "Zonen (eine oder mehrere, in der Karte zusammengefasst)", "Zonas (una o varias, reunidas en la tarjeta)", "Zone (una o più, riunite nella scheda)", "Zones (één of meer, samen in de kaart)", "Zonas (uma ou várias, reunidas no cartão)", "Strefy (jedna lub kilka, połączone w karcie)"],
    "Clic sur une station": ["Tap on a station", "Tippen auf eine Tankstelle", "Clic en una estación", "Clic su un distributore", "Tik op een tankstation", "Clique num posto", "Kliknięcie stacji"],
    "Zone": ["Zone", "Zone", "Zona", "Zona", "Zone", "Zona", "Strefa"],
    "Carburant affiché par défaut": ["Fuel shown by default", "Standardmäßig angezeigter Kraftstoff", "Carburante mostrado por defecto", "Carburante mostrato per impostazione predefinita", "Standaard getoonde brandstof", "Combustível mostrado por defeito", "Domyślnie wyświetlane paliwo"],
    "Stations dans le classement": ["Stations in the ranking", "Tankstellen in der Rangliste", "Estaciones en la clasificación", "Distributori in classifica", "Tankstations in de ranglijst", "Postos na classificação", "Stacje w rankingu"],
    "Onglets carburants (vide = tous)": ["Fuel tabs (empty = all)", "Kraftstoff-Reiter (leer = alle)", "Pestañas de carburantes (vacío = todos)", "Schede carburanti (vuoto = tutti)", "Brandstoftabbladen (leeg = alle)", "Separadores de combustíveis (vazio = todos)", "Karty paliw (puste = wszystkie)"],
    "Courbe de tendance": ["Trend curve", "Trendkurve", "Curva de tendencia", "Curva di tendenza", "Trendcurve", "Curva de tendência", "Krzywa trendu"],
    "Valeurs sur la courbe": ["Values on the curve", "Werte auf der Kurve", "Valores en la curva", "Valori sulla curva", "Waarden op de curve", "Valores na curva", "Wartości na krzywej"],
    "Afficher mes favorites": ["Show my favourites", "Meine Favoriten anzeigen", "Mostrar mis favoritas", "Mostra i miei preferiti", "Mijn favorieten tonen", "Mostrar os meus favoritos", "Pokaż moje ulubione"],
    "Présentation": ["Layout", "Darstellung", "Presentación", "Presentazione", "Weergave", "Apresentação", "Układ"],
    "Apparence": ["Appearance", "Darstellung", "Apariencia", "Aspetto", "Weergave", "Aparência", "Wygląd"],
    "Compacte : uniquement mes favorites": ["Compact: my favourites only", "Kompakt: nur meine Favoriten", "Compacta: solo mis favoritas", "Compatta: solo i miei preferiti", "Compact: alleen mijn favorieten", "Compacta: só os meus favoritos", "Kompaktowa: tylko moje ulubione"],
    "HOLM Carburant": ["HOLM Fuel", "HOLM Kraftstoff", "HOLM Carburante", "HOLM Carburante", "HOLM Brandstof", "HOLM Combustível", "HOLM Paliwo"],
    "Prix des carburants autour de chez vous : meilleur prix, tendance, classement et favorites.": ["Fuel prices around you: best price, trend, ranking and favourites.", "Kraftstoffpreise in Ihrer Nähe: bester Preis, Trend, Rangliste und Favoriten.", "Precios de carburantes cerca de ti: mejor precio, tendencia, clasificación y favoritas.", "Prezzi dei carburanti vicino a te: miglior prezzo, tendenza, classifica e preferiti.", "Brandstofprijzen bij jou in de buurt: beste prijs, trend, ranglijst en favorieten.", "Preços dos combustíveis perto de si: melhor preço, tendência, classificação e favoritos.", "Ceny paliw w okolicy: najlepsza cena, trend, ranking i ulubione."],
    "Plein": ["Full tank", "Volltanken", "Depósito lleno", "Pieno", "Volle tank", "Depósito cheio", "Pełny bak"],
    "plein {v} L": ["full tank {v} L", "Tankfüllung {v} L", "depósito {v} L", "pieno {v} L", "volle tank {v} L", "depósito {v} L", "pełny bak {v} L"],
    "Plein ({v} L)": ["Full tank ({v} L)", "Tankfüllung ({v} L)", "Lleno ({v} L)", "Pieno ({v} L)", "Volle tank ({v} L)", "Cheio ({v} L)", "Pełny bak ({v} L)"],
    "Prix · plein": ["Price · tank", "Preis · Tank", "Precio · lleno", "Prezzo · pieno", "Prijs · tank", "Preço · cheio", "Cena · bak"],
    "{p} €/L": ["{p} €/L", "{p} €/L", "{p} €/L", "{p} €/L", "{p} €/L", "{p} €/L", "{p} €/L"],
    "Historique des prix": ["Price history", "Preisverlauf", "Historial de precios", "Storico dei prezzi", "Prijsgeschiedenis", "Histórico de preços", "Historia cen"],
    "Liste": ["List", "Liste", "Lista", "Elenco", "Lijst", "Lista", "Lista"],
    "Carte": ["Map", "Karte", "Mapa", "Mappa", "Kaart", "Mapa", "Mapa"],
    "Carte des stations": ["Station map", "Tankstellenkarte", "Mapa de estaciones", "Mappa dei distributori", "Kaart van tankstations", "Mapa dos postos", "Mapa stacji"],
    "Carte indisponible (pas d'accès à internet ?)": ["Map unavailable (no internet access?)", "Karte nicht verfügbar (kein Internetzugang?)", "Mapa no disponible (¿sin acceso a internet?)", "Mappa non disponibile (nessun accesso a internet?)", "Kaart niet beschikbaar (geen internettoegang?)", "Mapa indisponível (sem acesso à internet?)", "Mapa niedostępna (brak dostępu do internetu?)"],
    "Chargement de la carte…": ["Loading the map…", "Karte wird geladen…", "Cargando el mapa…", "Caricamento della mappa…", "Kaart laden…", "A carregar o mapa…", "Ładowanie mapy…"],
    "Aucune station localisée.": ["No station with a location.", "Keine Tankstelle mit Standort.", "Ninguna estación localizada.", "Nessun distributore localizzato.", "Geen tankstation met locatie.", "Nenhum posto localizado.", "Brak stacji z lokalizacją."],
    "Centre de la zone": ["Zone centre", "Zonenmitte", "Centro de la zona", "Centro della zona", "Midden van de zone", "Centro da zona", "Środek strefy"],
    "Détails": ["Details", "Details", "Detalles", "Dettagli", "Details", "Detalhes", "Szczegóły"],
    "Carte (stations sur une carte)": ["Map (stations on a map)", "Karte (Tankstellen auf einer Karte)", "Mapa (estaciones en un mapa)", "Mappa (distributori su una mappa)", "Kaart (tankstations op een kaart)", "Mapa (postos num mapa)", "Mapa (stacje na mapie)"],
    "Afficher le bouton Carte": ["Show the Map button", "Karten-Schaltfläche anzeigen", "Mostrar el botón Mapa", "Mostra il pulsante Mappa", "Kaartknop tonen", "Mostrar o botão Mapa", "Pokaż przycisk Mapa"],
    "Hauteur de la carte (px)": ["Map height (px)", "Kartenhöhe (px)", "Altura del mapa (px)", "Altezza della mappa (px)", "Hoogte van de kaart (px)", "Altura do mapa (px)", "Wysokość mapy (px)"],
    "Vue au départ": ["Initial view", "Ansicht beim Start", "Vista inicial", "Vista iniziale", "Beginweergave", "Vista inicial", "Widok początkowy"],
    "Liste des stations": ["Station list", "Tankstellenliste", "Lista de estaciones", "Elenco dei distributori", "Lijst van tankstations", "Lista dos postos", "Lista stacji"],
    "Plein et réservoirs": ["Full tank and tanks", "Tankfüllung und Tanks", "Lleno y depósitos", "Pieno e serbatoi", "Volle tank en tanks", "Depósito cheio e depósitos", "Pełny bak i zbiorniki"],
    "Réservoir {f} (L)": ["{f} tank (L)", "Tank {f} (L)", "Depósito {f} (L)", "Serbatoio {f} (L)", "Tank {f} (L)", "Depósito {f} (L)", "Zbiornik {f} (L)"],
    "Affichage des prix": ["Price display", "Preisanzeige", "Visualización de precios", "Visualizzazione dei prezzi", "Prijsweergave", "Apresentação dos preços", "Wyświetlanie cen"],
    "Prix au litre et coût du plein": ["Price per litre and full-tank cost", "Literpreis und Tankkosten", "Precio por litro y coste del lleno", "Prezzo al litro e costo del pieno", "Literprijs en kosten volle tank", "Preço por litro e custo do depósito", "Cena za litr i koszt pełnego baku"],
    "Coût du plein seulement": ["Full-tank cost only", "Nur Tankkosten", "Solo el coste del lleno", "Solo il costo del pieno", "Alleen kosten volle tank", "Só o custo do depósito", "Tylko koszt pełnego baku"],
    "Prix au litre seulement": ["Price per litre only", "Nur Literpreis", "Solo precio por litro", "Solo prezzo al litro", "Alleen literprijs", "Só preço por litro", "Tylko cena za litr"],
    "Écart en € calculé par rapport à": ["€ difference compared with", "€-Differenz im Vergleich zu", "Diferencia en € respecto a", "Differenza in € rispetto a", "Verschil in € ten opzichte van", "Diferença em € em relação a", "Różnica w € względem"],
    "La station la moins chère": ["The cheapest station", "Der günstigsten Tankstelle", "La estación más barata", "Il distributore più economico", "Het goedkoopste tankstation", "O posto mais barato", "Najtańszej stacji"],
    "La première station de la liste": ["The first station in the list", "Der ersten Tankstelle der Liste", "La primera estación de la lista", "Il primo distributore dell'elenco", "Het eerste tankstation in de lijst", "O primeiro posto da lista", "Pierwszej stacji na liście"],
    "Enseignes": ["Brands", "Marken", "Marcas", "Marchi", "Merken", "Marcas", "Marki"],
    "Enseignes affichées (vide = toutes)": ["Brands shown (empty = all)", "Angezeigte Marken (leer = alle)", "Marcas mostradas (vacío = todas)", "Marchi mostrati (vuoto = tutti)", "Getoonde merken (leeg = alle)", "Marcas mostradas (vazio = todas)", "Wyświetlane marki (puste = wszystkie)"],
    "Inclure les stations sans enseigne identifiée": ["Include stations with no identified brand", "Tankstellen ohne erkannte Marke einbeziehen", "Incluir estaciones sin marca identificada", "Includi i distributori senza marchio identificato", "Tankstations zonder herkend merk meenemen", "Incluir postos sem marca identificada", "Uwzględnij stacje bez rozpoznanej marki"],
    "Moins cher de tes enseignes": ["Cheapest of your brands", "Günstigste deiner Marken", "La más barata de tus marcas", "Il più economico dei tuoi marchi", "Goedkoopste van jouw merken", "O mais barato das tuas marcas", "Najtańsza z twoich marek"],
    "{n} enseignes": ["{n} brands", "{n} Marken", "{n} marcas", "{n} marchi", "{n} merken", "{n} marcas", "{n} marki"],
    "Filtre enseignes : {b}": ["Brand filter: {b}", "Markenfilter: {b}", "Filtro de marcas: {b}", "Filtro marchi: {b}", "Merkfilter: {b}", "Filtro de marcas: {b}", "Filtr marek: {b}"],
    " + sans enseigne": [" + unbranded", " + ohne Marke", " + sin marca", " + senza marchio", " + zonder merk", " + sem marca", " + bez marki"],
  };
  let LANG = "fr", NUMLOC = "fr-FR";
  const langOf = (hass, c) => { const l = String((c && c.language) || (hass && ((hass.locale && hass.locale.language) || hass.language)) || navigator.language || "en").toLowerCase().split(/[-_]/)[0]; return l === "fr" || HOLM_LANGS.includes(l) ? l : "en"; };
  const setLang = (hass, c) => { LANG = langOf(hass, c); const p = hass && hass.locale && hass.locale.language; NUMLOC = !(c && c.language) && p && p.toLowerCase().startsWith(LANG) ? p : LOCALES[LANG]; return LANG; };
  const _ = (s, v) => { let o = LANG === "fr" ? s : ((I18N[s] && I18N[s][HOLM_LANGS.indexOf(LANG)]) || s); if (v) for (const k in v) o = o.split("{" + k + "}").join(v[k]); return o; };
  // champ « Langue » pour les éditeurs visuels (ha-form)
  const langField = () => ({ name: "language", selector: { select: { mode: "dropdown", options: [{ value: "", label: _("Automatique (profil)") }, ...Object.entries(LANG_NAMES).map(([value, label]) => ({ value, label }))] } } });
  // traduit les titres de sections et les libellés d'options d'un schéma ha-form (écrits en français)
  const locSchema = (sc) => (sc || []).map((x) => { const o = { ...x }; if (o.title) o.title = _(o.title); if (o.schema) o.schema = locSchema(o.schema);
    if (o.selector && o.selector.select && o.name !== "language") o.selector = { ...o.selector, select: { ...o.selector.select, options: (o.selector.select.options || []).map((op) => (typeof op === "string" ? op : { ...op, label: _(op.label) })) } };
    if (o.name === "language" && o.selector && o.selector.select) o.selector = { ...o.selector, select: { ...o.selector.select, options: o.selector.select.options.map((op) => (op.value ? op : { ...op, label: _("Automatique (profil)") })) } };
    return o; });
  const VERSION = "1.8.2";
  const FUEL_COLOR = { gazole: "245,158,11", e10: "34,197,94", sp98: "59,130,246", sp95: "6,182,212", e85: "132,204,22", gplc: "168,85,247" };
  const SERVICE_ICON = [
    [/lavage/i, "mdi:car-wash"], [/boutique|alimentaire/i, "mdi:basket"], [/gonflage/i, "mdi:tire"], [/toilette/i, "mdi:toilet"],
    [/restauration|bar/i, "mdi:silverware-fork-knife"], [/dab|billet/i, "mdi:cash"], [/wifi/i, "mdi:wifi"], [/électrique|recharge/i, "mdi:ev-station"],
    [/automate|24/i, "mdi:credit-card-clock"], [/gpl|adblue/i, "mdi:water"], [/location/i, "mdi:car-key"], [/relais|colis/i, "mdi:package-variant"],
  ];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const priceHTML = (p) => {
    if (p == null) return "–";
    const s = Number(p).toFixed(3).replace(".", ",");
    return `${s.slice(0, -1)}<small>${s.slice(-1)}</small><u>€</u>`;
  };
  const cts = (d) => (d == null ? null : `${d > 0 ? "+" : d < 0 ? "−" : "±"}${Math.abs(d * 100).toFixed(1).replace(".", ",")} c`);
  const eur = (v) => `${Number(v).toLocaleString(NUMLOC, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
  const p3 = (v) => Number(v).toFixed(3).replace(".", ",");
  // Leaflet (carte des stations), chargé à la demande depuis jsDelivr ; sa feuille de style est injectée dans la carte (shadow DOM)
  const LEAFLET = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/";
  let leafletP = null;
  const loadLeaflet = () => (leafletP ||= Promise.all([
    // notre propre Leaflet 1.9.4 (#19) : une autre carte peut avoir déjà chargé une version plus ancienne dans
    // window.L, sans l'option referrerPolicy ; les tuiles partaient alors sans Referer (« Access blocked » d'OpenStreetMap).
    // L'ancienne window.L est rendue à son propriétaire (noConflict).
    window.L && window.L.version === "1.9.4" && window.L.map ? Promise.resolve(window.L) : new Promise((res, rej) => {
      const had = "L" in window;
      const s = document.createElement("script");
      s.src = LEAFLET + "leaflet.js"; s.async = true;
      s.onload = () => {
        const L = window.L;
        if (!L || !L.map) return rej(new Error("Leaflet"));
        if (had && typeof L.noConflict === "function") L.noConflict();
        res(L);
      };
      s.onerror = rej;
      document.head.appendChild(s);
    }),
    fetch(LEAFLET + "leaflet.css").then((r) => (r.ok ? r.text() : Promise.reject(new Error(r.status)))),
  ]).then(([L, css]) => ({ L, css })).catch((e) => { leafletP = null; throw e; }));
  const km = (d) => (d == null ? "" : `${d < 10 ? d.toFixed(1).replace(".", ",") : Math.round(d)} km`);
  const age = (iso, short) => {
    if (!iso) return { txt: "", cls: "old" };
    const t = new Date(iso), h = (Date.now() - t) / 3600000;
    const hm = t.toLocaleTimeString(NUMLOC, { hour: "2-digit", minute: "2-digit" });
    if (h < 24 && new Date().toDateString() === t.toDateString()) return { txt: short ? hm : _("aujourd'hui {t}", { t: hm }), cls: "fresh" };
    if (h < 48) return { txt: short ? _("hier") : _("hier {t}", { t: hm }), cls: "fresh" };
    const d = Math.floor(h / 24);
    return { txt: _("il y a {n} j", { n: d }), cls: d <= 3 ? "mid" : "old" };
  };
  const ago = (iso) => {
    if (!iso) return "";
    const m = Math.round((Date.now() - new Date(iso)) / 60000);
    return m < 1 ? _("à l'instant") : m < 60 ? _("il y a {n} min", { n: m }) : _("il y a {n} h", { n: Math.round(m / 60) });
  };
  // Garde la position de défilement pendant un nouveau rendu complet de la carte.
  // Sur iOS (WebKit, sans « scroll anchoring »), remplacer le contenu de la carte la fait rétrécir un instant :
  // la page, plus courte, remonte d'un coup. On fige la hauteur de la carte et on remet le défilement en place.
  const keepScroll = (host, fn) => {
    const saved = [];
    let n = host;
    while (n) {
      n = n.assignedSlot || n.parentNode || n.host;
      if (n && n.nodeType === 1 && n.scrollHeight > n.clientHeight) saved.push([n, n.scrollTop]);
    }
    const se = document.scrollingElement;
    if (se) saved.push([se, se.scrollTop]);
    const h = host.offsetHeight;
    if (h) host.style.minHeight = `${h}px`;
    try { fn(); } finally {
      const restore = () => saved.forEach(([el, t]) => { if (Math.abs(el.scrollTop - t) > 1) el.scrollTop = t; });
      restore();
      requestAnimationFrame(() => { restore(); host.style.minHeight = ""; requestAnimationFrame(restore); });
    }
  };
  const initials = (s) => (s || "?").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  class HolmFuelCard extends HTMLElement {
    static getConfigElement() {
      return document.createElement("holm-fuel-card-editor");
    }
    static getStubConfig() {
      return { type: "custom:holm-fuel-card", rows: 6, show_chart: true, show_favorites: true };
    }
    setConfig(config) {
      this._config = { rows: 6, show_chart: true, show_favorites: true, ...config };
      this._fuel = this._config.fuel || this._fuel || null;
      this._open = null;
      if (!this.shadowRoot) this.attachShadow({ mode: "open" });
      this._render();
    }
    getCardSize() {
      return 8;
    }
    getGridOptions() {
      return { columns: 12, min_columns: 6, rows: "auto" };
    }
    set hass(hass) {
      const first = !this._hass;
      this._hass = hass;
      { const _l = setLang(hass, this._config); if (this._lang && _l !== this._lang) this._render(); this._lang = _l; }
      this._tone();
      if (first) this._load();
      else if (this._btn && hass.states[this._btn] && this._btnTs !== hass.states[this._btn].last_changed) {
        this._btnTs = hass.states[this._btn].last_changed;
        setTimeout(() => this._load(), 4000);
      }
    }
    connectedCallback() {
      clearInterval(this._iv);
      this._iv = setInterval(() => this._load(), 10 * 60000);
      if (this._hass) this._load();
    }
    disconnectedCallback() {
      clearInterval(this._iv);
    }
    async _load() {
      if (!this._hass || this._loading) return;
      this._loading = true;
      try {
        const r = await this._hass.callWS({ type: "carburant_holm/data", history_days: 45 });
        const zones = r.zones || [];
        const ids = (this._config.entry_ids && this._config.entry_ids.length ? this._config.entry_ids : this._config.entry_id ? [this._config.entry_id] : []);
        let picked = ids.map((id) => zones.find((z) => z.entry_id === id)).filter(Boolean);
        if (!picked.length) picked = [zones.find((z) => this._config.zone && z.zone === this._config.zone) || zones[0]].filter(Boolean);
        this._zones = picked;
        this._zone = picked.length > 1 ? HolmFuelCard.merge(picked) : picked[0] || null;
        if (this._zone) this._zone = HolmFuelCard.brandFilter(this._zone, this._config.brands, this._config.include_unbranded);
        this._error = zones.length ? null : _("Aucune zone configurée : ajoute l'intégration Carburant HOLM.");
        if (this._zone) {
          const allowed = this._config.fuels && this._config.fuels.length ? this._zone.fuels.filter((f) => this._config.fuels.includes(f.key)) : this._zone.fuels;
          this._fuels = allowed.length ? allowed : this._zone.fuels;
          if (!this._fuel || !this._fuels.some((f) => f.key === this._fuel)) this._fuel = (this._fuels[0] || {}).key;
          this._byId = Object.fromEntries(this._zone.stations.map((s) => [s.id, s]));
          const ents = this._hass.entities || {};
          const zids = this._zones.map((z) => z.entry_id);
          this._btns = Object.keys(ents).filter((id) => id.startsWith("button.") && ents[id].platform === "carburant_holm" && (!ents[id].config_entry_id || zids.includes(ents[id].config_entry_id)));
          this._btn = this._btns[0];
          const cnt = {};
          this._zone.stations.forEach((s) => { const k = `${s.name}|${s.city}`; cnt[k] = (cnt[k] || 0) + 1; });
          this._dup = cnt;
          if (this._btn && this._hass.states[this._btn]) this._btnTs = this._hass.states[this._btn].last_changed;
        }
      } catch (e) {
        this._error = _("Intégration Carburant HOLM introuvable ou indisponible.");
      }
      this._loading = false;
      this._render();
    }
    _refresh() {
      if (this._btns && this._btns.length) this._hass.callService("button", "press", { entity_id: this._btns });
      this.shadowRoot.querySelector(".ref")?.classList.add("spin");
      setTimeout(() => this._load(), 6000);
    }

    // plusieurs zones dans une même carte : stations réunies, classement et tendance recalculés
    static merge(zs) {
      const byId = new Map();
      zs.forEach((z) => z.stations.forEach((st) => {
        const prev = byId.get(st.id);
        if (!prev) byId.set(st.id, { ...st });
        else if (st.in_zone !== false && prev.in_zone === false) byId.set(st.id, { ...st });
      }));
      const fuels = [];
      zs.forEach((z) => z.fuels.forEach((f) => { if (!fuels.some((x) => x.key === f.key)) fuels.push(f); }));
      const stats = {}, history = {};
      fuels.forEach(({ key }) => {
        const ids = [...new Set(zs.flatMap((z) => (z.stats[key] || {}).ranking || []))].filter((id) => byId.get(id)?.fuels[key]?.price != null);
        ids.sort((a, b) => (byId.get(a).fuels[key].price - byId.get(b).fuels[key].price) || ((byId.get(a).distance ?? 999) - (byId.get(b).distance ?? 999)));
        const prices = ids.map((id) => byId.get(id).fuels[key].price);
        const tr = zs.map((z) => (z.stats[key] || {}).trend_7d).filter((v) => v != null);
        stats[key] = ids.length ? { count: ids.length, best: ids[0], best_price: prices[0], average: prices.reduce((a, b) => a + b, 0) / prices.length, max: Math.max(...prices), ranking: ids,
          trend_7d: tr.length ? tr.reduce((a, b) => a + b, 0) / tr.length : null } : { count: 0, ranking: [] };
        const days = {};
        zs.forEach((z) => (z.history[key] || []).forEach((d) => { (days[d.date] ||= []).push(d); }));
        history[key] = Object.keys(days).sort().map((d) => ({ date: d, min: Math.min(...days[d].map((x) => x.min)), avg: days[d].reduce((a, x) => a + x.avg, 0) / days[d].length }));
      });
      return { ...zs[0], zone: zs.map((z) => z.zone).join(" + "), multi: zs.length, mobile: zs.some((z) => z.mobile),
        fuels, stations: [...byId.values()], stats, history, favorites: [...new Set(zs.flatMap((z) => z.favorites))],
        stations_history: Object.assign({}, ...zs.map((z) => z.favorites_history || {}), ...zs.map((z) => z.stations_history || {})),
        updated: zs.map((z) => z.updated).filter(Boolean).sort()[0] };
    }
    // filtre par enseigne propre à la carte (#18) : classement, meilleur prix et moyenne recalculés
    // sur les seules enseignes choisies (la courbe et la tendance restent celles de toute la zone)
    static brandFilter(z, brands, incl) {
      if (!brands || !brands.length) return z;
      const ok = (s) => (s.brand_key && s.brand_key !== "_none" ? brands.includes(s.brand_key) : incl !== false);
      const lim = Date.now() - (z.max_age_days || 7) * 86400000;
      const stations = z.stations.map((s) => ({ ...s, fuels: Object.fromEntries(Object.entries(s.fuels || {}).map(([k, f]) => [k, { ...f, rank: null }])) }));
      const byId = new Map(stations.map((s) => [s.id, s]));
      const stats = {};
      z.fuels.forEach(({ key }) => {
        const ids = stations.filter((s) => { const f = s.fuels[key]; return s.in_zone !== false && ok(s) && f && f.price != null && !(f.updated && new Date(f.updated) < lim); }).map((s) => s.id);
        ids.sort((a, b) => (byId.get(a).fuels[key].price - byId.get(b).fuels[key].price) || ((byId.get(a).distance ?? 999) - (byId.get(b).distance ?? 999)));
        ids.forEach((id, i) => { byId.get(id).fuels[key].rank = i + 1; });
        const prices = ids.map((id) => byId.get(id).fuels[key].price), prev = z.stats[key] || {};
        stats[key] = ids.length ? { count: ids.length, best: ids[0], best_price: prices[0], average: prices.reduce((a, b) => a + b, 0) / prices.length, max: Math.max(...prices), ranking: ids,
          trend_7d: prev.trend_7d, trend_1d: prev.trend_1d } : { count: 0, ranking: [] };
      });
      return { ...z, stations, stats, brands, include_unbranded: incl !== false };
    }
    // pastille « filtre enseignes » (carte ou zone) affichée dans l'en-tête
    _brandChip(mini) {
      const z = this._zone, keys = z.brands || [];
      if (!keys.length) return "";
      const lbl = {};
      z.stations.forEach((s) => { if (s.brand_key) lbl[s.brand_key] ||= s.brand_label || s.brand; });
      const names = keys.map((k) => lbl[k] || k.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()));
      const all = names.join(", ") + (z.include_unbranded === false ? "" : _(" + sans enseigne"));
      return `<span class="bf" title="${esc(_("Filtre enseignes : {b}", { b: all }))}"><ha-icon icon="mdi:filter-variant"></ha-icon>${mini ? names.length : esc(names.length <= 2 ? names.join(", ") : _("{n} enseignes", { n: names.length }))}</span>`;
    }
    // ville, ou adresse + ville quand deux stations portent le même nom (ex. deux « Super U Poitiers »)
    _where(s) {
      const dup = this._dup && this._dup[`${s.name}|${s.city}`] > 1;
      return dup && s.address ? `${s.address}, ${s.city}` : s.city;
    }
    // tri : default (classement puis favorites), price, distance, updated, name
    _sortMode() { return this._sort || this._config.sort || "default"; }
    _sorted(list, fuel, mode) {
      const P = (x) => { const v = x.fuels[fuel]?.price; return v == null ? Infinity : v; };
      const T = (x) => { const u = x.fuels[fuel]?.updated; return u ? -new Date(u).getTime() : Infinity; };
      const D = (x) => (x.distance == null ? Infinity : x.distance);
      const key = { price: (x) => [P(x), D(x)], distance: (x) => [D(x), P(x)], updated: (x) => [T(x), P(x)] }[mode];
      if (mode === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name, LANG) || P(a) - P(b));
      if (!key) return list;
      return [...list].sort((a, b) => { const ka = key(a), kb = key(b); return ka[0] - kb[0] || ka[1] - kb[1]; });
    }
    _click() {
      return this._config.station_click || (this._config.layout === "compact" ? "maps" : "details");
    }
    // ---- coût du plein (#14) ----
    _tank(fuel) {
      const t = this._config.tank_sizes, v = t ? Number(t[fuel]) : 0;
      return v > 0 && (this._config.tank_display || "both") !== "per_liter" ? v : null;
    }
    _tankOnly(fuel) { return !!this._tank(fuel) && this._config.tank_display === "tank_only"; }
    // écart affiché : en € sur le plein si un réservoir est renseigné, sinon en centimes par litre
    _delta(d, fuel) {
      const t = this._tank(fuel);
      if (d == null) return null;
      if (!t) return cts(d);
      const v = Math.round(d * t * 100) / 100;
      return `${v > 0 ? "+" : v < 0 ? "−" : "±"}${eur(Math.abs(v))}`;
    }
    // référence des écarts : la moins chère (par défaut) ou la première station affichée (tank_delta_ref: first)
    _ref(fuel, list, st) {
      if (this._tank(fuel) && this._config.tank_delta_ref === "first") {
        const s = list.find((x) => x.fuels[fuel]?.price != null);
        if (s) return { id: s.id, price: s.fuels[fuel].price };
      }
      return { id: st.best, price: st.best_price };
    }
    // vue liste / carte (#16)
    _view() {
      if (this._config.layout === "map") return "map";
      if (this._config.show_map === false) return "list";
      return this._viewSel || this._config.default_view || "list";
    }

    _tone() {
      const t = (this._config && this._config.theme) || "auto";
      // sombre ou clair ? on regarde la couleur de fond réellement appliquée par le thème
      let dark = !!(this._hass && this._hass.themes && this._hass.themes.darkMode);
      try {
        const cs = getComputedStyle(this);
        const bg = (cs.getPropertyValue("--primary-background-color") || cs.getPropertyValue("--card-background-color") || "").trim();
        const m = bg.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i) || bg.match(/rgba?\(([^)]+)\)/i);
        if (m) {
          let rgb;
          if (bg.startsWith("#")) { const h = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1]; rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
          else rgb = m[1].split(",").slice(0, 3).map((x) => parseFloat(x));
          if (rgb.every((x) => !isNaN(x))) dark = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255 < 0.5;
        }
      } catch (e) { /* on garde darkMode */ }
      const tone = t === "auto" ? (dark ? "dark" : "light") : t;
      if (this.dataset.tone !== tone) this.dataset.tone = tone;
      const d = dark ? "1" : "0";
      if (this.dataset.dark !== d) this.dataset.dark = d;
    }

    _render() {
      keepScroll(this, () => this._renderNow());
    }
    _renderNow() {
      setLang(this._hass, this._config);
      const root = this.shadowRoot;
      this._tone();
      if (!root) return;
      if (!this._zone) {
        root.innerHTML = `<style>${HolmFuelCard.css()}</style><ha-card><div class="empty"><ha-icon icon="mdi:gas-station-off"></ha-icon>${esc(this._error || _("Chargement des prix…"))}</div></ha-card>`;
        return;
      }
      this._charts = {};
      if (this._config.layout === "compact") return this._renderCompact();
      if (this._config.layout === "map") return this._renderMapOnly();
      const z = this._zone, fuel = this._fuel, cfg = this._config;
      const col = FUEL_COLOR[fuel] || "38,198,218";
      const st = z.stats[fuel] || {};
      const best = this._byId[st.best];
      const ranking = (st.ranking || []).map((id) => this._byId[id]).filter(Boolean);
      const rows = ranking.slice(0, cfg.rows);
      const shown = new Set(rows.map((s) => s.id));
      const favs = cfg.show_favorites ? z.favorites.map((id) => this._byId[id]).filter((s) => s && !shown.has(s.id)) : [];
      const lo = st.best_price, hi = st.max;

      const tabs = this._fuels.map((f) => {
        const s = z.stats[f.key] || {};
        return `<button class="tab${f.key === fuel ? " on" : ""}" data-f="${f.key}" style="--c:${FUEL_COLOR[f.key] || "38,198,218"}"><span>${esc(f.label)}</span><b>${s.best_price != null ? s.best_price.toFixed(3).replace(".", ",") : "–"}</b></button>`;
      }).join("");

      let hero = `<div class="hero none">${_("Aucun prix récent pour ce carburant dans la zone.")}</div>`;
      if (best) {
        const f = best.fuels[fuel] || {};
        const a = age(f.updated);
        const t7 = st.trend_7d, dAvg = st.average != null ? f.price - st.average : null;
        hero = `<div class="hero">
          <div class="logo big">${this._logo(best)}</div>
          <div class="hi">
            <div class="crown"><ha-icon icon="mdi:trophy"></ha-icon>${z.mobile ? _("Moins cher à proximité") : (z.brands || []).length ? _("Moins cher de tes enseignes") : z.multi ? _("Moins cher de vos zones") : _("Moins cher de la zone")}</div>
            <div class="hn">${esc(best.name)}</div>
            <div class="hs">${esc(this._where(best))}${best.distance != null ? ` · ${km(best.distance)}` : ""}</div>
          </div>
          ${this._heroPrice(f.price, fuel)}
          <div class="hb">
            <span class="chip"><i class="dot ${a.cls}"></i>${esc(a.txt)}</span>
            ${t7 != null ? `<span class="chip ${t7 < 0 ? "down" : t7 > 0 ? "up" : ""}"><ha-icon icon="${t7 < 0 ? "mdi:trending-down" : t7 > 0 ? "mdi:trending-up" : "mdi:trending-neutral"}"></ha-icon>${_("{c} / 7 j", { c: cts(t7) })}</span>` : ""}
            ${dAvg != null && st.count > 1 ? `<span class="chip down">${_("{c} vs moy.", { c: this._delta(dAvg, fuel) })}</span>` : ""}
            ${this._click() === "none" ? "" : `<a class="go" href="${this._maps(best)}" target="_blank" rel="noopener"><ha-icon icon="mdi:directions"></ha-icon>${_("Itinéraire")}</a>`}
          </div>
        </div>`;
      }

      const chart = cfg.show_chart && !z.mobile ? this._chart(z.history[fuel] || [], col) : "";
      const sm = this._sortMode();
      const merged = sm !== "default";
      const ordered = merged ? this._sorted(rows.concat(favs), fuel, sm) : rows.concat(favs);
      this._refP = this._ref(fuel, ordered, st);
      const view = this._view();
      const list = merged
        ? ordered.map((s) => this._row(s, fuel, (s.fuels[fuel] || {}).rank, lo, hi)).join("")
        : rows.map((s, i) => this._row(s, fuel, i + 1, lo, hi)).join("");
      const favHTML = !merged && favs.length ? `<div class="sec"><ha-icon icon="mdi:star"></ha-icon>${_("Tes stations")}</div>${favs.map((s) => this._row(s, fuel, (s.fuels[fuel] || {}).rank, lo, hi)).join("")}` : "";
      const title = cfg.title || _("Carburant {z}", { z: z.zone });

      root.innerHTML = `<style>${HolmFuelCard.css()}</style>
      <ha-card style="--c:${col}">
        <div class="amb"></div>
        <div class="wrap">
          <div class="head">
            <div class="hic"><ha-icon icon="mdi:gas-station"></ha-icon></div>
            <div class="ht"><div class="title">${esc(title)}</div>
              <div class="sub">${this._brandChip()}${z.mobile ? `<ha-icon class="mob" icon="mdi:crosshairs-gps"></ha-icon>${z.tracker_name && !String(z.zone).includes(z.tracker_name) ? `${_("autour de {n}", { n: esc(z.tracker_name) })} · ` : ""}` : ""}${_("{n} stations", { n: st.count || 0 })} · ${z.multi ? _("{n} zones", { n: z.multi }) : `${String(z.radius).replace(".", ",")} km`} · ${ago(z.updated)}</div></div>
            <button class="ref" title="${_("Actualiser")}"><ha-icon icon="mdi:refresh"></ha-icon></button>
          </div>
          <div class="tabs">${tabs}</div>
          ${hero}
          ${chart}
          <div class="sec"><ha-icon icon="${view === "map" ? "mdi:map-outline" : "mdi:format-list-numbered"}"></ha-icon>${view === "map" ? _("Carte des stations") : merged ? _("Stations · {s}", { s: { price: _("par prix"), distance: _("par distance"), updated: _("par mise à jour"), name: _("par nom") }[sm] }) : _("Classement")}<span>${lo != null ? this._range(lo, hi, fuel) : ""}</span>${this._viewBtns()}</div>
          ${view === "map" ? this._mapBox() : `<div class="list">${list || `<div class="none">${_("Aucune station.")}</div>`}</div>
          ${favHTML}`}
        </div>
      </ha-card>`;
      root.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => { this._fuel = b.dataset.f; this._open = null; this._render(); }));
      root.querySelector(".ref").addEventListener("click", () => this._refresh());
      this._bindChart(root);
      root.querySelectorAll(".row").forEach((r) => r.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const mode = this._click();
        if (mode === "none") return;
        // clic sur le prix : historique de la station, quel que soit le réglage du clic (#15)
        if (mode === "maps" && !e.target.closest(".hist")) { const s = this._byId[r.dataset.id]; if (s) window.open(this._maps(s), "_blank", "noopener"); return; }
        this._open = this._open === r.dataset.id ? null : r.dataset.id;
        this._render();
      }));
      this._bindViews(root);
      if (view === "map") this._mountMap(root, this._mapStations(fuel), fuel, lo, hi, col);
      root.querySelectorAll("img[data-fb]").forEach((img) => img.addEventListener("error", () => { img.replaceWith(Object.assign(document.createElement("span"), { className: "ini", textContent: img.dataset.fb })); }));
    }
    _renderCompact() {
      const root = this.shadowRoot, z = this._zone, fuel = this._fuel, cfg = this._config;
      const col = FUEL_COLOR[fuel] || "38,198,218";
      const st = z.stats[fuel] || {};
      let list = (st.ranking || []).map((id) => this._byId[id]).filter(Boolean);
      if (cfg.favorites_only) {
        list = z.favorites.map((id) => this._byId[id]).filter((x) => x && x.fuels[fuel]);
        list.sort((a, b) => ((a.fuels[fuel].price ?? 99) - (b.fuels[fuel].price ?? 99)));
      } else {
        const shown = new Set(list.slice(0, cfg.rows).map((x) => x.id));
        const extra = cfg.show_favorites ? z.favorites.map((id) => this._byId[id]).filter((x) => x && x.fuels[fuel] && !shown.has(x.id)) : [];
        list = list.slice(0, cfg.rows).concat(extra);
      }
      const sm = this._sortMode();
      list = this._sorted(list, fuel, sm);
      const lo = st.best_price, hi = st.max;
      const ref = this._ref(fuel, list, st), tk = this._tank(fuel), tko = this._tankOnly(fuel);
      const view = this._view();
      const pills = this._fuels.length > 1 ? `<div class="cpills">${this._fuels.map((f) => `<button class="cp${f.key === fuel ? " on" : ""}" data-f="${f.key}" style="--c:${FUEL_COLOR[f.key] || "38,198,218"}">${esc(f.label)}</button>`).join("")}</div>` : "";
      const days = (iso) => (iso ? Math.max(0, Math.floor((Date.now() - new Date(iso)) / 86400000)) : null);
      const rows = list.map((x) => {
        const f = x.fuels[fuel] || {};
        const d = days(f.updated);
        const cheap = f.price != null && f.price === lo, dear = f.price != null && f.price === hi && hi !== lo;
        const fav = z.favorites.includes(x.id);
        const mode = this._click(), open = mode !== "none" && this._open === x.id;
        const tag = mode === "maps" ? `a class="cr${open ? " open" : ""}" data-id="${esc(x.id)}" href="${this._maps(x)}" target="_blank" rel="noopener"` : `div class="cr${mode === "details" ? " clk" : " ro"}${open ? " open" : ""}" data-id="${esc(x.id)}"`;
        return `<${tag}>
          <span class="clogo">${this._logo(x)}</span>
          <span class="cn"><b>${esc(x.name)}${fav ? `<ha-icon class="star" icon="mdi:star"></ha-icon>` : ""}</b><small>${esc(this._where(x))}${x.distance != null ? ` · ${km(x.distance)}` : ""}${x.in_zone === false ? _(" · hors zone") : ""}</small></span>
          <span class="cpz${f.price != null && mode !== "none" ? " hist" : ""}"${f.price != null && mode !== "none" ? ` title="${_("Historique des prix")}"` : ""}>${f.price != null ? `<span class="cpm"><i class="cdot ${cheap ? "g" : dear ? "r" : ""}"></i>${tko ? eur(f.price * tk) : `${p3(f.price)} €`}</span>${tk ? `<small class="${x.id === ref.id ? "" : "d"}">${x.id === ref.id ? (tko ? _("{p} €/L", { p: p3(f.price) }) : eur(f.price * tk)) : this._delta(f.price - ref.price, fuel)}</small>` : ""}` : `<span class="rupt">${_("Rupture")}</span>`}</span>
          <span class="cj ${d == null ? "" : d <= 1 ? "ok" : d <= 3 ? "mid" : "old"}">${d == null ? "–" : _("J+") + d}</span>
        </${mode === "maps" ? "a" : "div"}>${open ? `<div class="cdet">${this._detail(x)}</div>` : ""}`;
      }).join("");
      root.innerHTML = `<style>${HolmFuelCard.css()}</style>
      <ha-card class="compact" style="--c:${col}">
        <div class="wrap cw">
          <div class="chead"><ha-icon icon="${z.mobile ? "mdi:crosshairs-gps" : "mdi:gas-station"}"></ha-icon><span class="ct">${esc(cfg.title || _("Stations {z}", { z: z.zone }))}</span>${this._brandChip(true)}${pills}${this._viewBtns(true)}<button class="ref cref" title="${_("Actualiser")}"><ha-icon icon="mdi:refresh"></ha-icon></button></div>
          ${view === "map" ? this._mapBox() : `<div class="ctab"><div class="cth">${[["", ""], ["distance", _("Station")], ["price", tko ? _("Plein ({v} L)", { v: tk }) : tk ? _("Prix · plein") : _("Prix")], ["updated", _("MàJ")]].map(([k, l]) => k ? `<button class="cs${sm === k ? " on" : ""}" data-s="${k}" title="${_("Trier")}">${_(l)}${sm === k ? " ▾" : ""}</button>` : "<span></span>").join("")}</div>${rows || `<div class="none">${_("Aucune station.")}</div>`}</div>`}
        </div>
      </ha-card>`;
      root.querySelectorAll(".cp").forEach((b) => b.addEventListener("click", () => { this._fuel = b.dataset.f; this._render(); }));
      root.querySelector(".cref").addEventListener("click", () => this._refresh());
      root.querySelectorAll(".cs").forEach((b) => b.addEventListener("click", () => { const k = b.dataset.s; this._sort = this._sortMode() === k ? "default" : k; this._render(); }));
      root.querySelectorAll(".cr.clk").forEach((r) => r.addEventListener("click", () => { this._open = this._open === r.dataset.id ? null : r.dataset.id; this._render(); }));
      // clic sur le prix : historique de la station, même quand le clic sur la ligne ouvre l'itinéraire (#15)
      root.querySelectorAll("a.cr .cpz.hist").forEach((p) => p.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        const id = p.closest("a.cr").dataset.id;
        this._open = this._open === id ? null : id; this._render();
      }));
      this._bindViews(root);
      if (view === "map") this._mountMap(root, this._mapStations(fuel), fuel, lo, hi, col);
      this._bindChart(root);
      root.querySelectorAll("img[data-fb]").forEach((img) => img.addEventListener("error", () => { img.replaceWith(Object.assign(document.createElement("span"), { className: "ini", textContent: img.dataset.fb })); }));
    }
    _logo(s) {
      const ini = esc(initials(s.brand || s.name));
      return s.logo ? `<img src="${esc(s.logo)}" data-fb="${ini}" alt="">` : `<span class="ini">${ini}</span>`;
    }
    _maps(s) {
      return s.latitude != null ? `https://www.google.com/maps/dir/?api=1&destination=${s.latitude},${s.longitude}` : `https://www.google.com/maps/search/${encodeURIComponent(`${s.address} ${s.city}`)}`;
    }
    _row(s, fuel, rank, lo, hi) {
      const f = s.fuels[fuel] || {};
      const a = age(f.updated, true);
      const fav = this._zone.favorites.includes(s.id);
      const pct = f.price != null && hi > lo ? Math.max(4, 100 - ((f.price - lo) / (hi - lo)) * 96) : 100;
      const open = this._open === s.id;
      const det = open ? `<div class="det">${this._detail(s)}</div>` : "";
      return this._rowHTML(s, fuel, rank, lo, hi, f, a, fav, pct, open, det);
    }
    _detail(s) {
      {
        const others = this._zone.fuels.map((x) => {
          const g = s.fuels[x.key];
          if (!g) return "";
          const t = this._tank(x.key);
          return `<span class="fc" style="--c:${FUEL_COLOR[x.key]}"><b>${esc(x.label)}</b>${g.price != null ? g.price.toFixed(3).replace(".", ",") + " €" + (t ? `<i>${_("plein {v} L", { v: t })} · ${eur(g.price * t)}</i>` : "") : `<em>${_("rupture")}</em>`}</span>`;
        }).join("");
        const serv = (s.services || []).slice(0, 10).map((x) => {
          const ic = (SERVICE_ICON.find(([re]) => re.test(x)) || [0, "mdi:check-circle-outline"])[1];
          return `<span class="sv"><ha-icon icon="${ic}"></ha-icon>${esc(x)}</span>`;
        }).join("");
        const links = this._click() === "none" ? "" : `<div class="acts"><a href="${this._maps(s)}" target="_blank" rel="noopener"><ha-icon icon="mdi:google-maps"></ha-icon>Google Maps</a>${s.latitude != null ? `<a href="https://waze.com/ul?ll=${s.latitude},${s.longitude}&navigate=yes" target="_blank" rel="noopener"><ha-icon icon="mdi:waze"></ha-icon>Waze</a>` : ""}</div>`;
        const fuel = this._fuel, sh = ((this._zone.stations_history || this._zone.favorites_history || {})[s.id] || {})[fuel] || [];
        const zavg = Object.fromEntries((this._zone.history[fuel] || []).map((d) => [d.date, d.avg]));
        const shist = sh.map((d) => ({ date: d.date, min: d.price, avg: zavg[d.date] ?? null }));
        const schart = this._config.show_chart === false || this._zone.mobile && !this._zone.favorites.includes(s.id) ? "" : `<div class="stc">${this._chart(shist, FUEL_COLOR[fuel] || "38,198,218", "st-" + s.id, _("cette station"))}</div>`;
        return `
          ${schart}
          <div class="addr"><ha-icon icon="mdi:map-marker-outline"></ha-icon>${esc(s.address)}, ${esc(s.postal_code || "")} ${esc(s.city)}</div>
          <div class="fcs">${others}</div>
          ${s.automate_24_24 ? `<div class="sv24"><ha-icon icon="mdi:hours-24"></ha-icon>${_("Automate 24 h/24")}</div>` : ""}
          ${serv ? `<div class="svs">${serv}</div>` : ""}
          ${links}`;
      }
    }
    _rowHTML(s, fuel, rank, lo, hi, f, a, fav, pct, open, det) {
      return `<div class="row${open ? " open" : ""}${rank === 1 ? " first" : ""}${this._click() === "none" ? " ro" : ""}" data-id="${esc(s.id)}">
        <div class="rk">${rank || "–"}</div>
        <div class="logo">${this._logo(s)}</div>
        <div class="ri"><div class="rn">${esc(s.name)}${fav ? `<ha-icon class="star" icon="mdi:star"></ha-icon>` : ""}</div>
          <div class="rs">${esc(this._where(s))}${s.distance != null ? ` · ${km(s.distance)}` : ""}${s.in_zone === false ? _(" · hors zone") : ""} · <i class="dot ${a.cls}"></i>${esc(a.txt)}</div>
          <div class="bar"><i style="width:${pct}%"></i></div></div>
        ${this._rowPrice(s, fuel, f, rank, lo)}
        ${det}
      </div>`;
    }
    _heroPrice(price, fuel) {
      const t = this._tank(fuel);
      if (!t || price == null) return `<div class="price">${priceHTML(price)}</div>`;
      if (this._tankOnly(fuel)) return `<div class="pc"><div class="price">${eur(price * t).replace(/\s€$/, "")}<u>€</u></div><div class="htk">${_("{p} €/L", { p: p3(price) })} · ${t} L</div></div>`;
      return `<div class="pc"><div class="price">${priceHTML(price)}</div><div class="htk">${_("plein {v} L", { v: t })} · <b>${eur(price * t)}</b></div></div>`;
    }
    _rowPrice(s, fuel, f, rank, lo) {
      const hist = f.price != null && this._click() !== "none";
      const cls = `rp${hist ? " hist" : ""}`, ti = hist ? ` title="${_("Historique des prix")}"` : "";
      if (f.price == null) return `<div class="${cls}"><span class="rupt">${_("Rupture")}</span></div>`;
      const t = this._tank(fuel), ref = this._refP || { id: null, price: lo };
      if (!t) return `<div class="${cls}"${ti}>${priceHTML(f.price)}${lo != null && rank !== 1 ? `<em>${cts(f.price - lo)}</em>` : ""}</div>`;
      const isRef = s.id === ref.id, d = isRef || ref.price == null ? "" : `<em>${this._delta(f.price - ref.price, fuel)}</em>`;
      if (this._tankOnly(fuel)) return `<div class="${cls}"${ti}><span class="tkb">${eur(f.price * t)}</span><span class="tk">${_("{p} €/L", { p: p3(f.price) })}</span>${d}</div>`;
      return `<div class="${cls}"${ti}>${priceHTML(f.price)}<span class="tk">${eur(f.price * t)}</span>${d}</div>`;
    }
    _range(lo, hi, fuel) {
      const t = this._tankOnly(fuel) ? this._tank(fuel) : null;
      return t ? `${eur(lo * t)} → ${eur(hi * t)}` : `${p3(lo)} → ${p3(hi)} €`;
    }
    // ---- carte des stations (#16) ----
    _viewBtns(small) {
      if (this._config.layout === "map" || this._config.show_map === false) return "";
      const v = this._view();
      return `<span class="vsw${small ? " sm" : ""}"><button class="vb${v === "list" ? " on" : ""}" data-v="list" title="${_("Liste")}"><ha-icon icon="mdi:format-list-bulleted"></ha-icon></button><button class="vb${v === "map" ? " on" : ""}" data-v="map" title="${_("Carte")}"><ha-icon icon="mdi:map-outline"></ha-icon></button></span>`;
    }
    _bindViews(root) {
      root.querySelectorAll(".vb").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); this._viewSel = b.dataset.v; this._render(); }));
    }
    _mapBox() {
      const h = Math.max(160, Math.min(900, Number(this._config.map_height) || (this._config.layout === "map" ? 360 : 280)));
      return `<div class="mapw" style="height:${h}px"><div class="map"></div><div class="mapmsg">${_("Chargement de la carte…")}</div></div>`;
    }
    _renderMapOnly() {
      const root = this.shadowRoot, z = this._zone, fuel = this._fuel, cfg = this._config;
      const col = FUEL_COLOR[fuel] || "38,198,218";
      const st = z.stats[fuel] || {};
      const list = this._mapStations(fuel);
      const pills = this._fuels.length > 1 ? `<div class="cpills">${this._fuels.map((f) => `<button class="cp${f.key === fuel ? " on" : ""}" data-f="${f.key}" style="--c:${FUEL_COLOR[f.key] || "38,198,218"}">${esc(f.label)}</button>`).join("")}</div>` : "";
      root.innerHTML = `<style>${HolmFuelCard.css()}</style>
      <ha-card class="compact" style="--c:${col}">
        <div class="wrap cw">
          <div class="chead"><ha-icon icon="mdi:map-marker-radius"></ha-icon><span class="ct">${esc(cfg.title || _("Carte des stations"))}</span>${pills}<button class="ref cref" title="${_("Actualiser")}"><ha-icon icon="mdi:refresh"></ha-icon></button></div>
          ${this._mapBox()}
        </div>
      </ha-card>`;
      root.querySelectorAll(".cp").forEach((b) => b.addEventListener("click", () => { this._fuel = b.dataset.f; this._render(); }));
      root.querySelector(".cref").addEventListener("click", () => this._refresh());
      this._mountMap(root, list, fuel, st.best_price, st.max, col);
    }
    _mapStations(fuel) {
      const z = this._zone, st = z.stats[fuel] || {};
      const ids = this._config.favorites_only ? z.favorites : [...new Set([...(st.ranking || []), ...(this._config.show_favorites === false ? [] : z.favorites)])];
      return ids.map((id) => this._byId[id]).filter((x) => x && x.fuels[fuel]);
    }
    _mountMap(root, list, fuel, lo, hi, col) {
      if (this._lmap) { try { this._lmap.remove(); } catch (e) { /* */ } this._lmap = null; }
      if (this._lro) { this._lro.disconnect(); this._lro = null; }
      const box = root.querySelector(".map"), msg = root.querySelector(".mapmsg");
      if (!box) return;
      const pts = list.filter((s) => s.latitude != null && s.longitude != null);
      if (!pts.length) { msg.textContent = _("Aucune station localisée."); return; }
      const key = `${fuel}|${pts.map((s) => s.id).join(",")}`;
      loadLeaflet().then(({ L, css }) => {
        if (!box.isConnected) return;
        if (!root.querySelector("style.lf")) root.prepend(Object.assign(document.createElement("style"), { className: "lf", textContent: css }));
        msg.remove();
        const tone = this.dataset.tone, dark = tone === "light" ? false : tone === "theme" ? this.dataset.dark === "1" : true;
        const map = L.map(box, { zoomControl: true, scrollWheelZoom: false, attributionControl: true });
        this._lmap = map;
        // fond OpenStreetMap (ou map_tiles) ; en sombre, les tuiles OSM sont inversées par CSS (classe .dk).
        // Home Assistant n'envoie pas de Referer aux autres sites (meta referrer « same-origin ») et OpenStreetMap
        // refuse les tuiles demandées sans Referer : on envoie l'origine du tableau de bord, comme l'exige sa politique d'usage.
        const own = this._config.map_tiles;
        L.tileLayer(own || "https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19, referrerPolicy: "strict-origin-when-cross-origin",
          attribution: own ? (this._config.map_attribution || "") : '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
        }).addTo(map);
        box.classList.toggle("dk", dark && !own);
        const z = this._zone, t = this._tank(fuel), tko = this._tankOnly(fuel), favs = z.favorites || [];
        const bounds = [];
        if (Array.isArray(z.center) && !z.mobile && !z.multi) {
          L.marker(z.center, { icon: L.divIcon({ className: "fpw", html: `<div class="fhome"><ha-icon icon="mdi:home"></ha-icon></div>`, iconSize: null }), title: _("Centre de la zone"), keyboard: false, zIndexOffset: -1000 }).addTo(map);
          bounds.push(z.center);
        }
        pts.forEach((s) => {
          const f = s.fuels[fuel] || {}, p = f.price;
          const cls = p == null ? "x" : p === lo ? "g" : p === hi && hi !== lo ? "r" : "";
          const lbl = p == null ? _("Rupture") : tko ? eur(p * t) : p3(p);
          const html = `<div class="fpin ${cls}" style="--c:${col}"><span class="fl">${this._logo(s)}</span><b>${esc(lbl)}</b>${favs.includes(s.id) ? `<ha-icon class="fst" icon="mdi:star"></ha-icon>` : ""}</div>`;
          const m = L.marker([s.latitude, s.longitude], { icon: L.divIcon({ className: "fpw", html, iconSize: null }), title: s.name, riseOnHover: true, zIndexOffset: cls === "g" ? 1000 : 0 }).addTo(map);
          const a = age(f.updated);
          const pop = `<div class="fpop"><b>${esc(s.name)}</b><small>${esc(this._where(s))}${s.distance != null ? ` · ${km(s.distance)}` : ""}</small>
            <div class="fpp">${p != null ? `<span>${p3(p)} €/L</span>${t ? `<span>${_("plein {v} L", { v: t })} · <b>${eur(p * t)}</b></span>` : ""}` : `<span class="rupt">${_("Rupture")}</span>`}</div>
            ${a.txt ? `<small><i class="dot ${a.cls}"></i> ${esc(a.txt)}</small>` : ""}
            <div class="fpa">${this._config.layout === "map" ? "" : `<button class="fdet" data-id="${esc(s.id)}">${_("Détails")}</button>`}${this._click() === "none" ? "" : `<a href="${this._maps(s)}" target="_blank" rel="noopener">${_("Itinéraire")}</a>`}</div></div>`;
          m.bindPopup(pop, { closeButton: false, autoPanPadding: [16, 16], maxWidth: 260 });
          bounds.push([s.latitude, s.longitude]);
        });
        const v = this._mapView && this._mapView.key === key ? this._mapView : null;
        if (v) map.setView(v.c, v.z, { animate: false });
        else if (bounds.length === 1) map.setView(bounds[0], 13, { animate: false });
        else map.fitBounds(bounds, { padding: [28, 28], maxZoom: 14, animate: false });
        map.on("moveend zoomend", () => { this._mapView = { key, c: map.getCenter(), z: map.getZoom() }; });
        map.on("popupopen", (e) => {
          const b = e.popup.getElement()?.querySelector(".fdet");
          if (b) b.addEventListener("click", () => { this._open = b.dataset.id; this._viewSel = "list"; this._render(); });
        });
        box.querySelectorAll("img[data-fb]").forEach((img) => img.addEventListener("error", () => { img.replaceWith(Object.assign(document.createElement("span"), { className: "ini", textContent: img.dataset.fb })); }));
        this._lro = new ResizeObserver(() => map.invalidateSize());
        this._lro.observe(box);
      }).catch(() => { if (msg.isConnected) msg.textContent = _("Carte indisponible (pas d'accès à internet ?)"); });
    }
    _chart(h, col, key = "zone", main = _("meilleur")) {
      if (!h || h.length < 2) return `<div class="chart nodata"><ha-icon icon="mdi:chart-line"></ha-icon>${key === "zone" ? _("L'historique se construit jour après jour (tendance dès demain).") : _("L'historique de cette station se construit jour après jour.")}</div>`;
      const W = 320, H = 70, P = 4, B = 12;
      const vals = h.flatMap((d) => [d.min, d.avg]).filter((v) => v != null);
      const vmin = Math.min(...vals), vmax = Math.max(...vals);
      let lo = vmin, hi = vmax;
      if (hi - lo < 0.02) { lo -= 0.01; hi += 0.01; }
      const X = (i) => P + (i / (h.length - 1)) * (W - 2 * P), Y = (v) => P + (1 - (v - lo) / (hi - lo)) * (H - 2 * P - B);
      const line = (k) => h.filter((d) => d[k] != null).map((d, i) => `${i ? "L" : "M"}${X(h.indexOf(d)).toFixed(1)},${Y(d[k]).toFixed(1)}`).join(" ");
      const area = `${line("min")} L${X(h.length - 1)},${H - B} L${X(0)},${H - B} Z`;
      const d0 = new Date(h[0].date), d1 = new Date(h[h.length - 1].date);
      const f = (d) => d.toLocaleDateString(NUMLOC, { day: "numeric", month: "short" });
      const vals_on = this._config.chart_values !== false;
      (this._charts ||= {})[key] = { h, main };
      const svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
        <defs><linearGradient id="fg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="rgb(${col})" stop-opacity=".35"/><stop offset="1" stop-color="rgb(${col})" stop-opacity="0"/></linearGradient></defs>
        ${vals_on ? `<path d="M0,${Y(vmax).toFixed(1)} H${W} M0,${Y(vmin).toFixed(1)} H${W}" class="grid"/>` : ""}
        <path d="${area}" fill="url(#fg)"/><path d="${line("avg")}" class="avg"/><path d="${line("min")}" class="min"/>
        <circle cx="${X(h.length - 1)}" cy="${Y(h[h.length - 1].min)}" r="3" class="pt"/></svg>`;
      const leg = `<div class="leg"><span>${f(d0)}</span><span>${f(d1)}</span><span class="lk"><span><i class="lm"></i>${_(main)}</span><span><i class="la"></i>${_("moyenne")}</span></span></div>`;
      if (!vals_on) return `<div class="chart">${svg}${leg}</div>`;
      // valeurs : prix extrêmes sur l'axe, valeurs du jour au bout des courbes, bulle au survol
      const pct = (v) => (Y(v) / H) * 100;
      const last = h[h.length - 1];
      let yMin = pct(last.min), yAvg = last.avg != null ? pct(last.avg) : null;
      if (yAvg != null && Math.abs(yMin - yAvg) < 20) {   // étiquettes trop proches : on les écarte
        const mid = (yMin + yAvg) / 2, up = last.avg >= last.min;
        yAvg = mid + (up ? -10 : 10); yMin = mid + (up ? 10 : -10);
      }
      const p3 = (v) => v.toFixed(3).replace(".", ",");
      return `<div class="chart cv">
        <div class="plot">
          <span class="yl" style="top:${pct(vmax)}%">${p3(vmax)}</span>
          ${vmax - vmin >= 0.0005 ? `<span class="yl" style="top:${pct(vmin)}%">${p3(vmin)}</span>` : ""}
          <div class="area" data-k="${esc(key)}">${svg}<div class="hov"><i class="vl"></i><i class="hd hm"></i><i class="hd ha"></i><div class="tip"></div></div></div>
          <span class="ev m" style="top:${Math.max(4, Math.min(84, yMin))}%">${p3(last.min)}</span>
          ${yAvg != null ? `<span class="ev a" style="top:${Math.max(4, Math.min(84, yAvg))}%">${p3(last.avg)}</span>` : ""}
        </div>${leg}</div>`;
    }
    _bindChart(root) {
      root.querySelectorAll(".chart.cv .area").forEach((area) => {
        const c = (this._charts || {})[area.dataset.k];
        if (c) this._bindArea(area, c.h, c.main);
      });
    }
    _bindArea(area, h, main) {
      const hov = area.querySelector(".hov"), tip = hov.querySelector(".tip");
      const W = 320, P = 4;
      const show = (e) => {
        const r = area.getBoundingClientRect();
        const fx = Math.max(0, Math.min(1, ((e.clientX - r.left) / r.width * W - P) / (W - 2 * P)));
        const i = Math.round(fx * (h.length - 1)), d = h[i];
        const x = ((P + (i / (h.length - 1)) * (W - 2 * P)) / W) * 100;
        const vals = h.flatMap((q) => [q.min, q.avg]).filter((v) => v != null);
        let lo = Math.min(...vals), hi = Math.max(...vals);
        if (hi - lo < 0.02) { lo -= 0.01; hi += 0.01; }
        const yp = (v) => ((4 + (1 - (v - lo) / (hi - lo)) * (70 - 8 - 12)) / 70) * 100;
        hov.style.display = "block";
        hov.querySelector(".vl").style.left = `${x}%`;
        const hm = hov.querySelector(".hm"), ha = hov.querySelector(".ha");
        hm.style.cssText = `left:${x}%;top:${yp(d.min)}%`;
        ha.style.cssText = d.avg != null ? `left:${x}%;top:${yp(d.avg)}%` : "display:none";
        let day = new Date(d.date).toLocaleDateString(NUMLOC, { weekday: "short", day: "numeric", month: "short" });
        day = day.charAt(0).toUpperCase() + day.slice(1);
        const p3 = (v) => (v == null ? "–" : `${v.toFixed(3).replace(".", ",")} €`);
        tip.innerHTML = `<b>${day}</b><span><i class="lm"></i>${_(main)} ${p3(d.min)}</span><span><i class="la"></i>${_("moyenne")} ${p3(d.avg)}</span>`;
        tip.style.left = x > 55 ? "auto" : `calc(${x}% + 10px)`;
        tip.style.right = x > 55 ? `calc(${100 - x}% + 10px)` : "auto";
      };
      const hide = () => { hov.style.display = "none"; };
      area.addEventListener("pointermove", show);
      area.addEventListener("pointerdown", show);
      area.addEventListener("pointerleave", hide);
      area.addEventListener("pointercancel", hide);
      area.addEventListener("click", (e) => e.stopPropagation());   // ne replie pas la fiche de la station
    }

    static css() {
      return `
      :host { display: block; }
      ha-card { display: block; position: relative; overflow: hidden; container-type: inline-size; --c: 38,198,218;
        --ink: 255,255,255; --tx: #e6f2f5; --tx2: rgba(220,235,240,.62); --hi: #fff;
        border-radius: var(--ha-card-border-radius, 20px); color: var(--tx); }
      /* ---------- surface de la carte : fond, flou, bordure, ombre ----------
         Sombre, Automatique et Couleurs de mon thème sont dans une couche (@layer) : un style card_mod (ou celui d'un thème
         card-mod) sur ha-card passe toujours devant, sans !important. Clair et Verre, choisis exprès, gardent leur fond. Variables possibles : --holm-fuel-background, --holm-fuel-backdrop-filter, --holm-fuel-border, --holm-fuel-box-shadow */
      @layer holm-surface {
        ha-card {
          background: var(--holm-fuel-background, linear-gradient(160deg, rgba(20,28,38,.92), rgba(10,15,22,.96)));
          -webkit-backdrop-filter: var(--holm-fuel-backdrop-filter, none); backdrop-filter: var(--holm-fuel-backdrop-filter, none);
          border: var(--holm-fuel-border, 1px solid rgba(var(--c), .2));
          box-shadow: var(--holm-fuel-box-shadow, 0 8px 26px rgba(0,0,0,.35), inset 0 1px 0 rgba(var(--ink),.04)); }
        /* couleurs de mon thème : fond, flou, bordure et ombre des cartes du thème (thèmes « verre » compris) */
        :host([data-tone="theme"]) ha-card {
          background: var(--holm-fuel-background, var(--ha-card-background, var(--card-background-color)));
          -webkit-backdrop-filter: var(--holm-fuel-backdrop-filter, var(--ha-card-backdrop-filter, none)); backdrop-filter: var(--holm-fuel-backdrop-filter, var(--ha-card-backdrop-filter, none));
          border: var(--holm-fuel-border, var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127,127,127,.2))));
          box-shadow: var(--holm-fuel-box-shadow, var(--ha-card-box-shadow, none)); }

      }
      /* choix explicites : clair et verre gardent leur fond, même avec un thème card-mod */
      :host([data-tone="light"]) ha-card {
        background: var(--holm-fuel-background, linear-gradient(160deg, rgba(255,255,255,.96), rgba(241,245,249,.97)));
        box-shadow: var(--holm-fuel-box-shadow, 0 8px 26px rgba(15,23,42,.12), inset 0 1px 0 rgba(255,255,255,.8)); }
      /* verre : fond sombre translucide et flou de ce qu'il y a derrière, couleurs de la carte conservées */
      :host([data-tone="glass"]) ha-card {
        background: var(--holm-fuel-background, linear-gradient(160deg, rgba(20,28,38,.5), rgba(10,15,22,.62)));
        -webkit-backdrop-filter: var(--holm-fuel-backdrop-filter, blur(16px) saturate(140%)); backdrop-filter: var(--holm-fuel-backdrop-filter, blur(16px) saturate(140%));
        border: var(--holm-fuel-border, 1px solid rgba(255,255,255,.12));
        box-shadow: var(--holm-fuel-box-shadow, 0 8px 26px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.08)); }

      .amb { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(80% 50% at 100% 0%, rgba(var(--c), .18), transparent 70%); transition: background .6s; }
      button { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; padding: 0; }
      a { color: inherit; text-decoration: none; }
      .wrap { position: relative; padding: 12px; display: flex; flex-direction: column; gap: 10px; }
      .empty { padding: 24px; display: flex; gap: 10px; align-items: center; color: var(--tx2); }
      .head { display: flex; align-items: center; gap: 10px; }
      .hic { flex: 0 0 40px; height: 40px; border-radius: 13px; display: grid; place-items: center; color: rgb(var(--c)); background: rgba(var(--c), .15); box-shadow: inset 0 0 0 1px rgba(var(--c), .3); }
      .ht { flex: 1; min-width: 0; }
      .title { font-size: 16px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .sub { font-size: 11.5px; color: var(--tx2); margin-top: 2px; }
      .bf { display: inline-flex; align-items: center; gap: 3px; padding: 1px 7px 1px 5px; margin-right: 6px; border-radius: 99px; background: rgba(var(--c), .16); color: rgb(var(--c)); font-weight: 600; font-size: 10.5px; line-height: 16px; vertical-align: 1px; white-space: nowrap; }
      .bf ha-icon { --mdc-icon-size: 12px; }
      .chead .bf { margin: 0; flex: none; }
      .ref { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: rgba(var(--ink),.06); color: var(--tx2); }
      .ref.spin ha-icon { animation: spin 1s linear infinite; } @keyframes spin { to { transform: rotate(360deg); } }
      .tabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; }
      .tab { flex: 1 0 auto; min-width: 72px; display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 7px 10px; border-radius: 14px; background: rgba(var(--ink),.05); box-shadow: inset 0 0 0 1px rgba(var(--ink),.06); transition: background .25s, box-shadow .25s; }
      .tab span { font-size: 11px; font-weight: 700; color: var(--tx2); text-transform: uppercase; letter-spacing: .05em; }
      .tab b { font-size: 14px; font-weight: 800; color: rgb(var(--c)); font-variant-numeric: tabular-nums; }
      .tab.on { background: linear-gradient(180deg, rgba(var(--c), .3), rgba(var(--c), .12)); box-shadow: inset 0 0 0 1.5px rgba(var(--c), .7), 0 4px 14px -6px rgb(var(--c)); }
      .tab.on span { color: var(--hi); }

      .hero { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 10px 12px; padding: 12px; border-radius: 18px; background: linear-gradient(135deg, rgba(var(--c), .2), rgba(var(--c), .04)); box-shadow: inset 0 0 0 1px rgba(var(--c), .3); }
      .hero.none { display: flex; justify-content: center; color: var(--tx2); font-size: 13px; }
      .logo { flex: 0 0 34px; width: 34px; height: 34px; border-radius: 10px; background: #fff; display: grid; place-items: center; overflow: hidden; box-shadow: 0 2px 6px rgba(0,0,0,.35); }
      .logo.big { flex-basis: 54px; width: 54px; height: 54px; border-radius: 15px; }
      .logo img { width: 82%; height: 82%; object-fit: contain; }
      .ini { font-weight: 800; font-size: 12px; color: #1f2937; }
      .hi { flex: 1; min-width: 0; }
      .crown { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; color: rgb(var(--c)); }
      .crown ha-icon { --mdc-icon-size: 14px; }
      .hn { font-size: 15px; font-weight: 800; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .hs { display: flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--tx2); margin-top: 1px; }
      .hb { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }
      .hb .go { margin-left: auto; }
      .hb .chip .dot { margin-right: 3px; }
      .price { font-size: 30px; font-weight: 900; letter-spacing: -.02em; line-height: 1; color: var(--hi); font-variant-numeric: tabular-nums; text-shadow: 0 0 20px rgba(var(--c), .45); }
      .price small { font-size: .55em; vertical-align: top; margin-left: 1px; }
      .price u { text-decoration: none; font-size: .45em; font-weight: 700; margin-left: 3px; color: var(--tx2); }
            .chip { display: inline-flex; align-items: center; gap: 2px; padding: 2px 7px; border-radius: 8px; font-size: 10.5px; font-weight: 800; background: rgba(var(--ink),.08); color: var(--tx2); }
      .chip ha-icon { --mdc-icon-size: 13px; }
      .chip.down { color: rgb(74,222,128); background: rgba(74,222,128,.12); } .chip.up { color: rgb(248,113,113); background: rgba(248,113,113,.12); }
      .go { display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; border-radius: 10px; font-size: 11.5px; font-weight: 800; color: #fff; background: rgba(var(--c), .35); box-shadow: inset 0 0 0 1px rgba(var(--c), .6); }
      .go ha-icon { --mdc-icon-size: 15px; }

      .chart { padding: 6px 4px 0; }
      .chart svg { width: 100%; height: 70px; display: block; }
      .chart .min { fill: none; stroke: rgb(var(--c)); stroke-width: 2; vector-effect: non-scaling-stroke; }
      .chart .avg { fill: none; stroke: rgba(var(--ink),.45); stroke-width: 1.2; stroke-dasharray: 4 3; vector-effect: non-scaling-stroke; }
      .chart .pt { fill: #fff; stroke: rgb(var(--c)); stroke-width: 2; vector-effect: non-scaling-stroke; }
      .chart.nodata { display: flex; align-items: center; gap: 8px; font-size: 11.5px; color: var(--tx2); padding: 8px 10px; border-radius: 12px; background: rgba(var(--ink),.04); }
      .leg { display: flex; flex-wrap: wrap; justify-content: space-between; row-gap: 2px; font-size: 10px; color: var(--tx2); }
      .leg .lk { flex: 1 0 100%; display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 12px; }
      .leg .lk > span { white-space: nowrap; }
      .leg i { display: inline-block; width: 12px; height: 3px; border-radius: 2px; vertical-align: middle; margin: 0 4px 0 0; }
      .chart.cv .plot { position: relative; padding: 0 46px 0 40px; }
      .chart.cv .area { position: relative; touch-action: pan-y; cursor: crosshair; }
      .chart .grid { fill: none; stroke: rgba(var(--ink),.14); stroke-width: 1; stroke-dasharray: 2 3; vector-effect: non-scaling-stroke; }
      .yl, .ev { position: absolute; transform: translateY(-50%); font-size: 10px; font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1; white-space: nowrap; }
      .yl { left: 0; width: 36px; text-align: right; color: var(--tx2); }
      .ev { right: 0; padding: 2px 4px; border-radius: 6px; }
      .ev.m { color: #fff; background: rgba(var(--c), .55); box-shadow: inset 0 0 0 1px rgba(var(--c), .8); }
      .ev.a { color: var(--tx2); background: rgba(var(--ink),.08); }
      .hov { display: none; position: absolute; inset: 0; pointer-events: none; }
      .hov .vl { position: absolute; top: 0; bottom: 12px; width: 1px; background: rgba(var(--ink),.35); }
      .hov .hd { position: absolute; width: 8px; height: 8px; border-radius: 50%; transform: translate(-50%, -50%); }
      .hov .hm { background: rgb(var(--c)); box-shadow: 0 0 0 2px #fff; }
      .hov .ha { background: rgba(var(--ink),.7); box-shadow: 0 0 0 2px rgba(0,0,0,.4); }
      .tip { position: absolute; top: -6px; display: flex; flex-direction: column; gap: 2px; padding: 6px 8px; border-radius: 10px; background: rgba(15,23,32,.92); color: #fff; font-size: 11px; white-space: nowrap; box-shadow: 0 6px 18px rgba(0,0,0,.35); z-index: 2; }
      .tip b { font-size: 11px; }
      .tip i { display: inline-block; width: 10px; height: 3px; border-radius: 2px; vertical-align: middle; margin-right: 5px; }
      .tip .la { background: repeating-linear-gradient(90deg, rgba(255,255,255,.7) 0 3px, transparent 3px 5px); }
      .chart.cv .leg { padding: 0 46px 0 40px; }
      .stc { margin: 2px 0 8px; padding: 6px 4px 4px; border-radius: 12px; background: rgba(var(--ink),.04); cursor: default; }
      .stc .chart { padding-top: 4px; }
      .lm { background: rgb(var(--c)); } .la { background: repeating-linear-gradient(90deg, rgba(var(--ink),.5) 0 3px, transparent 3px 5px); }

      .sec { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 800; color: var(--tx2); text-transform: uppercase; letter-spacing: .05em; margin-top: 2px; }
      .sec ha-icon { --mdc-icon-size: 16px; color: rgb(var(--c)); }
      .sec span { margin-left: auto; text-transform: none; letter-spacing: 0; font-weight: 600; }
      .list { display: flex; flex-direction: column; gap: 6px; }
      .row { display: grid; grid-template-columns: 22px 34px 1fr auto; align-items: center; gap: 8px; padding: 8px 10px 8px 6px; border-radius: 14px; background: rgba(var(--ink),.04); box-shadow: inset 0 0 0 1px rgba(var(--ink),.05); cursor: pointer; transition: background .2s; }
      .row:hover { background: rgba(var(--ink),.07); }
      .row.first { box-shadow: inset 0 0 0 1px rgba(var(--c), .35); }
      .row.open { background: rgba(var(--c), .1); box-shadow: inset 0 0 0 1px rgba(var(--c), .5); }
      .rk { text-align: center; font-weight: 900; font-size: 13px; color: var(--tx2); }
      .row.first .rk { color: rgb(var(--c)); }
      .ri { min-width: 0; }
      .rn { display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .star { --mdc-icon-size: 14px; color: #facc15; flex: 0 0 auto; }
      .rs { display: flex; align-items: center; gap: 4px; font-size: 11px; color: var(--tx2); margin-top: 1px; white-space: nowrap; overflow: hidden; }
      .dot { display: inline-block; flex: 0 0 7px; width: 7px; height: 7px; border-radius: 50%; }
      .dot.fresh { background: #4ade80; box-shadow: 0 0 5px #4ade80; } .dot.mid { background: #fbbf24; } .dot.old { background: #64748b; }
      .bar { height: 3px; border-radius: 2px; background: rgba(var(--ink),.07); margin-top: 5px; overflow: hidden; }
      .bar i { display: block; height: 100%; border-radius: 2px; background: linear-gradient(90deg, rgba(var(--c), .4), rgb(var(--c))); }
      .rp { text-align: right; font-size: 17px; font-weight: 900; font-variant-numeric: tabular-nums; line-height: 1.1; }
      .rp small { font-size: .6em; vertical-align: top; } .rp u { text-decoration: none; font-size: .55em; color: var(--tx2); margin-left: 2px; }
      .rp em { display: block; font-style: normal; font-size: 10.5px; font-weight: 700; color: rgb(248,113,113); }
      .rupt { font-size: 11px; font-weight: 800; color: #f87171; padding: 2px 6px; border-radius: 6px; background: rgba(248,113,113,.12); }
      .det { grid-column: 1 / -1; display: flex; flex-direction: column; gap: 8px; padding: 6px 4px 2px 30px; animation: din .3s ease; }
      @keyframes din { from { opacity: 0; transform: translateY(-4px); } }
      .addr { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--tx2); }
      .addr ha-icon { --mdc-icon-size: 15px; }
      .fcs, .svs, .acts { display: flex; flex-wrap: wrap; gap: 5px; }
      .fc { display: inline-flex; gap: 5px; align-items: baseline; padding: 3px 8px; border-radius: 8px; font-size: 12px; background: rgba(var(--c), .14); box-shadow: inset 0 0 0 1px rgba(var(--c), .35); font-variant-numeric: tabular-nums; }
      .fc b { font-size: 10.5px; color: rgb(var(--c)); } .fc em { font-style: normal; color: #f87171; }
      .sv, .sv24 { display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 8px; font-size: 11px; color: var(--tx2); background: rgba(var(--ink),.05); }
      .sv ha-icon, .sv24 ha-icon { --mdc-icon-size: 14px; }
      .sv24 { align-self: flex-start; color: #4ade80; background: rgba(74,222,128,.1); }
      .acts a { display: inline-flex; align-items: center; gap: 4px; padding: 6px 12px; border-radius: 10px; font-size: 12px; font-weight: 800; background: rgba(var(--ink),.08); }
      .acts ha-icon { --mdc-icon-size: 16px; }
      .none { padding: 10px; font-size: 12px; color: var(--tx2); text-align: center; }
      @container (max-width: 360px) { .price { font-size: 25px; } .htk { font-size: 10.5px; } .logo.big { flex-basis: 44px; width: 44px; height: 44px; } .hero { gap: 9px; padding: 10px; } .rp { font-size: 15px; } }
      /* ---------- vue compacte ---------- */
      .cw { gap: 8px; padding: 10px 12px; }
      .chead { display: flex; align-items: center; gap: 8px; }
      .chead > ha-icon { --mdc-icon-size: 20px; color: rgb(var(--c)); }
      .ct { font-weight: 800; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cpills { margin-left: auto; display: flex; gap: 3px; flex-wrap: wrap; justify-content: flex-end; }
      .cref { flex: 0 0 28px; width: 28px; height: 28px; }
      .cref ha-icon { --mdc-icon-size: 17px; }
      .chead .cpills + .cref, .chead .ct + .cref { margin-left: 4px; }
      .chead .ct + .cref { margin-left: auto; }
      .cp { padding: 3px 8px; border-radius: 8px; font-size: 10.5px; font-weight: 800; color: rgb(var(--c)); background: rgba(var(--c), .1); }
      .cp.on { color: #fff; background: rgba(var(--c), .55); box-shadow: 0 2px 8px -3px rgb(var(--c)); }
      /* carte étroite : les carburants passent sur une deuxième ligne */
      @container (max-width: 380px) { .chead { flex-wrap: wrap; row-gap: 6px; } .chead .ct { flex: 1; min-width: 0; } .chead .cpills { order: 5; flex: 1 0 100%; justify-content: flex-start; margin-left: 0; } .chead .vsw { margin-left: auto; } }
      .ctab { display: flex; flex-direction: column; border-radius: 12px; overflow: hidden; box-shadow: inset 0 0 0 1px rgba(var(--ink),.07); }
      .cth, .cr { display: grid; grid-template-columns: 30px 1fr auto 40px; align-items: center; gap: 8px; padding: 6px 8px; }
      .cth { font-size: 11px; font-weight: 800; color: var(--tx2); background: rgba(var(--ink),.05); }
      .cth span:nth-child(3), .cth span:nth-child(4), .cth .cs:nth-child(3), .cth .cs:nth-child(4) { text-align: right; }
      .cs { all: unset; cursor: pointer; font: inherit; color: inherit; } .cs:hover, .cs.on { color: rgb(var(--c)); }
      .cr { border-top: 1px solid rgba(var(--ink),.06); transition: background .2s; }
      .cr:hover { background: rgba(var(--c), .08); }
      .cr.clk { cursor: pointer; } .cr.ro, .row.ro { cursor: default; } .cr.ro:hover { background: none; } .row.ro:hover { background: rgba(var(--ink),.04); }
      .cr.open { background: rgba(var(--c), .10); }
      .cdet { display: flex; flex-direction: column; gap: 8px; padding: 4px 10px 10px 46px; animation: din .3s ease; }
      .mob { --mdc-icon-size: 13px; vertical-align: -2px; margin-right: 3px; color: rgb(var(--c)); }
      .clogo { width: 26px; height: 26px; border-radius: 8px; background: #fff; display: grid; place-items: center; overflow: hidden; }
      .clogo img { width: 84%; height: 84%; object-fit: contain; }
      .clogo .ini { font-size: 10px; }
      .cn { min-width: 0; display: flex; flex-direction: column; }
      .cn b { display: flex; align-items: center; gap: 3px; font-size: 12.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cn small { font-size: 10.5px; color: var(--tx2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cpz { display: flex; align-items: center; gap: 5px; justify-content: flex-end; font-size: 13px; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .cdot { width: 9px; height: 9px; border-radius: 50%; background: transparent; }
      .cdot.g { background: #4ade80; box-shadow: 0 0 6px #4ade80; } .cdot.r { background: #f87171; box-shadow: 0 0 6px #f87171; }
      .cj { text-align: right; font-size: 11px; font-weight: 800; color: var(--tx2); }
      .cj.ok { color: #4ade80; } .cj.mid { color: #fbbf24; } .cj.old { color: #94a3b8; }
      /* ---------- coût du plein ---------- */
      .pc { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; }
      .htk { font-size: 11.5px; color: var(--tx2); white-space: nowrap; font-variant-numeric: tabular-nums; }
      .htk b { color: var(--hi); font-weight: 800; }
      .rp .tk { display: block; font-size: 11px; font-weight: 700; color: var(--tx2); }
      .rp .tkb { display: block; font-size: 16px; font-weight: 900; }
      .rp.hist, .cpz.hist { cursor: pointer; }
      .rp.hist:hover, .cpz.hist:hover .cpm { text-decoration: underline dotted rgba(var(--c), .8); text-underline-offset: 3px; }
      .cpz { flex-direction: column; align-items: flex-end; gap: 0; }
      .cpm { display: flex; align-items: center; gap: 5px; }
      .cpz small { font-size: 10.5px; font-weight: 700; color: var(--tx2); }
      .cpz small.d { color: rgb(248,113,113); }
      .fc i { font-style: normal; font-size: 10.5px; color: var(--tx2); margin-left: 2px; }
      /* ---------- bascule liste / carte ---------- */
      .vsw { display: inline-flex; gap: 2px; padding: 2px; border-radius: 10px; background: rgba(var(--ink),.06); margin-left: 8px; }
      .vsw.sm { margin-left: 4px; }
      .vb { width: 28px; height: 24px; border-radius: 8px; display: grid; place-items: center; color: var(--tx2); }
      .vb ha-icon { --mdc-icon-size: 16px; }
      .vb.on { color: #fff; background: rgba(var(--c), .55); }
      .sec .vsw + * { margin-left: 0; }
      /* ---------- carte des stations ---------- */
      .mapw { position: relative; isolation: isolate; z-index: 0; border-radius: 14px; overflow: hidden; box-shadow: inset 0 0 0 1px rgba(var(--ink),.08); background: rgba(var(--ink),.04); }
      .map { position: absolute; inset: 0; background: transparent; font: inherit; }
      .mapmsg { position: absolute; inset: 0; display: grid; place-items: center; font-size: 12px; color: var(--tx2); padding: 12px; text-align: center; }
      .map .leaflet-container, .map.leaflet-container { background: transparent; font: inherit; }
      .map.dk .leaflet-tile-pane { filter: invert(1) hue-rotate(180deg) brightness(.9) contrast(.85) saturate(.6); }
      .fpw { background: none; border: 0; }
      .fpin { position: absolute; left: 0; top: 0; transform: translate(-50%, calc(-100% - 7px)); display: flex; align-items: center; gap: 4px; padding: 3px 7px 3px 3px; border-radius: 10px; white-space: nowrap;
        background: rgba(15,23,32,.92); color: #fff; font-size: 12px; font-weight: 800; font-variant-numeric: tabular-nums; box-shadow: 0 3px 10px rgba(0,0,0,.4), inset 0 0 0 1.5px rgba(var(--c), .7); cursor: pointer; }
      .fpin::after { content: ""; position: absolute; left: 50%; bottom: -6px; transform: translateX(-50%); border: 6px solid transparent; border-bottom: 0; border-top-color: rgba(15,23,32,.92); }
      .fpin .fl { width: 20px; height: 20px; border-radius: 6px; background: #fff; display: grid; place-items: center; overflow: hidden; }
      .fpin .fl img { width: 86%; height: 86%; object-fit: contain; } .fpin .fl .ini { font-size: 8px; }
      .fpin.g { background: #15803d; box-shadow: 0 3px 12px rgba(21,128,61,.55), inset 0 0 0 1.5px #4ade80; } .fpin.g::after { border-top-color: #15803d; }
      .fpin.r { box-shadow: 0 3px 10px rgba(0,0,0,.4), inset 0 0 0 1.5px #f87171; }
      .fpin.x { opacity: .65; }
      .fpin .fst { --mdc-icon-size: 13px; color: #facc15; }
      .fhome { position: absolute; transform: translate(-50%, -50%); width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; color: #fff; background: rgba(var(--c), .85); box-shadow: 0 0 0 3px rgba(var(--c), .3), 0 2px 8px rgba(0,0,0,.4); }
      .fhome ha-icon { --mdc-icon-size: 16px; }
      .leaflet-popup-content-wrapper { border-radius: 12px; background: rgba(15,23,32,.95); color: #e6f2f5; box-shadow: 0 8px 24px rgba(0,0,0,.45); }
      .leaflet-popup-tip { background: rgba(15,23,32,.95); }
      .leaflet-popup-content { margin: 10px 12px; font: 12px/1.35 var(--paper-font-body1_-_font-family, inherit); }
      .fpop { display: flex; flex-direction: column; gap: 3px; min-width: 170px; }
      .fpop > b { font-size: 13px; } .fpop small { color: rgba(220,235,240,.65); font-size: 11px; }
      .fpp { display: flex; flex-direction: column; gap: 1px; margin: 3px 0; font-variant-numeric: tabular-nums; } .fpp > span:first-child { font-size: 15px; font-weight: 900; }
      .fpa { display: flex; gap: 6px; margin-top: 4px; }
      .fpa a, .fpa button { flex: 1; text-align: center; padding: 5px 8px; border-radius: 8px; font-size: 11.5px; font-weight: 800; color: #fff !important; background: rgba(var(--c), .45); }
      .fpa button { background: rgba(255,255,255,.12); }
      .leaflet-control-attribution { font-size: 9px; background: rgba(15,23,32,.6) !important; color: rgba(255,255,255,.7); } .leaflet-control-attribution a { color: rgba(255,255,255,.85); }
      .leaflet-bar a { background: rgba(15,23,32,.85); color: #fff; border-bottom-color: rgba(255,255,255,.1); }
      :host([data-tone="light"]) .leaflet-control-attribution, :host([data-tone="theme"][data-dark="0"]) .leaflet-control-attribution { background: rgba(255,255,255,.7) !important; color: #334155; }
      :host([data-tone="light"]) .leaflet-control-attribution a, :host([data-tone="theme"][data-dark="0"]) .leaflet-control-attribution a { color: #0f172a; }
      :host([data-tone="light"]) .leaflet-bar a, :host([data-tone="theme"][data-dark="0"]) .leaflet-bar a { background: #fff; color: #0f172a; }
      @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
      /* ---------- thèmes : clair / couleurs du thème Home Assistant ---------- */
      :host([data-tone="light"]) ha-card { --ink: 15,23,42; --tx: #0f172a; --tx2: rgba(15,23,42,.62); --hi: #0f172a; }
      :host([data-tone="theme"]) ha-card { --tx: var(--primary-text-color); --tx2: var(--secondary-text-color); --hi: var(--primary-text-color); }
      :host([data-tone="theme"][data-dark="0"]) ha-card { --ink: 15,23,42; }
      :host([data-tone="light"]) .price, :host([data-tone="theme"][data-dark="0"]) .price { text-shadow: none; }
      :host([data-tone="light"]) .go, :host([data-tone="light"]) .cp.on, :host([data-tone="theme"][data-dark="0"]) .go, :host([data-tone="theme"][data-dark="0"]) .cp.on { background: rgb(var(--c)); }
      :host([data-tone="light"]) .logo, :host([data-tone="light"]) .clogo, :host([data-tone="theme"][data-dark="0"]) .logo, :host([data-tone="theme"][data-dark="0"]) .clogo { box-shadow: 0 0 0 1px rgba(15,23,42,.1); }
      :host([data-tone="light"]) .amb { opacity: .6; }
`;
    }
  }

  class HolmFuelCardEditor extends HTMLElement {
    setConfig(config) {
      this._config = { ...config };
      if (this._form) this._form.data = this._config;
    }
    set hass(hass) {
      this._hass = hass;
      const _l = setLang(hass, this._config); if (this._form && _l !== this._lang) { this._form.remove(); this._form = null; } this._lang = _l;
      if (!this._form) { if (!this._building) { this._building = true; this._build().finally(() => (this._building = false)); } }
      else this._form.hass = hass;
    }
    async _build() {
      let zones = [];
      try { zones = (await this._hass.callWS({ type: "carburant_holm/data", history_days: 1 })).zones || []; } catch (e) { /* */ }
      const fuels = [];
      zones.forEach((z) => z.fuels.forEach((f) => { if (!fuels.some((x) => x.value === f.key)) fuels.push({ value: f.key, label: f.label }); }));
      // enseignes présentes dans les zones (les plus représentées d'abord), puis celles déjà choisies (#18)
      const bc = {}, bl = {}, seen = new Set();
      zones.forEach((z) => z.stations.forEach((s) => { if (seen.has(s.id)) return; seen.add(s.id); if (s.in_zone === false || !s.brand_key || s.brand_key === "_none") return; bc[s.brand_key] = (bc[s.brand_key] || 0) + 1; bl[s.brand_key] ||= s.brand_label || s.brand; }));
      const brands = Object.keys(bc).sort((a, b) => bc[b] - bc[a] || bl[a].localeCompare(bl[b])).map((k) => ({ value: k, label: `${bl[k]} (${bc[k]})` }));
      (this._config.brands || []).forEach((k) => { if (!bc[k]) brands.push({ value: k, label: k.replace(/_/g, " ") }); });
      const f = document.createElement("ha-form");
      f.hass = this._hass;
      f.schema = locSchema([
        langField(),
        { name: "entry_ids", selector: { select: { multiple: true, mode: "list", options: zones.map((z) => ({ value: z.entry_id, label: z.title + (z.mobile ? _(" (mobile)") : "") })) } } },
        { name: "layout", selector: { select: { mode: "list", options: [{ value: "full", label: _("Complète (meilleur prix, tendance, classement)") }, { value: "compact", label: _("Compacte (tableau des stations)") }, { value: "map", label: _("Carte (stations sur une carte)") }] } } },
        { name: "title", selector: { text: {} } },
        { name: "theme", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: _("Automatique (suit le mode clair / sombre)") }, { value: "dark", label: _("Sombre") }, { value: "light", label: _("Clair") }, { value: "theme", label: _("Couleurs de mon thème Home Assistant") }, { value: "glass", label: _("Verre (fond transparent et flou)") }] } } },
        { type: "grid", name: "", schema: [
          { name: "fuel", selector: { select: { mode: "dropdown", options: fuels } } },
          { name: "rows", selector: { number: { min: 3, max: 20, mode: "box" } } },
        ] },
        { name: "fuels", selector: { select: { multiple: true, mode: "list", options: fuels } } },
        { name: "sort", selector: { select: { mode: "dropdown", options: [{ value: "default", label: _("Classement, puis mes favorites (par défaut)") }, { value: "price", label: _("Prix le plus bas d'abord (tout mélangé)") }, { value: "distance", label: _("Plus proche d'abord") }, { value: "updated", label: _("Mise à jour la plus récente d'abord") }, { value: "name", label: _("Nom (A → Z)") }] } } },
        { name: "station_click", selector: { select: { mode: "dropdown", options: [{ value: "details", label: _("Afficher le détail de la station") }, { value: "maps", label: _("Ouvrir l'itinéraire (Google Maps)") }, { value: "none", label: _("Rien (lecture seule, aucun lien)") }] } } },
        { type: "grid", name: "", schema: [{ name: "show_chart", selector: { boolean: {} } }, { name: "chart_values", selector: { boolean: {} } }, { name: "show_favorites", selector: { boolean: {} } }, { name: "favorites_only", selector: { boolean: {} } }] },
        { type: "expandable", name: "", title: "Carte des stations", icon: "mdi:map-outline", schema: [
          { type: "grid", name: "", schema: [{ name: "show_map", selector: { boolean: {} } }, { name: "map_height", selector: { number: { min: 160, max: 900, step: 10, mode: "box", unit_of_measurement: "px" } } }] },
          { name: "default_view", selector: { select: { mode: "dropdown", options: [{ value: "list", label: "Liste des stations" }, { value: "map", label: "Carte des stations" }] } } },
        ] },
        { type: "expandable", name: "", title: "Enseignes", icon: "mdi:filter-variant", schema: [
          { name: "brands", selector: { select: { multiple: true, mode: "list", options: brands } } },
          { name: "include_unbranded", selector: { boolean: {} } },
        ] },
        { type: "expandable", name: "", title: "Plein et réservoirs", icon: "mdi:gas-station-outline", schema: [
          { type: "grid", name: "tank_sizes", schema: fuels.map((x) => ({ name: x.value, selector: { number: { min: 1, max: 300, step: 1, mode: "box", unit_of_measurement: "L" } } })) },
          { name: "tank_display", selector: { select: { mode: "dropdown", options: [{ value: "both", label: "Prix au litre et coût du plein" }, { value: "tank_only", label: "Coût du plein seulement" }, { value: "per_liter", label: "Prix au litre seulement" }] } } },
          { name: "tank_delta_ref", selector: { select: { mode: "dropdown", options: [{ value: "best", label: "La station la moins chère" }, { value: "first", label: "La première station de la liste" }] } } },
        ] },
      ]);
      const L = { language: _("Langue"), sort: _("Tri des stations"), entry_ids: _("Zones (une ou plusieurs, réunies dans la carte)"), station_click: _("Clic sur une station"), entry_id: _("Zone"), title: _("Titre (optionnel)"), fuel: _("Carburant affiché par défaut"), rows: _("Stations dans le classement"), fuels: _("Onglets carburants (vide = tous)"), show_chart: _("Courbe de tendance"), chart_values: _("Valeurs sur la courbe"), show_favorites: _("Afficher mes favorites"), layout: _("Présentation"), theme: _("Apparence"), favorites_only: _("Compacte : uniquement mes favorites") };
      Object.assign(L, { show_map: _("Afficher le bouton Carte"), map_height: _("Hauteur de la carte (px)"), default_view: _("Vue au départ"), tank_display: _("Affichage des prix"), tank_delta_ref: _("Écart en € calculé par rapport à"), brands: _("Enseignes affichées (vide = toutes)"), include_unbranded: _("Inclure les stations sans enseigne identifiée") });
      const FL = Object.fromEntries(fuels.map((x) => [x.value, _("Réservoir {f} (L)", { f: x.label })]));
      f.computeLabel = (s) => (L[s.name] ? _(L[s.name]) : FL[s.name] || s.name);
      const cfg0 = { ...this._config };
      if (!cfg0.entry_ids && cfg0.entry_id) cfg0.entry_ids = [cfg0.entry_id];
      f.data = { layout: "full", theme: "auto", rows: 6, show_chart: true, chart_values: true, show_favorites: true, station_click: cfg0.layout === "compact" ? "maps" : "details", show_map: true, default_view: "list", tank_display: "both", tank_delta_ref: "best", include_unbranded: true, ...cfg0 };
      f.addEventListener("value-changed", (e) => {
        this._config = { ...e.detail.value };
        delete this._config.entry_id;
        if (!this._config.language) delete this._config.language;
        if (!this._config.entry_ids || !this._config.entry_ids.length) delete this._config.entry_ids;
        if (!this._config.brands || !this._config.brands.length) delete this._config.brands;
        if (this._config.include_unbranded !== false) delete this._config.include_unbranded;
        if (this._config.tank_sizes) {
          const t = Object.fromEntries(Object.entries(this._config.tank_sizes).filter(([, v]) => Number(v) > 0).map(([k, v]) => [k, Number(v)]));
          if (Object.keys(t).length) this._config.tank_sizes = t; else delete this._config.tank_sizes;
        }
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: JSON.parse(JSON.stringify(this._config)) }, bubbles: true, composed: true }));
      });
      this._form = f;
      this.appendChild(f);
    }
  }

  if (!customElements.get("holm-fuel-card")) customElements.define("holm-fuel-card", HolmFuelCard);
  if (!customElements.get("holm-fuel-card-editor")) customElements.define("holm-fuel-card-editor", HolmFuelCardEditor);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === "holm-fuel-card")) {
    setLang(document.querySelector("home-assistant")?.hass);
    window.customCards.push({ type: "holm-fuel-card", name: _("HOLM Carburant"), description: _("Prix des carburants autour de chez vous : meilleur prix, tendance, classement et favorites."), preview: false });
  }
  console.info(`%c HOLM-FUEL %c ${VERSION} `, "background:#f59e0b;color:#fff;border-radius:3px 0 0 3px", "background:#123;color:#fff;border-radius:0 3px 3px 0");
})();
