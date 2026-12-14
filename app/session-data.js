/* Textes de départ de l'onglet « Séance » du Carnet (voir app/session.js pour la syntaxe des balises).
   Trois niveaux : la campagne (1 page), l'année (1 page par année, avec les événements à cocher),
   le chapitre (1 page par séance, toujours le même plan : En bref, Scènes, PNJ, Déclencheurs, À la fin).
   Le MJ peut tout modifier dans la table (✎ Modifier) : ses changements sont gardés dans la partie,
   ce fichier reste le texte d'origine. */
window.HSM_SESSION_TEMPLATE = `# Chapitre {n} — Titre

## En bref
- **Objectif** : …
- **Ce que les PJ doivent obtenir** : …
- **Durée** : …
- **Carton d'ouverture** : [[titre:Chapitre {n} — Titre|Sous-titre]]
> Texte d'ouverture à lire.

## Scène 1 — Nom de la scène
Décor : [[lieu:nom du décor|]] · [[ambiance:jour|normal]] · [[heure:lundi 09:00|lundi 09:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un PNJ|]]
> Ce que tu lis en arrivant.
**Ce qui se passe** : …
**Jets** : [[jet:CHA 13]] pour …
**Ce qu'on y trouve** : [[objet:un objet|]]
**À fouiller** : le tiroir du bureau [[jet:INT 12]] : [[objet:un sticker|]] · sous le banc : [[or:une pièce|+1]]

## PNJ
- **Nom** : ce qu'il veut. Comment il parle.

## Déclencheurs
- Si les PJ …, alors …

## À la fin
- **Points de maison** : …
- **Objets et stickers gagnés** : …
- **Secrets révélés** : …
- **À préparer pour la suite** : …
`;

window.HSM_SESSION_DATA = [
/* ================================================================ CAMPAGNE */
{ id: 'campagne', kind: 'campagne', text: `# La campagne : les quatre années

! Tout ce qui est sur cette page est pour toi seul. Les joueurs le découvrent au fil des années.

## L'arc en un coup d'œil
- **1re année, l'École** : détendue, découverte. Adversaire : Mara et son trio. On apprend que le cercle de l'edelweiss existe et que A. R. est vivant.
- **2e année, la Forêt** : détendue, aventure. Adversaire : Ozrik et les gobelins manipulés. Le cercle vole les symboles des flux, un par un. On découvre la tour du cercle à l'orée de la forêt, et le peuple oiseau du village suspendu.
- **3e année, le Sceau** : la peur monte. Adversaire : la Chimère, et quelqu'un qui la guide. Le Sceau du Cervin lâche, les 7 flux se dérèglent. La trappe de la tour s'ouvre enfin sur le sous-sol du cercle.
- **4e année, le Cervin** : danger, quête. Adversaire : le cercle de l'edelweiss, puis son vrai chef, Samuel Kägi. Il faut faire sonner le [[objet:Cor des Alpes|Cor des alpes]] avant eux.

## Le grand fil
Il y a 777 ans, le Cor des Alpes a sonné depuis le Cervin et a posé un Sceau qui tient les 7 flux en équilibre. Le Sceau s'use et doit être renouvelé en faisant sonner le Cor à nouveau. Il tient grâce à **sept symboles des flux**, un par flux, cachés aux quatre coins de la Suisse.
Le **cercle de l'edelweiss** (pin à sept pétales, [[objet:le symbole du cercle|s-edelweiss-a-7-petales-01]]) veut réunir les sept symboles et faire sonner le Cor à sa façon, pour prendre le contrôle des flux. Chaque symbole arraché fragilise le Sceau ; au quatrième, il se brise.
! L'edelweiss brodé sur les tenues du trio rival n'est pas celui du cercle, et c'est voulu : il ne doit pas mener directement au cercle.

## Les 7 symboles : qui les a, et quand
- [ ] **Argent** : coffre n°13, [[lieu:UMS Bâle|Coffre 13 UMS]]. Volé l'été avant la 2e année ; Delia trouve le coffre vide à la rentrée.
- [ ] **Roc** : [[lieu:ruines de la forêt|Forêt ruine]]. Fin de 2e année : Ozrik le trouve et le livre au cercle.
- [ ] **Lait** : cuisines de l'école. Début de 3e année : volé, le lait tourne dans toute l'école.
- [ ] **Vin** : vignes du Valais, près de chez Björn. Fin de 3e année : volé, Ida est blessée. C'est le quatrième : le Sceau se brise.
- [ ] **Fromage** : [[lieu:caves d'affinage|Caves d'affinage]] du village alpin. 4e année, course contre le cercle.
- [ ] **Air** : sommet du [[lieu:circuit alpin du GP|Circuit alpin balais]]. 4e année, course à balai.
- [ ] **Temps** : atelier de l'horloger Grünwald. 4e année : détruit pendant le combat, puis reforgé avec les montres des PJ et le cœur de la [[objet:Swotch Cosmique|s-swatch-magique-03]].
! Coche un symbole quand il quitte sa place. Au final, les PJ ont Fromage, Air et le Temps reforgé ; Samuel a les 4 volés. Aucun camp ne peut faire sonner le Cor seul.

## Samuel Kägi et le cercle de l'edelweiss
- **[[pnj:Samuel Kägi|s-samuel-kagi-01]]**, le vrai chef. Le gentil accompagnant de Bâle. Il ne se voit pas comme un méchant, mais comme « le seul adulte de la pièce ». 1re : élève de dernière année, bénévole à la rentrée, il repère les flux les plus forts. 2e : il a quitté l'école et paie Ozrik. 3e : assistant de Potions. 4e : il dirige le cercle dans l'ombre.
- **Sa phrase** : « Ce n'est rien, suivez le panneau. » Elle revient dans la bouche de l'élève libéré de la Chimère, à la fin de la 3e année : c'est là qu'il est démasqué.
- **Sa façade** : un membre du Conseil Fédéral Magique (à nommer), qu'il tient par un secret.
- **L'Avocat**, prof de [[pnj:Droit magique|s-frederic-ducommun-01]] : a rédigé le dossier qui a fait tomber le père de Mara. Démasqué en 4e, à l'audience de Berne.
- **L'[[pnj:Infirmière|s-margrit-hauser-01]]** : efface les souvenirs des élèves disparus. Tombe avec la Chimère, fin de 3e.
- **À décider** : d'autres membres du Conseil, Frau Vogel de l'UMS, d'anciens élèves recrutés par Samuel, quelqu'un dans l'entourage des PJ.

## Le village alpin et la gare HMS
- **Où** : sur la rive du lac, en face de l'école. On y arrive de trois façons : par les caves (du [[lieu:palier des caves|Palier des caves]] de l'école, un couloir passe sous le lac jusqu'à la [[lieu:cave d'affinage du village|Cave d'affinage du village alpin]], puis une trappe remonte au fond de la [[lieu:fromagerie|Fromagerie du village alpin]]), par le lac, ou depuis la [[lieu:gare HMS|Gare HMS du village]] en longeant la forêt.
- **Le plan** : la [[lieu:place|Place du village alpin]] au centre. À gauche, l'[[lieu:auberge|Auberge du village alpin]] et la fromagerie. À droite, l'[[lieu:épicerie|Épicerie du village alpin]] (les ingrédients) et l'[[lieu:atelier de balais|Atelier de balais du village alpin]]. Tout droit, la [[lieu:rue gourmande|Rue gourmande du village alpin]] (la [[lieu:boulangerie|Boulangerie du village alpin]] et le [[lieu:restaurant|Restaurant du village alpin]]), qui monte au [[lieu:belvédère|Belvédère du village alpin]] et à son [[lieu:café|Café du belvédère]].
- **La ruelle de droite** ([[lieu:ruelle de droite|Ruelle de droite du village alpin]]) descend à la gare HMS, d'où un escalier mène à l'[[lieu:embarcadère souterrain|Embarcadère souterrain]] et aux barques du lac. C'est le chemin de la rentrée.
- **La ruelle de gauche** ([[lieu:ruelle de gauche|Ruelle de gauche du village alpin]]) sort vers la lisière de la forêt. Au bout, la tombe d'Ulrich, et la tour du cercle, invisible. Les villageois n'y vont pas : « Il n'y a rien là-bas, juste le soldat. »
- **Quand** : les samedis de sortie (après-midi), le marché de Noël, et les courses du chef Lurati.
## La tour du Cercle et la tombe d'Ulrich
- **Où** : à l'orée de la forêt. On y arrive par la ruelle de gauche du village, ou depuis l'[[lieu:entrée de la forêt|Forêt entrée]] en longeant la lisière vers la droite.
- **Deux décors** : [[lieu:la tour cachée|Forêt, tombe d'Ulrich (tour cachée)]] (on ne voit que la tombe, un panneau et une clairière trop grande) et [[lieu:la tour apparente|Forêt, tombe d'Ulrich et tour]]. Le cercle a recouvert la tour d'un sort d'oubli : le regard glisse dessus. Elle apparaît à qui connaît son histoire, ou une seconde, les nuits où les flux s'agitent (Halloween).
- **La tombe d'Ulrich**, devant la porte : une pierre moussue, avec son épée rouillée plantée dedans. Sur la pierre, en vieux bernois : « Hie lit Ulrich von Tobel. Er hielt die Tür. » (Ici repose Ulrich von Tobel. Il a tenu la porte.) La neige n'y tient jamais.
- **L'histoire d'Ulrich** : en 1515, au retour de Marignan, le mercenaire bernois s'engage chez les Gardiens du Cor, qui gardaient la tour depuis l'année du Sceau. Une nuit de novembre, douze hommes du premier cercle de l'edelweiss viennent la prendre. Ulrich tient la porte seul jusqu'à l'aube, pendant que le dernier Gardien cache les cinq pierres des ascenseurs dans cinq épreuves. Ulrich meurt sur le seuil. Son fantôme hante le palier de l'étage 1 de l'école (EV-COUL-06). Il triple tous ses exploits, sauf celui-là : « Douze contre moi seul ! Enfin, trois. » Personne ne l'a jamais cru, alors il a fini par baisser le chiffre. C'est la seule fois où il ment vers le bas.
- **Les étages** : pas d'escalier, seulement l'ascenseur. Chaque ascenseur a un socle de sa couleur et ne monte que si l'on y pose la bonne pierre, dans l'ordre violet, bleu, vert, orange, rouge.
  - [[lieu:rez-de-chaussée|Tour, rez-de-chaussée]] : ascenseur violet. Une salle vide, un grand tapis, la poussière de cinq siècles.
  - [[lieu:1er étage|Tour, 1er étage (pièce de vie)]] : ascenseur bleu. La pièce de vie des Gardiens, la paillasse d'Ulrich, son journal de mercenaire.
  - [[lieu:2e étage|Tour, 2e étage (bibliothèque)]] : ascenseur vert. Les archives des Gardiens, et une carte de la Suisse à demi brûlée qui montre des cachettes des symboles. C'est elle que veut le cercle.
  - [[lieu:3e étage|Tour, 3e étage (atelier)]] : ascenseur orange. L'atelier où les Gardiens taillaient les pierres des ascenseurs (et les moules pour en refaire une).
  - [[lieu:4e étage|Tour, 4e étage (observatoire)]] : ascenseur rouge. L'observatoire, face au Cervin. Le socle rouge, quand on y pose la pierre, fait trembler toute la tour : en bas, le tapis se roule tout seul et une trappe s'ouvre.
  - [[lieu:rez-de-chaussée, trappe ouverte|Tour, rez-de-chaussée (trappe ouverte)]] puis [[lieu:le sous-sol|Tour, sous-sol du cercle de l'edelweiss]] : la surprise finale. Le sous-sol est le vrai repaire du cercle, sous les pieds des PJ depuis le début.
- **Le cercle et la tour** : le cercle n'a jamais su monter (il n'a pas les pierres). Il a creusé un tunnel depuis le fond de la cave d'affinage du village jusque sous la tour, et il s'est installé au sous-sol. La trappe est fermée d'en dessous. Le sort d'oubli éloigne les curieux. Le cercle ignore que les PJ montent au-dessus de lui, jusqu'au jour où la pierre rouge ouvre la trappe.
- **Le calendrier** :
  - **1re année** : des indices seulement. La lumière à l'orée de la forêt le soir de l'arrivée (Ch. 2), la tour qui apparaît une seconde le soir d'Halloween (Ch. 5), la tombe sans neige au marché de Noël (Ch. 6).
  - **2e année** : la découverte de la tour, et trois pierres : violette, bleue, verte (page 2e année).
  - **3e année** : les pierres orange et rouge, puis la trappe et le sous-sol (page 3e année).
  - **4e année** : le repaire vide de Samuel, et la tombe d'Ulrich profanée.
## La forêt et le peuple oiseau
- **Les Veilleurs** : des humains, une quarantaine en tout, qui vivent au [[lieu:village suspendu|Village suspendu]], dans les arbres vivants au cœur de la forêt. Ils veillent sur ces arbres, et sur les Ents. En retour, les oiseaux qui nichent dans les branches les bénissent : chaque Veilleur est lié à une espèce (grand-duc, corbeau, faucon, mésange, harfang…) et se transforme peu à peu, des plumes, des yeux, une voix. La métamorphose est presque permanente : les anciens ne parlent plus guère que par chants. À la base, ce sont des humains.
- **Pourquoi ils sont peu nombreux** : la bénédiction ne se transmet pas. Les enfants naissent humains et choisissent, vers seize ans, de recevoir leur première plume, ou de partir.
- **Ce qu'ils savent** : tout ce qui se passe sous les arbres. Ils ont vu les gens en gris entrer à la lisière la nuit (sans voir la tour), et les gobelins d'Ozrik creuser les ruines. Le gardien des récits garde la mémoire de la nuit d'Ulrich, racontée par les corbeaux de génération en génération.
- **Ce qu'ils craignent** : qu'on blesse les arbres vivants. Quand un arbre souffre, les oiseaux s'en vont et la bénédiction se défait : les plumes tombent, la métamorphose se bloque à mi-chemin.
- **Leur rôle dans l'intrigue** :
  - **1re année** : ils observent l'école sans se montrer (une plume grise, un chant qui imite une voix).
  - **2e année** : la corruption de l'Ent les frappe en premier. Ils soupçonnent d'abord l'école. Les PJ gagnent leur confiance, et ils confient la pierre verte de la tour.
  - **3e année** : quand le Sceau se brise, les flux déréglés accélèrent les métamorphoses. Un jeune Veilleur se transforme trop vite.
  - **4e année** : le gardien des ponts et ses aigles portent les PJ jusqu'au départ du circuit alpin, et plus tard vers le Cervin.
## Les secrets à révéler
- [ ] Le coffre n°13 contient le symbole de l'Argent (révélé en 2e, quand il est vide).
- [ ] A. R. est vivant (fin de 1re). Ancien associé du père de Mara, lié à Delia (4e).
- [ ] Le père de Mara a été écarté à cause de l'affaire du Cervin, dossier rédigé par l'Avocat (3e).
- [ ] Ozrik cherchait le Roc pour le compte du cercle (fin de 2e).
- [ ] La Chimère est un élève que les PJ connaissent (fin de 3e).
- [ ] Samuel est le chef du cercle (fin de 3e).
- [ ] La tour à l'orée de la forêt est le repaire du cercle (2e).
- [ ] Ulrich von Tobel a vraiment tenu la porte de la tour, seul contre douze (2e).
- [ ] Le sous-sol de la tour est le repaire du cercle, et ce qu'il y fait (3e).
- [ ] La Swotch Cosmique dort dans la [[lieu:salle au trésor|Salle du trésor]] du donjon, déjà visitée en 1re (4e).

## Les cours joués
- **1re** : Sortilèges, Défense, Histoire de la magie, Cuisine magique, Vol sur balai.
- **2e** : Sortilèges, Potions, Soins aux créatures, Botanique, Métamorphose.
- **3e** : Défense, Histoire de la magie, Potions, Droit magique, plus un cours hors programme.
- **4e** : Sortilèges, Défense, Métamorphose, Astronomie, plus une option par PJ.
` },

/* ================================================================ 1re ANNÉE */
{ id: 'economie', kind: 'campagne', text: `# Économie : prix, boutiques et gains

! Page pour toi seul. Les prix sont des repères : change-les ici (✎ Modifier) ou dans les balises 🪙 des chapitres. Écris toujours le prix de base (1re année) : la table applique l'inflation toute seule en 3e et 4e année.

## Les règles fixées
- **La bourse de départ** : 200 Batzen par élève au Chapitre 1 (80 UMS, 60 BCG, 60 PostFinancium). Elle paie la robe, le cahier, le balai (ou sa location) et les friandises. La baguette et la montre sont offertes par le bon d'Éveil ; les manuels sont prêtés par l'école.
- **Sac magique : 20 emplacements.** Une pile d'objets identiques compte pour un emplacement. Sac plein : on jette, on vend ou on expertise.
- **Soins enchaînés** : un objet qui rend des PV soigne à 100 %, puis 50 %, puis 25 %, puis plus rien s'il est pris dans la même heure de jeu (en combat, l'horloge ne tourne pas : c'est tout le combat). Dans l'Inventaire, utilise le menu « 💊 Soigner… » : la table calcule.
- **Médailles** : très rares. Un boss ou un exploit en donne une (bouton + de la fiche). Sinon, le Bureau d'évaluation les vend : 15 Batzen la première, puis environ 20 % de plus à chaque achat (15, 18, 22, 26, 31, 37, 45…). Toujours 3 au plus dans le médaillier.
- **Pas d'or qui tombe du ciel** : les ennemis ne lâchent pas de pièces, ils lâchent des objets. L'argent vient des banques, des expertises, des missions et des petits boulots.

## Où acheter quoi
- **Le Schräggässli (Lörrach)**, à la rentrée et pendant les vacances : robes et par-dessus (boutiques de vêtements, friperie), balais (Broom Broom Garage), cahiers, livres et papeterie (Orell Füsslium), montres et réparations (Horlogerie Grünwald), baguettes (Brot & Zauber, une seule par élève, remplacement 80 Batzen), potions (l'apothicaire).
- **Le village alpin**, les jours de sortie (samedi après-midi) : l'[[lieu:épicerie|Épicerie du village alpin]] (à droite de la place) pour les ingrédients de cuisine et de potions (prix de la grille ; le brouillard du Léman et la poussière d'étoile seulement dans l'arrière-boutique, à partir de la 2e année), des friandises et boissons, des stickers communs en paquets, du petit matériel (gants, lanterne, corde, bougies). On y va par les caves d'affinage, par le lac ou depuis la gare HMS.
- **L'école** : l'intendance de Herr Furrer (location de balai 40 Batzen l'année, robe de rechange 50 Batzen, fournitures), la buvette de la cour (friandises et boissons), l'infirmerie (soins gratuits mais lents : une nuit sur place, et un mot aux parents), le stand de la place devant l'école (produits en promotion, et des missions).
- **Le Bureau d'évaluation**, au fond du Sac magique (onglet Inventaire, 🏦) : expertise des objets précieux, vente de médailles. Tenu par la fée **Morwen**, esclave de **Maître Zwick**, gobelin estimateur.
- **La boutique de contrebande** (3e année et plus, à faire trouver) : au fond des caves d'affinage du village, tenue par un gobelin noir charbon. Prix de 1re année, sans inflation, mais rien n'est garanti (voir plus bas).

## La grille des prix (1re et 2e année)
- **Soins** (les plats soignent, les potions donnent des capacités) : plat ou portion au marché 6 à 12 Batzen · chocolat suisse 6 Batzen.
- **Potions** en boutique : facile 15 Batzen · moyenne 35 Batzen · difficile 70 Batzen.
- **Friandises et boissons** : 6 à 12 Batzen (chocolat 6, Rivellum ou Ricolum 8, assortiment 12).
- **Stickers** : paquet de 3 communs 10 Batzen · un rare (holo ou maudit) 40 Batzen chez un collectionneur · légendaire : jamais en boutique (trésor, quête, contrebande).
- **Robes** : rapiécée 50 Batzen · classique 70 Batzen · finitions peu communes 120 Batzen · rares 250 Batzen.
- **Par-dessus** (pulls, tabliers, gilets, écharpes) : 40 à 80 Batzen.
- **Balais** : location 40 Batzen l'année · Minibrum 100 · Scopa 180 · CyberBroom 300 · réglage ou réparation 15 Batzen.
- **Montres Swotch** : commune 60 · peu commune 120 · rare 250 · légendaire : pas à vendre.
- **Ingrédients** : communs 2 à 4 Batzen · peu communs 6 à 10 · rares 15 à 25.
- **Cahier magique** : 30 Batzen. Manuels d'occasion : 10 Batzen.
- **Médailles** : 15, 18, 22, 26, 31, 37, 45 Batzen…

## Gagner de l'argent
### L'expertise gobeline
Un objet précieux récupéré (après un combat, dans une cachette, dans un donjon) part par le Sac magique au Bureau d'évaluation. Dans l'Inventaire : menu « Déplacer… » → 🏦, choisis sa valeur de base, puis 🎲 **Expertiser**.
- **Valeur de base** : babiole 10 Batzen · objet de valeur 30 · objet précieux 60 · trésor 150.
- **L'état, au d20** : 1 contrefaçon (×0,1) · 2-5 très abîmé (×0,4) · 6-10 usé (×0,7) · 11-15 bon état (×1) · 16-19 excellent (×1,3) · 20 pièce de collection (×2). L'**Audit magique** de Delia avant l'envoi donne +2 au dé.
- **Commission** de Maître Zwick : 10 % (rien si Morwen est libérée).
- **Le virement** tombe 6 h plus tard sur l'horloge du jeu, dans la bourse d'un PJ ou partagé entre les trois. La table l'annonce toute seule.

### Missions et objectifs secondaires
- **Le stand de la place** : faire la promotion d'un produit (voir l'événement EV-DEH-05). 10 à 30 Batzen selon le jet, et un échantillon.
- **Réussir en double** : un PJ qui réussit deux potions ou deux plats magiques dans le temps imparti du cours garde le second pour le revendre. On revend environ 60 % du prix boutique : potion facile 9 Batzen, moyenne 20, difficile 40 ; un plat 5 à 7 Batzen (à un élève, à la buvette, à l'infirmerie).
- **Aider en situation critique** : sauver un élève, rattraper un balai fou, retrouver un objet perdu. 10 à 40 Batzen de récompense (parents reconnaissants, prof, commerçant), ou une faveur.
- **Petits boulots** : une heure au four de Kessler (15 Batzen), nettoyer les balais d'Imboden (10 Batzen), ranger la réserve de Furrer (10 Batzen). Une fois par semaine de jeu.
- **Revendre** : un objet du sac se revend à la moitié de son prix de boutique (stickers en double : 5 Batzen le commun, 20 Batzen le rare).

## L'équilibre : la règle du pouce
Vise environ **30 à 50 Batzen par PJ et par chapitre** en 1re année : un objet à expertiser par combat (en moyenne 80 % de sa valeur de base après le dé et la commission), plus une mission ou un petit boulot.
- Une **potion moyenne** (35 Batzen) = un chapitre de gains : on en garde une ou deux, pas dix. Les soins passent par les plats de Björn, et ils s'essoufflent s'ils s'enchaînent.
- Un **babiole** expertisée paie une friandise ; un **objet de valeur** paie une potion moyenne ; un **objet précieux** paie un par-dessus ; un **trésor** paie un Minibrum.
- Passer de la location au **Minibrum** prend 2 à 3 chapitres d'économies ; la **Scopa** se vise pour la 2e année ; le **CyberBroom** reste un rêve de groupe.
- Un **trésor** (150) se donne au plus une fois par année, au donjon ou au boss.
- Les **médailles** coûtent de plus en plus cher : la 4e (26 Batzen) vaut déjà un chapitre de gains pour Delia seule. Elle peut les payer avec la caisse commune.
! Si le groupe roule sur l'or, espace les trésors et donne des babioles. S'il est à sec, glisse un petit boulot ou une bonne action récompensée.

## L'inflation
- **1re et 2e année** : prix de base.
- **3e année** (la peur monte, le Sceau se fissure) : prix **×1,25**, expertises seulement ×1,1. Le groupe sent que l'argent fond.
- **4e année** (danger ouvert) : prix **×1,6**, expertises ×1,2.
! L'horloge suit l'année choisie dans 🕰 (emploi du temps de la 3e ou 4e année). Les balises 🪙 d'achat sont multipliées toutes seules ; écris « -40 contrebande » ou « -40 sans inflation » pour un prix fixe.
- **La contrebande** : prix de 1re année, sans inflation. Mais au moment d'acheter, un d20 : 1-3, l'objet est une contrefaçon (sans effet) ; 4-5, un surveillant a vu (retenue, −20 points) ; 6 et plus, tout va bien. On y trouve aussi ce qui ne se vend nulle part : stickers légendaires (200 Batzen), potions non homologuées, passe-partout.

## Les gobelins et la fée
La couleur de peau d'un gobelin dit sa spécialité :
- **Vert sapin** : banquiers et guichetiers (Maître Kragg, à la BCG).
- **Bleu glacier** : estimateurs du Bureau d'évaluation (Maître Zwick).
- **Gris granit** : gardiens des coffres et convoyeurs (ceux qui « virent » l'or).
- **Rouge cuivre** : orfèvres et forgerons (réparations, sertissage, serrures).
- **Ocre** : marchands et changeurs.
- **Noir charbon** : contrebandiers, rejetés par les autres clans.
**Morwen** est une fée minuscule, liée à Maître Zwick par une chaînette d'or à la cheville : une dette ancienne, dont elle ne parle pas. C'est elle qui porte les objets du sac jusqu'au bureau et rapporte l'avis d'expertise. Elle est polie, épuisée, et glisse parfois une remarque utile sur un objet (« Celui-là, il l'a sous-estimé. »).
- [ ] Les PJ remarquent la chaînette de Morwen (indice : elle grimace quand Zwick tire dessus).
- [ ] Les PJ apprennent la dette de Morwen (indice : le registre de la BCG, au nom d'Ozrik, l'associé d'Ida).
- [ ] Les PJ libèrent Morwen : rachat de la dette, ruse, ou procès au Droit magique. Ensuite : plus de commission, −20 % sur les médailles (case « Morwen est libérée » dans l'Inventaire), et une alliée au cœur de la banque.
` },
{ id: 'annee-1', kind: 'annee', year: 1, text: `# 1re année : l'École

## Le fil rouge
Ambiance détendue : on découvre l'école, ses règles et ses rivalités. L'adversaire de l'année est **[[pnj:Mara Zwahlen|mara]]** et son trio ([[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]]), une rivalité d'élèves. En fond, on devine le cercle de l'edelweiss sans comprendre ce qu'il veut.
! Indices à semer toute l'année : l'énigme des 7 flux en Histoire, le carnet d'Ida, le coffre n°13.

## Les chapitres
Un chapitre = une séance de jeu, avec environ deux cours quand il se passe à l'école.
- [ ] **1. La Convocation** : lettres, Bâle, banques, Lörrach, duel sur le quai.
- [ ] **2. Le Voyage** : le Zug, l'arrivée à la gare HMS et la traversée du village, les barques sur le lac, la répartition au Cor des Hörnli ; la femme en gris est à la table des profs.
- [ ] **3. Premiers cours** : Sortilèges (la femme en gris est la professeure Ammann), Histoire et l'énigme des 7 flux, Mara recrute, Jonas à la bibliothèque.
- [ ] **4. Le message codé** : l'ombre de Défense et le message 777, Lurati lit la sténo d'Ida, la plume volée, le colis de Samuel ; le premier samedi au village et à l'épicerie (facultatif).
- [ ] **5. Halloween** : la [[lieu:serre de nuit|Serre nuit]], une farce du trio qui tourne mal, une tour qui apparaît une seconde à l'orée de la forêt, l'edelweiss apparaît sur la coupole.
- [ ] **6. Le chapitre arraché** : le Vol sous la neige, la lettre filigranée de l'UMS, le marché de Noël du village et la tombe d'Ulrich, la réserve de la bibliothèque et le premier passage secret.
- [ ] **7. Fin d'année** : le Concours de Fondue, la course de balais, le donjon et la [[lieu:salle au trésor|Salle du trésor]], victoire sur le trio ; Delia apprend que A. R. est vivant.

## Les cours et les profs de l'année
- **Sortilèges** ([[lieu:salle|Salle de sortilège]]) avec [[pnj:le prof de sortilèges|s-elsbeth-ammann-01]].
- **Défense contre les forces du mal** ([[lieu:salle|Sal de défense contre les forces du mal]]) avec [[pnj:le prof de défense|s-gian-reto-tscharner-01]].
- **Histoire de la magie** ([[lieu:salle|Salle histoire de la magie]]) avec [[pnj:l'historien|s-albert-meylan-01]] : l'énigme Lait → Fromage → Temps → Argent → Vin → Roc → Air.
- **Cuisine magique** ([[lieu:salle|Salle cuisine magique]]) : le cours de Björn.
- **Vol sur balai** ([[lieu:terrain|Salle cours de vol]]) : prépare la première course.
! Samuel est en 4e année : il n'est pas réparti, il est déjà préfet. L'Avocat et l'Infirmière le connaissent depuis trois ans et lui parlent devant tout le monde, avec une familiarité qu'ils n'ont avec aucun autre élève. L'Infirmière demande aux nouveaux « quelle baguette vous a choisi » et le note.

## Sorts, certifications et étoiles
! Un sort appris en cours se révèle dans 📖 Codex (fenêtre 📓 Cahiers) ; le joueur le range dans un de ses 4 emplacements. Les leçons apparaissent dans le cahier magique au fil des chapitres : ce sont les manuels prêtés par l'école.
- **Chapitre 3**, Sortilèges (Ammann) : Lumière « Lioht ! » et Lévitation « Lyfta ! ».
- **Chapitre 4**, Défense (Tscharner) : Étincelle « Funko ! » et Bouclier d'edelweiss « Edelschild ! ». Cuisine (Lurati) : Réchauffe « Glüeh ! ».
- **Chapitre 6**, Vol (Imboden) : Appel du balai « Bäse, chumm ! », si les PJ ne l'ont pas déjà vu au premier mercredi.
- **Après la certification de Noël** (niveau 1,5, fin du Chapitre 6) : Déverrouillage « Sloz ! » (Sortilèges) et Écho du passé « Cuimhne ! » (Histoire). Ils servent dans le donjon du Chapitre 7.
- **Étoiles** : 2 à 4 par chapitre, notées dans « À la fin ». Chacune donne +1 au jet de certification, 3 au plus.
- **Certifications** : à Noël (Chapitre 6) et aux Examens (Chapitre 7). Chaque PJ choisit une matière de l'année et passe une épreuve de [[jet:13]] (d20 + la stat de l'épreuve + étoiles, 3 au plus). Réussie : +0,5 niveau, à noter dans « Certifications obtenues » sur la fiche, et les étoiles repartent à 0. Ratée : les étoiles restent, et on repasse la matière à la session suivante.

## Butin des duels entre élèves
Les élèves ne lâchent jamais d'argent. Après un duel gagné contre d'autres élèves, un PJ ramasse une babiole (au choix, ou au d6 : 6 = deux babioles). Chacune vaut 10 Batzen de base au Bureau d'évaluation, ou peut servir telle quelle.
1. [[objet:une Swotch brisée|]] : verre fêlé, aiguilles figées. Grünwald la répare (ou son apprenti, quête « Le stagiaire »). Gardée cassée, elle frémit quand un sort est lancé à moins de 3 mètres.
2. [[objet:un bouton de robe d'une autre maison|]] : la preuve du duel. Un trophée, mais −5 points si un prof le trouve sur toi.
3. [[objet:un croûton de baguette de pain|]] : arraché à une baguette fendue pendant le duel. Émietté par terre, une fois : la case devient glissante ([[jet:AGI 10]] ou Déséquilibré).
4. [[objet:un sticker froissé « Vengeance du Rival »|s-sticker-communs-01]] : un sticker commun, au dessin froissé ; l'effet est celui de la carte de l'album.
5. [[objet:une carte CFZ périmée|s-carte-cff-01]] : au dos, une adresse à Berne griffonnée. Une piste pour plus tard, ou rien du tout.

## Ingrédients de l'année
! Les ingrédients vont dans le compartiment de la Tuppermagie (onglet 🍲 Cuisine, compteurs + et −). Chaque lundi, le bouton « Panier de la semaine » ajoute 3 ingrédients de base.
- **Chapitre 2** : chocolat (chariot du train), lait d'alpage et fromage (restes du banquet, si Björn demande).
- **Chapitre 4** : farine et eau de source glaciaire (salle de Cuisine), braise de foehn (four de Lurati, [[jet:INT 13]]).
- **Chapitre 5** : herbes des alpages et edelweiss (serre), champignon fantôme (toilettes hantées, là où se cache Gloria).
- **Chapitre 6** : plume (canards du lac gelé), touffe de poils (une marmotte réveillée, si on la calme), miel de montagne (marché de Noël du village).
- **Chapitre 7** : baies sauvages (lisière de la forêt, pendant l'entraînement), cristal de roche (donjon), et le vin du Valais d'Ida pour l'Assiette valaisanne.

## Le village, la tour et la forêt
! En 1re année, la tour reste cachée : on sème des indices, on ne l'ouvre pas. Elle se découvre en 2e année, son sous-sol en 3e (page Campagne).
- **Le village** : traversé de nuit à l'arrivée (Ch. 2), visité un samedi pour l'épicerie (Ch. 4), et au marché de Noël (Ch. 6).
- **La tour** : une lumière accrochée à rien le soir de l'arrivée (Ch. 2), une tour qui apparaît une seconde le soir d'Halloween (Ch. 5), la tombe sans neige (Ch. 6).
- **Ulrich** : son fantôme vantard (EV-COUL-06) se tait d'un coup si on lui parle de sa tombe. Il ne dira rien de plus avant la 2e année.
- **La forêt** : interdite aux 1re année. Une plume grise sur un rebord de fenêtre (la messagère hirondelle), un chant qui imite la voix d'un PJ à la lisière : le peuple oiseau observe, sans se montrer.

## Événements à cocher
Coche ce qui s'est passé. Ce qui n'est pas coché reste disponible : les joueurs pourront y revenir, et tu peux leur glisser l'indice noté dessous.
- [ ] Jonas devient un allié possible (il a rendu la feuille de stickers de Laura).
  - Indice : il s'assoit seul à la bibliothèque, toujours à la même table.
- [ ] Les PJ apprennent qui est la femme en gris.
  - Indice : son nom est sur la porte d'une salle de cours ; elle les reconnaît au premier cours.
- [ ] Les PJ font le lien entre les sept traits de la lettre, de la montre et l'énigme des 7 flux.
  - Indice : en Histoire, [[jet:INT 13]] pendant le cours sur le Cor des Alpes.
- [ ] Björn déchiffre une page du carnet d'Ida.
  - Indice : le prof de Cuisine reconnaît l'écriture, une vieille sténo de cuisinier valaisan.
- [ ] Delia écrit à l'UMS au sujet de A. R.
  - Indice : Frau Vogel répond par une lettre polie et vide, mais le papier porte le filigrane de l'edelweiss.
- [ ] Laura découvre ce que fait son sticker-papillon vivant.
  - Indice : il bouge vers ce qui est caché (un passage secret, un objet).
- [ ] Les PJ trouvent un premier passage secret sur le [[lieu:plan|Passage secret]].
- [ ] Les PJ croisent Samuel à l'école et il leur rend un service.
  - Indice : il « passait par là » ; il sait toujours où ils sont.
- [ ] Les PJ gagnent un fantôme informateur sur un palier (EV-COUL-06).
- [ ] Les PJ trouvent la tombe d'Ulrich à l'orée de la forêt.
  - Indice : au marché de Noël, c'est la seule pierre sans neige, au bout de la ruelle de gauche.
- [ ] Les PJ voient la tour, même une seconde.
  - Indice : le soir d'Halloween, depuis la serre ; ou la Swotch brisée qui frémit au bout de la ruelle de gauche.
  - Indice : Seppi ou Fridolin les abordent d'eux-mêmes, par curiosité ; Gottlieb ne parle qu'à ceux qui descendent seuls aux caves.

## Quêtes secondaires à placer
- [ ] **Le stagiaire** : un apprenti de Grünwald a perdu une montre d'élève ; la retrouver rapporte un contact.
- [ ] **La serre** : une plante du prof de Botanique s'est échappée dans les toilettes hantées ([[lieu:Toilettes hantés|Toilettes hantés]]).
- [ ] **Le levain de Kessler** : il manque un ingrédient pour sa fournée de baguettes de la rentrée suivante.
- [ ] **Le stand de la place** : un fabricant installe un stand devant l'école et cherche des élèves pour sa promotion (EV-DEH-05). Premier argent gagné « honnêtement ».
- [ ] **La fée du sac** : les PJ remarquent la chaînette de Morwen, au Bureau d'évaluation (voir la page Économie).
` },

/* ================================================================ CHAPITRE 1 */
{ id: 'ch1-1', kind: 'chapitre', year: 1, num: 1, text: `# Chapitre 1 — La Convocation

## En bref
- **Objectif** : les PJ reçoivent leur convocation, se rencontrent à Bâle, retirent leur bourse dans les trois banques, font leurs achats à Lörrach et prennent le train de 17 h 12, après un premier duel sur le quai.
- **Ce que les PJ doivent obtenir** : 200 Batzen chacun (80 + 60 + 60), le Sac magique, la Tuppermagie, le Classeur à stickers, une baguette et une montre (offertes par le bon d'Éveil), une robe de sorcier, le cahier magique, et un balai (ou la décision de le louer à l'école).
- **Durée** : une longue séance (3 h 30 à 4 h). Si besoin, coupe après les banques.
- **Ton** : premier degré. La magie suisse se cache derrière une administration précise, discrète, un peu froide. L'humour vient des personnages, jamais du décor.
- **Carton d'ouverture** : [[titre:Chapitre 1 — La Convocation|Mi-août, quelque part en Suisse]]
> Mi-août. Les vacances touchent à leur fin et la Suisse fait ce qu'elle fait chaque été : elle attend la rentrée en silence. Les piscines se vident, les trains se remplissent, les listes de fournitures arrivent par la poste.
> Ce matin-là, trois lettres partent d'un bureau de Berne que personne ne connaît. Elles ne passent par aucun centre de tri. Elles arrivent pourtant à l'heure. Elles arrivent toujours à l'heure.
! **À fouiller** : chaque scène, dans tous les chapitres, a ses cachettes liées au mobilier. Quand un PJ curieux s'approche d'un meuble, il tente le jet indiqué (sans jet, il trouve). Un clic sur l'objet te demande qui le prend : les poches d'un PJ ou le Sac magique. Les stickers sont pour Laura, les plats pour la Tuppermagie de Björn, mais tout le monde peut ramasser.
! **Les stickers trouvés ont des dessins très variés** (un épi de blé, l'affiche du Concours de Fondue 1983, une citrouille…). L'image de la table n'est qu'un repère : décris le dessin comme tu veux, l'effet reste celui de la carte de l'album.
! L'Éveil : le flux d'un sorcier se stabilise vers 15 ans, et le Bureau des manifestations à Berne le sait depuis l'enfance. La bourse est répartie entre trois banques par souci de neutralité : d'où la tournée.

## L'argent de la journée
! Chaque PJ a une **bourse** (onglet 🎒 Inventaire, et sur sa fiche de téléphone). Elle commence à 0. Les balises 🪙 de ce chapitre la remplissent dans les banques et la vident dans les boutiques : un clic sur une balise sans nom te demande qui paie. Si la bourse ne suffit pas, la table le dit, et c'est le moment de marchander.
- **La bourse** : **200 Batzen** par élève, retirés dans les trois banques (80 à l'UMS, 60 à la BCG, 60 à PostFinancium). Les objets fétiches (Sac magique, Tuppermagie, Classeur) ne coûtent rien. La **baguette** et la **montre** sont réglées par le **bon d'Éveil** de la Confédération, joint à la convocation ; les **manuels** sont prêtés par l'école : ils apparaissent dans le cahier magique, chapitre par chapitre, quand un prof partage sa leçon.
- **Ce que la bourse doit payer**, au Schräggässli :
  - Une robe de sorcier (boutiques de vêtements) : **70 Batzen** la classique, **50 Batzen** la rapiécée de la friperie du fond de la ruelle (finition « Pièces rapiécées » sur la fiche).
  - Le cahier magique (Orell Füsslium) : **30 Batzen**.
  - Un balai homologué (Broom Broom Garage) : Minibrum **100 Batzen** (stable, lent), Scopa **180 Batzen** (rapide, bruyant), CyberBroom **300 Batzen** (rapide, capricieux par temps froid). Ou rien aujourd'hui : l'école loue un vieux balai **40 Batzen** pour l'année, au premier cours de Vol.
  - Les friandises du train (Chapitre 2) : **6 à 12 Batzen**.
- **Le compte** : robe, cahier et friandises font 86 à 112 Batzen. Il reste 88 à 114 Batzen : un Minibrum en rognant (robe rapiécée), ou la location à l'école et une réserve pour l'année. La Scopa demande de mettre en commun ou d'emprunter ; le CyberBroom est hors de portée d'un élève seul. C'est voulu : chaque PJ fait un choix.
- **Extras** : un paquet de 3 stickers communs (10 Batzen), un Rivellum (8 Batzen), une potion facile à l'apothicaire (15 Batzen).
! Grille complète, gains et inflation : page 🗺 **Économie** (menu Campagne).

### Si l'argent manque
- **Marchander** : [[jet:CHA 13]] pour −10 % sur un achat, une fois par boutique. Delia a l'avantage (Négociation helvétique).
- **L'occasion** : la robe rapiécée ci-dessus, ou la location du balai à l'école. Au bac d'occasion d'Orell Füsslium, un vieux traité de potions annoté pour **10 Batzen** (facultatif) : il porte les initiales **S. K.** sur la page de garde, c'est celui de Samuel.
- **Travailler** : Kessler paie [[or:une heure au four, 15 Batzen|+15]] à qui sait pétrir ([[jet:INT 11]], Björn a l'avantage). Au Broom Broom Garage, nettoyer les balais d'exposition rapporte [[or:10 Batzen|+10]].
- **Vendre** : Laura peut revendre un sticker commun en double à un enfant collectionneur, [[or:5 Batzen|+5 Laura]] sur [[jet:CHA 12]].
- **Emprunter** : PostFinancium fait un « Prêt étudiant » de 60 Batzen au plus, à rendre avec 10 % de plus à la fin de l'année. Note la dette dans « Bourse et divers » sur la fiche. Les PJ peuvent aussi se prêter entre eux.
- **Le rôle de Delia, la Financière** : elle peut tenir la caisse du groupe (les pièces mises en commun vont dans le Sac magique). Avec **Audit magique** [[jet:INT 14]], elle repère une erreur sur l'addition d'Orell Füsslium : [[or:5 Batzen rendus|+5]]. Avec **Optimisation fiscale** [[jet:INT 13]], elle pense à la détaxe : Lörrach est en Allemagne, et le formulaire vert tamponné à la douane de la gare rend [[or:la détaxe, 3 Batzen|+3 chacun]]. Avec le coupon de bienvenue de sa lettre, le prêt de PostFinancium est à 0 %.
- **Le Sac magique** : Frau Vogel le remet avec une phrase de règlement : « Relié au Bureau d'évaluation de la BCG. Capacité : vingt emplacements. » Rien à vendre aujourd'hui, mais Delia sait désormais qu'un objet précieux trouvé plus tard pourra être expertisé par le sac (onglet Inventaire, 🏦).

## Scène 1a — Delia, Zurich : la lettre recommandée
Décor : [[lieu:la cuisine de Delia|Appartement Delia]] · [[ambiance:petit matin|normal]] · [[heure:8 h|samedi 08:00]]
**Présents** : [[pnj:Delia|delia]]
> Le facteur sonne deux fois : un recommandé, il faut signer. Ta mère dort encore après sa nuit au supermarché. Tu signes pour elle, comme d'habitude. Deux enveloppes. L'une est grise, avec une croix blanche et un cachet de cire qui te chauffe les doigts. L'autre porte le logo de l'UMS, et ton nom complet, que personne n'écrit jamais en entier.
**Ce qui se passe** : la lettre de l'UMS dit qu'un **coffre n°3** est ouvert à son nom depuis sa naissance, accessible « à la date de son Éveil ». Le titulaire ne signe que de ses initiales : **A. R.**
**Décision** : réveiller sa mère ou garder la lettre. Si elle la montre, sa mère pâlit : « Je pensais qu'ils avaient oublié. » Et rien de plus.
**Jets** : [[jet:INT 13]] sur la lettre : sous la croix blanche, sept traits gravés dans le papier (les 7 flux).
**Ce qu'elle emporte** : [[objet:la convocation de Delia|]], [[objet:un jeton de banque en laiton|]], et une question : qui est A. R. ?
**À fouiller** : le tiroir à couverts, sous les factures [[jet:INT 11]] : [[objet:un ticket de tram zurichois avec un numéro griffonné|]] · sous le paillasson [[jet:AGI 12]] : [[or:un Batzen oublié|+1 Delia]] · le frigo : [[objet:un cordon bleu de la veille|s-cordon-bleu-01]].

## Scène 1b — Björn, Valais : la grand-mère qui savait
Décor : [[lieu:la cuisine de l'auberge|Maison Björn Valais]] · [[ambiance:l'aube|crepuscule]] · [[heure:5 h 30|samedi 05:30]]
**Présents** : [[pnj:Björn|bjorn]], [[pnj:grand-mère Ida|s-sprite-jobs-6-01]]
> Cinq heures et demie. Tu descends allumer le four pour le pain du jour, comme chaque samedi. Ida est déjà là, assise dans la cuisine, en manteau, le café servi pour deux. Sur la table, entre vos deux tasses, une enveloppe grise. Elle ne l'a pas ouverte. « Elle est arrivée cette nuit, dit-elle. Je l'attendais depuis l'hiver où le lait a tourné dans toutes les casseroles. »
**Ce qui se passe** : Ida est sorcière. Elle a quitté ce monde il y a quarante ans et n'en a jamais parlé à ses enfants. Elle parle d'une école où l'on apprend à « cuisiner autre chose que des plats », et d'un compte à la BCG qu'elle n'a pas touché depuis 1985.
**Décision** : Ida demande de ne rien dire aux parents : « Ils me prendraient pour une folle, ou pire, ils me croiraient. »
**Jets** : [[jet:CHA 13]] pour qu'Ida en raconte un peu plus.
**Ce qu'il emporte** : [[objet:la convocation de Björn|]], [[objet:le carnet de recettes d'Ida|]] (des pages dans une langue qu'il ne sait pas lire), [[objet:la clé du compte BCG d'Ida|]].
**À fouiller** : le garde-manger : [[objet:une part de raclette|s-raclette-01]] · la boîte à biscuits d'Ida, sur le buffet [[jet:INT 12]] : [[objet:un sticker « Concours de Fondue 1983 »|s-sticker-communs-01]] · sous l'horloge de la cuisine [[jet:INT 14]] : [[objet:une photo d'Ida jeune, en robe de sorcière|]].

## Scène 1c — Laura, Lausanne : la visite
Décor : [[lieu:le salon de Laura|Maison Laura]] · [[ambiance:après-midi|normal]]
**Présents** : [[pnj:Laura|laura]], [[pnj:Madame Gerber|s-sprite-jobs-1-03]]
> Ce n'est pas le facteur qui sonne, c'est une femme en tailleur gris, avec un porte-documents et un badge que tes parents regardent longtemps. « Madame Gerber, Département fédéral de l'Instruction. Je peux entrer ? C'est au sujet de Laura. C'est une bonne nouvelle. » Elle sourit, mais elle ne s'assied pas avant qu'on l'y invite.
**Ce qui se passe** : Gerber présente l'école comme un internat fédéral pour élèves à haut potentiel. Les papiers sont parfaits. Laura remarque que le cachet de cire a la forme d'un petit papillon, et qu'il a bougé.
**Moment clé** : quand les parents sortent chercher un stylo, Gerber parle plus bas : « Ton papillon, l'an dernier, c'était toi. Ce n'est pas grave. Mais à partir de maintenant, il faut apprendre. »
**Ce qu'elle emporte** : [[objet:la convocation de Laura|]], [[objet:le cachet-papillon vivant|s-stickers-holo-01]], son premier sticker « vivant ».
**À fouiller** : l'étagère de la chambre : [[objet:un sticker commun|s-sticker-communs-02]] · le porte-documents de Gerber, laissé ouvert pendant que les parents cherchent un stylo [[jet:AGI 13]] : [[objet:une liste de trois noms, ceux des PJ, avec un petit point devant chacun|]] · la corbeille de fruits : [[objet:une tarte aux pommes|s-tarte-aux-pommes-02]].

## Scène 2 — Le rendez-vous de Bâle
Décor : [[lieu:Schützenmattpark|Meeting point park]] · [[ambiance:jour|normal]] · [[heure:samedi 9 h|samedi 09:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel Kägi|s-samuel-kagi-01]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]], [[pnj:un élève dans une robe trop grande|fig1b]], [[pnj:un élève aux cheveux ras|fig2c]]
> Le parc est presque vide à cette heure. Une quinzaine d'adolescents attendent près de l'entrée nord, chacun avec un parent, ou seul. Personne ne parle vraiment. Tout le monde tient la même enveloppe grise. Près d'un kiosque fermé, un jeune homme en veste sombre consulte une liste sur un porte-bloc et coche des noms.
**Ce qui se passe** : Samuel vérifie les convocations, remet un [[objet:billet pour la voie 35,5|s-carte-cff-03]] (départ 17 h 12) et un [[objet:billet de zone Bâle ↔ Lörrach|s-carte-cff-02]] à chacun, et explique la tournée : les trois banques, Lörrach, puis la gare. Pour Laura, il prend deux minutes de plus.
**La confrontation** : Mara s'approche de Laura sans se presser : « Ils t'ont envoyé la dame en tailleur, hein ? Elle t'a dit que c'était une bonne nouvelle. Elle dit ça à tout le monde. » Pendant ce temps, Jonas ramasse une feuille de stickers tombée de Laura.
**Jets** : répondre à Mara [[jet:CHA 13]] · remarquer Jonas [[jet:INT 11]] · récupérer la feuille sans esclandre [[jet:AGI 10]].
! Samuel est le vrai antagoniste. Glisse un détail, pas plus : il appelle Laura par son prénom avant de regarder sa liste ; les noms des PJ ont un petit point sur son porte-bloc (« Les dossiers complets ») ; il dit « Ce n'est rien, suivez le panneau » ; il regarde Mara un instant de trop.
**À fouiller** : sous le comptoir du kiosque fermé [[jet:AGI 11]] : [[objet:un Rivellum oublié|s-rivella-jaune-01]] · la fontaine du parc : [[or:des pièces au fond|+2]] (Samuel regarde : « Ce n'est rien. ») · sous le banc où attendait Jonas [[jet:INT 12]] : [[objet:un sticker holo tombé d'une autre feuille|s-stickers-holo-02]].

## Scène 3 — La rue des banques
Décor : [[lieu:la rue cachée des banques|Quartiers des banques]] · [[heure:9 h 40|samedi 09:40]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel|s-samuel-kagi-01]]
> Une ruelle derrière l'Aeschenplatz, entre deux immeubles de bureaux. Une porte sans plaque. Derrière, la même rue, mais plus ancienne : façades de grès, enseignes en laiton, et trois bâtiments qui se font face comme s'ils ne se parlaient plus depuis longtemps. Au fond, un vieux composteur orange boulonné au mur.
**Ordre libre**, 10 à 20 minutes en tout. Total de la journée : **200 Batzen par élève**, assez pour la liste à condition de choisir (voir « L'argent de la journée »).
**À fouiller** : le vieux composteur orange : [[objet:un billet composté en 1985|s-carte-cff-02]] (l'année où Ida a fermé son compte) · la gouttière entre les deux banques [[jet:AGI 12]] : [[objet:un sticker maudit qui grimace|s-stickers-maudits-02]].

### UMS : le coffre de Delia
Décor : [[lieu:le guichet de l'UMS|UMS Guichet]] puis [[lieu:le coffre n°3|Coffre 3 UMS]] · Présente : [[pnj:Frau Vogel|s-employes-de-gare-02]]
Marbre, silence, des employés qui parlent bas. Frau Vogel vérifie chaque document deux fois. Bourse : [[or:80 Batzen chacun|+80 chacun]]. Négocier un geste de bienvenue : [[jet:CHA 14]] pour [[or:+20 Batzen|+20]] à qui a négocié.
**Dans le coffre n°3** : le **Sac magique** (le sac du groupe, 20 emplacements, déjà dans l'onglet Inventaire : Delia le porte ; « relié au Bureau d'évaluation de la BCG », dit Vogel), [[objet:un livre de comptes vierge|]], [[objet:une photo pliée « A. R., 2011 »|]].
**Indice** : le [[lieu:coffre n°13|Coffre 13 UMS]] voisin est scellé de l'edelweiss à sept pétales. « Ce coffre n'est pas ouvert à la clientèle », répond Vogel, un peu trop vite.
**À fouiller** : le présentoir de brochures : [[objet:la brochure « Prêt étudiant 10 % »|]] · la corbeille sous le guichet de Frau Vogel [[jet:AGI 14]] : [[objet:un brouillon de lettre au filigrane d'edelweiss|]].

### BCG : le compte d'Ida
Décor : [[lieu:le guichet de la BCG|BCG guichet]] puis [[lieu:le coffre|Coffre 3 BCG]] · Présent : [[pnj:Maître Kragg|s-gobelins-banquiers-01]]
Une banque vieille de quatre siècles, tenue par des gobelins courtois, précis, qui n'oublient rien. Leur peau dit leur métier : vert sapin au guichet, gris granit aux coffres, bleu glacier au Bureau d'évaluation (voir la page Économie). Bourse : [[or:60 Batzen chacun|+60 chacun]].
**Le Bureau d'évaluation** : si Delia demande à quoi sert le lien avec son sac, Kragg tapote le comptoir : « Ce que vous trouvez, vous l'envoyez. Maître Zwick estime, la Banque vire. Six heures. Commission : dix pour cent. » Derrière lui, une minuscule fée aux ailes ternes porte un registre plus grand qu'elle, une chaînette d'or à la cheville. Elle ne lève pas les yeux.
**Épreuve de goût** : Kragg ne remet la [[objet:Tuppermagie|s-tupperware-magique-01]] qu'à qui saura dire ce qu'Ida y a laissé. [[jet:INT 13]], Björn a l'avantage grâce au carnet.
**Indice** : Ida avait un associé au conseil des gobelins, **Ozrik**, « qui siège toujours ». Sur [[jet:CHA 15]], Kragg ajoute que le Conseil fédéral pose beaucoup de questions sur les anciens comptes depuis le printemps.
**À fouiller** : le bol de bonbons du guichet (Kragg en offre un, pas deux) : [[objet:un Ricolum|s-ricola-02]] · le registre ouvert sur le comptoir [[jet:INT 15]] : le nom d'Ozrik, en marge, à côté du compte d'Ida.

### PostFinancium : le compte de Laura
Décor : [[lieu:le guichet PostFinancium|PostFinancium guichet]] · Présent : [[pnj:le fonctionnaire|s-sprite-jobs-3-03]]
Bornes, file numérotée, un fonctionnaire derrière une vitre. Bourse : [[or:60 Batzen chacun|+60 chacun]], et [[objet:le Classeur à stickers|]] de l'école. Au guichet 3, le « Prêt étudiant » : [[or:emprunt de 60 Batzen|+60]] au plus, à rendre avec 10 % de plus en juin.
**Jets** : la phrase-code au dos de la convocation [[jet:INT 12]]. Pour Delia, comprendre les transferts [[jet:INT 15]] : un virement mensuel de la Confédération arrive sur le coffre n°13.
**À fouiller** : la borne n°13, en panne : [[objet:un ticket de file n°13|]] · le bac de la machine à café [[jet:AGI 11]] : [[or:une pièce coincée|+2]].

## Scène 4 — Lörrach et le Schräggässli
Décor : [[lieu:le Schräggässli|Schräggässli]] · [[heure:10 h 30|samedi 10:30]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel|s-samuel-kagi-01]]
**Le composteur** : il ne marche que de 10 h 30 à 10 h 45 (aller) et de 16 h 00 à 16 h 15 (retour). Le billet se tient à main nue. Arriver debout et sans nausée : [[jet:VOL 11]].
> Peu après 10 h 30, le voyant du composteur passe au vert. Samuel vous fait signe : « C'est ouvert. Tenez le billet bien serré. » Le composteur claque, et la rue des banques se plie comme une feuille de papier. Une seconde de froid, un grincement métallique, puis des pavés sous vos chaussures. Une rue étroite, pleine de familles avec des listes à la main, et un panneau jaune : Lörrach. Ça sent le pain chaud et le cuir neuf.

### Brot & Zauber : la baguette
Décor : [[lieu:la boulangerie|Brot & Zauber intérieur]] · Présent : [[pnj:Herr Albrecht Kessler|s-sprite-jobs-5-05]]
La scène la plus importante du chapitre, à jouer lentement. La baguette naît d'une farine choisie, d'un levain de plusieurs siècles et d'un four enchanté. C'est la baguette qui choisit : la bonne se réchauffe dans la main. Prix : rien à payer, Kessler tamponne le bon d'Éveil (« La Confédération paie la baguette. Le reste, c'est votre affaire. »).
- [[objet:Tradition|s-baguettes-magiques-07]] : curieux, lumineux, un peu dispersé. Premier sort : Poussière d'Étoile (aveugle 1d4 tours).
- [[objet:Complète|]] : patient, solide. Premier sort : Terre Ferme (colle le sol sur 1 m²).
- [[objet:Seigle|s-baguettes-magiques-05]] : ardent, impulsif. Premier sort : Chaleur de Four (1d4 dégâts de chaleur).
- [[objet:Multicéréales|s-baguettes-fines-04]] : adaptable, imprévisible. Premier sort : Eau de Source (déséquilibre).
Une quatrième baguette reste sur le comptoir : elle attend « quelqu'un d'autre ».
**Jets** : si Björn parle levain [[jet:INT 12]], Kessler lui montre [[lieu:l'arrière-salle et le four|Brot & Zauber arrière-salle]]. Il devient un contact.
**À fouiller** : le panier des invendus (Kessler l'offre si on lui parle de levain, [[jet:CHA 11]]) : [[objet:une tarte aux pommes de la veille|s-tarte-aux-pommes-01]] · derrière le comptoir, la boîte à farine [[jet:INT 13]] : [[objet:un sticker en forme d'épi qui bouge|s-sticker-communs-03]].

### Le reste de la liste
- [[lieu:Broom Broom Garage|Broom broom garage intérieur]] : balais homologués ([[objet:un balai|s-balais-mix-01]]). [[or:Minibrum, 100 Batzen|-100]] (stable, lent), [[or:Scopa, 180 Batzen|-180]] (rapide, bruyant), [[or:CyberBroom, 300 Batzen|-300]] (rapide, capricieux par temps froid). Le vendeur rappelle que l'école loue de vieux balais à 40 Batzen l'année. Un balai non homologué est saisi à la gare.
- [[lieu:Boutiques de vêtements|Boutiques vêtements]] : [[or:une robe de sorcier classique, 70 Batzen|-70]], ou [[or:une robe rapiécée, 50 Batzen|-50]] à la friperie. Scène calme pour que les PJ se parlent.
- [[lieu:Orell Füsslium|Orell Füsslium]] : le cahier magique (plus bas), et au bac d'occasion [[or:un vieux traité de potions annoté, 10 Batzen|-10]] (facultatif ; les manuels, eux, sont prêtés par l'école). Laura tombe sur *Histoire de la magie helvétique*, ouvert à une page sur le Cervin et le Cor des Alpes.
**À fouiller** : Broom Broom Garage, le bac à pièces détachées [[jet:INT 12]] : [[objet:un couteau suisse de réglage|s-couteau-suisse-01]] · boutiques, la poche d'une robe d'essayage : [[objet:un sticker maudit|s-stickers-maudits-01]] (pour Laura) · Orell Füsslium, dans le traité d'occasion [[jet:INT 13]] : [[objet:un marque-page en forme d'edelweiss à sept pétales|]].

### Le cahier magique et la montre
Deux objets à retirer : le cahier se paie, la montre est réglée par le bon d'Éveil.
- **Le cahier** ([[lieu:au fond d'Orell Füsslium|Orell Füsslium]], [[pnj:l'employée|s-sprite-jobs-6-07]]) : [[or:le cahier magique, 30 Batzen|-30]]. Vierge, il ne s'ouvre qu'une fois le nom écrit sur la couverture.
> L'employée pose le cahier devant toi et te tend un stylo. « Le nom d'abord. Ensuite il est à vous, et à personne d'autre. » Quand l'encre sèche, la couverture tiédit, et une première page apparaît : un sommaire, encore vide.
! Dans 📓 Cahiers, clique « 🎁 Le donner aux trois » à ce moment-là.
- **La montre** ([[lieu:Horlogerie Grünwald|Horlogerie Grünwald]], [[pnj:Herr Grünwald|s-sprite-jobs-1-06]]) : [[objet:une Swotch Classique par élève|s-swatch-magique-06]] (un clic par élève, puis Inventaire → Équiper).
> « Elle n'indique pas l'heure de Bâle, ni celle de Berlin, dit Grünwald sans lever les yeux. Elle indique l'heure de l'école. » Il remonte la tienne et te la tend. L'aiguille des secondes hésite, puis repart.
**Jets** : le cadran porte sept petits traits au lieu de douze chiffres [[jet:INT 13]] pour faire le lien avec la lettre. Un point vert sur le cadran indique que le composteur est ouvert : c'est la montre qui dit quand rentrer, [[heure:entre 16 h 00 et 16 h 15|samedi 16:00]].
**À fouiller** : le tiroir des bracelets de Grünwald (il en donne un à qui lui demande poliment, [[jet:CHA 12]]) : [[objet:un bracelet de rechange pour la montre|]] · l'établi : [[objet:un petit ressort qui tourne tout seul|]].

## Scène 5 — Voie 35,5
Décor : [[lieu:la gare de Bâle|Gare]] puis [[lieu:le quai 35,5|Quai 35,5]] · [[ambiance:fin d'après-midi|crepuscule]] · [[heure:17 h|samedi 17:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]], [[pnj:la femme en gris|s-elsbeth-ammann-01]]
> La partie française de la gare est presque déserte à cette heure. Samuel vous fait signe de le suivre jusqu'au bout du quai 35, là où le béton s'arrête contre un mur couvert d'affiches anciennes. Il pose la main sur le mur. Le mur cède comme un rideau. Derrière, un quai que vous n'avez jamais vu, éclairé par des lampes à la lumière bleue, et un train à vapeur vert sombre qui attend.
**Ce qui se passe** : Samuel est reparti chercher un autre groupe. Le trio est déjà là. Mara exige la photo de A. R. (« Tu ne sais même pas qui c'est. Moi, si. ») ou le classeur de Laura. Mattia se place entre les PJ et le mur. Jonas reste un pas en arrière.
**Éviter le combat** : faire reculer Mara [[jet:CHA 16]], ou tenir 3 tours jusqu'au retour de Samuel.
**Le duel** : initiative [[jet:AGI]]. Personne ne cherche à tuer, mais on peut se blesser.
- **Mara**, 12 PV, VOL +2, INT +1, AGI +1 : Terre Ferme un tour sur deux ([[jet:AGI 12]] ou −1 AGI et ralenti 1d4 tours), sort d'attaque 1d4. Reste en retrait, vise toujours le même PJ.
- **Mattia**, 12 PV, AGI +1 : Poussière d'Étoile ([[jet:VOL 12]] ou aveuglé 1d4 tours), bousculade 1d4. Fonce sur le PJ le plus proche de Mara.
- **Jonas**, 8 PV : un vieux sort de désarmement ([[jet:INT 13]] ou on lâche sa baguette), mais il hésite. Si un PJ lui parle [[jet:CHA 11]], il se retire.
**Fin du duel** : le trio recule dès que Mara tombe à 6 PV ou que Jonas abandonne. Mara laisse tomber [[objet:une page du Magische Bund|]] : le vote du Conseil « concernant le Cervin », reporté « pour raisons de sécurité ».
**Butin** : si les PJ gagnent, l'un d'eux ramasse une babiole tombée d'une poche du trio (voir « Butin des duels entre élèves », page 1re année), par exemple [[objet:une Swotch brisée|]] arrachée au poignet de Mattia.
! La femme en gris, sur son banc, n'intervient pas. Elle ne regarde pas le combat : elle regarde Samuel, qui revient juste après. Puis elle monte en première classe.
> Le train quitte Bâle en fin d'après-midi. Dans le compartiment, personne ne parle beaucoup. Vous avez une baguette qui vous a choisis ce matin, un compte en banque que vous ne compreniez pas hier, et un ennemi qui connaît votre nom. Dehors, la plaine du Rhin cède la place aux premiers contreforts. Quelque part devant, au bout des rails, il y a une école qui vous attend depuis quinze ans.
**À fouiller** : le distributeur de la gare : [[objet:une barre de chocolat|s-chocolats-mix-02]] ([[or:6 Batzen|-6]]) · sous le banc de la femme en gris, après son départ [[jet:INT 13]] : [[objet:un ticket de première classe au nom de « E. A. »|]] · entre les rails, après le duel [[jet:AGI 12]] : [[objet:une vieille chevalière ternie|]] (une babiole à faire expertiser : 💎 dans l'Inventaire, valeur de base 10 Batzen ; le premier virement gobelin arrive pendant le voyage).

## PNJ
- **[[pnj:Samuel Kägi|s-samuel-kagi-01]]**, 19 ans, accompagnant bénévole. *Veut* repérer les élèves au flux le plus fort, sans se faire remarquer. *Parle* calmement, poli, un peu fatigué : « Ce n'est rien, suivez le panneau. »
- **[[pnj:Mara Zwahlen|mara]]**, 15 ans, Bernoise. *Veut* la vérité sur l'exclusion de son père, et elle croit que l'edelweiss la lui donnera. *Parle* peu, lentement, sans jamais élever la voix.
- **[[pnj:Mattia Rezzonico|mattia]]**, Tessinois, 1,90 m. *Veut* l'approbation de Mara. *Parle* vite, frappe avant de réfléchir.
- **[[pnj:Jonas Brändli|jonas]]**, Grison. *Veut* protéger Mara, pas sa cause. *Parle* à peine, regard fixe ; un « Désolé » murmuré peut tout changer.
- **[[pnj:Ida|s-sprite-jobs-6-01]]**, grand-mère de Björn. *Veut* que Björn apprenne ce qu'elle a abandonné. *Parle* sec, valaisan, avec des silences.
- **[[pnj:Madame Gerber|s-sprite-jobs-1-03]]**, Département de l'Instruction. *Veut* que tout se passe dans les règles. *Parle* aimablement, mais ne s'assied pas avant qu'on l'y invite.
- **[[pnj:Frau Vogel|s-employes-de-gare-02]]**, guichetière UMS. *Veut* qu'on ne pose pas de questions sur le n°13. *Parle* bas, répond un peu trop vite.
- **[[pnj:Maître Kragg|s-gobelins-banquiers-01]]**, banquier gobelin. *Veut* la preuve qu'on est bien l'héritier. *Parle* lentement, chaque mot pesé.
- **[[pnj:Herr Kessler|s-sprite-jobs-5-05]]**, boulanger. *Veut* qu'on respecte la farine. *Parle* avec passion de levain, se méfie des pressés.
- **[[pnj:Herr Grünwald|s-sprite-jobs-1-06]]**, horloger. *Veut* que chaque montre trouve son élève. *Parle* sans lever les yeux de son établi.
- **[[pnj:La femme en gris|s-elsbeth-ammann-01]]**. *Veut* savoir ce que trame Samuel. *Ne parle pas* : elle observe.

## Déclencheurs
- Si un joueur photographie la lettre, alors l'écran du téléphone montre une feuille blanche.
- Si Delia montre la lettre de l'UMS à sa mère, alors celle-ci dit « Je pensais qu'ils avaient oublié » et refuse d'en dire plus.
- Si Laura hésite, alors Madame Gerber lui laisse sa carte et la date du rendez-vous à Bâle.
- Si les PJ demandent à Samuel qui est le trio, alors : « Zwahlen. La fille de l'ancien conseiller. Évitez-la si vous pouvez. »
- Si un PJ récupère la feuille de stickers avec tact, alors Jonas murmure « Désolé » : graine d'allié.
- Si un PJ pose la question du coffre n°13, alors Vogel répond trop vite ; note-le, elle est peut-être du cercle.
- Si les PJ ratent la plage du composteur de 16 h, alors ils rentrent en S-Bahn par leurs propres moyens et risquent de manquer le train de [[heure:17 h 12|samedi 17:12]].
- Si un billet dépasse de la poche ou est tenu avec un gant, alors il part sans son propriétaire.
- Si les PJ perdent le duel, alors Mara prend la photo de Delia ou un sticker et monte dans le train : la rivalité devient personnelle.
- Si les PJ évitent les banques, alors ils ont moins de Batzen, mais gardent un indice gratuit pour le chapitre 2.

## À la fin
- **Points de maison** : aucun, la répartition a lieu au Chapitre 2. Note qui a brillé : ça peut compter dans le choix.
- **Objets gagnés** : 200 Batzen chacun (ce qui reste est dans la bourse de chaque PJ), le Sac magique, [[objet:la Tuppermagie|s-tupperware-magique-01]], [[objet:le Classeur à stickers|]], une baguette, une robe, le cahier magique, la montre, et un balai pour ceux qui l'ont acheté.
- **Stickers** : le cachet-papillon de Laura ; un [[objet:sticker rare|s-stickers-holo-02]] si les PJ ont gagné le duel.
- **Médaille** : pas pour un simple duel. Les médailles sont rares : un exploit, un boss, ou un achat au Bureau d'évaluation (15 Batzen la première).
- **Secrets révélés** : A. R. existe ; le coffre n°13 est scellé de l'edelweiss ; Ozrik siège au conseil des gobelins ; un virement fédéral alimente le n°13 ; le vote sur le Cervin est reporté.
- **Fils posés** : la quatrième baguette, la femme en gris, Jonas l'allié possible, les sept traits.
- **À préparer pour la suite** : le train et la répartition (Chapitre 2) ; la femme en gris se présente comme professeure ; prévoir les décors du train et de la Grande salle ([[lieu:Grande salle|Grande salle]]).
` },

/* ================================================================ CHAPITRE 2 */
{ id: 'ch1-2', kind: 'chapitre', year: 1, num: 2, text: `# Chapitre 2 — Le Voyage

## En bref
- **Objectif** : le trajet en Zug jusqu'à l'école, l'arrivée de nuit sur le lac, la répartition dans les maisons et la première nuit au dortoir.
- **Ce que les PJ doivent obtenir** : une maison chacun, l'écharpe de leur maison, le mot de passe de leur salle commune, et une première idée de qui est qui à la table des profs.
- **Durée** : une séance moyenne (2 h 30 à 3 h). Le train peut être court si les joueurs ont envie d'arriver.
- **Carton d'ouverture** : [[titre:Chapitre 2 — Le Voyage|Samedi soir, quelque part entre Bâle et les Alpes]]
> Le Zug roule depuis une heure. La plaine du Rhin a disparu, puis les collines, puis les derniers villages éclairés. Dehors, il n'y a plus que la montagne, noire contre un ciel encore clair.
> Dans le couloir, quelqu'un pousse un chariot qui grince. Plus loin, une porte de compartiment claque, et un rire s'arrête net.
! La répartition se fait au **Cor des Hörnli**, un petit cor des alpes que la directrice tend à chaque élève. On souffle dedans, l'écho revient, et le cor laisse échapper un éclat coloré : la couleur de la maison. C'est l'équivalent du chapeau, version suisse.
! Le trio est à **Pescolupi**. C'est une proposition : change-la si tu préfères, mais évite de mettre Mara dans la maison d'un PJ.

## Scène 1 — Le compartiment
Décor : [[lieu:le compartiment du Zug|Train compartiment]] · [[ambiance:fin de journée|crepuscule]] · [[heure:samedi 17 h 40|samedi 17:40]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Kofi Mensah-Huber|kofi]], [[pnj:Noémie Favre|noemie]], [[pnj:la vendeuse du chariot|s-employes-de-gare-05]]
> Le compartiment sent le velours chaud et le métal. Les banquettes sont vert sombre, les lampes bleues, comme sur le quai. Le train ne fait presque aucun bruit, il glisse. Vous êtes enfin assis, et vous avez le temps de vous regarder.
**Ce qui se passe** : c'est le premier vrai moment calme entre les trois PJ. Laisse-les parler de ce qu'ils ont acheté, de leur baguette, du duel. Deux élèves de 1re année frappent à la porte : Kofi, qui a lu tous les manuels pendant l'été et veut comparer ses notes, et Noémie, qui cherche son crapaud.
**Le chariot** : la vendeuse propose des [[objet:chocolats qui fondent à la bonne température|s-chocolats-mix-01]], du [[objet:Rivellum rouge|s-rivella-rouge-01]] et des [[objet:Ricolum|s-ricola-01]] qui débouchent le nez et les oreilles. Un chocolat : [[or:6 Batzen|-6]] ; un Rivellum ou des Ricolum : [[or:8 Batzen|-8]] ; l'assortiment de la vendeuse : [[or:12 Batzen|-12]].
**La rumeur** : Kofi raconte ce que dit son oncle : « Le Conseil a peur du Cervin. Il paraît que la montagne a craqué l'hiver dernier, et que personne n'a le droit d'en parler. »
**Jets** : retrouver le crapaud de Noémie dans le couloir [[jet:AGI 11]] · se souvenir de la page sur le Cor des Alpes lue à Orell Füsslium [[jet:INT 12]].
! Si Mara a pris un objet aux PJ sur le quai, joue la Scène 2 comme une poursuite à travers les wagons. Sinon, la Scène 2 est une simple rencontre dans le couloir.
**À fouiller** : sous la banquette [[jet:AGI 10]] : [[objet:un sticker oublié par un élève de l'an dernier|s-sticker-communs-04]] · le filet à bagages : [[objet:un journal Magische Bund de la veille|]] · le chariot, quand la vendeuse a le dos tourné (Laura y voit une feuille de stickers offerte avec les chocolats) : [[objet:un sticker chocolat|s-sticker-communs-05]].

## Scène 2 — Le couloir des wagons
Décor : [[lieu:le couloir du Zug|Train couloir]] · [[ambiance:nuit tombante|nuit]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]]
> Le couloir est étroit, à peine plus large qu'une personne. Les fenêtres défilent comme un film en noir. Au bout, la porte du wagon suivant est ouverte, et le vent qui passe entre les deux voitures fait claquer un rideau.
**Ce qui se passe** : le trio a pris le dernier compartiment. Mara ne cherche plus le combat, elle a obtenu ce qu'elle voulait sur le quai ou elle a perdu, et elle n'aime pas perdre deux fois. Elle pose une question, une seule : « Vous savez pourquoi ils vous ont choisis, vous trois ? Moi, je sais pourquoi on m'a choisie. »
**La poursuite** (seulement si Mara a l'objet) : trois wagons à traverser, le passage entre deux voitures, le fourgon à bagages. Chaque obstacle demande un jet, et trois réussites rattrapent Mattia, qui porte l'objet.
- Le passage entre les voitures, en plein vent : [[jet:AGI 12]].
- Le contrôleur qui demande les billets : [[jet:CHA 11]], ou on perd un tour.
- Le fourgon, entre les malles qui glissent : [[jet:VOL 12]].
**Jonas** : si un PJ a été gentil avec lui sur le quai, il laisse la porte du fourgon ouverte derrière lui.
**À fouiller** : le fourgon à bagages, une malle sans nom [[jet:INT 13]] : [[objet:une Tuppermagie de soupe encore chaude|s-soupe-01]] · le cendrier condamné du couloir : [[objet:un billet de zone plié en sept|s-carte-cff-02]].

## Scène 3 — La gare HMS et le lac
Décor : [[lieu:la gare HMS|Gare HMS du village]] puis [[lieu:l'embarcadère souterrain|Embarcadère souterrain]] puis [[lieu:le lac de nuit|Lac nuit]] · [[ambiance:nuit|nuit]] · [[heure:samedi 21 h|samedi 21:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Herr Furrer, le concierge|s-beat-furrer-01]], [[pnj:Samuel|s-samuel-kagi-01]]
> Le Zug ralentit, siffle deux fois, et s'arrête sous une marquise de fer toute neuve. Sur le panneau, en lettres dorées : HMS. Au-dessus de la gare, un village dort sur la colline, toits pointus et une seule fenêtre allumée. Sur le quai, un homme grand, en casquette, compte les élèves à voix basse, et un vieux chien vous renifle un par un.
**Ce qui se passe** : Herr Furrer mène les élèves en file, une lanterne en tête et une en queue, vers un escalier qui descend sous la gare. En bas, une grotte, une eau noire et immobile, des barques le long d'un quai de pierre. Furrer répartit les élèves par quatre ; les barques avancent seules. La grotte s'ouvre sur le lac, et l'école apparaît, avec la coupole éclairée au-dessus de l'eau. Samuel, dans la barque de tête, se retourne pour vérifier que tout le monde suit.
**Le village** : la fenêtre allumée, c'est l'épicerie (une femme en tablier range des bocaux qui brillent). Une ruelle à droite descend du village à la gare ; une autre, à gauche, file vers la forêt.
**La lisière** : depuis le quai, au bout de la ruelle de gauche, là où le village finit et où la forêt commence, une lumière brille, haut, à la hauteur d'un quatrième étage. Il n'y a rien autour, ni mur ni arbre assez grand. Bäri s'arrête, grogne vers elle, et Furrer le tire : « Allez. Il n'y a rien là-bas. »
**Jets** : voir la lumière accrochée à rien [[jet:INT 14]] · rester sec quand la barque touche le quai [[jet:AGI 10]] · remarquer que l'eau du lac reflète sept lumières alors qu'il n'y a que six fenêtres allumées [[jet:INT 14]].
! C'est l'observatoire de la tour du cercle, cachée par un sort d'oubli. Ne donne aucune explication : si un PJ demande, Samuel répond « Ce n'est rien, un reflet. »
> Les barques accostent au pied d'un grand escalier. En haut, les portes s'ouvrent sur un hall rond, sous une coupole de verre. Quatre portes, quatre couleurs. Un silence de bibliothèque.
**À fouiller** : le banc du quai de la gare : [[objet:un horaire du Zug avec un arrêt « Tour » rayé à la main|]] · le fond de la barque [[jet:AGI 11]] : [[objet:une pierre lisse qui brille sous l'eau|s-pierre-des-flux-01]] · la niche de l'embarcadère, derrière la lanterne de Furrer : [[objet:un os à mâcher pour Bäri|]] (Bäri devient un ami).
## Scène 4 — La répartition
Décor : [[lieu:la Grande salle|Grande salle]] · [[ambiance:soirée aux chandelles|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la directrice Grison|s-hortense-grison-01]], [[pnj:Samuel|s-samuel-kagi-01]], [[pnj:l'Avocat|s-frederic-ducommun-01]], [[pnj:l'Infirmière|s-margrit-hauser-01]], [[pnj:la femme en gris|s-elsbeth-ammann-01]], [[pnj:le chef Lurati|s-ottavio-lurati-01]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]]
> La Grande salle est plus longue qu'un quai de gare. Quatre tables, une par maison, et au fond la table des professeurs. Une vieille dame en violet se lève, et la salle se tait d'un coup. Dans sa main, il y a un petit cor des alpes en bois clair, pas plus long qu'un avant-bras.
**Le discours** : « Je suis la professeure Grison. Ici, on ne vous demandera pas d'où vous venez, ni combien vous avez sur votre compte. On vous demandera ce que vous faites de ce que vous êtes. » Puis elle appelle les noms, un par un, par ordre alphabétique.
**Le Cor des Hörnli** : chaque élève souffle. L'écho revient, et le cor laisse échapper un éclat coloré qui monte sous la voûte : la couleur de la maison. La table de la maison applaudit.
**Sons** : [[son:le cor|Cor des Hörnli]] · [[son:l'éclat de la maison|Éclat de maison]] · [[son:la table applaudit|Applaudissements]]
- **Barryland** : un éclat rouge. Loyale, chaleureuse, protectrice.
- **Schmitelingrrr** : un éclat vert. Artistique, rêveuse, végétale.
- **Pescolupi** : un éclat bleu nuit. Courageuse, stratégique, nocturne.
- **Zurichatt** : un éclat jaune. Vive d'esprit, collective, vigilante.
**Le choix** : le Cor écoute aussi. Un PJ qui souhaite fortement une maison peut le dire en soufflant [[jet:VOL 13]]. En cas d'échec, le Cor choisit selon ce que le PJ a montré au Chapitre 1. Mara passe en dernier, et l'éclat bleu nuit jaillit avant même qu'elle souffle.
**À la table des profs** (glisse ces détails, un par PJ qui regarde) :
- Samuel, en 4e année, n'est pas réparti : il aide la directrice à appeler les noms. Pendant le banquet, l'Avocat quitte la table des profs, passe derrière lui, lui pose la main sur l'épaule et lui parle à voix basse, comme à un collègue. L'Infirmière lui fait un petit signe complice en passant.
- L'Infirmière passe le long des tables et demande à chaque nouvel élève : « Quelle baguette vous a choisi ? » Elle le note dans un petit carnet. Elle ne le demande à aucun élève plus âgé.
- La femme en gris du quai est assise à la table des profs. Elle ne mange presque rien, et elle regarde Mara.
**Le banquet** : fondue moitié-moitié, raclette et papet vaudois, servis par le chef Lurati qui passe derrière chaque table. Il s'arrête derrière Björn : « Tu as les mains de ta grand-mère. »
**Jets** : reconnaître la sténo de cuisine sur le tablier de Lurati, la même que dans le carnet d'Ida [[jet:INT 13]] (Björn seulement).
**À fouiller** : sous la table de sa maison, à la fin du banquet : [[objet:un sticker de la maison|s-sticker-communs-06]] · le plat de Lurati (Björn peut emporter les restes) : [[objet:une Tuppermagie de papet vaudois|s-papet-vaudois-01]] · la table des profs, la serviette de l'Infirmière [[jet:AGI 15]] : [[objet:une page du carnet des baguettes|]].

## Scène 5 — La salle commune et le dortoir
Décor : [[lieu:le hub des salles communes|Hub salles communes nocturne]] puis la salle commune de la maison du PJ ([[lieu:Barryland|Salle commune saint bernard cozy]], [[lieu:Schmitelingrrr|Salle commune papillon cozy]], [[lieu:Pescolupi|Salle commune loup cozy]] ou [[lieu:Zurichatt|Salle commune suricate]]) · [[heure:samedi 22 h 30|samedi 22:30]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel|s-samuel-kagi-01]], [[pnj:la préfète de Barryland|fig7b]]
> Samuel guide les premières années à travers un couloir rond où quatre portes de couleur se font face. Devant chacune, il chuchote un mot, et la porte s'ouvre. « Ne le notez pas, retenez-le. Ce n'est rien, il change chaque mois. »
**Ce qui se passe** : si les PJ sont dans des maisons différentes, c'est la première séparation. Laisse-leur un moment pour se donner rendez-vous. Samuel donne à chacun écharpe de sa maison ([[objet:Écharpe Barryland]], [[objet:Écharpe Schmitelingrrr]], [[objet:Écharpe Pescolupi]] ou [[objet:Écharpe Zurichatt]]) et ajoute 5 points à la maison de chaque PJ « pour être arrivés à l'heure ».
**La première nuit** : sur la table de nuit, la montre des PJ brille doucement. Les sept traits du cadran s'allument un à un, puis s'éteignent. Le cachet-papillon de Laura se décolle du classeur et se pose contre un mur de la salle commune, toujours le même pan de mur.
**Jets** : retenir le mot de passe sans l'écrire [[jet:INT 10]] · comprendre que le papillon montre quelque chose derrière le mur [[jet:INT 13]].
**À fouiller** : la cheminée de la salle commune [[jet:INT 11]] : [[objet:un mot d'un ancien élève : « Le mur ment »|]] · le coffre au pied du lit : [[objet:un chocolat de bienvenue|s-chocolats-mix-03]] · derrière la tapisserie, là où se pose le papillon [[jet:INT 14]] : [[objet:un sticker holo collé dans une fente|s-stickers-holo-03]].

## PNJ
- **[[pnj:Professeure Hortense Grison|s-hortense-grison-01]]**, la directrice. *Veut* que l'école reste neutre, et elle surveille les PJ sans le dire. *Parle* peu, d'une voix qui porte, avec des phrases qui ont l'air d'être des règles.
- **[[pnj:Herr Beat Furrer|s-beat-furrer-01]]**, le concierge. *Veut* que tout le monde soit compté. *Parle* en grognant des chiffres. Son chien s'appelle Bäri.
- **[[pnj:Chef Ottavio Lurati|s-ottavio-lurati-01]]**, cuisinier de l'école et prof de Cuisine magique. *Veut* trouver des élèves pour le Concours de Fondue Étudiante. *Parle* fort, en tessinois quand il est ému.
- **[[pnj:Kofi Mensah-Huber|kofi]]**, 1re année, Zurichatt. *Veut* avoir raison. *Parle* vite, cite les manuels par numéro de page.
- **[[pnj:Noémie Favre|noemie]]**, 1re année, Schmitelingrrr. *Veut* retrouver son crapaud, Gaston. *Parle* doucement, s'excuse tout le temps.
- **[[pnj:Samuel Kägi|s-samuel-kagi-01]]**, préfet. *Veut* que les PJ se sentent redevables. *Parle* comme un grand frère, donne des points facilement.

## Déclencheurs
- Si les PJ achètent pour tout le compartiment, alors Kofi et Noémie deviennent des amis de la maison (+5 points à la maison du PJ qui a payé).
- Si un PJ demande à Kofi d'où vient la rumeur sur le Cervin, alors il dit que son oncle travaille « au service des archives du Conseil » et qu'il n'en dira pas plus.
- Si la poursuite réussit, alors l'objet revient et Mattia écope d'une remarque du contrôleur ; si elle échoue, Mara garde l'objet jusqu'au Chapitre 4.
- Si un PJ salue la femme en gris à la table des profs, alors elle incline la tête, une seule fois, sans sourire.
- Si un PJ refuse de souffler dans le Cor, alors la directrice attend sans rien dire. Le Cor finit par sonner seul, et toute la salle l'entend.
- Si un PJ quitte la file vers la ruelle de gauche, alors Furrer le rattrape en trois pas (−5 points) ; Samuel le regarde longtemps, puis sourit.
- Si les PJ suivent le papillon de Laura cette nuit, alors ils tombent sur Herr Furrer et son chien (−10 points par élève, voir EV-NUIT-01 du catalogue).

## À la fin
- **Points de maison** : +5 par PJ (Samuel, à l'arrivée) ; +5 pour l'aide à Noémie ; −10 par élève attrapé la nuit.
- **Objets gagnés** : l'écharpe de la maison, les friandises du chariot.
- **Secrets révélés** : l'Avocat connaît Samuel ; l'Infirmière note les baguettes ; la femme en gris est à la table des profs ; Lurati connaît la famille de Björn.
- **Ingrédients** : chocolat (chariot du train) ; lait d'alpage et fromage, si Björn demande les restes du banquet.
- **Étoiles** (2) : la poursuite réussie ou Noémie aidée ; le mot de passe retenu du premier coup.
- **Fils posés** : le mur du papillon (un passage secret), la rumeur du Cervin, les sept lumières sur le lac, la lumière accrochée à rien au bout de la ruelle de gauche (la tour, 2e année).
- **Événements secondaires possibles** : EV-REPAS-01 (la fondue qui déborde, pendant le banquet), EV-COMM-04 (le mal du pays, la première nuit).
- **À préparer pour la suite** : l'emploi du temps de 1re année (🕰 Horloge, bouton 1re) ; le premier lundi, avec Sortilèges le matin et Histoire de la magie l'après-midi.
` },

/* ================================================================ CHAPITRE 3 */
{ id: 'ch1-3', kind: 'chapitre', year: 1, num: 3, text: `# Chapitre 3 — Premiers cours

## En bref
- **Objectif** : le premier lundi. Deux cours (Sortilèges le matin, Histoire de la magie l'après-midi), un déjeuner où Mara recrute, et une soirée à la bibliothèque.
- **Ce que les PJ doivent obtenir** : leur premier sort réussi en classe, le nom de la femme en gris, l'énigme des 7 flux, et une rencontre avec Jonas sans le trio.
- **Durée** : une séance moyenne (2 h 30 à 3 h). Chaque cours prend environ 45 minutes de jeu.
- **Carton d'ouverture** : [[titre:Chapitre 3 — Premiers cours|Lundi, 7 h 30]]
> Le premier matin, l'école sent le café et la cire. Les escaliers bougent un peu, juste assez pour qu'on arrive en retard si on ne fait pas attention. Dans la Grande salle, quelqu'un a posé sur chaque assiette une feuille pliée en quatre : votre emploi du temps.
! Règle l'horloge sur lundi 7 h 30 et charge l'emploi du temps de 1re année. Les retards en cours coûtent 5 points (barème commun).

## Scène 1 — Le petit-déjeuner et le courrier
Décor : [[lieu:la Grande salle|Grande salle]] · [[ambiance:matin|normal]] · [[heure:lundi 7 h 30|lundi 07:30]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel|s-samuel-kagi-01]], [[pnj:Kofi|kofi]], [[pnj:Noémie|noemie]]
> Le courrier arrive par le plafond. Des tubes de laiton descendent au-dessus des tables, s'ouvrent avec un bruit de bouchon, et laissent tomber des enveloppes dans les assiettes. Personne ne semble trouver ça étrange.
**Ce qui se passe** : Björn reçoit un mot d'Ida, écrit dans la même sténo que le carnet : il ne peut en lire que la signature. Delia reçoit un relevé de l'UMS qui indique que son coffre n°3 « a été consulté » le samedi, à une heure où elle était déjà à Lörrach. Laura reçoit un sticker de ses parents, un vrai sticker de supermarché, qui ne bouge pas.
**Jets** : sur le relevé de Delia, l'heure de la consultation est 10 h 30 pile, l'heure d'ouverture du composteur [[jet:INT 13]].
! Personne n'a rien volé dans le coffre n°3. Quelqu'un a seulement regardé ce qu'il contenait. Si les joueurs veulent un nom, le registre de l'UMS indique « accompagnant agréé », sans plus.
**L'intendance** : Herr Furrer passe entre les tables avec son registre. Qui n'a pas de balai en loue un vieux pour l'année : [[or:location d'un vieux balai, 40 Batzen|-40]] (−1 au décollage tant qu'un PJ habile ne l'a pas réglé, [[jet:AGI 12]]).
**À fouiller** : le tube de laiton coincé au-dessus de la table [[jet:AGI 12]] : [[objet:une lettre pour un élève qui n'existe pas|]] · la corbeille de pain : [[objet:un croissant au beurre|]].

## Scène 2 — Sortilèges
Décor : [[lieu:la salle de sortilèges|Salle de sortilège]] · [[heure:lundi 9 h|lundi 09:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la femme en gris|s-elsbeth-ammann-01]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]], [[pnj:Kofi|kofi]]
> Sur la porte, une plaque de laiton : Prof. E. Ammann, Sortilèges. À l'intérieur, de hautes fenêtres, des pupitres alignés, et sur chacun une plume blanche. Au bureau, une femme en tailleur gris remonte ses lunettes. Vous l'avez vue sur un banc, samedi, à la gare. Elle vous a vus aussi.
**Ce qui se passe** : la professeure Ammann fait léviter des plumes. « Un sort juste vaut dix sorts forts. » Elle bat la mesure avec sa baguette, comme un chef d'orchestre. Le trio partage le cours : Mara s'est assise à la place que voulait un PJ (EV-COURS-02 du catalogue).
**L'exercice** : faire monter la plume jusqu'à hauteur des yeux et la tenir trois secondes.
- Un geste propre : [[jet:AGI 12]]. Ammann donne +5 points pour un geste parfait, même si la plume ne monte pas.
- Garder la plume en l'air pendant que Mattia souffle dessus : [[jet:VOL 13]].
- Laura a l'avantage (Application précise).
**Les sorts appris** : Lumière « Lioht ! » ([[jet:INT 10]], la pointe de la baguette éclaire toute la scène) puis Lévitation « Lyfta ! » ([[jet:INT 13]]). Révèle-les dans 📖 Codex à la fin du cours.
**À la fin du cours** : Ammann compte ses plumes de démonstration, un jeu de sept plumes argentées rangées dans un écrin. Il en manque une. Elle ne dit rien, mais elle regarde Mara longtemps.
**Jets** : voir Mattia glisser quelque chose dans sa manche [[jet:INT 14]].
! Ammann est la femme en gris. Elle a témoigné contre le père de Mara, sur la foi de documents qu'elle croit aujourd'hui truqués. Sur le quai, elle surveillait Samuel, parce qu'il était là le jour où les documents sont arrivés au Conseil. Elle ne le dira pas avant longtemps.
**À fouiller** : le pupitre d'un élève de 4e année, gravé de noms [[jet:INT 12]] : « S. K. était là » · l'armoire à plumes, laissée entrouverte [[jet:AGI 13]] : [[objet:une plume blanche d'exercice|]] · sous l'estrade d'Ammann : [[objet:un sticker en forme de métronome|s-sticker-communs-07]].

## Scène 3 — Le déjeuner : Mara recrute
Décor : [[lieu:la cour en automne|Académie cour automne]] · [[heure:lundi 12 h|lundi 12:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Mara|mara]], [[pnj:Timo Gasser|timo]], [[pnj:Chiara Rossi|chiara]]
> Après le déjeuner, la cour se remplit. Le soleil est encore chaud, les feuilles commencent à peine à jaunir. Près de la fontaine, Mara parle à voix basse à un élève de Pescolupi, puis à une fille de Barryland. Elle ne sourit pas, mais ils l'écoutent.
**Ce qui se passe** : Mara recrute. Elle cherche des élèves « qui veulent savoir ce que le Conseil cache ». Elle offre une place dans son groupe d'étude du jeudi soir, à la bibliothèque. Timo accepte. Chiara hésite.
**Si Mara s'adresse à un PJ** : elle choisit celui qui a été le plus froid avec Samuel. « Tu as vu comment il vous regarde ? Moi, je ne vous mens pas. Je vous dis que je veux quelque chose. »
**Jets** : convaincre Chiara de ne pas y aller [[jet:CHA 13]] · comprendre ce que Mara cherche vraiment, son père [[jet:INT 14]].
**À fouiller** : le bord de la fontaine : [[or:pièces de vœux|+3]] (−5 points si un prof voit) · le banc des grands, sous une pile de sacs [[jet:AGI 13]] : [[objet:un Rivellum bleu|s-rivella-bleue-01]] · la liste de Mara, tombée de son livre [[jet:AGI 15]] : [[objet:la liste de recrutement de Mara|]].

## Scène 4 — Histoire de la magie
Décor : [[lieu:la salle d'histoire de la magie|Salle histoire de la magie]] · [[ambiance:après-midi poussiéreux|souvenir]] · [[heure:lundi 14 h|lundi 14:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le professeur Meylan|s-albert-meylan-01]], [[pnj:Kofi|kofi]]
> La salle ressemble à un petit musée. Des vitrines, un cor des alpes en bois accroché au mur, et une immense tapisserie du Cervin où sept symboles brillent faiblement. Le professeur est très vieux. Il parle doucement, et la moitié de la classe dort déjà.
**Le cours** : Meylan raconte le Cor des Alpes et le Sceau posé il y a 777 ans. Il fait réciter l'énigme : « Lait, Fromage, Temps, Argent, Vin, Roc, Air : sept flux, et un seul souffle pour les tenir. »
**Jets** :
- Rester éveillé tout le cours [[jet:VOL 12]], sinon −5 points (il le voit toujours).
- Faire le lien entre les sept symboles de la tapisserie, les sept traits de la lettre et ceux de la montre [[jet:INT 13]]. Coche l'événement de l'année.
- Poser une question qu'il n'attend pas [[jet:INT 15]] : +5 points, et il ajoute : « Les symboles ne sont pas des dessins, mon petit. Ce sont des choses, quelque part. »
**Le chapitre arraché** : en rangeant ses notes, Meylan soupire qu'il manque un chapitre à son manuscrit, « celui des symboles, justement », arraché il y a des années et jamais retrouvé. Il pense qu'il est encore dans la bibliothèque. C'est sa quête (Chapitre 6).
**À fouiller** : la vitrine des vieilles pièces [[jet:INT 13]] : [[objet:une pièce frappée d'un edelweiss|]] (Meylan la reprend en souriant) · sous le banc du fond, où tout le monde dort : [[objet:un Ricolum|s-ricola-03]] · derrière la tapisserie du Cervin [[jet:INT 15]] : [[objet:un fil d'or arraché à un des sept symboles|]].

## Scène 5 — La bibliothèque, le soir
Décor : [[lieu:la bibliothèque|Bibliothèque]] · [[ambiance:soir|crepuscule]] · [[heure:lundi 19 h 30|lundi 19:30]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Monsieur Zgraggen|s-pius-zgraggen-01]], [[pnj:Jonas|jonas]]
> La bibliothèque est la seule pièce de l'école où les escaliers ne bougent pas. Des rangées de livres jusqu'au plafond, des lampes vertes, et un petit homme rond qui tamponne des fiches sans lever la tête. Tout au fond, à la dernière table près de la fenêtre, quelqu'un lit seul.
**Ce qui se passe** : c'est Jonas, sans Mara ni Mattia. Il relit dans son cahier magique la leçon d'Ammann, et prend des notes très soigneusement. Si les PJ s'approchent sans agressivité, il ne part pas. Il ne parle pas beaucoup, mais il répond.
**Ce que Jonas peut dire** (une chose par jet réussi de [[jet:CHA 12]]) : Mara a « une liste » de gens à qui parler cette année ; quelqu'un l'aide, un grand qui lui écrit, et elle ne dit pas qui ; il n'aime pas Mattia.
**Zgraggen** : il rappelle que la bibliothèque ferme à 21 h, et que les livres en retard coûtent 5 points. Sur son registre, un nom revient quatre fois dans la colonne « jamais rendu » : S. Kägi.
**Jets** : lire le registre à l'envers depuis le comptoir [[jet:INT 14]] · faire rire Zgraggen [[jet:CHA 15]], qui laisse alors voir la porte de la réserve.
! Le livre qui vole (EV-COUL-04) marche très bien ici, si la scène manque de rythme.
**À fouiller** : la table de Jonas, quand il s'en va : [[objet:un sticker qu'il a dessiné à la main|s-sticker-communs-08]] (il le laisse exprès pour Laura) · le chariot des retours [[jet:INT 12]] : [[objet:un livre en retard au nom de S. Kägi|]] · le tiroir de Zgraggen [[jet:AGI 15]] : [[objet:la clé de la réserve|]].

## PNJ
- **[[pnj:Professeure Elsbeth Ammann|s-elsbeth-ammann-01]]**, Sortilèges, la femme en gris. *Veut* que les sorts soient propres, et savoir ce que prépare Samuel. *Parle* bas et net, bat la mesure avec sa baguette.
- **[[pnj:Professeur Albert Meylan|s-albert-meylan-01]]**, Histoire de la magie. *Veut* retrouver son chapitre et finir son livre. *Parle* lentement, s'interrompt au milieu des phrases pour se souvenir.
- **[[pnj:Monsieur Pius Zgraggen|s-pius-zgraggen-01]]**, bibliothécaire. *Veut* que les livres reviennent. *Parle* en chuchotant, même quand la salle est vide.
- **[[pnj:Timo Gasser|timo]]**, 1re année, Pescolupi. *Veut* appartenir à quelque chose. *Parle* fort pour qu'on le remarque.
- **[[pnj:Chiara Rossi|chiara]]**, 1re année, Barryland. *Veut* une amie. *Parle* en italien quand elle a peur.
- **[[pnj:Jonas Brändli|jonas]]**, seul. *Veut* qu'on le laisse lire. *Parle* peu, mais ne ment pas.

## Déclencheurs
- Si les PJ arrivent en retard à un cours, alors −5 points par élève, et Ammann les place au premier rang.
- Si un PJ dénonce Mattia pour la plume, alors Ammann le remercie, mais ne punit personne sans preuve. La plume ne reparaît pas.
- Si un PJ accepte l'invitation de Mara, alors joue le groupe d'étude du jeudi au Chapitre 4 : Mara y lit des coupures du Magische Bund sur son père.
- Si les PJ demandent à Zgraggen qui est S. Kägi, alors il pâlit et dit : « Un très bon élève. Il rendra ses livres. »
- Si Jonas est traité avec gentillesse, alors il revient à la même table chaque lundi soir. Note-le : il devient un allié possible.

## À la fin
- **Points de maison** : +5 par geste parfait en Sortilèges ; +5 pour une question inattendue en Histoire ; −5 par retard et par élève endormi.
- **Objets gagnés** : l'emploi du temps ; le mot d'Ida (illisible pour l'instant).
- **Sorts appris** : Lumière « Lioht ! », Lévitation « Lyfta ! ».
- **Étoiles** (2 à 3) : une plume tenue trois secondes ; le lien entre la tapisserie et la montre ; une vraie conversation avec Jonas.
- **Secrets révélés** : la femme en gris est la professeure Ammann ; le coffre n°3 a été consulté à 10 h 30 ; les symboles sont de vrais objets ; Samuel n'a jamais rendu quatre livres.
- **Fils posés** : la plume argentée volée, le groupe d'étude de Mara, le chapitre arraché, Jonas à la bibliothèque.
- **Événements secondaires possibles** : EV-COURS-02 (la place prise), EV-COUL-01 (l'escalier qui change), EV-COUL-04 (le livre qui vole).
- **À préparer pour la suite** : mardi, Défense contre les forces du mal le matin et Cuisine magique l'après-midi.
` },

/* ================================================================ CHAPITRE 4 */
{ id: 'ch1-4', kind: 'chapitre', year: 1, num: 4, text: `# Chapitre 4 — Le message codé

## En bref
- **Objectif** : le premier mardi, puis la fin de la première semaine. Un cours de Défense qui tourne mal et révèle un message, un cours de Cuisine où Björn trouve un professeur qui lit la sténo d'Ida, et la quête des plumes d'Ammann.
- **Ce que les PJ doivent obtenir** : le message codé, la première page déchiffrée du carnet d'Ida, une place dans l'équipe du Concours de Fondue, et la plume volée (ou son voleur).
- **Durée** : une séance moyenne (3 h). Le combat contre l'ombre prend 30 minutes.
- **Carton d'ouverture** : [[titre:Chapitre 4 — Le message codé|Mardi, la première semaine]]
> Le deuxième jour, on connaît déjà le chemin de la Grande salle, et on se perd seulement deux fois. Les premières années se reconnaissent entre elles : elles marchent vite, en groupe, et elles regardent les escaliers avant de monter.

## Scène 1 — Défense contre les forces du mal
Décor : [[lieu:la salle de défense|Sal de défense contre les forces du mal]] · [[heure:mardi 9 h|mardi 09:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le professeur Tscharner|s-gian-reto-tscharner-01]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]], [[pnj:Fabian Meier|fabian]]
> Les pupitres sont poussés contre les murs. Au milieu, des mannequins de paille portent de vieilles cloches de vache. Au fond, une vitrine contient une ombre, une vraie, qui bouge contre la vitre comme un insecte contre une lampe. Le professeur a une corde enroulée à la ceinture et une cicatrice sur la main. « Personne ne touche à la vitrine. »
**Le cours** : Tscharner apprend à se protéger avant d'attaquer. Exercice par deux : parer un sort de bousculade lancé par un mannequin. [[jet:AGI 11]] pour parer ; +10 points pour qui protège un camarade.
**Les sorts appris** : Bouclier d'edelweiss « Edelschild ! » ([[jet:VOL 13]]) puis Étincelle « Funko ! » ([[jet:INT 10]], 1d6). Révèle-les dans 📖 Codex. Tscharner insiste : le bouclier d'abord.
**Ce qui tourne mal** : Mattia, pour impressionner Mara, lance un sort sur la vitrine. Elle se fend. L'ombre sort.
**À fouiller** : les mannequins de paille, dans la cloche d'un des mannequins [[jet:AGI 11]] : [[objet:une cloche de vache miniature|]] · les éclats de la vitrine : [[objet:un fragment d'ombre figée dans le verre|]] · le râtelier des boucliers [[jet:INT 13]] : [[objet:une vieille carte de garde du Gothard au nom de Tscharner|]].

### Combat : l'ombre captive
Initiative [[jet:AGI]]. Tscharner protège les élèves les plus jeunes et laisse les PJ gérer l'ombre « pour voir ».
- **L'ombre**, 14 PV. Elle se glisse sous un élève et l'agrippe ([[jet:VOL 12]] ou −1d4 PV et ralenti 1 tour). La lumière la blesse : Lumière « Lioht ! » l'empêche d'agripper pendant 1 tour, Étincelle « Funko ! » et Poussière d'Étoile lui font double dégâts.
- Elle fuit vers la carte des cols suisses au mur. Si elle l'atteint, elle disparaît dedans.
**Le message** : en passant sur la carte, l'ombre brûle le papier. Il reste des lettres noircies, sur sept cols différents : **L · F · T · A · V · R · A**, et en dessous, gravé plus profond : **777**.
! Tscharner reconnaît le message. Il a vu les premières fissures du Sceau, et le Conseil lui a ordonné de se taire. Il arrache la carte, la roule et dit : « Un vieux canular d'élève. » Un PJ qui le regarde bien voit qu'il ment [[jet:INT 14]].
**Butin** : quand l'ombre disparaît, il reste par terre [[objet:un fermoir d'argent ancien|]] (objet de valeur, 30 Batzen de base à l'expertise). Pas de médaille.

## Scène 2 — Cuisine magique
Décor : [[lieu:la cuisine magique|Salle cuisine magique]] · [[heure:mardi 14 h|mardi 14:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le chef Lurati|s-ottavio-lurati-01]], [[pnj:Kofi|kofi]], [[pnj:Noémie|noemie]]
> Des postes de cuisine en cuivre, un chaudron à fondue grand comme une baignoire au milieu de la salle, et des louches qui tournent toutes seules dans des casseroles vides. Le chef Lurati frappe dans ses mains. « Aujourd'hui, la base. Un fromage qui ne file pas est un fromage triste. »
**Le cours** : réussir une fondue qui file sans brûler. Chaque PJ choisit un ingrédient secret à ajouter.
**Le sort appris** : Réchauffe « Glüeh ! » ([[jet:INT 10]]) : retire Gelé, et un plat de Björn réchauffé rend 1 PV de plus. **La recette du jour** : Bouillon d'edelweiss (onglet 🍲 Cuisine), avec les ingrédients du panier. Björn ajoute à son livre de cuisine ce qu'il réussit.
- Bon dosage : [[jet:INT 12]] (Björn a l'avantage, Alchimie culinaire).
- Remuer en huit, jamais en rond : [[jet:AGI 11]].
- +5 points pour un plat réussi, +10 si on partage avec une autre maison.
**La sténo d'Ida** : si Björn montre le carnet, Lurati se tait. Il essuie ses mains, prend le carnet, et lit à voix basse la première page : « Quand le lait tourne dans toutes les casseroles le même soir, c'est que le Sceau a soif. » Il referme le carnet. « Ta grand-mère et moi, on a fait le Concours ensemble, en 1983. On a perdu. »
**Le Concours** : Lurati recrute une équipe de trois pour le Concours de Fondue Étudiante de fin d'année. Il veut Björn, et deux autres. C'est sa quête de l'année (Chapitre 7).
**Jets** : convaincre Lurati d'apprendre la sténo à Björn [[jet:CHA 13]] : il propose une leçon par semaine, le vendredi soir.
**À fouiller** : le garde-manger de Lurati : [[objet:une Tuppermagie de fondue moitié-moitié|s-fondue-01]] · l'étagère des épices lumineuses [[jet:INT 12]] : [[objet:un bocal de poivre qui chante|]] · sous le grand chaudron [[jet:AGI 12]] : [[objet:un sticker « Concours 1983 » collé là depuis quarante ans|s-sticker-communs-09]].

## Scène 3 — Les plumes de démonstration
Décor : [[lieu:le couloir aux trois portes|Couloir aux trois portes]] · [[heure:mardi 17 h|mardi 17:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la professeure Ammann|s-elsbeth-ammann-01]], [[pnj:Samuel|s-samuel-kagi-01]]
> En sortant de la cuisine, vous trouvez la professeure Ammann devant sa salle. Elle n'a pas l'air fâchée, elle a l'air fatiguée. « Il me manque une plume. Je n'aime pas demander ça à des élèves. Mais vous êtes les seuls à ne pas faire semblant de ne pas savoir. »
**La quête** : retrouver la plume argentée. C'est Mattia qui l'a prise, sur ordre de Mara, qui l'a donnée à « quelqu'un qui voulait voir si elle était vraiment magique ».
**Les pistes** :
- La salle commune de Pescolupi : Mattia s'y vante. Il faut un mot de passe, ou Timo [[jet:CHA 13]].
- Jonas, à la bibliothèque le lundi soir : il sait où est la plume. Il peut la rendre en cachette, sur le bureau d'Ammann, si un PJ le lui demande [[jet:CHA 12]].
- Samuel « passe par là » et propose son aide : « Laissez-moi m'en occuper, je suis préfet. » Le lendemain, la plume est revenue, et il reçoit les remerciements d'Ammann. Elle ne le remercie pas très chaleureusement.
! Si les PJ laissent faire Samuel, il gagne leur reconnaissance et Ammann gagne une raison de plus de se méfier. Si Jonas rend la plume, coche l'événement « Jonas devient un allié possible ».
**À fouiller** : le rebord de la fenêtre du couloir : [[objet:une plume argentée tombée|]] (une fausse, en papier d'aluminium : Mattia fait diversion) · le seau du concierge [[jet:INT 11]] : [[objet:un Rivellum rouge vide|s-rivella-rouge-02]].

## Scène 4 — Le colis pour l'infirmerie
Décor : [[lieu:l'infirmerie|Salle infirmerie]] · [[ambiance:soir|crepuscule]] · [[heure:mercredi 18 h|mercredi 18:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:l'Infirmière|s-margrit-hauser-01]], [[pnj:Samuel|s-samuel-kagi-01]]
> Samuel vous arrête dans l'escalier, une boîte en carton sous le bras. « Vous allez à l'aile ouest ? Vous pourriez déposer ça à l'infirmerie ? Je suis en retard pour ma ronde. » La boîte est légère. Elle sent la camomille et quelque chose d'autre, de plus amer.
**Ce qui se passe** : Schwester Hauser reçoit le colis avec un grand sourire et offre un bonbon à chaque PJ. Elle demande, comme à la répartition : « Et votre baguette, elle vous obéit bien ? » Elle note la réponse. Au fond de l'infirmerie, une porte fermée à clé.
**Jets** : identifier l'odeur amère, une herbe à mémoire [[jet:INT 15]] · voir le carnet de l'Infirmière, une liste de noms avec une colonne « flux » [[jet:AGI 14]] pour s'approcher sans être vu.
! C'est la première quête piégée de Samuel : les PJ lui rendent un service, ils se sentent liés. Rien de grave ne se passe encore. Ne dévoile rien : la scène doit paraître gentille.
**À fouiller** : le bocal à bonbons de l'Infirmière : [[objet:un bonbon à la camomille|]] · le chariot de soins [[jet:AGI 13]] : [[objet:une potion de soin|]] · sous la porte fermée du fond [[jet:INT 15]] : [[objet:un pétale d'edelweiss séché|]].

## Scène 5 — Samedi au village (facultative)
Décor : [[lieu:le palier des caves|Palier des caves]] puis [[lieu:la cave d'affinage du village|Cave d'affinage du village alpin]] puis [[lieu:la fromagerie|Fromagerie du village alpin]] puis [[lieu:la place|Place du village alpin]] puis [[lieu:l'épicerie|Épicerie du village alpin]] · [[heure:samedi 14 h|samedi 14:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le chef Lurati|s-ottavio-lurati-01]] (au départ), [[pnj:Frau Rosmarie Inäbnit, l'épicière|]], [[pnj:Seppi|s-fantomes-des-paliers-06]] (dans les caves)
> Le chef Lurati vous tend une liste pliée en quatre et un bon de sortie signé. « Le passage des caves. Tout droit, pas à gauche. Et si l'épicière vous offre un bonbon, vous dites merci deux fois. »
**Ce qui se passe** : Lurati envoie l'équipe du Concours chercher ce qui manque à sa cuisine, avec son budget : [[or:budget du chef, 20 Batzen|+20 Björn]]. Le couloir part du palier des caves, passe sous le lac (il goutte) et ressort dans la cave d'affinage du village, entre les meules. Une échelle remonte à une trappe, au fond de la fromagerie ; le fromager ne lève même pas les yeux. L'épicerie est de l'autre côté de la place, à droite. Seppi le fantôme les suit dans les caves et ment sur le chemin une fois sur deux.
**L'épicerie** : des bocaux du sol au plafond, certains qui brillent, d'autres qui chuchotent. Frau Inäbnit pèse tout sur une balance de cuivre qui dit le prix à voix haute. Elle vend les ingrédients aux prix de la grille :
- Lait d'alpage, farine, pommes de terre : [[or:2 Batzen|-2]] chacun · fromage d'alpage, miel de montagne, chocolat : [[or:3 Batzen|-3]] chacun.
- Herbes des alpages, résine d'arole : [[or:4 Batzen|-4]] · baies sauvages (en saison) : [[or:3 Batzen|-3]].
- Braise de foehn, dans un pot de grès : [[or:8 Batzen|-8]]. L'arrière-boutique (brouillard du Léman, poussière d'étoile) reste fermée aux 1re année.
- Bougies de cire d'abeille, le paquet : [[or:5 Batzen|-5]].
! Ajoute les ingrédients achetés dans la Tuppermagie (onglet 🍲 Cuisine, compteurs +).
**La commère** : Frau Inäbnit parle tout le temps. Elle se plaint qu'« un jeune homme très poli » lui achète trente bougies chaque mois, toujours en liquide, et ne dit jamais pour quoi faire. Si un PJ demande ce qu'il y a au bout de la ruelle de gauche, de l'autre côté de la place : « Rien. Une vieille tombe. Le soldat. On n'y va pas, ça porte malheur. »
**Jets** : négocier un rabais (Delia) [[jet:CHA 13]] : −1 Batzen par article · faire décrire le jeune homme aux bougies [[jet:CHA 14]] : grand, blond, un pin de préfet · ne pas se perdre dans les caves malgré Seppi [[jet:INT 12]].
**À fouiller** : le bocal à bonbons du comptoir (elle en offre un) : [[objet:un Ricolum|s-ricola-03]] · le carton des invendus [[jet:INT 11]] : [[objet:un paquet de 3 stickers communs abîmés|s-sticker-communs-02]] · entre deux meules, dans les caves [[jet:AGI 12]] : [[objet:un fromage oublié qui sent le Cervin|]] (fromage d'alpage pour la Tuppermagie).

## PNJ
- **[[pnj:Professeur Gian-Reto Tscharner|s-gian-reto-tscharner-01]]**, Défense. *Veut* que les élèves sachent se défendre avant d'en avoir besoin. *Parle* court, comme à la montagne. Ment mal.
- **[[pnj:Chef Ottavio Lurati|s-ottavio-lurati-01]]**, Cuisine magique. *Veut* gagner le Concours. *Parle* avec les mains.
- **[[pnj:Professeure Ammann|s-elsbeth-ammann-01]]**. *Veut* sa plume, et savoir si Mara est manipulée. *Parle* comme on rend un verdict.
- **[[pnj:Schwester Margrit Hauser|s-margrit-hauser-01]]**, l'Infirmière. *Veut* (en secret) repérer les élèves au flux fort. *Parle* comme une tante gentille.
- **[[pnj:Fabian Meier|fabian]]**, 1re année, Zurichatt. *Veut* être le premier en tout. *Parle* en défiant tout le monde.
- **[[pnj:Mattia Rezzonico|mattia]]**. *Veut* impressionner Mara. *Parle* avant de réfléchir, et se vante ensuite.
- **[[pnj:Frau Rosmarie Inäbnit|]]**, l'épicière du village (pas d'image pour l'instant). *Veut* tout savoir de tout le monde. *Parle* sans s'arrêter, et finit ses phrases par « mais je ne dis rien ».

## Déclencheurs
- Si les PJ battent l'ombre sans aide, alors Tscharner donne +10 points à chacun et les regarde un peu plus longtemps.
- Si les PJ recopient le message L · F · T · A · V · R · A, alors ils reconnaissent les initiales de l'énigme des 7 flux [[jet:INT 11]].
- Si un PJ demande à Tscharner ce que veut dire 777, alors il répond : « Demandez au professeur Meylan. Et ne demandez à personne d'autre. »
- Si Mattia est dénoncé pour la vitrine, alors −10 points pour Pescolupi, et le trio garde rancune.
- Si Björn accepte les leçons de sténo, alors il pourra déchiffrer une nouvelle page du carnet à chaque chapitre.
- Si les PJ ouvrent le colis de Samuel, alors ils trouvent des sachets d'herbes étiquetés en latin, et une note : « Pour M. H., comme convenu. S. »

## À la fin
- **Points de maison** : +10 pour protéger un camarade ou battre l'ombre ; +5 ou +10 en Cuisine ; +20 si la plume revient grâce aux PJ (Ammann).
- **Objets gagnés** : [[objet:la carte brûlée des cols|]] si les PJ la récupèrent avant Tscharner ; [[objet:un bonbon de l'infirmerie|]].
- **À expertiser** : le fermoir d'argent de l'ombre (30 Batzen de base). Virement 6 h après l'envoi.
- **Sorts appris** : Bouclier d'edelweiss « Edelschild ! », Étincelle « Funko ! », Réchauffe « Glüeh ! ».
- **Ingrédients** : farine, eau de source glaciaire ; braise de foehn si un PJ la prend dans le four de Lurati ; ce que l'équipe achète à l'épicerie (Scène 5).
- **Étoiles** (2 à 4) : l'ombre battue sans aide ; le message recopié ; la première page d'Ida déchiffrée ; la plume rendue à Ammann.
- **Butin de duel** : si le trio cherche sa revanche dans un couloir (EV-COUL-05) et perd, une babiole.
- **Secrets révélés** : le message 777 et les initiales des flux ; Ida et Lurati se connaissent ; l'Infirmière tient une liste avec une colonne « flux ».
- **Fils posés** : l'équipe du Concours ; les leçons de sténo ; le jeune homme aux trente bougies et « le soldat » au bout de la ruelle de gauche ; la porte fermée de l'infirmerie ; Tscharner sait quelque chose.
- **Événements secondaires possibles** : EV-COUL-05 (le duel improvisé, si le trio cherche sa revanche), EV-COMM-03 (la soirée jeux du vendredi), EV-DEH-01 (le balai fou, le vendredi après le Vol).
- **À préparer pour la suite** : sauter jusqu'à fin octobre. Halloween tombe un jeudi, un jour sans cours en 1re année : le chapitre commence au banquet du soir.
` },

/* ================================================================ CHAPITRE 5 */
{ id: 'ch1-5', kind: 'chapitre', year: 1, num: 5, text: `# Chapitre 5 — Halloween

## En bref
- **Objectif** : le soir d'Halloween. Un banquet, une farce du trio dans la serre de nuit qui tourne mal, une plante échappée, et au matin [[objet:l'edelweiss à sept pétales|s-edelweiss-a-7-petales-01]] apparaît dans l'école.
- **Ce que les PJ doivent obtenir** : la preuve que le trio volait des edelweiss, la plante rattrapée (ou au moins repoussée), et la première vue du symbole du cercle.
- **Durée** : une séance moyenne (3 h). Coupe après le combat si besoin : la Scène 5 peut ouvrir la séance suivante.
- **Carton d'ouverture** : [[titre:Chapitre 5 — Halloween|Jeudi 31 octobre]]
> Fin octobre, le lac a pris la couleur de l'ardoise. Les arbres de la cour ont lâché leurs feuilles en une nuit, et Herr Furrer les ramasse en grognant. Dans la Grande salle, quelqu'un a sculpté des courges du Valais, et elles regardent les élèves manger.
! Ce qui se passe vraiment : Samuel a demandé à Mara des edelweiss de la serre de la professeure Bärtschi. Mara a monté une farce contre les PJ pour couvrir le vol. Elle ne sait pas que les fleurs serviront à fabriquer les pins du cercle, ni que le symbole va apparaître le lendemain.

## Scène 1 — Le banquet d'Halloween
Décor : [[lieu:la Grande salle|Grande salle]] · [[ambiance:soir de fête|crepuscule]] · [[heure:jeudi 19 h|jeudi 19:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la directrice|s-hortense-grison-01]], [[pnj:le chef Lurati|s-ottavio-lurati-01]], [[pnj:Samuel|s-samuel-kagi-01]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]], [[pnj:Timo|timo]]
> Des bougies flottent sous le plafond, et des chauves-souris en papier battent des ailes entre elles. Il y a de la soupe de courge, des marrons chauds, et une tarte aux pommes que le chef Lurati sert lui-même. Le bruit est énorme. À la table de Pescolupi, Mara ne mange pas : elle regarde l'horloge.
**Ce qui se passe** : une ambiance de fête. Laisse les PJ profiter. Pendant le dessert, un billet glissé sous l'assiette d'un PJ : « La professeure Bärtschi cherche des volontaires pour nourrir les plantes de nuit. Serre, 21 h. Venez à trois. » L'écriture imite celle d'un prof.
**Jets** : voir que le billet est un faux, l'encre est encore fraîche [[jet:INT 13]] · voir Timo glisser le billet [[jet:INT 15]].
**Le concours de courges** : Lurati organise un vote. +5 points à la maison qui a la plus belle courge. Björn peut participer [[jet:INT 12]].
**À fouiller** : les courges sculptées, dans la plus grosse [[jet:AGI 11]] : [[objet:un sticker citrouille qui rit|s-stickers-maudits-03]] · la table du dessert : [[objet:une tarte aux pommes entière|s-tarte-aux-pommes-03]] (Lurati : « Pour Ida. ») · sous l'assiette de Timo [[jet:INT 14]] : [[objet:le brouillon du faux billet|]].

## Scène 2 — La serre de nuit
Décor : [[lieu:la serre de nuit|Serre nuit]] · [[ambiance:nuit|nuit]] · [[heure:jeudi 21 h|jeudi 21:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]]
> La serre est une cathédrale de verre. La nuit, les plantes ne dorment pas : elles s'ouvrent. Des champignons bleus éclairent le sol, des lianes se déplient au plafond, et quelque chose respire lentement dans un grand pot au fond. Il fait chaud, humide. La porte se referme derrière vous avec un petit clic.
**Ce qui se passe** : c'est la farce. Mattia a verrouillé la porte de l'extérieur. Le plan de Mara : enfermer les PJ, qu'ils se fassent prendre par Herr Furrer après le couvre-feu, et perdre des points. Pendant ce temps, Mara et Jonas sont dans l'aile des edelweiss, au fond de la serre, avec un sac.
**Ce qui tourne mal** : Mattia a aussi ouvert le grand pot pour faire peur. Dedans, une [[pnj:plante carnivore|]] de la professeure Bärtschi, qu'on appelle « Gloria ». Elle a faim.
**Jets** : ouvrir la porte sans clé [[jet:INT 13]] ou [[jet:AGI 14]] · voir Mara et Jonas au fond, avec les edelweiss [[jet:INT 12]].
**Par la vitre** : la serre donne sur le lac et, au loin, sur la lisière de la forêt. À 21 h 07, un PJ qui regarde dehors voit une tour de pierre se dessiner à l'orée de la forêt, avec une fenêtre éclairée au sommet. Une seconde, puis plus rien [[jet:INT 13]]. Ce soir d'Halloween, les flux s'agitent et le sort d'oubli vacille. Montre le décor [[lieu:la tour apparente|Forêt, tombe d'Ulrich et tour]] le temps d'une phrase, puis reviens à la serre.
**À fouiller** : les champignons bleus [[jet:INT 12]] : [[objet:un champignon lumineux|]] (éclaire comme une lampe pendant une heure) · l'établi de Bärtschi : [[objet:un sécateur enchanté|]] · l'aiguille de la serre où dort une chenille [[jet:AGI 13]] : [[objet:un sticker-papillon de nuit|s-stickers-holo-04]] (Laura).

## Scène 3 — Gloria
Décor : [[lieu:la serre d'Halloween|Serre halloween]] · [[ambiance:danger|danger]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Jonas|jonas]], [[pnj:Mara|mara]]
**À fouiller** : le pot vide de Gloria, une fois le combat fini : [[objet:une graine de Gloria|]] · la plate-bande des edelweiss [[jet:INT 12]] : [[objet:un edelweiss à sept pétales oublié par Mara|]].

### Combat : Gloria la plante
Initiative [[jet:AGI]]. Gloria est lente, mais elle a de l'allonge.
- **Gloria**, 18 PV. Lianes : une attaque sur deux PJ par tour ([[jet:AGI 12]] ou agrippé, 1d4 PV par tour jusqu'à un jet de [[jet:VOL 12]]). Une fois par combat, elle crache un nuage de pollen ([[jet:VOL 13]] ou endormi 1 tour).
- **Faiblesses** : la chaleur (Chaleur de Four, Étincelle « Funko ! », double dégâts ; Réchauffe « Glüeh ! » la fait reculer d'une case), et la musique douce (un PJ qui chante ou siffle [[jet:CHA 14]] la fait hésiter 1 tour).
- **Jonas** est agrippé au deuxième tour. Mara le regarde, puis elle part avec le sac par la porte du fond. Si un PJ libère Jonas, il ne l'oublie pas.
**Fin du combat** : à 6 PV, Gloria fuit par une bouche d'aération. Elle finira dans les toilettes hantées (quête secondaire « La serre »).
**Butin** : en fuyant, Gloria laisse tomber [[objet:une graine dorée|]] (objet précieux, 60 Batzen de base à l'expertise, ou à garder pour Bärtschi). Pas de médaille.
! Si les PJ perdent, personne n'est grièvement blessé : Herr Furrer arrive avec une lanterne, Gloria se replie, et tout le monde finit à l'infirmerie.

## Scène 4 — Pris après le couvre-feu
Décor : [[lieu:la cour de nuit|Académie cour nuit]] · [[heure:jeudi 21 h 45|jeudi 21:45]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Herr Furrer|s-beat-furrer-01]], [[pnj:la professeure Bärtschi|s-annemarie-bartschi-01]], [[pnj:le professeur Tscharner|s-gian-reto-tscharner-01]]
> Une lanterne, un chien qui aboie, et la voix de Herr Furrer : « Premières années. Dehors. À dix heures moins le quart. » Derrière lui, une femme ronde en robe verte court vers la serre en criant un prénom : « Gloria ! Gloria, ma belle ! »
**Ce qui se passe** : Furrer retire 10 points par élève, sans exception. La professeure Bärtschi constate le désastre, et surtout qu'il manque une quarantaine d'edelweiss. Tscharner arrive en dernier, regarde les traces de lianes, puis les PJ.
**Se défendre** : expliquer la farce sans dénoncer Jonas [[jet:CHA 14]]. Tscharner rend la moitié des points si les PJ ont protégé quelqu'un.
**Jets** : convaincre Bärtschi que ce n'est pas eux [[jet:CHA 13]]. Elle note leur nom pour plus tard, en bien.
**À fouiller** : la lanterne de Furrer, posée par terre : [[objet:un trousseau de clés oublié|]] (il le cherche le lendemain, +10 points si on le rend) · le gravier de la cour [[jet:INT 13]] : [[objet:l'insigne de Pescolupi arraché à la robe de Mattia|]].

## Scène 5 — Le matin de l'edelweiss
Décor : [[lieu:le hall de la coupole|Hall de la coupole]] · [[ambiance:matin froid|hiver]] · [[heure:vendredi 7 h|vendredi 07:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la directrice|s-hortense-grison-01]], [[pnj:Mara|mara]], [[pnj:Samuel|s-samuel-kagi-01]], [[pnj:la professeure Ammann|s-elsbeth-ammann-01]]
> Le lendemain, tout le monde descend plus tôt que d'habitude. Une foule s'est formée dans le hall. Sur le verre de la coupole, dessinée dans le givre, il y a une fleur. Une étoile blanche à sept pétales, grande comme une table, parfaite. Le soleil se lève derrière, et elle ne fond pas.
**Ce qui se passe** : la directrice fait dégager le hall. Les profs se regardent. Ammann et Tscharner échangent quelques mots à voix basse. Samuel organise la circulation des élèves : « Ce n'est rien, suivez le panneau. »
**Mara** : elle est blanche. Elle n'avait pas prévu ça. Un PJ qui l'observe voit qu'elle a peur [[jet:INT 12]]. Si un PJ lui parle seul à seule [[jet:CHA 15]], elle lâche : « On m'a dit que c'était pour une collection. »
**Jets** : compter les pétales, sept, comme les traits de la montre [[jet:INT 10]] · entendre Ammann dire « le cercle » à Tscharner [[jet:AGI 13]] pour s'approcher sans être vu.
! C'est la première apparition du cercle de l'edelweiss dans l'école. Les élèves vont en parler pendant des semaines. Personne, chez les profs, ne donnera d'explication.
**À fouiller** : le sol du hall, sous la coupole [[jet:INT 13]] : [[objet:des cristaux de givre qui ne fondent pas|]] · le panneau d'affichage : [[objet:une affiche « Sortie interdite après le couvre-feu »|]].

## PNJ
- **[[pnj:Professeure Annemarie Bärtschi|s-annemarie-bartschi-01]]**, Botanique (pas d'image pour l'instant). *Veut* sauver ses edelweiss. *Parle* avec un accent de l'Emmental, appelle ses plantes « ma belle ».
- **[[pnj:Gloria|s-gloria-01]]**, plante carnivore. *Veut* manger. *Parle* par claquements.
- **[[pnj:Herr Furrer|s-beat-furrer-01]]**. *Veut* faire respecter le couvre-feu. *Parle* en comptant.
- **[[pnj:Mara|mara]]**. *Veut* servir celui qui lui promet la vérité. *Parle* moins que jamais après le matin de l'edelweiss.
- **[[pnj:Jonas|jonas]]**. *Veut* que Mara arrête. Après la serre, il commence à douter d'elle.
- **[[pnj:Timo|timo]]**. *Veut* faire partie du groupe de Mara. C'est lui qui a écrit le faux billet.

## Déclencheurs
- Si les PJ ne vont pas à la serre, alors Gloria s'échappe quand même : elle attaque les PJ dans le hub des salles communes, à minuit.
- Si un PJ libère Jonas, alors Jonas dit « merci », pour la première fois. Coche l'événement allié si ce n'est pas fait.
- Si les PJ attrapent Mara avec le sac, alors elle lâche le sac et s'enfuit. Dedans, 12 edelweiss ; les autres sont déjà partis.
- Si les PJ dénoncent le trio à Bärtschi, alors Pescolupi perd 30 points, mais Mara les déteste ouvertement jusqu'à la fin de l'année.
- Si Laura colle son papillon sur une feuille de la serre, alors il s'envole vers une plate-bande vide : c'est là que poussaient les edelweiss à sept pétales.
- Si un PJ a vu la tour et en parle à Ammann, alors elle pâlit : « Vous n'avez rien vu. Et vous ne le dites à personne d'autre. » Si c'est à Samuel, il rit : « Le reflet de la tour d'astronomie. Ça arrive. »
- Si Delia regarde ses médailles pendant le combat, alors elle voit qu'elles chauffent quand elle rate un jet.

## À la fin
- **Points de maison** : +5 pour la courge ; −10 par élève dehors après le couvre-feu ; +10 pour avoir protégé Jonas ; une partie rendue par Tscharner.
- **Objets gagnés** : [[objet:un edelweiss à sept pétales|]] (si les PJ en ramassent un dans la serre) ; [[objet:le faux billet|]].
- **À expertiser** : la graine dorée de Gloria (60 Batzen de base), si les PJ ne la rendent pas à Bärtschi (qui offre alors [[or:20 Batzen|+20]] et sa gratitude).
- **Ingrédients** : herbes des alpages et edelweiss (serre) ; un champignon fantôme si les PJ suivent Gloria jusqu'aux toilettes hantées.
- **Étoiles** (2 à 3) : le faux billet démasqué ; Jonas libéré ; Mara qui avoue « une collection ».
- **Secrets révélés** : le cercle de l'edelweiss existe et il est dans l'école ; quelqu'un commande des edelweiss à Bärtschi ; Mara est utilisée sans le savoir.
- **Fils posés** : Gloria dans les toilettes hantées ; Jonas doute ; la tour vue une seconde à l'orée de la forêt ; Ammann et Tscharner savent ce qu'est « le cercle ».
- **Événements secondaires possibles** : EV-NUIT-01 (la ronde du concierge), EV-COUL-03 (les toilettes hantées, une fois Gloria réfugiée).
- **À préparer pour la suite** : l'hiver. Le cours de Vol sous la neige, la bibliothèque la nuit et le chapitre arraché. Prévois le décor de la [[lieu:cour en hiver|Académie cours hiver]].
` },

/* ================================================================ CHAPITRE 6 */
{ id: 'ch1-6', kind: 'chapitre', year: 1, num: 6, text: `# Chapitre 6 — Le chapitre arraché

## En bref
- **Objectif** : l'hiver. Un cours de Vol sous la neige où la coach Imboden forme son équipe, une lettre de l'UMS au filigrane suspect, et une expédition de nuit dans la bibliothèque pour retrouver le chapitre arraché du professeur Meylan.
- **Ce que les PJ doivent obtenir** : une place dans l'équipe de la course de fin d'année, le chapitre arraché, et le premier passage secret.
- **Durée** : une longue séance (3 h 30). Si besoin, coupe après le cours de Vol.
- **Carton d'ouverture** : [[titre:Chapitre 6 — Le chapitre arraché|Décembre, sous la neige]]
> La neige est arrivée un mardi, et elle n'est plus repartie. Le lac a gelé sur les bords. Le matin, les fenêtres des dortoirs sont couvertes de fougères de givre, et chaque fois, quelqu'un vérifie qu'il n'y a pas d'edelweiss dedans.

## Scène 1 — Le Vol sous la neige
Décor : [[lieu:le terrain de vol|Salle cours de vol]] · [[ambiance:hiver|hiver]] · [[meteo:neige|neige]] · [[heure:mercredi 9 h|mercredi 09:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la coach Imboden|s-nadia-imboden-01]], [[pnj:Mattia|mattia]], [[pnj:Fabian|fabian]], [[pnj:Ladina Caflisch|ladina]]
> Le terrain est blanc. Les cerceaux au-dessus du lac portent des chapeaux de neige. La coach Imboden a ses lunettes sur le front et un sifflet entre les dents. « Ceux qui ont acheté un CyberBroom, levez la main. Bien. Vous allez apprendre ce que veut dire capricieux par temps froid. »
**Le cours** : un parcours de trois cerceaux au-dessus du lac gelé. Imboden cherche des élèves pour la course de fin d'année.
**Le sort** : Appel du balai « Bäse, chumm ! » ([[jet:AGI 10]]), utile quand un balai cale au-dessus de la glace. S'il n'est pas encore dans 📖 Codex, révèle-le maintenant.
- Décoller proprement : [[jet:AGI 11]] (−2 avec un CyberBroom, +1 avec un Minibrum).
- Passer les trois cerceaux : trois jets de [[jet:AGI 12]].
- Garder son calme quand le balai cale au-dessus de la glace : [[jet:VOL 13]].
**Le sauvetage** : Ladina, une élève de Zurichatt, décroche au-dessus du lac. Un PJ qui la rattrape [[jet:AGI 14]] gagne +10 points et une place d'office dans l'équipe.
**L'équipe** : Imboden prend les trois meilleurs. Mattia et Fabian sont pris aussi, quoi qu'il arrive. La course aura lieu en juin.
! Imboden soupçonne qu'on a saboté son balai le jour de sa chute, il y a des années. Si un PJ lui pose la question, elle répond seulement : « Vérifiez toujours votre balai vous-même. Toujours. »
**À fouiller** : la cabane à matériel [[jet:INT 11]] : [[objet:un Ricolum contre le froid|s-ricola-04]] · la neige sous les cerceaux [[jet:AGI 13]] : [[objet:une paire de lunettes de vol d'Imboden, fêlées|]] · le thermos de la coach : [[objet:une Tuppermagie de soupe chaude|s-soupe-02]].

## Scène 2 — Le courrier de décembre
Décor : [[lieu:la Grande salle|Grande salle]] · [[ambiance:hiver|hiver]] · [[heure:jeudi 7 h 30|jeudi 07:30]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel|s-samuel-kagi-01]]
> Les tubes de laiton crachent plus de lettres que d'habitude : les vacances approchent, les familles écrivent. Une enveloppe épaisse, crème, atterrit devant Delia, avec le logo de l'UMS.
**Ce qui se passe** : si Delia a écrit à l'UMS au sujet de A. R., Frau Vogel répond. La lettre est polie, longue, et ne dit rien. Mais à la lumière, le papier porte un filigrane : un edelweiss à sept pétales. Si Delia n'a pas écrit, la lettre arrive quand même : une « mise à jour des conditions » du coffre n°3, avec le même filigrane.
**Les autres lettres** : Ida écrit à Björn, en sténo. Avec les leçons de Lurati, il déchiffre : « Ne laisse personne goûter ce qu'il y a dans la Tuppermagie. Personne. » Les parents de Laura envoient une photo de son chat.
**Samuel** : il remarque l'enveloppe de l'UMS. « Ah, la banque. Ils sont toujours en retard d'une lettre. » Il a l'air de savoir ce qu'elle contient.
**Jets** : voir le filigrane [[jet:INT 12]] · voir Samuel regarder l'enveloppe une seconde de trop [[jet:INT 15]].
**À fouiller** : les tubes de laiton, une lettre retombée [[jet:AGI 12]] : [[objet:une carte de Noël sans signature avec sept traits dorés|]] · la table de Björn : [[objet:une Tuppermagie de rösti envoyée par Ida|s-rosti-01]].

## Scène 2 bis — Le marché de Noël du village (facultative)
Décor : [[lieu:la place sous la neige|Place du village alpin]] · [[ambiance:hiver|hiver]] · [[meteo:neige|neige]] · [[heure:samedi 15 h|samedi 15:00]], puis [[lieu:la ruelle de gauche|Ruelle de gauche du village alpin]] et [[lieu:la lisière|Forêt, tombe d'Ulrich (tour cachée)]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Frau Inäbnit, l'épicière|]], [[pnj:Herr Furrer|s-beat-furrer-01]], [[pnj:Kofi|kofi]], [[pnj:Noémie|noemie]]
> Le samedi avant les vacances, toute l'école traverse le lac gelé à pied, derrière Herr Furrer. Le village sent le vin chaud et la cannelle. Des chalets de bois sur la place, des bougies dans toutes les fenêtres, et une crèche dont les moutons bêlent pour de vrai.
**Ce qui se passe** : une après-midi libre au marché. L'épicière tient un stand de miel et de biscuits devant sa boutique. Björn trouve le miel de montagne pour sa cuisine ([[or:3 Batzen|-3]]). Les PJ peuvent faire leurs cadeaux de Noël : chocolats ([[or:6 Batzen|-6]]), un paquet de stickers ([[or:10 Batzen|-10]]), une écharpe tricotée ([[or:40 Batzen|-40]]). La boulangerie de la rue gourmande vend des biscômes ([[or:4 Batzen|-4]]).
**La tombe sans neige** : au bout de la ruelle de gauche, là où la lumière brillait le soir de l'arrivée, il n'y a qu'une clairière de ronces sous la neige, un panneau de bois illisible, et une pierre moussue où la neige ne tient pas. Une épée rouillée y est plantée jusqu'à la garde. L'inscription, en vieux bernois : « Hie lit Ulrich von Tobel. Er hielt die Tür. »
**Jets** : traduire l'inscription (Ici repose Ulrich von Tobel. Il a tenu la porte.) [[jet:INT 13]] · sentir que la clairière est trop grande, que le regard glisse sur quelque chose [[jet:VOL 15]] · voir des traces de pas qui s'arrêtent net au milieu de la clairière [[jet:INT 14]] · arracher l'épée : impossible, elle ne bouge pas d'un cheveu.
! La tour est là, cachée. Ne la montre pas. Le Déverrouillage et l'Écho du passé ne marchent pas encore ici : il faut connaître l'histoire de la tour (2e année). Un Écho du passé tenté sur la tombe montre seulement une porte, et une main qui la tient.
**Ulrich** : si les PJ parlent de la tombe au fantôme d'Ulrich, sur le palier de l'étage 1, il se tait pour la première fois. Puis : « On ne parle pas des morts devant eux. Revenez quand vous saurez compter. » Il disparaît jusqu'au chapitre suivant.
**À fouiller** : sous le stand de l'épicière : [[objet:un biscuit de Noël en forme d'edelweiss à sept pétales|]] (elle en vend « à la demande d'un client ») · au pied de la tombe [[jet:INT 12]] : [[objet:une bougie à moitié brûlée, encore tiède|]] · une branche basse à la lisière [[jet:AGI 13]] : [[objet:une plume grise, longue comme un avant-bras|]] (une plume de Veilleur : le peuple oiseau observe).
## Scène 3 — La bibliothèque, la nuit
Décor : [[lieu:la bibliothèque de nuit|Bibliothèque]] · [[ambiance:obscurité|sombre]] · [[heure:jeudi 22 h|jeudi 22:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Monsieur Zgraggen|s-pius-zgraggen-01]], [[pnj:Herr Furrer|s-beat-furrer-01]]
> La nuit, la bibliothèque n'est plus la même pièce. Les lampes vertes sont éteintes, il ne reste que la lune à travers les hautes fenêtres. Les livres chuchotent entre eux quand on passe. Tout au fond, la porte de la réserve, que vous avez vue le premier lundi.
**Pourquoi y aller** : le chapitre arraché de Meylan. Si les PJ hésitent, Meylan lui-même leur glisse, à la fin d'un cours : « Si j'avais votre âge et vos jambes, j'irais voir dans la réserve. La nuit, Zgraggen dort. »
**La réserve** : trois étagères, des livres enchaînés. Il faut trouver le bon.
- Ouvrir la porte de la réserve [[jet:INT 13]] (ou la clé, si Zgraggen a ri au Chapitre 3).
- Chercher sans faire tomber de livre : [[jet:AGI 12]]. Chaque échec réveille un livre qui crie (EV-COUL-04).
- Le papillon de Laura vole vers un livre précis : *Les Sceaux de 777*, celui que Samuel n'a jamais rendu. Il est là, revenu tout seul, avec des pages en moins.
**La ronde** : au troisième bruit, Herr Furrer entre avec son chien. Se cacher [[jet:AGI 13]] (EV-NUIT-01).
**À fouiller** : le bureau de Zgraggen : [[objet:une lampe de lecture|]] · les livres enchaînés, un livre qui s'ouvre tout seul [[jet:INT 13]] : [[objet:un sticker ancien collé en ex-libris|s-stickers-holo-01]] · le coin de lecture de Samuel, sous un coussin [[jet:INT 15]] : [[objet:une liste de baguettes recopiée de l'écriture de Samuel|]].

## Scène 4 — Le passage secret
Décor : [[lieu:le passage secret|Passage secret]] puis [[lieu:le carrefour souterrain|Carrefour souterrain]] · [[ambiance:obscurité|sombre]] · [[heure:jeudi 22 h 40|jeudi 22:40]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Jonas|jonas]]
> Derrière la dernière étagère de la réserve, le papillon se colle contre le bois. Le panneau cède sous la main. Un escalier en colimaçon descend dans le noir, et il fait plus froid à chaque marche.
**Ce qui se passe** : le passage mène sous l'école, à un carrefour de couloirs de pierre. Une porte porte sept rainures. Le chapitre arraché est là, glissé dans une niche, protégé par une toile cirée. Quelqu'un l'a caché ici exprès, il y a très longtemps.
**Jonas** (seulement s'il est devenu un allié) : il est déjà là, une lampe à la main. Il a suivi Mara la semaine dernière jusqu'à ce carrefour. « Elle cherchait la même chose que vous. Elle ne l'a pas trouvée. »
**Jets** : trouver la niche [[jet:INT 13]] · comprendre que la porte aux sept rainures mène au donjon [[jet:INT 15]].
Coche l'événement « Les PJ trouvent un premier passage secret sur le plan ».
**À fouiller** : les marches de l'escalier, une marche creuse [[jet:INT 13]] : [[objet:une carte CFZ d'un ancien élève, 1985|s-carte-cff-01]] · le carrefour : [[objet:la lampe de Jonas|]] (s'il est là) · la porte aux sept rainures, la poussière au pied [[jet:INT 14]] : des traces de pas récentes, en pointure de grand.

## Scène 5 — Le chapitre
Décor : [[lieu:la salle d'histoire de la magie|Salle histoire de la magie]] · [[heure:lundi 14 h|lundi 14:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le professeur Meylan|s-albert-meylan-01]]
> Meylan prend les pages avec des mains qui tremblent. Il les pose sur la tapisserie du Cervin, et les sept symboles brillent un peu plus fort. Il lit longtemps sans rien dire.
**Ce que dit le chapitre** (à lire aux joueurs) :
> « Le Sceau ne tient pas tout seul. Il tient par sept symboles, un par flux, que les gardiens d'alors ont cachés aux quatre coins du pays, pour que personne ne puisse les réunir. Qui les réunit tient le Cor ; qui tient le Cor tient les flux. Ceux qui portaient la fleur à sept pétales le savaient. Ils ont essayé une fois. Ils essaieront encore. »
**Ce qui se passe** : Meylan remercie les PJ, donne +20 points à chacun, et leur demande de ne parler du chapitre à personne. Il range les pages dans sa veste, pas dans sa vitrine.
! Meylan sait où sont deux des symboles (Fromage et Air) et a juré de ne jamais le dire. Il ne le dira pas cette année. Mais il sait maintenant que les PJ cherchent.
**Jets** : demander à Meylan qui sont « ceux qui portaient la fleur » [[jet:CHA 14]] : « Un cercle. Il y a cent ans, on les croyait morts. »
**À fouiller** : la vitrine de Meylan, maintenant ouverte : [[objet:un mini cor des alpes de démonstration|s-mini-cor-des-alpes-01]] (il le prête jusqu'à la fin de l'année).

## Scène 6 — La certification de Noël
Décor : [[lieu:la Grande salle|Grande salle]] · [[ambiance:hiver|hiver]] · [[heure:vendredi 9 h|vendredi 09:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la professeure Ammann|s-elsbeth-ammann-01]], [[pnj:le professeur Tscharner|s-gian-reto-tscharner-01]], [[pnj:le chef Lurati|s-ottavio-lurati-01]], [[pnj:la coach Imboden|s-nadia-imboden-01]], [[pnj:le professeur Meylan|s-albert-meylan-01]]
> Le dernier vendredi avant les vacances, les tables de la Grande salle ont été poussées. À la place, cinq pupitres, un par matière, et derrière chacun un prof qui a l'air de s'ennuyer, ou de s'amuser. Un sablier par élève.
**L'épreuve** : chaque PJ choisit une matière de l'année et passe une épreuve courte devant son prof. Jet de [[jet:13]] : d20 + la stat indiquée + ses étoiles (3 au plus).
- **Sortilèges** (Ammann) : faire léviter une plume dans un courant d'air [[jet:INT 13]].
- **Défense** (Tscharner) : tenir le Bouclier d'edelweiss sous trois attaques [[jet:VOL 13]].
- **Histoire** (Meylan) : réciter l'énigme et expliquer un symbole [[jet:INT 13]].
- **Cuisine** (Lurati) : un Bouillon d'edelweiss en dix minutes [[jet:INT 13]].
- **Vol** (Imboden) : décoller, un cerceau, atterrir [[jet:AGI 13]].
**Résultat** : réussie, +0,5 niveau (niveau 1,5), la matière notée dans « Certifications obtenues », les étoiles repartent à 0. Ratée, les étoiles restent, et on repasse la matière aux Examens.
**Les nouveaux sorts** : au retour des vacances, les PJ de niveau 1,5 apprennent Déverrouillage « Sloz ! » (Sortilèges) et Écho du passé « Cuimhne ! » (Histoire). Révèle-les dans 📖 Codex.
! Si le module de questions (QCM) est prêt d'ici là, il peut remplacer le jet pour une partie de l'épreuve.
**À fouiller** : le pupitre de Meylan, sous les copies : [[objet:un sujet d'examen de 1985, corrigé à l'encre rouge|]] · la table des boissons : [[objet:un chocolat chaud du foehn|]].

## PNJ
- **[[pnj:Coach Nadia Imboden|s-nadia-imboden-01]]**, Vol sur balai. *Veut* une équipe qui gagne. *Parle* comme une entraîneuse, avec un sifflet.
- **[[pnj:Ladina Caflisch|ladina]]**, 1re année, Zurichatt. *Veut* voler mieux que son grand frère. *Parle* romanche quand elle jure.
- **[[pnj:Frau Vogel|s-employes-de-gare-02]]** (par lettre). *Veut* qu'on arrête de demander. *Écrit* sur un papier qui la trahit.
- **[[pnj:Professeur Meylan|s-albert-meylan-01]]**. *Veut* qu'on garde le secret. *Parle* comme s'il avait peur pour la première fois.
- **[[pnj:Jonas|jonas]]**. *Veut* comprendre ce que fait Mara. *Parle* plus qu'avant, si les PJ l'ont aidé dans la serre.

## Déclencheurs
- Si un PJ refuse d'entrer dans l'équipe de vol, alors Imboden lui propose d'être mécanicien de l'équipe : il vérifiera les balais avant la course (utile au Chapitre 7).
- Si Delia montre la lettre filigranée à Ammann, alors Ammann la garde, et dit : « Ne répondez pas. Et ne leur écrivez plus. »
- Si les PJ sont pris dans la bibliothèque, alors −10 points par élève, et Zgraggen leur fait ranger la réserve un samedi (ce qui leur donne une deuxième chance de chercher).
- Si les PJ lisent le chapitre avant de le rendre, alors ils gardent une copie dans le cahier magique, et Meylan ne leur en veut pas.
- Si les PJ essaient d'ouvrir la porte aux sept rainures, alors elle ne bouge pas. La montre des PJ, approchée de la porte, se met à tourner à l'envers.
- Si les PJ parlent du chapitre à Samuel, alors il s'y intéresse beaucoup, et le chapitre disparaît de la veste de Meylan avant la fin de l'année.

## À la fin
- **Points de maison** : +10 pour le sauvetage en vol ; +20 par PJ pour le chapitre (Meylan) ; −10 par élève pris la nuit.
- **Objets gagnés** : [[objet:la copie du chapitre arraché|]] ; [[objet:la lettre filigranée de l'UMS|]] ; une place dans l'équipe de vol.
- **Sorts** : Appel du balai « Bäse, chumm ! » ; après la certification, Déverrouillage « Sloz ! » et Écho du passé « Cuimhne ! ».
- **Certification de Noël** : +0,5 niveau par épreuve réussie.
- **Ingrédients** : plume (canards du lac gelé), touffe de poils (une marmotte calmée), miel de montagne (marché de Noël du village, Scène 2 bis).
- **Étoiles** (2 à 4) : Ladina sauvée ; le filigrane repéré ; le chapitre retrouvé ; le passage secret ouvert sans se faire prendre.
- **Secrets révélés** : les sept symboles sont cachés dans le pays ; le cercle de l'edelweiss est ancien et veut le Cor ; l'UMS est liée au cercle (au moins Frau Vogel) ; Samuel a eu le livre entre les mains.
- **Fils posés** : la porte aux sept rainures vers le donjon ; la tombe d'Ulrich et la clairière trop grande ; la plume grise ; Jonas qui suit Mara ; la Tuppermagie que personne ne doit goûter.
- **Événements secondaires possibles** : EV-NUIT-04 (l'observation interdite, une nuit claire), EV-COMM-04 (le mal du pays, avant les vacances), EV-REPAS-03 (le pari entre maisons, avant la course).
- **À préparer pour la suite** : sauter jusqu'en juin. Le Concours de Fondue, la course de balais et le donjon.
` },

/* ================================================================ CHAPITRE 7 */
{ id: 'ch1-7', kind: 'chapitre', year: 1, num: 7, text: `# Chapitre 7 — Fin d'année

## En bref
- **Objectif** : la dernière semaine de juin. Le Concours de Fondue Étudiante, la course de balais, puis le donjon, où le trio cherche quelque chose pour Samuel dans la salle au trésor. Fin d'année, coupe des maisons, et une lettre pour Delia.
- **Ce que les PJ doivent obtenir** : une victoire sur le trio, la vue de la Swotch Cosmique, la mission d'été de la directrice, et la preuve que A. R. est vivant.
- **Durée** : une très longue séance, ou deux. Coupe après la course (Scène 2) si besoin.
- **Carton d'ouverture** : [[titre:Chapitre 7 — Fin d'année|La dernière semaine de juin]]
> Le lac a retrouvé sa couleur. Les fenêtres sont ouvertes, la cour sent l'herbe coupée et la crème solaire. Dans une semaine, le Zug repart pour Bâle. Dans la salle des trophées, quelqu'un a déjà astiqué la coupe des maisons.
! Ce qui se passe vraiment : Samuel a demandé à Mara de rapporter « une montre » de la salle au trésor, au fond du donjon, derrière la porte aux sept rainures. C'est la Swotch Cosmique. Il croit qu'elle ouvre la voie au symbole du Temps. Mara croit qu'elle trouvera là-bas le dossier de son père. La montre refuse de quitter son socle.

## Scène 0 — Les Examens
Décor : [[lieu:la Grande salle|Grande salle]] · [[heure:lundi 9 h|lundi 09:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la professeure Ammann|s-elsbeth-ammann-01]], [[pnj:le professeur Meylan|s-albert-meylan-01]]
> La semaine des Examens, l'école se tait. On entend les plumes gratter, les sabliers couler, et parfois un élève qui soupire trop fort.
**L'épreuve** : comme à Noël. Chaque PJ choisit une matière (une autre, ou celle qu'il a ratée) et passe un jet de [[jet:13]] : d20 + la stat de l'épreuve + ses étoiles (3 au plus). Réussie : +0,5 niveau (niveau 2 si les deux certifications sont passées), notée sur la fiche.
! Les Examens peuvent aussi se jouer en accéléré, un jet par PJ, si la séance est longue.

## Scène 1 — Le Concours de Fondue Étudiante
Décor : [[lieu:la cuisine magique|Salle cuisine magique]] · [[heure:vendredi 18 h|vendredi 18:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le chef Lurati|s-ottavio-lurati-01]], [[pnj:Kofi|kofi]], [[pnj:Noémie|noemie]], [[pnj:les juges|s-civils-01]]
> Quatre équipes, quatre caquelons, trois juges venus de Fribourg, de Lugano et du Valais. Le chef Lurati ne tient pas en place. « Pas de panique. Personne ne panique. Moi, je panique pour tout le monde. »
**L'épreuve** : trois manches, en équipe. Les autres PJ peuvent aider en cuisine ou en salle.
**Les plats** : la Fondue moitié-moitié ([[jet:INT 16]] dans le livre de cuisine) pour la finale ; l'Assiette valaisanne d'Ida si Björn a déchiffré la page et qu'il a le vin du Valais. Les portions gagnantes vont dans la Tuppermagie (bouton « Ranger »).
- **Le choix des fromages** : [[jet:INT 13]] (Björn : Goût infini, avantage).
- **La liaison** : le vin, la fécule, le bon moment [[jet:INT 14]]. Une page du carnet d'Ida donne la réponse si Björn l'a déchiffrée.
- **La présentation** : servir les juges et les faire sourire [[jet:CHA 13]].
Deux réussites sur trois : l'équipe gagne. Lurati pleure.
**L'ingrédient d'Ida** : si Björn ouvre la Tuppermagie pendant le concours, il y trouve une fiole de lait qui ne tourne jamais. Ida lui avait dit de ne laisser personne la goûter. Un juge la remarque, et demande à qui elle appartient.
! Cette fiole est une goutte du flux du Lait, gardée par Ida depuis 1985. Elle compte en 3e année, quand le symbole du Lait est volé.
**À fouiller** : la table des juges : [[objet:un caquelon de fondue gagnante|s-fondue-02]] · le carton des fromages refusés [[jet:INT 12]] : [[objet:un Bleu du Cervin|]] · sous le plan de travail de l'équipe adverse [[jet:AGI 14]] : [[objet:une fiole de vin qui n'est pas de la région|]] (une triche à dénoncer).

## Scène 2 — La course de balais
Décor : [[lieu:le lac|Lac suisse]] · [[ambiance:plein soleil|normal]] · [[heure:samedi 10 h|samedi 10:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la coach Imboden|s-nadia-imboden-01]], [[pnj:Mattia|mattia]], [[pnj:Fabian|fabian]], [[pnj:Ladina|ladina]], [[pnj:Samuel|s-samuel-kagi-01]]
> Toute l'école est sur la rive. Des drapeaux de quatre couleurs claquent au vent. Le parcours fait trois fois le tour du lac, avec un passage sous le ponton et une boucle autour de la tour d'astronomie. Samuel, au micro, commente : il connaît le nom de tout le monde.
**La course** : trois tours. Pour chaque tour, un jet par PJ en course ; le total des réussites donne la place.
- Tour 1, le départ et le ponton : [[jet:AGI 12]].
- Tour 2, la tour d'astronomie et le vent : [[jet:VOL 13]].
- Tour 3, le sprint final : [[jet:AGI 14]].
**Le sabotage** : au deuxième tour, le balai d'un PJ part en vrille. Quelqu'un a gratté une rune sous le manche. Si un PJ a été mécanicien (Chapitre 6), il l'a vue et réparée avant la course. Sinon, [[jet:VOL 14]] pour rester en l'air.
**Imboden** reconnaît la technique de sabotage : la même que le jour de sa chute. Elle regarde vers la tribune. Mattia est là, mais il n'a pas l'air de savoir.
**Résultat** : premier = +50 points à la maison, deuxième = +20, troisième = +10.
**Paris** : Delia peut parier contre Mara à la buvette. Gagné : [[or:mise doublée, 20 Batzen|+20 Delia]]. Perdu : [[or:la mise, 10 Batzen|-10 Delia]].
**À fouiller** : le ponton, sous les planches [[jet:AGI 12]] : [[objet:la rune grattée du sabotage, sur un copeau de manche|]] · la tribune, après la course : [[objet:un fanion de la maison gagnante|]] · la buvette : [[objet:un Rivellum jaune|s-rivella-jaune-02]] ([[or:8 Batzen|-8]]).

## Scène 3 — Le donjon
Décor : [[lieu:le carrefour souterrain|Carrefour souterrain]] puis [[lieu:la salle des vitraux|Salle fermée vitraux]] · [[ambiance:torches|sombre]] · [[heure:samedi 21 h|samedi 21:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Jonas|jonas]]
> Le soir de la course, pendant que l'école fête la maison gagnante, Jonas vous attend au pied de l'escalier de la réserve. Il est essoufflé. « Elle y est allée. Avec Mattia. Par la porte aux sept rainures. Elle a une clé. »
**Ce qui se passe** : Mara a reçu de Samuel une clé faite de sept lames. La porte est restée entrouverte. Derrière : des couloirs anciens, une salle aux vitraux qui représentent les sept flux, et au fond, une porte de fer.
**Les épreuves du donjon** (une par vitrail, choisis-en deux ou trois) :
- **Le vitrail du Lait** : une flaque blanche qu'il faut traverser sans glisser [[jet:AGI 12]].
- **Le vitrail du Temps** : une pièce où tout ralentit ; les montres des PJ, elles, tournent normalement. Il suffit de les suivre [[jet:INT 12]]. Écho du passé « Cuimhne ! » montre, en sépia, les gardiens d'il y a 777 ans qui posent la montre sur son socle.
- **Le vitrail de l'Argent** : une serrure qui demande un paiement. Delia peut négocier avec la porte [[jet:CHA 13]], ou payer [[or:30 Batzen|-30]].
- **La porte de fer** : Déverrouillage « Sloz ! » ne suffit pas (porte scellée), mais il ouvre la petite grille d'aération à côté, par où Laura ou le papillon peuvent passer [[jet:INT 13]].
- **Le vitrail du Roc** : un éboulement à retenir le temps que tout le monde passe [[jet:VOL 14]].
! Si la séance est longue, résume les épreuves en un seul jet par PJ.
**À fouiller** : le vitrail du Lait, la flaque blanche [[jet:INT 13]] : [[objet:une goutte de lait figée en perle|]] · la salle des vitraux, le banc de pierre : [[objet:un sticker vitrail|s-stickers-holo-03]] · les couloirs, une torche éteinte [[jet:AGI 12]] : [[objet:une torche de rechange|]].

## Scène 4 — La salle au trésor
Décor : [[lieu:la salle au trésor|Salle du trésor]] · [[ambiance:danger|danger]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]]
> La salle est ronde, haute, pleine d'or terni et de vieux objets sous des cloches de verre. Au centre, sur un socle de pierre, une montre. Elle est plus grande que les vôtres, son cadran est bleu nuit et plein d'étoiles, et ses sept traits brillent. Mara est devant elle, la main tendue. La montre ne se laisse pas prendre : chaque fois que Mara approche les doigts, les aiguilles reculent, et Mara avec.
**Ce qui se passe** : Mara se retourne. Elle n'a plus rien à perdre. « Vous ne comprenez pas. S'il n'a pas la montre, il ne me donnera rien. »
**À fouiller** : les cloches de verre, une seule s'ouvre [[jet:INT 14]] : [[objet:une vieille pièce d'or du trésor|]] (trésor : 150 Batzen de base à l'expertise gobeline) · le tas d'or terni [[jet:AGI 13]] : [[objet:un sticker maudit enfermé là depuis un siècle|s-stickers-maudits-04]] · le socle de la montre : une inscription, « Je choisis qui sonne l'heure ».

### Combat : le trio, dernière manche
Initiative [[jet:AGI]]. Le trio a progressé pendant l'année.
- **Mara**, 16 PV, VOL +2, INT +2 : Terre Ferme ([[jet:AGI 13]] ou collé 1d4 tours), sort d'attaque 1d6. Une fois, elle lance un sort qu'elle n'a pas appris à l'école ([[jet:VOL 14]] ou 2d4 PV) : c'est un sort du cercle.
- **Mattia**, 14 PV, AGI +2 : Poussière d'Étoile ([[jet:VOL 12]] ou aveuglé 1d4 tours), bousculade 1d6.
- **Jonas** ne se bat pas. S'il est allié, il se met entre Mara et les PJ et lui demande d'arrêter. Mara perd alors un tour.
**La montre** : pendant le combat, la Swotch Cosmique réagit aux montres des PJ. Les aiguilles des quatre montres s'alignent. Un PJ qui touche le socle [[jet:VOL 13]] gagne un tour supplémentaire, une fois.
**Fin du combat** : à 5 PV, Mara s'arrête. Elle ne pleure pas. Elle dit : « Il m'avait dit que le dossier de mon père serait ici. » Puis Samuel apparaît à la porte, essoufflé, en préfet parfait : « Qu'est-ce que vous faites là ? Tout le monde dehors. Ce n'est rien, suivez le panneau. »
**Exploit** : le trio est le boss de l'année. Delia gagne une médaille (dans la limite de trois).
**Butin** : en plus, une babiole du trio (voir la page 1re année), et Jonas rend ce que Mattia avait pris aux PJ dans l'année.
! La Swotch Cosmique reste sur son socle. Personne ne peut la prendre cette année. Les PJ ne savent pas encore ce qu'elle est : ils savent seulement qu'elle a réagi à eux, et pas à Mara.

## Scène 5 — Le bureau de la directrice
Décor : [[lieu:le bureau de la directrice|Bureau de la directrice]] · [[heure:dimanche 10 h|dimanche 10:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la directrice Grison|s-hortense-grison-01]], [[pnj:la professeure Ammann|s-elsbeth-ammann-01]]
> Le bureau est tout en haut d'une tour. Des livres jusqu'au plafond, des portraits d'anciens directeurs qui font semblant de dormir, et un grand cor des alpes accroché au mur. La directrice ne vous fait pas asseoir tout de suite.
**Ce qui se passe** : la directrice sait que les PJ étaient dans le donjon. Elle ne retire aucun point. Elle demande ce qu'ils ont vu, et elle écoute jusqu'au bout. Samuel a fait son rapport avant eux : il dit avoir « trouvé des élèves égarés ».
**La mission d'été** : « Cet été, si vos montres s'arrêtent, même une minute, écrivez-moi. Pas à vos parents, pas à la banque. À moi. » Elle ne dit pas pourquoi.
**Les points cachés** : la directrice donne des points pour des choses que personne n'a vues (le chapitre, Jonas protégé, la plume rendue). +10 à +30 par PJ, selon ce qu'ils ont fait de discret cette année.
**Jets** : demander qui a donné la clé à Mara [[jet:CHA 15]]. La directrice répond : « Je le sais. Je ne peux pas encore le prouver. » Ammann, dans le coin de la pièce, ne dit rien.
**À fouiller** : le bureau de la directrice, quand elle se lève pour regarder le lac [[jet:AGI 15]] : [[objet:une liste de noms, les PJ en tête, avec un point devant chacun|]] (la même que sur le porte-bloc de Samuel) · la coupelle de bonbons : [[objet:un chocolat d'adieu|s-chocolats-mix-04]].

## Scène 6 — Le quai du retour
Décor : [[lieu:la Grande salle|Grande salle]] puis [[lieu:le quai 35,5|Quai 35,5]] · [[ambiance:fin de journée|crepuscule]] · [[heure:samedi 16 h|samedi 16:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel|s-samuel-kagi-01]], [[pnj:Jonas|jonas]], [[pnj:Mara|mara]]
> Le banquet de fin d'année, la coupe des maisons, les bagages. Samuel reçoit sa Maturité devant toute l'école, avec la mention la plus haute. Il fait un petit discours sur la confiance. Tout le monde applaudit.
**La coupe des maisons** : fais le total. La maison gagnante reçoit la coupe ; la directrice lit les points cachés avant d'annoncer le résultat.
**Sur le quai de Bâle** : Mara passe devant les PJ sans un mot. Jonas, lui, s'arrête : « L'année prochaine, je m'assois avec vous en Défense. Si vous voulez. »
**La lettre de Delia** : dans sa poche, sans qu'elle l'ait sentie arriver, une enveloppe grise, sans cachet. À l'intérieur, une seule phrase et deux initiales.
> « Tu as bien fait de ne pas ouvrir le n°13. Garde ta montre à l'heure. — A. R. »
**Jets** : reconnaître l'écriture, la même que sur la photo pliée du coffre n°3 [[jet:INT 12]]. A. R. est vivant, et il l'observe. Coche l'événement de l'année.
**La médaille** : à la lumière du quai, une des médailles de Delia porte un petit poinçon qu'elle n'avait jamais vu [[jet:INT 15]] : une marque gobeline.
**À fouiller** : la Grande salle, sous la table après le banquet : [[objet:une Tuppermagie de cordon bleu|s-cordon-bleu-02]] · le quai, la poubelle près du mur [[jet:INT 12]] : [[objet:la clé à sept lames de Mara, brisée|]].

## PNJ
- **[[pnj:Chef Lurati|s-ottavio-lurati-01]]**. *Veut* gagner, enfin. *Parle* en tessinois quand il gagne.
- **[[pnj:Coach Imboden|s-nadia-imboden-01]]**. *Veut* savoir qui a saboté le balai. *Parle* peu, regarde la tribune.
- **[[pnj:Mara Zwahlen|mara]]**. *Veut* le dossier de son père. Comprend, ce soir-là, qu'on lui a menti. *Parle* très calmement, même en perdant.
- **[[pnj:Samuel Kägi|s-samuel-kagi-01]]**. *Veut* la montre, et que personne ne pense à lui. *Parle* comme le meilleur élève de l'école, ce qu'il est.
- **[[pnj:La directrice Grison|s-hortense-grison-01]]**. *Veut* préparer les PJ sans les mettre en danger. *Parle* en donnant des consignes qui ressemblent à des conseils.
- **[[pnj:Jonas Brändli|jonas]]**. *Veut* changer de camp, doucement. *Parle* à voix basse, mais il parle.

## Déclencheurs
- Si l'équipe de Björn gagne le Concours, alors Lurati lui donne [[objet:sa vieille louche de concours|]] : +1 aux jets de Cuisine.
- Si le sabotage est découvert avant la course, alors Imboden fait vérifier tous les balais, et Mattia est disqualifié par erreur. Mara ne dit rien pour le défendre.
- Si les PJ ne vont pas au donjon, alors Jonas y va seul. Il revient blessé, et la directrice convoque les PJ quand même, pour lui avoir laissé faire ça.
- Si un PJ essaie de prendre la Swotch Cosmique, alors elle se laisse toucher, mais pas soulever. L'aiguille des secondes s'arrête une seconde et repart.
- Si les PJ accusent Samuel devant la directrice, alors elle les arrête d'un geste : « Pas ici. Pas encore. » Elle n'a pas l'air surprise.
- Si Delia montre la lettre de A. R. à quelqu'un, alors le papier devient blanc, comme la lettre photographiée au Chapitre 1.

## À la fin
- **Points de maison** : Concours (+20 à +50, Lurati) ; course (+10 à +50) ; points cachés de la directrice (+10 à +30 par PJ). Fais le total de l'année : la coupe des maisons est remise.
- **Objets gagnés** : la louche de Lurati ; la fiole de lait d'Ida (déjà dans la Tuppermagie) ; [[objet:la lettre de A. R.|]].
- **Médaille** : une pour Delia (le trio), dans la limite de trois.
- **À expertiser** : la vieille pièce d'or du trésor (150 Batzen de base), la perle de lait (30 Batzen).
- **Certification des Examens** : +0,5 niveau par épreuve réussie. Un PJ qui a passé Noël et les Examens finit l'année au niveau 2.
- **Ingrédients** : baies sauvages, cristal de roche (donjon), vin du Valais (si Ida en envoie pour le Concours).
- **Étoiles** (2 à 4) : le Concours gagné ; le sabotage déjoué ; Jonas convaincu ; la Swotch Cosmique approchée sans la forcer.
- **Secrets révélés** : A. R. est vivant ; la Swotch Cosmique dort dans la salle au trésor ; Samuel a donné la clé à Mara (la directrice le sait, sans preuve) ; une médaille de Delia porte un poinçon gobelin.
- **Fils posés pour la 2e année** : la mission d'été (les montres) ; le coffre n°13, qui sera vide à la rentrée ; Jonas allié ; Mara qui doute ; Imboden qui reconnaît le sabotage ; Samuel diplômé, qui reste à l'école comme assistant de Potions ; la tombe d'Ulrich et la tour cachée, à ouvrir en 2e année ; la plume grise du peuple oiseau.
- **Événements secondaires possibles** : EV-REPAS-03 (le pari entre maisons, avant la course), EV-DEH-01 (le balai fou, pendant l'entraînement).
- **À préparer pour la suite** : la 2e année, la Forêt. Pendant l'été, le symbole de l'Argent est volé dans le coffre n°13.
` },

/* ================================================================ 2e à 4e ANNÉE */
{ id: 'annee-2', kind: 'annee', year: 2, text: `# 2e année : la Forêt

## Le fil rouge
Ambiance détendue et aventureuse : on sort de l'école. Adversaire : **Ozrik**, au conseil des gobelins, qui manipule les [[pnj:tribus de la forêt|s-gobelins-tribaux-01]] pour fouiller les [[lieu:ruines|Forêt ruine]].
! Ozrik cherchait, pour le compte du cercle, le symbole du Roc. Il l'a déjà livré au final. C'est Samuel qui le paie.

## Les grands moments
- [ ] À la rentrée, Delia trouve le coffre n°13 vide : l'Argent a été volé pendant l'été.
- [ ] La forêt s'agite : gobelins tribaux hostiles, [[pnj:centaures|s-centaure-1-01]] méfiants, l'[[pnj:Ent|s-ent-corrompu-01]] commence à se corrompre.
- [ ] Le GP de balais devient la compétition entre maisons ([[lieu:circuit|Circuit alpin balais]]).
- [ ] Jonas change de camp, après une nuit en forêt où Mara le laisse derrière.
- [ ] L'Infirmière sert une tisane du soir au goût inconnu (le carnet d'Ida, lui, le reconnaît).
- [ ] L'Avocat défend Ozrik devant la direction.
- [ ] Les PJ trouvent la tour du cercle et y entrent (premier trimestre).
- [ ] Les PJ rencontrent les Veilleurs du village suspendu et gagnent leur confiance.
- [ ] Final : démasquer Ozrik et soigner l'Ent. Le Roc a disparu.

## La tour du Cercle : la découverte
! La tour se trouve cette année, avec trois pierres sur cinq. Les pierres orange et rouge, et le sous-sol, attendent la 3e année.
- [ ] **Ouvrir la tour** (rentrée) : il faut connaître son histoire. Ulrich, sur son palier, finit par la raconter à qui lui apporte la bougie trouvée sur sa tombe, ou à qui lui dit qu'il croit au chiffre douze. Avec l'histoire, l'Écho du passé « Cuimhne ! » lancé sur la tombe montre la nuit de 1515, et la tour apparaît : passe du décor [[lieu:tour cachée|Forêt, tombe d'Ulrich (tour cachée)]] au décor [[lieu:tour apparente|Forêt, tombe d'Ulrich et tour]]. La porte n'est pas fermée : Ulrich l'a tenue, personne ne l'a jamais reprise.
- [ ] **Le rez-de-chaussée** ([[lieu:rez-de-chaussée|Tour, rez-de-chaussée]]) : une salle ronde, un grand tapis, l'ascenseur violet avec son socle vide. Des bougies neuves, comme celles de l'épicerie, posées au bord du tapis. Parfois, la nuit, on entend des voix sous le plancher [[jet:INT 14]]. Ne dis pas d'où.
- [ ] **La pierre violette** (automne) : dans la tombe. L'épée d'Ulrich se laisse arracher par qui a entendu son histoire et la répète devant la pierre [[jet:VOL 13]]. Dans le creux, sous la garde : la pierre violette. Ouvre le [[lieu:1er étage|Tour, 1er étage (pièce de vie)]] : la paillasse d'Ulrich, son journal, [[objet:l'épée d'Ulrich|]] (+1 aux jets pour tenir une porte ou un passage).
- [ ] **La pierre bleue** (hiver) : au fond du lac, sous la septième lumière vue le soir de l'arrivée. Plonger de nuit dans l'eau glacée ([[jet:VOL 14]]), avec Réchauffe « Glüeh ! » pour ne pas geler. Ouvre le [[lieu:2e étage|Tour, 2e étage (bibliothèque)]] : les archives des Gardiens et la carte à demi brûlée des cachettes.
- [ ] **La pierre verte** (printemps) : chez les Veilleurs du village suspendu. Le chef grand-duc la garde dans le nid de son oiseau, et ne la donne qu'à ceux qui ont aidé un arbre vivant (voir la forêt, plus bas). Ouvre le [[lieu:3e étage|Tour, 3e étage (atelier)]], où l'on comprend où chercher les deux dernières pierres.
- [ ] **Le prix** : la carte de la bibliothèque. Si les PJ la recopient et la laissent traîner (dans le cahier, à l'école), le cercle la vole, et c'est ainsi qu'Ozrik trouve les ruines du Roc. S'ils la cachent bien, le cercle cherche plus longtemps : le Roc tombe quand même, mais au dernier chapitre.
## La forêt et le village suspendu
- **Le chemin, de la lisière au village suspendu** :
  - [[lieu:l'entrée de la forêt|Forêt entrée]] : à droite, la lisière mène à la tour ; tout droit, le [[lieu:chemin droit|Forêt chemin droit]] jusqu'à la [[lieu:croisée|Forêt chemin en croix]].
  - À la croisée, à gauche : le [[lieu:chemin en L|Forêt L]] puis les [[lieu:ruines|Forêt ruine]] (les gobelins d'Ozrik, le Roc). À droite : le [[lieu:plan d'eau|Forêt plan d'eau]], puis la [[lieu:tombe oubliée|Forêt tombe oubliée]] et l'[[lieu:impasse|Forêt impasse]]. Tout droit : le [[lieu:carrefour|Forêt hub 2]].
  - Du carrefour : le [[lieu:totem|Forêt totem]], couvert de plumes. C'est la frontière des Veilleurs ; on ne la passe pas sans être vu. Puis le [[lieu:chemin en T|Forêt T]] : à gauche le [[lieu:grand arbre|Forêt grand arbre]] et la [[lieu:clairière du village suspendu|Clairière du village suspendu]], à droite l'[[lieu:autel|Forêt autel magique]] et les clairières des gardiens ([[lieu:gardien|Forêt boss gardien]]), où vivent les Ents.
  - Le village : de la clairière, une échelle de cordes (que les Veilleurs descendent, ou pas) monte à la [[lieu:place|Village suspendu, place]]. On traverse le grand arbre pour arriver au [[lieu:marché|Village suspendu, marché]]. Du marché, le pont de gauche mène au [[lieu:quartier des cocons|Village suspendu, quartier des cocons]] et à ses maisons ([[lieu:maison 1|Village suspendu, maison 1]], [[lieu:la vannière|Village suspendu, maison 2 (vannière)]], [[lieu:le mage du vent|Village suspendu, maison 3 (mage du vent)]]). Le pont de droite mène à la pépinière d'arbres vivants (décor à venir). Pas de pont au nord.
- **Les Veilleurs**, le peuple oiseau (page Campagne). Une quarantaine en tout, dont :
  - **[[pnj:le chef grand-duc|s-chef-grand-duc-01]]**, le doyen. Presque hibou : des yeux ronds et dorés, un manteau de plumes qui ne s'enlève plus. *Veut* sauver les Ents. *Parle* peu, en ululant entre les mots. Il garde la pierre verte.
  - **[[pnj:le gardien des récits|s-gardien-des-recits-corbeau-01]]**, lié aux corbeaux. *Veut* qu'on écoute jusqu'au bout. *Sait* la nuit d'Ulrich, racontée par les corbeaux depuis 1515 : il confirme qu'ils étaient douze.
  - **[[pnj:le gardien des ponts|s-gardien-des-ponts-01]]**, lié à l'aigle royal. *Veut* qu'aucun étranger ne passe. Il décide qui monte. *Parle* en ordres brefs.
  - **[[pnj:l'éclaireur|s-eclaireur-faucon-pelerin-01]]**, lié au faucon pèlerin. *Veut* chasser les gobelins de la forêt. *Parle* vite, toujours pressé. C'est lui qu'on croise en premier, et lui qui prévient des embuscades.
  - **[[pnj:la messagère|s-messagere-hirondelle-01]]**, liée à l'hirondelle. Elle fait l'aller-retour avec le village alpin, et c'est elle qui laisse des plumes grises aux fenêtres de l'école.
  - **[[pnj:la marchande|s-marchande-geai-01]]**, liée au geai : troc au marché (plumes, résine d'arole, baies) contre du chocolat et des nouvelles. **[[pnj:la vannière|s-vanniere-mesange-01]]** (mésange) : paniers et nids. **[[pnj:la cultivatrice|s-cultivatrice-pic-epeiche-01]]** (pic épeiche) : elle soigne l'écorce des arbres vivants. **[[pnj:le mage du vent|s-mage-du-vent-harfang-01]]** (harfang) : il enseigne le Plumage. **[[pnj:le soigneur|s-soigneur-rougegorge-01]]** (rougegorge) : il soigne aussi les élèves, contre un service.
  - **[[pnj:Elia Holderegger|]]**, 12 ans, élève de 2e année à l'école, le premier Veilleur à y venir (pas d'image pour l'instant). Le petit-fils du chef grand-duc. Une plume grise derrière l'oreille, qu'il cache sous un bonnet. *Veut* rester humain, et ne sait pas comment le dire à son grand-père. *Parle* comme un élève normal, sauf qu'il imite les oiseaux sans s'en rendre compte. Il peut devenir un ami des PJ dès la rentrée, et c'est lui qui les guide jusqu'au totem.
- **Les épreuves de confiance** (pour la pierre verte) : soigner un arbre que les gobelins ont entaillé (avec la cultivatrice, Croissance « Wahs ! » ou de la résine d'arole), rendre à la vannière un nid volé par les gobelins, ou protéger Elia quand sa métamorphose se déclenche devant toute l'école.
- **Ce qu'ils apprennent aux PJ** : deux sorts, à révéler dans 📖 Codex. Appel des nicheurs « Vogelruef ! » (Soins aux créatures, niveau 2, la messagère) et Plumage « Federchleid ! » (Métamorphose, niveau 2,5, le mage du vent).
- **Ce qu'ils donnent** : des plumes (ingrédient), de la résine d'arole, des baies, et surtout des yeux partout dans la forêt. Un Veilleur ami prévient d'une embuscade gobeline (le MJ annule un effet de surprise par chapitre).
- **Le lien avec l'intrigue** : les gobelins d'Ozrik creusent les ruines et entaillent les arbres vivants ; l'Ent se corrompt ; les oiseaux s'en vont ; les métamorphoses des Veilleurs se bloquent à mi-chemin. L'éclaireur a vu Samuel payer Ozrik au pied du totem.
## Les cours de l'année
Sortilèges, Potions, Soins aux créatures magiques, Botanique, Métamorphose.
` },
{ id: 'annee-3', kind: 'annee', year: 3, text: `# 3e année : le Sceau

## Le fil rouge
La peur monte, en filigrane. Adversaire : la **Chimère**, née du flux qui s'échappe, guidée par quelqu'un dans l'école. Samuel revient comme assistant de Potions.

## Les grands moments
- [ ] Lait : le lait tourne dans toutes les cuisines la même nuit (le symbole est volé).
- [ ] Temps : les montres sautent des minutes, puis une heure entière disparaît.
- [ ] Air : le GP de balais est annulé après une chute inexpliquée.
- [ ] Roc : une fissure s'allonge chaque semaine dans le Grand Hall.
- [ ] Des élèves disparaissent une nuit et reviennent sans souvenir (tous passés par l'infirmerie).
- [ ] L'affaire du père de Mara refait surface ; Mara découvre que le cercle l'a utilisée.
- [ ] Vin : volé dans les vignes du Valais, Ida est blessée. Le Sceau se brise.
- [ ] La trappe de la tour du cercle s'ouvre sur son sous-sol (voir plus bas).
- [ ] Final : la Chimère dans le sous-sol de la tour, ou [[lieu:au fond du lac|Lac nuit]]. L'élève libéré répète « suivez le panneau » : Samuel est démasqué. L'Infirmière tombe.

## La tour : les dernières pierres et le sous-sol
! Le sous-sol ne s'ouvre que cette année. C'est le repaire du cercle, et c'est là que Samuel guide la Chimère.
- [ ] **La pierre orange** (automne) : dans l'atelier du 3e étage, le moule d'une pierre et une recette des Gardiens. Il faut la refaire : braise de foehn, cristal de roche et une goutte du flux qui fuit, cuits dans le four de l'atelier ([[jet:INT 14]], Björn a l'avantage). Ouvre le [[lieu:4e étage|Tour, 4e étage (observatoire)]], face au Cervin.
- [ ] **La pierre rouge** (hiver) : l'épreuve de la vérité. Elle se forme sur la tombe quand Ulrich dit enfin, devant témoins, le vrai chiffre : « Ils étaient douze. Et j'ai tenu. » Il faut l'aider à finir ce qu'il a laissé en plan : faire graver « XII » sur sa tombe ([[jet:CHA 14]] avec le tailleur de pierre du village), faire venir le gardien des récits du village suspendu pour témoigner, ou le faire applaudir par toute la Grande salle. Posée dans le socle de l'observatoire, elle fait trembler la tour.
- [ ] **La trappe** : en bas, le tapis s'est roulé tout seul ([[lieu:la trappe ouverte|Tour, rez-de-chaussée (trappe ouverte)]]). Une échelle descend.
- [ ] **Le sous-sol** ([[lieu:le sous-sol|Tour, sous-sol du cercle de l'edelweiss]]) : le repaire du cercle, juste sous les pieds des PJ depuis un an. Des pins à l'edelweiss, trente bougies, et au fond le tunnel qui ramène à la cave d'affinage du village (Gottlieb, le fantôme des caves, jurait que « ils creusent sous les meules »). Des fioles de souvenirs, étiquetées de l'écriture de l'Infirmière : les nuits des élèves disparus. Un bassin de pierre où l'on entend battre les sept flux : celui qui le lit (Lecture des flux « Sruth ! ») voit où le Sceau fuit, et comprend que quelqu'un y envoie la Chimère.
- [ ] **Les Veilleurs** : les flux déréglés accélèrent les métamorphoses. Elia se transforme trop vite ; le soigneur rougegorge dit que seule l'eau du bassin du sous-sol peut la ralentir.
## L'argent
! **Inflation** : prix ×1,25, expertises ×1,1 (automatique dès que l'horloge passe à l'emploi du temps de 3e année). Les commerçants s'excusent, les élèves comptent leurs pièces.
- [ ] Les PJ entendent parler de la boutique de contrebande, au fond des caves d'affinage du village (gobelin noir charbon). Facultative.

## Les cours de l'année
Défense, Histoire de la magie, Potions, Droit magique, plus un cours hors programme.
` },
{ id: 'annee-4', kind: 'annee', year: 4, text: `# 4e année : le Cervin

## Le fil rouge
Danger dès la rentrée, et la Maturité approche. Une traque ouverte contre Samuel, protégé par un conseiller à Berne et par des couches de fidèles : l'Avocat, d'anciens élèves, des sergents (un par symbole volé).

## Les grands moments
- [ ] A. R. apparaît enfin : ancien associé du père de Mara, lié à Delia.
- [ ] Fromage : course contre le cercle dans les [[lieu:caves d'affinage|Caves d'affinage]].
- [ ] Air : course à balai jusqu'au sommet du [[lieu:circuit|Circuit alpin balais]].
- [ ] Temps : le symbole vole en éclats dans l'atelier de Grünwald ; il faut le reforger avec les montres des PJ.
- [ ] La quête de la [[objet:Swotch Cosmique|s-swatch-magique-03]], dans la [[lieu:salle au trésor|Salle du trésor]].
- [ ] Le repaire de Samuel, trouvé vide à mi-année : le sous-sol de la tour du cercle, vidé. La tombe d'Ulrich est renversée et son épée a disparu ; son fantôme demande aux PJ de la relever.
- [ ] Le gardien des ponts et ses aigles portent les PJ jusqu'au départ du circuit alpin.
- [ ] L'audience au Conseil à Berne, l'ouverture du coffre n°13, l'Avocat démasqué.
- [ ] Final : l'ascension du Cervin, faire sonner le [[objet:Cor|Cor des alpes]] avant Samuel, puis la Maturité.

## L'argent
! **Inflation forte** : prix ×1,6, expertises ×1,2. La contrebande devient tentante, et le cercle s'en sert pour recruter (un sergent y fait crédit).

## Les cours de l'année
Sortilèges, Défense, Métamorphose, Astronomie, plus une option par PJ.
` },

/* ================================================================ ÉVÉNEMENTS SECONDAIRES
   Petites scènes de 5 à 15 minutes, à sortir quand on veut. Une page par lieu. */
{ id: 'ev-cours', kind: 'evenements', text: `# Événements : arrivée en cours

! Petites scènes à sortir quand une séance manque de rythme. Aucune ne casse l'histoire. Difficultés : 10 facile, 13 moyen, 16 difficile. L'horloge tourne pendant la scène : un retard coûte 5 points.

## EV-COURS-01 · Le 4e année bousculé
Décor : [[lieu:couloir devant la salle|Salle château porte au fond]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:une préfète de 4e année|fig7b]], [[pnj:ses deux amis|fig7c]]
**Quand** : à la porte de n'importe quelle salle. 1re et 2e année.
> En entrant, tu heurtes de plein fouet une grande élève de 4e année qui sort du cours précédent. Ses parchemins volent, une fiole se brise par terre. Elle se retourne lentement : « Tu regardes jamais devant toi, le nouveau ? » Derrière elle, deux amis s'arrêtent pour voir la suite. Le prof attend dans la salle, la porte est encore ouverte.
**Jets** : [[jet:CHA 13]] pour s'excuser sans perdre la face · [[jet:INT 13]] pour réparer la fiole d'un sort · [[jet:CHA 16]] pour lui tenir tête · [[jet:VOL 10]] pour remarquer l'étiquette de l'infirmerie sur la fiole.
**Issues** :
- Excuses ou réparation réussies : elle s'en souviendra en bien. +5 si le prof a vu.
- Échec : elle exige 10 Batzen pour la fiole, ou promet de « s'en souvenir ». Retard : −5.
- Tenir tête : réussite, les 4e rient et laissent tomber ; échec, retenue avec le concierge le soir.
! Suite : la fiole de l'infirmerie, à garder pour la 3e année.

## EV-COURS-02 · La place prise
Décor : [[lieu:salle de sortilèges|Salle de sortilège]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Mattia|mattia]], [[pnj:Mara|mara]]
**Quand** : un cours partagé avec le trio. 1re année.
> Votre place habituelle est occupée par Mattia, les pieds sur la table. Mara, au fond, regarde ailleurs. Le prof arrive dans une minute.
**Jets** : [[jet:CHA 16]] pour le déloger par la parole · [[jet:AGI 13]] pour un sort discret qui le fait tomber de sa chaise · [[jet:VOL 13]] pour comprendre que Mara teste votre réaction.
**Issues** : s'asseoir ailleurs ne coûte rien et déçoit Mara (« Ils sont mous »). Un sort se voit sur 1 à 5 au d20 du prof : −10. Une réplique réussie fait rire la classe, et Jonas sourit.

## EV-COURS-03 · Le devoir oublié
Décor : [[lieu:salle d'histoire|Salle histoire de la magie]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le prof|s-albert-meylan-01]], [[pnj:un voisin|fig3d]]
> Le prof ramasse les copies rang par rang, et tu te rends compte que tu as oublié le devoir. Ton voisin te tend discrètement la sienne.
**Jets** : [[jet:INT 13]] pour improviser en 30 secondes · [[jet:AGI 13]] pour recopier sans être vu · [[jet:CHA 13]] pour avouer avec élégance.
**Issues** : aveu réussi, rien de perdu ; improvisation réussie, +5 ; surpris à recopier, −10 pour les deux, et le voisin en veut au PJ.

## EV-COURS-04 · Le cours d'avant a mal fini
Décor : [[lieu:salle de potions|Salle de potion 1]] · [[ambiance:danger|danger]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la prof de potions|s-helene-dufaux-01]], [[pnj:un élève de 2e paniqué|fig4b]]
**Quand** : en entrant en Potions, Métamorphose ou Soins.
> Une potion déborde et ronge le carrelage, une souris à moitié théière court sous les tables, ou une petite créature s'est cachée dans un sac. La prof s'occupe d'un élève blessé.
**Jets** : [[jet:AGI 13]] pour attraper · [[jet:INT 13]] pour neutraliser ou annuler · [[jet:VOL 13]] pour calmer la créature.
**Issues** : réussite, +5 à +10 et une prof reconnaissante ; échec, le cours commence 15 minutes en retard.

## EV-COURS-05 · Le message sous la table
Décor : [[lieu:salle de classe|Salle métamorphose]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]]
**Ce qu'on y trouve** : [[objet:un billet plié|]]
> Un billet plié est collé sous ta table. L'écriture est soignée : « La 13 n'a jamais été vide. »
**Jets** : [[jet:INT 13]] pour reconnaître l'écriture plus tard · [[jet:VOL 16]] pour voir qui te regarde lire.
! Change le message selon l'indice à faire passer (« Ne buvez pas le thé de l'infirmerie »…).
` },

{ id: 'ev-couloirs', kind: 'evenements', text: `# Événements : couloirs et escaliers

## EV-COUL-01 · L'escalier qui change
Décor : [[lieu:grand escalier|Hall de la coupole]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]]
> La volée de marches pivote sous vos pieds et vous dépose sur un palier inconnu, devant une porte basse sans poignée.
**Jets** : [[jet:AGI 13]] pour sauter à temps · [[jet:INT 13]] pour retrouver le chemin · [[jet:VOL 16]] pour voir l'edelweiss gravé, presque effacé, sur la porte.
**Issues** : réussite, pas de retard ; échec, +15 minutes à l'horloge. La porte reste là pour plus tard.

## EV-COUL-02 · Le préfet zélé
Décor : [[lieu:couloir|Couloir aux trois portes]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel Kägi|s-samuel-kagi-01]]
**Quand** : 1re année, Samuel est préfet.
> Un préfet vous arrête : avez-vous le droit d'être ici ? Samuel finit par vous laisser passer avec un sourire, et donne 5 points « pour la politesse ».
**Jets** : [[jet:CHA 10]] pour s'expliquer · [[jet:VOL 16]] pour voir Samuel noter quelque chose sur son porte-bloc après votre départ.
! Les points sont réels, le porte-bloc est un indice. Un autre préfet est plus sec : −5 sans excuse.

## EV-COUL-03 · Les toilettes hantées
Décor : [[lieu:toilettes hantées|Toilettes hantés]] · [[ambiance:sombre|sombre]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un fantôme d'élève|s-profs-fantomes-01]]
> Un fantôme d'élève pleure dans un lavabo. Il est mort il y a 70 ans et connaît tous les ragots de l'école, mais il faut d'abord l'écouter se plaindre.
**Jets** : [[jet:CHA 13]] pour obtenir un ragot · [[jet:VOL 13]] pour le consoler vraiment.
**Issues** : le ragot est vrai ou faux, à toi de voir. Consolé, il devient une source fidèle. Pris ici hors des pauses : −20.

## EV-COUL-04 · Le livre qui vole
Décor : [[lieu:bibliothèque|Bibliothèque]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le bibliothécaire|s-pius-zgraggen-01]]
> Un livre échappé de la réserve vole dans le couloir en battant des pages. Le bibliothécaire court derrière, essoufflé.
**Jets** : [[jet:AGI 13]] pour l'attraper · [[jet:INT 13]] pour le calmer · [[jet:VOL 10]] pour lire le titre au passage.
**Issues** : réussite, +10 et le droit d'emprunter un livre de la réserve plus tard ; échec, le livre se cache et réapparaît au mauvais moment.

## EV-COUL-05 · Le duel improvisé
Décor : [[lieu:couloir vide|Couloir vertical]] · [[ambiance:danger|danger]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]]
**Quand** : 1re ou 2e année.
> Mattia lance un sort de croche-pied « pour rire ». Mara ne dit rien. Des pas approchent au bout du couloir.
**Jets** : duel normal, 3 tours maximum · [[jet:AGI 13]] pour fuir avant le prof · [[jet:CHA 16]] pour arrêter avec des mots · [[jet:VOL 16]] pour voir que Jonas rate exprès.
**Issues** : le prof arrive au tour 3 : −10 par duelliste, des deux côtés. Gagner sans se faire prendre : le respect des grands, et le perdant paie le pari, [[or:10 Batzen|+10]].

## EV-COUL-06 · Les fantômes des paliers
Décor : [[lieu:palier de l'étage 1|Palier de l'étage 1]], [[lieu:palier de l'étage 2|Palier de l'étage 2]] ou [[lieu:palier des caves|Palier des caves]] · [[ambiance:sombre|sombre]]
**Quand** : toute l'année, dès que les PJ cherchent une info. Deux fantômes par palier ; on les trouve presque toujours là.
> Un courant d'air froid traverse le palier. Une silhouette pâle s'arrête, vous regarde, et décide que vous valez la peine qu'on vous parle.
**Les six informateurs** (caractère poussé au maximum, joue-le sans retenue) :
- **[[pnj:Ulrich von Tobel|s-fantomes-des-paliers-01]]** (étage 1), mercenaire bernois mort en 1515. *Vantard* : chaque histoire finit par « et je les ai tous vaincus », il triple tous les chiffres. *Sait* : les duels, les bagarres, les forces et faiblesses du trio de Mara. *Veut* : qu'on l'appelle « Capitaine » et qu'on applaudisse. *Dit* : « Douze contre moi seul ! Enfin, trois. Mais très grands. » *Secret* : sa tombe est devant la tour du cercle, et ce chiffre-là est vrai (page Campagne). Parle-lui de sa tombe : il se tait.
- **[[pnj:Frau Adelheid Wyss|s-fantomes-des-paliers-02]]** (étage 1), intendante de l'école en 1890. *Commère scandalisée* de tout, elle note dans un carnet invisible. *Sait* : les amitiés, les disputes, les amours, qui sort la nuit et avec qui. *Veut* : un ragot en échange d'un ragot. *Dit* : « Je ne dis rien, je constate. »
- **[[pnj:Fridolin Blatter|s-fantomes-des-paliers-03]]** (étage 2), moniteur de ski mort en 1924. *Hyperactif*, toujours essoufflé, il coupe la parole. *Sait* : les raccourcis, les escaliers qui bougent, les passages secrets, les horaires des profs. *Veut* : faire la course jusqu'au bout du couloir ([[jet:AGI 13]] pour le suivre). *Dit* : « Vite, vite, vite, on y va ! »
- **[[pnj:Dame Ailis Mac Ruairí|s-fantomes-des-paliers-04]]** (étage 2), harpiste écossaise de passage en 1760. *Tragique* : elle pleure à chaque phrase et répond en vers. *Sait* : tout ce qui se passe après le couvre-feu, qui rôde, quelles portes s'ouvrent. *Veut* : qu'on l'écoute chanter jusqu'au bout sans rire ([[jet:VOL 13]]). *Dit* : « Hélas, hélas, encore hélas… »
- **[[pnj:Gottlieb Zurbriggen|s-fantomes-des-paliers-05]]** (caves), affineur de fromage mort en 1953. *Paranoïaque* : il soupçonne tout le monde et chuchote des complots, dont la moitié sont vrais. *Sait* : qui descend aux sous-sols, l'edelweiss à sept pétales, les allers-retours de l'Infirmière. *Veut* : qu'on lui jure le secret et qu'on vérifie qu'on n'a pas été suivi. *Dit* : « Ils écoutent. Les meules écoutent. »
- **[[pnj:Seppi|s-fantomes-des-paliers-06]]** (caves), petit ramoneur mort en 1871, à 10 ans. *Farceur et menteur* : il ment une fois sur deux, et le dit après, ravi. *Sait* : les cachettes, les conduits, les objets perdus. *Veut* : des bonbons (un [[objet:Ricolum|s-ricola-01]] suffit) ou une bonne farce faite à un prof. *Dit* : « C'est vrai ! … Ou pas. »
**Jets** : donner au fantôme ce qu'il veut = une vraie info, sans jet · sinon [[jet:CHA 13]] pour le faire parler, mais il exagère : ajoute un détail faux · [[jet:INT 13]] pour démêler le vrai du faux ensuite.
**Issues** : un fantôme bien traité devient une source fidèle (coche-le dans l'année) ; vexé, il se tait jusqu'au chapitre suivant. Les fantômes ne mentent jamais à un PJ qui les a aidés à « finir » quelque chose qu'ils ont laissé en plan de leur vivant.
! Ils sont dans le trombinoscope (onglet Fantômes) : révèle chacun à la première rencontre.
` },

{ id: 'ev-repas', kind: 'evenements', text: `# Événements : repas à la Grande Salle

## EV-REPAS-01 · La fondue qui déborde
Décor : [[lieu:Grande Salle|Grande salle]] · [[ambiance:soir|crepuscule]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Chef Lurati|s-ottavio-lurati-01]]
**Ce qu'on y trouve** : [[objet:caquelon de fondue|s-fondue-01]]
> Le caquelon voisin bouillonne trop fort, et le Grimoyère coule vers votre table en serpentant comme un ruisseau.
**Jets** : [[jet:AGI 13]] pour sauver les assiettes · [[jet:INT 13]] pour refroidir le caquelon · [[jet:CHA 10]] pour Björn, qui sait remuer une fondue.
**Issues** : réussite, +5 et du Raguzette pour tout le monde ; échec, robes tachées à laver avant le cours suivant.

## EV-REPAS-02 · La lettre du petit-déjeuner
Décor : [[lieu:Grande Salle|Grande salle]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]]
**Ce qu'on y trouve** : [[objet:une lettre|]]
> Une lettre atterrit dans ton bol d'Ovomagic : un colis de la famille (avec un pot d'Aromagik), un courrier de l'UMS, ou une lettre sans signature.
**Jets** : [[jet:VOL 13]] pour voir qui te regarde l'ouvrir.
! Bon moment pour une nouvelle de la maison ou un indice.

## EV-REPAS-03 · Le pari entre maisons
Décor : [[lieu:Grande Salle|Grande salle]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:élèves d'une autre maison|s-eleves-2-01]]
**Quand** : avant une épreuve (vol, concours, examen).
> Des élèves d'une autre maison proposent un pari : le perdant fait les devoirs de l'autre une semaine, ou porte son écharpe.
**Jets** : [[jet:CHA 13]] pour négocier · [[jet:INT 13]] pour repérer la triche.
**Issues** : se règle après l'épreuve. Une écharpe d'une autre maison peut s'afficher sur le sprite du PJ pendant une séance.

## EV-REPAS-04 · L'élève seul
Décor : [[lieu:Grande Salle|Grande salle]] · [[ambiance:soir|crepuscule]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un élève de 1re seul|fig2d]]
> Un élève de 1re année mange seul au bout de la table. Si on s'approche, il raconte qu'il entend des voix la nuit, venant des sous-sols.
**Jets** : [[jet:CHA 10]] pour le mettre en confiance · [[jet:VOL 13]] pour comprendre qu'il sent le flux.
**Issues** : +5 si un prof voit la gentillesse.
! Il peut devenir celui que l'Infirmière repère en 3e année, donc la Chimère.
` },

{ id: 'ev-commune', kind: 'evenements', text: `# Événements : salle commune et dortoir

## EV-COMM-01 · Le mot de passe a changé
Décor : [[lieu:hub des salles communes|Hub salles communes nocturne]] · [[ambiance:soir|crepuscule]]
**Présents** : [[pnj:les PJ|PJ]]
> Le mot de passe a changé pendant la journée. Le gardien de la porte pose une devinette à la place.
**Jets** : [[jet:INT 13]] pour la devinette · [[jet:CHA 13]] pour convaincre un plus grand d'ouvrir.
**Issues** : échec, attente dans le couloir ; si le couvre-feu passe, le concierge arrive : −10.

## EV-COMM-02 · Le vol dans le dortoir
Décor : [[lieu:salle commune|Salle commune saint bernard cozy]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:deux élèves de la maison|s-eleves-3-01]]
> Un objet a disparu pendant la nuit (l'album de Laura, les médailles de Delia, un ustensile de Björn). Deux élèves s'accusent mutuellement.
**Jets** : [[jet:VOL 13]] pour savoir qui ment · [[jet:INT 13]] pour suivre les traces · [[jet:CHA 13]] pour calmer la dispute.
**Issues** : le « voleur » est un petit animal, un élève jaloux, ou Jonas qui voulait copier l'objet. Retrouvé sans accuser à tort : +10.

## EV-COMM-03 · La soirée jeux
Décor : [[lieu:salle commune|Salle commune loup cozy]] · [[ambiance:soir|crepuscule]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un 3e année provocateur|fig5d]]
> Partie de Jass magique (les cartes bougent toutes seules). Un 3e année mise ses bonbons et vous provoque.
**Jets** : [[jet:INT 13]] pour bien jouer · [[jet:CHA 16]] pour bluffer · [[jet:AGI 16]] pour tricher sans être vu.
**Issues** : gagner rapporte des bonbons et un ami ; tricher et être pris, la honte devant la maison. Scène de pause.

## EV-COMM-04 · Le mal du pays
Décor : [[lieu:dortoir|Salle commune papillon cozy]] · [[ambiance:nuit|nuit]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un camarade de dortoir|fig1d]]
> Un camarade pleure en silence dans son lit. Il veut rentrer chez lui.
**Jets** : [[jet:CHA 10]] pour le réconforter · [[jet:VOL 13]] pour trouver les bons mots.
**Issues** : pas de points, mais un PNJ loyal pour toute la campagne. Chaque joueur peut dire ce qui manque à son personnage.
` },

{ id: 'ev-nuit', kind: 'evenements', text: `# Événements : nuit et couvre-feu

## EV-NUIT-01 · La ronde du concierge
Décor : [[lieu:couloir de nuit|Couloir aux trois portes]] · [[ambiance:nuit|nuit]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Herr Furrer|s-beat-furrer-01]]
**Quand** : dehors après 21 h 30.
> Une lumière de lanterne au bout du couloir, un cliquetis de clés, et le reniflement d'un chien.
**Jets** : [[jet:AGI 13]] pour se cacher (16 si le chien est là) · [[jet:CHA 16]] pour une excuse · [[jet:VOL 13]] pour voir que le concierge, lui aussi, a peur de quelque chose.
**Issues** : pris, −10 par élève et une retenue. Cachés, ils le voient hésiter devant la porte des sous-sols, puis repartir.

## EV-NUIT-02 · Les voix des sous-sols
Décor : [[lieu:palier des caves|Palier des caves]] · [[ambiance:sombre|sombre]]
**Présents** : [[pnj:les PJ|PJ]]
**Quand** : à partir de la 2e année.
> Un bruit sourd monte des sous-sols, comme une voix qui répète des bouts de phrases. Le lendemain, personne d'autre ne l'a entendu.
**Jets** : [[jet:VOL 13]] pour reconnaître « ...suivez le... » · [[jet:INT 16]] pour comprendre que c'est du flux qui s'échappe.
! En 2e année, c'est Ozrik ; en 3e, la Chimère qui commence.

## EV-NUIT-03 · Le rendez-vous des grands
Décor : [[lieu:salle des trophées|Salle des trophées]] · [[ambiance:nuit|nuit]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un 4e année|fig7a]], [[pnj:une 4e année|fig7d]]
> Deux élèves de 4e année se retrouvent en cachette et s'échangent un paquet. L'un porte un petit insigne en forme de fleur.
**Jets** : [[jet:AGI 13]] pour rester cachés · [[jet:VOL 16]] pour voir l'edelweiss à sept pétales.
**Issues** : vus, les deux proposent de « ne rien dire, ni d'un côté ni de l'autre ».
! Piste vers les anciens élèves recrutés par Samuel.

## EV-NUIT-04 · L'observation interdite
Décor : [[lieu:tour d'astronomie|Tour d'astronomie]] · [[ambiance:nuit|nuit]]
**Présents** : [[pnj:les PJ|PJ]]
**Quand** : 1re à 3e année.
> La tour est fermée aux plus jeunes, mais la porte n'est pas verrouillée. Au-dessus du Cervin, une étoile clignote en violet.
**Jets** : [[jet:INT 13]] pour comprendre que ce n'est pas une étoile · [[jet:AGI 13]] pour redescendre sans bruit.
**Issues** : pris, −20. Sinon, un souvenir qui prendra son sens en 4e année.
` },

{ id: 'ev-dehors', kind: 'evenements', text: `# Événements : dehors, cour, lac, village

## EV-DEH-01 · Le balai fou
Décor : [[lieu:terrain de vol|Salle cours de vol]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un élève de 1re|fig1a]], [[pnj:Coach Imboden|s-nadia-imboden-01]]
**Ce qu'on y trouve** : [[objet:un balai d'entraînement|s-balais-mix-04]]
> Un balai d'entraînement s'emballe avec un petit élève accroché dessous, et file vers le lac.
**Jets** : [[jet:AGI 16]] pour le rattraper en vol · [[jet:INT 13]] pour arrêter le balai · [[jet:VOL 16]] pour voir que le balai a été trafiqué.
**Issues** : sauvetage, +10 et le respect de la Coach ; échec, l'élève tombe dans le lac, mouillé mais sain et sauf.

## EV-DEH-02 · L'apprenti du village
Décor : [[lieu:village|Village alpin]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un apprenti|]]
> Un jeune apprenti sorcier, pas à l'école, se moque des « élèves du château » qui ne savent rien faire de leurs mains. Il propose un défi de son métier.
**Jets** : [[jet:AGI 13]] (horlogerie, four à pain) · [[jet:VOL 13]] (fromage).
**Issues** : gagner ou perdre avec le sourire en fait un ami qui connaît les ragots du village ; le mépriser, un rival.

## EV-DEH-03 · La créature échappée
Décor : [[lieu:lisière de la forêt|Forêt chemin droit]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Professeur Gisler|s-ruedi-gisler-01]]
**Quand** : à partir de la 2e année.
> Une créature de l'enclos tremble sous un buisson. Elle a peur de quelque chose qui vient de l'école.
**Jets** : [[jet:VOL 13]] pour l'approcher · [[jet:INT 13]] pour savoir ce qu'elle est · [[jet:VOL 16]] pour sentir l'odeur de flux qui l'effraie.
**Issues** : ramenée calmement, +10, et Gisler montre son carnet de réactions anormales.

## EV-DEH-04 · La boutique fermée
Décor : [[lieu:Schräggässli|Schräggässli]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un commerçant inquiet|s-employes-lorrach-01]]
> Une boutique est fermée en plein jour, « pour raisons familiales ». Le voisin murmure que le patron a reçu « des gens bien habillés, avec une fleur au revers ».
**Jets** : [[jet:CHA 13]] pour faire parler le voisin · [[jet:INT 16]] pour fouiller la vitrine du regard.
! Piste vers les sergents du cercle, en 2e ou 3e année.

## EV-DEH-05 · Le stand de la place
Décor : [[lieu:la cour|Académie cour jour]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la représentante du stand|s-employes-lorrach-01]], [[objet:le stand|Stand promo place école]]
**Quand** : un samedi, ou entre deux cours. Toutes les années ; le produit change à chaque fois (Rivellum au goût du mois, Ricolum extra-forts, chocolat qui chante, plume qui corrige l'orthographe).
> Un stand rayé rouge et blanc a poussé sur la place devant l'école pendant la nuit. Une représentante en tablier distribue des échantillons et cherche « des ambassadeurs motivés, payés à la commission ».
**La mission** : vendre ou faire goûter le produit aux élèves pendant une heure de jeu. Chaque PJ choisit sa manière : bagou [[jet:CHA 12]], démonstration magique [[jet:INT 13]], acrobatie sur balai [[jet:AGI 14]].
**Issues** :
- Une réussite dans le groupe : [[or:10 Batzen|+10]] et un échantillon.
- Deux réussites : [[or:20 Batzen chacun|+20 chacun]].
- Trois réussites, ou un 20 naturel : [[or:30 Batzen chacun|+30 chacun]], et la représentante revient au prochain chapitre avec une nouvelle mission.
- Un 1 naturel : l'échantillon explose (mousse, fumée violette ou chanson). −5 points, mais toute l'école en parle.
! Le stand est aussi une boutique : friandises 6 à 12 Batzen, produit du mois à moitié prix pour les ambassadeurs.
` },

{ id: 'ev-annees', kind: 'evenements', text: `# Événements : selon l'année

## Le ton de chaque année
- **1re** : léger, découverte. Malentendus, le trio, petits mystères. Samuel aide souvent.
- **2e** : léger, avec des ombres. Créatures nerveuses, voix la nuit, edelweiss qui disparaissent de la serre.
- **3e** : inquiétant en fond. Élèves qui reviennent changés de l'infirmerie, profs tendus, une cuisine qui n'apaise plus.
- **4e** : danger. Sergents du cercle au village, messages anonymes, alliés qui trahissent ou se révèlent.

## EV-3E-01 · L'élève qui revient de l'infirmerie
Décor : [[lieu:salle de classe|Sal de défense contre les forces du mal]] · [[ambiance:jour|normal]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un camarade connu|fig2d]]
**Quand** : 3e année.
> Un camarade revient de l'infirmerie. Il sourit trop, ne se souvient pas de certaines choses, et ses doigts tremblent.
**Jets** : [[jet:VOL 13]] pour voir que ça ne va pas · [[jet:INT 16]] pour reconnaître une trace de flux sur sa peau.
! Il peut devenir la Chimère, ou n'être qu'un premier avertissement.

## EV-4E-01 · Le message sous la porte
Décor : [[lieu:dortoir|Salle commune saint bernard cozy]] · [[ambiance:aube|crepuscule]]
**Présents** : [[pnj:les PJ|PJ]]
**Ce qu'on y trouve** : [[objet:une carte avec un edelweiss séché|]]
**Quand** : 4e année, le matin.
> Une carte glissée sous la porte, avec un edelweiss séché et une seule phrase : « Ce n'est rien, suivez le panneau. »
**Jets** : [[jet:INT 13]] pour savoir quand elle a été déposée · [[jet:VOL 16]] pour comprendre que quelqu'un de l'école l'a posée.
! Il y a un traître parmi les proches, sans dire tout de suite qui.

## EV-4E-02 · Jonas au coin du couloir
Décor : [[lieu:couloir|Couloir vertical]] · [[ambiance:sombre|sombre]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Jonas|jonas]]
**Quand** : 4e année, si Jonas change de camp.
> Jonas vous attend, nerveux, dans un couloir vide. Il sait où est un symbole, mais il a peur que Mara l'apprenne.
**Jets** : [[jet:VOL 13]] pour savoir s'il est sincère · [[jet:CHA 13]] pour le rassurer.
**Issues** : le protéger crée un vrai allié ; le brusquer le fait disparaître jusqu'à la fin de l'année.
` },
];
