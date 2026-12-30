// LANGUES : le jeu est écrit en français, puis chaque appareil traduit ce qu'il affiche.
// Une ligne = français | allemand | anglais.
// {1} : morceau variable, lui-même traduit. {1|Feder|Federn} : singulier ou pluriel. {1#} : rang (2nd, 3rd). (s) : pluriel facultatif.
const Langue = (() => {
  const TEXTES = String.raw`
La Coupe du Hörnli | Der Hörnli-Pokal | The Hörnli Cup
Les étoiles de la Coupe se sont envolées dans le château. Quatre maisons ont une nuit pour les retrouver. | Die Sterne des Pokals sind ins Schloss davongeflogen. Vier Häuser haben eine Nacht, um sie zu finden. | The stars of the Cup have flown off into the castle. Four houses have one night to find them.
Reprendre la partie | Spiel fortsetzen | Resume the game
Jouer sur la télé avec les téléphones | Am Fernseher mit Handys spielen | Play on the TV with phones
Essayer seul sur cet appareil | Allein auf diesem Gerät spielen | Play alone on this device
Mini-jeux seuls | Nur Minispiele | Mini-games only
Rejoindre avec un code | Mit einem Code beitreten | Join with a code
Voir l’histoire | Geschichte ansehen | Watch the story
Règles du jeu | Spielregeln | Rules
Règles | Regeln | Rules
Le jeu avec les téléphones fonctionne depuis la version mise en ligne sur GitHub Pages. | Das Spiel mit Handys läuft nur in der Online-Version auf GitHub Pages. | Playing with phones works from the online version on GitHub Pages.
Les téléphones fonctionnent depuis la version mise en ligne sur GitHub Pages. | Handys funktionieren nur in der Online-Version auf GitHub Pages. | Phones work from the online version on GitHub Pages.
Scannez avec votre téléphone | Mit dem Handy scannen | Scan with your phone
Code de la partie | Spielcode | Game code
Durée | Dauer | Length
Retour | Zurück | Back
Lancer la partie | Spiel starten | Start the game
Essai, 3 tours | Probe, 3 Runden | Trial, 3 rounds
Courte, 6 tours | Kurz, 6 Runden | Short, 6 rounds
Normale, 10 tours | Normal, 10 Runden | Normal, 10 rounds
Longue, 15 tours | Lang, 15 Runden | Long, 15 rounds
Vue du plateau | Ansicht des Spielbretts | Board view
Plateau en plein écran | Spielbrett im Vollbild | Full-screen board
Plateau en plein écran (F) | Spielbrett im Vollbild (F) | Full-screen board (F)
Plateau entier ou suivre le pion | Ganzes Brett oder Figur folgen | Whole board or follow the pawn
Plateau entier ou suivre le pion (V) | Ganzes Brett oder Figur folgen (V) | Whole board or follow the pawn (V)
Zoomer | Vergrößern | Zoom in
Zoomer (+) | Vergrößern (+) | Zoom in (+)
Dézoomer | Verkleinern | Zoom out
Dézoomer (−) | Verkleinern (−) | Zoom out (−)
Tourner le plateau | Brett drehen | Rotate the board
Tourner (flèches gauche et droite) | Drehen (Pfeile links und rechts) | Rotate (left and right arrows)
Incliner le plateau | Brett neigen | Tilt the board
Incliner (flèches haut et bas) | Neigen (Pfeile oben und unten) | Tilt (up and down arrows)
Remettre la vue droite | Ansicht zurücksetzen | Reset the view
Remettre droit (0) | Zurücksetzen (0) | Reset (0)
Menu | Menü | Menu
Langue | Sprache | Language
Son : activé | Ton: an | Sound: on
Son : coupé | Ton: aus | Sound: off
Musique : activée | Musik: an | Music: on
Musique : coupée | Musik: aus | Music: off
Morceau suivant | Nächstes Stück | Next track
Plein écran | Vollbild | Full screen
Plein écran refusé ici. | Vollbild ist hier nicht möglich. | Full screen is not available here.
Quitter | Beenden | Quit
Rester | Bleiben | Stay
Quitter la partie ? | Spiel beenden? | Quit the game?
Elle est sauvegardée : tu pourras la reprendre depuis l’accueil. | Es ist gespeichert: Du kannst es auf der Startseite fortsetzen. | It is saved: you can resume it from the home page.
Rejoindre la partie | Spiel beitreten | Join the game
Code affiché sur la télé | Code auf dem Fernseher | Code shown on the TV
Rejoindre | Beitreten | Join
Fermer | Schließen | Close
Code QR pour rejoindre | QR-Code zum Beitreten | QR code to join

Ta maison | Dein Haus | Your house
Ton prénom, ou le nom de l’équipe | Dein Vorname oder der Teamname | Your name, or the team name
Ton avatar | Dein Avatar | Your avatar
Élèves | Schüler | Students
Tenue civile | Freizeitkleidung | Casual clothes
Figurants | Weitere Figuren | More characters
Élève | Schüler | Student
Choisir un mini-jeu | Minispiel wählen | Choose a mini-game
Entrer dans le château | Das Schloss betreten | Enter the castle
L’ordinateur joue les trois autres maisons. | Der Computer spielt die drei anderen Häuser. | The computer plays the other three houses.
Entrer dans la partie | Mitspielen | Join in
Tout le monde est là, lancer ! | Alle sind da, los! | Everyone is here, start!
La partie a commencé. Tu prends la place de l’ordinateur. | Das Spiel läuft schon. Du übernimmst den Platz des Computers. | The game has started. You take over from the computer.
Ton choix s’affiche sur la télé. | Deine Wahl erscheint auf dem Fernseher. | Your choice appears on the TV.
Déconnecté | Getrennt | Disconnected
Libre, sinon l’ordinateur | Frei, sonst der Computer | Free, or the computer
{1} maison(s) sur 4. L’ordinateur joue les autres. | {1} von 4 Häusern. Der Computer spielt die anderen. | {1} of 4 houses. The computer plays the others.
En attente d’un premier téléphone… | Warten auf das erste Handy… | Waiting for the first phone…
Connexion impossible. Vérifie Internet et réessaie. | Keine Verbindung. Prüfe das Internet und versuche es nochmals. | Cannot connect. Check the internet and try again.
L’ordinateur joue pour {1}. | Der Computer spielt für {1}. | The computer plays for {1}.
Les quatre maisons jouent déjà. | Die vier Häuser spielen schon. | All four houses are already playing.
Les quatre maisons sont prises. | Die vier Häuser sind besetzt. | All four houses are taken.
Place refusée. | Kein Platz frei. | No place available.
{1} est de retour. | {1} ist zurück. | {1} is back.
{1} a perdu la connexion. L’ordinateur joue en attendant. | {1} hat die Verbindung verloren. Der Computer spielt solange weiter. | {1} lost the connection. The computer plays in the meantime.
{1} rejoint {2}. | {1} spielt für {2}. | {1} joins {2}.
La vue en relief n’est pas disponible sur cet appareil. | Die 3D-Ansicht ist auf diesem Gerät nicht verfügbar. | The 3D view is not available on this device.
Plateau entier | Ganzes Brett | Whole board
La vue suit le pion | Die Ansicht folgt der Figur | The view follows the pawn
Connexion… | Verbinden… | Connecting…
Partie introuvable pour l’instant, nouvel essai… | Spiel noch nicht gefunden, neuer Versuch… | Game not found yet, trying again…
Connexion perdue, nouvel essai… | Verbindung verloren, neuer Versuch… | Connection lost, trying again…
De retour dans la partie. | Zurück im Spiel. | Back in the game.
Ouverture de la partie… | Spiel wird geöffnet… | Opening the game…
Réouverture de la partie… | Spiel wird wieder geöffnet… | Reopening the game…
Sans plateau : vous choisissez un cours après l’autre, et les points s’additionnent. | Ohne Spielbrett: Ihr wählt ein Fach nach dem anderen, und die Punkte werden zusammengezählt. | No board: you pick one class after another, and the points add up.
Seul, sur cet appareil | Allein, auf diesem Gerät | Alone, on this device
Télé et téléphones | Fernseher und Handys | TV and phones

But : | Ziel: | Goal:
avoir le plus d’étoiles quand la dernière cloche a sonné. À égalité, les Batzen décident. | am meisten Sterne haben, wenn die letzte Glocke geläutet hat. Bei Gleichstand zählen die Batzen. | have the most stars when the last bell has rung. If tied, Batzen decide.
Un tour | Eine Runde | A round
Chaque maison lance un dé de 1 à 10 et avance de salle en salle. Avant de lancer, elle peut utiliser un objet de son sac. Aux croisements, elle choisit son chemin. | Jedes Haus würfelt von 1 bis 10 und zieht von Raum zu Raum. Vor dem Würfeln darf es einen Gegenstand aus der Tasche benutzen. An Kreuzungen wählt es den Weg. | Each house rolls a die from 1 to 10 and moves from room to room. Before rolling, it may use an item from its bag. At crossings, it chooses its path.
Quand tout le monde a joué, la cloche sonne. Le cours a lieu dans une salle qu’une maison a traversée, sinon l’emploi du temps décide. | Wenn alle gespielt haben, läutet die Glocke. Der Unterricht findet in einem Raum statt, den ein Haus durchquert hat. Sonst entscheidet der Stundenplan. | When everyone has played, the bell rings. Class takes place in a room that a house walked through, otherwise the timetable decides.
Tout le monde joue le mini-jeu sur son téléphone. Il rapporte {1}, {2}, {3}, {4} Batzen selon la place. | Alle spielen das Minispiel auf dem eigenen Handy. Je nach Rang gibt es {1}, {2}, {3} oder {4} Batzen. | Everyone plays the mini-game on their phone. It pays {1}, {2}, {3} or {4} Batzen depending on rank.
L’étoile | Der Stern | The star
Passe sur sa case avec {1} Batzen pour l’acheter. Elle file ensuite ailleurs. Deux mentions surprises donnent encore une étoile à la fin. | Zieh mit {1} Batzen über sein Feld, um ihn zu kaufen. Danach fliegt er woandershin. Am Schluss bringen zwei Überraschungspreise noch je einen Stern. | Pass over its space with {1} Batzen to buy it. It then flies elsewhere. Two surprise awards each give one more star at the end.
Les boutiques | Die Läden | The shops
L’Épicerie magique, le Comptoir des gobelins et le Hall du concierge ouvrent au passage. Des sacs surprise flottent aussi au-dessus du tapis : passe dessus pour les prendre. Un achat par visite, {1} objets au plus dans le sac. | Der Zauberladen, das Koboldkontor und die Halle des Hauswarts öffnen, wenn du vorbeikommst. Über dem Teppich schweben auch Wundertüten: Zieh darüber, um sie zu nehmen. Ein Kauf pro Besuch, höchstens {1} Gegenstände in der Tasche. | The Magic Grocery, the Goblin Counter and the Caretaker’s Hall open as you pass. Surprise bags also float above the carpet: pass over them to pick them up. One purchase per visit, {1} items at most in your bag.
, {1} Batzen. {2} | , {1} Batzen. {2} | , {1} Batzen. {2}
Entre maisons | Unter den Häusern | Between houses
Si tu t’arrêtes sur la case d’une autre maison, c’est le duel : un dé chacun, la plus haute prend {1} Batzen. Le fantôme peut même voler une étoile, pour {2} Batzen. Dès le deuxième tour, un événement change une règle jusqu’à la cloche. | Wenn du auf dem Feld eines anderen Hauses stehen bleibst, gibt es ein Duell: Beide würfeln, die höhere Zahl nimmt {1} Batzen. Das Gespenst kann sogar einen Stern stehlen, für {2} Batzen. Ab der zweiten Runde ändert ein Ereignis eine Regel bis zur Glocke. | If you stop on another house’s space, it’s a duel: one die each, the higher roll takes {1} Batzen. The ghost can even steal a star, for {2} Batzen. From the second round on, an event changes one rule until the bell.
Les cases | Die Felder | The spaces
des Batzen | Batzen | Batzen
un courant d’air | ein Luftzug | a draught
une surprise | eine Überraschung | a surprise
. {1} | . {1} | . {1}
Bouger la vue | Ansicht bewegen | Move the view
Glisse pour tourner et incliner, pince ou utilise la molette pour zoomer, deux doigts ou clic droit pour glisser. Touche une case pour savoir ce qu’elle fait. | Zieh, um zu drehen und zu neigen. Zoome mit zwei Fingern oder dem Mausrad. Verschiebe mit zwei Fingern oder der rechten Maustaste. Tippe auf ein Feld, um zu erfahren, was es macht. | Drag to rotate and tilt, pinch or use the wheel to zoom, two fingers or right-click to pan. Tap a space to see what it does.
Musique | Musik | Music
« {1} », {2} ({3}). | «{1}», {2} ({3}). | “{1}”, {2} ({3}).
GPL 2 ou suivante | GPL 2 oder neuer | GPL 2 or later
Brandon Morris et remaxim, pour le jeu Flare | Brandon Morris und remaxim, für das Spiel Flare | Brandon Morris and remaxim, for the game Flare
« {1} », {2} | «{1}», {2} | “{1}”, {2}
Niveau sonore ajusté. | Lautstärke angepasst. | Volume adjusted.

Saint-Bernard | Bernhardiner | Saint Bernard
Suricate | Erdmännchen | Meerkat
Loup | Wolf | Wolf
Papillon | Schmetterling | Butterfly
les Saint-Bernard | die Bernhardiner | the Saint Bernards
les Suricates | die Erdmännchen | the Meerkats
les Loups | die Wölfe | the Wolves
les Papillons | die Schmetterlinge | the Butterflies
Salle de cours. Traverse-la, et tout le monde peut s’y retrouver à la cloche. Arrête-toi au centre : +3 Batzen. | Klassenzimmer. Geh hindurch, dann kann dort beim Läuten der Unterricht stattfinden. Bleib in der Mitte stehen: +3 Batzen. | Classroom. Walk through it, and everyone may end up there when the bell rings. Stop in the centre: +3 Batzen.
Sortilèges | Zauberkunst | Charms
Potions | Zaubertränke | Potions
Histoire de la magie | Geschichte der Zauberei | History of Magic
Vol sur balai | Besenfliegen | Broom Flying
Hall du concierge | Halle des Hauswarts | Caretaker’s Hall
Boutique ouverte au passage. Herr Furrer revend les objets confisqués. | Laden, offen im Vorbeigehen. Herr Furrer verkauft beschlagnahmte Gegenstände. | Shop, open as you pass. Herr Furrer sells confiscated items.
Cour enneigée | Verschneiter Hof | Snowy Courtyard
Arrête-toi : tu provoques une maison en duel de boules de neige. | Bleib stehen: Du forderst ein Haus zur Schneeballschlacht heraus. | Stop here: you challenge a house to a snowball duel.
Salle des trophées | Trophäensaal | Trophy Room
Arrête-toi : 4 Batzen, et 3 de plus par étoile de retard sur la première maison. | Bleib stehen: 4 Batzen, und 3 mehr pro Stern Rückstand auf das führende Haus. | Stop here: 4 Batzen, plus 3 for each star you are behind the leading house.
Infirmerie | Krankenstation | Infirmary
Arrête-toi : plus de fondue, et une Ricola offerte. | Bleib stehen: Das Fondue ist weg, und du bekommst ein Ricola. | Stop here: the fondue is gone, and you get a free Ricola.
Observatoire | Sternwarte | Observatory
Arrête-toi : l’étoile file se cacher ailleurs. | Bleib stehen: Der Stern versteckt sich woanders. | Stop here: the star goes and hides elsewhere.
Grande salle | Große Halle | Great Hall
Arrête-toi pour le goûter : +5 Batzen. | Bleib zum Zvieri stehen: +5 Batzen. | Stop for a snack: +5 Batzen.
Bibliothèque | Bibliothek | Library
Arrête-toi : un objet gratuit, au hasard. | Bleib stehen: ein zufälliger Gegenstand, gratis. | Stop here: one free random item.
Toilettes hantées | Spuktoiletten | Haunted Toilets
Arrête-toi : le fantôme vole des Batzen pour toi, ou une étoile si tu le paies. | Bleib stehen: Das Gespenst stiehlt Batzen für dich, oder einen Stern, wenn du es bezahlst. | Stop here: the ghost steals Batzen for you, or a star if you pay.
Cuisines | Küche | Kitchens
Les Batzen perdus dans les courants d’air tombent dans la marmite. Arrête-toi : elle est à toi. | Batzen, die der Luftzug wegweht, fallen in den Kochtopf. Bleib stehen: Er gehört dir. | Batzen lost in draughts fall into the pot. Stop here: it’s yours.
Gare du château | Schlossbahnhof | Castle Station
Arrête-toi : pour 5 Batzen, le train te dépose devant la salle de ton choix. | Bleib stehen: Für 5 Batzen bringt dich der Zug zu einem Raum deiner Wahl. | Stop here: for 5 Batzen, the train takes you to the room of your choice.
Épicerie magique | Zauberladen | Magic Grocery
Boutique ouverte au passage. Des objets pour aller plus vite. | Laden, offen im Vorbeigehen. Gegenstände, um schneller zu sein. | Shop, open as you pass. Items to go faster.
Comptoir des gobelins | Koboldkontor | Goblin Counter
Boutique ouverte au passage. Des objets pour embêter les autres. | Laden, offen im Vorbeigehen. Gegenstände, um die anderen zu ärgern. | Shop, open as you pass. Items to annoy the others.

Les sept plumes | Die sieben Federn | The Seven Feathers
Tous ensemble | Alle zusammen | All together
Chacun pour soi | Alle gegen alle | Every house for itself
« Le vacarme a mélangé mes plumes. Levez-les de la plus légère à la plus lourde. En silence. » | «Der Lärm hat meine Federn durcheinandergebracht. Hebt sie, von der leichtesten zur schwersten. Schweigend.» | “The racket has mixed up my feathers. Raise them from lightest to heaviest. In silence.”
Chaque maison voit ses plumes sur son téléphone, numérotées de 1 à 50. | Jedes Haus sieht seine Federn auf dem Handy, nummeriert von 1 bis 50. | Each house sees its feathers on its phone, numbered from 1 to 50.
Sans vous parler, levez-les de la plus petite à la plus grande. | Hebt sie, ohne zu reden, von der kleinsten zur größten Zahl. | Without talking, raise them from the smallest to the largest.
Une plume levée trop tôt éteint une bougie. Moins vous en perdez, plus tout le monde gagne. | Eine zu früh gehobene Feder löscht eine Kerze. Je weniger ihr verliert, desto mehr gewinnen alle. | A feather raised too early puts out a candle. The fewer you lose, the more everyone wins.
Le code des plumes | Der Federcode | The Feather Code
« Fridolin a claqué mon écrin, et j’ai perdu le code. Quatre plumes, quatre couleurs. Trouvez-le. » | «Fridolin hat mein Kästchen zugeschlagen, und ich habe den Code verloren. Vier Federn, vier Farben. Findet ihn.» | “Fridolin slammed my case shut, and I have lost the code. Four feathers, four colours. Find it.”
Trouvez les quatre plumes de l’écrin, toutes de couleur différente. | Findet die vier Federn im Kästchen, alle in verschiedenen Farben. | Find the four feathers in the case, all of different colours.
Point plein : bonne couleur, bonne place. Point vide : bonne couleur, mauvaise place. | Voller Punkt: richtige Farbe, richtiger Platz. Leerer Punkt: richtige Farbe, falscher Platz. | Full dot: right colour, right place. Empty dot: right colour, wrong place.
Huit essais. La première maison qui ouvre l’écrin gagne. | Acht Versuche. Das erste Haus, das das Kästchen öffnet, gewinnt. | Eight tries. The first house to open the case wins.
La dose et le poison | Die Dosis und das Gift | The Dose and the Poison
« Vingt et une gouttes, pas une de plus. À vingt-deux, c’est du poison, et je nettoie le plafond. » | «Einundzwanzig Tropfen, keiner mehr. Bei zweiundzwanzig ist es Gift, und ich putze die Decke.» | “Twenty-one drops, not one more. At twenty-two it’s poison, and I’m cleaning the ceiling.”
C’est un vingt-et-un : piochez des cartes pour approcher 21 sans dépasser. | Es ist Siebzehn und Vier: Zieht Karten, um nahe an 21 zu kommen, aber nicht darüber. | It’s blackjack: draw cards to get close to 21 without going over.
Une figure vaut 10, un as vaut 11 ou 1. Au-delà de 21, le chaudron explose : zéro. | Bildkarten zählen 10, ein Ass zählt 11 oder 1. Über 21 explodiert der Kessel: null Punkte. | Face cards are worth 10, an ace 11 or 1. Over 21, the cauldron explodes: zero.
Trois potions s’additionnent. 21 pile rapporte 5 points de plus. Un seul antidote par maison retire la dernière carte. | Drei Tränke werden zusammengezählt. Genau 21 bringt 5 Punkte mehr. Ein einziges Gegengift pro Haus entfernt die letzte Karte. | Three potions add up. Exactly 21 earns 5 extra points. One single antidote per house removes the last card.
Le frein de la dernière chance | Die Bremse der letzten Chance | The Last-Chance Brake
« Foncez vers la falaise, et freinez au dernier moment. Après le bord, ce n’est plus du vol, c’est de la chute. » | «Rast auf die Klippe zu und bremst im letzten Moment. Hinter der Kante ist es kein Flug mehr, sondern ein Sturz.» | “Race towards the cliff, and brake at the last moment. Past the edge, it’s no longer flying, it’s falling.”
Gardez le doigt appuyé : le balai accélère vers la falaise. | Haltet den Finger gedrückt: Der Besen beschleunigt Richtung Klippe. | Hold your finger down: the broom speeds up towards the cliff.
Lâchez pour freiner. Le plus près du bord marque le plus. | Loslassen heißt bremsen. Wer am nächsten an der Kante steht, holt am meisten. | Let go to brake. Closest to the edge scores the most.
Trois vols : piste claire, brouillard, puis verglas. Après le bord : zéro. | Drei Flüge: freie Bahn, Nebel, dann Glatteis. Hinter der Kante: null. | Three flights: clear track, fog, then ice. Past the edge: zero.
Au plus proche | Wer ist am nächsten? | Closest Guess
« Je ne vous demande pas de savoir. Je vous demande de vous tromper avec élégance. » | «Ich verlange nicht, dass ihr es wisst. Ich verlange, dass ihr euch elegant irrt.» | “I am not asking you to know. I am asking you to be wrong with elegance.”
La réponse est toujours un nombre. Tapez votre estimation. | Die Antwort ist immer eine Zahl. Tippt eure Schätzung ein. | The answer is always a number. Type in your estimate.
La maison la plus proche marque 3 points, puis 2, puis 1. | Das nächste Haus bekommt 3 Punkte, dann 2, dann 1. | The closest house scores 3 points, then 2, then 1.
Le nombre exact rapporte 2 points de plus. Cinq questions. | Die genaue Zahl bringt 2 Punkte mehr. Fünf Fragen. | The exact number earns 2 extra points. Five questions.
La frise de Meylan | Meylans Zeitstrahl | Meylan’s Timeline
« Le château a bougé, et ma frise est tombée. Les dates, je les ai toutes. L’ordre, c’est votre affaire. » | «Das Schloss hat sich bewegt, und mein Zeitstrahl ist heruntergefallen. Die Daten habe ich alle. Die Reihenfolge ist eure Sache.» | “The castle moved, and my timeline fell down. I have all the dates. The order is up to you.”
Un événement apparaît sans sa date. | Ein Ereignis erscheint ohne sein Datum. | An event appears without its date.
Placez-le au bon endroit de la frise. | Setzt es an die richtige Stelle im Zeitstrahl. | Put it in the right place on the timeline.
Bonne place : 2 points. Et 1 de plus pour la première bonne réponse. | Richtige Stelle: 2 Punkte. Und 1 mehr für die erste richtige Antwort. | Right place: 2 points. And 1 more for the first correct answer.

Rivella pétillante | Prickelndes Rivella | Fizzy Rivella
Avance de 5 cases de plus. | Zieh 5 Felder weiter. | Move 5 extra spaces.
Élan du chamois | Gämsensprung | Chamois Leap
Lance deux dés au lieu d’un. | Wirf zwei Würfel statt einem. | Roll two dice instead of one.
Ricola de protection | Schutz-Ricola | Protective Ricola
Bloque tout seul le prochain mauvais tour. | Blockt den nächsten bösen Streich von selbst. | Blocks the next nasty trick by itself.
Passe-partout | Passepartout | Master Key
Choisis ton nombre de pas, de 1 à 10. | Wähle deine Schrittzahl, von 1 bis 10. | Choose your number of steps, from 1 to 10.
Cor des Alpes | Alphorn | Alphorn
T’envole droit sur l’étoile. Garde de quoi la payer. | Trägt dich direkt zum Stern. Behalte genug, um ihn zu bezahlen. | Flies you straight to the star. Keep enough to pay for it.
Gloria, plante vorace | Gloria, die gefräßige Pflanze | Gloria, the Hungry Plant
Pose-la sur ta case. La prochaine maison qui passe te donne 8 Batzen. | Stell sie auf dein Feld. Das nächste Haus, das vorbeikommt, gibt dir 8 Batzen. | Place it on your space. The next house to pass gives you 8 Batzen.
Fondue collante | Klebriges Fondue | Sticky Fondue
Une maison ne fera que 1 à 4 au prochain dé. | Ein Haus würfelt beim nächsten Mal nur 1 bis 4. | One house will only roll 1 to 4 next time.
Engluer qui ? | Wen festkleben? | Who gets stuck?
Huissier gobelin | Kobold-Eintreiber | Goblin Bailiff
Prend un objet au hasard à une maison. | Nimmt einem Haus einen zufälligen Gegenstand weg. | Takes a random item from a house.
Prendre un objet à qui ? | Wem einen Gegenstand wegnehmen? | Take an item from whom?
Brume des couloirs | Gangnebel | Corridor Mist
Échange ta place avec une autre maison, puis lance le dé. | Tausche den Platz mit einem anderen Haus und würfle dann. | Swap places with another house, then roll the die.
Prendre la place de qui ? | Mit wem den Platz tauschen? | Swap places with whom?
Clochette du fantôme | Gespensterglöckchen | Ghost Bell
Appelle le fantôme : il vole des Batzen, ou une étoile si tu paies. | Ruft das Gespenst: Es stiehlt Batzen, oder einen Stern, wenn du bezahlst. | Calls the ghost: it steals Batzen, or a star if you pay.
Voler quoi, et à qui ? | Was stehlen, und von wem? | Steal what, and from whom?
Soldes de minuit | Mitternachtsrabatt | Midnight Sale
Tout est à moitié prix dans les boutiques. | In den Läden kostet alles nur die Hälfte. | Everything is half price in the shops.
Pluie de Batzen | Batzenregen | Batzen Rain
Les cases dorées rapportent le double. | Goldene Felder bringen das Doppelte. | Golden spaces pay double.
Étoile timide | Schüchterner Stern | Shy Star
L’étoile ne coûte que 15 Batzen. | Der Stern kostet nur 15 Batzen. | The star costs only 15 Batzen.
Tempête dans les couloirs | Sturm in den Gängen | Storm in the Corridors
Les courants d’air coûtent le double. | Luftzüge kosten das Doppelte. | Draughts cost double.
Un coup de pouce | Eine kleine Hilfe | A Helping Hand
La maison dernière au classement reçoit un objet. | Das letztplatzierte Haus bekommt einen Gegenstand. | The house in last place receives an item.
Le fantôme brade | Ausverkauf beim Gespenst | The Ghost’s Bargain
Voler une étoile ne coûte que 25 Batzen. | Einen Stern zu stehlen kostet nur 25 Batzen. | Stealing a star costs only 25 Batzen.
Le château bouge | Das Schloss bewegt sich | The Castle Moves
Deux salles échangent leur place. | Zwei Räume tauschen den Platz. | Two rooms swap places.
Coup de fœhn | Föhnsturm | Foehn Wind
Le vent du sud échange deux élèves. | Der Südwind vertauscht zwei Schüler. | The south wind swaps two students.
Concours de yodel | Jodelwettbewerb | Yodelling Contest
Premier prix ! Six Batzen. | Erster Preis! Sechs Batzen. | First prize! Six Batzen.
La ronde du concierge | Der Rundgang des Hauswarts | The Caretaker’s Round
« Et ton billet de sortie ? » Quatre Batzen d’amende, pour la marmite. | «Und dein Passierschein?» Vier Batzen Buße, für den Kochtopf. | “And your hall pass?” A fine of four Batzen, for the pot.
C’est ton anniversaire | Du hast Geburtstag | It’s Your Birthday
Chaque maison t’offre deux Batzen. | Jedes Haus schenkt dir zwei Batzen. | Every house gives you two Batzen.
La bourse de l’école | Das Schulstipendium | The School Grant
La maison la moins riche reçoit huit Batzen. | Das ärmste Haus bekommt acht Batzen. | The poorest house receives eight Batzen.
L’étoile file | Der Stern haut ab | The Star Runs Off
Elle change de couloir. | Er wechselt den Gang. | It moves to another corridor.
Passage secret | Geheimgang | Secret Passage
Un tableau pivote. Te voilà tout près de l’étoile. | Ein Bild dreht sich. Schon bist du ganz nah beim Stern. | A painting swings open. You are now very close to the star.
Mention du meilleur élève | Preis für den besten Schüler | Best Student Award
Le plus de Batzen gagnés en cours | Am meisten Batzen im Unterricht gewonnen | Most Batzen won in class
Mention du marcheur | Wanderpreis | Walker’s Award
Le plus de pas dans les couloirs | Am meisten Schritte in den Gängen | Most steps in the corridors
Mention du curieux | Preis der Neugier | Curiosity Award
Le plus de cases surprise | Am meisten Überraschungsfelder | Most surprise spaces
Mention de la malchance | Pechvogelpreis | Bad Luck Award
Le plus de Batzen perdus | Am meisten Batzen verloren | Most Batzen lost

Le pacte entre Uri, Schwytz et Unterwald | Der Bund von Uri, Schwyz und Unterwalden | The pact between Uri, Schwyz and Unterwalden
La bataille de Morgarten | Die Schlacht am Morgarten | The Battle of Morgarten
La bataille de Sempach | Die Schlacht bei Sempach | The Battle of Sempach
La bataille de Morat | Die Schlacht bei Murten | The Battle of Morat
Christophe Colomb arrive en Amérique | Christoph Kolumbus erreicht Amerika | Christopher Columbus reaches America
La bataille de Marignan | Die Schlacht bei Marignano | The Battle of Marignano
L’Escalade de Genève | Die Escalade in Genf | The Escalade in Geneva
La prise de la Bastille | Der Sturm auf die Bastille | The storming of the Bastille
Schiller fait jouer son « Guillaume Tell » | Schillers «Wilhelm Tell» wird uraufgeführt | Schiller’s “William Tell” is first performed
La Suisse adopte sa Constitution fédérale | Die Schweiz nimmt ihre Bundesverfassung an | Switzerland adopts its Federal Constitution
La Croix-Rouge naît à Genève | Das Rote Kreuz entsteht in Genf | The Red Cross is founded in Geneva
Première ascension du Cervin | Erstbesteigung des Matterhorns | First ascent of the Matterhorn
Parution de « Heidi » | «Heidi» erscheint | “Heidi” is published
Le premier tunnel ferroviaire du Gothard ouvre | Der erste Gotthard-Bahntunnel wird eröffnet | The first Gotthard rail tunnel opens
Premiers Jeux olympiques modernes, à Athènes | Erste Olympische Spiele der Neuzeit, in Athen | First modern Olympic Games, in Athens
Le Toblerone est inventé à Berne | Die Toblerone wird in Bern erfunden | Toblerone is invented in Bern
Le train arrive au Jungfraujoch | Die Bahn erreicht das Jungfraujoch | The railway reaches the Jungfraujoch
La Suisse accueille la Coupe du monde de football | Die Schweiz ist Gastgeberin der Fußball-WM | Switzerland hosts the football World Cup
Premiers pas sur la Lune | Die ersten Schritte auf dem Mond | First steps on the Moon
Les Suissesses obtiennent le droit de vote fédéral | Die Schweizerinnen erhalten das eidgenössische Stimmrecht | Swiss women gain the federal vote
Le Jura devient un canton | Der Jura wird ein Kanton | Jura becomes a canton
Le grand Concours de Fondue du Hörnli | Der große Fondue-Wettbewerb am Hörnli | The great Hörnli Fondue Contest
Le Web est imaginé au CERN | Das Web wird am CERN erdacht | The Web is conceived at CERN
La Suisse entre à l’ONU | Die Schweiz tritt der UNO bei | Switzerland joins the UN
Le tunnel de base du Gothard ouvre | Der Gotthard-Basistunnel wird eröffnet | The Gotthard Base Tunnel opens

Rouge | Rot | Red
Jaune | Gelb | Yellow
Vert | Grün | Green
Bleu | Blau | Blue
Violet | Violett | Purple
Blanc | Weiß | White
Rose des Alpes | Alpenrose | Alpine Rose
Cristal de sel | Salzkristall | Salt Crystal
Trèfle de glacier | Gletscherklee | Glacier Clover
Épine noire | Schwarzdorn | Blackthorn
As, {1} | Ass, {1} | Ace, {1}
V, {1} | Bube, {1} | Jack, {1}
D, {1} | Dame, {1} | Queen, {1}
R, {1} | König, {1} | King, {1}

Quelle est l’altitude du Cervin ? | Wie hoch ist das Matterhorn? | How high is the Matterhorn?
Quelle est l’altitude de la pointe Dufour, le plus haut sommet de Suisse ? | Wie hoch ist die Dufourspitze, der höchste Gipfel der Schweiz? | How high is the Dufourspitze, Switzerland’s highest peak?
Quelle est la longueur du tunnel de base du Gothard ? | Wie lang ist der Gotthard-Basistunnel? | How long is the Gotthard Base Tunnel?
À quelle altitude se trouve la gare du Jungfraujoch ? | Auf welcher Höhe liegt der Bahnhof Jungfraujoch? | At what altitude is the Jungfraujoch station?
Combien de marches compte l’escalier qui longe le funiculaire du Niesen ? | Wie viele Stufen hat die Treppe entlang der Niesenbahn? | How many steps does the stairway beside the Niesen funicular have?
Quelle est la profondeur maximale du lac Léman ? | Wie tief ist der Genfersee an der tiefsten Stelle? | What is the maximum depth of Lake Geneva?
À quelle hauteur monte le Jet d’eau de Genève ? | Wie hoch steigt der Jet d’eau in Genf? | How high does Geneva’s Jet d’Eau rise?
Quelle est la hauteur du barrage de la Grande-Dixence ? | Wie hoch ist die Staumauer Grande Dixence? | How tall is the Grande Dixence dam?
Quelle est la hauteur du viaduc de Landwasser ? | Wie hoch ist der Landwasserviadukt? | How tall is the Landwasser Viaduct?
Combien de ponts franchit le Glacier Express ? | Über wie viele Brücken fährt der Glacier Express? | How many bridges does the Glacier Express cross?
Combien de tunnels traverse le Glacier Express ? | Durch wie viele Tunnel fährt der Glacier Express? | How many tunnels does the Glacier Express go through?
Quelle est la superficie de la Suisse ? | Wie groß ist die Fläche der Schweiz? | What is the area of Switzerland?
Combien de cartes y a-t-il dans un jeu de jass ? | Wie viele Karten hat ein Jass-Kartenspiel? | How many cards are there in a Jass deck?
Combien de dents a une vache adulte ? | Wie viele Zähne hat eine erwachsene Kuh? | How many teeth does an adult cow have?
Combien de touches a un piano ? | Wie viele Tasten hat ein Klavier? | How many keys does a piano have?
Combien de cordes a une grande harpe de concert ? | Wie viele Saiten hat eine große Konzertharfe? | How many strings does a full concert harp have?
Quelle est la hauteur de la tour Eiffel, antennes comprises ? | Wie hoch ist der Eiffelturm mit Antennen? | How tall is the Eiffel Tower, antennas included?
Quelle est l’altitude de l’Everest ? | Wie hoch ist der Mount Everest? | How high is Mount Everest?
Combien de vertèbres a une girafe dans le cou ? | Wie viele Halswirbel hat eine Giraffe? | How many vertebrae does a giraffe have in its neck?
Combien d’os compte le squelette d’un adulte ? | Wie viele Knochen hat das Skelett eines Erwachsenen? | How many bones does an adult skeleton have?
mètres | Meter | metres
kilomètres | Kilometer | kilometres
marches | Stufen | steps
ponts | Brücken | bridges
tunnels | Tunnel | tunnels
km² | km² | km²
cartes | Karten | cards
dents | Zähne | teeth
touches | Tasten | keys
cordes | Saiten | strings
vertèbres | Wirbel | vertebrae
os | Knochen | bones
Réponse en {1} | Antwort in {1} | Answer in {1}
Piste claire | Freie Bahn | Clear track
Brouillard | Nebel | Fog
Verglas | Glatteis | Ice

Agit tout seul, garde-le. | Wirkt von selbst, behalte es. | Works by itself, keep it.
Il te faut {1} Batzen pour l’étoile. | Du brauchst {1} Batzen für den Stern. | You need {1} Batzen for the star.
Personne n’a d’objet. | Niemand hat einen Gegenstand. | Nobody has an item.
Rien à voler. | Nichts zu stehlen. | Nothing to steal.
Pas au centre d’une salle. | Nicht in der Mitte eines Raums. | Not in the centre of a room.
Un seul objet par tour. | Nur ein Gegenstand pro Zug. | Only one item per turn.

Tour | Runde | Round
sur {1} | von {1} | of {1}
Marmite des cuisines | Kochtopf der Küche | Kitchen pot
Dé englué : 1 à 4 | Verklebter Würfel: 1 bis 4 | Sticky die: 1 to 4
Dernier tour | Letzte Runde | Last round
Tour {1} sur {2} | Runde {1} von {2} | Round {1} of {2}
L’aube approche | Der Morgen naht | Dawn is near
La directrice | Die Direktorin | The headmistress
« Le jour se lève. Une étoile qui n’est pas rapportée à temps reste au château. Dernier tour. » | «Der Tag bricht an. Ein Stern, der nicht rechtzeitig zurückkommt, bleibt im Schloss. Letzte Runde.» | “Day is breaking. A star not returned in time stays in the castle. Last round.”
À {1} de jouer | {1} ist dran | {1}’s turn
{1} de Rivella | {1} vom Rivella | {1} from Rivella
{1} + {2} de Rivella | {1} + {2} vom Rivella | {1} + {2} from Rivella
Courant d’air ! | Luftzug! | A draught!
Le fantôme veut bien voler pour {1}. Des Batzen, ou même une étoile. | Das Gespenst stiehlt gern für {1}. Batzen, oder sogar einen Stern. | The ghost is happy to steal for {1}. Batzen, or even a star.
La marmite ! | Der Kochtopf! | The pot!
« Allez, sers-toi ! » {1} vide la marmite : {2} Batzen. | «Na los, bedien dich!» {1} leert den Kochtopf: {2} Batzen. | “Go on, help yourself!” {1} empties the pot: {2} Batzen.
« En voiture ! » Pour {1} Batzen, le train dépose {2} où il faut. | «Einsteigen!» Für {1} Batzen bringt der Zug {2} ans Ziel. | “All aboard!” For {1} Batzen, the train takes {2} anywhere.
Prime de la salle des trophées | Bonus aus dem Trophäensaal | Trophy Room bonus
L’infirmière soigne {1} | Die Krankenschwester pflegt {1} | The nurse looks after {1}
Le télescope effraie l’étoile ! | Das Teleskop erschreckt den Stern! | The telescope scares the star!
{1} ramasse de la neige | {1} formt einen Schneeball | {1} gathers some snow
{1} arrive en {2} | {1} erreicht: {2} | {1} arrives at {2}
Goûter à la Grande salle | Zvieri in der Großen Halle | Snack in the Great Hall
{1} fouille la bibliothèque | {1} stöbert in der Bibliothek | {1} searches the library
{1} devant : {2} | {1} bei: {2} | {1} at: {2}
Cours possible : {1} | Möglicher Unterricht: {1} | Possible class: {1}
Boutique : le sac est déjà plein | Laden: Die Tasche ist schon voll | Shop: the bag is already full
Boutique : pas assez de Batzen | Laden: nicht genug Batzen | Shop: not enough Batzen
{1} l’achète pour {2} Batzen. | {1} kauft es für {2} Batzen. | {1} buys it for {2} Batzen.
En voiture ! | Einsteigen! | All aboard!
Direction : {1}. | Nächster Halt: {1}. | Next stop: {1}.
Gloria a faim ! | Gloria hat Hunger! | Gloria is hungry!
La plante de {1} attrape {2}. | Die Pflanze von {1} schnappt {2}. | {1}’s plant catches {2}.
Bien protégé ! | Gut geschützt! | Well protected!
La Ricola de {1} bloque le mauvais tour. | Das Ricola von {1} blockt den bösen Streich. | {1}’s Ricola blocks the nasty trick.
Ça colle ! | Das klebt! | Sticky!
{1} ne fera que 1 à 4 au prochain dé. | {1} würfelt beim nächsten Mal nur 1 bis 4. | {1} will only roll 1 to 4 next time.
Saisi ! | Beschlagnahmt! | Seized!
{1} passe de {2} à {3}. | {1}: von {2} zu {3}. | {1} goes from {2} to {3}.
Une étoile volée ! | Ein Stern gestohlen! | A star stolen!
{1} paie {2} Batzen, et {3} perd une étoile. | {1} zahlt {2} Batzen, und {3} verliert einen Stern. | {1} pays {2} Batzen, and {3} loses a star.
Boules de neige ! | Schneeballschlacht! | Snowball fight!
Duel ! | Duell! | Duel!
{1} prend {2} Batzen. | {1} nimmt {2} Batzen. | {1} takes {2} Batzen.
{1} l’utilise. | {1} benutzt es. | {1} uses it.
L’étoile ! Il manque {1} Batzen. | Der Stern! Es fehlen {1} Batzen. | The star! {1} Batzen short.
Une étoile ! | Ein Stern! | A star!
{1} Batzen volés | {1} Batzen gestohlen | {1} Batzen stolen
Rien à voler | Nichts zu stehlen | Nothing to steal
De {1} vers {2}. | Von {1} zu {2}. | From {1} to {2}.
Tout le monde en cours | Alle in den Unterricht | Everyone to class
La cloche sonne | Die Glocke läutet | The bell rings
L’emploi du temps a parlé | Der Stundenplan hat entschieden | The timetable has spoken
Grâce à {1} | Dank {1} | Thanks to {1}
C’est parti ! | Los geht’s! | Here we go!
Fridolin, très gêné | Fridolin, sehr verlegen | Fridolin, very embarrassed
« Euh… il m’en restait deux dans le bonnet. Donnez-les à qui le mérite, moi je file ! » | «Äh… ich hatte noch zwei in der Mütze. Gebt sie denen, die sie verdienen, ich bin weg!» | “Er… I still had two in my hat. Give them to whoever deserves them, I’m off!”
{1} : {2}. Une étoile de plus ! | {1}: {2}. Ein Stern mehr! | {1}: {2}. One more star!
moitié prix | halber Preis | half price
Passe dessus avec {1} Batzen pour l’acheter. | Zieh mit {1} Batzen darüber, um ihn zu kaufen. | Pass over it with {1} Batzen to buy it.
Case dorée | Goldenes Feld | Golden space
+{1} Batzen si tu t’y arrêtes. | +{1} Batzen, wenn du hier stehen bleibst. | +{1} Batzen if you stop here.
Courant d’air | Luftzug | Draught
−{1} Batzen si tu t’y arrêtes. Ils tombent dans la marmite des cuisines. | −{1} Batzen, wenn du hier stehen bleibst. Sie fallen in den Kochtopf der Küche. | −{1} Batzen if you stop here. They fall into the kitchen pot.
Surprise | Überraschung | Surprise
Une carte au hasard, bonne ou mauvaise. | Eine zufällige Karte, gut oder schlecht. | A random card, good or bad.
{1} Un sac surprise flotte ici : passe dessus pour prendre un objet. | {1} Hier schwebt eine Wundertüte: Zieh darüber, um einen Gegenstand zu nehmen. | {1} A surprise bag floats here: pass over it to take an item.
Attention : | Achtung: | Watch out:
Gloria, posée par {1}. | Gloria, aufgestellt von {1}. | Gloria, placed by {1}.
Ici : {1}. | Hier: {1}. | Here: {1}.
Par où passe {1} ? | Welchen Weg nimmt {1}? | Which way will {1} go?
{1} prend l’étoile ? | Nimmt {1} den Stern? | Will {1} take the star?
Le fantôme attend {1} | Das Gespenst wartet auf {1} | The ghost awaits {1}
{1} vise quelqu’un… | {1} zielt auf jemanden… | {1} is aiming at someone…
{1} : Engluer qui ? | {1}: Wen festkleben? | {1}: Who gets stuck?
{1} : Prendre un objet à qui ? | {1}: Wem etwas wegnehmen? | {1}: Take an item from whom?
{1} : Prendre la place de qui ? | {1}: Mit wem tauschen? | {1}: Swap places with whom?
{1} fait ses achats | {1} kauft ein | {1} is shopping
Où va {1} ? | Wohin fährt {1}? | Where is {1} going?
{1}, dans quelle salle va-t-on ? | {1}, in welchen Raum gehen wir? | {1}, which room shall we go to?
{1} pas | {1} Schritt(e) | {1} step(s)

Manche {1} sur {2} | Durchgang {1} von {2} | Round {1} of {2}
{1} bougies | {1} Kerzen | {1} candles
Personne n’a osé. La plus légère tombe. {1} | Niemand hat sich getraut. Die leichteste fällt. {1} | Nobody dared. The lightest one falls. {1}
Trop tôt, {1} ! Il restait {2} | Zu früh, {1}! Es fehlte noch {2} | Too early, {1}! Still to come: {2}
Regardez vos plumes… | Schaut auf eure Federn… | Look at your feathers…
Toutes les plumes sont levées ! | Alle Federn sind gehoben! | All the feathers are up!
Silence. | Ruhe. | Silence.
Un battement, une plume | Ein Schlag, eine Feder | One beat, one feather
La table est vide | Der Tisch ist leer | The table is empty
Dernière plume : | Letzte Feder: | Last feather:
Dernière plume | Letzte Feder | Last feather
a fini | ist fertig | is done
hésite… | zögert… | hesitates…
va lever ! | hebt gleich! | about to raise!
attend | wartet | waits
{1} plume(s) | {1} {1|Feder|Federn} | {1} {1|feather|feathers}
Un écrin est ouvert : dernière minute ! | Ein Kästchen ist offen: letzte Minute! | A case is open: last minute!
Quatre couleurs, huit essais | Vier Farben, acht Versuche | Four colours, eight tries
ouvert en {1} essai(s) | offen nach {1} {1|Versuch|Versuchen} | opened in {1} {1|try|tries}
plus d’essais | keine Versuche mehr | no tries left
essai {1} | Versuch {1} | try {1}
Potion {1} sur {2} | Trank {1} von {2} | Potion {1} of {2}
21 au plus | höchstens 21 | 21 at most
Boum ! | Bumm! | Boom!
pioche… | zieht… | drawing…
Trop ! Antidote ? | Zu viel! Gegengift? | Too much! Antidote?
s’arrête | hört auf | stops
zéro point | null Punkte | zero points
21 pile ! +5 | Genau 21! +5 | Exactly 21! +5
total {1} | total {1} | total {1}
Antidote disponible | Gegengift verfügbar | Antidote available
Vol {1} sur {2} : {3} | Flug {1} von {2}: {3} | Flight {1} of {2}: {3}
Chute ! | Sturz! | Fell!
tombé | gestürzt | fell
prend son élan | nimmt Anlauf | gathers speed
a freiné | hat gebremst | has braked
Question {1} sur {2} | Frage {1} von {2} | Question {1} of {2}
la vérité | die Wahrheit | the truth
a répondu | hat geantwortet | has answered
réfléchit… | überlegt… | is thinking…
Carte {1} sur {2} | Karte {1} von {2} | Card {1} of {2}
Quand était-ce ? | Wann war das? | When was it?
raté | daneben | missed
À quoi joue-t-on ? | Was spielen wir? | What shall we play?
{1} jeu(x) joué(s) | {1} {1|Spiel|Spiele} gespielt | {1} {1|game|games} played
Choisissez ici ou sur un téléphone | Wählt hier oder auf einem Handy | Choose here or on a phone
déjà joué | schon gespielt | already played
Au hasard, sans répétition | Zufällig, ohne Wiederholung | Random, no repeats
Terminer et voir le podium | Beenden und Podest ansehen | Finish and see the podium
{1} points | {1} Punkte | {1} points
points | Punkte | points
Regardez, puis essayez sur votre écran | Schaut zu und probiert es dann auf eurem Bildschirm | Watch, then try it on your screen
Résultat | Ergebnis | Result
prêt | bereit | ready
s’entraîne | übt | practising
Réussi ensemble, avec {1} bougie(s) | Gemeinsam geschafft, mit {1} {1|Kerze|Kerzen} | Success together, with {1} {1|candle|candles}
Les bougies sont éteintes. Ammann vous donne quand même deux points. | Die Kerzen sind aus. Ammann gibt euch trotzdem zwei Punkte. | The candles are out. Ammann still gives you two points.
Personne n’a ouvert l’écrin. Les essais les plus proches sont classés. | Niemand hat das Kästchen geöffnet. Die besten Versuche zählen. | Nobody opened the case. The closest tries are ranked.
{1} gagne la Coupe pour {2} ! | {1} gewinnt den Pokal für {2}! | {1} wins the Cup for {2}!
{1} gagne la soirée pour {2} ! | {1} gewinnt den Abend für {2}! | {1} wins the evening for {2}!
{1} mini-jeu(x), et toujours pas couchés. | {1} {1|Minispiel|Minispiele}, und immer noch nicht im Bett. | {1} {1|mini-game|mini-games}, and still not in bed.
Les étoiles ont retrouvé leur place. Herr Furrer ferme la porte. Deux fois. | Die Sterne sind wieder an ihrem Platz. Herr Furrer schließt die Tür ab. Zweimal. | The stars are back in place. Herr Furrer locks the door. Twice.
Rejouer | Nochmals spielen | Play again
Accueil | Startseite | Home

À {1} de jouer. Regarde la télé. | {1} ist dran. Schau auf den Fernseher. | {1}’s turn. Watch the TV.
Combien de pas ? | Wie viele Schritte? | How many steps?
Garder l’objet | Gegenstand behalten | Keep the item
À toi de jouer ! | Du bist dran! | Your turn!
Lancer le dé | Würfeln | Roll the die
Lancer le dé (+{1}) | Würfeln (+{1}) | Roll the die (+{1})
Lancer les deux dés | Beide Würfel werfen | Roll both dice
Lancer les deux dés (+{1}) | Beide Würfel werfen (+{1}) | Roll both dice (+{1})
La fondue colle : ton dé ne fait que 1 à 4. | Das Fondue klebt: Dein Würfel zeigt nur 1 bis 4. | The fondue sticks: your die only goes from 1 to 4.
Ou d’abord un objet | Oder zuerst ein Gegenstand | Or an item first
Ton sac | Deine Tasche | Your bag
Ton sac est vide. Les trois boutiques et les sacs surprise en donnent. | Deine Tasche ist leer. In den drei Läden und in den Wundertüten gibt es Gegenstände. | Your bag is empty. The three shops and the surprise bags have items.
Bouger la vue de la télé | Ansicht auf dem Fernseher bewegen | Move the TV view
Glisse pour tourner et incliner, pince pour zoomer | Ziehen zum Drehen und Neigen, zwei Finger zum Zoomen | Drag to rotate and tilt, pinch to zoom
Éloigner | Weiter weg | Zoom out
Approcher | Näher heran | Zoom in
{1} choisit son chemin. | {1} wählt einen Weg. | {1} is choosing a path.
Encore {1} pas. Par où ? | Noch {1} {1|Schritt|Schritte}. Wohin? | {1} {1|step|steps} left. Which way?
en haut | nach oben | up
à droite | nach rechts | right
en bas | nach unten | down
à gauche | nach links | left
à {1} | in {1} | in {1}
boutique à {1} | Laden in {1} | shop in {1}
En doré, le chemin le plus court vers l’étoile. Les lettres sont aussi sur le plateau. | In Gold: der kürzeste Weg zum Stern. Die Buchstaben stehen auch auf dem Brett. | In gold, the shortest way to the star. The letters are also on the board.
{1} fait ses achats. | {1} kauft ein. | {1} is shopping.
Tu as | Du hast | You have
· sac {1} sur {2} | · Tasche {1} von {2} | · bag {1} of {2}
Il manque {1} Batzen. | Es fehlen {1} Batzen. | {1} Batzen short.
Ne rien acheter | Nichts kaufen | Buy nothing
L’étoile coûte {1} Batzen. | Der Stern kostet {1} Batzen. | The star costs {1} Batzen.
{1} choisit sa destination. | {1} wählt das Ziel. | {1} is choosing a destination.
Où va le train ? | Wohin fährt der Zug? | Where is the train going?
Le billet coûte {1} | Die Fahrkarte kostet {1} | The ticket costs {1}
. Tu en as {1}. | . Du hast {1}. | . You have {1}.
marmite {1} | Topf {1} | pot {1}
Rester ici | Hier bleiben | Stay here
{1} a trouvé l’étoile ! | {1} hat den Stern gefunden! | {1} has found the star!
Tu as trouvé l’étoile ! | Du hast den Stern gefunden! | You found the star!
L’acheter pour {1} Batzen | Für {1} Batzen kaufen | Buy it for {1} Batzen
Passer sans l’acheter | Weitergehen ohne Kauf | Pass without buying
Tu as {1} Batzen. | Du hast {1} Batzen. | You have {1} Batzen.
Le fantôme écoute {1}… | Das Gespenst hört {1} zu… | The ghost is listening to {1}…
{1} prépare un mauvais tour. | {1} plant einen bösen Streich. | {1} is planning a nasty trick.
Sur qui lancer une boule de neige ? | Wen mit dem Schneeball treffen? | Who gets a snowball?
Un dé chacun. La plus haute prend {1} Batzen. | Beide würfeln. Die höhere Zahl nimmt {1} Batzen. | One die each. The higher roll takes {1} Batzen.
Des Batzen : 4 à 13, gratuit. Une étoile : {1} Batzen. Tu en as {2}. | Batzen: 4 bis 13, gratis. Ein Stern: {1} Batzen. Du hast {2}. | Batzen: 4 to 13, free. A star: {1} Batzen. You have {2}.
Voler des | Stiehl | Steal
Voler une | Stiehl | Steal
Pas d’étoile | Kein Stern | No star
{1} choisit le cours. | {1} wählt den Unterricht. | {1} is choosing the class.
Dernière au classement, ta maison choisit le cours | Dein Haus liegt hinten und wählt den Unterricht | Your house is last, so it chooses the class
Prêt. On attend les autres… | Bereit. Warten auf die anderen… | Ready. Waiting for the others…
Je suis prêt | Ich bin bereit | I’m ready
Les règles en trois phrases | Die Regeln in drei Sätzen | The rules in three sentences
Réussi ensemble ! | Gemeinsam geschafft! | Success together!
Raté, mais ensemble | Daneben, aber gemeinsam | Failed, but together
{1}e place | {1}. Platz | {1#} place
Première place ! | Erster Platz! | First place!
On attend les autres… | Warten auf die anderen… | Waiting for the others…
Continuer | Weiter | Continue
La soirée est à toi ! | Der Abend gehört dir! | The evening is yours!
La Coupe est à toi ! | Der Pokal gehört dir! | The Cup is yours!
Regarde la télé. | Schau auf den Fernseher. | Watch the TV.
Tu as fini. Reste silencieux… | Du bist fertig. Bleib still… | You’re done. Stay silent…
Lever ma plume {1} | Meine Feder {1} heben | Raise my feather {1}
Regarde bien tes plumes. Le silence arrive… | Schau deine Federn gut an. Gleich wird es still… | Look closely at your feathers. Silence is coming…
Écrin ouvert ! | Kästchen offen! | Case open!
Voici le code | Das ist der Code | Here is the code
Plus d’essais | Keine Versuche mehr | No tries left
Place {1} | Platz {1} | Place {1}
Essayer ({1} restants) | Versuchen (noch {1}) | Try ({1} left)
Essayer ({1} restant) | Versuchen (noch {1}) | Try ({1} left)
0 point | 0 Punkte | 0 points
21 pile, +5 | genau 21, +5 | exactly 21, +5
sur 21 | von 21 | out of 21
Ton chaudron a explosé. | Dein Kessel ist explodiert. | Your cauldron exploded.
Potion parfaite ! | Perfekter Trank! | Perfect potion!
Tu t’arrêtes à {1}. On attend les autres… | Du hörst bei {1} auf. Warten auf die anderen… | You stop at {1}. Waiting for the others…
Ta potion vaut {1}. | Dein Trank zählt {1}. | Your potion is worth {1}.
Boire mon seul antidote | Mein einziges Gegengift trinken | Drink my only antidote
La dernière carte repart, je m’arrête | Die letzte Karte geht zurück, ich höre auf | The last card goes back, and I stop
Garder l’antidote, exploser | Gegengift behalten, explodieren | Keep the antidote, explode
Piocher une carte | Karte ziehen | Draw a card
M’arrêter à {1} | Bei {1} aufhören | Stop at {1}
Figure : 10. As : 11 ou 1. Antidote : disponible. | Bildkarte: 10. Ass: 11 oder 1. Gegengift: verfügbar. | Face card: 10. Ace: 11 or 1. Antidote: available.
Figure : 10. As : 11 ou 1. Antidote : déjà bu. | Bildkarte: 10. Ass: 11 oder 1. Gegengift: schon getrunken. | Face card: 10. Ace: 11 or 1. Antidote: already used.
Tu es tombé ! | Du bist gestürzt! | You fell!
{1} sur 100 | {1} von 100 | {1} out of 100
Le bord était un peu avant. | Die Kante war etwas früher. | The edge was a little earlier.
Regarde les autres sur la télé. | Schau den anderen auf dem Fernseher zu. | Watch the others on the TV.
Tu as freiné ! | Du hast gebremst! | You braked!
Le résultat s’affiche quand tout le monde a volé. | Das Ergebnis erscheint, wenn alle geflogen sind. | The result appears once everyone has flown.
Garde le doigt appuyé | Finger gedrückt halten | Hold your finger down
Lâche pour freiner ! | Loslassen zum Bremsen! | Let go to brake!
Lâche juste avant le bord. | Lass kurz vor der Kante los. | Let go just before the edge.
Le brouillard cache la fin de la piste. Compte dans ta tête. | Der Nebel verdeckt das Ende der Bahn. Zähle im Kopf. | The fog hides the end of the track. Count in your head.
Ça glisse : lâche un peu plus tôt. | Es ist rutschig: Lass etwas früher los. | It’s slippery: let go a little earlier.
Trop loin | Zu weit weg | Too far off
Tu n’as pas répondu. | Du hast nicht geantwortet. | You didn’t answer.
Tu as dit {1}. | Du hast {1} gesagt. | You said {1}.
Tu as dit {1}. On attend les autres… | Du hast {1} gesagt. Warten auf die anderen… | You said {1}. Waiting for the others…
Effacer | Löschen | Delete
Bien vu ! +{1} | Gut gesehen! +{1} | Well spotted! +{1}
Raté | Daneben | Missed
Ici | Hier | Here
Ta réponse | Deine Antwort | Your answer
Du plus ancien au plus récent. C’était quand ? | Vom ältesten zum neuesten. Wann war das? | From oldest to most recent. When was it?
Réponse donnée. On attend les autres… | Antwort abgegeben. Warten auf die anderen… | Answer given. Waiting for the others…
L’histoire commence | Die Geschichte beginnt | The story begins
Suivant | Weiter | Next
Précédent | Zurück | Previous
Passer | Überspringen | Skip
Passer l’histoire | Geschichte überspringen | Skip the story
Commencer | Anfangen | Start
Chacun lit à son rythme : personne n’avance tout seul. | Lest in Ruhe: Es geht erst weiter, wenn jemand tippt. | Take your time: nothing moves on by itself.

Essai pour rien | Probelauf, zählt nicht | Practice, doesn’t count
Recommencer l’essai | Nochmals üben | Practise again
Chacun reçoit une plume numérotée de 1 à 50. Elle ne se voit que sur son téléphone. | Alle bekommen eine Feder mit einer Zahl von 1 bis 50. Man sieht sie nur auf dem eigenen Handy. | Everyone gets a feather numbered from 1 to 50. Only you can see it, on your phone.
La plus petite se lève en premier. Ici, le 7. Personne ne parle, personne ne montre. | Die kleinste wird zuerst gehoben. Hier die 7. Niemand redet, niemand zeigt etwas. | The smallest goes up first. Here, the 7. Nobody talks, nobody shows.
Ta plume est grande ? Attends. Plus le silence dure, plus c’est à toi. | Deine Zahl ist hoch? Warte. Je länger die Stille dauert, desto eher bist du dran. | Is your feather high? Wait. The longer the silence lasts, the more it’s your turn.
Une maison jouée par l’ordinateur prévient : elle hésite, puis elle va lever. Elle compte une plume par battement. | Ein Computer-Haus kündigt sich an: Es zögert, dann hebt es gleich. Es zählt pro Schlag eine Feder. | A computer house warns you: it hesitates, then it is about to raise. It counts one feather per beat.
Trop tôt ! Le 24 n’était pas encore levé. Une bougie s’éteint. | Zu früh! Die 24 war noch nicht oben. Eine Kerze erlischt. | Too early! The 24 wasn’t up yet. A candle goes out.
Deux manches, avec une plume puis deux. Chaque bougie sauvée rapporte à tout le monde. | Zwei Durchgänge, mit einer Feder, dann mit zwei. Jede gerettete Kerze bringt allen etwas. | Two rounds, with one feather then two. Every candle saved pays everyone.
L’écrin cache quatre plumes, toutes de couleur différente. | Das Kästchen enthält vier Federn, alle in verschiedenen Farben. | The case hides four feathers, all of different colours.
Sur ton téléphone, propose quatre couleurs dans l’ordre. | Schlag auf deinem Handy vier Farben in einer Reihenfolge vor. | On your phone, suggest four colours in order.
juste | richtig | right
ailleurs | woanders | elsewhere
absente | fehlt | absent
Les autres voient tes points, jamais tes couleurs. Tu as huit essais. | Die anderen sehen deine Punkte, nie deine Farben. Du hast acht Versuche. | The others see your dots, never your colours. You have eight tries.
La première maison qui ouvre l’écrin gagne. Les autres ont encore un peu de temps. | Das erste Haus, das das Kästchen öffnet, gewinnt. Die anderen haben noch ein wenig Zeit. | The first house to open the case wins. The others get a little more time.
C’est un vingt-et-un. Deux cartes pour commencer, et leur total dans le chaudron. | Es ist Siebzehn und Vier. Zwei Karten zu Beginn, die Summe steht im Kessel. | It’s blackjack. Two cards to start, with their total in the cauldron.
Le valet, la dame et le roi valent 10. L’as vaut 11, ou 1 si tu dépasses. | Bube, Dame und König zählen 10. Das Ass zählt 11, oder 1, wenn du sonst darüber bist. | Jack, queen and king are worth 10. The ace is worth 11, or 1 if you go over.
Pioche pour approcher 21. À 22, c’est du poison : la potion explose. | Zieh, um nahe an 21 zu kommen. Bei 22 ist es Gift: Der Trank explodiert. | Draw to get close to 21. At 22 it’s poison: the potion explodes.
Un antidote par maison, pour tout le cours : il renvoie la carte de trop. | Ein Gegengift pro Haus für die ganze Stunde: Es schickt die Karte zu viel zurück. | One antidote per house for the whole class: it sends back the card too many.
21 pile rapporte 5 points de plus. Trois potions s’additionnent. | Genau 21 bringt 5 Punkte mehr. Drei Tränke werden zusammengezählt. | Exactly 21 earns 5 extra points. Three potions add up.
Garde le doigt appuyé : ton balai accélère vers la falaise. | Halte den Finger gedrückt: Dein Besen beschleunigt Richtung Klippe. | Hold your finger down: your broom speeds up towards the cliff.
Lâche pour freiner. Le plus près du bord marque le plus. | Lass los, um zu bremsen. Wer am nächsten an der Kante steht, holt am meisten. | Let go to brake. Closest to the edge scores the most.
Après le bord, c’est la chute : zéro point. | Hinter der Kante kommt der Sturz: null Punkte. | Past the edge, you fall: zero points.
Deuxième vol, le brouillard cache la fin. Troisième vol, le verglas te fait glisser. | Beim zweiten Flug verdeckt Nebel das Ende. Beim dritten rutschst du auf Glatteis. | Second flight, fog hides the end. Third flight, ice makes you slide.
Une question, et la réponse est toujours un nombre. | Eine Frage, und die Antwort ist immer eine Zahl. | One question, and the answer is always a number.
Tape ton estimation. Personne ne la voit avant la fin. | Tipp deine Schätzung ein. Bis zum Schluss sieht sie niemand. | Type your estimate. Nobody sees it until the end.
La plus proche marque 3 points, puis 2, puis 1. Le nombre exact en vaut 2 de plus. | Die nächste Schätzung bekommt 3 Punkte, dann 2, dann 1. Die genaue Zahl bringt 2 mehr. | The closest scores 3 points, then 2, then 1. The exact number is worth 2 more.
Un événement apparaît, sans sa date. | Ein Ereignis erscheint, ohne Datum. | An event appears, without its date.
Choisis sa place sur la frise : avant, entre ou après les autres. | Wähle seinen Platz im Zeitstrahl: vor, zwischen oder nach den anderen. | Choose its place on the timeline: before, between or after the others.
La date se dévoile, et la carte rejoint la frise. Bonne place : deux points. | Das Datum wird aufgedeckt, und die Karte kommt in den Zeitstrahl. Richtige Stelle: zwei Punkte. | The date is revealed, and the card joins the timeline. Right place: two points.
La première bonne réponse gagne un point de plus. Réfléchis, mais pas trop. | Die erste richtige Antwort bringt einen Punkt mehr. Überleg, aber nicht zu lange. | The first correct answer earns one more point. Think, but not too long.
Parfait : 12, puis 15, puis 18. Tu as laissé passer le 15. | Perfekt: 12, dann 15, dann 18. Du hast die 15 vorgelassen. | Perfect: 12, then 15, then 18. You let the 15 go first.
Trop tôt. Quelqu’un avait encore le 15 : une bougie s’éteint. | Zu früh. Jemand hatte noch die 15: Eine Kerze erlischt. | Too early. Someone still had the 15: a candle goes out.
Tu as le 18. Quelqu’un a peut-être une plume entre 12 et 18. Attends un peu… | Du hast die 18. Vielleicht hat jemand eine Feder zwischen 12 und 18. Warte ein wenig… | You have the 18. Someone may have a feather between 12 and 18. Wait a little…
Le 15 vient de se lever. Plus personne ne bouge. À toi ! | Die 15 ist gerade oben. Niemand bewegt sich mehr. Du bist dran! | The 15 just went up. Nobody is moving. Your turn!
Pour l’essai, l’écrin est ouvert : | Zum Üben ist das Kästchen offen: | For practice, the case is open:
Ta proposition : | Dein Vorschlag: | Your suggestion:
Quatre points pleins : l’écrin s’ouvre ! | Vier volle Punkte: Das Kästchen öffnet sich! | Four full dots: the case opens!
{1} bien placée(s), {2} de la bonne couleur mais ailleurs. | {1} am richtigen Platz, {2} mit richtiger Farbe, aber woanders. | {1} in the right place, {2} the right colour but elsewhere.
{1} bien placée(s), {2} de la bonne couleur mais ailleurs, {3} absente(s). | {1} am richtigen Platz, {2} mit richtiger Farbe, aber woanders, {3} nicht dabei. | {1} in the right place, {2} the right colour but elsewhere, {3} absent.
Essayer d’autres couleurs | Andere Farben probieren | Try other colours
Encore {1} couleur(s). | Noch {1} {1|Farbe|Farben}. | {1} more {1|colour|colours}.
Touche quatre couleurs et regarde les points. | Tippe auf vier Farben und schau dir die Punkte an. | Tap four colours and look at the dots.
21 pile ! Cinq points de plus. | Genau 21! Fünf Punkte mehr. | Exactly 21! Five extra points.
Ta potion vaut {1}. Tu pouvais encore oser. | Dein Trank zählt {1}. Du hättest noch mehr wagen können. | Your potion is worth {1}. You could have dared a bit more.
Ta potion vaut {1}. Bien vu. | Dein Trank zählt {1}. Gut gemacht. | Your potion is worth {1}. Well judged.
Plus de 21 : la potion explose et ne vaut rien. | Über 21: Der Trank explodiert und zählt nichts. | Over 21: the potion explodes and is worth nothing.
21 pile ! Arrête-toi vite. | Genau 21! Hör schnell auf. | Exactly 21! Stop right there.
Aucune carte ne peut te faire dépasser 21. Pioche ! | Keine Karte kann dich über 21 bringen. Zieh! | No card can take you over 21. Draw!
Une grosse carte te ferait dépasser. Tu oses ? | Eine hohe Karte wäre zu viel. Traust du dich? | A high card would take you over. Do you dare?
Trop tard : après le bord, zéro point. | Zu spät: Hinter der Kante gibt es null Punkte. | Too late: past the edge, zero points.
{1} sur 100. Quel sang-froid ! | {1} von 100. Was für Nerven! | {1} out of 100. Nerves of steel!
{1} sur 100. Tu peux lâcher plus tard. | {1} von 100. Du kannst später loslassen. | {1} out of 100. You can let go later.
Combien de marches a l’escalier de la tour nord ? | Wie viele Stufen hat die Treppe im Nordturm? | How many steps does the north tower staircase have?
Pour l’essai, choisis une estimation. | Wähle zum Üben eine Schätzung. | For practice, choose an estimate.
Il y en a 142. Tu as dit {1} : très proche, trois points ! | Es sind 142. Du hast {1} gesagt: ganz nah, drei Punkte! | There are 142. You said {1}: very close, three points!
Il y en a 142. Tu as dit {1} : une autre maison sera peut-être plus proche. | Es sind 142. Du hast {1} gesagt: Vielleicht ist ein anderes Haus näher. | There are 142. You said {1}: another house may be closer.
Le réveil au dortoir | Aufwachen im Schlafsaal | Waking up in the dormitory
La fondue à la Grande salle | Fondue in der Großen Halle | Fondue in the Great Hall
Le couvre-feu | Die Nachtruhe | Curfew
Le goûter | Der Zvieri | The afternoon snack
Où va cette carte ? Touche le bon emplacement. | Wohin gehört diese Karte? Tippe auf die richtige Stelle. | Where does this card go? Tap the right spot.
Exact. En vrai, ce sont des dates de l’histoire. | Genau. Im richtigen Spiel sind es historische Daten. | Correct. In the real game, they are dates from history.
Pas tout à fait : le goûter est à 16 h, entre midi et 21 h. | Nicht ganz: Der Zvieri ist um 16 Uhr, zwischen Mittag und 21 Uhr. | Not quite: the snack is at 4 pm, between noon and 9 pm.

Le gobelin du Comptoir | Der Kobold vom Kontor | The goblin at the Counter
Herr Furrer, concierge | Herr Furrer, Hauswart | Herr Furrer, caretaker
Fridolin Blatter, moniteur de ski, mort en 1924 | Fridolin Blatter, Skilehrer, gestorben 1924 | Fridolin Blatter, ski instructor, died in 1924
Professeure Grison, directrice | Professorin Grison, Direktorin | Professor Grison, headmistress
La nuit des étoiles | Die Nacht der Sterne | The Night of the Stars
C’est la dernière nuit de l’année au Hörnli. Demain, le train redescend vers Bâle. Le château dort, ou presque. | Es ist die letzte Nacht des Jahres am Hörnli. Morgen fährt der Zug hinunter nach Basel. Das Schloss schläft, fast. | It is the last night of the year at the Hörnli. Tomorrow, the train goes back down to Basel. The castle sleeps, or nearly.
« Quarante-neuf… cinquante. Cinquante coups de chiffon. Elle brille, la Coupe des maisons. Pas vrai, Bäri ? » | «Neunundvierzig… fünfzig. Fünfzigmal poliert. Er glänzt, der Hauspokal. Nicht wahr, Bäri?» | “Forty-nine… fifty. Fifty rubs of the cloth. How it shines, the House Cup. Doesn’t it, Bäri?”
« Piste ! Chaud devaaant ! Je suis en retard depuis 1924 ! » | «Bahn freiii! Achtung! Ich bin seit 1924 zu spät!» | “Coming throuuugh! Watch out! I’ve been late since 1924!”
« Ma Coupe ! Les étoiles, elles s’envolent ! Et la porte… qui a laissé la porte ouverte ? … C’est moi. » | «Mein Pokal! Die Sterne fliegen davon! Und die Tür… wer hat die Tür offen gelassen? … Das war ich.» | “My Cup! The stars, they’re flying away! And the door… who left the door open? … It was me.”
Les étoiles filent dans les couloirs. Réveillé en sursaut, le château se met à bouger. Des salles échangent leur place. Des tableaux s’ouvrent. | Die Sterne sausen durch die Gänge. Das Schloss schreckt aus dem Schlaf und beginnt sich zu bewegen. Räume tauschen ihren Platz. Bilder öffnen sich. | The stars race through the corridors. Startled awake, the castle begins to move. Rooms swap places. Paintings swing open.
« Une Coupe sans étoiles ne se remet à personne. Les quatre maisons les retrouveront avant l’aube. Celle qui en rapporte le plus gardera la Coupe. » | «Einen Pokal ohne Sterne kann man niemandem überreichen. Die vier Häuser finden sie vor dem Morgengrauen. Wer am meisten zurückbringt, behält den Pokal.» | “A Cup without stars cannot be awarded. The four houses will find them before dawn. Whichever brings back the most keeps the Cup.”
« Une étoile effrayée, ça s’approche seulement quand on fait tinter {1} Batzen. J’ai compté. » | «Ein verängstigter Stern kommt nur näher, wenn man mit {1} Batzen klimpert. Ich habe gezählt.» | “A frightened star only comes close when you jingle {1} Batzen. I counted.”
« Et quand la cloche sonne, tout le monde en cours. La nuit n’est pas une excuse. » | «Und wenn die Glocke läutet, gehen alle in den Unterricht. Die Nacht ist keine Ausrede.» | “And when the bell rings, everyone goes to class. Night is no excuse.”
Saint-Bernard, Suricate, Loup, Papillon. Quatre maisons, un château réveillé, et quelques heures avant l’aube. | Bernhardiner, Erdmännchen, Wolf, Schmetterling. Vier Häuser, ein waches Schloss und ein paar Stunden bis zum Morgengrauen. | Saint Bernard, Meerkat, Wolf, Butterfly. Four houses, a castle wide awake, and a few hours until dawn.
1. Les couloirs | 1. Die Gänge | 1. The corridors
« Chacun lance le dé, de 1 à 10, et choisit son chemin aux croisements. Case dorée, des Batzen. Case rouge, un courant d’air. Le point d’interrogation, personne ne sait. » | «Alle würfeln, von 1 bis 10, und wählen an Kreuzungen ihren Weg. Goldenes Feld: Batzen. Rotes Feld: ein Luftzug. Beim Fragezeichen weiß es niemand.» | “Everyone rolls the die, from 1 to 10, and chooses their path at crossings. Golden space, Batzen. Red space, a draught. The question mark, nobody knows.”
2. L’étoile | 2. Der Stern | 2. The star
« L’étoile attend sur une case. Passe dessus avec {1} Batzen, elle est à toi. Ensuite, elle file se cacher ailleurs. » | «Der Stern wartet auf einem Feld. Zieh mit {1} Batzen darüber, und er gehört dir. Danach versteckt er sich woanders.» | “The star waits on a space. Pass over it with {1} Batzen and it’s yours. Then it runs off to hide elsewhere.”
3. Les boutiques | 3. Die Läden | 3. The shops
« L’Épicerie vend de quoi courir. Moi, je vends de quoi empêcher les autres de courir. Une plante vorace, une fondue collante… On passe devant, on paie, on ne dit rien au concierge. » | «Der Zauberladen verkauft, was schneller macht. Ich verkaufe, was die anderen langsamer macht. Eine gefräßige Pflanze, ein klebriges Fondue… Man kommt vorbei, man zahlt, und man sagt dem Hauswart nichts.» | “The Grocery sells things to help you run. I sell things to stop the others running. A hungry plant, a sticky fondue… You walk by, you pay, you don’t tell the caretaker.”
4. La cloche | 4. Die Glocke | 4. The bell
« Quand tout le monde a joué, ça sonne. Un cours, un mini-jeu, et jusqu’à {1} Batzen. Les profs vous expliquent d’abord. À l’aube, on compte les étoiles. Moi, je compte bien. » | «Wenn alle gespielt haben, läutet es. Ein Fach, ein Minispiel und bis zu {1} Batzen. Die Lehrer erklären es euch zuerst. Im Morgengrauen zählen wir die Sterne. Ich zähle genau.» | “When everyone has played, it rings. A class, a mini-game, and up to {1} Batzen. The teachers explain first. At dawn, we count the stars. And I count carefully.”

Herr Furrer | Herr Furrer | Herr Furrer
Fridolin | Fridolin | Fridolin
Professeure Ammann | Professorin Ammann | Professor Ammann
Professeur Meylan | Professor Meylan | Professor Meylan
Professeure Dufaux | Professorin Dufaux | Professor Dufaux
« J’ai recompté les salles. Il y en a une qui me tourne le dos. » | «Ich habe die Räume nachgezählt. Einer dreht mir den Rücken zu.» | “I counted the rooms again. One of them has its back to me.”
« J’en ai vu une passer ! Une étoile ! Ou alors c’était moi. » | «Ich habe einen vorbeifliegen sehen! Einen Stern! Oder das war ich.» | “I saw one go past! A star! Or maybe it was me.”
« Le silence, dans ce château, est une réponse. Écoutez-la. » | «Die Stille ist in diesem Schloss eine Antwort. Hört ihr zu.» | “In this castle, silence is an answer. Listen to it.”
« Un geste juste vaut dix gestes forts. Même à cette heure. » | «Eine richtige Geste ist mehr wert als zehn kräftige. Sogar um diese Zeit.» | “One right gesture is worth ten strong ones. Even at this hour.”
« Bäri a reniflé une étoile. Il a éternué doré. » | «Bäri hat an einem Stern geschnuppert. Er hat golden geniest.» | “Bäri sniffed a star. He sneezed gold.”
« La dernière fois que le château a bougé comme ça… j’ai oublié la date. Moi. » | «Das letzte Mal, als sich das Schloss so bewegt hat… Ich habe das Datum vergessen. Ausgerechnet ich.» | “The last time the castle moved like this… I have forgotten the date. Me.”
« Si quelqu’un trouve une étoile dans mon chaudron, on ne goûte pas. » | «Wenn jemand einen Stern in meinem Kessel findet: nicht probieren.» | “If anyone finds a star in my cauldron, no tasting.”
« Je m’excuse déjà depuis trois étages, personne ne va assez vite pour m’entendre. » | «Ich entschuldige mich schon seit drei Stockwerken, aber niemand ist schnell genug, um mich zu hören.» | “I have been apologising for three floors, but nobody is fast enough to hear me.”
« Quatre maisons, seize retards, une nuit. Je note. » | «Vier Häuser, sechzehn Verspätungen, eine Nacht. Ich schreibe es auf.» | “Four houses, sixteen late arrivals, one night. I am taking notes.”
« Personne ne vous demande de courir. On vous demande d’arriver. » | «Niemand verlangt, dass ihr rennt. Ihr sollt nur ankommen.» | “Nobody is asking you to run. You are being asked to arrive.”
« Vos plumes sont mieux coiffées que vous. » | «Eure Federn sind besser frisiert als ihr.» | “Your feathers are better groomed than you are.”
« Un jour, cette nuit sera une question d’examen. » | «Eines Tages wird diese Nacht eine Prüfungsfrage sein.» | “One day, this night will be an exam question.”
« Il me reste du café. Enfin, c’était du café. » | «Ich habe noch Kaffee. Na ja, es war einmal Kaffee.» | “I still have some coffee. Well, it used to be coffee.”
Défense contre les forces du mal | Verteidigung gegen dunkle Kräfte | Defense Against Dark Forces
Cours de défense. Arrête-toi : tu provoques une maison en duel de boules de neige. | Verteidigungsunterricht. Bleib stehen: Du forderst ein Haus zur Schneeballschlacht heraus. | Defense class. Stop here: you challenge a house to a snowball duel.
Droit magique | Magisches Recht | Magical Law
Cours de droit magique. Arrête-toi : 4 Batzen, et 3 de plus par étoile de retard sur la première maison. | Unterricht in magischem Recht. Bleib stehen: 4 Batzen, und 3 mehr pro Stern Rückstand auf das führende Haus. | Magical law class. Stop here: 4 Batzen, plus 3 for each star you are behind the leading house.
Astronomie | Astronomie | Astronomy
Cours d’astronomie. Arrête-toi : l’étoile file se cacher ailleurs. | Astronomieunterricht. Bleib stehen: Der Stern versteckt sich woanders. | Astronomy class. Stop here: the star goes and hides elsewhere.
Métamorphose | Verwandlung | Transfiguration
Cours de métamorphose. Arrête-toi : un objet gratuit, au hasard. | Verwandlungsunterricht. Bleib stehen: ein zufälliger Gegenstand, gratis. | Transfiguration class. Stop here: one free random item.
Cuisine magique | Magisches Kochen | Magical Cooking
Cours de cuisine magique. Les Batzen perdus dans les courants d’air tombent dans la marmite. Arrête-toi : elle est à toi. | Unterricht im magischen Kochen. Batzen, die der Luftzug wegweht, fallen in den Kochtopf. Bleib stehen: Er gehört dir. | Magical cooking class. Batzen lost in draughts fall into the pot. Stop here: it’s yours.
Étagère {1} sur {2} | Regal {1} von {2} | Shelf {1} of {2}
Caquelon {1} sur {2} | Caquelon {1} von {2} | Pot {1} of {2}
Affaire {1} sur {2} | Fall {1} von {2} | Case {1} of {2}
Ciel {1} sur {2} | Himmel {1} von {2} | Sky {1} of {2}
Le slalom des cerceaux | Der Ringslalom | The Hoop Slalom
« Monter, descendre, tourner. Le reste, c’est du paysage. Et le paysage, ça fait mal. » | «Steigen, sinken, wenden. Der Rest ist Landschaft. Und Landschaft tut weh.» | “Climb, dive, turn. The rest is scenery. And scenery hurts.”
Glisse le doigt pour changer de couloir, monter ou descendre. | Wische, um die Bahn zu wechseln, zu steigen oder zu sinken. | Swipe to change lanes, climb or dive.
Passe dans les cerceaux : 10 points chacun. Évite les tours et les murs. | Flieg durch die Ringe: je 10 Punkte. Weich den Türmen und Mauern aus. | Fly through the hoops: 10 points each. Avoid the towers and walls.
Tu as trois cœurs. Le parcours est le même pour tous, et il accélère. | Du hast drei Herzen. Die Strecke ist für alle gleich, und sie wird schneller. | You have three hearts. The course is the same for everyone, and it speeds up.
L’objet a changé | Etwas ist anders | Something Changed
« Regardez bien cette étagère. Dans dix secondes, l’un de ces objets vous mentira. » | «Seht euch dieses Regal gut an. In zehn Sekunden wird einer dieser Gegenstände euch anlügen.» | “Take a good look at this shelf. In ten seconds, one of these objects will be lying to you.”
Mémorise les objets de l’étagère. | Präg dir die Gegenstände im Regal ein. | Memorise the objects on the shelf.
Le rideau tombe, et un seul objet change de forme ou de couleur. | Der Vorhang fällt, und ein einziger Gegenstand ändert Form oder Farbe. | The curtain falls, and just one object changes shape or colour.
Touche-le : 2 points, et 1 de plus pour la première bonne réponse. Un seul essai. | Tippe ihn an: 2 Punkte, und 1 mehr für die erste richtige Antwort. Nur ein Versuch. | Tap it: 2 points, plus 1 for the first right answer. One try only.
Le maléfice brûlant | Der brennende Fluch | The Burning Curse
« Un maléfice, ça ne se garde pas. Sauf si on est très courageux. Ou très bête. » | «Einen Fluch behält man nicht. Außer man ist sehr mutig. Oder sehr dumm.» | “You don’t hold on to a curse. Unless you are very brave. Or very silly.”
Garder le maléfice rapporte des points chaque seconde, de plus en plus. | Wer den Fluch behält, bekommt jede Sekunde Punkte, und zwar immer mehr. | Holding the curse earns points every second, more and more of them.
Il explose sans prévenir : tu perds tes points de la manche. Passe-le avant ! | Er explodiert ohne Vorwarnung: Du verlierst deine Punkte der Runde. Gib ihn vorher weiter! | It explodes without warning: you lose your points for the round. Pass it on first!
Une seule fois dans le jeu, ton bouclier le renvoie aussitôt à qui te l’a donné. | Ein einziges Mal im Spiel schickt dein Schild ihn sofort dorthin zurück, wo er herkam. | Just once per game, your shield sends it straight back to whoever gave it to you.
Ça déborde ! | Es läuft über! | Overflow!
« Un caquelon, c’est comme un ami : on ne le remplit pas à ras bord. » | «Ein Caquelon ist wie ein Freund: Man füllt ihn nicht bis zum Rand.» | “A fondue pot is like a friend: you don’t fill it to the brim.”
Chacun son tour, choisis un dé et verse le fromage dans le caquelon commun. | Wählt der Reihe nach einen Würfel und gießt den Käse ins gemeinsame Caquelon. | Take turns: choose a die and pour cheese into the shared fondue pot.
Celui qui le fait déborder est éliminé, puis on recommence. | Wer es zum Überlaufen bringt, scheidet aus, dann geht es von vorne los. | Whoever makes it overflow is out, then we start again.
Une seule fois, ta louche en retire 4 au lieu de verser. | Ein einziges Mal schöpft deine Kelle 4 heraus, statt dass du gießt. | Just once, your ladle takes 4 out instead of pouring.
Le tribunal des élèves | Das Schülergericht | The Student Court
Chacun pour soi, à voix haute | Alle gegen alle, laut gesprochen | Every house for itself, out loud
« Peu importe qui l’a fait. Ce qui compte, c’est qui le raconte le mieux. » | «Egal, wer es war. Es zählt, wer es am besten erzählt.» | “Never mind who did it. What matters is who tells it best.”
Une question tombe. Accuse quelqu’un en secret. | Eine Frage erscheint. Klage heimlich jemanden an. | A question comes up. Secretly accuse someone.
La maison la plus accusée se défend à voix haute, puis les autres jugent. | Das meistbeschuldigte Haus verteidigt sich laut, dann urteilen die anderen. | The most accused house defends itself out loud, then the others judge.
Innocente, elle gagne 3 points. Coupable, 2 points pour chaque maison qui l’avait accusée. | Unschuldig: Es bekommt 3 Punkte. Schuldig: 2 Punkte für jedes Haus, das es angeklagt hat. | Innocent: it earns 3 points. Guilty: 2 points for each house that accused it.
La constellation perdue | Das verlorene Sternbild | The Lost Constellation
« Doucement. Cette lunette pèse deux cents kilos, et le ciel n’est pas pressé. » | «Langsam. Dieses Fernrohr wiegt zweihundert Kilo, und der Himmel hat keine Eile.» | “Gently. This telescope weighs two hundred kilos, and the sky is in no hurry.”
La télé montre une constellation. Elle se cache quelque part dans le ciel. | Der Fernseher zeigt ein Sternbild. Es versteckt sich irgendwo am Himmel. | The TV shows a constellation. It is hiding somewhere in the sky.
Glisse le doigt pour déplacer la lunette. Elle est lourde et lente. | Zieh mit dem Finger, um das Fernrohr zu bewegen. Es ist schwer und langsam. | Drag your finger to move the telescope. It is heavy and slow.
Garde la constellation au centre. La première maison marque 4 points, puis 3, 2 et 1. | Halte das Sternbild in der Mitte. Das erste Haus bekommt 4 Punkte, dann 3, 2 und 1. | Keep the constellation in the centre. The first house scores 4 points, then 3, 2 and 1.
Qui a échangé le sel et la poudre à éternuer ? | Wer hat das Salz mit dem Niespulver vertauscht? | Who swapped the salt for sneezing powder?
Qui a mangé la dernière fondue ? | Wer hat das letzte Fondue gegessen? | Who ate the last fondue?
Qui a prêté son balai à une chèvre ? | Wer hat seinen Besen einer Ziege geliehen? | Who lent their broom to a goat?
Qui ronfle assez fort pour réveiller les fantômes ? | Wer schnarcht so laut, dass die Gespenster aufwachen? | Who snores loudly enough to wake the ghosts?
Qui a copié ses devoirs sur un portrait ? | Wer hat die Hausaufgaben von einem Porträt abgeschrieben? | Who copied their homework from a portrait?
Qui parle à son chaudron quand personne ne regarde ? | Wer spricht mit dem Kessel, wenn niemand hinsieht? | Who talks to their cauldron when nobody is looking?
Qui a transformé la directrice en marmotte ? | Wer hat die Direktorin in ein Murmeltier verwandelt? | Who turned the headmistress into a marmot?
Qui a caché un chamois dans le dortoir ? | Wer hat eine Gämse im Schlafsaal versteckt? | Who hid a chamois in the dormitory?
Qui arriverait en retard à son propre procès ? | Wer käme sogar zum eigenen Prozess zu spät? | Who would be late to their own trial?
Qui a laissé la cloche sonner à trois heures du matin ? | Wer hat um drei Uhr morgens die Glocke läuten lassen? | Who left the bell ringing at three in the morning?
Qui a vendu la carte du château aux gobelins ? | Wer hat den Kobolden den Schlossplan verkauft? | Who sold the castle map to the goblins?
Qui chante sous la douche des toilettes hantées ? | Wer singt unter der Dusche im Spuk-WC? | Who sings in the shower of the haunted toilets?
Qui a fini le chocolat des professeurs ? | Wer hat die Schokolade der Lehrpersonen aufgegessen? | Who finished the teachers’ chocolate?
Qui a appris un gros mot au perroquet de l’infirmerie ? | Wer hat dem Papagei der Krankenstation ein Schimpfwort beigebracht? | Who taught the infirmary parrot a rude word?
Qui a perdu les clés de Herr Furrer ? | Wer hat Herrn Furrers Schlüssel verloren? | Who lost Herr Furrer’s keys?
Qui triche aux cartes contre les fantômes ? | Wer schummelt beim Kartenspiel gegen die Gespenster? | Who cheats at cards against the ghosts?
« Je dormais. Demandez à mon oreiller. » | «Ich habe geschlafen. Fragt mein Kissen.» | “I was asleep. Ask my pillow.”
« C’était mon jumeau. Je n’ai pas de jumeau, mais c’était lui. » | «Das war mein Zwilling. Ich habe keinen Zwilling, aber er war es.» | “It was my twin. I don’t have a twin, but it was them.”
« Regardez ce visage. Est-ce le visage d’un coupable ? » | «Seht euch dieses Gesicht an. Sieht so Schuld aus?» | “Look at this face. Is this the face of a culprit?”
« J’accuse le portrait du deuxième étage. Il a l’air trop calme. » | «Ich beschuldige das Porträt im zweiten Stock. Es wirkt zu ruhig.» | “I accuse the portrait on the second floor. It looks far too calm.”
« J’étais en retenue à ce moment-là. Pour autre chose. » | «Ich hatte da gerade Nachsitzen. Wegen etwas anderem.» | “I was in detention at the time. For something else.”
« Oui, mais c’était pour la science. » | «Ja, aber es war für die Wissenschaft.» | “Yes, but it was for science.”
« Mon balai peut témoigner. » | «Mein Besen kann das bezeugen.» | “My broom can testify.”
« Je ne répondrai qu’en présence de ma chouette. » | «Ich antworte nur in Anwesenheit meiner Eule.» | “I will only answer in the presence of my owl.”
« Tout le monde le fait. Moi, on m’a vu, c’est tout. » | «Das machen alle. Mich hat man eben gesehen.» | “Everybody does it. I just got seen, that’s all.”
« J’ai les mains propres. Je les ai lavées exprès. » | «Meine Hände sind sauber. Ich habe sie extra gewaschen.» | “My hands are clean. I washed them specially.”
Le Balai | Der Besen | The Broom
La Cloche | Die Glocke | The Bell
La Couronne | Die Krone | The Crown
Le Sapin | Die Tanne | The Fir Tree
La Clé | Der Schlüssel | The Key
Le Caquelon | Das Caquelon | The Fondue Pot
Le Cor des Alpes | Das Alphorn | The Alphorn
L’Edelweiss | Das Edelweiß | The Edelweiss
Le Chamois | Die Gämse | The Chamois
{1} cœurs | {1} Herzen | {1} hearts
50 secondes de vol | 50 Sekunden Flug | 50 seconds of flight
Atterrissage | Landung | Landing
arrivé | angekommen | landed
en l’air | in der Luft | in the air
Prêt ? | Bereit? | Ready?
Arrivée ! | Geschafft! | Finished!
Aïe ! | Autsch! | Ouch!
Glisse le doigt pour décoller | Wische, um zu starten | Swipe to take off
Trouvée ! | Gefunden! | Found it!
Ce n’est pas celle-là | Das ist es nicht | Not that one
Le bord rougit quand tu approches | Der Rand wird rot, wenn du näher kommst | The rim turns red as you get closer
Mémorisez tout. | Prägt euch alles ein. | Memorise everything.
Le rideau tombe… | Der Vorhang fällt… | The curtain falls…
Un seul objet a changé. Lequel ? | Nur ein Gegenstand ist anders. Welcher? | Just one object has changed. Which one?
C’était celui-ci ! | Der war es! | It was this one!
cherche… | sucht… | searching…
mémorise… | prägt sich alles ein… | memorising…
Boum ! {1} perd {2} points. | Bumm! {1} verliert {2} Punkte. | Boom! {1} loses {2} points.
{1} tient le maléfice. | {1} hat den Fluch. | {1} has the curse.
{1} tient le maléfice | {1} hat den Fluch | {1} has the curse
Le garder rapporte. Jusqu’à quand ? | Behalten bringt Punkte. Wie lange noch? | Holding it pays. For how long?
{1} verse {2} : ça déborde ! | {1} gießt {2}: Es läuft über! | {1} pours {2}: it overflows!
{1} verse {2} | {1} gießt {2} | {1} pours {2}
{1} retire {2} avec la louche | {1} schöpft {2} mit der Kelle heraus | {1} takes {2} out with the ladle
{1} retire {2} | {1} schöpft {2} heraus | {1} takes {2} out
À {1} de verser | {1} ist mit Gießen dran | {1}’s turn to pour
À {1} de verser. | {1} ist mit Gießen dran. | {1}’s turn to pour.
éliminé | ausgeschieden | out
choisit son dé… | wählt den Würfel… | choosing a die…
en jeu | im Spiel | still in
Accusez quelqu’un en secret. | Klagt heimlich jemanden an. | Secretly accuse someone.
Accusé par | Angeklagt von | Accused by
le hasard | vom Zufall | pure chance
La parole est à {1} : défends-toi à voix haute ! | {1} hat das Wort: Verteidige dich laut! | {1} has the floor: defend yourself out loud!
Coupable ou innocent ? Votez. | Schuldig oder unschuldig? Stimmt ab. | Guilty or innocent? Vote.
Coupable ! Deux points pour les accusateurs. | Schuldig! Zwei Punkte für alle, die angeklagt haben. | Guilty! Two points for the accusers.
Innocent ! Trois points pour la défense. | Unschuldig! Drei Punkte für die Verteidigung. | Innocent! Three points for the defense.
a accusé | hat angeklagt | has accused
accusé | angeklagt | accused
a voté | hat abgestimmt | has voted
délibère… | berät… | deliberating…
innocent | unschuldig | innocent
coupable | schuldig | guilty
sans avis | keine Meinung | no opinion
écoute | hört zu | listening
Trouvez | Findet | Find
{1} était là. | {1} war hier. | {1} was here.
pas trouvée | nicht gefunden | not found
trouvée en 1re | als Erste gefunden | found 1st
trouvée en {1}e | als Nr. {1} gefunden | found {1#}
Mémorise tout | Präg dir alles ein | Memorise everything
Lequel a changé ? | Welcher ist anders? | Which one changed?
Boum ! Tu perds tout | Bumm! Du verlierst alles | Boom! You lose everything
Total : {1} | Total: {1} | Total: {1}
Ça commence… | Es geht los… | Here we go…
Reste prêt : il peut arriver chez toi. | Bleib bereit: Er kann bei dir landen. | Stay ready: it may come your way.
Ton bouclier est prêt. | Dein Schild ist bereit. | Your shield is ready.
Ton bouclier est déjà utilisé. | Dein Schild ist schon verbraucht. | Your shield is already used.
C’est toi qui commences ! | Du fängst an! | You go first!
Le maléfice se réveille… | Der Fluch erwacht… | The curse is waking up…
Tu as le maléfice ! | Du hast den Fluch! | You have the curse!
Garde-le pour gagner, ou passe-le avant qu’il explose. | Behalte ihn für Punkte, oder gib ihn weiter, bevor er explodiert. | Hold it to score, or pass it on before it explodes.
vient de te le donner | hat ihn dir gerade gegeben | just gave it to you
Bouclier : le renvoyer | Schild: zurückschicken | Shield: send it back
Dans le caquelon | Im Caquelon | In the pot
Ça déborde ! Tu es éliminé | Es läuft über! Du bist raus | Overflow! You are out
Tu es éliminé | Du bist raus | You are out
{1} a fait déborder ! | Bei {1} ist es übergelaufen! | {1} made it overflow!
Tu restes en jeu. | Du bleibst im Spiel. | You are still in.
Tu verses {1} | Du gießt {1} | You pour {1}
Tu retires {1} | Du schöpfst {1} heraus | You take {1} out
À toi de verser ! | Du bist mit Gießen dran! | Your turn to pour!
sans risque | ohne Risiko | no risk
risque {1} % | Risiko {1} % | {1}% risk
Louche : retirer 4 | Kelle: 4 herausschöpfen | Ladle: take 4 out
Ta louche est déjà utilisée. | Deine Kelle ist schon verbraucht. | Your ladle is already used.
Accuse en secret. Personne ne saura avant le procès. | Klage heimlich an. Niemand erfährt es vor dem Prozess. | Accuse in secret. Nobody will know before the trial.
Tu accuses {1}. On attend les autres… | Du klagst {1} an. Warten auf die anderen… | You accuse {1}. Waiting for the others…
On t’accuse ! Défends-toi à voix haute | Du bist angeklagt! Verteidige dich laut | You stand accused! Defend yourself out loud
Un alibi, une excuse, une contre-attaque… Tout est permis. | Ein Alibi, eine Ausrede, ein Gegenangriff… Alles ist erlaubt. | An alibi, an excuse, a counter-attack… Anything goes.
J’ai fini de parler | Ich bin fertig | I rest my case
Écoute la défense de {1}. | Hör dir die Verteidigung von {1} an. | Listen to {1}’s defense.
Les jurés délibèrent. Fais ton plus beau sourire. | Die Jury berät. Lächle so schön du kannst. | The jury is deliberating. Give them your best smile.
{1}, c’est… | {1} ist… | {1} is…
Coupable | Schuldig | Guilty
Innocent | Unschuldig | Innocent
Coupable ! | Schuldig! | Guilty!
Innocent ! | Unschuldig! | Innocent!
A voté ! On attend les autres jurés… | Abgestimmt! Warten auf den Rest der Jury… | Voted! Waiting for the other jurors…
Pas trouvée | Nicht gefunden | Not found
Trouvée en {1}e | Als Nr. {1} gefunden | Found {1#}
Trouvée en premier ! | Als Erstes gefunden! | Found it first!
Les autres cherchent encore. Ne dis rien ! | Die anderen suchen noch. Verrate nichts! | The others are still searching. Don’t say a word!
Ton téléphone devient ton balai. Glisse le doigt à gauche ou à droite pour changer de couloir. | Dein Handy wird zum Besen. Wische nach links oder rechts, um die Bahn zu wechseln. | Your phone becomes your broom. Swipe left or right to change lanes.
Glisse vers le haut pour monter, vers le bas pour descendre. Chaque cerceau vaut 10 points. | Wische nach oben, um zu steigen, nach unten, um zu sinken. Jeder Ring zählt 10 Punkte. | Swipe up to climb, down to dive. Each hoop is worth 10 points.
Contourne les tours, plonge sous les murs gris, passe par-dessus les murs bruns. | Weich den Türmen aus, tauch unter den grauen Mauern durch, flieg über die braunen. | Go around the towers, dive under the grey walls, fly over the brown ones.
Chaque choc coûte un cœur. Au troisième, c’est la chute. Et tout va de plus en plus vite. | Jeder Zusammenstoß kostet ein Herz. Beim dritten stürzt du ab. Und alles wird immer schneller. | Each crash costs a heart. The third one brings you down. And everything keeps getting faster.
Quelques secondes pour mémoriser l’étagère : les formes et les couleurs. | Ein paar Sekunden, um dir das Regal einzuprägen: Formen und Farben. | A few seconds to memorise the shelf: shapes and colours.
Le rideau tombe. Derrière, un objet se transforme. | Der Vorhang fällt. Dahinter verwandelt sich ein Gegenstand. | The curtain falls. Behind it, one object transforms.
Un seul a changé de forme ou de couleur. Touche-le sur ton téléphone. Tu n’as qu’un essai. | Nur einer hat Form oder Farbe geändert. Tippe ihn auf deinem Handy an. Du hast nur einen Versuch. | Just one has changed shape or colour. Tap it on your phone. You only get one try.
Le chapeau vert est devenu jaune. Deux points, et trois pour la plus rapide. | Der grüne Hut ist gelb geworden. Zwei Punkte, und drei für das schnellste Haus. | The green hat turned yellow. Two points, and three for the fastest house.
Quelqu’un reçoit le maléfice. Tant qu’il le garde, il gagne des points. | Jemand bekommt den Fluch. Solange man ihn behält, gibt es Punkte. | Someone gets the curse. As long as they hold it, they score points.
Sur ton téléphone, choisis à qui le passer. Impossible de le rendre à qui te l’a donné. | Wähle auf deinem Handy, wer ihn bekommt. Zurückgeben ist nicht erlaubt. | On your phone, choose who gets it next. You can’t give it back to whoever gave it to you.
Une seule fois, ton bouclier le renvoie quand même. Garde-le pour le bon moment. | Ein einziges Mal schickt dein Schild ihn trotzdem zurück. Heb ihn für den richtigen Moment auf. | Just once, your shield sends it back anyway. Save it for the right moment.
Il explose sans prévenir. Celui qui le tient perd ses points de la manche. | Er explodiert ohne Vorwarnung. Wer ihn hat, verliert die Punkte der Runde. | It explodes without warning. Whoever holds it loses their points for the round.
Un seul caquelon pour tout le monde, et une limite à ne pas dépasser. | Ein einziges Caquelon für alle, und eine Grenze, die niemand überschreiten darf. | One fondue pot for everyone, and a limit you must not go over.
À ton tour, choisis un dé : 1 à 4, 1 à 6 ou 1 à 8. Il se verse dans le caquelon. | Wenn du dran bist, wähle einen Würfel: 1 bis 4, 1 bis 6 oder 1 bis 8. So viel kommt ins Caquelon. | On your turn, choose a die: 1 to 4, 1 to 6 or 1 to 8. That much goes into the pot.
Trop risqué ? Ta louche en retire 4. Elle ne sert qu’une fois. | Zu riskant? Deine Kelle schöpft 4 heraus. Das geht nur einmal. | Too risky? Your ladle takes 4 out. It only works once.
Qui fait déborder est éliminé. On recommence jusqu’à ce qu’il ne reste qu’une maison. | Wer es zum Überlaufen bringt, scheidet aus. Es geht weiter, bis nur ein Haus übrig ist. | Whoever makes it overflow is out. We go again until only one house is left.
Une question tombe. Sur ton téléphone, accuse quelqu’un en secret. | Eine Frage erscheint. Klage auf deinem Handy heimlich jemanden an. | A question comes up. On your phone, secretly accuse someone.
La maison la plus accusée a 25 secondes pour se défendre à voix haute. | Das meistbeschuldigte Haus hat 25 Sekunden, um sich laut zu verteidigen. | The most accused house has 25 seconds to defend itself out loud.
Les autres votent : coupable ou innocent ? | Die anderen stimmen ab: schuldig oder unschuldig? | The others vote: guilty or innocent?
Innocente, elle marque 3 points. Coupable, ses accusateurs en marquent 2 chacun. | Unschuldig: 3 Punkte für das Haus. Schuldig: je 2 Punkte für alle, die es angeklagt haben. | Innocent: the house scores 3 points. Guilty: its accusers score 2 each.
La télé montre une constellation. Retiens bien sa forme. | Der Fernseher zeigt ein Sternbild. Merk dir seine Form gut. | The TV shows a constellation. Remember its shape.
Sur ton téléphone, tu regardes dans une lunette. Glisse le doigt : elle bouge lentement. | Auf deinem Handy schaust du durch ein Fernrohr. Zieh mit dem Finger: Es bewegt sich langsam. | On your phone, you look through a telescope. Drag your finger: it moves slowly.
Place la constellation au centre et garde-la une seconde. Attention, d’autres lui ressemblent. | Bring das Sternbild in die Mitte und halte es dort eine Sekunde. Achtung, andere sehen ihm ähnlich. | Bring the constellation to the centre and hold it there for a second. Careful, others look like it.
La première maison marque 4 points. Trois manches, et le ciel change à chaque fois. | Das erste Haus bekommt 4 Punkte. Drei Runden, und der Himmel ändert sich jedes Mal. | The first house scores 4 points. Three rounds, and the sky changes every time.
Quatre cerceaux sur quatre : le ciel est à toi ! | Vier von vier Ringen: Der Himmel gehört dir! | Four hoops out of four: the sky is yours!
{1} cerceau(x) sur 4. Glisse un peu avant d’arriver dessus. | {1} von 4 Ringen. Wische kurz bevor du sie erreichst. | {1} of 4 hoops. Swipe a little before you reach them.
Mémorise ces quatre objets. | Präg dir diese vier Gegenstände ein. | Memorise these four objects.
Un objet a changé. Touche-le ! | Ein Gegenstand ist anders. Tippe ihn an! | One object has changed. Tap it!
Oui ! La cloche jaune est devenue violette. | Ja! Die gelbe Glocke ist violett geworden. | Yes! The yellow bell turned purple.
Non, c’était la cloche : elle était jaune. | Nein, es war die Glocke: Sie war gelb. | No, it was the bell: it used to be yellow.
C’est mémorisé | Hab ich mir gemerkt | Got it memorised
Tu gardes {1} point(s). Tu pouvais oser un peu plus. | Du behältst {1} {1|Punkt|Punkte}. Du hättest etwas mehr wagen können. | You keep {1} {1|point|points}. You could have dared a little more.
Tu gardes {1} point(s). Quel courage ! | Du behältst {1} {1|Punkt|Punkte}. Wie mutig! | You keep {1} {1|point|points}. How brave!
Boum ! Il a explosé dans tes mains : zéro point. | Bumm! Er ist in deinen Händen explodiert: null Punkte. | Boom! It blew up in your hands: zero points.
Un point par seconde. Tu le gardes encore ? | Ein Punkt pro Sekunde. Behältst du ihn noch? | One point per second. Still holding on?
Le passer à quelqu’un | An jemanden weitergeben | Pass it to someone
Touche le bouton pour recevoir le maléfice. | Tippe auf den Knopf, um den Fluch zu bekommen. | Tap the button to receive the curse.
Le prendre | Nehmen | Take it
Il reste 6 avant le bord. Quel dé oses-tu ? | Noch 6 bis zum Rand. Welchen Würfel wagst du? | 6 left before the brim. Which die do you dare?
Tu verses {1} : ça déborde ! Tu serais éliminé. | Du gießt {1}: Es läuft über! Du wärst raus. | You pour {1}: it overflows! You would be out.
Tu verses {1}. Aux autres de jouer… puis encore à toi. | Du gießt {1}. Jetzt sind die anderen dran… und dann wieder du. | You pour {1}. The others play… then it’s you again.
Qui a renversé l’encre dans la bibliothèque ? | Wer hat in der Bibliothek die Tinte verschüttet? | Who spilled the ink in the library?
Accuse quelqu’un. | Klage jemanden an. | Accuse someone.
Le fantôme | Das Gespenst | The ghost
La chouette | Die Eule | The owl
Coupable : si tu l’avais accusé, tu gagnes 2 points. Innocent : c’est la défense qui en marque 3. | Schuldig: Hast du ihn angeklagt, bekommst du 2 Punkte. Unschuldig: Die Verteidigung bekommt 3. | Guilty: if you had accused them, you score 2 points. Innocent: the defense scores 3.
« Je traverse les encriers, moi. Je ne les renverse pas. » | «Ich schwebe durch Tintenfässer. Ich werfe sie nicht um.» | “I pass through inkwells. I don’t knock them over.”
« Hou. » | «Huhu.» | “Hoot.”
Voilà sa défense. À toi de juger. | Das ist die Verteidigung. Jetzt urteilst du. | That’s the defense. Now you be the judge.
Trouvée ! En jeu, le ciel est bien plus grand. | Gefunden! Im Spiel ist der Himmel viel größer. | Found it! In the game, the sky is much bigger.
Trouve la cloche : elle est en bas à droite. | Finde die Glocke: Sie ist unten rechts. | Find the bell: it is at the bottom right.
`.trim().split('\n').filter(Boolean).map(l => l.split(' | '));
  // Objets de l'étagère : forme et couleur, combinées
  const FORMES = 'Fiole Flasche Flask|Livre Buch Book|Clé Schlüssel Key|Bougie Kerze Candle|Chapeau Hut Hat|Cloche Glocke Bell|Champignon Pilz Mushroom|Couronne Krone Crown|Lanterne Laterne Lantern|Tasse Tasse Cup|Sablier Sanduhr Hourglass|Boule_de_cristal Kristallkugel Crystal_ball', TEINTES = 'rouge rot red|jaune gelb yellow|vert grün green|bleu blau blue|violet violett purple', lit = t => t.split('|').map(l => l.split(' ').map(x => x.replace(/_/g, ' ')));
  lit(FORMES).forEach(f => lit(TEINTES).forEach(t => TEXTES.push(f.map((x, i) => `${x}, ${t[i]}`))));

  const IDX = { fr: 0, de: 1, en: 2 }, NOMS = { fr: 'Français', de: 'Deutsch', en: 'English' }, exact = new Map(), motifs = [];
  const echappe = s => s.replace(/[.*+?^${'$'}()|[\]\\]/g, '\\$&');
  TEXTES.forEach(l => {
    if (!/\{\d\}|\((s|x)\)/.test(l[0])) return exact.set(l[0], l); const ordre = [];
    const re = l[0].split(/(\{\d\}|\((?:s|x)\))/).map(x => { let m; if ((m = /^\{(\d)\}$/.exec(x))) { ordre.push(+m[1]); return '(.+?)'; } if ((m = /^\((s|x)\)$/.exec(x))) return m[1] + '?'; return echappe(x); }).join('');
    motifs.push({ re: new RegExp('^' + re + '$', 's'), ordre, l, poids: l[0].replace(/\{\d\}/g, '').length });
  });
  motifs.sort((a, b) => b.poids - a.poids);

  let langue = 'fr', choisie = false; try { const g = localStorage.getItem('coupe_langue'); if (IDX[g] != null) { langue = g; choisie = true; } } catch {}
  let memo = new Map(); const rate = new Set(); // rate : textes sans traduction, pour les essais automatiques
  const th = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const remplit = (s, v) => s.replace(/\{(\d)(#|\|([^|}]*)\|([^}]*))?\}/g, (_, i, o, un, pl) => o === '#' ? th(+v[i]) : o ? (+v[i] === 1 ? un : pl) : v[i]).replace(/(\d+)( \D+?)\((s|e)\)/, (_, n, m, f) => n + m + (+n === 1 ? '' : f));
  function coeur(s) {
    const i = IDX[langue], e = exact.get(s); if (e) return e[i]; let m;
    if ((m = /^(\d+)(er|e)$/.exec(s))) return langue === 'de' ? m[1] + '.' : th(+m[1]);
    if ((m = /^(\d+) h(?: (\d\d))?$/.exec(s))) return langue === 'de' ? `${m[1]}${m[2] ? '.' + m[2] : ''} Uhr` : `${m[1] % 12 || 12}${m[2] ? ':' + m[2] : ''} ${m[1] < 12 ? 'am' : 'pm'}`;
    for (const p of motifs) if ((m = p.re.exec(s))) { const v = []; p.ordre.forEach((n, k) => { v[n] = tr(m[k + 1], true); }); return remplit(p.l[i], v); }
    if ((m = /^(\d+), (.+)$/.exec(s))) return `${m[1]}, ${tr(m[2], true)}`; if ((m = /^([\d\s]+) (\S+)$/.exec(s))) { const u = exact.get(m[2]); if (u) return `${m[1]} ${u[i]}`; }
    if (s.includes(' · ')) return s.split(' · ').map(x => tr(x, true)).join(' · ');
    if (/^(le )?\d+ \(/.test(s)) return s.replace(/\ble (?=\d+ \()/g, langue === 'de' ? 'die ' : 'the ');
    if (/^[^,.]+ et [^,.]+$/.test(s)) { const u = s.split(' et ').map(x => [x, tr(x, true)]); return u.some(([x, y]) => x === y && / /.test(x)) ? null : u.map(x => x[1]).join(langue === 'de' ? ' und ' : ' and '); }
    return null;
  }
  // Traduit un texte sans balise. Les espaces du début et de la fin sont gardés.
  function tr(t, morceau) {
    if (langue === 'fr' || !/\p{L}/u.test(t)) return t; let r = memo.get(t); if (r !== undefined) return r; const m = /^(\s*)(.*?)(\s*)$/s.exec(t), c = m[2].replace(/\u00a0/g, ' '), x = coeur(c);
    if (x === null && !morceau) rate.add(c); r = x === null ? t : m[1] + x + m[3]; if (memo.size > 4000) memo.clear(); memo.set(t, r); return r;
  }

  /* ---------- La page : tout texte ajouté est traduit avant d'être affiché ---------- */
  const srcT = new WeakMap(), srcA = new WeakMap(), ATTR = ['title', 'aria-label', 'placeholder', 'alt'];
  function noeud(n, force) {
    if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode?.nodeName)) return; let o = srcT.get(n); if (!o || o.mis !== n.data) o = { fr: n.data, mis: n.data }; else if (!force) return;
    if (n.parentElement?.closest('[translate=no]')) return; let x = tr(o.fr); if (langue !== 'fr' && /^[VDR]$/.test(o.fr) && n.parentElement?.closest('.c21')) x = { V: 'BJ', D: 'DQ', R: 'KK' }[o.fr][langue === 'de' ? 0 : 1]; if (langue !== 'fr' && n.parentNode?.nodeName === 'SUP' && /^(er|e)$/.test(o.fr)) x = langue === 'de' ? '.' : th(+n.parentNode.previousSibling?.data || 1).replace(/\d+/, '');
    o.mis = x; srcT.set(n, o); if (n.data !== x) n.data = x;
  }
  function attributs(e, force) {
    for (const a of ATTR) { const v = e.getAttribute(a); if (!v) continue; let t = srcA.get(e); if (!t) srcA.set(e, t = {}); if (!t[a] || t[a].mis !== v) t[a] = { fr: v }; else if (!force) continue; const x = tr(t[a].fr); t[a].mis = x; if (x !== v) e.setAttribute(a, x); }
  }
  function arbre(r, force) { if (r.nodeType === 3) return noeud(r, force); if (r.nodeType !== 1) return; attributs(r, force); const w = document.createTreeWalker(r, 5); let n; while ((n = w.nextNode())) n.nodeType === 3 ? noeud(n, force) : attributs(n, force); }
  new MutationObserver(l => { if (langue === 'fr') return; for (const m of l) { if (m.type === 'childList') m.addedNodes.forEach(n => arbre(n)); else if (m.type === 'characterData') noeud(m.target); else attributs(m.target); } }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });

  const suivent = [];
  function applique(l) { langue = l; memo = new Map(); document.documentElement.lang = l; document.title = tr('La Coupe du Hörnli'); arbre(document.body, true); boutons(); suivent.forEach(f => f()); }
  const boutons = () => document.querySelectorAll('[data-langue]').forEach(b => b.setAttribute('aria-pressed', b.dataset.langue === langue));
  const choix = () => `<div class="langues" role="group" aria-label="Langue">${Object.entries(NOMS).map(([k, n]) => `<button type="button" data-langue="${k}" lang="${k}" aria-pressed="${k === langue}">${n}</button>`).join('')}</div>`;
  addEventListener('click', e => { const b = e.target.closest?.('[data-langue]'); if (!b) return; choisie = true; try { localStorage.setItem('coupe_langue', b.dataset.langue); } catch {} applique(b.dataset.langue); });
  return {
    tr, choix, rate, NOMS, get l() { return langue; }, change(f) { suivent.push(f); },
    debut() { document.querySelectorAll('.choixLangue').forEach(e => { e.innerHTML = choix(); }); applique(langue); },
    // Un téléphone prend la langue de la télé, sauf si son propriétaire en a choisi une
    propose(l) { if (!choisie && IDX[l] != null && l !== langue) applique(l); }
  };
})();
