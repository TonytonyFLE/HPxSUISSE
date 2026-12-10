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
- **2e année, la Forêt** : détendue, aventure. Adversaire : Ozrik et les gobelins manipulés. Le cercle vole les symboles des flux, un par un.
- **3e année, le Sceau** : la peur monte. Adversaire : la Chimère, et quelqu'un qui la guide. Le Sceau du Cervin lâche, les 7 flux se dérèglent.
- **4e année, le Cervin** : danger, quête. Adversaire : le cercle de l'edelweiss, puis son vrai chef, Samuel Kägi. Il faut faire sonner le [[objet:Cor des Alpes|Cor des alpes]] avant eux.

## Le grand fil
Il y a 777 ans, le Cor des Alpes a sonné depuis le Cervin et a posé un Sceau qui tient les 7 flux en équilibre. Le Sceau s'use et doit être renouvelé en faisant sonner le Cor à nouveau. Il tient grâce à **sept symboles des flux**, un par flux, cachés aux quatre coins de la Suisse.
Le **cercle de l'edelweiss** (pin à sept pétales) veut réunir les sept symboles et faire sonner le Cor à sa façon, pour prendre le contrôle des flux. Chaque symbole arraché fragilise le Sceau ; au quatrième, il se brise.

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
- **[[pnj:Samuel Kägi|s-planche-0-11]]**, le vrai chef. Le gentil accompagnant de Bâle. Il ne se voit pas comme un méchant, mais comme « le seul adulte de la pièce ». 1re : élève de dernière année, bénévole à la rentrée, il repère les flux les plus forts. 2e : il a quitté l'école et paie Ozrik. 3e : assistant de Potions. 4e : il dirige le cercle dans l'ombre.
- **Sa phrase** : « Ce n'est rien, suivez le panneau. » Elle revient dans la bouche de l'élève libéré de la Chimère, à la fin de la 3e année : c'est là qu'il est démasqué.
- **Sa façade** : un membre du Conseil Fédéral Magique (à nommer), qu'il tient par un secret.
- **L'Avocat**, prof de [[pnj:Droit magique|s-prof-droit-magique-01]] : a rédigé le dossier qui a fait tomber le père de Mara. Démasqué en 4e, à l'audience de Berne.
- **L'[[pnj:Infirmière|s-infirmiere-01]]** : efface les souvenirs des élèves disparus. Tombe avec la Chimère, fin de 3e.
- **À décider** : d'autres membres du Conseil, Frau Vogel de l'UMS, d'anciens élèves recrutés par Samuel, quelqu'un dans l'entourage des PJ.

## Les secrets à révéler
- [ ] Le coffre n°13 contient le symbole de l'Argent (révélé en 2e, quand il est vide).
- [ ] A. R. est vivant (fin de 1re). Ancien associé du père de Mara, lié à Delia (4e).
- [ ] Le père de Mara a été écarté à cause de l'affaire du Cervin, dossier rédigé par l'Avocat (3e).
- [ ] Ozrik cherchait le Roc pour le compte du cercle (fin de 2e).
- [ ] La Chimère est un élève que les PJ connaissent (fin de 3e).
- [ ] Samuel est le chef du cercle (fin de 3e).
- [ ] La Swotch Cosmique dort dans la [[lieu:salle au trésor|Salle du trésor]] du donjon, déjà visitée en 1re (4e).

## Les cours joués
- **1re** : Sortilèges, Défense, Histoire de la magie, Cuisine magique, Vol sur balai.
- **2e** : Sortilèges, Potions, Soins aux créatures, Botanique, Métamorphose.
- **3e** : Défense, Histoire de la magie, Potions, Droit magique, plus un cours hors programme.
- **4e** : Sortilèges, Défense, Métamorphose, Astronomie, plus une option par PJ.
` },

/* ================================================================ 1re ANNÉE */
{ id: 'annee-1', kind: 'annee', year: 1, text: `# 1re année : l'École

## Le fil rouge
Ambiance détendue : on découvre l'école, ses règles et ses rivalités. L'adversaire de l'année est **[[pnj:Mara Zwahlen|mara]]** et son trio ([[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]]), une rivalité d'élèves. En fond, on devine le cercle de l'edelweiss sans comprendre ce qu'il veut.
! Indices à semer toute l'année : l'énigme des 7 flux en Histoire, le carnet d'Ida, le coffre n°13.

## Les chapitres
- [ ] **1. La Convocation** : lettres, Bâle, banques, Lörrach, duel sur le quai.
- [ ] **2. Le Voyage** : le train, la répartition dans les maisons ; la femme en gris se présente, c'est une professeure.
- [ ] **3. Premières semaines** : premiers cours, l'école se dévoile salle par salle, Mara recrute dans les maisons.
- [ ] **4. Halloween** : la [[lieu:serre de nuit|Serre nuit]], une farce du trio qui tourne mal, l'edelweiss apparaît dans l'école.
- [ ] **5. Fin d'année** : première course de balais, le donjon et la [[lieu:salle au trésor|Salle du trésor]], victoire sur le trio ; Delia apprend que A. R. est vivant.

## Les cours et les profs de l'année
- **Sortilèges** ([[lieu:salle|Salle de sortilège]]) avec [[pnj:le prof de sortilèges|s-prof-sortilege-01]].
- **Défense contre les forces du mal** ([[lieu:salle|Sal de défense contre les forces du mal]]) avec [[pnj:le prof de défense|s-prof-defense-01]].
- **Histoire de la magie** ([[lieu:salle|Salle histoire de la magie]]) avec [[pnj:l'historien|s-historien-magique-01]] : l'énigme Lait → Fromage → Temps → Argent → Vin → Roc → Air.
- **Cuisine magique** ([[lieu:salle|Salle cuisine magique]]) : le cours de Björn.
- **Vol sur balai** ([[lieu:terrain|Salle cours de vol]]) : prépare la première course.
! Le prof de Droit (l'Avocat) est le seul à connaître déjà le nom de Samuel à la répartition, et à lui serrer la main. L'Infirmière demande « quelle baguette vous a choisi » et le note.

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

## Quêtes secondaires à placer
- [ ] **Le stagiaire** : un apprenti de Grünwald a perdu une montre d'élève ; la retrouver rapporte un contact.
- [ ] **La serre** : une plante du prof de Botanique s'est échappée dans les toilettes hantées ([[lieu:Toilettes hantés|Toilettes hantés]]).
- [ ] **Le levain de Kessler** : il manque un ingrédient pour sa fournée de baguettes de la rentrée suivante.
` },

/* ================================================================ CHAPITRE 1 */
{ id: 'ch1-1', kind: 'chapitre', year: 1, num: 1, text: `# Chapitre 1 — La Convocation

## En bref
- **Objectif** : les PJ reçoivent leur convocation, se rencontrent à Bâle, retirent leur bourse dans les trois banques, font leurs achats à Lörrach et prennent le train de 17 h 12, après un premier duel sur le quai.
- **Ce que les PJ doivent obtenir** : 50 Or chacun (20 + 15 + 15), le Sac magique, la Tuppermagie, le Classeur à stickers, une baguette, un balai, trois robes, les manuels, le cahier magique et la montre.
- **Durée** : une longue séance (3 h 30 à 4 h). Si besoin, coupe après les banques.
- **Ton** : premier degré. La magie suisse se cache derrière une administration précise, discrète, un peu froide. L'humour vient des personnages, jamais du décor.
- **Carton d'ouverture** : [[titre:Chapitre 1 — La Convocation|Mi-août, quelque part en Suisse]]
> Mi-août. Les vacances touchent à leur fin et la Suisse fait ce qu'elle fait chaque été : elle attend la rentrée en silence. Les piscines se vident, les trains se remplissent, les listes de fournitures arrivent par la poste.
> Ce matin-là, trois lettres partent d'un bureau de Berne que personne ne connaît. Elles ne passent par aucun centre de tri. Elles arrivent pourtant à l'heure. Elles arrivent toujours à l'heure.
! L'Éveil : le flux d'un sorcier se stabilise vers 15 ans, et le Bureau des manifestations à Berne le sait depuis l'enfance. La bourse est répartie entre trois banques par souci de neutralité : d'où la tournée.

## Scène 1a — Delia, Zurich : la lettre recommandée
Décor : [[lieu:la cuisine de Delia|Maison Delia]] · [[ambiance:petit matin|normal]] · [[heure:8 h|samedi 08:00]]
**Présents** : [[pnj:Delia|delia]]
> Le facteur sonne deux fois : un recommandé, il faut signer. Ta mère dort encore après sa nuit au supermarché. Tu signes pour elle, comme d'habitude. Deux enveloppes. L'une est grise, avec une croix blanche et un cachet de cire qui te chauffe les doigts. L'autre porte le logo de l'UMS, et ton nom complet, que personne n'écrit jamais en entier.
**Ce qui se passe** : la lettre de l'UMS dit qu'un **coffre n°3** est ouvert à son nom depuis sa naissance, accessible « à la date de son Éveil ». Le titulaire ne signe que de ses initiales : **A. R.**
**Décision** : réveiller sa mère ou garder la lettre. Si elle la montre, sa mère pâlit : « Je pensais qu'ils avaient oublié. » Et rien de plus.
**Jets** : [[jet:INT 13]] sur la lettre : sous la croix blanche, sept traits gravés dans le papier (les 7 flux).
**Ce qu'elle emporte** : [[objet:la convocation de Delia|]], [[objet:un jeton de banque en laiton|]], et une question : qui est A. R. ?

## Scène 1b — Björn, Valais : la grand-mère qui savait
Décor : [[lieu:la cuisine de l'auberge|Maison Björn Valais]] · [[ambiance:l'aube|crepuscule]] · [[heure:5 h 30|samedi 05:30]]
**Présents** : [[pnj:Björn|bjorn]], [[pnj:grand-mère Ida|s-sprite-jobs-6-01]]
> Cinq heures et demie. Tu descends allumer le four pour le pain du jour, comme chaque samedi. Ida est déjà là, assise dans la cuisine, en manteau, le café servi pour deux. Sur la table, entre vos deux tasses, une enveloppe grise. Elle ne l'a pas ouverte. « Elle est arrivée cette nuit, dit-elle. Je l'attendais depuis l'hiver où le lait a tourné dans toutes les casseroles. »
**Ce qui se passe** : Ida est sorcière. Elle a quitté ce monde il y a quarante ans et n'en a jamais parlé à ses enfants. Elle parle d'une école où l'on apprend à « cuisiner autre chose que des plats », et d'un compte à la BCG qu'elle n'a pas touché depuis 1985.
**Décision** : Ida demande de ne rien dire aux parents : « Ils me prendraient pour une folle, ou pire, ils me croiraient. »
**Jets** : [[jet:CHA 13]] pour qu'Ida en raconte un peu plus.
**Ce qu'il emporte** : [[objet:la convocation de Björn|]], [[objet:le carnet de recettes d'Ida|]] (des pages dans une langue qu'il ne sait pas lire), [[objet:la clé du compte BCG d'Ida|]].

## Scène 1c — Laura, Lausanne : la visite
Décor : [[lieu:le salon de Laura|Maison Laura]] · [[ambiance:après-midi|normal]]
**Présents** : [[pnj:Laura|laura]], [[pnj:Madame Gerber|s-sprite-jobs-1-03]]
> Ce n'est pas le facteur qui sonne, c'est une femme en tailleur gris, avec un porte-documents et un badge que tes parents regardent longtemps. « Madame Gerber, Département fédéral de l'Instruction. Je peux entrer ? C'est au sujet de Laura. C'est une bonne nouvelle. » Elle sourit, mais elle ne s'assied pas avant qu'on l'y invite.
**Ce qui se passe** : Gerber présente l'école comme un internat fédéral pour élèves à haut potentiel. Les papiers sont parfaits. Laura remarque que le cachet de cire a la forme d'un petit papillon, et qu'il a bougé.
**Moment clé** : quand les parents sortent chercher un stylo, Gerber parle plus bas : « Ton papillon, l'an dernier, c'était toi. Ce n'est pas grave. Mais à partir de maintenant, il faut apprendre. »
**Ce qu'elle emporte** : [[objet:la convocation de Laura|]], [[objet:le cachet-papillon vivant|s-stickers-holo-01]], son premier sticker « vivant ».

## Scène 2 — Le rendez-vous de Bâle
Décor : [[lieu:Schützenmattpark|Meeting point park]] · [[ambiance:jour|normal]] · [[heure:samedi 9 h|samedi 09:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel Kägi|s-planche-0-11]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]], [[pnj:un élève dans une robe trop grande|fig1b]], [[pnj:un élève aux cheveux ras|fig2c]]
> Le parc est presque vide à cette heure. Une quinzaine d'adolescents attendent près de l'entrée nord, chacun avec un parent, ou seul. Personne ne parle vraiment. Tout le monde tient la même enveloppe grise. Près d'un kiosque fermé, un jeune homme en veste sombre consulte une liste sur un porte-bloc et coche des noms.
**Ce qui se passe** : Samuel vérifie les convocations, remet un [[objet:billet pour la voie 35,5|s-carte-cff-03]] (départ 17 h 12) et un [[objet:billet de zone Bâle ↔ Lörrach|s-carte-cff-05]] à chacun, et explique la tournée : les trois banques, Lörrach, puis la gare. Pour Laura, il prend deux minutes de plus.
**La confrontation** : Mara s'approche de Laura sans se presser : « Ils t'ont envoyé la dame en tailleur, hein ? Elle t'a dit que c'était une bonne nouvelle. Elle dit ça à tout le monde. » Pendant ce temps, Jonas ramasse une feuille de stickers tombée de Laura.
**Jets** : répondre à Mara [[jet:CHA 13]] · remarquer Jonas [[jet:INT 11]] · récupérer la feuille sans esclandre [[jet:AGI 10]].
! Samuel est le vrai antagoniste. Glisse un détail, pas plus : il appelle Laura par son prénom avant de regarder sa liste ; les noms des PJ ont un petit point sur son porte-bloc (« Les dossiers complets ») ; il dit « Ce n'est rien, suivez le panneau » ; il regarde Mara un instant de trop.

## Scène 3 — La rue des banques
Décor : [[lieu:la rue cachée des banques|Quartiers des banques]] · [[heure:9 h 40|samedi 09:40]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel|s-planche-0-11]]
> Une ruelle derrière l'Aeschenplatz, entre deux immeubles de bureaux. Une porte sans plaque. Derrière, la même rue, mais plus ancienne : façades de grès, enseignes en laiton, et trois bâtiments qui se font face comme s'ils ne se parlaient plus depuis longtemps. Au fond, un vieux composteur orange boulonné au mur.
**Ordre libre**, 10 à 20 minutes en tout. Total de la journée : **50 Or par élève**, juste assez pour la liste.

### UMS : le coffre de Delia
Décor : [[lieu:le guichet de l'UMS|UMS Guichet]] puis [[lieu:le coffre n°3|Coffre 3 UMS]] · Présente : [[pnj:Frau Vogel|s-employes-de-gare-02]]
Marbre, silence, des employés qui parlent bas. Frau Vogel vérifie chaque document deux fois. Bourse : **20 Or**. Négocier un geste de bienvenue : [[jet:CHA 14]] pour +10 Or.
**Dans le coffre n°3** : le **Sac magique** (le sac du groupe, déjà dans l'onglet Inventaire : Delia le porte), [[objet:un livre de comptes vierge|]], [[objet:une photo pliée « A. R., 2011 »|]].
**Indice** : le [[lieu:coffre n°13|Coffre 13 UMS]] voisin est scellé de l'edelweiss à sept pétales. « Ce coffre n'est pas ouvert à la clientèle », répond Vogel, un peu trop vite.

### BCG : le compte d'Ida
Décor : [[lieu:le guichet de la BCG|BCG guichet]] puis [[lieu:le coffre|Coffre 3 BCG]] · Présent : [[pnj:Maître Kragg|s-gobelins-banquiers-01]]
Une banque vieille de quatre siècles, tenue par des gobelins courtois, précis, qui n'oublient rien. Bourse : **15 Or**.
**Épreuve de goût** : Kragg ne remet la [[objet:Tuppermagie|s-tupperware-magique-01]] qu'à qui saura dire ce qu'Ida y a laissé. [[jet:INT 13]], Björn a l'avantage grâce au carnet.
**Indice** : Ida avait un associé au conseil des gobelins, **Ozrik**, « qui siège toujours ». Sur [[jet:CHA 15]], Kragg ajoute que le Conseil fédéral pose beaucoup de questions sur les anciens comptes depuis le printemps.

### PostFinancium : le compte de Laura
Décor : [[lieu:le guichet PostFinancium|PostFinancium guichet]] · Présent : [[pnj:le fonctionnaire|s-sprite-jobs-3-03]]
Bornes, file numérotée, un fonctionnaire derrière une vitre. Bourse : **15 Or**, et [[objet:le Classeur à stickers|]] de l'école.
**Jets** : la phrase-code au dos de la convocation [[jet:INT 12]]. Pour Delia, comprendre les transferts [[jet:INT 15]] : un virement mensuel de la Confédération arrive sur le coffre n°13.

## Scène 4 — Lörrach et le Schräggässli
Décor : [[lieu:le Schräggässli|Schräggässli]] · [[heure:10 h 30|samedi 10:30]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel|s-planche-0-11]]
**Le composteur** : il ne marche que de 10 h 30 à 10 h 45 (aller) et de 16 h 00 à 16 h 15 (retour). Le billet se tient à main nue. Arriver debout et sans nausée : [[jet:VOL 11]].
> Peu après 10 h 30, le voyant du composteur passe au vert. Samuel vous fait signe : « C'est ouvert. Tenez le billet bien serré. » Le composteur claque, et la rue des banques se plie comme une feuille de papier. Une seconde de froid, un grincement métallique, puis des pavés sous vos chaussures. Une rue étroite, pleine de familles avec des listes à la main, et un panneau jaune : Lörrach. Ça sent le pain chaud et le cuir neuf.

### Brot & Zauber : la baguette
Décor : [[lieu:la boulangerie|Brot & Zauber intérieur]] · Présent : [[pnj:Herr Albrecht Kessler|s-sprite-jobs-5-05]]
La scène la plus importante du chapitre, à jouer lentement. La baguette naît d'une farine choisie, d'un levain de plusieurs siècles et d'un four enchanté. C'est la baguette qui choisit : la bonne se réchauffe dans la main. Prix : **10 Or**.
- [[objet:Tradition|s-baguettes-magiques-07]] : curieux, lumineux, un peu dispersé. Premier sort : Poussière d'Étoile (aveugle 1d4 tours).
- [[objet:Complète|]] : patient, solide. Premier sort : Terre Ferme (colle le sol sur 1 m²).
- [[objet:Seigle|s-baguettes-magiques-05]] : ardent, impulsif. Premier sort : Chaleur de Four (1d4 dégâts de chaleur).
- [[objet:Multicéréales|s-baguettes-fines-04]] : adaptable, imprévisible. Premier sort : Eau de Source (déséquilibre).
Une quatrième baguette reste sur le comptoir : elle attend « quelqu'un d'autre ».
**Jets** : si Björn parle levain [[jet:INT 12]], Kessler lui montre [[lieu:l'arrière-salle et le four|Brot & Zauber arrière-salle]]. Il devient un contact.

### Le reste de la liste
- [[lieu:Broom Broom Garage|Broom broom garage intérieur]] : balais homologués ([[objet:un balai|s-balais-mix-01]]). Minibrum (stable, lent), Scopa (rapide, bruyant), CyberBroom (rapide, capricieux par temps froid). Un balai non homologué est saisi à la gare.
- [[lieu:Boutiques de vêtements|Boutiques vêtements]] : trois robes de travail. Scène calme pour que les PJ se parlent.
- [[lieu:Orell Füsslium|Orell Füsslium]] : manuels de première année. Laura tombe sur *Histoire de la magie helvétique*, ouvert à une page sur le Cervin et le Cor des Alpes.

### Le cahier magique et la montre
Deux objets à retirer, déjà payés par l'école.
- **Le cahier** ([[lieu:au fond d'Orell Füsslium|Orell Füsslium]], [[pnj:l'employée|s-sprite-jobs-6-07]]) : vierge, il ne s'ouvre qu'une fois le nom écrit sur la couverture.
> L'employée pose le cahier devant toi et te tend un stylo. « Le nom d'abord. Ensuite il est à vous, et à personne d'autre. » Quand l'encre sèche, la couverture tiédit, et une première page apparaît : un sommaire, encore vide.
! Dans 📓 Cahiers, clique « 🎁 Le donner aux trois » à ce moment-là.
- **La montre** ([[lieu:Horlogerie Grünwald|Horlogerie Grünwald]], [[pnj:Herr Grünwald|s-sprite-jobs-1-06]]) : [[objet:une Swotch Classique par élève|s-swatch-magique-06]] (un clic par élève, puis Inventaire → Équiper).
> « Elle n'indique pas l'heure de Bâle, ni celle de Berlin, dit Grünwald sans lever les yeux. Elle indique l'heure de l'école. » Il remonte la tienne et te la tend. L'aiguille des secondes hésite, puis repart.
**Jets** : le cadran porte sept petits traits au lieu de douze chiffres [[jet:INT 13]] pour faire le lien avec la lettre. Un point vert sur le cadran indique que le composteur est ouvert : c'est la montre qui dit quand rentrer, [[heure:entre 16 h 00 et 16 h 15|samedi 16:00]].

## Scène 5 — Voie 35,5
Décor : [[lieu:la gare de Bâle|Gare]] puis [[lieu:le quai 35,5|Quai 35,5]] · [[ambiance:fin d'après-midi|crepuscule]] · [[heure:17 h|samedi 17:00]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]], [[pnj:la femme en gris|s-civils-03]]
> La partie française de la gare est presque déserte à cette heure. Samuel vous fait signe de le suivre jusqu'au bout du quai 35, là où le béton s'arrête contre un mur couvert d'affiches anciennes. Il pose la main sur le mur. Le mur cède comme un rideau. Derrière, un quai que vous n'avez jamais vu, éclairé par des lampes à la lumière bleue, et un train à vapeur vert sombre qui attend.
**Ce qui se passe** : Samuel est reparti chercher un autre groupe. Le trio est déjà là. Mara exige la photo de A. R. (« Tu ne sais même pas qui c'est. Moi, si. ») ou le classeur de Laura. Mattia se place entre les PJ et le mur. Jonas reste un pas en arrière.
**Éviter le combat** : faire reculer Mara [[jet:CHA 16]], ou tenir 3 tours jusqu'au retour de Samuel.
**Le duel** : initiative [[jet:AGI]]. Personne ne cherche à tuer, mais on peut se blesser.
- **Mara**, 12 PV, VOL +2, INT +1, AGI +1 : Terre Ferme un tour sur deux ([[jet:AGI 12]] ou −1 AGI et ralenti 1d4 tours), sort d'attaque 1d4. Reste en retrait, vise toujours le même PJ.
- **Mattia**, 12 PV, AGI +1 : Poussière d'Étoile ([[jet:VOL 12]] ou aveuglé 1d4 tours), bousculade 1d4. Fonce sur le PJ le plus proche de Mara.
- **Jonas**, 8 PV : un vieux sort de désarmement ([[jet:INT 13]] ou on lâche sa baguette), mais il hésite. Si un PJ lui parle [[jet:CHA 11]], il se retire.
**Fin du duel** : le trio recule dès que Mara tombe à 6 PV ou que Jonas abandonne. Mara laisse tomber [[objet:une page du Magische Bund|]] : le vote du Conseil « concernant le Cervin », reporté « pour raisons de sécurité ».
! La femme en gris, sur son banc, n'intervient pas. Elle ne regarde pas le combat : elle regarde Samuel, qui revient juste après. Puis elle monte en première classe.
> Le train quitte Bâle en fin d'après-midi. Dans le compartiment, personne ne parle beaucoup. Vous avez une baguette qui vous a choisis ce matin, un compte en banque que vous ne compreniez pas hier, et un ennemi qui connaît votre nom. Dehors, la plaine du Rhin cède la place aux premiers contreforts. Quelque part devant, au bout des rails, il y a une école qui vous attend depuis quinze ans.

## PNJ
- **[[pnj:Samuel Kägi|s-planche-0-11]]**, 19 ans, accompagnant bénévole. *Veut* repérer les élèves au flux le plus fort, sans se faire remarquer. *Parle* calmement, poli, un peu fatigué : « Ce n'est rien, suivez le panneau. »
- **[[pnj:Mara Zwahlen|mara]]**, 15 ans, Bernoise. *Veut* la vérité sur l'exclusion de son père, et elle croit que l'edelweiss la lui donnera. *Parle* peu, lentement, sans jamais élever la voix.
- **[[pnj:Mattia Rezzonico|mattia]]**, Tessinois, 1,90 m. *Veut* l'approbation de Mara. *Parle* vite, frappe avant de réfléchir.
- **[[pnj:Jonas Brändli|jonas]]**, Grison. *Veut* protéger Mara, pas sa cause. *Parle* à peine, regard fixe ; un « Désolé » murmuré peut tout changer.
- **[[pnj:Ida|s-sprite-jobs-6-01]]**, grand-mère de Björn. *Veut* que Björn apprenne ce qu'elle a abandonné. *Parle* sec, valaisan, avec des silences.
- **[[pnj:Madame Gerber|s-sprite-jobs-1-03]]**, Département de l'Instruction. *Veut* que tout se passe dans les règles. *Parle* aimablement, mais ne s'assied pas avant qu'on l'y invite.
- **[[pnj:Frau Vogel|s-employes-de-gare-02]]**, guichetière UMS. *Veut* qu'on ne pose pas de questions sur le n°13. *Parle* bas, répond un peu trop vite.
- **[[pnj:Maître Kragg|s-gobelins-banquiers-01]]**, banquier gobelin. *Veut* la preuve qu'on est bien l'héritier. *Parle* lentement, chaque mot pesé.
- **[[pnj:Herr Kessler|s-sprite-jobs-5-05]]**, boulanger. *Veut* qu'on respecte la farine. *Parle* avec passion de levain, se méfie des pressés.
- **[[pnj:Herr Grünwald|s-sprite-jobs-1-06]]**, horloger. *Veut* que chaque montre trouve son élève. *Parle* sans lever les yeux de son établi.
- **[[pnj:La femme en gris|s-civils-03]]**. *Veut* savoir ce que trame Samuel. *Ne parle pas* : elle observe.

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
- Si les PJ évitent les banques, alors ils ont moins d'Or, mais gardent un indice gratuit pour le chapitre 2.

## À la fin
- **Points de maison** : aucun, la répartition a lieu au Chapitre 2. Note qui a brillé : ça peut compter dans le choix.
- **Objets gagnés** : 50 Or chacun, le Sac magique, [[objet:la Tuppermagie|s-tupperware-magique-01]], [[objet:le Classeur à stickers|]], une baguette, un balai, trois robes, les manuels, le cahier magique, la montre.
- **Stickers** : le cachet-papillon de Laura ; un [[objet:sticker rare|s-stickers-holo-02]] si les PJ ont gagné le duel.
- **Médaille** : Delia gagne la [[objet:Médaille du Quai 35,5|]] (une par affrontement, quel que soit le vainqueur).
- **Secrets révélés** : A. R. existe ; le coffre n°13 est scellé de l'edelweiss ; Ozrik siège au conseil des gobelins ; un virement fédéral alimente le n°13 ; le vote sur le Cervin est reporté.
- **Fils posés** : la quatrième baguette, la femme en gris, Jonas l'allié possible, les sept traits.
- **À préparer pour la suite** : le train et la répartition (Chapitre 2) ; la femme en gris se présente comme professeure ; prévoir les décors du train et de la Grande salle ([[lieu:Grande salle|Grande salle]]).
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
- [ ] Final : démasquer Ozrik et soigner l'Ent. Le Roc a disparu.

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
- [ ] Final : la Chimère dans les sous-sols ou [[lieu:au fond du lac|Lac nuit]]. L'élève libéré répète « suivez le panneau » : Samuel est démasqué. L'Infirmière tombe.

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
- [ ] Le repaire de Samuel, trouvé vide à mi-année.
- [ ] L'audience au Conseil à Berne, l'ouverture du coffre n°13, l'Avocat démasqué.
- [ ] Final : l'ascension du Cervin, faire sonner le [[objet:Cor|Cor des alpes]] avant Samuel, puis la Maturité.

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
- Échec : elle exige 2 Or pour la fiole, ou promet de « s'en souvenir ». Retard : −5.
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
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le prof|s-historien-magique-01]], [[pnj:un voisin|fig3d]]
> Le prof ramasse les copies rang par rang, et tu te rends compte que tu as oublié le devoir. Ton voisin te tend discrètement la sienne.
**Jets** : [[jet:INT 13]] pour improviser en 30 secondes · [[jet:AGI 13]] pour recopier sans être vu · [[jet:CHA 13]] pour avouer avec élégance.
**Issues** : aveu réussi, rien de perdu ; improvisation réussie, +5 ; surpris à recopier, −10 pour les deux, et le voisin en veut au PJ.

## EV-COURS-04 · Le cours d'avant a mal fini
Décor : [[lieu:salle de potions|Salle de potion 1]] · [[ambiance:danger|danger]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:la prof de potions|s-prof-potions-01]], [[pnj:un élève de 2e paniqué|fig4b]]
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
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Samuel Kägi|s-planche-0-11]]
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
**Présents** : [[pnj:les PJ|PJ]], [[pnj:le bibliothécaire|s-bibliothecaire-01]]
> Un livre échappé de la réserve vole dans le couloir en battant des pages. Le bibliothécaire court derrière, essoufflé.
**Jets** : [[jet:AGI 13]] pour l'attraper · [[jet:INT 13]] pour le calmer · [[jet:VOL 10]] pour lire le titre au passage.
**Issues** : réussite, +10 et le droit d'emprunter un livre de la réserve plus tard ; échec, le livre se cache et réapparaît au mauvais moment.

## EV-COUL-05 · Le duel improvisé
Décor : [[lieu:couloir vide|Couloir vertical]] · [[ambiance:danger|danger]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Mara|mara]], [[pnj:Mattia|mattia]], [[pnj:Jonas|jonas]]
**Quand** : 1re ou 2e année.
> Mattia lance un sort de croche-pied « pour rire ». Mara ne dit rien. Des pas approchent au bout du couloir.
**Jets** : duel normal, 3 tours maximum · [[jet:AGI 13]] pour fuir avant le prof · [[jet:CHA 16]] pour arrêter avec des mots · [[jet:VOL 16]] pour voir que Jonas rate exprès.
**Issues** : le prof arrive au tour 3 : −10 par duelliste, des deux côtés. Gagner sans se faire prendre : une médaille pour Delia.
` },

{ id: 'ev-repas', kind: 'evenements', text: `# Événements : repas à la Grande Salle

## EV-REPAS-01 · La fondue qui déborde
Décor : [[lieu:Grande Salle|Grande salle]] · [[ambiance:soir|crepuscule]]
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Chef Lurati|s-cuisinier-01]]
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
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Herr Furrer|s-concierge-01]]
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
**Présents** : [[pnj:les PJ|PJ]], [[pnj:un élève de 1re|fig1a]], [[pnj:Coach Imboden|s-profs-balai-01]]
**Ce qu'on y trouve** : [[objet:un balai d'entraînement|s-balai-01]]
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
**Présents** : [[pnj:les PJ|PJ]], [[pnj:Professeur Gisler|s-prof-soins-aux-creatures-magique-01]]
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
