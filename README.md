# Rocket Dodge 🚀

Prototype PWA 9:16, remake du jeu mobile qu'Antoine avait créé sur Godot
puis supprimé par erreur.

**Concept d'origine, gardé tel quel :** une fusée avance du bas vers le haut
de l'écran sur un fond spatial noir étoilé. Des astéroïdes glacés, terreux et
de lave descendent du haut de l'écran. Le pouce déplace la fusée de gauche à
droite pour les éviter, et chaque astéroïde évité accélère légèrement le jeu.

## Jouer

Ouvrir le lien GitHub Pages sur le téléphone, puis « Ajouter à l'écran
d'accueil » pour l'installer comme une appli. Fonctionne hors ligne après la
première visite, mises à jour automatiques.

## Prototype v43

- Écran 9:16, fond étoilé en parallaxe, nébuleuses, lignes de vitesse
- Fusée pilotée au pouce (déplacement relatif, inclinaison dans les virages)
- Astéroïdes glacés, terreux et de lave, formes et cratères générés
- +1 point par astéroïde évité, vitesse ×(1 + 0,02 × score),
  apparitions de plus en plus rapprochées, passage toujours garanti
- Record sauvegardé sur le téléphone, sons synthétisés, vibration au crash
- Aucun tir, aucun bonus : la simplicité addictive d'origine d'abord

La suite se décidera après le test d'Antoine sur son téléphone.
Un portage Godot avec APK Android reste possible si le feeling est bon.

V2 : optimisation des performances après le premier test sur téléphone
(halos pré-rendus, suppression du flou d'arrière-plan, résolution plafonnée,
compteur FPS affiché en bas à gauche).

V3 (demandes d'Antoine après son retest, « vraiment pas mal, j'adore ») :
bouton pause en pleine partie (reprendre / recommencer / menu, pause
automatique si on quitte l'appli) et fusée pilotable aussi en haut/bas,
dans la moitié basse de l'écran.

V4 : nouvelle fusée « sci-fi élégante » choisie par Antoine parmi trois
maquettes (coque bleu nuit et argent, cockpit cyan en goutte, grandes ailes
balayées, lignes lumineuses), pré-rendue en sprite pour garder les FPS.
Icône assortie.

V5 : voile sombre en haut de l'écran pour garder le HUD lisible quand un
astéroïde passe derrière (repéré en QA visuelle), compteur de version
plus contrasté.

V6 : collision partielle des ailes (choix d'Antoine) : la partie
intérieure des ailes est solide, les bouts restent indulgents.

V7 : jet plasma cyan (maquette A choisie par Antoine) : couches
translucides ondulantes, cœur blanc-cyan, étincelles cyan, icône assortie.

V8 : forme du jet corrigée après QA visuelle (profil en goutte, naissance
étroite dans la tuyère, cœur moins opaque, étincelles plus visibles).

V9 : police Orbitron chrome premium (choix d'Antoine parmi trois
maquettes travaillées) : titre métallique argent/cyan, boutons dorés en
flèche, plaques biseautées. Police hébergée localement (SIL OFL 1.1),
donc disponible hors ligne.

V10 : composition du menu corrigée après QA visuelle : fusée au centre
(elle masquait le record et les flèches d'aide), HUD masqué au menu,
textes en capitales espacées, astéroïdes du menu en arrière-plan discret.

V11 : image de lancement fournie par Antoine (plein écran, toucher ou
2,2 s), puis menu Jouer / Record / Boutique / Quitter. Record affiche le
meilleur score, Boutique en attente de contenu, Quitter affiche un écran
« À bientôt » (une appli web ne peut pas se fermer seule).

V12 : relecture visuelle du menu v11 corrigée (consigne du splash en
pastille lisible au-dessus de la planète, flamme du menu dégagée du
bouton JOUER, astéroïdes du menu plus atténués, panneaux plus opaques).

V13 : menu épuré à la demande d'Antoine (pastilles Glacé/Terreux/Lave
et surtitre supprimés), fusée recentrée dans l'espace libéré.

V14 : menu encore épuré à la demande d'Antoine (accroche « Pilote ta
fusée… » et aide « Glisse ton pouce » avec flèches supprimées) : titre,
fusée et quatre boutons, rien d'autre.

V15 : onglet « Comment jouer » au-dessus du titre du menu, ouvrant un
panneau d'explications (pilotage au pouce, astéroïdes, score et
accélération, choc fatal, pause).

V16 : pièces et Boutique. Gain par partie = score + bonus de vitesse
(score × dépassement du multiplicateur), doublé si le bonus est actif.
Prix fixés par Antoine : Rétrécissement 500 (vaisseau -30 %, 5 min de
jeu), Bouclier 750 (encaisse un choc, stockable), Ralentissement 600
(-25 % de chute, 60 s), Pièces doublées 1000 (5 min). Chronos en temps
de jeu uniquement, tout est sauvegardé localement.

V17 : correctif visuel Boutique (boutons prix coupés à droite sur les
articles à longue description, panneau élargi, fond des panneaux plus
opaque).

V18 : panneaux défilables et Boutique compactée (sur le téléphone
d'Antoine, le panneau dépassait l'écran du navigateur, titre coupé et
bouton Retour inaccessible).

V19 : bouton MENU sur l'écran de crash, sous REJOUER (demandé par
Antoine, record 129 au passage).

V20 : phrase « Un doigt, un réflexe, on repart » supprimée de l'écran
de crash à la demande d'Antoine.

V21 : prix de la Boutique abaissés à 10 pièces chacun, temporairement,
pour qu'Antoine teste les bonus. Vrais prix à restaurer après test :
Rétrécissement 500, Bouclier 750, Ralentissement 600, Pièces doublées 1000.

V22 : explications raccourcies à la demande d'Antoine (« Évite les
astéroïdes. » suffit, phrase sur les bouts d'ailes supprimée) et titre
des panneaux plus jamais coupé en haut (centrage safe).

V23 : bouton son flottant supprimé à la demande d'Antoine ; onglet
PARAMÈTRES ajouté à côté de COMMENT JOUER au-dessus du titre, avec
l'option Son (activé/coupé, choix sauvegardé).

V24 : bonus LASER demandé par Antoine, en stock de tirs (son choix) :
chaque achat donne 10 tirs (10 pièces en prix de test, vrai prix à
fixer), canons visibles sur les ailes, double toucher (ou Espace) pour
tirer, l'astéroïde devant est détruit sans point, 10 s de recharge
entre chaque tir, stock et recharge affichés en jeu.

V25 : correctifs QA visuelle v24 (icône ✖️2 alignée avec les autres
articles, titre PIÈCES DOUBLÉES sur une ligne, pastille pièces plus
lisible).

V26 : emoji explosion 💥 supprimé à la destruction laser (jugé « si
peu pro » par Antoine) ; l'explosion en particules suffit.

V27 : musique synthétisée en direct (mélange choisi par Antoine entre
synthwave spatial et ambient planant : boucle Am–F–C–G, basse pulsée,
arpège doux, nappes planantes), tempo qui monte légèrement avec la
vitesse, volume réduit au menu et en pause, coupée par l'option Son.

V28 : cumul de boucliers plafonné à 3 (demande d'Antoine) ; bouton
Boutique désactivé au maximum, statut « STOCK MAX · ×3 », stock
existant ramené à 3 si supérieur.

V29 : deux modes de jeu (demande d'Antoine). JOUER ouvre le choix
INFINI (jeu actuel) ou NIVEAUX : 10 niveaux débloqués dans l'ordre,
objectifs 50 à 500 points, +100 pièces à la première réussite de
chaque niveau (une seule fois), progression sauvegardée, vitesse
adaptée par niveau (départ plus rapide, montée douce, plafond loin
des vitesses du mode Infini), écran de victoire avec niveau suivant.

V30 : correctifs QA visuelle des écrans de modes (boutons INFINI /
NIVEAUX / RETOUR de même largeur, texte des tuiles de niveaux réduit
pour ne plus déborder, ligne « BONUS +100 » sur le niveau ouvert).

V31 : menu des niveaux refait en cartes verticales avec jauge
(maquette C choisie par Antoine parmi trois) : numéro en cercle,
jauge de difficulté en segments, objectif en étoile dessinée,
cadenas dessiné sur les verrouillés, coche dorée sur les réussis,
presque plus d'écriture. Liste défilable au doigt.

V32 : correctifs QA de l'écran des niveaux (barre de défilement
masquée, seule la liste des cartes défile, titre et RETOUR fixes).

V33 : menu des niveaux en néon arcade (maquette D choisie par
Antoine parmi six) : fond violet, cartes bordées de néon violet
avec halo, niveau ouvert rose lumineux, réussis cyan, jauge
cyan électrique, étoile rose, cadenas violet clair.

V34 : finitions QA du menu niveaux néon (fond violet plein
écran derrière le panneau, cadenas plus grands et plus clairs,
fondu sur les bords de la liste défilante).

V35 : Boutique noir et or (maquette D choisie par Antoine) :
cartes sombres bordées d'or, icônes dorées dessinées en
médaillon (fini les emojis), fond doré plein écran.

V36 : finitions QA Boutique (fond opaque, RETOUR doré, pièce
dessinée au lieu de l'emoji dans le solde et les prix, icônes
rétrécissement et laser agrandies).

V37 : niveaux 11 à 20 ajoutés (demande d'Antoine) : objectif
+20 par niveau après le 10 (520, 540, … 700), vitesse qui
continue de monter plus doucement après le niveau 10
(+0,06 par niveau au lieu de +0,12), bonus +100 pièces à la
première réussite comme les autres.

V38 : niveaux 21 à 30 ajoutés (demande d'Antoine) : objectif
+10 par niveau après le 20 (710, 720, … 800), vitesse qui
monte encore plus doucement après le niveau 20 (+0,03 par
niveau), bonus +100 pièces à la première réussite.

V39 : arrière-plans animés Boutique et Niveaux (demande
d'Antoine) : deux couches d'étoiles qui défilent vers le bas
à des vitesses différentes (parallaxe), scintillement,
nébuleuses violette/rose pour les niveaux et dorée pour la
Boutique. Respecte prefers-reduced-motion.

V40 : étoiles des fonds animés agrandies, plus nombreuses et
plus lumineuses (QA v39 : effet trop discret), défilement un
peu plus rapide.

V41 : correctif défilement Boutique (bug signalé par Antoine :
le overflow hidden des fonds animés bloquait le défilement du
panneau). Étoiles en position fixe, défilement par
background-position.

V42 : HUD mode Niveaux corrigé (capture d'Antoine : objectif
65/100 énorme qui masquait vitesse et record) : score réduit
en mode Niveau, record masqué dans ce mode.

V43 : premiers niveaux accélérés (verdict d'Antoine après les
3 premiers : trop lents) : départ niveau 1 à ×1,20 au lieu de
×1,00, montée +0,10 par niveau jusqu'au 10 (vitesse de fin de
niveau 10 quasi inchangée), astéroïdes un peu plus fréquents
dès le départ.
