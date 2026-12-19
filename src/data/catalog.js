// Jeux de la maison : ajoutés automatiquement à la ludothèque de chaque
// appareil (une fois par version du catalogue).
//
// Identifiants et dates fixes : la fusion habituelle s'applique, donc
//  - aucun doublon si le catalogue est appliqué plusieurs fois ;
//  - un jeu modifié ou supprimé sur le téléphone garde sa version (plus récente).
// Les informations (joueurs, durée, âge, comptage) sont celles des boîtes et
// restent modifiables dans l'app.

export const CATALOG_VERSION = 21;
const T = Date.UTC(2024, 0, 1);
// Date de la dernière révision du catalogue (v3 : vignettes). Plus récente que
// les versions précédentes : un jeu non modifié sur le téléphone reçoit la
// vignette ; un jeu modifié depuis (date plus récente) garde sa version.
const REVISED = Date.UTC(2024, 3, 1); // v5 : styles de jeu
// v4 : jeux retirés de la maison. Ils restent dans la liste (leur position fixe
// les identifiants des suivants) mais sont publiés comme supprimés, ce qui les
// retire aussi des téléphones qui les avaient déjà.
const REMOVED_AT = Date.UTC(2024, 4, 1); // v8 : Osmooz retirés
const REMOVED = new Set([
  'Mon premier jeu de parcours', 'Comme des petits singes', 'Premier jeu d’association (Nathan)',
  'Une cuillère pour Martin', 'Loto des p’tits incollables', 'Domino des p’tits incollables',
  'Maman et ses petits', 'Colorino', 'Énigmes ? Monde animal', 'Énigmes ? Corps humain',
  'Jeu de 32 cartes', 'One Piece : Deviens le roi des pirates',
  'Osmooz Couples', 'Osmooz Hot',
]);

const sc = (mode, extra = {}) => ({
  mode, teams: false, rounds: false, startScore: 20, countdownWin: 'lastStanding',
  target: 100, coopScore: false, ...extra,
});
const HIGH = sc('highest');
const COOP = sc('coop');

// [nom, joueurs min, joueurs max, durée (min), âge, comptage, extra]
const GAMES = [
  ['Splendor', 2, 4, 30, 10, HIGH, { notes: 'La fin de partie est déclenchée dès qu’un joueur atteint 15 points de prestige.' }],
  ['Terraforming Mars', 1, 5, 120, 12, HIGH],
  ['Terraforming Mars : le jeu de dés', 1, 4, 45, 14, HIGH],
  ['Chakra', 2, 4, 30, 8, HIGH],
  ['Kosmopolit', 4, 8, 15, 8, COOP],
  ['Rauha', 2, 5, 45, 10, HIGH],
  ['Les Inventeurs', 2, 5, 40, 10, HIGH],
  ['Battle Sheep', 2, 4, 15, 7, HIGH],
  ['Les Aventuriers du Rail : Europe', 2, 5, 60, 8, HIGH],
  ['Ark Nova', 1, 4, 120, 14, HIGH],
  ['Secret Identity', 3, 8, 30, 8, HIGH],
  ['Tranquillité', 1, 5, 20, 8, COOP],
  ['Château Combo', 2, 5, 25, 10, HIGH],
  ['Kingdomino', 2, 4, 15, 8, HIGH],
  ['Fun Facts', 3, 8, 30, 8, COOP],
  ['Azul', 2, 4, 40, 8, HIGH],
  ['Kids of London', 2, 5, 15, 8, HIGH],
  ['Augustus', 2, 6, 30, 8, HIGH],
  ['Mysterium', 2, 7, 45, 10, COOP],
  ['Wingspan', 1, 5, 60, 10, HIGH, { notes: 'Avec l’extension Océanie.' }],
  ['Wingspan Asie', 1, 2, 60, 10, HIGH, { notes: 'Jouable seul, ou jusqu’à 7 joueurs avec le jeu de base.' }],
  ['Seasons', 2, 4, 60, 14, HIGH],
  ['Mémoire 44', 2, 2, 60, 8, sc('target', { target: 6 }), { notes: 'Le premier à gagner le nombre de médailles du scénario l’emporte (souvent 6).' }],
  ['Scrabble Junior', 2, 4, 30, 6, HIGH],
  ['Fiesta de los Muertos', 4, 8, 15, 12, COOP],
  ['Sur les traces de Darwin', 2, 5, 30, 8, HIGH, { notes: 'Avec l’extension Correspondances.' }],
  ['Codenames', 2, 8, 15, 12, sc('highest', { teams: true }), { notes: 'Par équipes : donnez 1 point à l’équipe qui trouve tous ses agents.' }],
  ['Mr. Jack', 2, 2, 30, 9, HIGH],
  ['7 Wonders Duel', 2, 2, 30, 10, HIGH],
  ['Las Vegas', 2, 5, 30, 8, sc('highest', { rounds: true }), { dice: { count: 8, faces: 6 }, notes: '4 manches. Chaque joueur lance 8 dés.' }],
  ['Zenith', 2, 4, 20, 10, HIGH, { notes: 'À 2 joueurs, ou à 4 en équipes.' }],
  ['The Manhattan Project', 2, 5, 120, 14, HIGH],
  ['Courtisans', 2, 5, 30, 12, HIGH],
  ['Sushi Go Party!', 2, 8, 20, 8, sc('highest', { rounds: true }), { notes: '3 manches.' }],
  ['Yokai', 2, 4, 25, 8, COOP],
  ['Faraway', 2, 6, 30, 10, HIGH],
  ['Little Town', 2, 4, 45, 10, HIGH],
  ['Akropolis', 2, 4, 30, 8, HIGH],
  ['7 Wonders', 3, 7, 30, 10, HIGH],
  ['7 Wonders Architects', 2, 7, 25, 8, HIGH],
  ['Monkey Palace', 2, 4, 45, 10, HIGH],
  ['It’s a Wonderful World', 1, 5, 45, 14, HIGH],
  ['Turing Machine', 1, 4, 20, 14, HIGH, { notes: 'Le premier à trouver le code gagne.' }],
  ['Ceci n’est pas une pomme', 1, 1, 15, 6, COOP, { notes: 'Casse-tête en solo (Smart Games) : défis de difficulté croissante.' }],
  ['Osmooz Couples', 2, 2, 30, 18, COOP],
  ['Osmooz Hot', 2, 2, 30, 18, COOP],
  // Jeux des tout-petits
  ['Mon premier jeu de parcours', 2, 4, 10, 2, COOP],
  ['Comme des petits singes', 1, 4, 10, 2, COOP],
  ['Premier jeu d’association (Nathan)', 1, 4, 10, 2, COOP],
  ['Une cuillère pour Martin', 2, 4, 10, 2, COOP],
  ['Loto des p’tits incollables', 1, 4, 10, 1, COOP, { notes: 'Dès 18 mois.' }],
  ['Domino des p’tits incollables', 1, 4, 10, 1, COOP, { notes: 'Dès 18 mois.' }],
  ['Maman et ses petits', 1, 4, 10, 2, COOP],
  ['Colorino', 1, 4, 10, 2, COOP],
  // Ajouts (version 2 du catalogue) — toujours à la fin : l'ordre fixe les identifiants.
  ['Skyjo', 2, 8, 30, 8, sc('lowest', { rounds: true }), { notes: 'La partie s’arrête quand un joueur atteint 100 points. Le plus petit total gagne.' }],
  ['La Guerre des Moutons', 2, 4, 30, 10, HIGH],
  ['Speedbac', 2, 8, 20, 8, HIGH],
  ['Odin', 2, 6, 15, 8, sc('lowest', { rounds: true }), { notes: 'Chaque carte restant en main à la fin d’une manche vaut 1 point. Le plus petit total gagne.' }],
  ['Star Realms', 2, 2, 20, 12, sc('countdown', { startScore: 50, countdownWin: 'lastStanding' }), { notes: 'Chaque joueur commence avec 50 points d’influence.' }],
  ['Boursicocotte', 3, 5, 30, 10, HIGH],
  ['Texto!', 2, 6, 15, 8, HIGH],
  ['Énigmes ? Monde animal', 1, 6, 20, 7, HIGH],
  ['Énigmes ? Corps humain', 1, 6, 20, 7, HIGH],
  ['Le Petit Bac', 2, 8, 30, 8, sc('highest', { rounds: true })],
  ['Parade', 2, 6, 45, 10, sc('lowest'), { notes: 'Le plus petit total gagne.' }],
  ['Dobble', 2, 8, 15, 6, HIGH, { notes: 'Plusieurs versions à la maison.' }],
  ['Timeline', 2, 8, 15, 8, HIGH],
  ['Speed Runners', 2, 4, 15, 8, HIGH],
  ['Cortex Challenge', 2, 6, 15, 8, HIGH],
  ['Médiévallons', 2, 5, 20, 8, HIGH],
  ['Bazar Bizarre 2.0', 2, 8, 20, 8, HIGH],
  ['Codex Naturalis', 2, 4, 20, 7, HIGH],
  ['Bandido', 1, 4, 15, 6, COOP],
  ['De l’Orc pour les Braves', 2, 4, 15, 8, HIGH],
  ['Taboo XXL', 4, 10, 30, 12, sc('highest', { teams: true })],
  ['Sea Salt & Paper', 2, 4, 30, 8, sc('target', { target: 40, rounds: true }), { notes: 'Score à atteindre selon le nombre de joueurs : 40 à 2, 35 à 3, 30 à 4.' }],
  ['Trio', 3, 6, 15, 7, HIGH],
  ['Taco Loco', 2, 6, 15, 8, HIGH],
  ['That’s Not a Hat', 3, 8, 15, 8, sc('lowest'), { notes: 'Le moins de cartes pénalité l’emporte.' }],
  ['Service Compris !', 3, 6, 30, 10, HIGH],
  ['The Line', 2, 8, 15, 10, HIGH],
  ['Les Bâtisseurs : Moyen-Âge', 1, 4, 30, 10, HIGH],
  ['Similo : Animaux sauvages', 2, 8, 10, 7, COOP],
  ['Jeu de 32 cartes', 2, 6, 30, 8, HIGH, { notes: 'Belote, bataille, huit américain…' }],
  ['L’Imposteur', 3, 10, 20, 10, HIGH],
  ['Uno', 2, 10, 20, 7, sc('target', { target: 500, rounds: true }), { notes: 'Le gagnant d’une manche marque les points des cartes restant chez les autres.' }],
  ['One Piece : Deviens le roi des pirates', 2, 6, 30, 8, HIGH],
  ['Loup-Garou pour une nuit', 3, 10, 10, 9, HIGH],
  ['Duck & Cover', 2, 6, 20, 8, HIGH],
  ['The Crew : en quête de la neuvième planète', 2, 5, 20, 10, COOP],
  // Ajouts (version 6)
  ['Fyfe', 2, 4, 30, 10, HIGH],
  ['Blokus', 2, 4, 30, 7, sc('lowest'), { notes: 'Chaque carré non posé coûte un point : le plus petit total gagne.' }],
  ['Cascadia', 1, 4, 45, 10, HIGH],
  ['Codenames Duo', 2, 4, 15, 12, COOP],
  ['Viticulture : Édition essentielle', 1, 6, 60, 14, HIGH],
  ['Pick Picknic', 2, 6, 30, 8, HIGH],
  ['Croâ !', 2, 4, 30, 7, HIGH],
  ['Dinosaur World', 2, 4, 90, 14, HIGH],
  ['Forêt Mixte', 2, 5, 60, 10, HIGH],
  ['Top Ten', 4, 9, 30, 14, COOP],
  ['Les Caprices du Roi', 2, 5, 20, 8, HIGH, { notes: 'Infos à vérifier sur la boîte.' }],
  ['Chabyrinthe', 2, 4, 20, 7, HIGH],
  ['Taï Chi Chuan', 2, 6, 20, 9, HIGH],
  ['Carambouille', 3, 6, 30, 10, HIGH],
  ['Le Collier de la Reine', 2, 5, 45, 10, HIGH],
  ['Chat Perché', 2, 4, 30, 7, HIGH],
  ['Perudo', 2, 6, 30, 8, sc('countdown', { startScore: 5, countdownWin: 'lastStanding' }), { dice: { count: 5, faces: 6 }, notes: 'Chacun commence avec 5 dés et en perd un à chaque défi perdu : le dernier qui a encore des dés gagne.' }],
  ['Elixir', 3, 6, 30, 10, HIGH, { notes: 'Infos à vérifier sur la boîte.' }],
  ['Camelot', 2, 4, 20, 8, HIGH, { notes: 'Infos à vérifier sur la boîte.' }],
  // Ajouts (version 7)
  ['Noé', 2, 5, 20, 8, sc('lowest', { rounds: true }), { notes: 'Le moins de points de pénalité l’emporte.' }],
  ['Wave', 2, 4, 25, 10, COOP],
  ['Saboteur', 2, 12, 30, 8, HIGH, { notes: 'Jeu de base + extension « Les mineurs contre-attaquent ».' }],
  ['À toi de deviner !', 2, 6, 15, 6, HIGH],
  ['Les Loups-Garous de Thiercelieux', 8, 18, 30, 10, HIGH],
  ['Time’s Up!', 4, 12, 45, 12, sc('highest', { teams: true, rounds: true }), { notes: '3 manches : description libre, un seul mot, mime.' }],
  ['6 qui prend !', 2, 10, 45, 10, sc('lowest', { rounds: true }), { notes: 'Le moins de têtes de bœuf l’emporte.' }],
  ['Similo : Mythes', 2, 8, 10, 7, COOP],
  ['Unanimo', 3, 12, 20, 7, sc('highest', { rounds: true })],
  // Ajouts (version 9)
  ['Rubik’s Race', 2, 2, 10, 7, HIGH, { notes: 'Le premier à reproduire le motif tiré gagne la manche.' }],
  // Ajouts (version 10)
  ['Rush Hour', 1, 1, 20, 8, HIGH, { notes: 'Casse-tête en solo : 40 défis de difficulté croissante.' }],
  ['Pokémon : Académie de Combat', 2, 2, 20, 6, HIGH, { notes: 'Initiation au jeu de cartes Pokémon, avec decks prêts à jouer.' }],
  ['Gagne ton papa !', 1, 2, 10, 5, HIGH, { notes: 'Le premier à remplir son rectangle avec ses pièces gagne la manche.' }],
  ['Défis Nature', 2, 6, 20, 7, HIGH, { notes: 'Le joueur qui remporte toutes les cartes gagne. Plusieurs boîtes à la maison.' }],
  ['Escargots… Prêts ? Partez !', 2, 6, 10, 3, HIGH, { dice: { count: 2, faces: 6 }, notes: 'Les dés de couleur font avancer les escargots.' }],
  ['Gravity Maze', 1, 1, 20, 8, HIGH, { notes: 'Casse-tête en solo : 60 défis de difficulté croissante.' }],
  ['Dr. Good !', 2, 6, 30, 10, HIGH, { notes: 'Infos à vérifier sur la boîte.' }],
  ['La Cité d’Or', 1, 1, 15, 8, HIGH, { notes: 'Casse-tête Smart Games en solo, défis de difficulté croissante.' }],
  ['Jenga', 1, 8, 15, 6, HIGH, { notes: 'Celui qui fait tomber la tour a perdu.' }],
  ['Pyramide d’animaux', 2, 4, 15, 4, HIGH, { dice: { count: 1, faces: 6 }, notes: 'Le premier qui a posé tous ses animaux gagne.' }],
  ['Unlock! Kids', 1, 4, 20, 6, COOP, { notes: 'Escape game coopératif. Deux boîtes à la maison.' }],
  ['Memory : Les animaux', 2, 8, 20, 4, HIGH, { notes: 'Celui qui a le plus de paires gagne.' }],
  // Ajouts (version 11)
  ['La Toupie voyageuse', 2, 4, 15, 4, HIGH, { notes: 'Infos à vérifier sur la boîte.' }],
  // Ajouts (version 12) : idées de jeux à essayer, rangées dans « À tester »
  ['Harmonies', 1, 4, 40, 10, HIGH, { status: 'totest', notes: 'On construit des paysages avec des jetons pour y installer des animaux. Dans l’esprit de Cascadia.' }],
  ['Everdell', 1, 4, 60, 10, HIGH, { status: 'totest', notes: 'Moteur de cartes dans une forêt d’animaux, au beau matériel.' }],
  ['Earth', 1, 5, 60, 13, HIGH, { status: 'totest', notes: 'Moteur de cartes sur la nature, pour les amateurs de Wingspan et Ark Nova.' }],
  ['Flip 7', 3, 18, 20, 8, sc('target', { target: 200, rounds: true }), { status: 'totest', notes: 'Stop ou encore : le premier à 200 points gagne.' }],
  ['Les Cités perdues', 2, 2, 30, 10, sc('highest', { rounds: true }), { status: 'totest', notes: 'Un classique à deux, en 3 manches.' }],
  ['Just One', 3, 7, 20, 8, sc('coop', { coopScore: true }), { status: 'totest', notes: 'Faire deviner des mots tous ensemble ; score sur 13 cartes.' }],
  ['So Clover!', 3, 6, 30, 10, sc('coop', { coopScore: true }), { status: 'totest', notes: 'Association de mots coopérative.' }],
  ['The Crew : Mission sous-marine', 2, 5, 20, 10, COOP, { status: 'totest', notes: 'La suite de The Crew : plis coopératifs, missions de plus en plus dures.' }],
  ['Dixit', 3, 8, 30, 8, sc('target', { target: 30, rounds: true }), { status: 'totest', notes: 'Imagination et devinettes avec des cartes illustrées ; le premier à 30 points gagne.' }],
  ['Zombie Kidz Évolution', 2, 4, 15, 7, COOP, { status: 'totest', notes: 'Coopératif qui évolue au fil des parties (autocollants à débloquer).' }],
  ['Dragomino', 2, 4, 20, 5, HIGH, { status: 'totest', notes: 'La version enfants de Kingdomino.' }],
  ['Unlock!', 1, 6, 60, 10, COOP, { status: 'totest', notes: 'Escape game en cartes, version classique : l’étape après Unlock! Kids.' }],
  ['Heat : Pedal to the Metal', 1, 6, 60, 10, HIGH, { notes: 'Course de voitures avec des cartes : le premier à franchir la ligne d’arrivée gagne.' }],
  // Ajouts (version 13) : vus à l'association, rangés dans « À tester »
  ['Loco Circus', 1, 1, 10, 3, HIGH, { status: 'totest', notes: 'Smart Games, 48 défis de facile à difficile : préparer Firmin le train.' }],
  ['IQ Love', 1, 1, 10, 6, HIGH, { status: 'totest', notes: 'Casse-tête Smart Games, 120 défis. Nom et infos à vérifier sur la boîte.' }],
  ['La Fée aux fleurs', 1, 4, 10, 2, HIGH, { status: 'tested', notes: 'HABA, « Mes premiers jeux ». Infos à vérifier sur la boîte.' }],
  ['Little Cooperation', 1, 4, 10, 2, COOP, { status: 'tested', notes: 'Djeco, premier jeu coopératif (2 ans et demi à 5 ans).' }],
  ['Rhino Hero Junior', 1, 4, 10, 2, HIGH, { status: 'tested', notes: 'HABA, « Mes premiers jeux ». Infos à vérifier sur la boîte.' }],
  ['Keekee', 1, 6, 10, 4, HIGH, { status: 'tested', notes: 'Âge à vérifier sur la boîte.' }],
  ['Tactilo Loto', 1, 4, 10, 3, HIGH, { status: 'totest', notes: 'Djeco : reconnaître les animaux au toucher.' }],
  // Ajouts (version 15) : testés à l'association
  ['Château Logique', 1, 1, 10, 3, HIGH, { status: 'tested', notes: 'Smart Games, 48 défis de facile à difficile : bâtir tours et châteaux.' }],
  // Ajouts (version 16)
  ['Dune : Imperium', 1, 4, 90, 14, sc('target', { target: 10 }), { status: 'totest', notes: 'Construction de deck et placement d’ouvriers dans l’univers de Dune : le premier à 10 points de victoire déclenche la fin.' }],
  // Ajouts (version 17)
  ['Point City', 1, 4, 30, 10, HIGH, { status: 'totest', notes: 'Draft de cartes : on récupère ressources et bâtiments pour construire la ville qui rapporte le plus de points.' }],
  // Ajouts (version 18) : nouveaux jeux de la maison
  ['Invocations', 1, 4, 30, 10, HIGH, { notes: 'Éditeur et comptage à vérifier sur la boîte.' }],
  // Ajouts (version 19)
  ['Ganymède', 2, 4, 30, 14, HIGH, { status: 'tested', notes: 'Recruter des colons, les faire voyager vers Mars puis Ganymède, et lancer des vaisseaux vers des planètes lointaines. 20 à 40 min.' }],
  // Ajouts (version 20)
  ['La Vallée des Tori', 1, 4, 30, 10, HIGH, { status: 'totest', notes: 'Choisir des tuiles de paysage et les placer sur son plateau pour composer le plus beau tableau, en respectant les conditions de chaque paysage.' }],
  // Ajouts (version 21)
  ['Domino Up', 1, 4, 10, 3, HIGH, { status: 'totest', notes: 'Djeco : 28 dominos en bois en forme d’animaux, à associer par couleur, à plat puis debout. Nombre de joueurs à vérifier.' }],
  ['Mémotager', 2, 6, 15, 3, HIGH, { status: 'totest', notes: 'Vilac : mémo en bois, être le premier à récolter tous les légumes en évitant les lapins chipeurs. Avec un mini loto des recettes. Durée à vérifier.' }],
];

/**
 * Corrections ponctuelles des jeux déjà présents sur les téléphones. Un champ
 * n'est changé que s'il a encore l'ancienne valeur : ce que la famille a
 * modifié entre-temps est conservé.
 */
const PATCHES = [
  { version: 15, name: 'Little Cooperation', fields: { status: ['totest', 'tested'] } },
  { version: 15, name: 'Rhino Hero Junior', fields: { status: ['totest', 'tested'] } },
  { version: 15, name: 'La Fée aux fleurs', fields: { status: ['totest', 'tested'] } },
  // Heat est arrivé à la maison (infos lues sur la boîte : 1 à 6 joueurs, 10+, 60 min).
  { version: 18, name: 'Heat : Pedal to the Metal', fields: { status: ['totest', 'owned'], duration: [45, 60] } },
  { version: 15, name: 'Keekee', fields: {
    status: ['totest', 'tested'], minPlayers: [2, 1], maxPlayers: [4, 6], duration: [15, 10],
    notes: ['Infos à vérifier sur la boîte.', 'Âge à vérifier sur la boîte.'],
  } },
];

// Styles de jeu (voir logic/styles.js).
const STYLES = {
  'Rubik’s Race': ['rapidite', 'reflexion', 'famille'],
  'Rush Hour': ['reflexion'],
  'Pokémon : Académie de Combat': ['cartes', 'strategie', 'enfants'],
  'Gagne ton papa !': ['reflexion', 'rapidite', 'famille'],
  'Défis Nature': ['cartes', 'quiz', 'enfants'],
  'Escargots… Prêts ? Partez !': ['des', 'enfants'],
  'Gravity Maze': ['reflexion'],
  'Dr. Good !': ['quiz', 'famille'],
  'La Cité d’Or': ['reflexion'],
  'Jenga': ['ambiance', 'famille'],
  'Pyramide d’animaux': ['enfants', 'famille', 'des'],
  'Unlock! Kids': ['coop', 'enfants', 'reflexion'],
  'Memory : Les animaux': ['enfants', 'famille'],
  'La Toupie voyageuse': ['enfants', 'famille'],
  'Harmonies': ['famille', 'strategie', 'reflexion'],
  'Everdell': ['strategie', 'cartes'],
  'Earth': ['strategie', 'cartes'],
  'Flip 7': ['cartes', 'ambiance', 'famille'],
  'Les Cités perdues': ['cartes', 'strategie'],
  'Just One': ['coop', 'mots', 'ambiance'],
  'So Clover!': ['coop', 'mots'],
  'The Crew : Mission sous-marine': ['coop', 'cartes'],
  'Dixit': ['ambiance', 'famille'],
  'Zombie Kidz Évolution': ['coop', 'enfants'],
  'Dragomino': ['enfants', 'famille'],
  'Unlock!': ['coop', 'reflexion'],
  'Heat : Pedal to the Metal': ['famille', 'strategie', 'cartes'],
  'Loco Circus': ['reflexion', 'enfants'],
  'IQ Love': ['reflexion'],
  'La Fée aux fleurs': ['enfants'],
  'Little Cooperation': ['coop', 'enfants'],
  'Rhino Hero Junior': ['enfants', 'rapidite'],
  'Keekee': ['enfants'],
  'Tactilo Loto': ['enfants'],
  'Château Logique': ['reflexion', 'enfants'],
  'Dune : Imperium': ['strategie', 'cartes'],
  'Point City': ['cartes', 'strategie', 'famille'],
  'Invocations': ['cartes', 'strategie'],
  'Ganymède': ['strategie', 'cartes'],
  'La Vallée des Tori': ['famille', 'reflexion'],
  'Domino Up': ['enfants'],
  'Mémotager': ['enfants', 'famille'],
  'Noé': ['cartes', 'famille'],
  'Wave': ['coop', 'cartes'],
  'Saboteur': ['bluff', 'cartes', 'ambiance'],
  'À toi de deviner !': ['enfants', 'bluff'],
  'Les Loups-Garous de Thiercelieux': ['bluff', 'ambiance'],
  'Time’s Up!': ['ambiance', 'mots'],
  '6 qui prend !': ['cartes', 'famille'],
  'Similo : Mythes': ['coop', 'bluff'],
  'Unanimo': ['mots', 'ambiance'],
  'Fyfe': ['strategie', 'reflexion'],
  'Blokus': ['strategie', 'famille', 'reflexion'],
  'Cascadia': ['strategie', 'famille'],
  'Codenames Duo': ['coop', 'mots'],
  'Viticulture : Édition essentielle': ['strategie'],
  'Pick Picknic': ['famille', 'bluff'],
  'Croâ !': ['strategie', 'famille'],
  'Dinosaur World': ['strategie'],
  'Forêt Mixte': ['cartes', 'strategie'],
  'Top Ten': ['ambiance', 'coop'],
  'Les Caprices du Roi': ['cartes'],
  'Chabyrinthe': ['famille', 'reflexion'],
  'Taï Chi Chuan': ['mots', 'rapidite'],
  'Carambouille': ['bluff', 'ambiance'],
  'Le Collier de la Reine': ['cartes', 'strategie'],
  'Chat Perché': ['famille'],
  'Perudo': ['bluff', 'des', 'ambiance'],
  'Elixir': ['cartes', 'ambiance'],
  'Camelot': ['cartes'],
  'Splendor': ['strategie', 'cartes', 'famille'],
  'Terraforming Mars': ['strategie'],
  'Terraforming Mars : le jeu de dés': ['strategie', 'des'],
  'Chakra': ['strategie', 'famille'],
  'Kosmopolit': ['ambiance', 'coop'],
  'Rauha': ['strategie'],
  'Les Inventeurs': ['strategie'],
  'Battle Sheep': ['strategie', 'famille', 'enfants'],
  'Les Aventuriers du Rail : Europe': ['strategie', 'famille'],
  'Ark Nova': ['strategie', 'cartes'],
  'Secret Identity': ['ambiance', 'bluff'],
  'Tranquillité': ['coop', 'cartes', 'reflexion'],
  'Château Combo': ['cartes', 'strategie'],
  'Kingdomino': ['famille', 'strategie'],
  'Fun Facts': ['ambiance', 'coop'],
  'Azul': ['famille', 'strategie', 'reflexion'],
  'Kids of London': ['cartes', 'bluff'],
  'Augustus': ['famille'],
  'Mysterium': ['coop', 'bluff'],
  'Wingspan': ['strategie', 'cartes'],
  'Wingspan Asie': ['strategie', 'cartes'],
  'Seasons': ['strategie', 'cartes', 'des'],
  'Mémoire 44': ['strategie', 'des'],
  'Scrabble Junior': ['mots', 'enfants'],
  'Fiesta de los Muertos': ['ambiance', 'coop', 'mots'],
  'Sur les traces de Darwin': ['famille', 'strategie'],
  'Codenames': ['ambiance', 'mots'],
  'Mr. Jack': ['bluff', 'strategie'],
  '7 Wonders Duel': ['strategie', 'cartes'],
  'Las Vegas': ['des', 'famille'],
  'Zenith': ['strategie', 'cartes'],
  'The Manhattan Project': ['strategie'],
  'Courtisans': ['cartes', 'bluff'],
  'Sushi Go Party!': ['cartes', 'famille'],
  'Yokai': ['coop', 'reflexion'],
  'Faraway': ['cartes', 'strategie'],
  'Little Town': ['strategie', 'famille'],
  'Akropolis': ['famille', 'strategie', 'reflexion'],
  '7 Wonders': ['strategie', 'cartes'],
  '7 Wonders Architects': ['famille', 'cartes'],
  'Monkey Palace': ['strategie', 'famille'],
  'It’s a Wonderful World': ['strategie', 'cartes'],
  'Turing Machine': ['reflexion', 'bluff'],
  'Ceci n’est pas une pomme': ['reflexion', 'enfants'],
  'Osmooz Couples': ['ambiance'],
  'Osmooz Hot': ['ambiance'],
  'Mon premier jeu de parcours': ['enfants'],
  'Comme des petits singes': ['enfants'],
  'Premier jeu d’association (Nathan)': ['enfants'],
  'Une cuillère pour Martin': ['enfants', 'coop'],
  'Loto des p’tits incollables': ['enfants'],
  'Domino des p’tits incollables': ['enfants'],
  'Maman et ses petits': ['enfants'],
  'Colorino': ['enfants'],
  'Skyjo': ['cartes', 'famille'],
  'La Guerre des Moutons': ['famille', 'strategie'],
  'Speedbac': ['rapidite', 'mots', 'ambiance'],
  'Odin': ['cartes'],
  'Star Realms': ['cartes', 'strategie'],
  'Boursicocotte': ['bluff', 'cartes', 'famille'],
  'Texto!': ['mots', 'rapidite'],
  'Énigmes ? Monde animal': ['quiz', 'enfants'],
  'Énigmes ? Corps humain': ['quiz', 'enfants'],
  'Le Petit Bac': ['mots', 'ambiance'],
  'Parade': ['cartes'],
  'Dobble': ['rapidite', 'enfants', 'famille'],
  'Timeline': ['quiz', 'cartes'],
  'Speed Runners': ['rapidite', 'cartes'],
  'Cortex Challenge': ['rapidite', 'reflexion'],
  'Médiévallons': ['cartes', 'famille'],
  'Bazar Bizarre 2.0': ['rapidite', 'enfants'],
  'Codex Naturalis': ['cartes', 'strategie'],
  'Bandido': ['coop', 'enfants'],
  'De l’Orc pour les Braves': ['cartes', 'ambiance'],
  'Taboo XXL': ['ambiance', 'mots'],
  'Sea Salt & Paper': ['cartes'],
  'Trio': ['cartes', 'reflexion'],
  'Taco Loco': ['ambiance'],
  'That’s Not a Hat': ['ambiance', 'bluff'],
  'Service Compris !': ['cartes', 'ambiance'],
  'The Line': ['quiz', 'ambiance'],
  'Les Bâtisseurs : Moyen-Âge': ['strategie', 'cartes'],
  'Similo : Animaux sauvages': ['coop', 'bluff'],
  'Jeu de 32 cartes': ['cartes'],
  'L’Imposteur': ['ambiance', 'bluff'],
  'Uno': ['cartes', 'famille'],
  'One Piece : Deviens le roi des pirates': ['quiz'],
  'Loup-Garou pour une nuit': ['bluff', 'ambiance'],
  'Duck & Cover': ['cartes'],
  'The Crew : en quête de la neuvième planète': ['coop', 'cartes'],
};

// Éditeurs (édition française). Laissés vides quand ils ne sont pas confirmés.
const PUBLISHERS = {
  'Château Logique': 'Smart Games', 'Loco Circus': 'Smart Games', 'IQ Love': 'Smart Games', 'La Cité d’Or': 'Smart Games',
  'Ceci n’est pas une pomme': 'Smart Games',
  'Escargots… Prêts ? Partez !': 'HABA', 'Pyramide d’animaux': 'HABA', 'La Fée aux fleurs': 'HABA',
  'Rhino Hero Junior': 'HABA', 'À toi de deviner !': 'HABA',
  'Little Cooperation': 'Djeco', 'Tactilo Loto': 'Djeco', 'Domino Up': 'Djeco', 'Mémotager': 'Vilac',
  'Rush Hour': 'ThinkFun', 'Gravity Maze': 'ThinkFun',
  'Point City': 'Gigamic', 'Akropolis': 'Gigamic', 'Bazar Bizarre 2.0': 'Gigamic', 'Texto!': 'Gigamic', 'Médiévallons': 'Gigamic',
  'Similo : Animaux sauvages': 'Gigamic', 'Similo : Mythes': 'Gigamic', 'Pick Picknic': 'Gigamic',
  'Saboteur': 'Gigamic', '6 qui prend !': 'Gigamic', 'Gagne ton papa !': 'Gigamic',
  'Sushi Go Party!': 'Cocktail Games', 'Trio': 'Cocktail Games', 'Top Ten': 'Cocktail Games',
  'Unanimo': 'Cocktail Games', 'Chabyrinthe': 'Cocktail Games', 'Taï Chi Chuan': 'Cocktail Games',
  'Battle Sheep': 'Blue Orange', 'Kingdomino': 'Blue Orange', 'Fyfe': 'Blue Orange', 'Dragomino': 'Blue Orange',
  'Keekee': 'Blue Orange',
  'Codenames': 'Iello', 'Codenames Duo': 'Iello', 'Little Town': 'Iello',
  'The Crew : en quête de la neuvième planète': 'Iello', 'The Crew : Mission sous-marine': 'Iello', 'Wave': 'Iello',
  'Star Realms': 'Iello', 'Les Cités perdues': 'Iello',
  'Codex Naturalis': 'Bombyx', 'Sea Salt & Paper': 'Bombyx', 'Les Bâtisseurs : Moyen-Âge': 'Bombyx',
  'Les Inventeurs': 'Bombyx',
  '7 Wonders': 'Repos Production', '7 Wonders Duel': 'Repos Production', '7 Wonders Architects': 'Repos Production',
  'Time’s Up!': 'Repos Production', 'Just One': 'Repos Production', 'So Clover!': 'Repos Production',
  'Fun Facts': 'Repos Production',
  'Mysterium': 'Libellud', 'Seasons': 'Libellud', 'Dixit': 'Libellud', 'Harmonies': 'Libellud',
  'Les Aventuriers du Rail : Europe': 'Days of Wonder', 'Mémoire 44': 'Days of Wonder',
  'Heat : Pedal to the Metal': 'Days of Wonder',
  'Château Combo': 'Catch Up Games', 'Courtisans': 'Catch Up Games', 'Faraway': 'Catch Up Games',
  'Flip 7': 'Catch Up Games',
  'Kosmopolit': 'Helvetiq', 'Odin': 'Helvetiq', 'Bandido': 'Helvetiq', 'Taco Loco': 'Helvetiq',
  'Splendor': 'Space Cowboys', 'Unlock!': 'Space Cowboys', 'Unlock! Kids': 'Space Cowboys',
  'Augustus': 'Hurrican', 'Mr. Jack': 'Hurrican',
  'Wingspan': 'Matagot', 'Wingspan Asie': 'Matagot', 'Everdell': 'Matagot',
  'Dune : Imperium': 'Lucky Duck Games', 'Cascadia': 'Lucky Duck Games', 'Tranquillité': 'Lucky Duck Games', 'Earth': 'Lucky Duck Games',
  'It’s a Wonderful World': 'La Boîte de Jeu', 'Viticulture : Édition essentielle': 'La Boîte de Jeu',
  'Dinosaur World': 'La Boîte de Jeu',
  'Turing Machine': 'Le Scorpion Masqué', 'Zombie Kidz Évolution': 'Le Scorpion Masqué',
  'Terraforming Mars': 'Intrafin', 'Terraforming Mars : le jeu de dés': 'Intrafin',
  'That’s Not a Hat': 'Ravensburger', 'Memory : Les animaux': 'Ravensburger', 'Las Vegas': 'Ravensburger',
  'Boursicocotte': 'Ravensburger', 'Loup-Garou pour une nuit': 'Ravensburger',
  'La Guerre des Moutons': 'Asmodee', 'De l’Orc pour les Braves': 'Asmodee', 'Service Compris !': 'Asmodee',
  'Elixir': 'Asmodee', 'Camelot': 'Asmodee', 'Noé': 'Asmodee',
  'Dobble': 'Zygomatic', 'Timeline': 'Zygomatic', 'Perudo': 'Zygomatic',
  'Scrabble Junior': 'Mattel', 'Uno': 'Mattel', 'Blokus': 'Mattel',
  'Taboo XXL': 'Hasbro', 'Jenga': 'Hasbro',
  'Kids of London': 'La Haute Roche', 'Carambouille': 'La Haute Roche',
  'Chakra': 'Blam!',
  'Rauha': 'Grrre Games',
  'Secret Identity': 'Funnyfox',
  'Ark Nova': 'Super Meeple',
  'Azul': 'Plan B Games',
  'Sur les traces de Darwin': 'Sorry We Are French', 'Ganymède': 'Sorry We Are French',
  'Fiesta de los Muertos': 'Oldchap Games',
  'Zenith': 'Play Punk',
  'Yokai': 'Bankiiiz Editions',
  'Monkey Palace': 'Dotted Games',
  'Skyjo': 'Magilano',
  'Speedbac': 'ATM Gaming',
  'Parade': 'Filosofia',
  'Cortex Challenge': 'Captain Macaque',
  'The Line': 'Monolith',
  'L’Imposteur': 'Oh Happy Games',
  'Duck & Cover': 'Captain Games',
  'Croâ !': 'Morning',
  'Forêt Mixte': 'Lookout Games',
  'Les Caprices du Roi': 'Origames', 'La Vallée des Tori': 'Origames',
  'Les Loups-Garous de Thiercelieux': 'Lui-même',
  'Rubik’s Race': 'Spin Master',
  'Pokémon : Académie de Combat': 'The Pokémon Company',
  'Défis Nature': 'Bioviva',
  'Dr. Good !': 'Lansay',
  'La Toupie voyageuse': 'Spinboard Games',
};

// Vignettes : un dessin (emoji) qui évoque chaque jeu.
const ICONS = {
  'Rubik’s Race': '🟨',
  'Rush Hour': '🚗', 'Pokémon : Académie de Combat': '⚡', 'Gagne ton papa !': '🧩', 'Défis Nature': '🐾',
  'Escargots… Prêts ? Partez !': '🐌', 'Gravity Maze': '🔮', 'Dr. Good !': '🩺', 'La Cité d’Or': '🪙',
  'Jenga': '🪵', 'Pyramide d’animaux': '🐊', 'Unlock! Kids': '🐈‍⬛', 'Memory : Les animaux': '🐴',
  'La Toupie voyageuse': '🌀',
  'Harmonies': '🏞️', 'Everdell': '🌲', 'Earth': '🌱', 'Flip 7': '7️⃣', 'Les Cités perdues': '🗺️', 'Just One': '☝️',
  'So Clover!': '🍀', 'The Crew : Mission sous-marine': '🐙', 'Dixit': '🖼️', 'Zombie Kidz Évolution': '🧟',
  'Dragomino': '🐉', 'Unlock!': '🔐', 'Heat : Pedal to the Metal': '🏎️',
  'Loco Circus': '🚂', 'IQ Love': '💖', 'La Fée aux fleurs': '🧚', 'Little Cooperation': '🦭', 'Rhino Hero Junior': '🦏',
  'Keekee': '🐒', 'Tactilo Loto': '✋', 'Château Logique': '🏰', 'Dune : Imperium': '🪱', 'Point City': '🏙️', 'Invocations': '✨', 'Ganymède': '🪐', 'La Vallée des Tori': '⛩️', 'Domino Up': '🐻', 'Mémotager': '🥕',
  'Noé': '🛶',
  'Wave': '🏄',
  'Saboteur': '⛏️',
  'À toi de deviner !': '❓',
  'Les Loups-Garous de Thiercelieux': '🌕',
  'Time’s Up!': '⏰',
  '6 qui prend !': '🐮',
  'Similo : Mythes': '🔱',
  'Unanimo': '💡',
  'Fyfe': '🌿',
  'Blokus': '🟥',
  'Cascadia': '🦌',
  'Codenames Duo': '🕶️',
  'Viticulture : Édition essentielle': '🍇',
  'Pick Picknic': '🐓',
  'Croâ !': '🐸',
  'Dinosaur World': '🦖',
  'Forêt Mixte': '🌳',
  'Top Ten': '🔟',
  'Les Caprices du Roi': '🤴',
  'Chabyrinthe': '🐈‍⬛',
  'Taï Chi Chuan': '🐉',
  'Carambouille': '🫏',
  'Le Collier de la Reine': '📿',
  'Chat Perché': '🐱',
  'Perudo': '🏺',
  'Elixir': '🧪',
  'Camelot': '⚜️',
  'Splendor': '💎', 'Terraforming Mars': '🪐', 'Terraforming Mars : le jeu de dés': '🎲', 'Chakra': '🧘',
  'Kosmopolit': '🍜', 'Rauha': '🌲', 'Les Inventeurs': '💡', 'Battle Sheep': '🐑',
  'Les Aventuriers du Rail : Europe': '🚂', 'Ark Nova': '🐘', 'Secret Identity': '🕵️', 'Tranquillité': '🌊',
  'Château Combo': '🏰', 'Kingdomino': '👑', 'Fun Facts': '🤔', 'Azul': '🔷', 'Kids of London': '🧒',
  'Augustus': '🦅', 'Mysterium': '👻', 'Wingspan': '🐦', 'Wingspan Asie': '🦜', 'Seasons': '🍂',
  'Mémoire 44': '🪖', 'Scrabble Junior': '🔤', 'Fiesta de los Muertos': '💀', 'Sur les traces de Darwin': '🐢',
  'Codenames': '🔎', 'Mr. Jack': '🎩', '7 Wonders Duel': '⚔️', 'Las Vegas': '🎰', 'Zenith': '🌌',
  'The Manhattan Project': '☢️', 'Courtisans': '👸', 'Sushi Go Party!': '🍣', 'Yokai': '🦊', 'Faraway': '🏜️',
  'Little Town': '🏘️', 'Akropolis': '🏛️', '7 Wonders': '🗿', '7 Wonders Architects': '🏗️',
  'Monkey Palace': '🐒', 'It’s a Wonderful World': '🌍', 'Turing Machine': '🧮', 'Ceci n’est pas une pomme': '🍎',
  'Osmooz Couples': '💞', 'Osmooz Hot': '🔥', 'Mon premier jeu de parcours': '🐞', 'Comme des petits singes': '🐵',
  'Premier jeu d’association (Nathan)': '🧩', 'Une cuillère pour Martin': '🥄', 'Loto des p’tits incollables': '🦔',
  'Domino des p’tits incollables': '🐄', 'Maman et ses petits': '🐰', 'Colorino': '🌈',
  'Skyjo': '🃏', 'La Guerre des Moutons': '🐏', 'Speedbac': '⏱️', 'Odin': '🛡️', 'Star Realms': '🚀',
  'Boursicocotte': '🐔', 'Texto!': '💬', 'Énigmes ? Monde animal': '🦒', 'Énigmes ? Corps humain': '🫀',
  'Le Petit Bac': '✏️', 'Parade': '😼', 'Dobble': '👀', 'Timeline': '⏳', 'Speed Runners': '🏃',
  'Cortex Challenge': '🧠', 'Médiévallons': '🗡️', 'Bazar Bizarre 2.0': '🐭', 'Codex Naturalis': '🍄',
  'Bandido': '🦹', 'De l’Orc pour les Braves': '👹', 'Taboo XXL': '🤐', 'Sea Salt & Paper': '⛵', 'Trio': '3️⃣',
  'Taco Loco': '🌮', 'That’s Not a Hat': '🎁', 'Service Compris !': '🍽️', 'The Line': '📏',
  'Les Bâtisseurs : Moyen-Âge': '⚒️', 'Similo : Animaux sauvages': '🦁', 'Jeu de 32 cartes': '♠️',
  'L’Imposteur': '🎭', 'Uno': '🔴', 'One Piece : Deviens le roi des pirates': '🏴‍☠️', 'Loup-Garou pour une nuit': '🐺',
  'Duck & Cover': '🦆', 'The Crew : en quête de la neuvième planète': '👩‍🚀',
};

const pad = (n) => String(n).padStart(4, '0');

export function catalogGames() {
  return GAMES.map(([name, minPlayers, maxPlayers, duration, minAge, scoring, extra = {}], i) => ({
    id: `00000000-0000-4000-8000-00000001${pad(i + 1)}`,
    createdAt: T,
    updatedAt: REVISED,
    deleted: false,
    name,
    logo: null,
    minPlayers,
    maxPlayers,
    duration,
    minAge,
    scoring: structuredClone(scoring),
    dice: null,
    icon: ICONS[name] || null,
    styles: STYLES[name] || [],
    publisher: PUBLISHERS[name] || '',
    notes: '',
    ...structuredClone(extra),
  })).map((g) => (REMOVED.has(g.name) ? { ...g, deleted: true, updatedAt: REMOVED_AT } : g));
}

/** Nom simplifié pour repérer un même jeu saisi à la main (accents, ponctuation…). */
export function normalizeName(name = '') {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Corrections à appliquer aux jeux présents, pour un téléphone resté à la version `fromVersion`. */
export function catalogPatches(existingGames = [], fromVersion = 0) {
  const out = [];
  for (const patch of PATCHES.filter((p) => p.version > fromVersion)) {
    const target = normalizeName(patch.name);
    for (const g of existingGames.filter((x) => !x.deleted && normalizeName(x.name) === target)) {
      const changes = {};
      for (const [field, [from, to]] of Object.entries(patch.fields)) {
        if (g[field] === from) changes[field] = to;
      }
      if (Object.keys(changes).length) out.push({ ...g, ...changes });
    }
  }
  return out;
}

/**
 * Éditeurs à compléter : jeux déjà présents (du catalogue, ou saisis à la main
 * sous le même nom) qui n'ont pas encore d'éditeur. Seul ce champ change, le
 * reste de la fiche (modifiée ou non sur le téléphone) est conservé.
 */
export function publishersToFill(existingGames = []) {
  const byId = new Map();
  const byName = new Map();
  for (const g of catalogGames()) {
    if (!g.publisher) continue;
    byId.set(g.id, g.publisher);
    byName.set(normalizeName(g.name), g.publisher);
  }
  return existingGames
    .filter((g) => !g.deleted && !g.publisher)
    .map((g) => ({ g, publisher: byId.get(g.id) || byName.get(normalizeName(g.name)) }))
    .filter((x) => x.publisher)
    .map(({ g, publisher }) => ({ ...g, publisher }));
}

/**
 * Jeux du catalogue à fusionner : on écarte ceux qui existent déjà sous un
 * autre identifiant (même nom, ajouté à la main), pour éviter les doublons.
 */
export function catalogToMerge(existingGames = []) {
  const ownIds = new Set(existingGames.map((g) => g.id));
  const names = new Set(existingGames.filter((g) => !g.deleted).map((g) => normalizeName(g.name)));
  // Ce que la famille a choisi (favori, liste) ne doit pas être perdu à une mise à jour du catalogue.
  const personal = new Map(existingGames.map((g) => [g.id, { favorite: g.favorite, favoriteOf: g.favoriteOf, status: g.status, review: g.review }]));
  // Les jeux retirés (supprimés) passent toujours : leur suppression doit se propager.
  return catalogGames()
    .filter((g) => g.deleted || ownIds.has(g.id) || !names.has(normalizeName(g.name)))
    .map((g) => {
      const mine = personal.get(g.id);
      if (!mine || g.deleted) return g;
      const out = { ...g };
      if (mine.favorite) out.favorite = true;
      if (Array.isArray(mine.favoriteOf) && mine.favoriteOf.length) out.favoriteOf = [...mine.favoriteOf];
      if (mine.status) out.status = mine.status;
      if (mine.review) out.review = mine.review;
      return out;
    });
}
