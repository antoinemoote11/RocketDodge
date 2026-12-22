# Rocket Dodge — design validé

## Origine (Antoine, 22 déc. 2026)

Jeu mobile 9:16 créé autrefois sur Godot, supprimé par erreur, jugé
« assez addictif » par Antoine. Remake décidé ensemble : prototype PWA
d'abord, testable sur son téléphone, dépôt GitHub, portage Godot ensuite
seulement si le feeling est bon.

## Concept d'origine — à garder

- Fusée qui avance du bas vers le haut de l'écran
- Fond espace noir étoilé
- Astéroïdes de différentes formes : glacés, en terre, en lave
- Ils apparaissent du haut et descendent jusqu'en bas, but : les éviter
- Le pouce déplace la fusée de gauche à droite
- Léger facteur d'accélération à chaque astéroïde évité

## Décisions v1 (22 déc. 2026)

- Nom de travail : **Rocket Dodge** (Antoine n'a pas redonné le nom
  d'origine ; renommable)
- Pas de tirs, pas de bonus, pas de vies : retrouver la sensation d'origine
  avant d'ajouter quoi que ce soit
- Score = astéroïdes évités ; record local
- Vitesse ×(1 + 0,02 × score), intervalle d'apparition 0,98 s → 0,38 s
- Génération avec passage garanti : jamais de mur infranchissable
- Collision indulgente (rayon réduit) pour que les esquives de justesse
  soient gratifiantes

## En attente

- Retour d'Antoine après test sur son téléphone : sensation de pilotage,
  vitesse de départ, lisibilité des trois types d'astéroïdes
- Ses idées d'ajouts éventuels (bonus, types spéciaux, niveaux…)
- Décision de portage Godot / APK

## Historique

- v1 (22 déc. 2026) : première version en ligne, jugée à ~3 FPS par Antoine
  sur son téléphone. Cause probable : halos en gradients recréés à chaque
  image, flou d'arrière-plan par-dessus le canvas animé, résolution trop
  haute, et vérification visuelle de l'agent tournant dans son navigateur.
- v2 (22 déc. 2026) : halos pré-rendus en sprites, vignette pré-rendue,
  suppression des flous, résolution plafonnée à 1,6×, moins de particules,
  compteur FPS affiché pour le diagnostic. Gameplay inchangé.
- v3 (22 déc. 2026) : verdict d'Antoine sur la v2 « vraiment pas mal
  j'adore ». Ajouts demandés par lui : bouton pause en pleine partie et
  déplacement haut/bas en plus de gauche/droite. Zone verticale limitée
  à la moitié basse (y 340 à 852 sur 960) pour garder la lecture du jeu.
- v4 (22 déc. 2026) : Antoine a choisi la maquette B « sci-fi élégante »
  (« La B est stylé ») contre la recommandation A. Fusée redessinée dans
  ce style, pré-rendue en sprite haute résolution au chargement pour ne
  pas retomber dans le problème de FPS de la v1. Gameplay et collisions
  inchangés.
- v5 (22 déc. 2026) : QA visuelle de la v4 propre (ailes symétriques,
  cockpit centré, flamme alignée sur la tuyère) ; seul défaut relevé, un
  astéroïde entrant réduisait le contraste du HUD. Voile sombre ajouté en
  haut de l'écran, version plus lisible.
- v6 (22 déc. 2026) : Antoine a repéré que les ailes n'avaient pas de
  collision et a choisi la collision partielle : intérieur des ailes
  solide, bouts indulgents. Largeur de collision ~102 px, sous les
  118 px du passage garanti, donc aucun passage impossible.
- v7 (22 déc. 2026) : Antoine a validé la v6 (« Parfait tout
  fonctionne ! ») puis choisi la maquette A plasma cyan pour la flamme,
  contre B réaliste orange et C cartoon. Jet animé en couches
  translucides, longueur liée à la vitesse, particules cyan.
- v8 (22 déc. 2026) : QA visuelle de la v7 : jet trop rectangulaire,
  cœur trop opaque, étincelles quasi invisibles. Profil en goutte,
  naissance étroite dans la tuyère, étincelles renforcées.
- v9 (22 déc. 2026) : Antoine a validé le jet v8 (« Oui parfait »)
  puis demandé une police plus sci-fi ; première série de maquettes jugée
  pas assez travaillée, deuxième série avec traitement complet, choix A
  Orbitron chrome premium contre B Audiowide néon et C Chakra Petch HUD.
  Orbitron hébergée localement (OFL) et mise en cache pour le hors ligne.
- v10 (22 déc. 2026) : QA visuelle du menu v9 : la fusée masquait le
  record au-dessus de JOUER et les flèches d'aide, HUD en doublon au
  menu. Fusée recentrée en héros du menu, HUD masqué au menu, capitales
  espacées, astéroïdes du menu atténués.
- v11 (22 déc. 2026) : Antoine a fourni l'image de lancement du jeu
  et demandé un menu Jouer / Record / Boutique / Quitter après l'image.
  Splash skippable au toucher, Record = meilleur score, Boutique =
  « bientôt disponible » en attendant ses idées de contenu, Quitter =
  écran À bientôt.
- v12 (22 déc. 2026) : correctifs de relecture visuelle v11 (splash,
  flamme sur JOUER, astéroïdes sur les textes, panneaux translucides).
- v13 (22 déc. 2026) : Antoine a demandé de supprimer du menu les
  pastilles Glacé/Terreux/Lave et le surtitre Évite/Survis/Accélère.
- v14 (22 déc. 2026) : Antoine a aussi fait supprimer l'accroche et
  l'aide au pouce du menu ; il ne reste que titre, fusée et boutons.
- v15 (22 déc. 2026) : Antoine a demandé un onglet « Comment jouer »
  au-dessus du titre du menu, avec les explications du jeu.
- v16 (22 déc. 2026) : Antoine a voulu des bonus en Boutique payés en
  pièces gagnées selon la distance/multiplicateur, avec son idée de
  Rétrécissement 5 min. Prix relevés par lui : Rétrécissement 500,
  Bouclier 750, Ralentissement 600, Pièces doublées 1000. Gain =
  score + score × (multiplicateur - 1), doublé si bonus actif.
