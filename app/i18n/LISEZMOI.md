# Langues de la table (FR · EN · DE)

La table est écrite en français. `app/i18n.js` la traduit **à l'affichage** : chaque texte visible est cherché dans les dictionnaires de ce dossier. Le code ne change pas, et un texte sans traduction reste simplement en français.

## Choisir sa langue

- **MJ** : menu 🌐 en haut de la barre latérale (FR / EN / DE).
- **Téléphones** : menu 🌐 en haut à gauche de l'écran. Chaque téléphone garde sa langue : à une même table, un joueur peut être en allemand, un autre en anglais, et le MJ en français.
- Au premier lancement, la langue du navigateur est choisie toute seule (sinon le français).
- Lien direct possible : `index.html?lang=en` ou `?table=…&lang=de`.

Ce qui n'est **jamais** traduit : ce que le MJ ou les joueurs tapent (notes, fiches, noms, cahiers), le carton titre, et tout élément marqué `translate="no"`.

## Les fichiers

| Fichier | Contenu |
|---|---|
| `en.js`, `de.js` | L'interface : boutons, menus, aides, messages. |
| `en-contenu.js`, `de-contenu.js` | Le contenu du jeu : noms de décors, objets, sorts, potions, stickers, PNJ, textes du scénario. À compléter au fil de l'eau. |

Format : un dictionnaire JSON dont la **clé est le texte français exact** (tel qu'il s'affiche) et la valeur sa traduction.

```js
HSM_i18n.add('en', {
 "Vider la scène": "Clear the scene",
 "{0} téléphone{1} connecté{2}.": "{0} phone{1} connected."
});
```

`{0}`, `{1}`… remplacent les parties qui changent (un nom, un nombre, un « s » de pluriel). Dans la traduction, on peut les déplacer ou en omettre (`"Handys verbunden: {0}."`).

### Les longs textes : scénario de l'onglet 🎬 Séance

Les pages du scénario (`app/session-data.js`) sont du texte suivi avec des balises `[[type:texte|référence]]` : on ne les traduit pas phrase par phrase. Format prévu, une page entière par langue, avec le même `id` que la page française :

```js
// app/i18n/en-seance.js
window.HSM_SESSION_DATA_I18N = window.HSM_SESSION_DATA_I18N || {};
HSM_SESSION_DATA_I18N.en = {
 "campagne": `# The campaign: the four years
…`,
};
```

Règles : on traduit le texte et la partie « texte » des balises, jamais la **référence** après le `|` (c'est le nom du fichier ou du décor, elle doit rester identique : `[[pnj:Mara, the rival|mara]]`). Les pages ne sont lues que par le MJ : seule sa langue compte. Il restera à brancher ce fichier dans `app/session.js` (prendre la page de la langue du MJ quand il ne l'a pas modifiée).

## Ajouter ou corriger une traduction

1. Lancer `python3 tools/i18n_check.py` : il compte les textes traduits par langue.
2. `python3 tools/i18n_check.py de` liste les textes allemands manquants, avec le fichier d'où ils viennent.
3. `python3 tools/i18n_check.py de --stub` donne un squelette JSON à remplir, à coller dans `de.js` (interface) ou `de-contenu.js` (contenu).

Un nouveau texte ajouté au jeu en français s'affiche en français tant qu'il n'a pas de traduction : rien ne casse.

## Noms propres : on ne les traduit pas

Les noms inventés gardent la même forme dans les trois langues, pour que tout le monde parle des mêmes choses à la table.

- **École et maisons** : Hörnli School Magical, Schmitelingrrr, Pescolupi, Zurichatt, Barryland.
- **Lieux** : Schräggässli, Brot & Zauber, Lörrach, Bâle (EN : Basel, DE : Basel).
- **Marques du jeu** : Rivellum, Ricolum, Swotch, Rolax, Tuppermagie, Aromagik, Ovomagic, Raguzette, Emmagie, Crémorium, Kärchum, PostFinancium, Orell Füsslium, UMS, CFZ.
- **Fromages** : Grimoyère, Enchantal, Appenzauber, Tête de Mage, Vacherin du Mont-Sortilège, Brinzelor.
- **Balais** : Minibrum, Scopa Ferraria, CyberBroom Teslum, Porschum, Jaguarus.
- **Banque** : BCG reste BCG. Le nom long se traduit : Goblin Cantonal Bank / Kantonale Koboldbank.
- **Personnages** : Laura, Delia, Björn, Helvetia et tous les PNJ.
- **Formules des sorts** (« Glacies ! », « Terra Firma ! »…) : latin de cuisine, identique partout. Seuls le nom du sort et son effet se traduisent.

## Vocabulaire de jeu

| Français | English | Deutsch |
|---|---|---|
| MJ | GM | SL (Spielleitung) |
| PJ / PNJ | PC / NPC | SC / NSC |
| PV | HP | TP |
| INT · CHA · AGI · VOL | INT · CHA · AGI · WIL | INT · CHA · AGI · WIL |
| d20 | d20 | W20 |
| Facile 10 · Moyen 13 · Difficile 16 | Easy · Medium · Hard | Leicht · Mittel · Schwer |
| Carnet du MJ | GM's notebook | Notizbuch der SL |
| Cahier magique | Magic journal | Zauberheft |
| Fiche | Sheet | Bogen |
| Sac magique / poches | Magic bag / pockets | Zauberbeutel / Taschen |
| Trombinoscope | Yearbook | Jahrbuch |
| Médaille · pile / face | Medal · tails / heads | Medaille · Zahl / Kopf |
| Couvre-feu | Curfew | Sperrstunde |
| Emploi du temps | Timetable | Stundenplan |
| Robe · Par-dessus · Baguette · Montre | Robe · Overlayer · Wand · Watch | Umhang · Überzieher · Zauberstab · Uhr |
| Commun · Peu commun · Rare · Légendaire · Maudit | Common · Uncommon · Rare · Legendary · Cursed | Gewöhnlich · Ungewöhnlich · Selten · Legendär · Verflucht |

En allemand, on tutoie (« du »), comme en français.

## Dans le code

- `HSM_i18n.t('Texte français {0}', valeur)` traduit un texte qui ne passe pas par la page (fichier téléchargé, canvas…).
- `alert`, `confirm` et `prompt` sont traduits tout seuls.
- `HSM_i18n.lang` donne la langue de l'appareil ; l'événement `hsm-lang` est envoyé sur `document` quand elle change.
- Pour qu'un bloc ne soit jamais traduit : `translate="no"`.
