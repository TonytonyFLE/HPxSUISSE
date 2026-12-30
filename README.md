# Hörnli School Magical : table de jeu

Table de jeu pour le JDR « HP × Suisse ». Elle remplace le Google Slides : une scène en plein écran, des personnages à glisser, des ambiances, de la météo et des états, pensée pour être partagée en visio ou sur un écran.

## Ouvrir la table

1. Sur GitHub : bouton vert **Code** puis **Download ZIP** (ou `git clone`).
2. Dézipper le dossier.
3. Double-cliquer sur `index.html`. Ça s'ouvre dans le navigateur, sans internet ni installation.

Chrome, Edge, Firefox et Safari fonctionnent.

## Jouer

| Action | Comment |
|---|---|
| Choisir une scène | Onglet **Scènes**, clic sur une carte |
| Ajouter un personnage ou un objet | Onglet **Personnages & objets** : glisser sur la scène, ou cliquer |
| Déplacer | Glisser le personnage |
| Taille | Poignée dorée du personnage sélectionné, pincement du trackpad, molette, boutons − / + ou touches `+` / `-` |
| États, PV, nom, miroir, caché… | Clic droit sur le personnage |
| Retirer | Touche `⌫` (ou `Suppr`), ou 🗑 sous le personnage |
| Annuler / rétablir | **↶ Annuler** et **↷**, ou `⌘Z` / `⇧⌘Z` |
| Ambiance (nuit, hiver, souvenir, poison…) | Menu **Ambiance** |
| Météo (neige, pluie, étincelles, feuilles) | Menu **Météo** |
| Dés | Boutons d4, d6, d20 (le résultat s'affiche en grand sur la scène) |
| Carton de chapitre | **Carton titre** |
| Partage d'écran | **Mode joueurs** ou touche `F` : plein écran, interface masquée, éléments « cachés aux joueurs » invisibles. `Échap` pour revenir |

Chaque scène garde ses personnages, son ambiance et sa météo. Tout est enregistré automatiquement dans le navigateur.

- **Sauvegarder** télécharge un fichier `.json` de la partie (à garder entre deux sessions ou pour changer d'ordinateur).
- **Charger** recharge ce fichier.
- **+ Images** ajoute des images de ton ordinateur à la bibliothèque (elles restent dans le navigateur et sont incluses dans la sauvegarde).
- **↺ Remise à 0** remet la partie à son état de départ, par exemple après une partie de test. Une fenêtre demande « Êtes-vous sûr de vouloir remettre à 0 ? » et propose (case cochée d'office) de télécharger une sauvegarde juste avant : c'est le seul moyen de revenir en arrière, ⌘Z ne l'annule pas.
  - Remis à zéro : fiches des PJ (PV, niveau, médailles, caractéristiques, maison, équipement, nom et tête choisis), poches et sac magique, cahiers des joueurs, trombinoscope / codex / potions / stickers / plan révélés, cases cochées de la Séance et des événements, horloge (lundi 07:45), scènes posées sur les 3 tables, PV des PNJ (remis au max). Les téléphones connectés redemandent leur personnage.
  - Gardé : scènes prêtes, textes de la Séance modifiés, intrigue et notes du Carnet, fiches PNJ, bibliothèque et images ajoutées, catalogue d'objets, sorts / recettes / stickers / personnes modifiés ou ajoutés, emploi du temps, langue.

## Langues : français, anglais, allemand

Menu **🌐** en haut de la barre latérale (MJ) et en haut à gauche de chaque téléphone. Chaque appareil garde sa propre langue : à une table mixte, chacun lit l'interface dans la sienne. L'interface est traduite en anglais et en allemand ; le contenu du jeu (décors, objets, sorts, potions…) se traduit au fil de l'eau. Ce qui manque reste en français. Mode d'emploi et liste des noms propres à garder tels quels : `app/i18n/LISEZMOI.md`.

## Scènes préparées (fichiers .hsmscene)

Bouton **🎬 Scènes prêtes** (ou touche `S`) : prépare tes scènes à l'avance, télécharge-les, recharge-les le jour de la partie.

1. Sur une table (de préférence une table de préparation), choisis le décor, place les personnages, règle l'ambiance et la météo.
2. **🎬 Scènes prêtes** → donne un nom et une note pour toi (jamais montrée aux joueurs). Facultatif : un **carton titre** et une **heure** à afficher au lancement. **＋ Ajouter à mes scènes**.
3. **⬇** télécharge une scène, **⬇ Tout télécharger** les met toutes dans un seul fichier `.hsmscene`.
4. Le jour J : **⬆ Importer** (ou glisse le fichier sur la scène), puis **Poser sur Table 1 / 2 / 3**. Le carton titre et l'heure se déclenchent quand la scène passe en direct (une seule fois).

- **✎** remplace une scène de la liste par ce qui est sur la table ; ▲ ▼ pour l'ordre ; 🗑 pour la retirer (⌘Z la récupère).
- Les positions sont gardées en proportion de la scène (toujours en 16:9) : elles se retrouvent sur n'importe quel écran.
- Les images ajoutées avec « + Images » sont incluses dans le fichier.
- La liste des scènes préparées est aussi gardée dans la sauvegarde de la partie.

Le fichier `.hsmscene` est du JSON lisible : `format: "hsm-scene"`, `version`, `exportedAt`, `screen` (taille de l'écran d'origine, pour info), puis `scenes[]` avec pour chacune `name`, `note`, `decor` (`id`, `name`, `group` ; le nom sert si l'id a changé), `filter`, `weather`, `title`, `clock` (`day` 0 = lundi, `min` depuis minuit) et `tokens[]` (`ref`, `name`, `x`/`y` en % de la scène, `h` en % de sa hauteur, `flip`, `states`, PV, `hidden`…), et enfin `images` pour les images perso.

## Bulles d'humeur

Une petite bulle en pixel art au-dessus d'un personnage, pour montrer ce qu'il ressent sans changer son visage : 😊 joie, 😢 tristesse, 😨 peur, 💢 colère, **!** surprise, **?** question, ❤️ cœur, 💧 gêne, 💤 sommeil, 💡 idée, 🎵 chantonne, ✨ émerveillé, **…** silence.

- **Clic droit** sur le personnage → section **Bulle d'humeur**, ou bouton **💬** sous le personnage sélectionné (palette rapide).
- **Durée** : 3 s, 6 s ou 15 s (la bulle apparaît puis s'efface toute seule), ou **📌 Fixe** (elle reste jusqu'à ce que tu la retires). La durée choisie est gardée pour les bulles suivantes.
- Recliquer sur la bulle affichée la retire ; **✕ Retirer** aussi.
- Les bulles se voient en mode joueurs et sur les téléphones. Une bulle temporaire passe devant une bulle fixe le temps de s'afficher.
- Les bulles fixes sont enregistrées avec la partie, annulables (⌘Z) et gardées dans les scènes préparées ; les bulles temporaires ne laissent aucune trace.

## Table des sons (soundboard)

Bouton **🔊 Sons** (ou touche `B`) : un panneau flottant avec les bruitages et les ambiances, pour toi seul. Il se déplace par son en-tête.

- **▶** joue un son, un 2e clic l'arrête (petit fondu). **⏹ Tout arrêter** coupe tout. Le curseur 🔈 règle le volume général.
- 89 sons rangés par catégorie : 🎺 **Cor & répartition** (le Cor des Hörnli, l'éclat de maison, l'écho de chaque maison, roulement de tambour, applaudissements), 🚪 **Portes & serrures**, ✨ **Sorts**, 🏰 **École**, 🧪 **Potions & cuisine**, 🐾 **Créatures**, ⚡ **Tension & fracas**, 🌲 **Ambiances** (en boucle : feu de cheminée, pluie, vent, vaches à l'alpage…).
- **★** met un son dans les **Favoris**, en haut du panneau. La recherche filtre par nom.
- **✚ Ajouter un son** : colle le lien direct d'un fichier `.mp3`, `.ogg` ou `.wav` d'un autre site (avec la page source, l'auteur et la licence). Il arrive dans 📎 **Mes sons** ; ✎ pour le modifier ou le retirer.

### Déclencheurs sur la scène

**Glisse un son du panneau sur la scène** (ou **📍**) : une pastille dorée 🔊 apparaît à cet endroit. Elle n'est **visible que par toi** : jamais en mode joueurs, jamais sur les téléphones.

- **Clic** : jouer / arrêter (la pastille pulse pendant le son). **Glisser** : déplacer.
- **Clic droit** : changer de son, nom affiché (pour toi), 🔁 en boucle, volume, dupliquer, retirer.
- Les pastilles appartiennent à la scène, comme les personnages : enregistrées, annulables (⌘Z), différentes sur chaque table, et gardées dans les **🎬 Scènes prêtes** (fichier `.hsmscene` compris). Changer de scène arrête leurs sons.

### Où on entend le son

- Le son sort de **ton ordinateur**. En visio, partage l'écran **avec le son** (Zoom : « Partager le son » ; Meet / Teams : partager un onglet ou cocher « son de l'ordinateur »).
- Case **📱 Aussi sur les téléphones** : les téléphones connectés jouent aussi les sons. Si un téléphone bloque le son, un bouton « 🔊 Activer le son » s'affiche : un toucher suffit.
- Dans la **🎬 Séance**, la balise `[[son:texte|nom du son]]` joue le son d'un clic (exemple au Chapitre 1, scène de la répartition).

### Sources et licences

Aucun fichier audio n'est dans le dépôt : chaque son est lu directement sur le site qui l'héberge (il faut donc internet). Tous sont libres, l'auteur et la licence sont dans le panneau (ⓘ sur chaque son, et **Sources et licences**) et dans `app/sounds.js` :

| Source | Licence |
|---|---|
| [Bibliothèque de sons Google](https://developers.google.com/assistant/tools/sound-library) (portes, ambiances, créatures, foule…) | CC BY 4.0, crédit « Google » |
| [Wikimedia Commons](https://commons.wikimedia.org/) (cor des Alpes, cor, harpe, gong, cloche, chouette, loup, marmotte, vaches…) | domaine public, CC0, CC BY, CC BY-SA (auteur noté sur chaque son) |
| [OpenGameArt](https://opengameart.org/) (sortilèges, glace, téléportation, ailes…) | CC0 |

Si un site retire un fichier, le son passe en rouge avec ⚠ : remplace-le par un son à toi.

## Trois tables

Au-dessus de la scène : **Table 1**, **Table 2**, **Table 3**. Chacune a son propre décor et ses propres personnages.

- La table marquée d'un point rouge est **en direct** : c'est elle que voient le mode joueurs et les téléphones.
- Les deux autres servent à **préparer** la suite pendant que les joueurs regardent la table en direct (bordure bleue pointillée = les joueurs ne la voient pas).
- **📡 Montrer aux joueurs** fait passer la table que tu prépares en direct, d'un coup.

## Carnet du MJ

Bouton **📖 Carnet** (ou touche `N`) : un volet à droite, visible par toi seul.

- **Notes** : notes libres de la séance.
- **Histoire** : lore, intrigue, secrets, fils en suspens (pré-rempli avec le lore du document).
- **Événements** : la liste du chapitre, à cocher. Un événement peut être lié à une scène : un clic l'affiche.
- **Fiches** : PJ et PNJ avec portrait (glisse un personnage de la bibliothèque sur la fiche), maison, INT/CHA/AGI/VOL, PV, sorts, objet fétiche, notes. 🎲 lance d20 + stat et donne le seuil atteint (10/13/16). « Poser sur la scène » ajoute le personnage avec son nom et ses PV. Les PV sont partagés entre la fiche et le personnage sur la scène : un changement d'un côté se voit aussitôt de l'autre, et sur les téléphones (les PJ sont reconnus par leur corps ou leur nom).

### Médailles de Delia (financier)

La fiche du financier (Delia) a un compteur **🏅 Médailles**, **3 au plus**. Les médailles sont **très rares** : **+1** sur un exploit ou un boss, sinon elles s'achètent au **Bureau d'évaluation** (onglet Inventaire) : 15 Batzen la première, puis environ 20 % de plus à chaque achat. Après un jet raté, **🪙 Lancer la pièce** dépense une médaille et lance une pièce : **pile = elle relance**, face = rien. Le résultat s'affiche en grand sur la scène (mode joueurs compris) et sur tous les téléphones.

Sur son téléphone, **📜 Ma fiche** montre son **médaillier** (son ancien livre de comptes) avec ses médailles et un bouton pour dépenser une médaille et lancer la pièce elle-même.

Secret du MJ, ajouté à l'onglet **Histoire** : cette chance vient d'une **bénédiction gobeline** de la Banque Cantonale Gobeline, que Delia ignore au début.

Le carnet est enregistré avec la partie et n'est jamais envoyé aux téléphones.

## Séance : le scénario relié à la table

Carnet → onglet **🎬 Séance** : la campagne, les années et les chapitres, à lire pendant la partie. Le menu en haut choisit la page : 🗺 **Campagne** (les 4 années, les 7 symboles, Samuel et le cercle, les secrets), 📅 **Année** (fil rouge, chapitres, cours, événements à cocher), 🎬 **Chapitre** (une séance). Le Chapitre 1 est écrit en exemple. 🎲 **Événements secondaires** : 7 pages de petites scènes à sortir quand on veut (arrivée en cours, couloirs, repas, salle commune, nuit, dehors, selon l'année), chacune avec son ▶ Poser la scène, ses jets et ses issues.

Une séance suit toujours le même plan : **En bref**, les **scènes** dans l'ordre, les **PNJ**, les **Déclencheurs** (si… alors…) et **À la fin**.

- Les **mots colorés** sont des balises reliées à la table. Un clic les applique sur la table que tu prépares : 🏞 décor, 🧑 personnage posé sur la scène, 🎁 objet rangé dans le Sac magique (⇧ clic : posé sur la scène), 🌗 ambiance, 🌨 météo, 🕰 heure, 🎬 scène prête, 🎞 carton titre, 🎲 jet (un d20 avec la stat de chaque PJ). Le reste du texte n'est que de la description.
- **▶ Poser la scène** (sur chaque partie dont le titre commence par « Scène » ou qui a une ligne « Décor : ») applique toute la partie d'un coup : décor, ambiance, météo, heure, carton et personnages (placés en ligne, à ajuster). Les objets restent à cliquer quand les PJ les trouvent. Si la partie contient une scène prête, c'est elle qui est posée.
- Une balise en **pointillés** est introuvable : décor pas encore généré, scène prête pas encore importée…
- **Cases à cocher** : les événements de l'année (et leurs indices dessous), les symboles, les secrets ; « jouée » sur chaque scène.
- **✎ Modifier** ouvre le texte. Une balise s'écrit `[[type:texte affiché|référence]]` (types : `lieu`, `pnj`, `objet`, `ambiance`, `meteo`, `heure`, `scene`, `titre`, `jet`). La référence est le nom ou l'id dans la bibliothèque, `mara`, `jonas`… pour un élève, `PJ` pour les trois PJ, `samedi 09:00` pour une heure, `CHA 13` pour un jet. Glisse un décor ou un personnage de la bibliothèque dans le texte : sa balise s'écrit toute seule. Mise en forme : `#` titre, `##` partie, `###` sous-titre, `>` texte à lire, `!` note pour toi seul, `-` liste, `- [ ]` case à cocher, `**gras**`.
- **✚ Nouvelle séance** part du modèle ; **↺ Texte d'origine** annule tes changements sur une page fournie ; **⤢** élargit le carnet.

Les textes de départ sont dans `app/session-data.js`. Tes changements, cases et nouvelles séances sont enregistrés avec la partie et annulables (⌘Z).

## Équipement des personnages

Chaque fiche PJ du Carnet a un bloc **Équipement** avec quatre emplacements : ⌚ **Montre**, 🧥 **Robe** (robe de sorcier, seules les finitions changent), 🧣 **Par-dessus** (pull, tablier, gilet, écharpes, facultatif) et 🪄 **Baguette**.

- Clic sur la case : la liste du **catalogue** s'ouvre (8 montres, 7 robes, 8 par-dessus dont 5 écharpes, 11 baguettes, bordure colorée selon la rareté). Survole une image pour voir son effet. Tu peux aussi **glisser n'importe quel objet** de la bibliothèque sur un emplacement.
- Chaque objet du catalogue a une **rareté** (Commun, Peu commun, Rare, Légendaire, Maudit), un **bonus**, un **effet** et, pour les montres, un **coup spécial** sur un dé haut et une **résistance**. La description s'écrit toute seule sous l'emplacement.
- Le bonus fixe de stat s'ajoute au 🎲 de la fiche, et le coup spécial de la montre s'affiche quand le dé le déclenche.
- Une résistance n'est pas une immunité : le bouton 🛡 **Résister** lance d20 + VOL contre 16 (montre commune ou peu commune), 13 (rare) ou 10 (légendaire). Réussi : dégâts divisés par 2 et effet évité.
- Le champ texte sert de surnom facultatif ; vide, c'est le nom du catalogue qui s'affiche.
- Sur le téléphone, **📜 Ma fiche** montre l'équipement sous le portrait, avec rareté et effets. La montre sert aussi de skin à l'horloge.
- Le catalogue est dans `app/equipment.js`. Les par-dessus et la Tresse apparaissent dès que leur image est déposée dans `nouveautes/objets/` avec le bon nom (`Tenue pull de ski.png`, `Tenue tablier de fromager.png`, `Tenue gilet de banquier.png`, `Echarpe Schmitelingrrr.png`, `Echarpe Pescolupi.png`, `Echarpe Zurichatt.png`, `Echarpe Barryland.png`, `Echarpe de laine des Alpes.png`, `Baguette tresse.png`).

### Modifier le catalogue (onglet Objets du Carnet)

Carnet → **Objets** : tout le catalogue, rangé par emplacement.

- **✎** ouvre un objet : nom, rareté, bonus (stat, valeur, condition), protection, cœur, coup spécial et résistance pour les montres, effet et fréquence. La description se réécrit en direct.
- **Clic sur l'image** : choisis une autre image de la bibliothèque (recherche par nom), y compris tes images ajoutées avec « + Images ». Tu peux aussi glisser une image de la bibliothèque sur l'objet.
- **✚ Nouvel objet** crée un objet dans l'emplacement ; **🗑 Retirer** le sort du catalogue ; **↺ Valeurs d'origine** annule tes changements sur un objet de base.
- Les changements sont enregistrés avec la partie (Sauvegarder / Charger), annulables (⌘Z), et arrivent tout de suite sur les fiches et les téléphones.

## Inventaire : poches et Sac magique

Carnet → onglet **Inventaire** : tout ce que les élèves transportent.

- **👝 Poches** : 3 par élève (les poches de la robe de sorcier). Une poche tient un objet, ou une pile de 3 objets identiques au plus (3 potions de soin). Utiliser un objet de sa poche = son action. La **Robe à liseré tissé** (effet « Poche secrète ») ajoute une 4e poche, cachée à toute fouille.
- **🎒 Sac magique** : **20 emplacements** (une pile d'objets identiques = 1 emplacement), le groupe y range tout ce qu'il trouve. Il est porté par Delia (réglable) et seul son porteur y fouille : en combat, sortir un objet lui prend son action (il peut le tendre à un allié à côté). Hors combat, c'est libre. Tu peux ouvrir l'accès à tout le groupe ou changer la capacité (0 = sans fond).
- **Ajouter un objet** : objets prêts (potion de soin, antidote, chocolat…), ou un objet à toi avec nom, type, quantité, effet et image (cherche dans la bibliothèque ou glisses-en une). Tu peux aussi **glisser une image de la bibliothèque** directement sur le sac ou sur une poche.
- **Ramasser sur la scène** : clic droit sur un objet posé sur la scène → **🎒 Ranger dans le sac**.
- **Déplacer** : glisse un objet d'une poche à l'autre ou vers le sac (sur une poche occupée, les deux objets s'échangent), ou utilise le menu « Déplacer… » (poches d'un PJ, sac, poser sur la scène, jeter).
- **Utiliser**, **−** / **+** gèrent la quantité ; ✎ change le nom, le type et l'effet (glisse une image sur l'objet ouvert pour changer son image).
- **Équipement** : une montre, une robe, un par-dessus ou une baguette du catalogue rangé dans le sac peut être **équipé** sur un PJ (menu « Déplacer… ») ; l'ancien équipement prend sa place. Sous chaque PJ, **→🎒** range un équipement porté dans le sac.
- Sur le téléphone, **📜 Ma fiche** montre **Mes poches** sous l'équipement et le contenu du **Sac magique** (tout le groupe le voit). Le champ texte « Bourse et divers » de la fiche reste pour l'argent et le reste.

- **💊 Soigner…** (sur un objet qui « rend X PV ») : choisis le PJ, la table lance le dé et met ses PV à jour. Soins enchaînés dans la même heure de jeu : 100 %, puis 50 %, 25 %, puis plus rien.

Tout est enregistré avec la partie et annulable (⌘Z).

## Économie : bourses, expertise gobeline, inflation

Repères complets dans Carnet → 🎬 Séance → 🗺 **Économie** (prix, boutiques, gains, équilibre, inflation, gobelins).

- **Les pièces s'empilent** : dans l'inventaire du MJ et sur le téléphone (**🪙 Ma bourse**), la somme s'affiche en piles de pièces en pixel art, une pile par valeur (50, 10, 5, 2, 1 Batzen, le moins de pièces possible : 137 = 2 × 50 + 3 × 10 + 5 + 2). Une pile s'arrête de monter à 12 pièces, le compte exact reste écrit dessous. Images dans `assets/ui/monnaie/`.
- **Médailles de Delia** : le médaillier les empile de la même façon (places libres en ombre) ; sur le téléphone, une médaille tourne sur elle-même, pile (clé UMS) puis face (visage gobelin). Quand elle en dépense une, la médaille est lancée au centre de la scène, tourne en l'air et retombe sur le résultat (pile = relance).
- **Bourse de départ** : 200 Batzen par élève au Chapitre 1 (robe 50-70, cahier 30, balai 100-300 ou location 40 à l'école, friandises 6-12). La baguette et la montre sont offertes (bon d'Éveil).
- **🏦 Bureau d'évaluation** (onglet Inventaire, sous le sac) : un objet part par le menu « Déplacer… » → 🏦. Choisis sa valeur de base (babiole 10, objet de valeur 30, précieux 60, trésor 150), coche l'audit de Delia (+2), puis 🎲 **Expertiser** : un d20 fixe l'état (×0,1 à ×2), Maître Zwick prend 10 %. Le virement arrive **6 h plus tard sur l'horloge du jeu**, dans la bourse d'un PJ ou partagé, avec un message à l'écran. ⏩ verse tout de suite.
- **Médailles** à acheter au même endroit ; case **🧚 Morwen est libérée** : plus de commission, −20 % sur les médailles.
- **Inflation** : quand l'horloge passe à l'emploi du temps de 3e année, les balises 🪙 d'achat coûtent ×1,25 (×1,6 en 4e année) ; les expertises suivent moins vite. `-40 contrebande` ou `-40 sans inflation` garde le prix écrit.
- **Stickers** : commun (+1/−1 pendant 1 tour), rare (avantage ou désavantage toute la scène), légendaire (effet unique). Jamais de soin ; un seul sticker actif par personnage ; il se décolle une fois l'effet fini.

## Sprites des joueurs (garde-robe)

Laura, Delia et Björn ont chacun un jeton par **par-dessus** (robe seule, pull, tablier, gilet, 5 écharpes) et par **pose** (de face, de dos, sort, combat). Dans la bibliothèque, seule la robe seule apparaît (*Personnages joueurs*, en haut).

- Le jeton d'un PJ **suit sa fiche** du Carnet : change le Par-dessus dans le bloc Équipement, le jeton se rhabille sur la scène et sur les téléphones. Le portrait de la fiche suit aussi.
- **Clic droit** sur le jeton : choisir la pose, **⚔️ Tous les PJ en combat** / **🕊 Tous les PJ au repos**, et **✨ Effets de tenue** pour couper les effets d'un jeton.
- La robe dessinée reste noire : sa **finition** se voit en calque (pièces rapiécées, liseré doré, surpiqûres, reflets d'aurore, liseré d'argent, ciel étoilé), avec un léger halo de la couleur de rareté.
- La **baguette** dessinée est la même pour tous : sa lueur et les étincelles (poses sort et combat) prennent la couleur de la baguette équipée (braises, gouttelettes, paillettes dorées, fumée violette…).
- Tout se règle dans Carnet → **Objets** : « Effet sur le sprite » pour une robe, « Étincelles » pour une baguette, « Sprite des PJ » pour un par-dessus.

Le trio rival (**Mara, Mattia, Jonas**) a aussi ses 4 poses (dans *Élèves et rivaux*) : même clic droit pour la pose, et « Tout le monde en combat » les inclut. Mattia et Jonas sont un peu plus grands par défaut.

Les **12 élèves nommés** (Noémie, Luca, Elif, Fabian, Ladina, Kofi, Anouk, Timo, Sophie, Jan, Chiara, Yannick) ont aussi leurs 4 poses et leurs étincelles. Les **28 figurants** sont rangés par planche (« Figurants 1re année » à « 4e année ») avec seulement *de face* et *de dos* ; leur nom dit l'année, la maison et un signe distinctif (ex. « Élève 1re · Schmitelingrrr · crapaud »), pratique pour la recherche. Planches sources : `Figurants N face.png` + `Figurants N dos.png`, 4 élèves de gauche à droite.

### Noms et têtes des joueurs

Bouton **🎭 Joueurs** : chaque joueur garde un corps (Laura, Delia ou Björn) et toutes ses tenues, mais choisit son **nom** et sa **tête**. Le MJ peut tout régler lui-même, ou cocher « Ouvrir le choix sur les téléphones » : chaque téléphone a alors un bouton **🎭 Mon perso**, le joueur envoie son choix et le MJ le valide (✓) ou le refuse (✕). Le nom remplace Laura, Delia ou Björn partout (fiche, jetons, cahier).

Les têtes se génèrent avec ChatLLM à partir du socle (prompts dans le plan des sprites) et se nomment `Laura tête Rose.png`, `Bjorn tête Bonnet.png`… ; `tools/pj_wardrobe.py` cale la tête sur le corps et la colle sur toutes les tenues et toutes les poses. Les nouveaux cheveux doivent couvrir ceux d'origine.

**Habits civils** (début de l'histoire, avant l'achat des robes) : dans 🎭 Joueurs, le bouton « 🧙 Robe / 👕 Civil » de chaque PJ, ou « 👕 Habits civils » pour tout le monde. Les planches `Laura - civil.png`, `Delia - civil.png`, `Bjorn - civil.png` (mêmes 4 poses que le socle) passent par `tools/pj_wardrobe.py` comme les autres tenues ; les têtes au choix s'y collent aussi. Tant qu'elles manquent, le jeton garde la robe.

Pour refaire ou ajouter des variantes : planches ChatLLM de 4 poses sur fond blanc, nommées `Laura socle.png`, `Delia pull.png`, `Bjorn écharpe Pescolupi.png`…, puis `python3 tools/pj_wardrobe.py "dossier des planches"` (détourage, calage sur le socle, calques robe, `assets/wardrobe.js`).

## Plan de l'école

Bouton **🗺 Plan** (ou touche `P`) : le plan complet de l'école s'ouvre, pour toi seul.

- **Clic sur une salle** : elle est révélée aux joueurs (en couleur) ; nouveau clic pour la cacher. Les couloirs vers les salles déjà connues se révèlent avec elle.
- **Clic sur un trait** : montre ou cache ce passage. Les passages secrets (pointillés verts) restent cachés tant que tu ne cliques pas dessus.
- Sur les téléphones, un bouton **🗺 Plan** apparaît dès la première salle révélée. Les joueurs n'y voient que les salles et passages révélés ; le bouton clignote quand une nouvelle salle apparaît.
- **Afficher en grand sur la scène** : le plan des joueurs passe par-dessus la scène (pour le partage d'écran). Un clic dessus le retire.
- **Tout cacher** remet le plan à zéro. Tout est enregistré avec la partie et annulable (`⌘Z`).

## Horloge de jeu et emploi du temps

Bouton **🕰** dans la barre (ou touche `T`) : l'heure de la partie, réglable à volonté.

- **Déplacements** : dans le 🗺 Plan, active **🚶 Déplacer le groupe** puis clique sur la salle où vont les joueurs. Le pion « vous êtes ici » s'y place, le chemin le plus court se révèle et l'horloge avance de **5 minutes par salle traversée** (réglable). Le bouton **+5 min** de la barre compte un déplacement hors du plan.
- **Réglage libre** : −1 h, −15, −5, +5, +15, +1 h, jour et heure exacts, « Lendemain matin », heure du couvre-feu. ⌘Z annule.
- **Emploi du temps** : cours, repas et astronomie de la semaine, modifiables ligne par ligne (jour, heures, salle). Les boutons **Année : 1re · 2e · 3e · 4e** chargent l'emploi du temps de l'année, avec les 5 matières jouées cette année-là. Chaque matière a deux gros blocs par semaine (09:00–11:30 et 14:00–16:30), et une séance de jeu couvre en général un ou deux blocs. « Emploi du temps de départ » recharge celui de l'année en cours.
  - 1re : Sortilèges, Défense, Histoire, Cuisine, Vol.
  - 2e : Sortilèges, Potions, Soins aux créatures, Botanique, Métamorphose.
  - 3e : Défense, Histoire, Potions, Droit, avec des blocs d'étude libre à la bibliothèque pour l'enquête.
  - 4e : Sortilèges, Défense, Métamorphose, une option au choix de chaque PJ et de l'étude libre, avec l'Astronomie le lundi et le mercredi soir.
- **Côté joueurs** : l'heure s'affiche en haut à droite de la scène (écran partagé et téléphones), avec le prochain cours quand il approche. Sur le téléphone, un toucher sur l'heure ouvre l'emploi du temps de la semaine.
- **Montres équipables** : dans le bloc **Équipement** de la fiche PJ du Carnet, l'emplacement ⌚ Montre choisit une des Swotch magiques. Le téléphone du joueur affiche alors l'heure dans sa montre, avec un écran digital dessous. Sur la scène, c'est la montre du premier joueur équipé (ou celle que tu choisis dans 🕰).

## Cahiers magiques des joueurs

Chaque personnage joueur (fiche PJ du Carnet) a son **cahier magique** :

- **Couverture** avec le blason de l'école et l'étiquette « Ce cahier appartient à… » où le joueur écrit son nom.
- **Sommaire**, puis **une section par cours** (Sortilèges, Métamorphose, Potions, Défense contre les forces du mal, Histoire de la magie, Droit magique, Soins aux créatures, Cuisine magique, Botanique, Astronomie, Vol sur balai).
- **Notes personnelles**, et **Notes partagées** : une section commune aux trois cahiers, où tout le groupe lit et écrit.
- Chaque section commence avec une page ; **✚ Page** en ajoute autant qu'il en faut, 🗑 en retire une.

**Avant de recevoir le cahier dans l'histoire**, le joueur n'a qu'un bouton **📝 Notes** sur son téléphone : ses notes personnelles, sans couverture, cours ni notes partagées. Dans **📓 Cahiers**, le bouton **🎁 Donner le cahier magique** (par joueur, ou « Le donner aux trois ») lui ouvre le cahier complet ; ses notes personnelles y sont déjà. **Reprendre le cahier** revient en arrière sans rien effacer.

Une fois le cahier donné, bouton **📓 Cahier** (le joueur choisit son personnage la première fois, comme pour « Ma fiche »). Ce qu'il écrit part vers ta table et y est enregistré ; un téléphone ne reçoit que le cahier de son personnage et les notes partagées. Le bouton clignote « nouveau ! » quand tu as écrit ou glissé quelque chose dans son cahier.

De ton côté, bouton **📓 Cahiers** (ou touche `C`) : un onglet par joueur. Tu peux lire et écrire partout, et **glisser une image** sur une page (personnage, objet, décor ou document de la bibliothèque, ou image de ton ordinateur ; bouton **🖼 Image** aussi). **🔒 Verrouiller** rend une page lisible mais non modifiable par le joueur : c'est ce qui servira plus tard à ranger les livres de cours dans le cahier.

### Trombinoscope

Dans **📓 Cahiers**, onglet **👥 Trombinoscope** : les 40 élèves (les 12 élèves nommés et les 28 figurants, avec un nom chacun), le trio rival rangé avec eux (dans « Autres élèves » tant qu'il n'a pas de maison) et le staff (directrice, bibliothécaire, concierge, infirmière, cuisinier, un prof par cours).

- **Le montrer aux joueurs** l'ajoute au sommaire de leur cahier (section « Références »), une fois le cahier donné.
- Chaque personne reste un **?** sur les téléphones tant que tu ne l'as pas révélée : clic sur sa tête, puis « Révélé aux joueurs ». **Tout révéler** / **Tout cacher** agit sur la catégorie affichée (élèves, ou profs et staff).
- Sur la fiche d'une personne, tu changes son nom, sa maison, son année, son rôle, sa description, et son image (glisse un personnage de la bibliothèque ou une image de ton ordinateur). **+ Prof ou staff** / **+ Élève** ajoute une nouvelle personne, **Retirer du trombinoscope** l'enlève.
- Le joueur ouvre une tête révélée pour la voir en grand et écrire **ses notes** sur cette personne. Tu vois ses notes dans son onglet (section Trombinoscope).

### Codex des sorts

Dans **📓 Cahiers**, onglet **📖 Codex** : 22 sorts de départ rangés par cours (sortilèges, défense, métamorphose, histoire, droit, soins aux créatures, cuisine, botanique, astronomie, vol), chacun avec sa formule, son jet (stat + seuil), le niveau à partir duquel on peut l'apprendre, et son effet.

- **Le montrer aux joueurs** l'ajoute au sommaire de leur cahier (section « Références »), une fois le cahier donné.
- Un sort reste **???** (seul son cours est visible) tant que tu ne l'as pas révélé : clic sur le sort, puis « Révélé aux joueurs ». **Tout révéler** / **Tout cacher** agit sur le cours affiché.
- Sur la page d'un sort, tu changes son nom, sa formule, son cours, son jet, son niveau et son effet. **+ Sort** en ajoute un, **Retirer du codex** l'enlève. La liste de départ est dans `app/codex.js` (`SPELLS`).
- **Dans la fiche d'un PJ** : choisis un emplacement de sort, et la fiche du 📖 Carnet prend le nom et l'effet du sort. Si tu modifies le sort ensuite, la fiche suit. Sur le téléphone, le sort est marqué ✨ dans le codex dès que l'emplacement est débloqué (même s'il n'est pas encore révélé aux autres).

### Registre des potions

Dans **📓 Cahiers**, onglet **🧪 Potions** : 10 recettes de départ (soin, antidote, vigueur, réveil, chaleur, fou rire, sommeil, glu de marmotte, brume d'invisibilité, éclat), chacune avec son effet, le seuil du jet de brassage (INT), le temps, ses ingrédients et la préparation.

- **Le montrer aux joueurs** l'ajoute au sommaire de leur cahier (section « Références »), une fois le cahier donné.
- Une recette reste **???** tant que tu ne l'as pas révélée (apprise en cours, ou trouvée). **Tout révéler** / **Tout cacher**.
- Sur la page d'une recette, tu changes tout, y compris les ingrédients (un par ligne : `🌼 Edelweiss séché ×2`). **+ Recette** en ajoute une, **Retirer du registre** l'enlève. La liste de départ est dans `app/potions.js` (`RECIPES`).
- **🎒 Sac magique** : un clic range un ingrédient (ou une fiole déjà brassée) dans le sac du groupe.
- Chez le joueur, chaque ingrédient a une case : cochée d'office s'il a un objet du même nom dans ses poches ou dans le sac, sinon il la coche lui-même. Quand tout est coché, la recette passe en **✅ Prête à brasser** (filtre « Prêtes »). Tu vois ses cases dans son onglet.

### Album de stickers

Dans **📓 Cahiers**, onglet **🃏 Stickers** : l'album du groupe, avec 23 cases de départ (9 communs, 2 holo, 12 maudits, les images du groupe Stickers de la bibliothèque), chacune avec un nom, une rareté et l'effet quand on le colle.

- **Le montrer** le met dans le cahier de tout le groupe, ou d'un seul joueur (Laura, la collectionneuse) : choisis dans la liste.
- Une case reste vide (juste son numéro) tant que le sticker n'est pas trouvé. Quand il l'est : clic sur la case, puis « Trouvé : collé dans l'album ». Sur le téléphone, il apparaît avec un « nouveau ! » et le bouton du cahier clignote.
- Sur une case, tu changes le nom, la rareté, l'effet, l'image (glisse une image de la bibliothèque ou de ton ordinateur), et sa place (◀ ▶). **+ Case** en ajoute une, **Retirer de l'album** l'enlève. La liste de départ est dans `app/album.js` (`STICKERS`).
- Le compteur « 12 / 23 » et le décompte par rareté sont en haut de l'album.

Les cahiers sont enregistrés avec la partie (navigateur et fichier de sauvegarde). Ils ne sont pas concernés par **↶ Annuler**, pour qu'une annulation n'efface jamais les notes des joueurs.

### Manuels de cours, examens, bulletin et répartition

Trois onglets de plus dans **📓 Cahiers** (code : `app/ecole.js`).

**📘 Manuels** : l'école prête ses manuels, chapitre par chapitre. Choisis un cours, puis **Partager** un chapitre : il apparaît dans la section de ce cours, dans le cahier de chaque joueur (une fois le cahier donné), en lecture seule, avec un « nouveau ! » sur le bouton du cahier. Le joueur passe du manuel (« Ch. 1 · … ») à ses propres notes (« 🖋️ Mes notes »). **Reprendre** le retire. Tu modifies le titre, le numéro, le texte (ligne vide = paragraphe, `**gras**`) et tu glisses des images (bibliothèque ou ordinateur). **+ Chapitre** en ajoute un, **Partager tout le cours** partage d'un coup. Un chapitre de départ par cours (deux en Sortilèges et en Histoire), à retoucher : `MANUELS` dans `app/ecole.js`.

**📝 Examens** : des QCM et des associations, écrits dans un petit format texte :

```
? Que dit-on pour appeler son balai ?
+ Bäse, chumm !        ← bonne réponse (plusieurs « + » = plusieurs bonnes réponses)
- Lyfta !              ← mauvaise réponse

& Associe chaque formule à son sort
Lioht ! = Lumière      ← paires « gauche = droite », mélangées sur le téléphone
Lyfta ! = Lévitation
```

Les questions mal écrites sont signalées en rouge sous la zone de saisie ; **👁 Aperçu téléphone** montre la copie telle que la verront les joueurs. Coche les joueurs, puis **▶ Lancer l'examen** : un bouton **📝 Examen · à faire !** clignote sur leur téléphone. Le joueur répond et **rend sa copie** ; la table corrige (les bonnes réponses ne partent jamais vers les téléphones) et range la note dans ses Résultats d'examens. Notes à la suisse : 1 à 6 au demi-point, 4 = suffisant (QCM : 1 point par question ; association : 1 point par paire). Tu vois les notes arriver en direct ; **⏹ Ramasser les copies** ferme l'examen. Décoche « Montrer la note… » pour que le joueur ne voie sa note qu'après coup, dans son cahier. Examens de départ : formules de 1re année, le Cor et les sept flux, théorie du vol (`TESTS`).

**QCM de répartition** (« Le Cor des Hörnli t'écoute ») : un examen spécial où chaque réponse penche pour une maison (`- [Barryland] Je reste avec lui`). Le téléphone ne montre ni les maisons ni le résultat (« Le Cor a écouté… »). De ton côté, un décompte par maison pour chaque PJ, la ou les maisons en tête surlignées. Un clic sur une maison **souffle dans le Cor** : un éclat de la couleur de la maison (rouge Barryland, vert Schmitelingrrr, bleu nuit Pescolupi, jaune Zurichatt) jaillit sur la scène et sur les téléphones avec le nom de la maison, et la maison est écrite dans la fiche du PJ. Le QCM n'est qu'une tendance : tu peux souffler n'importe quelle maison, avec ou sans QCM.

**🎓 Bulletin** : un onglet par PJ, avec ⌀ et total de points.
- **⭐ Comportement** : chaque point gagné ou perdu avec sa raison (+10, −5… ou un nombre libre), daté par l'horloge de jeu. **Ajouter** au joueur ou **À tout le groupe**. Total du joueur, et total par maison (en haut).
- **🎓 Résultats d'examens** : les notes des examens arrivent seules ; **Ajouter la note** pour un oral, un TP ou une note de cours. ✕ retire une ligne.

Côté joueur, le sommaire du cahier a une partie **Scolarité** : Résultats d'examens (moyenne et notes) et Comportement (total et raisons). Tout est enregistré avec la partie, hors de **↶ Annuler**. La remise à zéro efface partages, copies, notes, points et répartition, mais garde les chapitres et examens que tu as écrits ou modifiés.

## Suivre la scène sur téléphone

Bouton **📱 Téléphones** : un QR code s'affiche. Les joueurs le scannent avec l'appareil photo et leur téléphone montre la scène en direct (sans l'interface ni les éléments « cachés aux joueurs »). Les lancers de dés et le carton titre apparaissent aussi chez eux. Mieux vaut tenir le téléphone à l'horizontale.

- La connexion passe de navigateur à navigateur (PeerJS) : rien n'est stocké en ligne, mais il faut internet des deux côtés.
- Les téléphones chargent les images depuis la version publiée sur GitHub Pages (`https://tonytonyfle.github.io/HPxSUISSE/`). Si l'adresse change, modifie la balise `hsm-public-url` dans `index.html`.
- Les images ajoutées avec « + Images » sont envoyées directement aux téléphones.
- Bouton **📜 Ma fiche** sur le téléphone : chaque joueur choisit son personnage une fois, puis voit sa carte (PV, niveau, sorts débloqués ou 🔒, objet magique, compétences, stats, inventaire). Elle se met à jour dès que tu modifies la fiche dans le Carnet. Les notes MJ et les PNJ ne sont jamais envoyés.
- Certains réseaux d'entreprise bloquent les connexions pair à pair : dans ce cas, le partage d'écran reste la solution.

## La Coupe du Hörnli (jeu de soirée)

Le dossier `jeux/coupe/` contient un party game indépendant de la table : le château est le plateau, chaque cours est un mini-jeu. Une fois publié, il s'ouvre à l'adresse du site suivie de `jeux/coupe/`.

- **Sur la télé** : ouvrir la page sur le Mac, partager l'écran, puis chacun scanne le code avec son téléphone. Une à quatre maisons, l'ordinateur joue les autres.
- **Seul** : « Essayer seul sur cet appareil ».
- **Mini-jeux seuls** : le bouton du même nom, sans plateau, avec un classement aux points.
- **Cinq plateaux**, à choisir avant la partie, avec les mêmes dés, objets et mini-jeux : le château (trouver l'étoile), le village alpin (investir dans sept commerces), le HMS Express (remonter le train), le lac aux étoiles (pêcher et aborder en bateau) et la forêt suspendue (grimper quatre étages). Les cases et règles des quatre derniers sont dans `plateaux.js`, leur décor 3D dans `mondes.js`, leurs écrans et leur histoire dans `plateaux-ui.js`.
- **Le plateau du château** : 16 salles que l'on traverse, 86 cases, un dé de 1 à 10, trois boutiques, dix objets, six sacs surprise à ramasser et un événement par tour dès le deuxième.
- **La vue** : glisser pour tourner et incliner, molette ou pincement pour zoomer. Au clavier, `F` plein écran, `V` plateau entier, flèches, `+`, `-` et `0`. Le téléphone de la maison qui joue peut aussi bouger la vue de la télé.
- **Vingt-deux mini-jeux** (deux par matière), tirés au sort sans remise : Les sept plumes, Le code des plumes, La dose et le poison (un vingt-et-un), Le frein de la dernière chance, Au plus proche, La frise de Meylan, Le slalom des cerceaux, L'objet a changé, Le maléfice brûlant, Ça déborde !, Le guichet du greffier, La clause interdite, La constellation perdue, Le placard de Dufaux, L'ombre captive, La bête muette, Avis de recherche, Le grand caquelon, En trois gestes, Les lierres rivaux, La tige capricieuse, La séquence d'étoiles. Les règles sont dans `moteur.js`, les écrans et tutoriels dans `tele.js`, `manette.js`, `tuto.js`, `lot2.js`, `lot3.js` et `lot4.js`. La bête muette n'est tirée au sort qu'à partir de deux vraies personnes (`humains: 2`). Dans La clause interdite, l'ordinateur parle en écrivant des indices à la télé.
- **Avatars** : les 48 socles sont au choix pour toutes les maisons.
- **L'histoire** (`recit.js`) : le diaporama du début, une ligne par scène (décor, acteurs, place, réplique). Il avance seulement avec les flèches, un toucher ou un téléphone. Les phrases de chaque heure de la nuit sont dans `CHRONIQUE`.
- **Les langues** (`langues.js`) : français, allemand et anglais, une ligne par texte. Chaque appareil choisit la sienne ; un téléphone prend d'abord celle de la télé. Après un changement de phrase en français, corriger la même phrase dans ce fichier.
- **Les tutoriels** (`tuto.js`) : une démonstration sur la télé et un essai pour rien sur le téléphone, pour chaque mini-jeu.
- **Les règles** (`moteur.js`) : cases, prix, objets, questions chiffrées, dates de la frise. Après un changement, lancer `node jeux/coupe/tests/simuler.js 300 6`, avec `village`, `train`, `lac` ou `foret` à la fin pour les autres plateaux.
- **La version** : après un changement, augmenter le `?v=` des fichiers dans `jeux/coupe/index.html`, pour que la télé et les téléphones chargent la même version.
- **La musique** (`son/`) : trois morceaux libres. Auteurs et licences dans [`son/LISEZMOI.md`](jeux/coupe/son/LISEZMOI.md), à garder si le jeu est partagé.

## Ajouter des images pour de bon

**Le plus simple :** dépose tes nouvelles images dans le dossier [`nouveautes/`](nouveautes/LISEZMOI.md) (lieux, personnages, objets, documents) depuis GitHub (**Add file → Upload files**). Elles sont ensuite intégrées avec :

```bash
python3 tools/add_new.py
```

qui détoure, découpe, range, ajoute au catalogue sans toucher au reste, puis vide `nouveautes/`. Le même dossier contient des modèles de prompts dans le style de la table.

**Tout regénérer** depuis ton dossier source :

Les images sources (PNG) restent sur ton ordinateur. Le dossier `assets/` contient les versions WebP légères générées à partir d'elles.

Pour regénérer après avoir ajouté des images dans ton dossier `PNG` :

```bash
pip install pillow numpy scipy
python3 tools/build_assets.py "/chemin/vers/RPG HP X Suisse/PNG" assets
```

Le script :
- range les cartes par lieu selon leur nom (Bâle, Lörrach, Donjon, Forêt…) ;
- retire le faux fond en damier des planches de personnages ;
- découpe chaque planche en personnages séparés ;
- écrit `assets/manifest.js`, la liste que lit la table.

Les catégories se règlent en haut du script (mots-clés et dossiers).

## Structure

```
index.html          la table
app/app.js          logique (scènes, jetons, états, météo, dés, sauvegarde)
app/clock.js        horloge de jeu, emploi du temps, montres
app/inventory.js    inventaire : poches des PJ et Sac magique
app/session.js      onglet Séance : texte à balises reliées à la table
app/session-data.js campagne, années et chapitres de départ
app/sounds.js      table des sons : catalogue (liens et licences), panneau, déclencheurs sur la scène
app/app.css         style
assets/maps/        décors (WebP)
assets/views/       documents plein écran (fresque, album, blasons…)
assets/sprites/     personnages et objets découpés (WebP transparents)
assets/thumbs/      vignettes
assets/manifest.js  catalogue généré
nouveautes/         boîte de dépôt des nouvelles images
tools/              scripts de conversion (build_assets.py : tout ; add_new.py : nouveautés)
```
