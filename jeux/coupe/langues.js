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
point | Punkt | point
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
Barryland, Zurichatt, Pescolupi, Schmitelingrrr. Quatre maisons, un château réveillé, et quelques heures avant l’aube. | Barryland, Zurichatt, Pescolupi, Schmitelingrrr. Vier Häuser, ein waches Schloss und ein paar Stunden bis zum Morgengrauen. | Barryland, Zurichatt, Pescolupi, Schmitelingrrr. Four houses, a castle wide awake, and a few hours until dawn.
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
Chacun pour soi, à voix haute | Alle gegen alle, laut gesprochen | Every house for itself, out loud
La constellation perdue | Das verlorene Sternbild | The Lost Constellation
« Doucement. Cette lunette pèse deux cents kilos, et le ciel n’est pas pressé. » | «Langsam. Dieses Fernrohr wiegt zweihundert Kilo, und der Himmel hat keine Eile.» | “Gently. This telescope weighs two hundred kilos, and the sky is in no hurry.”
La télé montre une constellation. Elle se cache quelque part dans le ciel. | Der Fernseher zeigt ein Sternbild. Es versteckt sich irgendwo am Himmel. | The TV shows a constellation. It is hiding somewhere in the sky.
Glisse le doigt pour déplacer la lunette. Elle est lourde et lente. | Zieh mit dem Finger, um das Fernrohr zu bewegen. Es ist schwer und langsam. | Drag your finger to move the telescope. It is heavy and slow.
Garde la constellation au centre. La première maison marque 4 points, puis 3, 2 et 1. | Halte das Sternbild in der Mitte. Das erste Haus bekommt 4 Punkte, dann 3, 2 und 1. | Keep the constellation in the centre. The first house scores 4 points, then 3, 2 and 1.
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
La parole est à {1} : défends-toi à voix haute ! | {1} hat das Wort: Verteidige dich laut! | {1} has the floor: defend yourself out loud!
coupable | schuldig | guilty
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
Écoute la défense de {1}. | Hör dir die Verteidigung von {1} an. | Listen to {1}’s defense.
{1}, c’est… | {1} ist… | {1} is…
Coupable | Schuldig | Guilty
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
Le fantôme | Das Gespenst | The ghost
Trouvée ! En jeu, le ciel est bien plus grand. | Gefunden! Im Spiel ist der Himmel viel größer. | Found it! In the game, the sky is much bigger.
Trouve la cloche : elle est en bas à droite. | Finde die Glocke: Sie ist unten rechts. | Find the bell: it is at the bottom right.

Soins aux créatures magiques | Pflege magischer Geschöpfe | Care of Magical Creatures
Cours de soins aux créatures. Arrête-toi : plus de fondue, et une Ricola offerte. | Unterricht in Geschöpfpflege. Bleib stehen: kein Fondue mehr, und ein Ricola gratis. | Creature care class. Stop here: no more fondue, and a free Ricola.
Deux contre deux | Zwei gegen zwei | Two against two
Deux contre deux, en silence | Zwei gegen zwei, ohne Worte | Two against two, in silence
Chacun pour soi, en mimant | Alle gegen alle, mit Pantomime | Every house for itself, miming
Chacun pour soi, en dessinant | Alle gegen alle, mit Zeichnen | Every house for itself, drawing
Le placard de Dufaux | Dufaux’ Vorratsschrank | Dufaux’s Cupboard
« Trois bocaux, huit mains. Je connais la suite, et j’ai déjà sorti le balai. » | „Drei Gläser, acht Hände. Ich weiß, wie das endet, und habe den Besen schon geholt.“ | “Three jars, eight hands. I know how this ends, and I’ve already got the broom out.”
Trois bocaux sur l’étagère. Choisis-en un en secret. | Drei Gläser stehen im Regal. Wähle heimlich eines. | Three jars on the shelf. Secretly choose one.
Tu es seul dessus : il est à toi, avec ses points. | Nur du willst es: Es gehört dir, samt Punkten. | Only you want it: it’s yours, with its points.
Vous êtes plusieurs : il se casse, et personne ne marque. La dernière étagère compte double. | Mehrere wollen es: Es zerbricht, und niemand punktet. Das letzte Regal zählt doppelt. | Several of you want it: it breaks, and nobody scores. The last shelf counts double.
L’ombre captive | Der gefangene Schatten | The Captive Shadow
« Une ombre s’est échappée. Elle ne fait pas de bruit, mais elle laisse toujours une trace. » | „Ein Schatten ist entwischt. Er macht keinen Lärm, aber er hinterlässt immer eine Spur.“ | “A shadow has escaped. It makes no noise, but it always leaves a trace.”
Une équipe guide l’ombre en secret, l’autre la poursuit avec deux lanternes. | Ein Team lenkt heimlich den Schatten, das andere jagt ihn mit zwei Laternen. | One team secretly guides the shadow, the other chases it with two lanterns.
À chaque pas, la télé montre si l’ombre a pris un couloir, un escalier ou un passage secret. Elle seule peut prendre les passages. | Bei jedem Schritt zeigt der Fernseher, ob der Schatten einen Gang, eine Treppe oder einen Geheimgang genommen hat. Nur er kann durch die Geheimgänge. | At each step, the TV shows whether the shadow took a corridor, a staircase or a secret passage. Only the shadow can use the passages.
Puis on échange les rôles. L’ombre qui tient le plus longtemps gagne. | Dann werden die Rollen getauscht. Der Schatten, der am längsten durchhält, gewinnt. | Then the roles are swapped. The shadow that lasts longest wins.
La bête muette | Das stumme Tier | The Silent Beast
« Une bête ne ment jamais. Elle exagère, parfois. Souvent. Bon, presque toujours. » | „Ein Tier lügt nie. Es übertreibt, manchmal. Oft. Na gut, fast immer.“ | “A beast never lies. It exaggerates, sometimes. Often. Fine, nearly always.”
La télé décrit une situation. Ton téléphone te donne en secret une intensité, de 1 à 5. | Der Fernseher beschreibt eine Situation. Dein Handy gibt dir heimlich eine Stärke von 1 bis 5. | The TV describes a situation. Your phone secretly gives you an intensity, from 1 to 5.
Chacun mime à son tour la réaction de sa créature, sans dire son chiffre. | Alle spielen der Reihe nach die Reaktion ihres Geschöpfs vor, ohne die Zahl zu verraten. | Take turns miming your creature’s reaction, without saying your number.
Range ensuite les autres, de la réaction la plus calme à la plus forte. Bien mimer rapporte aussi. | Ordne dann die anderen, von der ruhigsten bis zur stärksten Reaktion. Auch gutes Vorspielen bringt Punkte. | Then rank the others, from the calmest reaction to the strongest. Good miming earns points too.
Avis de recherche | Steckbrief | Wanted
« Quatre créatures en fuite, quatre témoins, et pas un seul qui ait vu la même chose. » | „Vier Geschöpfe auf der Flucht, vier Aussagen, und keine zwei stimmen überein.“ | “Four creatures on the run, four witnesses, and no two saw the same thing.”
Un témoin décrit une créature, rien que pour toi. Dessine son portrait-robot. | Jemand beschreibt nur dir ein Geschöpf. Zeichne das Phantombild. | A witness describes a creature, just for you. Draw the police sketch.
Chaque portrait passe à la télé. Retrouve le vrai témoignage parmi quatre. | Jedes Bild kommt auf den Fernseher. Finde unter vier Aussagen die richtige. | Each portrait appears on the TV. Find the true statement among four.
Bonne réponse : 2 points. Et 1 point pour l’artiste à chaque fois qu’on le comprend. | Richtige Antwort: 2 Punkte. Und 1 Punkt fürs Zeichnen, jedes Mal, wenn jemand das Bild versteht. | Right answer: 2 points. And 1 point for the artist each time someone understands the drawing.
Le grand caquelon | Das große Caquelon | The Great Fondue Pot
« Deux cuisiniers, un caquelon, et pas un mot. C’est ainsi que naissent les grandes fondues. Et les grands divorces. » | „Zwei am Herd, ein Caquelon und kein Wort. So entstehen große Fondues. Und große Scheidungen.“ | “Two cooks, one pot, and not a word. That’s how great fondues are born. And great divorces.”
La télé affiche une recette. Tu as six ingrédients : gardes-en un, le reste passe à ton partenaire. | Der Fernseher zeigt ein Rezept. Du hast sechs Zutaten: Behalte eine, der Rest geht an dein Teammitglied. | The TV shows a recipe. You have six ingredients: keep one, the rest goes to your partner.
Après trois passages, les six ingrédients gardés à deux vont dans le caquelon. Les restes vont à la chèvre. | Nach drei Runden kommen die sechs Zutaten, die ihr zu zweit behalten habt, ins Caquelon. Die Reste bekommt die Ziege. | After three passes, the six ingredients the two of you kept go into the pot. The goat gets the leftovers.
Chaque ligne de la recette réussie vaut 2 points, et la recette entière 3 de plus. Interdit de parler ! | Jede erfüllte Zeile des Rezepts bringt 2 Punkte, das ganze Rezept 3 mehr. Reden verboten! | Each line of the recipe you meet is worth 2 points, and the whole recipe 3 more. No talking!
Racine banale | Gewöhnliche Wurzel | Ordinary root
Bave d’escargot | Schneckenschleim | Snail slime
Plume de corbeau | Rabenfeder | Raven feather
Écaille de salamandre | Salamanderschuppe | Salamander scale
Larme de dragon | Drachenträne | Dragon tear
Tour nord | Nordturm | North Tower
Serre | Gewächshaus | Greenhouse
Dortoir | Schlafsaal | Dormitory
Hall | Eingangshalle | Hall
Cachots | Kerker | Dungeons
Cour | Hof | Courtyard
Trophées | Trophäen | Trophies
Cave à fromage | Käsekeller | Cheese cellar
un couloir | einen Gang | a corridor
un escalier | eine Treppe | a staircase
un passage secret | einen Geheimgang | a secret passage
couloir | Gang | corridor
escalier | Treppe | stairs
passage secret | Geheimgang | secret passage
vue | sichtbar | seen
Équipe du Soleil | Team Sonne | Team Sun
Équipe de la Lune | Team Mond | Team Moon
☀ {1} | ☀ {1} | ☀ {1}
☾ {1} | ☾ {1} | ☾ {1}
Colère | Wut | Anger
Elle s’en fiche | Ist ihm egal | It couldn’t care less
Elle brûle la maison | Es brennt das Haus ab | It burns the house down
Ta créature découvre un chat dans son panier. | Dein Geschöpf findet eine Katze in seinem Körbchen. | Your creature finds a cat in its basket.
Quelqu’un a fini la fondue de ta créature. | Jemand hat das Fondue deines Geschöpfs aufgegessen. | Someone finished your creature’s fondue.
Un élève marche sur la queue de ta créature. | Jemand tritt deinem Geschöpf auf den Schwanz. | Someone steps on your creature’s tail.
Elle hausse un sourcil et se rendort. | Es hebt eine Augenbraue und schläft wieder ein. | It raises an eyebrow and goes back to sleep.
Elle soupire très fort. | Es seufzt sehr laut. | It sighs very loudly.
Elle tape de la patte et grogne. | Es stampft mit der Pfote und knurrt. | It stamps its paw and growls.
Elle renverse sa gamelle et montre les dents. | Es wirft seinen Napf um und zeigt die Zähne. | It knocks over its bowl and bares its teeth.
Elle hurle, crache du feu et mord la table. | Es brüllt, spuckt Feuer und beißt in den Tisch. | It howls, breathes fire and bites the table.
Peur | Angst | Fear
Même pas peur | Gar keine Angst | Not scared at all
Elle s’évanouit | Es fällt in Ohnmacht | It faints
Un fantôme sort de l’armoire. | Ein Gespenst kommt aus dem Schrank. | A ghost comes out of the wardrobe.
Ta créature voit son reflet pour la première fois. | Dein Geschöpf sieht zum ersten Mal sein Spiegelbild. | Your creature sees its reflection for the first time.
C’est l’heure du vétérinaire. | Es ist Zeit für den Tierarztbesuch. | It’s time to see the vet.
Elle bâille. | Es gähnt. | It yawns.
Elle cligne des yeux, un peu méfiante. | Es blinzelt, ein wenig misstrauisch. | It blinks, a little wary.
Elle recule et se cache derrière ses pattes. | Es weicht zurück und versteckt sich hinter seinen Pfoten. | It backs away and hides behind its paws.
Elle tremble de partout et claque des dents. | Es zittert am ganzen Körper und klappert mit den Zähnen. | It shakes all over and its teeth chatter.
Elle pousse un cri et tombe raide. | Es stößt einen Schrei aus und kippt steif um. | It screams and falls over stiff.
Joie | Freude | Joy
Mouais | Na ja | Meh
Elle explose de bonheur | Es platzt vor Glück | It bursts with happiness
Tu rentres après une longue journée. | Du kommst nach einem langen Tag nach Hause. | You come home after a long day.
Il neige pour la première fois. | Es schneit zum ersten Mal. | It’s snowing for the first time.
On offre un bâton à ta créature. | Dein Geschöpf bekommt einen Stock geschenkt. | Your creature is given a stick.
Elle remue une oreille. | Es wackelt mit einem Ohr. | It wiggles one ear.
Elle sourit poliment. | Es lächelt höflich. | It smiles politely.
Elle frétille et tape des pattes. | Es zappelt und klatscht in die Pfoten. | It wriggles and claps its paws.
Elle saute partout en chantant. | Es hüpft singend herum. | It jumps around singing.
Elle court en rond, pleure de joie et embrasse le mur. | Es rennt im Kreis, weint vor Freude und küsst die Wand. | It runs in circles, weeps with joy and kisses the wall.
Tristesse | Traurigkeit | Sadness
Elle a déjà oublié | Schon vergessen | Already forgotten
C’est la fin du monde | Die Welt geht unter | It’s the end of the world
Son jouet préféré est cassé. | Sein Lieblingsspielzeug ist kaputt. | Its favourite toy is broken.
Tu pars en vacances sans ta créature. | Du fährst ohne dein Geschöpf in die Ferien. | You go on holiday without your creature.
Le dernier biscuit est tombé dans le lac. | Der letzte Keks ist in den See gefallen. | The last biscuit fell into the lake.
Elle regarde ailleurs. | Es schaut weg. | It looks away.
Elle fait une petite moue. | Es zieht einen kleinen Schmollmund. | It pouts a little.
Elle renifle et baisse la tête. | Es schnieft und lässt den Kopf hängen. | It sniffles and hangs its head.
Elle pleure dans ses pattes. | Es weint in seine Pfoten. | It cries into its paws.
Elle se roule par terre en sanglotant. | Es wälzt sich schluchzend am Boden. | It rolls on the floor, sobbing.
Jalousie | Eifersucht | Jealousy
Tant mieux pour eux | Schön für die anderen | Good for them
Elle fait sa valise | Es packt seinen Koffer | It packs its suitcase
Tu caresses le chien du voisin. | Du streichelst den Hund von nebenan. | You pet the neighbours’ dog.
Une autre créature gagne le concours de beauté. | Ein anderes Geschöpf gewinnt den Schönheitswettbewerb. | Another creature wins the beauty contest.
Ton balai reçoit plus de câlins que ta créature. | Dein Besen bekommt mehr Streicheleinheiten als dein Geschöpf. | Your broom gets more cuddles than your creature.
Elle applaudit gentiment. | Es applaudiert freundlich. | It claps kindly.
Elle regarde du coin de l’œil. | Es schaut aus dem Augenwinkel. | It watches out of the corner of its eye.
Elle croise les pattes et tourne le dos. | Es verschränkt die Pfoten und dreht dir den Rücken zu. | It folds its paws and turns its back.
Elle se glisse au milieu et pousse tout le monde. | Es drängt sich dazwischen und schubst alle weg. | It squeezes into the middle and pushes everyone.
Elle jette tes affaires par la fenêtre. | Es wirft deine Sachen aus dem Fenster. | It throws your things out of the window.
Dégoût | Ekel | Disgust
Elle en reprend | Es nimmt noch mehr | It has seconds
Elle quitte le pays | Es verlässt das Land | It leaves the country
On sert à ta créature une soupe aux chaussettes. | Dein Geschöpf bekommt Sockensuppe serviert. | Your creature is served sock soup.
Ta créature trouve un fromage oublié sous le lit. | Dein Geschöpf findet einen vergessenen Käse unter dem Bett. | Your creature finds a forgotten cheese under the bed.
Un gobelin fait un bisou à ta créature. | Ein Kobold gibt deinem Geschöpf einen Kuss. | A goblin gives your creature a kiss.
Elle se lèche les babines. | Es leckt sich das Maul. | It licks its chops.
Elle renifle deux fois. | Es schnuppert zweimal. | It sniffs twice.
Elle plisse le nez et recule. | Es rümpft die Nase und weicht zurück. | It wrinkles its nose and backs away.
Elle tire la langue et se bouche le nez. | Es streckt die Zunge heraus und hält sich die Nase zu. | It sticks out its tongue and holds its nose.
Elle se frotte la langue avec un tapis. | Es schrubbt sich die Zunge mit einem Teppich. | It scrubs its tongue with a rug.
Fierté | Stolz | Pride
Ce n’était rien | War doch nichts | It was nothing
Elle veut sa statue | Es will eine Statue | It wants a statue
Ta créature a attrapé sa propre queue. | Dein Geschöpf hat seinen eigenen Schwanz gefangen. | Your creature caught its own tail.
Ta créature a gagné un caillou à la tombola. | Dein Geschöpf hat bei der Tombola einen Kieselstein gewonnen. | Your creature won a pebble in the raffle.
Ta créature a réussi à ouvrir une porte. | Dein Geschöpf hat es geschafft, eine Tür zu öffnen. | Your creature managed to open a door.
Elle hausse les épaules. | Es zuckt mit den Schultern. | It shrugs.
Elle relève un peu le menton. | Es hebt ein wenig das Kinn. | It lifts its chin a little.
Elle bombe le torse. | Es streckt die Brust heraus. | It puffs out its chest.
Elle salue la foule des deux pattes. | Es winkt der Menge mit beiden Pfoten. | It waves to the crowd with both paws.
Elle défile, envoie des baisers et signe des autographes. | Es stolziert umher, wirft Küsse und gibt Autogramme. | It parades around, blows kisses and signs autographs.
Coup de foudre | Liebe auf den ersten Blick | Love at first sight
Bonjour, bonsoir | Hallo und tschüss | Hello, goodbye
Elle l’épouse ce soir | Heute Abend wird geheiratet | Wedding tonight
Ta créature croise la licorne du professeur Gisler. | Dein Geschöpf begegnet Professor Gislers Einhorn. | Your creature meets Professor Gisler’s unicorn.
Ta créature goûte sa première raclette. | Dein Geschöpf probiert sein erstes Raclette. | Your creature tastes its first raclette.
Le facteur gratte la tête de ta créature. | Bei der Postzustellung wird dein Geschöpf am Kopf gekrault. | The mail carrier scratches your creature’s head.
Elle hoche la tête. | Es nickt. | It nods.
Elle bat des cils une fois. | Es klimpert einmal mit den Wimpern. | It bats its eyelashes once.
Elle rougit et se recoiffe. | Es wird rot und richtet sich die Frisur. | It blushes and fixes its hair.
Elle soupire, la patte sur le cœur. | Es seufzt, die Pfote auf dem Herzen. | It sighs, paw on heart.
Elle tombe à genoux et chante une sérénade. | Es fällt auf die Knie und singt ein Ständchen. | It falls to its knees and sings a serenade.
Surprise | Überraschung | Surprise
Elle l’avait prévu | Es hat es geahnt | It saw it coming
Elle saute au plafond | Es springt an die Decke | It hits the ceiling
Un lapin sort de ton chapeau. | Ein Kaninchen kommt aus deinem Hut. | A rabbit comes out of your hat.
La marmite dit bonjour à ta créature. | Der Kochtopf sagt deinem Geschöpf guten Tag. | The cooking pot says hello to your creature.
Tout le château a préparé une fête pour ta créature. | Das ganze Schloss hat ein Fest für dein Geschöpf vorbereitet. | The whole castle has planned a party for your creature.
Elle regarde sa montre. | Es schaut auf die Uhr. | It checks its watch.
Elle lève un sourcil. | Es hebt eine Augenbraue. | It raises an eyebrow.
Elle sursaute un peu. | Es zuckt ein wenig zusammen. | It jumps a little.
Elle ouvre grand la bouche et recule. | Es reißt den Mund auf und weicht zurück. | Its mouth drops open and it backs away.
Elle bondit au plafond et y reste. | Es springt an die Decke und bleibt dort. | It leaps to the ceiling and stays there.
Honte | Scham | Shame
Aucune honte | Kein bisschen | No shame at all
Elle change de nom | Es ändert seinen Namen | It changes its name
Ta créature a éternué sur la directrice. | Dein Geschöpf hat die Direktorin angeniest. | Your creature sneezed on the headmistress.
Ta créature s’est trompée de salle de bain. | Dein Geschöpf hat sich im Badezimmer geirrt. | Your creature walked into the wrong bathroom.
Son pantalon craque en plein défilé. | Seine Hose reißt mitten im Umzug. | Its trousers split in the middle of the parade.
Elle sourit et continue. | Es lächelt und macht weiter. | It smiles and carries on.
Elle toussote. | Es hüstelt. | It gives a little cough.
Elle regarde ses pieds. | Es schaut auf seine Füße. | It looks at its feet.
Elle cache son visage dans ses pattes. | Es verbirgt das Gesicht in den Pfoten. | It hides its face in its paws.
Elle rampe vers la sortie sous un tapis. | Es kriecht unter einem Teppich zum Ausgang. | It crawls to the exit under a rug.
Fatigue | Müdigkeit | Tiredness
En pleine forme | Topfit | Full of energy
Elle dort debout | Es schläft im Stehen | Asleep on its feet
Le cours dure depuis trois heures. | Der Unterricht dauert schon drei Stunden. | The class has been going on for three hours.
Ta créature a couru toute la nuit après un nuage. | Dein Geschöpf ist die ganze Nacht einer Wolke nachgelaufen. | Your creature chased a cloud all night.
On lit le règlement de l’école à ta créature. | Deinem Geschöpf wird die Schulordnung vorgelesen. | Someone reads the school rules to your creature.
Elle fait des pompes. | Es macht Liegestütze. | It does push-ups.
Elle s’étire. | Es streckt sich. | It stretches.
Elle bâille longuement. | Es gähnt ausgiebig. | It gives a long yawn.
Elle s’appuie sur son voisin. | Es lehnt sich an die Schulter nebenan. | It leans on whoever is next to it.
Elle ronfle, la tête dans la soupe. | Es schnarcht, den Kopf in der Suppe. | It snores with its head in the soup.
Gourmandise | Naschlust | Greed
Elle n’a pas faim | Es hat keinen Hunger | It isn’t hungry
Elle mange aussi l’assiette | Es isst auch den Teller | It eats the plate too
Un gâteau refroidit sur la fenêtre. | Ein Kuchen kühlt am Fenster ab. | A cake is cooling on the windowsill.
Une meule de fromage roule vers ta créature. | Ein Käselaib rollt auf dein Geschöpf zu. | A wheel of cheese rolls towards your creature.
Tu ouvres un paquet de chips en cachette. | Du öffnest heimlich eine Tüte Chips. | You secretly open a bag of crisps.
Elle repousse l’assiette. | Es schiebt den Teller weg. | It pushes the plate away.
Elle jette un petit coup d’œil. | Es wirft einen kurzen Blick darauf. | It takes a quick look.
Elle se lèche les lèvres. | Es leckt sich die Lippen. | It licks its lips.
Elle bave et tend les deux pattes. | Es sabbert und streckt beide Pfoten aus. | It drools and reaches out with both paws.
Elle avale tout, nappe comprise. | Es verschlingt alles, samt Tischdecke. | It swallows everything, tablecloth included.
Un corps rond comme un ballon | Ein Körper, rund wie ein Ball | A body as round as a ball
Un corps long comme une saucisse | Ein Körper, lang wie eine Wurst | A body as long as a sausage
Un corps carré comme une armoire | Ein Körper, eckig wie ein Schrank | A body as square as a wardrobe
Un corps en forme de poire | Ein Körper wie eine Birne | A pear-shaped body
Un corps en forme d’étoile | Ein Körper wie ein Stern | A star-shaped body
Un seul œil, énorme | Ein einziges, riesiges Auge | A single, enormous eye
Trois yeux | Drei Augen | Three eyes
Des yeux au bout de deux tiges | Augen auf zwei Stielen | Eyes on two stalks
Cinq petits yeux | Fünf kleine Augen | Five small eyes
Des lunettes de soleil | Eine Sonnenbrille | Sunglasses
Des cornes de chamois | Gämsenhörner | Chamois horns
Des oreilles de lapin | Hasenohren | Rabbit ears
Un chapeau pointu | Ein spitzer Hut | A pointed hat
Un sapin sur la tête | Eine Tanne auf dem Kopf | A fir tree on its head
Une grande crête | Ein großer Kamm | A big crest
Huit pattes | Acht Beine | Eight legs
Deux pattes à ressort | Zwei Sprungfeder-Beine | Two springy legs
Des roulettes | Rollen | Little wheels
Aucune patte : elle flotte | Keine Beine: Es schwebt | No legs: it floats
Une seule grosse patte | Ein einziges dickes Bein | One big leg
De toutes petites ailes | Winzige Flügel | Tiny wings
Une queue en tire-bouchon | Ein Ringelschwanz | A corkscrew tail
Des piquants partout | Überall Stacheln | Spikes all over
Des taches | Flecken | Spots
Une très longue moustache | Ein sehr langer Schnurrbart | A very long moustache
L’affaire du bretzel volé | Der Fall der gestohlenen Brezel | The Case of the Stolen Pretzel
Panique dans la cave à fromage | Panik im Käsekeller | Panic in the Cheese Cellar
Le monstre du troisième étage | Das Monster vom dritten Stock | The Third-Floor Monster
La chose qui a léché le buffet | Das Ding, das am Buffet geleckt hat | The Thing That Licked the Buffet
Mystère à la buanderie | Rätsel in der Waschküche | Mystery in the Laundry Room
Le hurleur de minuit | Der Mitternachtsheuler | The Midnight Howler
L’inconnue du lac | Das Wesen aus dem See | The Stranger of the Lake
Le voleur de pantoufles | Der Pantoffeldieb | The Slipper Thief
Il y avait quelqu’un dans mon chaudron | Da war jemand in meinem Kessel | Someone Was in My Cauldron
La bête qui dit bonjour | Das Tier, das guten Tag sagt | The Beast That Says Hello
Terreur au rayon chocolat | Terror im Schokoladenregal | Terror in the Chocolate Aisle
Elle a mangé mon devoir | Es hat meine Hausaufgaben gefressen | It Ate My Homework
Fromage | Käse | Cheese
Pain | Brot | Bread
Ail | Knoblauch | Garlic
Poivre | Pfeffer | Pepper
Champignon | Pilz | Mushroom
Pomme | Apfel | Apple
Portrait-robot | Phantombild | Police sketch
Feuille à dessin | Zeichenblatt | Drawing sheet
Couleur {1} | Farbe {1} | Colour {1}
Annuler | Rückgängig | Undo
Tout effacer | Alles löschen | Clear all
J’ai fini | Fertig | I’m done
Montrer | Zeigen | Show
Au moins {1} | Mindestens {1} | At least {1}
Exactement {1} | Genau {1} | Exactly {1}
Surtout pas | Auf keinen Fall | None at all
Dernière étagère : tout compte double | Letztes Regal: Alles zählt doppelt | Last shelf: everything counts double
Étagère {1} sur {2} | Regal {1} von {2} | Shelf {1} of {2}
Crac ! À plusieurs sur un bocal, il se casse. | Krach! Mehrere wollten dasselbe Glas, und es zerbricht. | Crack! Too many hands on one jar, and it breaks.
Chacun repart avec son bocal. | Alle bekommen ihr Glas. | Everyone gets their jar.
Choisissez un bocal en secret. Seul dessus, il est à vous. | Wählt heimlich ein Glas. Will es sonst niemand, gehört es euch. | Secretly choose a jar. If nobody else wants it, it’s yours.
rien pris | nichts genommen | took nothing
cassé | zerbrochen | broken
a choisi | hat gewählt | has chosen
Fuite {1} sur {2} | Flucht {1} von {2} | Escape {1} of {2}
guide l’ombre | lenkt den Schatten | guides the shadow
tient les lanternes | hält die Laternen | holds the lanterns
L’ombre est capturée après {1} pas ! | Der Schatten ist nach {1} {1|Schritt|Schritten} gefangen! | The shadow is caught after {1} {1|step|steps}!
L’ombre s’est échappée ! | Der Schatten ist entkommen! | The shadow has escaped!
{1} déplace l’ombre en secret… | {1} bewegt heimlich den Schatten… | {1} is secretly moving the shadow…
L’ombre a pris {1}. Où est-elle ? | Der Schatten nahm {1}. Wo ist er? | The shadow took {1}. Where is it?
ombre | Schatten | shadow
lanterne | Laterne | lantern
déplace l’ombre… | bewegt den Schatten… | moving the shadow…
Situation {1} sur {2} | Situation {1} von {2} | Situation {1} of {2}
Regardez votre chiffre secret sur votre téléphone. | Schaut auf dem Handy eure Geheimzahl an. | Look at your secret number on your phone.
Sans un mot, et sans montrer son chiffre ! | Ohne ein Wort, und ohne die Zahl zu zeigen! | Without a word, and without showing the number!
Rangez les autres, du plus calme au plus fort. | Ordnet die anderen, von ruhig bis heftig. | Rank the others, from calmest to strongest.
lit son chiffre | liest die Zahl | reading the number
mime… | spielt vor… | miming…
a mimé | hat vorgespielt | has mimed
a rangé | hat geordnet | has ranked
Dessinez votre témoignage | Zeichnet eure Aussage | Draw your statement
Portrait {1} sur {2} | Bild {1} von {2} | Portrait {1} of {2}
Chaque téléphone a son témoin. Dessinez ce qu’il décrit. | Jedes Handy zeigt eine Beschreibung. Zeichnet, was dort steht. | Every phone has its witness. Draw what they describe.
Portrait par {1} | Gezeichnet von {1} | Drawn by {1}
a fini | ist fertig | is done
dessine… | zeichnet… | drawing…
incompris | nicht verstanden | misunderstood
artiste | hat gezeichnet | artist
enquête… | ermittelt… | investigating…
Recette {1} sur {2} · passage {3} | Rezept {1} von {2} · Runde {3} | Recipe {1} of {2} · pass {3}
Recette {1} sur {2} | Rezept {1} von {2} | Recipe {1} of {2}
passage {1} | Runde {1} | pass {1}
La chèvre a mangé les restes. | Die Ziege hat die Reste gefressen. | The goat ate the leftovers.
Gardez un ingrédient, le reste passe à votre partenaire. Chut ! | Behaltet eine Zutat, der Rest geht im Team weiter. Pst! | Keep one ingredient, the rest goes to your partner. Shh!
choisit… | wählt… | choosing…
a gardé | hat gewählt | has kept one
Il est à toi ! | Es gehört dir! | It’s yours!
Trop tard | Zu spät | Too late
Crac ! | Krach! | Crack!
Vous étiez plusieurs sur ce bocal. | Dieses Glas wollten mehrere. | Several of you wanted this jar.
Quel bocal ? | Welches Glas? | Which jar?
Main tendue… | Die Hand greift zu… | Reaching out…
Si quelqu’un choisit le même, il se casse. | Wählt noch jemand dasselbe, zerbricht es. | If someone else picks the same one, it breaks.
L’ombre est prise ! | Der Schatten ist gefangen! | The shadow is caught!
Capturée ! | Gefangen! | Captured!
Elle s’est échappée ! | Er ist entkommen! | It got away!
Elle a filé… | Er ist entwischt… | It slipped away…
pas | Schritte | steps
La chasse est finie. | Die Jagd ist vorbei. | The hunt is over.
On échange les rôles. | Die Rollen werden getauscht. | The roles are swapped.
Déplace l’ombre | Bewege den Schatten | Move the shadow
{1} déplace l’ombre | {1} bewegt den Schatten | {1} is moving the shadow
Les lanternes arrivent… | Die Laternen kommen… | The lanterns are coming…
Où portes-tu ta lanterne ? | Wohin trägst du deine Laterne? | Where do you take your lantern?
Lanterne en route… | Laterne unterwegs… | Lantern on its way…
L’ombre se déplace… | Der Schatten bewegt sich… | The shadow is moving…
En violet, là où l’équipe adverse te croit. | Violett: Dort vermutet dich das andere Team. | In purple: where the other team thinks you are.
En violet, là où l’ombre peut être. | Violett: Dort kann der Schatten sein. | In purple: where the shadow could be.
En violet, là où l’équipe adverse te croit. Elle se montre au 4e pas. | Violett: Dort vermutet dich das andere Team. Beim 4. Schritt wird der Schatten sichtbar. | In purple: where the other team thinks you are. The shadow shows itself on the 4th step.
En violet, là où l’ombre peut être. Elle se montre au 4e pas. | Violett: Dort kann der Schatten sein. Beim 4. Schritt wird er sichtbar. | In purple: where the shadow could be. It shows itself on the 4th step.
Ton chiffre secret | Deine Geheimzahl | Your secret number
Prépare ta réaction. Garde ton chiffre pour toi. | Bereite deine Reaktion vor. Behalte die Zahl für dich. | Prepare your reaction. Keep your number to yourself.
À toi de mimer ! | Du bist dran mit Vorspielen! | Your turn to mime!
Regarde bien {1}. | Schau {1} gut zu. | Watch {1} closely.
Rangé ! On attend les autres… | Geordnet! Warten auf die anderen… | Ranked! Waiting for the others…
Du plus calme au plus fort | Von ruhig bis heftig | From calmest to strongest
Touche les maisons dans l’ordre. Retouche pour annuler. | Tippe die Häuser der Reihe nach an. Nochmals tippen macht es rückgängig. | Tap the houses in order. Tap again to undo.
Valider mon ordre | Reihenfolge bestätigen | Confirm my order
Portrait terminé ! | Bild fertig! | Portrait finished!
Les autres dessinent encore… | Die anderen zeichnen noch… | The others are still drawing…
On t’a compris ! | Du wurdest verstanden! | They understood you!
Personne n’a compris… | Niemand hat es verstanden… | Nobody understood…
Bien vu ! | Gut gesehen! | Well spotted!
C’est ton portrait ! | Das ist dein Bild! | That’s your portrait!
Ne dis rien. Un point par bonne réponse. | Sag nichts. Ein Punkt pro richtige Antwort. | Say nothing. One point per right answer.
Témoignage {1} | Aussage {1} | Statement {1}
Quel est le vrai témoignage ? | Welche Aussage ist die richtige? | Which statement is the true one?
Avec {1} | Mit {1} | With {1}
Recette parfaite ! | Perfektes Rezept! | Perfect recipe!
C’est servi | Es ist angerichtet | Dinner is served
Garde un ingrédient | Behalte eine Zutat | Keep one ingredient
Le reste part chez {1}. Chut ! | Der Rest geht an {1}. Pst! | The rest goes to {1}. Shh!
Les restes partent chez la chèvre. | Die Reste gehen an die Ziege. | The leftovers go to the goat.
Dans ton tablier | In deiner Schürze | In your apron
Trois bocaux, de la racine banale à la larme de dragon. Plus c’est rare, plus ça rapporte. | Drei Gläser, von der gewöhnlichen Wurzel bis zur Drachenträne. Je seltener, desto mehr Punkte. | Three jars, from ordinary root to dragon tear. The rarer it is, the more it’s worth.
Tout le monde choisit en même temps, en secret, sur son téléphone. | Alle wählen gleichzeitig und heimlich auf dem Handy. | Everyone chooses at the same time, in secret, on their phone.
Seul sur un bocal, tu l’emportes. À plusieurs, il se casse et personne ne marque. | Willst nur du ein Glas, bekommst du es. Wollen es mehrere, zerbricht es und niemand punktet. | If only you want a jar, you get it. If several want it, it breaks and nobody scores.
Six étagères. La dernière compte double, alors méfie-toi des autres. | Sechs Regale. Das letzte zählt doppelt, also nimm dich vor den anderen in Acht. | Six shelves. The last counts double, so beware of the others.
Deux équipes de deux. La première guide l’ombre, chacun son tour, en secret. | Zwei Zweierteams. Das erste lenkt abwechselnd und heimlich den Schatten. | Two teams of two. The first guides the shadow, taking turns, in secret.
La télé montre seulement le chemin pris : couloir, escalier ou passage secret. En violet, les salles possibles. | Der Fernseher zeigt nur den Weg: Gang, Treppe oder Geheimgang. Violett sind die möglichen Räume. | The TV only shows the way taken: corridor, stairs or secret passage. Possible rooms are in purple.
Les deux lanternes avancent d’une salle. Elles ne connaissent pas les passages secrets. | Die beiden Laternen gehen einen Raum weiter. Die Geheimgänge kennen sie nicht. | The two lanterns move one room. They don’t know the secret passages.
Une lanterne dans la même salle, et l’ombre est prise. Puis on échange. La plus longue fuite gagne. | Ist eine Laterne im selben Raum, ist der Schatten gefangen. Dann wird getauscht. Die längste Flucht gewinnt. | A lantern in the same room, and the shadow is caught. Then you swap. The longest escape wins.
La télé décrit une situation. Ton téléphone te donne en secret un chiffre de 1 à 5. | Der Fernseher beschreibt eine Situation. Dein Handy gibt dir heimlich eine Zahl von 1 bis 5. | The TV describes a situation. Your phone secretly gives you a number from 1 to 5.
À ton tour, mime la réaction de ta créature. 1, elle s’en fiche. 5, c’est la catastrophe. | Wenn du dran bist, spiel die Reaktion deines Geschöpfs vor. 1: Es ist ihm egal. 5: eine Katastrophe. | On your turn, mime your creature’s reaction. 1, it couldn’t care less. 5, it’s a disaster.
Ensuite, range les autres sur ton téléphone, du plus calme au plus fort. | Ordne dann die anderen auf deinem Handy, von ruhig bis heftig. | Then rank the others on your phone, from calmest to strongest.
Un point pour chaque paire dans le bon ordre, et un point quand on place bien ta créature. | Ein Punkt für jedes Paar in der richtigen Reihenfolge, und einer, wenn jemand dein Geschöpf richtig einordnet. | One point for each pair in the right order, and one when someone places your creature correctly.
Ton téléphone te montre un témoignage bizarre. Tu as 75 secondes pour dessiner la créature. | Dein Handy zeigt dir eine seltsame Aussage. Du hast 75 Sekunden, um das Geschöpf zu zeichnen. | Your phone shows you a strange statement. You have 75 seconds to draw the creature.
Chaque portrait passe à la télé, avec quatre témoignages qui se ressemblent. | Jedes Bild kommt auf den Fernseher, mit vier ähnlichen Aussagen. | Each portrait appears on the TV, with four similar statements.
Trouve le vrai sur ton téléphone : 2 points. Regarde bien les pattes et les yeux. | Finde die richtige auf deinem Handy: 2 Punkte. Achte auf Beine und Augen. | Find the true one on your phone: 2 points. Look closely at the legs and the eyes.
L’artiste gagne 1 point par bonne réponse. Pas besoin d’être doué, il faut être clair. | Wer gezeichnet hat, bekommt 1 Punkt pro richtige Antwort. Talent ist nicht nötig, Klarheit schon. | The artist earns 1 point per right answer. No need for talent, just be clear.
Deux équipes, une même recette. Ici : au moins trois fromages, un seul ail et surtout pas de poivre. | Zwei Teams, ein Rezept. Hier: mindestens dreimal Käse, genau einmal Knoblauch und auf keinen Fall Pfeffer. | Two teams, one recipe. Here: at least three cheeses, just one garlic and no pepper at all.
Garde un ingrédient sur ton téléphone. Le reste de ta main passe à ton partenaire, et tu reçois la sienne. | Behalte auf dem Handy eine Zutat. Die übrigen gehen an dein Teammitglied, und du bekommst dessen Rest. | Keep one ingredient on your phone. The rest of your hand goes to your partner, and you get theirs.
Trois passages. Sans parler, devine ce que ton partenaire a déjà gardé. | Drei Runden. Errate ohne Worte, was dein Teammitglied schon behalten hat. | Three passes. Without talking, guess what your partner has already kept.
Deux points par ligne réussie, et trois de plus pour la recette parfaite. | Zwei Punkte pro erfüllte Zeile, und drei mehr für das perfekte Rezept. | Two points per line you meet, and three more for the perfect recipe.
Timo joue avec toi. Quel bocal prends-tu ? | Timo spielt mit dir. Welches Glas nimmst du? | Timo is playing with you. Which jar do you take?
Crac ! Timo voulait le même. Personne ne marque. | Krach! Timo wollte dasselbe. Niemand punktet. | Crack! Timo wanted the same one. Nobody scores.
Il est à toi, avec ses points. Timo a pris un autre bocal. | Es gehört dir, samt Punkten. Timo hat ein anderes Glas genommen. | It’s yours, with its points. Timo took another jar.
Ta lanterne est dans la Grande salle. L’ombre a pris un escalier : elle est dans une salle violette. | Deine Laterne ist in der Großen Halle. Der Schatten nahm eine Treppe: Er ist in einem violetten Raum. | Your lantern is in the Great Hall. The shadow took a staircase: it’s in a purple room.
Gagné ! L’ombre était dans la Cour. | Gewonnen! Der Schatten war im Hof. | You win! The shadow was in the Courtyard.
Raté. Elle était dans la Cour, juste en dessous. | Daneben. Er war im Hof, direkt darunter. | Missed. It was in the Courtyard, just below.
Parfait ! Elif 1, Kofi 3, Timo 4. | Perfekt! Elif 1, Kofi 3, Timo 4. | Perfect! Elif 1, Kofi 3, Timo 4.
Presque. Le bon ordre : Elif, Kofi, puis Timo. | Fast. Richtig ist: Elif, Kofi, dann Timo. | Almost. The right order: Elif, Kofi, then Timo.
Touche-les du plus calme au plus fort. | Tippe sie an, von ruhig bis heftig. | Tap them from calmest to strongest.
Voilà ce que verront les autres. Chaque détail compte. | Das sehen dann die anderen. Jedes Detail zählt. | This is what the others will see. Every detail counts.
Pour t’échauffer | Zum Aufwärmen | To warm up
Garde un ingrédient utile à la recette. | Behalte eine Zutat, die dem Rezept hilft. | Keep an ingredient that helps the recipe.
Bon choix : il faut au moins trois fromages à vous deux. | Gute Wahl: Ihr braucht zu zweit mindestens dreimal Käse. | Good choice: the two of you need at least three cheeses.
Ni utile ni dangereux. Un fromage aurait mieux servi. | Weder nützlich noch gefährlich. Käse wäre besser gewesen. | Neither useful nor dangerous. A cheese would have been better.
Bien, mais attention : si ton partenaire garde aussi un ail, c’est raté. | Gut, aber Vorsicht: Behält dein Teammitglied auch einen Knoblauch, geht es schief. | Good, but careful: if your partner keeps a garlic too, it fails.
Aïe ! Un seul poivre, et cette ligne est perdue. | Autsch! Ein einziger Pfeffer, und diese Zeile ist verloren. | Ouch! A single pepper, and that line is lost.

La clause interdite | Die verbotene Klausel | The Forbidden Clause
« Chaque mot compte. Certains coûtent simplement plus cher que d’autres. » | „Jedes Wort zählt. Manche sind einfach teurer als andere.“ | “Every word counts. Some simply cost more than others.”
Fais deviner le mot de ton téléphone à voix haute, sans jamais dire les trois mots interdits. | Lass laut das Wort auf deinem Handy erraten, ohne je die drei verbotenen Wörter zu sagen. | Get others to guess the word on your phone, out loud, without ever saying the three forbidden words.
Un mot trouvé rapporte 1 point à toi et 1 point à la maison qui l’a crié en premier. | Ein erratenes Wort bringt dir 1 Punkt und dem Haus, das es zuerst gerufen hat, auch 1 Punkt. | A word found earns 1 point for you and 1 point for the house that shouted it first.
L’huissier surveille ta carte. Un mot interdit, et il crie « Objection ! » : 1 point de moins pour toi. | Die Gerichtsaufsicht sieht deine Karte. Fällt ein verbotenes Wort, heißt es „Einspruch!“: 1 Punkt weniger für dich. | The bailiff watches your card. One forbidden word, and they shout “Objection!”: you lose 1 point.
Tour {1} sur {2} · mot {3} sur 2 | Runde {1} von {2} · Wort {3} von 2 | Turn {1} of {2} · word {3} of 2
mot {1} sur 2 | Wort {1} von 2 | word {1} of 2
C’était : {1} | Es war: {1} | It was: {1}
C’était… | Es war… | It was…
Trouvez le mot sur votre téléphone. Un seul essai ! | Findet das Wort auf dem Handy. Nur ein Versuch! | Find the word on your phone. One try only!
Tu vas faire deviner des mots, à voix haute. | Du lässt gleich laut Wörter erraten. | You’re about to make the others guess words, out loud.
{1} surveille les mots interdits. | {1} achtet auf verbotene Wörter. | {1} is watching for forbidden words.
Personne ne surveille : on compte sur ton honnêteté. | Niemand passt auf: Wir zählen auf deine Ehrlichkeit. | Nobody is watching: we’re counting on your honesty.
trouvé | erraten | found
trouvés | erraten | found
Temps écoulé ! | Die Zeit ist um! | Time’s up!
Criez votre réponse ! | Ruft eure Antwort! | Shout your answer!
se prépare… | macht sich bereit… | getting ready…
fait deviner | lässt raten | giving clues
huissier | Aufsicht | bailiff
a trouvé ! | hat es! | got it!
devine | rät | guessing
Mots interdits | Verbotene Wörter | Forbidden words
Trouvé ! | Gefunden! | Found it!
{1} a trouvé. | {1} hat es gefunden. | {1} got it.
Un seul essai par mot. Regarde la télé. | Nur ein Versuch pro Wort. Schau auf den Fernseher. | One try per word. Watch the TV.
Quel est le mot ? | Welches Wort ist es? | What’s the word?
Les indices sont à la télé. Un seul essai ! | Die Hinweise sind auf dem Fernseher. Nur ein Versuch! | The clues are on the TV. One try only!
À toi de parler ! | Du bist dran mit Reden! | Your turn to talk!
Fais deviner le mot sans dire les trois mots interdits, ni un mot de la même famille. | Lass das Wort erraten, ohne die drei verbotenen Wörter oder verwandte Wörter zu sagen. | Get them to guess the word without saying the three forbidden words, or any related form of them.
Je commence | Ich fange an | I’m starting
Tu es l’huissier | Du hast die Aufsicht | You’re the bailiff
Tu verras la même carte. Guette les mots interdits. | Du siehst dieselbe Karte. Achte auf verbotene Wörter. | You’ll see the same card. Listen for forbidden words.
Prépare ta voix | Mach deine Stimme bereit | Warm up your voice
{1} va parler. Crie ta réponse ! | {1} redet gleich. Ruf deine Antwort! | {1} is about to speak. Shout your answer!
Qui a trouvé ? | Wer hat es erraten? | Who got it?
Passer ce mot | Wort überspringen | Skip this word
Passer, ou mot interdit | Weiter, oder verbotenes Wort | Skip, or forbidden word
Objection ! | Einspruch! | Objection!
Appuie si {1} dit un mot interdit. | Tippe, wenn {1} ein verbotenes Wort sagt. | Tap if {1} says a forbidden word.
Écoute {1} | Hör {1} zu | Listen to {1}
Crie ta réponse, le plus vite possible ! | Ruf deine Antwort, so schnell du kannst! | Shout your answer as fast as you can!
Une personne parle. Son téléphone montre un mot à faire deviner, et trois mots interdits. | Eine Person redet. Ihr Handy zeigt ein Wort, das die anderen erraten, und drei verbotene Wörter. | One person talks. Their phone shows a word for the others to guess, and three forbidden words.
Les autres crient leur réponse. Un mot trouvé : 1 point pour qui parle, 1 point pour qui trouve. | Die anderen rufen ihre Antwort. Pro erratenem Wort: 1 Punkt fürs Reden, 1 Punkt fürs Erraten. | The others shout their answer. For each word found: 1 point for the speaker, 1 point for the finder.
L’huissier voit la même carte. Un mot interdit, et il crie « Objection ! ». La carte est perdue, avec un point. | Die Aufsicht sieht dieselbe Karte. Bei einem verbotenen Wort ruft sie „Einspruch!“. Karte und ein Punkt sind weg. | The bailiff sees the same card. One forbidden word, and they shout “Objection!”. The card is lost, and a point with it.
Quand l’ordinateur parle, il écrit des indices à la télé. Réponds sur ton téléphone, un seul essai. | Ist der Computer dran, schreibt er Hinweise auf den Fernseher. Antworte auf dem Handy, du hast nur einen Versuch. | When the computer speaks, it writes clues on the TV. Answer on your phone, one try only.
Quelle phrase as-tu le droit de dire ? | Welchen Satz darfst du sagen? | Which sentence are you allowed to say?
« Ma grand-mère la frise, et la soupe y reste. » | „Opa zwirbelt ihn, und die Suppe bleibt darin hängen.“ | “Grandpa curls it, and the soup gets stuck in it.”
« Ce sont des poils sous le nez. » | „Das sind Haare unter der Nase.“ | “It’s the hair under your nose.”
Exact : aucun mot interdit, et tout le monde a compris. | Genau: kein verbotenes Wort, und alle haben es verstanden. | Exactly: no forbidden word, and everyone understood.
Objection ! « Poils » et « nez » sont interdits : un point de moins. | Einspruch! „Haare“ und „Nase“ sind verboten: ein Punkt weniger. | Objection! “Hair” and “nose” are forbidden: one point less.
Elle fait des fils. | Es zieht Fäden. | It gets stringy.
On la mange à plusieurs, avec de longues fourchettes. | Man isst es gemeinsam, mit langen Gabeln. | You eat it together, with long forks.
Perdre son morceau dedans coûte un gage. | Wer sein Stück darin verliert, muss etwas tun. | Lose your piece in it and you owe a forfeit.
On le voit surtout la nuit. | Man sieht es vor allem nachts. | You mostly see it at night.
Aucune porte ne l’arrête. | Keine Tür hält es auf. | No door can stop it.
Il dit « hou ». | Es macht „buh“. | It says “boo”.
Il dort sur son or. | Er schläft auf seinem Gold. | It sleeps on its gold.
Les chevaliers le cherchent, puis le regrettent. | Ritter suchen ihn und bereuen es dann. | Knights look for it, then regret it.
Son haleine fait fondre les armures. | Sein Atem lässt Rüstungen schmelzen. | Its breath melts armour.
La Suisse en a beaucoup. | Die Schweiz hat viele davon. | Switzerland has a lot of them.
On y monte lentement et on redescend fatigué. | Man geht langsam hinauf und kommt müde herunter. | You go up slowly and come down tired.
Les chamois y habitent. | Dort wohnen die Gämsen. | Chamois live there.
Elle mange toute la journée. | Sie frisst den ganzen Tag. | It eats all day.
Elle regarde passer les trains. | Sie schaut den Zügen nach. | It watches the trains go by.
Elle fait « meuh ». | Sie macht „muh“. | It goes “moo”.
Il ne dure jamais longtemps. | Sie hält nie lange. | It never lasts long.
Il fond dans la poche. | Sie schmilzt in der Hosentasche. | It melts in your pocket.
Il se casse en carrés. | Man bricht sie in Stücke. | It breaks into squares.
Personne ne l’aime vraiment. | Niemand mag ihn wirklich. | Nobody really likes it.
Il est posé près du lit. | Er steht neben dem Bett. | It sits next to the bed.
On le frappe pour gagner cinq minutes. | Man haut darauf und gewinnt fünf Minuten. | You hit it to get five more minutes.
On l’oublie dans le bus. | Man vergisst ihn im Bus. | You leave it on the bus.
Le vent le retourne. | Der Wind klappt ihn um. | The wind turns it inside out.
Il sert quand le ciel est gris. | Man braucht ihn bei grauem Himmel. | You need it when the sky is grey.
Il est souvent dans la salle de bain. | Er hängt oft im Badezimmer. | It’s often in the bathroom.
Le casser porte malheur. | Ihn zu zerbrechen bringt Unglück. | Breaking it brings bad luck.
Il te montre ton pire ennemi, ou ton meilleur ami. | Er zeigt dir deinen schlimmsten Feind, oder deinen besten Freund. | It shows you your worst enemy, or your best friend.
Il sort quand il pleut. | Sie kommt bei Regen heraus. | It comes out when it rains.
Il a des yeux au bout des cornes. | Sie hat Augen auf den Fühlern. | It has eyes on the ends of its horns.
Il porte sa maison sur le dos. | Sie trägt ihr Haus auf dem Rücken. | It carries its house on its back.
Elle est toujours trop petite. | Er ist immer zu klein. | It’s always too small.
Il faut s’asseoir dessus pour la fermer. | Man muss sich daraufsetzen, um ihn zu schließen. | You have to sit on it to close it.
On la perd à l’aéroport. | Man verliert ihn am Flughafen. | It gets lost at the airport.
Il a parfois un perroquet. | Manchmal hat er einen Papagei. | Sometimes he has a parrot.
Son drapeau est noir. | Seine Flagge ist schwarz. | His flag is black.
Il lui manque un œil, ou une jambe. | Ihm fehlt ein Auge oder ein Bein. | He’s missing an eye, or a leg.
Il ne bronze jamais. | Er wird nie braun. | He never gets a tan.
Il dort dans une boîte. | Er schläft in einer Kiste. | He sleeps in a box.
Il déteste l’ail. | Er hasst Knoblauch. | He hates garlic.
On peut la friser. | Man kann ihn zwirbeln. | You can curl it.
Elle trempe dans la soupe. | Er hängt in der Suppe. | It dips into the soup.
Les chats en ont une aussi. | Katzen haben auch so etwas. | Cats have something like it too.
En Suisse, il est à l’heure. | In der Schweiz ist er pünktlich. | In Switzerland, it’s on time.
On y achète son billet avant. | Die Fahrkarte kauft man vorher. | You buy your ticket beforehand.
Il aime les tunnels. | Er mag Tunnel. | It likes tunnels.
On y va sans se presser. | Man geht ohne Eile hin. | Nobody is in a hurry to go there.
On ne peut pas répondre à ses questions. | Auf die Fragen kann man nicht antworten. | You can’t answer their questions.
Il faut ouvrir grand. | Man muss weit aufmachen. | You have to open wide.
Il ne vit pas longtemps. | Er lebt nicht lange. | He doesn’t live long.
Il a trois boules et un chapeau. | Er hat drei Kugeln und einen Hut. | He has three balls and a hat.
Le soleil est son pire ennemi. | Die Sonne ist sein schlimmster Feind. | The sun is his worst enemy.
On le retourne pour le côté frais. | Man dreht es um, für die kühle Seite. | You flip it for the cool side.
Il est souvent plein de plumes. | Es ist oft voller Federn. | It’s often full of feathers.
On en fait des batailles. | Man macht damit Schlachten. | People have fights with them.
Fondue | Fondue | Fondue
Caquelon | Topf | Pot
Fantôme | Gespenst | Ghost
Drap | Laken | Sheet
Mort | Tod | Death
Hanter | Spuken | Haunt
Dragon | Drache | Dragon
Feu | Feuer | Fire
Ailes | Flügel | Wings
Écailles | Schuppen | Scales
Montagne | Berg | Mountain
Sommet | Gipfel | Peak
Neige | Schnee | Snow
Alpes | Alpen | Alps
Vache | Kuh | Cow
Lait | Milch | Milk
Cloche | Glocke | Bell
Animal | Tier | Animal
Chocolat | Schokolade | Chocolate
Cacao | Kakao | Cocoa
Sucré | Süß | Sweet
Noir | Schwarz | Black
Réveil | Wecker | Alarm clock
Matin | Morgen | Morning
Sonner | Klingeln | Ring
Heure | Uhr | Time
Parapluie | Regenschirm | Umbrella
Pluie | Regen | Rain
Mouillé | Nass | Wet
Ouvrir | Öffnen | Open
Miroir | Spiegel | Mirror
Reflet | Spiegelbild | Reflection
Verre | Glas | Glass
Regarder | Schauen | Look
Escargot | Schnecke | Snail
Coquille | Schneckenhaus | Shell
Lent | Langsam | Slow
Bave | Schleim | Slime
Valise | Koffer | Suitcase
Voyage | Reise | Travel
Vêtements | Kleider | Clothes
Bagage | Gepäck | Luggage
Pirate | Pirat | Pirate
Bateau | Schiff | Ship
Trésor | Schatz | Treasure
Mer | Meer | Sea
Vampire | Vampir | Vampire
Sang | Blut | Blood
Dents | Zähne | Teeth
Nuit | Nacht | Night
Moustache | Schnurrbart | Moustache
Poils | Haare | Hair
Nez | Nase | Nose
Barbe | Bart | Beard
Train | Zug | Train
Gare | Bahnhof | Station
Rails | Schienen | Tracks
Wagon | Wagen | Carriage
Dentiste | Zahnarztpraxis | Dentist
Mal | Schmerzen | Pain
Bouche | Mund | Mouth
Bonhomme de neige | Schneemann | Snowman
Froid | Kalt | Cold
Carotte | Karotte | Carrot
Hiver | Winter | Winter
Oreiller | Kissen | Pillow
Lit | Bett | Bed
Tête | Kopf | Head
Dormir | Schlafen | Sleep
Balai | Besen | Broom
Voler | Fliegen | Fly
Sorcière | Hexe | Witch
Poussière | Staub | Dust
Baguette magique | Zauberstab | Magic wand
Sort | Zauberspruch | Spell
Bois | Holz | Wood
Agiter | Schwingen | Wave
Potion | Zaubertrank | Potion
Boire | Trinken | Drink
Chaudron | Kessel | Cauldron
Mélanger | Mischen | Mix
Cuire | Kochen | Cook
Licorne | Einhorn | Unicorn
Cheval | Pferd | Horse
Corne | Horn | Horn
Arc-en-ciel | Regenbogen | Rainbow
Loup-garou | Werwolf | Werewolf
Lune | Mond | Moon
Se transformer | Sich verwandeln | Transform
Chat noir | Schwarze Katze | Black cat
Malheur | Unglück | Bad luck
Hibou | Eule | Owl
Oiseau | Vogel | Bird
Plumes | Federn | Feathers
Squelette | Skelett | Skeleton
Os | Knochen | Bones
Corps | Körper | Body
Livres | Bücher | Books
Lire | Lesen | Read
Silence | Stille | Silence
Cachot | Kerker | Dungeon
Prison | Gefängnis | Prison
Cave | Keller | Cellar
Enfermer | Einsperren | Lock up
Procès | Gerichtsprozess | Trial
Juge | Richten | Judge
Tribunal | Gericht | Court
Secret | Geheimnis | Secret
Dire | Sagen | Tell
Garder | Behalten | Keep
Savoir | Wissen | Know
Tricher | Schummeln | Cheat
Jeu | Spiel | Game
Copier | Abschreiben | Copy
Retard | Verspätung | Being late
Attendre | Warten | Wait
Tôt | Früh | Early
Vacances | Ferien | Holidays
École | Schule | School
Été | Sommer | Summer
Partir | Wegfahren | Leave
Anniversaire | Geburtstag | Birthday
Gâteau | Kuchen | Cake
Bougies | Kerzen | Candles
Âge | Alter | Age
Ski | Ski | Skiing
Piste | Piste | Slope
Descendre | Hinunterfahren | Go down
Marmotte | Murmeltier | Marmot
Raclette | Raclette | Raclette
Pommes de terre | Kartoffeln | Potatoes
Fondre | Schmelzen | Melt
Téléphone | Telefon | Phone
Appeler | Anrufen | Call
Écran | Bildschirm | Screen
Parler | Sprechen | Talk
Ascenseur | Aufzug | Lift
Monter | Hochfahren | Go up
Escalier | Treppe | Stairs
Étage | Stockwerk | Floor
Clown | Clown | Clown
Cirque | Zirkus | Circus
Rire | Lachen | Laugh
Coiffeur | Friseursalon | Hairdresser
Cheveux | Haare | Hair
Couper | Schneiden | Cut
Ciseaux | Schere | Scissors
Camping | Camping | Camping
Tente | Zelt | Tent
Nature | Natur | Nature
Pizza | Pizza | Pizza
Italie | Italien | Italy
Ronde | Rund | Round
Zombie | Zombie | Zombie
Cerveau | Gehirn | Brain
Film | Film | Film
Sucre | Zucker | Sugar
Four | Ofen | Oven
Dessert | Nachtisch | Dessert
Moustique | Mücke | Mosquito
Piquer | Stechen | Bite
Insecte | Insekt | Insect
Ronfler | Schnarchen | Snore
Bruit | Lärm | Noise

Le guichet du greffier | Am Kanzleischalter | The Clerk’s Counter
« Le règlement a changé. Depuis quand ? Depuis maintenant. Au suivant ! » | „Die Vorschriften haben sich geändert. Seit wann? Seit jetzt. Weiter!“ | “The rules have changed. Since when? Since now. Next!”
Des sorciers présentent leur permis de balai. Accepte ou refuse, le plus vite possible. | Hexen und Zauberer zeigen ihren Besenschein. Nimm an oder lehn ab, so schnell du kannst. | Witches and wizards show their broom licence. Accept or refuse, as fast as you can.
Toutes les dix secondes, le greffier ajoute une règle. Les anciennes restent valables. | Alle zehn Sekunden kommt eine Regel dazu. Die alten gelten weiter. | Every ten seconds, the clerk adds a rule. The old ones still apply.
Un bon tampon rapporte 1 point. Une erreur en coûte 1 et bloque ton guichet un instant. | Ein richtiger Stempel bringt 1 Punkt. Ein Fehler kostet 1 und sperrt kurz deinen Schalter. | A correct stamp earns 1 point. A mistake costs 1 and blocks your counter for a moment.
Refuse : {1} | Ablehnen: {1} | Refuse: {1}
Sauf avec : {1} | Außer mit: {1} | Except with: {1}
Refuse aussi : {1} | Auch ablehnen: {1} | Also refuse: {1}
Accepte toujours : {1} | Immer annehmen: {1} | Always accept: {1}
Jour des contraires : tout est inversé ! | Tag des Gegenteils: Alles ist umgekehrt! | Opposite day: everything is reversed!
un chapeau pointu | Spitzhut | a pointed hat
un chapeau melon | Melone | a bowler hat
un bonnet | Wollmütze | a woolly hat
une barbe | Bart | a beard
des lunettes | Brille | glasses
un balai rouge | roter Besen | a red broom
un balai bleu | blauer Besen | a blue broom
un balai jaune | gelber Besen | a yellow broom
un chat | Katze | a cat
un hibou | Eule | an owl
une chèvre | Ziege | a goat
un permis sans signature | Schein ohne Unterschrift | an unsigned licence
Permis de balai | Besenschein | Broom licence
Signature | Unterschrift | Signature
Refuser | Ablehnen | Refuse
Accepter | Annehmen | Accept
Accepté | Angenommen | Accepted
Refusé | Abgelehnt | Refused
Le guichet ferme | Der Schalter schließt | The counter is closing
Décret {1} sur 5 | Erlass {1} von 5 | Decree {1} of 5
Règlement du jour | Vorschriften des Tages | Rules of the day
ferme | schließt | closing
tamponne… | stempelt… | stamping…
Un permis arrive sur ton téléphone. Regarde le règlement, puis accepte ou refuse. | Ein Schein kommt auf dein Handy. Lies die Vorschriften, dann nimm an oder lehn ab. | A licence arrives on your phone. Check the rules, then accept or refuse.
Toutes les dix secondes, une règle s’ajoute. Ici, le balai rouge sauve le chapeau pointu. | Alle zehn Sekunden kommt eine Regel dazu. Hier rettet der rote Besen den Spitzhut. | Every ten seconds, a rule is added. Here, the red broom saves the pointed hat.
Regarde tout : le chapeau, le balai, l’animal, et même la signature. | Schau alles an: den Hut, den Besen, das Tier und sogar die Unterschrift. | Check everything: the hat, the broom, the animal, and even the signature.
À la fin, tout est inversé. Un bon tampon : 1 point. Une erreur : 1 point de moins, et une seconde perdue. | Am Schluss ist alles umgekehrt. Ein richtiger Stempel: 1 Punkt. Ein Fehler: 1 Punkt weniger und eine Sekunde verloren. | At the end, everything is reversed. A correct stamp: 1 point. A mistake: 1 point less, and a second lost.
sur 7 | von 7 | out of 7
Le greffier approuve. Il ne le montrera pas. | Die Kanzlei ist zufrieden. Zeigen wird sie es nicht. | The clerk approves. Not that you’d notice.
Lis la dernière règle à voix haute, cela aide. | Lies die letzte Regel laut vor, das hilft. | Read the last rule out loud, it helps.

En trois gestes | In drei Handgriffen | Three Moves
La séquence d’étoiles | Die Sternenfolge | The Star Sequence
Botanique | Kräuterkunde | Herbology
Cours de botanique : l’hiver, les plantes dorment ici, au chaud. Arrête-toi pour le goûter : +5 Batzen. | Kräuterkunde: Im Winter schlafen die Pflanzen hier im Warmen. Bleib zum Zvieri stehen: +5 Batzen. | Herbology class: in winter the plants sleep here, in the warm. Stop for a snack: +5 Batzen.
« Une tasse, un sort, une cloche. Trois gestes au plus. Au quatrième, elle vous mord. » | «Eine Tasse, ein Zauber, eine Glocke. Höchstens drei Handgriffe. Beim vierten beißt sie.» | “A cup, a spell, a bell. Three moves at most. On the fourth, it bites.”
« Le ciel se répète depuis quatre milliards d’années. Vous, essayez au moins une fois. » | «Der Himmel wiederholt sich seit vier Milliarden Jahren. Versuchen Sie es wenigstens einmal.» | “The sky has been repeating itself for four billion years. Try it at least once.”
Transforme l’objet de départ pour qu’il ressemble exactement au modèle. | Verwandle den Gegenstand, bis er genau wie die Vorlage aussieht. | Transform the starting object until it looks exactly like the model.
Chaque bouton montre ce que ton objet va devenir. Trois gestes au plus, et l’ordre compte. | Jede Taste zeigt, was aus deinem Gegenstand wird. Höchstens drei Handgriffe, und die Reihenfolge zählt. | Each button shows what your object will become. Three moves at most, and the order matters.
Tu peux revenir en arrière quand tu veux. La première maison marque 4 points, puis 3, 2 et 1. | Du kannst jederzeit zurück. Das erste Haus bekommt 4 Punkte, dann 3, 2 und 1. | You can go back whenever you like. The first house scores 4 points, then 3, 2 and 1.
À la télé, les étoiles s’allument l’une après l’autre. Retiens leur ordre. | Auf dem Fernseher leuchten die Sterne nacheinander auf. Merk dir die Reihenfolge. | On the TV, the stars light up one after the other. Remember the order.
Refais-le sur ton téléphone. À la première erreur, tu t’arrêtes. | Mach es auf deinem Handy nach. Beim ersten Fehler ist Schluss. | Repeat it on your phone. You stop at the first mistake.
1 point par étoile juste, et 2 de plus si tout est juste. À la fin, il faut la refaire à l’envers ! | 1 Punkt pro richtigen Stern, und 2 mehr, wenn alles stimmt. Am Schluss geht es rückwärts! | 1 point per correct star, and 2 more if it is all correct. At the end, you have to do it backwards!
Gonflette | Aufpumpen | Pump Up
Rikiki | Winzling | Teeny Tiny
Givre | Raureif | Frost
Braise | Glut | Ember
Haute couture | Haute Couture | Haute Couture
Goûter | Zvieri | Snack Time
Spores | Sporen | Spores
Plumage | Gefieder | Plumage
Barbier | Barbier | Barber
Ding dong | Ding Dong | Ding Dong
Contraire | Gegenteil | Opposite
grand et vert | groß und grün | big and green
petit et jaune | klein und gelb | small and yellow
bleu | blau | blue
rouge, sans rien dessus | rot, ohne Beiwerk | red, nothing on it
petit chapeau | kleiner Hut | small hat
tasse, sans rien dessus | Tasse, ohne Beiwerk | cup, nothing on it
grand champignon | großer Pilz | big mushroom
des ailes, et violet | Flügel, und violett | wings, and purple
une moustache | ein Schnurrbart | a moustache
cloche jaune | gelbe Glocke | yellow bell
change la taille | ändert die Größe | changes the size
ne change rien | ändert nichts | changes nothing
Ton objet | Dein Gegenstand | Your object
Modèle | Vorlage | Model
Au départ | Am Anfang | At the start
En {1} gestes | In {1} Handgriffen | In {1} moves
Objet {1} sur {2} | Gegenstand {1} von {2} | Object {1} of {2}
Exactement pareil. Bravo ! | Genau gleich. Bravo! | Exactly the same. Well done!
Trois gestes, et ce n’est pas encore ça. Reviens en arrière. | Drei Handgriffe, und es stimmt noch nicht. Geh zurück. | Three moves, and it is not right yet. Go back.
Retour en arrière | Einen Schritt zurück | One step back
Tout refaire | Von vorn | Start over
{1} a trouvé en premier. | {1} hat es zuerst gefunden. | {1} found it first.
Personne n’a trouvé. Voici la solution. | Niemand hat es gefunden. Hier ist die Lösung. | Nobody found it. Here is the solution.
trouvé ! | gefunden! | found it!
1re | 1. | 1st
La solution | Die Lösung | The solution
Trouvé ! +{1} | Gefunden! +{1} | Found it! +{1}
Les autres cherchent encore… | Die anderen suchen noch… | The others are still searching…
une rhubarbe chauve | ein kahler Rhabarber | a bald rhubarb
un edelweiss de combat | ein Kampf-Edelweiss | a combat edelweiss
une ortie chatouilleuse | eine kitzlige Brennnessel | a ticklish nettle
un géranium espion | eine Spionage-Geranie | a spy geranium
une mandragore enrhumée | eine verschnupfte Alraune | a mandrake with a cold
une gentiane insomniaque | ein schlafloser Enzian | an insomniac gentian
un cactus câlin | ein Kuschelkaktus | a cuddly cactus
un sapin nain vexé | eine beleidigte Zwergtanne | an offended dwarf fir
une carotte volante | ein fliegendes Rüebli | a flying carrot
un poireau diplômé | ein diplomierter Lauch | a graduate leek
Une rhubarbe chauve | Ein kahler Rhabarber | A bald rhubarb
Un edelweiss de combat | Ein Kampf-Edelweiss | A combat edelweiss
Une ortie chatouilleuse | Eine kitzlige Brennnessel | A ticklish nettle
Un géranium espion | Eine Spionage-Geranie | A spy geranium
Une mandragore enrhumée | Eine verschnupfte Alraune | A mandrake with a cold
Une gentiane insomniaque | Ein schlafloser Enzian | An insomniac gentian
Un cactus câlin | Ein Kuschelkaktus | A cuddly cactus
Un sapin nain vexé | Eine beleidigte Zwergtanne | An offended dwarf fir
Une carotte volante | Ein fliegendes Rüebli | A flying carrot
Un poireau diplômé | Ein diplomierter Lauch | A graduate leek
Elle perd ses feuilles dès qu’on la regarde. | Er verliert die Blätter, sobald man ihn ansieht. | It loses its leaves as soon as you look at it.
Il donne des coups de pétale. | Es teilt Blütenhiebe aus. | It throws petal punches.
Elle rit avant de piquer. | Sie lacht, bevor sie brennt. | It laughs before it stings.
Il écoute tout depuis le balcon. | Sie hört vom Balkon aus alles mit. | It hears everything from the balcony.
Elle éternue au lieu de hurler. | Sie niest, statt zu schreien. | It sneezes instead of screaming.
Elle fleurit à trois heures du matin. | Er blüht um drei Uhr morgens. | It blooms at three in the morning.
Il réclame un bisou. Méfie-toi. | Er will ein Küsschen. Vorsicht. | It wants a kiss. Beware.
Il mesure douze centimètres et ne veut pas en parler. | Sie ist zwölf Zentimeter groß und will nicht darüber reden. | It is twelve centimetres tall and does not want to talk about it.
Elle part vers le sud en octobre. | Es zieht im Oktober nach Süden. | It flies south in October.
Il a étudié le droit magique à Berne. | Er hat in Bern Zauberrecht studiert. | It studied magical law in Bern.
Fridolin, le fantôme | Fridolin, das Gespenst | Fridolin, the ghost
La directrice Grison | Direktorin Grison | Headmistress Grison
« C’est {1}. Point. » | «Das ist {1}. Punkt.» | “It’s {1}. Full stop.”
« C’est {1}. J’ai vérifié deux fois. » | «Das ist {1}. Ich habe zweimal nachgesehen.» | “It’s {1}. I checked twice.”
« Parole de gobelin : c’est {1} ! » | «Koboldehrenwort: Das ist {1}!» | “Goblin’s honour: it’s {1}!”
« C’est {1}, et je ne mens jamais, moi ! » | «Das ist {1}, und ich lüge nie!» | “It’s {1}, and I never lie!”
« C’est {1}, évidemment. » | «Das ist {1}, natürlich.» | “It’s {1}, of course.”
« Facile ! C’est {1}. » | «Ganz einfach! Das ist {1}.» | “Easy! It’s {1}.”
« Euh… attendez… c’est {1} ? » | «Äh… Moment… das ist {1}?» | “Er… wait… it’s {1}?”
« C’est… comment dire… oui, voilà, c’est {1}. » | «Das ist… wie soll ich sagen… ja, genau, das ist {1}.» | “It’s… how shall I put it… yes, that’s it, it’s {1}.”
« C’est {1}. » | «Das ist {1}.» | “It’s {1}.”
« Il me semble que c’est {1}. » | «Mir scheint, das ist {1}.» | “It seems to me that it’s {1}.”
« C’est {1}. Un cadeau de ma cousine d’Olten, celle qui a deux chats et un vélo. » | «Das ist {1}. Ein Geschenk meiner Cousine aus Olten, der mit den zwei Katzen und dem Velo.» | “It’s {1}. A present from my cousin in Olten, the one with two cats and a bicycle.”
« C’est {1}. Je l’ai achetée un mardi, il pleuvait, le vendeur avait un très joli gilet. » | «Das ist {1}. Gekauft an einem Dienstag, es regnete, der Verkäufer trug ein sehr hübsches Gilet.» | “It’s {1}. I bought it on a Tuesday, it was raining, the shopkeeper had a very nice waistcoat.”
« C’est {1} ! » | «Das ist {1}!» | “It’s {1}!”
Pot {1} sur {2} | Topf {1} von {2} | Pot {1} of {2}
{1} regarde sous le voile… | {1} schaut unter das Tuch… | {1} is looking under the cloth…
Vérité ou bluff ? Préparez-vous à regarder ses yeux. | Wahrheit oder Bluff? Schaut gleich genau in die Augen. | Truth or bluff? Get ready to watch their eyes.
parle pour {1} | spricht für {1} | speaks for {1}
Vérité | Wahrheit | Truth
Mensonge | Lüge | Lie
Vérité ! | Wahrheit! | Truth!
Mensonge ! | Gelogen! | A lie!
a trompé {1} | {1} getäuscht | fooled {1}
prépare sa phrase… | bereitet sich vor… | preparing…
attend les votes | wartet auf die Stimmen | waiting for votes
observe | beobachtet | watching
a voté | hat abgestimmt | has voted
{1} maison(s) trompée(s) ! | {1} {1|Haus|Häuser} getäuscht! | {1} {1|house|houses} fooled!
Personne n’est tombé dans le piège | Niemand ist darauf hereingefallen | Nobody fell for it
Raté… | Daneben… | Missed…
C’était la vérité. | Es war die Wahrheit. | It was the truth.
C’était un mensonge. | Es war eine Lüge. | It was a lie.
Sous le voile, il y a | Unter dem Tuch ist | Under the cloth there is
Choisis ce que tu annonces, puis dis-le à voix haute. | Wähl, was du ansagst, und sag es dann laut. | Choose what you announce, then say it out loud.
un mensonge | eine Lüge | a lie
{1} tient le pot | {1} hält den Topf | {1} is holding the pot
Observe bien son visage. | Beobachte das Gesicht genau. | Watch their face closely.
{1} parle pour toi | {1} spricht für dich | {1} speaks for you
Les autres votent. | Die anderen stimmen ab. | The others are voting.
Garde ton sérieux | Bleib ernst | Keep a straight face
Tu y crois ? | Glaubst du das? | Do you believe it?
Tu y crois | Du glaubst es | You believe it
Tu n’y crois pas | Du glaubst es nicht | You don’t believe it
Plus petite | Kleiner | Smaller
Entre les deux | Dazwischen | In between
Plus grande | Größer | Taller
Tout | Alles | All
seulement {1} | nur {1} | only {1}
de {1} à {2} | {1} bis {2} | {1} to {2}
Ne rien miser | Nichts setzen | Bet nothing
Dernière plante : tout est permis | Letzte Pflanze: alles ist erlaubt | Last plant: anything goes
Plante {1} sur {2} | Pflanze {1} von {2} | Plant {1} of {2}
Elle pousse… | Er wächst… | It is growing…
{1} : plus petite ! | {1}: kleiner! | {1}: smaller!
{1} : entre les deux ! | {1}: dazwischen! | {1}: in between!
{1} : plus grande ! | {1}: größer! | {1}: taller!
a misé | hat gesetzt | has bet
mise {1} | setzt {1} | bets {1}
ne mise rien | setzt nichts | bets nothing
graine(s) | Samen | seeds
Gagné ! | Gewonnen! | You win!
Perdu… | Verloren… | You lose…
Rien misé | Nichts gesetzt | No bet
{1} graine(s) sur | {1} Samen auf | {1} {1|seed|seeds} on
Tu ne mises rien | Du setzt nichts | You bet nothing
Regarde la tige pousser… | Schau zu, wie der Stängel wächst… | Watch the stem grow…
Étoile {1} | Stern {1} | Star {1}
Dernière séquence : à l’envers ! | Letzte Folge: rückwärts! | Last sequence: backwards!
Séquence {1} sur {2} | Folge {1} von {2} | Sequence {1} of {2}
Attention : il faudra la refaire à l’envers ! | Achtung: Ihr müsst sie rückwärts nachmachen! | Careful: you will have to repeat it backwards!
Regardez bien : {1} étoiles | Schaut gut hin: {1} Sterne | Watch closely: {1} stars
À l’envers ! Commencez par la dernière. | Rückwärts! Beginnt mit dem letzten Stern. | Backwards! Start with the last one.
À vous, sur votre téléphone | Ihr seid dran, auf dem Handy | Your turn, on your phones
Voici le bon ordre. | Das ist die richtige Reihenfolge. | Here is the right order.
Personne ne l’a eue en entier. La voici. | Niemand hat sie ganz geschafft. Hier ist sie. | Nobody got all of it. Here it is.
regarde le ciel | schaut in den Himmel | watching the sky
refait la suite… | macht die Folge nach… | repeating the sequence…
{1} sur {2} | {1} von {2} | {1} of {2}
À l’envers, cette fois ! | Diesmal rückwärts! | Backwards this time!
Regarde le ciel | Schau in den Himmel | Watch the sky
Retiens l’ordre, puis commence par la dernière étoile. | Merk dir die Reihenfolge und beginn mit dem letzten Stern. | Remember the order, then start with the last star.
La suite s’allume sur la télé. | Die Folge leuchtet auf dem Fernseher auf. | The sequence lights up on the TV.
Parfait ! | Perfekt! | Perfect!
Le bon ordre | Die richtige Reihenfolge | The right order
Séquence complète ! | Ganze Folge geschafft! | Full sequence!
{1} étoile(s) juste(s) | {1} {1|Stern|Sterne} richtig | {1} {1|star|stars} correct
À l’envers ! | Rückwärts! | Backwards!
Refais la suite | Mach die Folge nach | Repeat the sequence
À gauche, ton objet. À droite, le modèle. Il faut qu’ils deviennent exactement pareils. | Links dein Gegenstand, rechts die Vorlage. Am Ende müssen beide genau gleich sein. | Your object is on the left, the model on the right. They must become exactly the same.
Chaque bouton montre l’objet avant et après. Ici, Gonflette agrandit, mais rend vert. | Jede Taste zeigt den Gegenstand vorher und nachher. Aufpumpen macht ihn groß, aber auch grün. | Each button shows the object before and after. Here, Pump Up makes it bigger, but green.
L’ordre compte. Gonflette puis Givre : une grande tasse bleue, comme le modèle ! | Die Reihenfolge zählt. Aufpumpen, dann Raureif: eine große blaue Tasse, wie die Vorlage! | The order matters. Pump Up then Frost: a big blue cup, like the model!
Trois gestes au plus, mais tu peux toujours revenir en arrière. Plus tu trouves vite, plus tu marques. | Höchstens drei Handgriffe, aber du kannst immer zurück. Je schneller du es findest, desto mehr Punkte. | Three moves at most, but you can always go back. The faster you find it, the more you score.
Mise 1 à 5 graines sur une zone. Le chiffre doré dit ce que rapporte chaque graine misée. | Setz 1 bis 5 Samen auf eine Zone. Die goldene Zahl zeigt, was jeder gesetzte Samen bringt. | Bet 1 to 5 seeds on a zone. The golden number shows what each seed pays.
La plante pousse. Personne ne sait où elle va s’arrêter. | Die Pflanze wächst. Niemand weiß, wo sie aufhört. | The plant grows. Nobody knows where it will stop.
Bonne zone : tu gagnes. Mauvaise zone : tes graines sont perdues. Six plantes, et tout est permis à la dernière. | Richtige Zone: Du gewinnst. Falsche Zone: Deine Samen sind weg. Sechs Pflanzen, und bei der letzten ist alles erlaubt. | Right zone: you win. Wrong zone: your seeds are lost. Six plants, and anything goes on the last one.
Les étoiles s’allument l’une après l’autre sur la télé. Retiens leur ordre. | Die Sterne leuchten nacheinander auf dem Fernseher auf. Merk dir die Reihenfolge. | The stars light up one after the other on the TV. Remember the order.
Ton téléphone montre la même constellation. Touche les étoiles dans le même ordre. | Dein Handy zeigt dasselbe Sternbild. Berühr die Sterne in derselben Reihenfolge. | Your phone shows the same constellation. Tap the stars in the same order.
1 point par étoile juste, et 2 de plus si tout est juste. À la première erreur, tu t’arrêtes. | 1 Punkt pro richtigen Stern, und 2 mehr, wenn alles stimmt. Beim ersten Fehler ist Schluss. | 1 point per correct star, and 2 more if it is all correct. You stop at the first mistake.
La suite s’allonge à chaque manche. Et la dernière se refait à l’envers ! | Die Folge wird jede Runde länger. Und die letzte geht rückwärts! | The sequence gets longer every round. And the last one is played backwards!
Oui ! Dans l’autre sens, la tasse finit verte : l’ordre compte. | Ja! Andersherum wird die Tasse grün: Die Reihenfolge zählt. | Yes! The other way round, the cup ends up green: the order matters.
Fais une grande tasse bleue. Touche un sort pour l’essayer. | Mach eine große blaue Tasse. Berühr einen Zauber, um ihn auszuprobieren. | Make a big blue cup. Tap a spell to try it.
Raté : c’était un cactus câlin. Il avait bafouillé ! | Daneben: Es war ein Kuschelkaktus. Er hat gestottert! | Missed: it was a cuddly cactus. He stammered!
Bien vu ! C’était un cactus câlin. | Gut erkannt! Es war ein Kuschelkaktus. | Well spotted! It was a cuddly cactus.
Parfait, trois sur trois. En jeu, la suite s’allonge. | Perfekt, drei von drei. Im Spiel wird die Folge länger. | Perfect, three out of three. In the game, the sequence gets longer.
Pas dans cet ordre. Regarde bien la suite avant de toucher. | Nicht in dieser Reihenfolge. Schau dir die Folge genau an, bevor du tippst. | Not in that order. Watch the sequence carefully before tapping.
Regarde la suite, puis refais-la. | Schau dir die Folge an und mach sie nach. | Watch the sequence, then repeat it.
Où joue-t-on ce soir ? | Wo spielen wir heute Abend? | Where shall we play tonight?
Le château | Das Schloss | The castle
Trouver l’étoile | Den Stern finden | Find the star
Seize salles qui bougent, trois boutiques et un fantôme voleur. L’étoile change de place à chaque achat. | Sechzehn Räume, die sich bewegen, drei Läden und ein diebisches Gespenst. Der Stern wechselt nach jedem Kauf den Platz. | Sixteen moving rooms, three shops and a thieving ghost. The star moves after every purchase.
Le village alpin | Das Alpendorf | The alpine village
Investir dans les commerces | In Geschäfte investieren | Invest in the shops
Place tes Batzen dans les commerces. Qui a mis le plus en est propriétaire, et chacun vaut de 1 à 3 étoiles. | Leg deine Batzen in den Geschäften an. Wer am meisten angelegt hat, besitzt sie. Jedes ist 1 bis 3 Sterne wert. | Put your Batzen into the shops. Whoever has put in the most owns them, and each is worth 1 to 3 stars.
Le HMS Express | Der HMS-Express | The HMS Express
Remonter le train | Bis zur Lok vorrücken | Work your way up the train
Du dernier wagon à la locomotive, par les couloirs ou par les toits. Le chef de train y vend les étoiles. | Vom letzten Wagen bis zur Lokomotive, durch die Gänge oder über die Dächer. Dort verkauft der Zugchef die Sterne. | From the last carriage to the engine, through the corridors or over the roofs. The conductor sells the stars there.
Le lac aux étoiles | Der Sternensee | The lake of stars
Pêcher et aborder | Fischen und entern | Fish and board
La forêt suspendue | Der hängende Wald | The hanging forest
Grimper jusqu’au village | Bis zum Dorf hinaufklettern | Climb up to the village
Quatre étages, du sous-bois au village du peuple oiseau. L’étoile change de place à chaque achat, et des marmottes te renvoient en bas. | Vier Stockwerke, vom Unterholz bis zum Dorf des Vogelvolks. Der Stern wechselt nach jedem Kauf den Platz, und Murmeltiere schicken dich wieder nach unten. | Four levels, from the undergrowth to the village of the bird people. The star moves after every purchase, and marmots send you back down.
Les autres plateaux | Die anderen Spielbretter | The other boards
Mêmes dés, mêmes objets, mêmes mini-jeux. Seule change la façon de gagner des étoiles. La maison dernière au classement choisit le mini-jeu parmi trois. | Gleiche Würfel, gleiche Gegenstände, gleiche Minispiele. Nur die Sterne gewinnt man anders. Das letztplatzierte Haus wählt eines von drei Minispielen. | Same dice, same items, same mini-games. Only the way to win stars changes. The house in last place picks one of three mini-games.
Passe devant un commerce pour y placer des Batzen. La maison qui a placé le plus en est propriétaire. | Geh an einem Geschäft vorbei, um dort Batzen anzulegen. Es gehört dem Haus, das am meisten angelegt hat. | Pass a shop to put Batzen into it. The house that has put in the most owns it.
Un commerce vaut 1 étoile, puis 2 dès 20 Batzen placés en tout, toutes maisons confondues, et 3 dès 50. On peut donc te le reprendre jusqu’au bout. | Ein Geschäft ist 1 Stern wert, ab 20 angelegten Batzen aller Häuser zusammen 2 und ab 50 sogar 3. Man kann es dir also bis zum Schluss wegnehmen. | A shop is worth 1 star, then 2 from 20 Batzen in total, all houses together, and 3 from 50. So it can be taken from you right to the end.
La luge te dépose où tu veux, la grand-tante place pour toi, et le gobelin pique dans la part des autres. | Der Schlitten bringt dich, wohin du willst, die Großtante legt für dich an, und der Kobold bedient sich bei den anderen. | The sledge drops you where you like, the great-aunt invests for you, and the goblin helps himself to the others’ shares.
Remonte du dernier wagon à la locomotive. Le chef de train y vend une étoile pour {1} Batzen, puis tu repars de l’arrière. | Rück vom letzten Wagen bis zur Lokomotive vor. Dort verkauft der Zugchef einen Stern für {1} Batzen, dann beginnst du wieder hinten. | Go from the last carriage to the engine. The conductor sells a star there for {1} Batzen, then you start again from the back.
Le couloir a des boutiques. Le toit est plus court, mais gare aux tunnels. | Im Gang gibt es Läden. Der Weg über das Dach ist kürzer, aber Vorsicht vor den Tunneln. | The corridor has shops. The roof is shorter, but beware of the tunnels.
Un sort peut envoyer le wagon de tête en queue de train, avec tout le monde dedans. | Ein Zauber kann den vordersten Wagen ans Zugende schicken, mit allen, die darin sind. | A spell can send the front carriage to the back of the train, with everyone in it.
Le dé donne une portée : choisis où aller. Passe sur une étoile pour la pêcher. Après chaque bateau, le courant la pousse d’une case, dans le sens de sa flèche. | Der Würfel gibt die Reichweite an: Wähl dein Ziel. Fahr über einen Stern, um ihn herauszufischen. Nach jedem Boot treibt ihn die Strömung ein Feld weiter, in Pfeilrichtung. | The die gives your range: choose where to go. Pass over a star to fish it out. After each boat, the current pushes it one space, the way its arrow points.
Arrête-toi sur un autre bateau pour l’aborder : la plus haute au dé prend une étoile à bord. Un ponton met tes étoiles à l’abri. | Halt auf einem anderen Boot, um es zu entern: Wer höher würfelt, nimmt einen Stern von Bord. An einem Steg sind deine Sterne sicher. | Stop on another boat to board it: the higher roll takes a star from on board. A jetty keeps your stars safe.
Quatre étages, du sous-bois au village suspendu. Passe sur l’étoile avec {1} Batzen pour l’acheter. Elle change ensuite de place. | Vier Stockwerke, vom Unterholz bis zum hängenden Dorf. Geh mit {1} Batzen über den Stern, um ihn zu kaufen. Danach wechselt er den Platz. | Four levels, from the undergrowth to the hanging village. Pass over the star with {1} Batzen to buy it. Then it moves elsewhere.
Pour 5 Batzen, un vieil arbre te catapulte à l’étage du dessus. | Für 5 Batzen schleudert dich ein alter Baum ein Stockwerk höher. | For 5 Batzen, an old tree catapults you up one level.
Les marmottes renvoient tout un étage en bas. Et un sentier caché mène à une étoile gratuite. | Die Murmeltiere schicken ein ganzes Stockwerk nach unten. Und ein versteckter Pfad führt zu einem kostenlosen Stern. | The marmots send a whole level back down. And a hidden path leads to a free star.
L’auberge du Bouquetin | Gasthaus Steinbock | The Ibex Inn
Auberge | Gasthaus | Inn
La fromagerie | Die Käserei | The cheese dairy
Fromagerie | Käserei | Dairy
Le café du belvédère | Das Aussichtscafé | The viewpoint café
Belvédère | Aussicht | Viewpoint
L’atelier de balais | Die Besenwerkstatt | The broom workshop
Balais | Besen | Brooms
La boulangerie | Die Bäckerei | The bakery
Boulangerie | Bäckerei | Bakery
Le tailleur magique | Der Zauberschneider | The magic tailor
Tailleur | Schneider | Tailor
La confiserie | Die Confiserie | The sweet shop
Confiserie | Confiserie | Sweets
Épicerie du village | Dorfladen | Village grocery
Guichet des gobelins | Koboldschalter | Goblin counter
Fourgon à bagages | Gepäckwagen | Luggage van
Wagon-restaurant | Speisewagen | Dining car
Wagon-couchettes | Liegewagen | Sleeping car
Wagon-salon | Salonwagen | Lounge car
Wagon-salon des gobelins | Salonwagen der Kobolde | Goblins’ lounge car
Compartiments | Abteilwagen | Compartments
Locomotive | Lokomotive | Engine
Contrôle des billets | Fahrkartenkontrolle | Ticket inspection
Par le toit | Übers Dach | Over the roof
Par le couloir | Durch den Gang | Through the corridor
Ponton de l’épicerie | Steg des Krämers | Grocery jetty
Ponton des gobelins | Koboldsteg | Goblin jetty
Marché suspendu | Hängender Markt | Hanging market
Souche des gobelins | Koboldstumpf | Goblin stump
Orties | Brennnesseln | Nettles
Commerce | Geschäft | Shop
En passant devant, tu peux y placer des Batzen. Qui a mis le plus en est propriétaire. | Im Vorbeigehen kannst du Batzen anlegen. Wer am meisten angelegt hat, besitzt es. | As you pass, you can put Batzen into it. Whoever has put in the most owns it.
La luge-taxi | Das Schlittentaxi | The sledge taxi
Arrête-toi : elle te dépose devant le commerce de ton choix. | Halt hier: Er bringt dich zu einem Geschäft deiner Wahl. | Stop here: it drops you in front of the shop of your choice.
La ruse du gobelin | Die List des Kobolds | The goblin’s trick
Arrête-toi : il prend jusqu’à 10 Batzen dans un placement d’une autre maison, et te les donne. | Halt hier: Er nimmt bis zu 10 Batzen aus der Anlage eines anderen Hauses und gibt sie dir. | Stop here: he takes up to 10 Batzen from another house’s share and gives them to you.
La grand-tante | Die Großtante | The great-aunt
Arrête-toi : elle place 15 Batzen pour toi, dans un commerce au hasard. | Halt hier: Sie legt 15 Batzen für dich an, in einem zufälligen Geschäft. | Stop here: she invests 15 Batzen for you, in a random shop.
Boutique | Laden | Shop
Elle ouvre au passage. Un achat par visite. | Er öffnet im Vorbeigehen. Ein Kauf pro Besuch. | It opens as you pass. One purchase per visit.
La locomotive | Die Lokomotive | The engine
Le chef de train vend une étoile, puis tu repars du dernier wagon. | Der Zugchef verkauft einen Stern, dann beginnst du wieder im letzten Wagen. | The conductor sells a star, then you start again from the last carriage.
Tunnel | Tunnel | Tunnel
Si tu t’arrêtes ici, sur le toit, tu retournes au dernier wagon. | Wenn du hier auf dem Dach anhältst, musst du zurück in den letzten Wagen. | If you stop here, on the roof, you go back to the last carriage.
Le wagon qui saute | Der springende Wagen | The jumping carriage
Arrête-toi : le wagon de tête passe en queue de train, avec ses passagers. | Halt hier: Der vorderste Wagen kommt ans Zugende, samt Fahrgästen. | Stop here: the front carriage moves to the back of the train, with its passengers.
Le voleur | Der Dieb | The thief
Arrête-toi : devine son wagon parmi trois, et gagne 20 Batzen. | Halt hier: Errate seinen Wagen unter dreien und gewinn 20 Batzen. | Stop here: guess his carriage out of three and win 20 Batzen.
Arrêt en gare | Halt am Bahnhof | Station stop
Arrête-toi : descendre est risqué, mais une étoile gratuite t’attend une fois sur deux. | Halt hier: Aussteigen ist riskant, aber jedes zweite Mal wartet ein kostenloser Stern. | Stop here: getting off is risky, but half the time a free star is waiting.
Ponton | Steg | Jetty
Eau libre | Offenes Wasser | Open water
Rien à signaler. | Nichts Besonderes. | Nothing to report.
Le tourbillon | Der Strudel | The whirlpool
Arrête-toi : +8 Batzen, puis il te recrache plus loin. | Halt hier: +8 Batzen, dann spuckt er dich weiter weg wieder aus. | Stop here: +8 Batzen, then it spits you out further away.
Le vieil arbre | Der alte Baum | The old tree
En passant, paie 5 Batzen : il te catapulte à l’étage du dessus. | Zahl im Vorbeigehen 5 Batzen: Er schleudert dich ein Stockwerk höher. | As you pass, pay 5 Batzen: it catapults you up one level.
Les marmottes | Die Murmeltiere | The marmots
Arrête-toi : elles font rouler des troncs, et tout l’étage retourne en bas. | Halt hier: Sie rollen Baumstämme, und das ganze Stockwerk muss nach unten. | Stop here: they roll logs, and the whole level goes back down.
Ronces | Dornen | Brambles
−8 Batzen si tu t’y arrêtes. | −8 Batzen, wenn du hier anhältst. | −8 Batzen if you stop here.
−{1} Batzen si tu t’y arrêtes. | −{1} Batzen, wenn du hier anhältst. | −{1} Batzen if you stop here.
Le sentier caché | Der versteckte Pfad | The hidden path
Arrête-toi : il mène à une étoile gratuite. | Halt hier: Er führt zu einem kostenlosen Stern. | Stop here: it leads to a free star.
L’étoile du sentier | Der Stern am Pfad | The star on the path
Gratuite pour qui arrive jusqu’ici. | Kostenlos für alle, die es bis hierher schaffen. | Free for whoever gets this far.
Plus un Batzen à placer | Kein Batzen mehr zum Anlegen | Not a Batzen left to invest
{1} Batzen placés : {2} | {1} Batzen angelegt: {2} | {1} Batzen invested: {2}
Changement de patron ! | Neuer Chef! | Change of boss!
Nouveau propriétaire ! | Neuer Besitzer! | New owner!
Le commerce s’agrandit ! | Das Geschäft wird größer! | The shop is growing!
Le commerce rétrécit… | Das Geschäft schrumpft… | The shop is shrinking…
{1} : {2}, {3} étoile(s). | {1}: {2}, {3} {3|Stern|Sterne}. | {1}: {2}, {3} {3|star|stars}.
En luge ! | Auf den Schlitten! | Sledge time!
La grand-tante de l’Oberland | Die Großtante aus dem Oberland | The great-aunt from the Oberland
« Tiens, mon petit. {1} Batzen, bien placés. » {2} reçoit une part : {3}. | «Hier, mein Schatz. {1} Batzen, gut angelegt.» {2} bekommt einen Anteil: {3}. | “Here you are, dear. {1} Batzen, well invested.” {2} gets a share: {3}.
« Rien à prendre chez les autres. Quelle époque. » | «Bei den anderen gibt es nichts zu holen. Was für Zeiten.» | “Nothing to take from the others. What times we live in.”
Il prend {1} Batzen dans la part de {2} : {3}. | Er nimmt {1} Batzen aus dem Anteil von {2}: {3}. | He takes {1} Batzen from {2}’s share: {3}.
{1} : moins {2} Batzen | {1}: minus {2} Batzen | {1}: minus {2} Batzen
Le wagon de tête se détache ! | Der vorderste Wagen löst sich! | The front carriage is coming loose!
Tunnel ! | Tunnel! | Tunnel!
« Baissez la tête ! » Retour au dernier wagon : {1}. | «Köpfe runter!» Zurück in den letzten Wagen: {1}. | “Mind your heads!” Back to the last carriage: {1}.
« Baissez la tête ! » Personne n’était sur les toits. | «Köpfe runter!» Niemand war auf den Dächern. | “Mind your heads!” Nobody was on the roofs.
Bon voyage ! | Gute Reise! | Have a good trip!
« Et maintenant, laissez passer les autres. » {1} repart du dernier wagon. | «Und jetzt lassen Sie die anderen durch.» {1} beginnt wieder im letzten Wagen. | “And now, let the others through.” {1} starts again from the last carriage.
« Prenez au moins un chocolat. » {1} repart du dernier wagon avec 6 Batzen. | «Nehmen Sie wenigstens eine Schokolade.» {1} beginnt mit 6 Batzen wieder im letzten Wagen. | “At least have a chocolate.” {1} starts again from the last carriage with 6 Batzen.
Attrapé ! | Erwischt! | Caught!
Raté ! | Daneben! | Missed!
Le voleur se cachait ici : {1}. | Der Dieb hat sich hier versteckt: {1}. | The thief was hiding here: {1}.
À l’heure ! | Pünktlich! | Right on time!
Le train repart sans toi ! | Der Zug fährt ohne dich ab! | The train leaves without you!
{1} remonte avec une étoile. | {1} steigt mit einem Stern wieder ein. | {1} gets back on with a star.
{1} rattrape de justesse le dernier wagon. | {1} erwischt gerade noch den letzten Wagen. | {1} just manages to catch the last carriage.
Une étoile à bord ! | Ein Stern an Bord! | A star on board!
Le courant la pousse droit dans le filet de {1}. | Die Strömung treibt ihn direkt ins Netz von {1}. | The current pushes it straight into {1}’s net.
{1} la pêche au vol. | {1} fischt ihn im Vorbeifahren heraus. | {1} fishes it out on the way past.
{1} étoiles à l’abri | {1} Sterne in Sicherheit | {1} stars safe
Une étoile à l’abri | Ein Stern in Sicherheit | One star safe
Il avale la moitié des Batzen de {1} : {2}. | Er verschluckt die Hälfte der Batzen von {1}: {2}. | It swallows half of {1}’s Batzen: {2}.
Il goûte la bourse de {1}. Vide. Il boude. | Er probiert den Beutel von {1}. Leer. Er schmollt. | It tastes {1}’s purse. Empty. It sulks.
Dans le tourbillon ! | In den Strudel! | Into the whirlpool!
À l’abordage ! | Entern! | Boarding time!
{1} prend une étoile ! | {1} nimmt einen Stern! | {1} takes a star!
Accroche-toi ! | Halt dich fest! | Hold on!
« Je plie, je plie… et je lâche. » | «Ich biege mich, ich biege mich… und lasse los.» | “I bend, I bend… and I let go.”
Des marmottes ! | Murmeltiere! | Marmots!
Elles sifflent, et les troncs roulent. Tout l’étage descend : {1}. | Sie pfeifen, und die Baumstämme rollen. Das ganze Stockwerk muss hinunter: {1}. | They whistle, and the logs roll. The whole level goes down: {1}.
Aïe, des ronces ! | Autsch, Dornen! | Ouch, brambles!
« Par ici. Et pas un mot aux autres. » Une étoile attend {1} au bout. | «Hier entlang. Und kein Wort zu den anderen.» Am Ende wartet ein Stern auf {1}. | “This way. And not a word to the others.” A star awaits {1} at the end.
L’étoile du sentier ! | Der Stern am Pfad! | The star on the path!
{1} la cueille, gratuitement. | {1} pflückt ihn, ganz umsonst. | {1} picks it, free of charge.
{1} place des Batzen ? | Legt {1} Batzen an? | Will {1} invest Batzen?
Où glisse {1} ? | Wohin rutscht {1}? | Where will {1} slide to?
{1} cherche le voleur | {1} sucht den Dieb | {1} is looking for the thief
{1} descend du train ? | Steigt {1} aus? | Will {1} get off the train?
Où navigue {1} ? | Wohin fährt {1}? | Where is {1} sailing to?
{1} grimpe dans l’arbre ? | Klettert {1} auf den Baum? | Will {1} climb the tree?
{1} choisit le mini-jeu | {1} wählt das Minispiel | {1} is choosing the mini-game
{1} choisit le mini-jeu. | {1} wählt das Minispiel. | {1} is choosing the mini-game.
Dernière au classement, ta maison choisit le mini-jeu | Dein Haus ist Letzter und wählt das Minispiel | Your house is last, so it picks the mini-game
{1} regarde la vitrine. | {1} schaut ins Schaufenster. | {1} is looking in the window.
{1} monte dans la luge. | {1} steigt auf den Schlitten. | {1} is getting on the sledge.
{1} cherche le voleur. | {1} sucht den Dieb. | {1} is looking for the thief.
{1} hésite à descendre. | {1} überlegt, ob es sich lohnt auszusteigen. | {1} is thinking about getting off.
{1} parle au vieil arbre. | {1} spricht mit dem alten Baum. | {1} is talking to the old tree.
{1} tient la barre. | {1} steht am Ruder. | {1} is at the helm.
Vaut | Wert: | Worth
Tu gardes la tête | Du bleibst vorn | You stay in the lead
Tu deviens propriétaire | Du wirst Besitzer | You become the owner
Encore {1} pour dépasser {2} | Noch {1}, um {2} zu überholen | {1} more to overtake {2}
Tout : {1} | Alles: {1} | All: {1}
Ne rien placer | Nichts anlegen | Invest nothing
2 étoiles dès 20 Batzen en tout. Il en manque {1}. | 2 Sterne ab insgesamt 20 Batzen. Es fehlen noch {1}. | 2 stars from 20 Batzen in total. {1} to go.
3 étoiles dès 50 Batzen en tout. Il en manque {1}. | 3 Sterne ab insgesamt 50 Batzen. Es fehlen noch {1}. | 3 stars from 50 Batzen in total. {1} to go.
Ce commerce est au plus haut. | Mehr geht bei diesem Geschäft nicht. | This shop is at its highest level.
Où te dépose la luge ? | Wohin bringt dich der Schlitten? | Where should the sledge drop you?
libre | frei | free
à toi | gehört dir | yours
Où se cache le voleur ? | Wo versteckt sich der Dieb? | Where is the thief hiding?
Bonne réponse : 20 Batzen. Un seul essai. | Richtige Antwort: 20 Batzen. Nur ein Versuch. | Correct answer: 20 Batzen. One try only.
Le train s’arrête en gare | Der Zug hält am Bahnhof | The train stops at a station
Une étoile brille sur le quai. Tu descends la chercher ? | Auf dem Bahnsteig leuchtet ein Stern. Steigst du aus und holst ihn? | A star is shining on the platform. Will you get off and fetch it?
Une chance sur deux : une étoile gratuite. Sinon, retour au dernier wagon. | Chance eins zu zwei: ein kostenloser Stern. Sonst zurück in den letzten Wagen. | A one in two chance: a free star. If not, back to the last carriage.
Rester à bord | An Bord bleiben | Stay on board
Le vieil arbre te tend une branche | Der alte Baum reicht dir einen Ast | The old tree holds out a branch
Grimper pour {1} Batzen | Für {1} Batzen hinaufklettern | Climb up for {1} Batzen
Grimper gratuitement | Kostenlos hinaufklettern | Climb up for free
à {1}, un étage plus haut | in {1}, ein Stockwerk höher | {1} away, one level up
Continuer à pied | Zu Fuß weitergehen | Carry on walking
à {1}, encore {2} pas | in {1}, noch {2} {2|Schritt|Schritte} | {1} away, {2} {2|step|steps} left
Pêcher l’étoile | Den Stern fischen | Fish the star
Aborder {1} | {1} entern | Board {1}
{1} étoile(s) à bord | {1} {1|Stern|Sterne} an Bord | {1} {1|star|stars} on board
rien à bord | nichts an Bord | nothing on board
étoiles à l’abri | Sterne in Sicherheit | stars kept safe
à l’abri | in Sicherheit | safe spot
Case surprise | Überraschungsfeld | Surprise space
Tourbillon : +8 Batzen | Strudel: +8 Batzen | Whirlpool: +8 Batzen
Case dorée : +{1} Batzen | Goldenes Feld: +{1} Batzen | Gold space: +{1} Batzen
Case {1} | Feld {1} | Space {1}
Jusqu’à {1} case(s). Cap sur… | Bis zu {1} {1|Feld|Felder}. Kurs auf… | Up to {1} {1|space|spaces}. Set course for…
à {1} pas | in {1} {1|Schritt|Schritten} | {1} {1|step|steps} away
Les lettres sont aussi sur le plateau. | Die Buchstaben stehen auch auf dem Spielbrett. | The letters are also on the board.
Ton sac est vide. Les boutiques et les sacs surprise en donnent. | Dein Beutel ist leer. Gegenstände gibt es in Läden und Überraschungssäcken. | Your bag is empty. You get items from shops and surprise bags.
Étoiles à bord, à mettre à l’abri | Sterne an Bord, noch nicht in Sicherheit | Stars on board, not safe yet
Pas sur cette case. | Nicht auf diesem Feld. | Not on this space.
Commencer la partie | Spiel beginnen | Start playing
Professeur Gisler | Professor Gisler | Professor Gisler
Le chef de train | Der Zugchef | The conductor
Le chef Grand-Duc | Häuptling Uhu | Chief Eagle-Owl
La messagère Hirondelle | Die Botin Schwalbe | Swallow the messenger
Un vieil arbre | Ein alter Baum | An old tree
Jour de foire | Markttag | Fair day
Chaque placement compte 3 Batzen de plus. | Jede Anlage zählt 3 Batzen mehr. | Every investment counts 3 extra Batzen.
Le long tunnel | Der lange Tunnel | The long tunnel
Baissez la tête ! Qui est sur un toit retourne en queue de train. | Köpfe runter! Wer auf einem Dach ist, muss ans Zugende. | Mind your heads! Anyone on a roof goes to the back of the train.
Le lac gèle | Der See friert zu | The lake freezes over
Il nage deux fois plus vite. Un ponton, vite ! | Er schwimmt doppelt so schnell. Schnell zu einem Steg! | It swims twice as fast. Quick, find a jetty!
La sève monte | Der Saft steigt | The sap is rising
Les vieux arbres vous catapultent gratuitement. | Die alten Bäume schleudern euch kostenlos nach oben. | The old trees catapult you for free.
Un tuyau du facteur | Ein Tipp vom Briefträger | A tip from the postman
Dix Batzen placés pour toi, dans un commerce au hasard. | Zehn Batzen für dich angelegt, in einem zufälligen Geschäft. | Ten Batzen invested for you, in a random shop.
La neige glisse du toit | Schnee rutscht vom Dach | Snow slides off the roof
Un commerce ferme pour travaux : son propriétaire y perd 15 Batzen. | Ein Geschäft schließt wegen Bauarbeiten: Der Besitzer verliert dort 15 Batzen. | A shop closes for repairs: its owner loses 15 Batzen there.
Erreur d’aiguillage | Falsche Weiche | Wrong points
Le wagon de tête se retrouve en queue, avec ses passagers. | Der vorderste Wagen landet am Zugende, samt Fahrgästen. | The front carriage ends up at the back, with its passengers.
Le chariot à bonbons | Der Süßigkeitenwagen | The sweet trolley
Tu sautes dessus. Il te dépose à côté de la maison la plus avancée. | Du springst auf. Er bringt dich zu dem Haus, das am weitesten vorn ist. | You hop on. It drops you beside the house that is furthest ahead.
Grosse houle | Hoher Wellengang | Heavy swell
Les étoiles dérivent toutes vers un autre coin du lac. | Alle Sterne treiben in eine andere Ecke des Sees. | All the stars drift to another corner of the lake.
Un appât bien placé | Ein gut gelegter Köder | Well-placed bait
La messagère hirondelle | Die Botin Schwalbe | The swallow messenger
Elle t’emporte tout près de l’étoile. | Sie trägt dich ganz nah an den Stern. | She carries you right up close to the star.
Champignon à ressort | Sprungpilz | Springy mushroom
Boing ! Un étage plus haut. | Boing! Ein Stockwerk höher. | Boing! One level up.
Le village aux étoiles | Das Sternendorf | The village of stars
Quelques étoiles ont franchi le mur du château. Elles se sont posées sur les enseignes du village, bien au chaud. | Einige Sterne sind über die Schlossmauer geflogen. Sie haben es sich auf den Ladenschildern im Dorf gemütlich gemacht. | A few stars made it over the castle wall. They settled on the shop signs in the village, nice and warm.
« Une étoile sur une enseigne appartient au patron. Et le patron, c’est celui qui a mis le plus de Batzen. C’est dans le contrat. Page neuf. » | «Ein Stern auf dem Ladenschild gehört dem Chef. Und Chef ist, wer am meisten Batzen angelegt hat. Steht im Vertrag. Seite neun.» | “A star on a shop sign belongs to the boss. And the boss is whoever put in the most Batzen. It’s in the contract. Page nine.”
1. Placer | 1. Anlegen | 1. Invest
« Passe devant un commerce, place ce que tu veux. Celui qui a mis le plus prend l’étoile. Tant qu’il reste devant, bien sûr. » | «Geh an einem Geschäft vorbei und leg an, was du willst. Wer am meisten angelegt hat, bekommt den Stern. Solange er vorn bleibt, natürlich.» | “Walk past a shop and put in what you like. Whoever has put in the most gets the star. As long as they stay ahead, of course.”
2. Agrandir | 2. Ausbauen | 2. Expand
« Dès 20 Batzen placés en tout, le commerce vaut deux étoiles. Dès 50, trois. Peu importe qui a payé. J’adore cette règle. » | «Ab insgesamt 20 angelegten Batzen ist das Geschäft zwei Sterne wert. Ab 50 drei. Egal, wer bezahlt hat. Ich liebe diese Regel.» | “From 20 Batzen in total, the shop is worth two stars. From 50, three. No matter who paid. I love that rule.”
3. Les coups de pouce | 3. Kleine Hilfen | 3. A helping hand
« La luge t’emmène où tu veux. Moi, je place 15 Batzen pour toi. Et le petit vert, là, il se sert chez les autres. Méfie-toi de lui, mon petit. » | «Der Schlitten bringt dich, wohin du willst. Ich lege 15 Batzen für dich an. Und der kleine Grüne da bedient sich bei den anderen. Nimm dich vor ihm in Acht, mein Schatz.» | “The sledge takes you wherever you like. I invest 15 Batzen for you. And that little green one helps himself to the others’ money. Watch out for him, dear.”
Une poignée d’étoiles a sauté dans le dernier train. Il roule toute la nuit, sans terminus. | Eine Handvoll Sterne ist in den letzten Zug gesprungen. Er fährt die ganze Nacht, ohne Endstation. | A handful of stars jumped onto the last train. It runs all night, with no final stop.
« Billets, s’il vous plaît. Les étoiles ? Dans ma locomotive. Il faudra remonter tout le train. » | «Die Fahrkarten, bitte. Die Sterne? In meiner Lokomotive. Da müssen Sie durch den ganzen Zug.» | “Tickets, please. The stars? In my engine. You’ll have to walk the whole length of the train.”
1. Remonter le train | 1. Nach vorn rücken | 1. Move up the train
« Une étoile, {1} Batzen. Après l’achat, vous repartez du dernier wagon. C’est le règlement, et ça fait du monde dans les couloirs. » | «Ein Stern, {1} Batzen. Nach dem Kauf beginnen Sie wieder im letzten Wagen. So ist die Vorschrift, und es bringt Leben in die Gänge.» | “One star, {1} Batzen. After buying, you start again from the last carriage. Those are the rules, and it keeps the corridors lively.”
2. Couloir ou toit | 2. Gang oder Dach | 2. Corridor or roof
« Dans le couloir, des boutiques, et un voleur à trouver. Sur le toit, c’est plus court. Mais si vous vous arrêtez sous un tunnel, vous repartez de l’arrière. » | «Im Gang gibt es Läden und einen Dieb zu finden. Über das Dach ist es kürzer. Aber wer an einem Tunnel anhält, beginnt wieder hinten.» | “In the corridor there are shops, and a thief to find. The roof is shorter. But if you stop at a tunnel, you start again from the back.”
3. Le wagon qui saute | 3. Der springende Wagen | 3. The jumping carriage
« Parfois, le wagon de tête passe en queue, avec ses passagers. Je n’ai jamais compris comment. Je siffle, c’est tout. » | «Manchmal kommt der vorderste Wagen ans Ende, samt Fahrgästen. Ich habe nie verstanden, wie. Ich pfeife nur.» | “Sometimes the front carriage moves to the back, with its passengers. I’ve never understood how. I just blow my whistle.”
La nuit du lac | Die Nacht am See | The night of the lake
D’autres étoiles sont tombées dans le lac, juste sous le château. Elles flottent. Elles dérivent. Elles sont assez contentes. | Andere Sterne sind in den See gefallen, direkt unter dem Schloss. Sie schwimmen. Sie treiben. Sie sind recht zufrieden. | Other stars fell into the lake, just below the castle. They float. They drift. They are rather pleased.
« Prenez chacun une barque. Et ne tapez pas sur la coque. Il y a quelqu’un, là-dessous. » | «Nehmt euch jeder ein Boot. Und klopft nicht an den Rumpf. Da unten ist jemand.» | “Take a boat each. And don’t knock on the hull. There’s someone down there.”
1. Pêcher | 1. Fischen | 1. Fish
« Le dé dit jusqu’où tu peux ramer. Passe sur une étoile, elle est à toi, gratuitement. Après chaque bateau, le courant la pousse d’une case. Suis sa flèche. » | «Der Würfel sagt, wie weit du rudern kannst. Fahr über einen Stern, und er gehört dir, kostenlos. Nach jedem Boot treibt ihn die Strömung ein Feld weiter. Folg seinem Pfeil.» | “The die says how far you can row. Pass over a star and it’s yours, for free. After each boat, the current pushes it one space. Follow its arrow.”
2. Aborder | 2. Entern | 2. Board
« Une étoile à bord n’est pas une étoile gardée. Arrête-toi sur un autre bateau, et le dé décide. Pour la mettre à l’abri, touche un ponton. » | «Ein Stern an Bord ist noch kein sicherer Stern. Halt auf einem anderen Boot, und der Würfel entscheidet. Um ihn in Sicherheit zu bringen, leg an einem Steg an.» | “A star on board is not a star you keep. Stop on another boat, and the die decides. To keep it safe, reach a jetty.”
Les dernières étoiles se sont prises dans les branches, au-dessus du village du peuple oiseau. | Die letzten Sterne haben sich in den Ästen verfangen, über dem Dorf des Vogelvolks. | The last stars got caught in the branches, above the village of the bird people.
« Vous montez, vous prenez votre étoile, vous redescendez. Et vous ne réveillez pas les marmottes. » | «Ihr steigt hinauf, nehmt euren Stern und geht wieder hinunter. Und ihr weckt die Murmeltiere nicht.» | “You go up, you take your star, you go back down. And you do not wake the marmots.”
1. Grimper | 1. Klettern | 1. Climb
« Quatre étages, et une étoile quelque part. {1} Batzen, et elle est à toi. Ensuite, elle change de branche. » | «Vier Stockwerke, und irgendwo ein Stern. {1} Batzen, und er gehört dir. Dann wechselt er den Ast.» | “Four levels, and a star somewhere. {1} Batzen and it’s yours. Then it moves to another branch.”
2. Les vieux arbres | 2. Die alten Bäume | 2. The old trees
« Cinq Batzen, et je te lance à l’étage du dessus. Je suis vieux. Je vise encore très bien. » | «Fünf Batzen, und ich werfe dich ein Stockwerk höher. Ich bin alt. Zielen kann ich noch sehr gut.» | “Five Batzen, and I throw you up one level. I’m old. My aim is still very good.”
3. Attention en marchant | 3. Pass auf, wohin du trittst | 3. Mind your step
« Les ronces piquent la bourse. Les marmottes envoient tout l’étage en bas. Et si tu trouves le point d’exclamation… chut. » | «Dornen stechen in den Geldbeutel. Murmeltiere schicken das ganze Stockwerk nach unten. Und wenn du das Ausrufezeichen findest… pst.» | “Brambles prick your purse. Marmots send the whole level down. And if you find the exclamation mark… hush.”
Contrôle des billets ! | Fahrkartenkontrolle! | Tickets, please!
Orties ! | Brennnesseln! | Nettles!
Verglas ! | Glatteis! | Black ice!
Pas assez de Batzen | Nicht genug Batzen | Not enough Batzen
Sac surprise | Überraschungssack | Surprise bag
La tige capricieuse | Der launische Stängel | The Moody Stem
« Doucement avec l’arrosoir. Chacune a son caractère, et celle du fond a déjà cassé deux vitres. » | «Sachte mit der Gießkanne. Jede hat ihren eigenen Kopf, und die ganz hinten hat schon zwei Scheiben zerbrochen.» | “Easy with the watering can. Each one has its own temper, and the one at the back has already broken two panes.”
Garde le doigt sur l’arrosoir : ta tige pousse. Lâche pile à la hauteur demandée. | Halt den Finger auf der Gießkanne: Dein Stängel wächst. Lass genau auf der verlangten Höhe los. | Keep your finger on the watering can: your stem grows. Let go exactly at the requested height.
Chaque plante a son caractère. L’une accélère, l’autre avance par à-coups, une autre se cache. | Jede Pflanze hat ihren Charakter. Eine wird schneller, eine wächst ruckweise, eine versteckt sich. | Each plant has its own character. One speeds up, one grows in jerks, one hides.
Un seul essai par plante. Plus tu es près, plus tu marques, et la dernière compte double. | Nur ein Versuch pro Pflanze. Je näher du bist, desto mehr Punkte, und die letzte zählt doppelt. | One try per plant. The closer you are, the more you score, and the last one counts double.
Chacun a son bateau. Les étoiles dérivent : pêche-les, ou prends celles des autres à l’abordage. Et gare aux deux ombres ! | Jeder hat sein Boot. Die Sterne treiben: Fisch sie, oder hol dir die der anderen beim Entern. Und Achtung vor den beiden Schatten! | Everyone has a boat. The stars drift: fish them out, or board the others and take theirs. And beware of the two shadows!
La sage | Die Brave | The Good One
Elle pousse toujours à la même vitesse. | Sie wächst immer gleich schnell. | It always grows at the same speed.
La pressée | Die Eilige | The Hasty One
Elle démarre doucement, puis elle accélère. | Sie beginnt langsam und wird dann schneller. | It starts slowly, then speeds up.
La hoqueteuse | Die mit dem Schluckauf | The Hiccuping One
Elle pousse par petits bonds réguliers. | Sie wächst in kleinen, regelmäßigen Sprüngen. | It grows in small, regular hops.
La têtue | Die Sture | The Stubborn One
Une fois lâchée, elle pousse encore de 15. Lâche plus tôt ! | Nach dem Loslassen wächst sie noch um 15. Lass früher los! | Once released, it grows another 15. Let go earlier!
La timide | Die Schüchterne | The Shy One
À partir de 30, elle pousse derrière un rideau. Compte dans ta tête. | Ab 30 wächst sie hinter einem Vorhang. Zähl im Kopf mit. | From 30 up, it grows behind a curtain. Count in your head.
L’invisible | Die Unsichtbare | The Invisible One
Elle pousse à la vitesse de la sage, mais tu ne vois rien du tout. Compte double ! | Sie wächst so schnell wie die Brave, aber du siehst gar nichts. Zählt doppelt! | It grows as fast as the Good One, but you can’t see a thing. Counts double!
Garde le doigt ici pour arroser | Zum Gießen Finger hier halten | Hold your finger here to water
Lâche à la bonne hauteur ! | Auf der richtigen Höhe loslassen! | Let go at the right height!
Lâché ! | Losgelassen! | Released!
Dernière plante : elle compte double | Letzte Pflanze: Sie zählt doppelt | Last plant: it counts double
Lâchez l’arrosoir à {1} ! | Lasst die Gießkanne bei {1} los! | Let go of the can at {1}!
Au plus près : {1} | Am nächsten dran: {1} | Closest: {1}
Personne n’est tombé assez près. | Niemand war nah genug dran. | Nobody got close enough.
a lâché | hat losgelassen | has let go
arrose… | gießt … | watering…
Pas d’eau cette fois | Diesmal kein Wasser | No water this time
Elle a touché la verrière ! | Sie hat das Glasdach berührt! | It hit the glass roof!
Pile dessus ! | Genau getroffen! | Spot on!
{1} de trop | {1} zu viel | {1} too many
Il manquait {1} | Es fehlten {1} | {1} short
Hauteur demandée : {1}. La tienne : {2}. | Verlangte Höhe: {1}. Deine: {2}. | Requested height: {1}. Yours: {2}.
Le ruban doré montre la hauteur à atteindre, ici 60. La même pour tout le monde. | Das goldene Band zeigt die verlangte Höhe, hier 60. Für alle gleich. | The golden ribbon shows the height to reach, here 60. The same for everyone.
Garde le doigt sur l’arrosoir, et ta tige pousse. Lâche, et elle s’arrête. Un seul essai ! | Halt den Finger auf der Gießkanne, und dein Stängel wächst. Lass los, und er bleibt stehen. Nur ein Versuch! | Keep your finger on the can and your stem grows. Let go and it stops. Only one try!
Les tiges se dévoilent ensemble. Pile dessus : 5 points. Plus tu es loin, moins tu marques. | Alle Stängel werden zusammen gezeigt. Genau getroffen: 5 Punkte. Je weiter weg, desto weniger. | The stems are revealed together. Spot on: 5 points. The further away, the less you score.
Six plantes, six caractères. La cinquième se cache à mi-chemin, et la dernière est invisible. | Sechs Pflanzen, sechs Charaktere. Die fünfte versteckt sich unterwegs, und die letzte ist unsichtbar. | Six plants, six characters. The fifth hides halfway up, and the last one is invisible.
Vise le ruban doré, à 60. | Ziel auf das goldene Band, bei 60. | Aim for the golden ribbon, at 60.
Ta tige | Dein Stängel | Your stem
pour 60 | von 60 | for 60
Quelle main ! En jeu, les plantes suivantes sont moins sages. | Was für ein Händchen! Im Spiel sind die nächsten Pflanzen weniger brav. | What a touch! In the game, the next plants are less well behaved.
Trop haut. Lâche un peu plus tôt. | Zu hoch. Lass etwas früher los. | Too high. Let go a little earlier.
Trop bas. Garde le doigt un peu plus longtemps. | Zu niedrig. Halt den Finger etwas länger. | Too low. Hold your finger a little longer.
Observer | Umschauen | Look around
Observer le plateau librement | Das Spielbrett frei anschauen | Look around the board freely
Observer le plateau librement (O) | Das Spielbrett frei anschauen (O) | Look around the board freely (O)
Vue libre : glisse pour te promener | Freie Sicht: Zieh, um dich umzusehen | Free view: drag to look around
Revenir au pion | Zurück zur Figur | Back to the pawn
Glisse pour bouger, pince pour zoomer. « Observer » lâche le pion. | Zum Bewegen ziehen, zum Zoomen zwei Finger. «Umschauen» löst sich von der Figur. | Drag to move, pinch to zoom. “Look around” leaves the pawn.
Les étoiles et les deux ombres sont prises dans la glace. Vous, vous glissez. | Die Sterne und die beiden Schatten sind im Eis gefangen. Ihr dagegen rutscht. | The stars and the two shadows are caught in the ice. You, however, slide.
Les ombres s’agitent | Die Schatten werden unruhig | The Shadows Stir
Elles nagent deux fois plus vite. Un ponton, vite ? | Sie schwimmen doppelt so schnell. Schnell zu einem Steg? | They swim twice as fast. Quick, a jetty?
Une ombre refait surface tout près d’un rival bien classé. Laquelle ? | Ein Schatten taucht ganz nah bei einem gut platzierten Rivalen auf. Welcher? | A shadow resurfaces right next to a well-placed rival. Which one?
Eau claire | Klares Wasser | Clear Water
La lune perce l’eau : on voit enfin qui est qui, jusqu’à la prochaine plongée. | Der Mond durchdringt das Wasser: Endlich sieht man, wer wer ist, bis zum nächsten Abtauchen. | The moon shines through the water: at last you can see which is which, until the next dive.
La vouivre ! | Die Vouivre! | The Vouivre!
La carpe de lune ! | Der Mondkarpfen! | The Moon Carp!
Vouivre | Vouivre | Vouivre
Carpe de lune | Mondkarpfen | Moon Carp
La vouivre | Die Vouivre | The vouivre
La carpe de lune | Der Mondkarpfen | The moon carp
Une ombre | Ein Schatten | A shadow
elle prend la moitié des Batzen | nimmt die Hälfte der Batzen | takes half the Batzen
10 Batzen et un cadeau | 10 Batzen und ein Geschenk | 10 Batzen and a gift
cadeau ou créature ? | Geschenk oder Bestie? | gift or creature?
Elle happe la moitié des Batzen de {1} : {2}. | Sie schnappt sich die Hälfte der Batzen von {1}: {2}. | It snatches half of {1}’s Batzen: {2}.
Elle fouille la barque de {1}. Rien. Elle soupire. | Sie durchsucht das Boot von {1}. Nichts. Sie seufzt. | It searches {1}’s boat. Nothing. It sighs.
{1} reçoit 10 Batzen et un cadeau. | {1} bekommt 10 Batzen und ein Geschenk. | {1} gets 10 Batzen and a gift.
À l’abri des ombres et des abordages. Le phare garde tes étoiles : plus personne ne peut les prendre. | Geschützt vor Schatten und Entern. Der Leuchtturm bewacht deine Sterne: Niemand kann sie mehr nehmen. | Safe from shadows and boarding. The lighthouse keeps your stars: nobody can take them any more.
Une ombre peut passer par ici. | Hier kann ein Schatten vorbeikommen. | A shadow may pass through here.
Encore {1} case(s). On continue ? | Noch {1} Feld{1||er}. Weiter? | {1} more square(s). Keep going?
S’arrêter ici | Hier anhalten | Stop here
Touche une case claire. S’il te reste des cases à l’arrivée, tu peux repartir. « ? » : une ombre. | Tipp auf ein helles Feld. Hast du am Ziel noch Felder übrig, darfst du weiter. «?»: ein Schatten. | Tap a bright square. If you have squares left on arrival, you can set off again. “?”: a shadow.
Le dé donne une portée : choisis où aller, puis repars s’il te reste des cases. Passe sur une étoile pour la pêcher. Après chaque bateau, le courant la pousse d’une case, dans le sens de sa flèche. | Der Würfel gibt die Reichweite: Wähl ein Ziel, und fahr weiter, wenn noch Felder übrig sind. Fahr über einen Stern, um ihn zu fischen. Nach jedem Boot schiebt ihn die Strömung ein Feld in Pfeilrichtung. | The die gives your range: choose where to go, then set off again if you have squares left. Pass over a star to fish it out. After each boat, the current pushes it one square, in the direction of its arrow.
Une étoile à bord peut être volée : arrête-toi sur un autre bateau pour l’aborder, la plus haute au dé en prend une. Un ponton met tes étoiles à l’abri dans son phare. | Ein Stern an Bord kann gestohlen werden: Halt auf einem anderen Boot an, um es zu entern, der höchste Wurf nimmt einen. Ein Steg bringt deine Sterne in seinem Leuchtturm in Sicherheit. | A star on board can be stolen: stop on another boat to board it, and the highest roll takes one. A jetty keeps your stars safe in its lighthouse.
Deux ombres pareilles suivent les bateaux. L’une est la carpe de lune : 10 Batzen et un cadeau. L’autre est la vouivre : elle prend la moitié des Batzen. Après chaque rencontre, elles plongent et se mélangent. | Zwei gleiche Schatten folgen den Booten. Der eine ist der Mondkarpfen: 10 Batzen und ein Geschenk. Der andere ist die Vouivre: Sie nimmt die Hälfte der Batzen. Nach jeder Begegnung tauchen sie ab und mischen sich. | Two identical shadows follow the boats. One is the moon carp: 10 Batzen and a gift. The other is the vouivre: it takes half your Batzen. After each encounter, they dive and get shuffled.
3. Les deux ombres | 3. Die zwei Schatten | 3. The Two Shadows
« Il y a deux ombres, là-dessous. L’une est la carpe de lune : elle offre 10 Batzen et un cadeau. L’autre est la vouivre : elle prend la moitié de ta bourse. Et moi non plus, je ne les distingue pas. » | «Da unten sind zwei Schatten. Der eine ist der Mondkarpfen: Er schenkt dir 10 Batzen und ein Geschenk. Der andere ist die Vouivre: Sie nimmt die Hälfte deiner Batzen. Und ich kann sie auch nicht auseinanderhalten.» | “There are two shadows down there. One is the moon carp: it gives you 10 Batzen and a gift. The other is the vouivre: it takes half your purse. And I can’t tell them apart either.”
Les lierres rivaux | Die Efeu-Rivalen | The Rival Ivies
Chacun pour soi, en direct | Jeder für sich, live | Everyone for themselves, live
« Le lierre partage tout, ma belle. Le soleil, l’eau, les secrets. Tout, sauf la place. » | «Efeu teilt alles, meine Schöne. Die Sonne, das Wasser, die Geheimnisse. Alles, nur nicht den Platz.» | “Ivy shares everything, my beauty. The sun, the water, the secrets. Everything except space.”
Ton lierre avance tout seul sur la télé. Fais-le tourner avec les flèches. | Dein Efeu wächst auf dem Fernseher von selbst. Lenk ihn mit den Pfeilen. | Your ivy grows by itself on the TV. Steer it with the arrows.
Un mur, une branche, la tienne ou une autre : il se coince. Coupe la route aux autres ! | Eine Mauer, ein Zweig, deiner oder ein fremder: Er bleibt stecken. Schneid den anderen den Weg ab! | A wall, a branch, yours or another’s: it gets stuck. Cut the others off!
1 point par maison coincée avant toi, et 1 point par fleur de lune cueillie. Trois manches. | 1 Punkt pro Haus, das vor dir stecken bleibt, und 1 Punkt pro gepflückter Mondblume. Drei Runden. | 1 point per house stuck before you, and 1 point per moonflower picked. Three rounds.
Repérez votre lierre et sa direction… | Sucht euren Efeu und seine Richtung … | Find your ivy and its direction…
Le dernier lierre libre gagne la manche ! | Der letzte freie Efeu gewinnt die Runde! | The last free ivy wins the round!
Tous coincés en même temps ! | Alle gleichzeitig stecken geblieben! | All stuck at the same time!
{1} a tenu le plus longtemps ! | {1} hat am längsten durchgehalten! | {1} held out the longest!
Le massif vu de dessus | Das Beet von oben | The flower bed seen from above
pousse… | wächst … | growing…
coincé | steckt fest | stuck
Le dernier libre, c’est toi ! | Du bist als Letztes frei! | You’re the last one free!
Manche finie | Runde vorbei | Round over
Dont {1} fleur(s) de lune. | Davon {1} Mondblume{1||n}. | Including {1} moonflower(s).
Ton lierre a cette couleur | Dein Efeu hat diese Farbe | Your ivy is this colour
Regarde la télé. Touche une flèche ou glisse le doigt. | Schau auf den Fernseher. Tipp auf einen Pfeil oder wisch mit dem Finger. | Watch the TV. Tap an arrow or swipe.
Coincé ! | Festgesteckt! | Stuck!
Les autres poussent encore… | Die anderen wachsen noch … | The others are still growing…
Haut | Hoch | Up
Droite | Rechts | Right
Bas | Runter | Down
Gauche | Links | Left
Quatre lierres, un par maison. Repère ta couleur et ta direction de départ. | Vier Efeuranken, eine pro Haus. Merk dir deine Farbe und deine Startrichtung. | Four ivies, one per house. Spot your colour and your starting direction.
Ils avancent tout seuls, de plus en plus vite. Sur ton téléphone, tu ne fais que tourner. | Sie wachsen von selbst, immer schneller. Auf dem Handy lenkst du nur. | They grow by themselves, faster and faster. On your phone, all you do is turn.
Un mur ou une branche, et il se coince. Passe devant les autres pour leur fermer la route ! | Eine Mauer oder ein Zweig, und er steckt fest. Zieh vor die anderen, um ihnen den Weg zu versperren! | A wall or a branch, and it gets stuck. Get in front of the others to block their way!
1 point par maison coincée avant toi, et 1 par fleur de lune. Oseras-tu le détour ? | 1 Punkt pro Haus, das vor dir feststeckt, und 1 pro Mondblume. Traust du dich, den Umweg zu nehmen? | 1 point per house stuck before you, and 1 per moonflower. Will you risk the detour?
Cueille les trois fleurs sans te coincer. | Pflück die drei Blumen, ohne stecken zu bleiben. | Pick the three flowers without getting stuck.
Trois fleurs, bravo ! En jeu, trois autres lierres te barrent la route. | Drei Blumen, bravo! Im Spiel versperren dir drei andere Efeuranken den Weg. | Three flowers, well done! In the game, three other ivies block your way.
Coincé ! Tourne avant le mur, et jamais sur ta propre branche. | Festgesteckt! Bieg vor der Mauer ab, und nie in deinen eigenen Zweig. | Stuck! Turn before the wall, and never into your own branch.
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
