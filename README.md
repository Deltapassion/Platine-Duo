# Platine DUO

**Logiciel de mix DJ libre — Free DJ mixing software**
Windows · Mac · Linux · Android · iPhone · navigateur (Chrome, Edge, Opera tout navigateur gérant le MIDI)

![Platine DUO en mode 4 voies](docs/captures/fr-06-quatre.jpg)

▶️ **Vidéo de présentation** (4 min 30) : https://deltapassion.github.io/Platine-Duo/#video

**Site : https://deltapassion.github.io/Platine-Duo/** · essai en ligne : https://deltapassion.github.io/Platine-Duo/app/

Créé par **Jacques Branas, alias DJ LATIN JAZZ**, en collaboration avec Claude.ai (Anthropic) en réponse au fait que ma licence VirtualDJ ne peux pas fonctionner (je suis le nouveau propriétaire d'un controleur Gemini GMX).
Logiciel libre sous licence **GNU GPL version 2 ou ultérieure**. Contact : deltapassion@gmx.com

*English below.*

**Free DJ mixing software**
Windows · Mac · Linux · Android · iPhone · Browser (Chrome, Edge, Opera, or any browser that supports MIDI)

**Website: https://deltapassion.github.io/Platine-Duo/** · Try it online: https://deltapassion.github.io/Platine-Duo/app/

Created by **Jacques Branas, alias DJ LATIN JAZZ**, in collaboration with Claude.ai (Anthropic), as a solution to an issue where my VirtualDJ license would not work (I am the new owner of a Gemini GMX controller).
Free software licensed under the **GNU GPL version 2 or later**. Contact: deltapassion@gmx.com


---

## Ce que fait Platine DUO

- **2 ou 4 platines** au choix (bouton « 2 VOIES / 4 VOIES » en haut de l'écran), avec formes d'onde, BPM, SYNC, 8 repères, boucles, effets (écho, flanger, réverb), jog et pitch.
- **Mode timeline** (bouton « PLATINES / TIMELINE ») : **TIMELINE DJ MIX**, par DJ LATIN JAZZ & DJ CRISLATINO, intégré. Bibliothèque avec tempo et tonalité, playlist enchaînée toute seule, transitions réglables au temps près (le tempo glisse d'un titre à l'autre), courbes de volume, graves et aigus, écho, flanger et réverb, pré-écoute au casque de n'importe quel titre ou transition pendant le mix, Auto DJ et soirée par styles, export MP3, FLAC, WAV ou AIFF.
- **Liste des morceaux** en haut ou en bas de l'écran (bouton « ⇅ Liste »), et **titres déjà joués à part** (bouton « Playlist » : à gauche ceux à jouer, à droite ceux déjà joués, avec l'heure).
- **Table de mixage** jusqu'à 4 voies : gain, égaliseur 3 bandes, filtre, pré-écoute au casque, crossfader avec affectation de chaque voie (côté A, côté B ou hors crossfader), **XF START**.
- **Auto DJ** : le robot enchaîne les titres d'une platine à l'autre en respectant vos faders.
- **Soirée par styles** : l'Auto DJ joue des séries par style de danse à partir de vos dossiers (par exemple 3 salsas, 3 bachatas, 3 kizombas, puis semba, tango…), jusqu'à 8 styles, nombre de titres par série réglable.
- **Sampleur à 8 pads** : alarme, police, cloche, sirène… et vos propres sons.
- **Contrôleurs MIDI, USB HID et Bluetooth MIDI**, reconnus au branchement. Intégrés : Gemini GMX (écrans et compteurs compris), Reloop Beatpad, Hercules Inpulse 200 et 500, Pioneer DDJ-FLX4 et DDJ-400, Reloop Terminal Mix 2/4 (4 platines). Les mappings **Mixxx** s'importent tels quels.
- **Sources** : vos fichiers, Audius et Jamendo (titres complets), Deezer (extraits de 30 s).
- **10 langues** : français, English, español, português, italiano, Deutsch, Ελληνικά, Русский, 中文, 日本語. Thèmes, couleur de fond et contraste réglables.

![Mode timeline](docs/captures/fr-08-timeline.jpg)

![Sampleur](docs/captures/sampleur.png)

## Télécharger

Les fichiers sont dans la rubrique **Releases** (à droite sur cette page).

| Système | Fichier | Installation |
| --- | --- | --- |
| Windows 10 / 11 | `Platine-DUO-Setup-3.0.0.exe` | Double-clic. L'installateur propose de retirer l'ancienne version (Platine Duo, Platine Duo 4V) ; vos réglages sont gardés. Si Windows affiche « Windows a protégé votre ordinateur », cliquez **Informations complémentaires › Exécuter quand même** (l'installateur n'est pas signé par un certificat payant). |
| Mac Apple Silicon (M1, M2, M3, M4…) | `Platine-DUO-3.0.0-mac-arm64.zip` | macOS 12 Monterey ou plus récent. Double-clic sur le .zip, puis glissez **Platine DUO** dans le dossier Applications. Premier lancement : voir « Ouvrir sur Mac » plus bas. |
| Mac Intel | `Platine-DUO-3.0.0-mac-x64.zip` | Pareil. Pour savoir quel Mac vous avez : menu Pomme › À propos de ce Mac (« Puce Apple » ou « Processeur Intel »). |
| Ubuntu, Debian, Mint | `platine-duo_3.0.0_amd64.deb` | `sudo apt install ./platine-duo_3.0.0_amd64.deb` (remplace les versions précédentes) |
| Toute distribution Linux (PC 64 bits) | `Platine-DUO-3.0.0-x86_64.AppImage` | `chmod +x Platine-DUO-3.0.0-x86_64.AppImage` puis double-clic. Si rien ne s'ouvre sur Ubuntu 22.04 ou plus récent : `sudo apt install libfuse2` (24.04 : `libfuse2t64`). Pour un contrôleur en USB HID (écrans du GMX), installez une fois les règles d'accès : voir plus bas. |
| Android (tablettes et téléphones) | en ligne : https://deltapassion.github.io/Platine-Duo/app/ | Ouvrir dans Chrome, puis menu ⋮ › « Installer l'application ». Contrôleurs MIDI en USB (câble OTG). Bientôt sur Google Play. |
| iPhone et iPad | en ligne : https://deltapassion.github.io/Platine-Duo/app/ | Ouvrir dans Safari, bouton Partager › « Sur l'écran d'accueil ». Au doigt : Apple ne permet pas encore les contrôleurs MIDI dans les navigateurs. |
| Navigateur | `platine-duo.html` | Ouvrir dans Chrome, Edge ou Opera sur ordinateur. |

**Notice illustrée en 6 langues** : [docs/notice-platine-duo.html](docs/notice-platine-duo.html) (téléchargez le fichier et ouvrez-le dans votre navigateur ; notice de la 1.1.0 : [docs/notice-platine-duo-1.1.0.html](docs/notice-platine-duo-1.1.0.html)).

**Avant de lancer Platine DUO, fermez Mixxx** : un contrôleur ne peut servir qu'à un logiciel à la fois.

### Ouvrir sur Mac

Platine Duo n'est pas signé par un certificat Apple payant : au premier lancement, macOS refuse de l'ouvrir. Une seule fois :

1. Double-cliquez sur **Platine DUO** dans Applications ; macOS affiche un message d'avertissement, cliquez **OK** (ou **Terminé**).
2. Ouvrez **Réglages Système › Confidentialité et sécurité**, descendez jusqu'au message sur Platine DUO et cliquez **Ouvrir quand même**, puis confirmez avec votre mot de passe.

Ensuite il s'ouvre normalement. Si macOS indique que l'application « est endommagée », tapez dans le Terminal : `xattr -dr com.apple.quarantine "/Applications/Platine DUO.app"`.

Au premier lancement, macOS peut demander l'accès au micro : Platine Duo s'en sert seulement pour afficher le nom de vos cartes son, rien n'est enregistré. Pour le casque du GMX : **Configuration audio et MIDI** › GMX › **Configurer les haut-parleurs** › Quadriphonique. Sur Mac, `Cmd` remplace `Ctrl` dans les raccourcis.

### Règles d'accès USB pour Linux (AppImage ou sources)

Le paquet `.deb` les installe tout seul. Avec l'AppImage ou depuis les sources :

```bash
sudo cp build/linux/69-platine-duo-usb.rules /etc/udev/rules.d/
sudo udevadm control --reload-rules
```

Puis débranchez et rebranchez le contrôleur.

## Compiler depuis les sources

Il faut Node.js 20 ou plus récent.

```bash
npm install                # Electron et les outils de construction
npm start                  # lancer sans installer
npm run dist:linux         # paquet .deb      → dist/platine-duo_3.0.0_amd64.deb
npm run dist:appimage      # AppImage         → dist/
npm run dist:win           # installateur Windows (NSIS requis : sudo apt install nsis)
npm run dist:mac           # Mac arm64 et x64 → dist/*.zip (sur Linux : rcodesign requis)
```

| Élément | Rôle |
| --- | --- |
| `app/index.html` | le logiciel complet (interface, moteur audio, mappings, traductions) ; fonctionne aussi seul dans un navigateur |
| `main.js`, `preload.js` | l'application de bureau (Electron) et son pont sécurisé avec la page |
| `installer.nsi`, `afterPack.js` | l'installateur Windows et l'icône de l'exécutable |
| `build/` | icônes, règles USB pour Linux, scripts du paquet .deb |
| `mappings/` | mappings d'origine (Gemini GMX v2.1, projet Mixxx) |

## Nouveautés de la version 3.0.0

- **Le mode timeline devient TIMELINE DJ MIX**, par DJ LATIN JAZZ & DJ CRISLATINO, intégré à Platine DUO : bibliothèque avec tempo et tonalité (mix harmonique), playlist enchaînée toute seule, transitions réglables (type, chevauchement, tempo qui glisse d'un titre à l'autre), courbes de volume, graves et aigus, pré-écoute au casque de n'importe quel titre ou transition avec la ligne verte, Auto DJ et soirée par styles, export MP3, FLAC, WAV ou AIFF. « Listes en bas » met les listes au-dessus ou au-dessous de la timeline.
- **Son et effets** dans la timeline : volume, égaliseur 3 bandes, filtre et tempo ±8 % par voie, crossfader, **écho, flanger et réverb**.
- **Contrôleurs comme dans TIMELINE DJ MIX** : un contrôleur connu est reconnu dès son branchement, même après le démarrage, et son mapping se charge tout seul. **22 contrôleurs et tables de mixage** intégrés (Pioneer DDJ-SB2, SB3, DDJ-200, Roland DJ-505, Numark Mixtrack, Party Mix, DJ2GO2, Hercules Starlight, Traktor Kontrol Z1, Xone:K2, nanoKONTROL2… en plus des précédents), dans une liste déroulante.
- **Carte son branchée après le démarrage** (celle du contrôleur, par exemple) : la sortie générale et le casque sont rouverts tout seuls, sans redémarrer.
- **10 langues** : français, English, español, português, italiano, Deutsch, Ελληνικά, Русский, 中文, 日本語.
- **Nouvelle version** : au démarrage, Platine DUO regarde s'il existe une nouvelle version et propose de l'installer par un petit message en haut de l'écran.
- **Pré-écoute ▶ sur chaque ligne de la liste**, en mode platines comme dans la timeline : un clic écoute le titre au casque sans toucher au mix.
- **Taille de l'affichage** : A− / A+ en haut pour tout l'écran, et − / + au coin de chaque zone (formes d'onde, platines et table, liste).
- **Bouton ↻ Carte son** en mode platines, avec son nom affiché : relance la carte son (contrôleur branché après le démarrage, son qui ne sort plus).
- Le bouton « Joués à part » s'appelle maintenant **Playlist**, comme dans la timeline.
- **Notice en 10 langues**.

## Version 2.3.0

- **Plus aucune coupure** sur le morceau qui joue quand on modifie la timeline : seuls les blocs modifiés sont reprogrammés, même quand les fondus du morceau en cours changent.
- **Écoute au casque de n'importe quel titre de la liste** (bouton casque ou touche `L`), sans toucher au mix, en mode 2 ou 4 platines comme en mode timeline, avec une barre pour avancer dans le morceau.
- **Enchaîné** (bouton ⇉) : un nouveau titre se place juste derrière le précédent, même glissé entre deux blocs ; en déplaçant un bloc pour régler sa transition, les blocs suivants le suivent en gardant leurs transitions.
- **Lecture des fichiers AIFF** (16, 24 et 32 bits, AIFF-C). Formats lus : MP3, WAV, AIFF, FLAC, OGG, Opus, M4A/AAC.
- **Export du mix au choix** dans une liste déroulante : WAV, AIFF, FLAC (sans perte, environ deux fois plus léger) ou MP3 (320, 256, 192 ou 128 kbit/s).

## Version 2.2.0

- **Pré-écoute au casque en mode timeline**, même pendant la lecture : bouton « Pré-écoute », touche `H`, bouton casque (PFL) du contrôleur, ou `Maj` + clic sur la règle. La zone écoutée s'affiche en vert.
- **Le contrôleur pilote la timeline** : lecture / pause, CUE, jog pour se déplacer, saut de mesures, chargement du titre choisi.
- En passant d'un mode à l'autre, **l'autre mode s'arrête** (platines et Auto DJ, ou timeline).
- **Liste des morceaux en haut ou en bas** de l'écran (bouton « ⇅ Liste »), dans tous les modes.
- **Titres déjà joués à part** (bouton « Playlist »), avec l'heure de passage et un bouton ↺ pour tout remettre à jouer.
- **Table MIX en mode timeline** : aigus, médiums, graves, volume de la timeline avec vu-mètre, volume général et casque (VOL, CUE/MIX). Les faders de volume et les égaliseurs du contrôleur la commandent. Le bouton MIX la coupe pour ceux qui branchent l'ordinateur sur une table de mixage externe.
- **Panneaux Sources et Auto DJ repliables** (boutons ‹ et ›) pour agrandir la liste.
- Mode timeline : par DJ LATIN JAZZ & DJ CRISLATINO.

## Version 2.1.0 (Platine DUO)

- Le logiciel s'appelle désormais **Platine DUO** (sans « 4V » : le mode 4 voies est toujours là).
- **Mode timeline** façon MixMeister : bouton PLATINES / TIMELINE, pistes A à H, blocs calés sur le tempo du mix, aimant (temps, mesure, 4 mesures), découpe des débuts et des fins.
- **Courbes de volume** à points pour la montée, les baisses et la coupure du son ; fondus automatiques au départ.
- **Construire depuis l'Auto DJ** (ou depuis la soirée par styles) : les titres sont placés et enchaînés tout seuls.
- **Export du mix en WAV et en MP3** (320 kbit/s), plus rapide que la lecture ; projet enregistrable (.pdmix).
- Raccourcis en mode timeline : `Espace` lecture / pause, `Suppr` supprime le bloc choisi, `Ctrl` + molette pour zoomer.
- Vos réglages, mappings, repères et sons du sampleur sont conservés.

## Version 2.0.0 (Platine Duo 4V)

- Mode **4 voies** : platines C et D, table de mixage à 4 voies avec la lettre de chaque voie, affectation de chaque voie au crossfader. XF START lance la platine choisie de chaque côté du crossfader ; l'Auto DJ utilise A et B.
- **Soirée par styles** pour l'Auto DJ (Réglages › Soirée) : un dossier par style, séries de N titres, rotation des styles, bouton ⏭ pour passer au style suivant.
- Mapping **Reloop Beatpad** intégré, reconnu au branchement.
- **Version Mac** (Apple Silicon et Intel).
- Raccourcis : `Ctrl+Maj+←` / `Ctrl+Maj+→` chargent le titre sélectionné sur C / D.
- Vos réglages, mappings, repères et sons du sampleur de la version 1.1.0 sont conservés.

## Soutenir le projet

Platine Duo est gratuit et le restera. Si vous l'aimez, un petit don aide à le faire vivre : [faire un don sur Ko-fi](https://ko-fi.com/djlatinjazz) (montant libre, par carte ou PayPal). Objectif en cours : un Reloop Terminal Mix 8, pour intégrer son mapping.

## Signaler un problème

Cliquez sur [Signaler un bug](https://github.com/Deltapassion/Platine-Duo/issues/new?template=bug.yml) (onglet **Issues**), ou écrivez à deltapassion@gmx.com. Indiquez votre système, votre contrôleur et ce qui s'est passé.

---

## English

**Free DJ mixing software**
Windows · Mac · Linux · Android · iPhone · Browser (Chrome, Edge, Opera, or any browser that supports MIDI)

![Platine DUO](docs/captures/en-06-quatre.jpg)

![Timeline mode](docs/captures/en-08-timeline.jpg)

- Two or four decks ("2 DECKS / 4 DECKS" switch at the top of the screen) with waveforms, BPM, sync, 8 hot cues, loops, effects, jog and pitch.
- **Timeline mode** ("DECKS / TIMELINE" switch): **TIMELINE DJ MIX**, by DJ LATIN JAZZ & DJ CRISLATINO, built in. Library with tempo and key, a playlist that chains by itself, transitions set to the beat (tempo glides from one track to the next), volume, bass and treble curves, echo, flanger and reverb, headphone pre-listen of any track or transition during the mix, Auto DJ and party by styles, export to MP3, FLAC, WAV or AIFF.
- Track list at the top or the bottom of the screen ("⇅ List"), and **already played tracks in a separate list** ("Playlist").
- Mixer with up to 4 channels: 3-band EQ, filter, headphone cue, crossfader with per-channel assignment, and **XF START** (crossfader starts the deck).
- **Auto DJ** robot that alternates decks and respects your channel faders, with a **party-by-style** mode: sets of N tracks per dance style taken from your folders (salsa, bachata, kizomba, semba, tango…).
- **8-pad sampler** with built-in sounds and your own files.
- **MIDI, USB HID and Bluetooth MIDI controllers**, detected when plugged in: Gemini GMX (with its screens and counters), Reloop Beatpad, Hercules Inpulse 200/500, Pioneer DDJ-FLX4/DDJ-400, Reloop Terminal Mix 2/4 (4 decks). **Mixxx mappings** can be imported as they are.
- Sources: local files, Audius and Jamendo (full tracks), Deezer (30-second previews).
- Interface in 10 languages, with themes, background colour and contrast settings.

**Download** the Windows installer, the Mac `.zip` (Apple Silicon `arm64` or Intel `x64`, macOS 12 Monterey or later), the `.deb` package, the AppImage or the HTML file from **Releases**. On a Mac, the app is not signed with a paid Apple certificate: on first launch, go to System Settings › Privacy & Security › **Open Anyway**. Illustrated manual in 6 languages: `docs/notice-platine-duo.html`. Close Mixxx before starting Platine Duo. To build from source, see the commands above (`npm install`, `npm start`, `npm run dist:linux`).

Free forever; if you like it, you can [support the project on Ko-fi](https://ko-fi.com/djlatinjazz).

Created by **Jacques Branas, alias DJ LATIN JAZZ**, in collaboration with Claude.ai (Anthropic), as a solution to an issue where my VirtualDJ license would not work (I am the new owner of a Gemini GMX controller).
Free software licensed under the **GNU GPL version 2 or later**. Contact: deltapassion@gmx.com

---

## Sécurité / Security

- La page tourne dans un bac à sable, sans accès au système, isolée du reste de l'application.
- Aucun script ne peut être chargé depuis Internet (politique de contenu CSP).
- Le MIDI, l'USB et le Bluetooth ne sont autorisés que pour la page du logiciel.
- L'application ne peut lire sur Internet, pour la page, que les adresses de Deezer (liste fermée).
- Electron 44.9.3, avec les verrous de sécurité « fuses » activés (pas de mode Node, pas d'inspection).
- Un mapping Mixxx importé est un programme : n'importez que des mappings de sources sûres (projet Mixxx,
  auteurs connus), comme dans Mixxx.

## Remerciements / Credits

- Mapping Gemini GMX : mapping HID d'origine et décodage du protocole par Miss (projet
  codecat/mixxx-gemini-gmx), version 2.1 par Jacques Branas.
- Mapping Reloop Beatpad : Chloé Avrillon (DJ Chloé), projet Mixxx, GNU GPL v2 ou ultérieure.
- Mappings Hercules Inpulse 200 et 500, Pioneer DDJ-FLX4 et DDJ-400, Reloop Terminal Mix 2/4,
  bibliothèques `common-controller-scripts.js` et `midi-components-0.0.js`, règles udev : projet Mixxx
  (https://mixxx.org), GNU GPL v2 ou ultérieure.
- Polices Saira, Saira Condensed et JetBrains Mono : SIL Open Font License.
- Electron : licence MIT.
- Export MP3 : encodeur LAME (https://lame.sourceforge.io), version JavaScript lamejs (https://github.com/zhuker/lamejs), GNU LGPL.
