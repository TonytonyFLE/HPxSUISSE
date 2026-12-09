# Nouveautés : dépose ici tes nouvelles images

Ce dossier est la boîte aux lettres de la table. Tu y déposes les images générées, Claude les détoure,
les range et les ajoute à la bibliothèque, puis vide le dossier.

| Dossier | Ce que tu y mets | Où ça arrive dans la table |
|---|---|---|
| `lieux/` | décors, format paysage 16:9 | Scènes |
| `personnages/` | planches de personnages sur fond blanc | Personnages & objets |
| `objets/` | objets seuls ou en planche, fond blanc | Personnages & objets (Objets magiques) |
| `documents/` | lettres, affiches, cartes, photos à montrer en grand | Documents et vues |

**Le nom du fichier devient le nom dans la table**, choisis-le bien : `Prof astronomie.png`, `Fondue magique.png`, `Observatoire Jungfrau nuit.png`.

## Déposer depuis le Mac (navigateur)

1. Ouvre le dossier voulu sur GitHub, par exemple
   [nouveautes/personnages](https://github.com/TonytonyFLE/HPxSUISSE/tree/main/nouveautes/personnages).
2. **Add file** → **Upload files**.
3. Glisse les images depuis le Finder (tu peux glisser un sous-dossier entier, il est conservé).
4. En bas, laisse « Commit directly to the main branch » et clique **Commit changes**.
5. Dis à Claude « nouveautés déposées » dans le fil *Intégrer les nouvelles images à la table*.

## Modèles de prompts (style de la table)

Le style actuel : **pixel art 16-bit lumineux**, contours sombres nets, couleurs vives, ambiance
Harry Potter × Suisse (chalets, Alpes, Bâle, banques, chocolat). Astuce : joins une image existante
de la table au prompt en disant « même style que l'image jointe ».

Ne demande **jamais de fond transparent** : les générateurs dessinent alors un faux damier.
Demande un **fond blanc uni**, Claude détoure ensuite.

### Lieu (décor)

```
16-bit pixel art RPG background, wide 16:9 landscape, detailed and colorful, soft lighting.
Scene: [DESCRIPTION DU LIEU, ex. "an astronomy tower observatory on top of the Jungfrau, brass telescopes, starry night sky, snowy Alps peaks"].
Swiss alpine magic school atmosphere, Harry Potter inspired. Eye-level three-quarter view, empty floor space in the foreground
so tokens can be placed on it. No characters, no text, no UI, no border.
```

Variantes utiles : ajoute « at night », « in winter with snow », « autumn », « Halloween decorations » pour décliner le même lieu.

### Personnage (planche)

```
16-bit pixel art RPG character sprite sheet, full body, standing, facing the viewer, crisp dark outline,
bright colors, same proportions as a classic JRPG sprite (about 3 heads tall).
Character: [DESCRIPTION, ex. "elderly astronomy teacher, long midnight-blue robe with star patterns, round glasses, white beard, holding a small brass telescope"].
Show [3] poses side by side: idle, casting a spell, surprised. Each pose well separated with empty space around it.
Plain pure white background, no shadow on the ground, no text, no labels.
```

### Objet

```
16-bit pixel art game item icon, single object centered, crisp dark outline, bright colors, thin white sticker border.
Object: [DESCRIPTION, ex. "a magical cheese fondue pot with glowing golden cheese and floating forks"].
Plain pure white background, no shadow, no text.
```

Pour une planche de plusieurs objets : « a set of [6] different [potion bottles], arranged in a grid, each well separated ».

### Document (plein écran)

```
Illustration of [DOCUMENT, ex. "an old parchment letter sealed with a red wax Swiss cross seal, handwritten magical text"],
shown flat and front-facing, filling the image, pixel art style matching a 16-bit RPG. No background scenery.
```

## Conseils pour un détourage propre

- Fond **blanc uni**, pas de dégradé, pas d'ombre au sol.
- Laisse de l'espace entre les personnages ou objets d'une planche (s'ils se touchent, ils sortent en un seul jeton).
- Évite le blanc pur sur les bords du personnage (robe blanche : demande un léger contour sombre).
