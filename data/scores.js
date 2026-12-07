// Chaque partition = une ligne ci-dessous.
// - group : catégorie du filtre principal en haut de page. Utilise UNIQUEMENT
//   l'une de ces trois valeurs, orthographiées exactement ainsi :
//     "Orchestre"  → morceaux joués avec l'orchestre / répertoire orchestral
//     "Loisirs"    → morceaux joués pour le plaisir, hors orchestre
//     "Anciens"    → anciens morceaux, plus joués actuellement
// - category : sous-étiquette libre affichée sur la carte (tu peux inventer
//   ce que tu veux : "Solo / concerto", "Musique de chambre", "Fanfare"…)
// - pdf : chemin vers le fichier dans /scores (obligatoire pour que le bouton fonctionne)
// - mp3 : chemin vers le fichier dans /audio, ou null si tu n'as pas encore d'enregistrement
// - key et opus sont facultatifs, laisse "" si non utilisés.

const SCORES = [
  {
    title: "La Danse des Chevaliers",
    composer: "Sergueï Prokofiev",
    group: "Orchestre",
    opus: "Romeo and Juliet, Op. 64",
    pdf: "scores/La_Danse_des_Chevaliers.pdf",
    mp3: "audio/La_Danse_des_Chevaliers.mp3"
  },
  {
    title: "All I Want for Christmas Is You",
    composer: "Mariah Carey",
    group: "Anciens",
    opus: "1994",
    pdf: "scores/All_I_Want_for_Christmas_is_You_OSEM-Trompa_en_Fa.pdf",
    mp3: "audio/All_I_Want_for_Christmas_is_You_OSEM.mp3"
  },
  {
    title: "Valse Débutante",
    composer: "Evan Call",
    group: "Anciens",
    pdf: "scores/debutante-waltz-OSEM2026-Trompa_en_Fa_3.pdf",
    mp3: "audio/debutante-waltz-OSEM2026.mp3"
  },
  {
    title: "Les Indes Galantes",
    composer: "J. P. Rameau",
    group: "Orchestre",
    pdf: "scores/Indes Galantes _-Trompa_en_Fa.pdf",
    mp3: "audio/Indes-Galantes.mp3"
  },
  {
    title: "Jingle Bell Rock",
    composer: "?",
    group: "Anciens",
    pdf: "scores/Jingle_Bell_Rock_OSEM2025-Trompa_en_Fa.pdf",
    mp3: "audio/Jingle_Bell_Rock_Osem2025.mp3"
  },
  {
    title: "Joyeux Anniversaire",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Joyeux Anniversaire OSEM-F_Horn_1_&_3.pdf",
    mp3: null
  },
  {
    title: "La Marseillaise",
    composer: "?",
    group: "Anciens",
    pdf: "scores/La_Marseillaise_OSEM.pdf",
    mp3: null
  },
  {
    title: "Medley Disney",
    composer: "?",
    group: "Anciens",
    pdf: "scores/Medley-Disney-Cor_Fa.pdf",
    mp3: "audio/Medley-Disney.mp3"
  },
  {
    title: "Santa Claus Is Coming to Town",
    composer: "?",
    group: "Anciens",
    pdf: "scores/santa-claus-is-coming-to-town-OSEM-F_Horn.pdf",
    mp3: "audio/santa-claus-is-coming-to-town-OSEM.mp3"
  },
  {
    title: "STAR WARS",
    composer: "John Williams",
    group: "Anciens",
    pdf: "scores/STAR-WARS-Horn_in_F.pdf",
    mp3: "audio/STAR-WARS.mp3"
  },
  {
    title: "Ticotico",
    composer: "?",
    group: "Anciens",
    pdf: "scores/ticotico_vf-Cor_en_Fa.pdf",
    mp3: "audio/ticotico_vf.wav"
  },
  {
    title: "La Valse Des Fleurs",
    composer: "?",
    group: "Anciens",
    pdf: "scores/Valse_Des_Fleurs-Cor_en_Fa.pdf",
    mp3: "audio/Valse_Des_Fleurs.mp3"
  },
  {
    title: "Vive le vent",
    composer: "?",
    group: "Anciens",
    pdf: "scores/Vive-le-vent.pdf",
    mp3: "audio/Vive-le-vent.mp3"
  },
  {
    title: "We Wish You a Merry Christmas / Petit Papa Noël",
    composer: "?",
    group: "Anciens",
    pdf: "scores/we-wish-you-a-merry-christmas-PetitPapaNoël-OSEM 2025-F_Horn.pdf",
    mp3: "audio/we-wish-you-a-merry-christmas-PetitPapaNoël-OSEM-2025.mp3"
  },
  {
    title: "Serenade for horn and band",
    composer: "?",
    group: "Anciens",
    pdf: "scores/serenade-for-horn-and-band.pdf",
    mp3: null
  },
  {
    title: "From the start",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/from-the-start.pdf",
    mp3: null
  },
  {
    title: "Remember Me Coco",
    composer: "Ernesto de la Cruz",
    group: "Loisirs",
    pdf: "scores/Remember-Me-Coco.pdf",
    mp3: null
  },
  {
    title: "La Panthère Rose",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Panthère-Rose.pdf",
    mp3: null
  },
  {
    title: "Bink's Sake One Piece",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Bink-s-Sake.pdf",
    mp3: null
  },
  {
    title: "Bella Ciao",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Bella-Ciao.pdf",
    mp3: null
  },
  {
    title: "Pokemon",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Pokemon.pdf",
    mp3: null
  },
  {
    title: "Lava Chicken Minecraft",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Lava-Chicken.pdf",
    mp3: null
  },
  {
    title: "Peppa Pig",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Peppa-Pig.pdf",
    mp3: null
  },
  {
    title: "Bob l'eponge",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Bob-l_eponge.pdf",
    mp3: null
  },
  {
    title: "Le Roi Lion - L'amour brille sous les étoiles",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Le-Roi-Lion.pdf",
    mp3: null
  },
  {
    title: "I See The Light - Raiponce",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/I-See-The-Light-Raiponce.pdf",
    mp3: null
  },
  {
    title: "Harry Potter",
    composer: "?",
    group: "Loisirs",
    pdf: "scores/Harry-Potter.pdf",
    mp3: null
  },
  {
    title: "Dancing Queen",
    composer: "ABBA",
    group: "Loisirs",
    pdf: "scores/Dancing-Queen.pdf",
    mp3: null
  },
  {
    title: "Daisy Bell",
    composer: "TADC",
    group: "Loisirs",
    pdf: "scores/Daisy-TADC.pdf",
    mp3: null
  },
  {
    title: "Love Like You",
    composer: "Steven Universe - Rebecca Sugar",
    group: "Loisirs",
    pdf: "scores/Love-Like-You_Steven-Universe.pdf",
    mp3: null
  },
  {
    title: "Star Wars 2.0",
    composer: "John Williams",
    group: "Orchestre",
    pdf: "scores/Star-Wars2.0Cor_en_Fa.pdf",
    mp3: "audio/Star-Wars-2.0.mp3"
  },
  {
    title: "Money Money Money",
    composer: "ABBA",
    group: "Orchestre",
    pdf: "scores/ABBA-Cor_en_Fa.pdf",
    mp3: "audio/ABBA-Money.mp3"
  },
  {
  title: "Danzon no. 2",
  composer: "Arturo Márquez",
  group: "Orchestre",
  parts: [
    { label: "Cor 1", pdf: "scores/Danzon_n_2-Cor_en_Fa.pdf" },
    { label: "Cor 2", pdf: "scores/Danzon_n_2-Cor_en_Fa_2.pdf" }
  ],
  mp3: "audio/Danzon_n_2-MIDI.mp3"
  },
  {
  title: "Lalaland",
  composer: "Justin Hurwitz",
  group: "Orchestre",
  pdf: "scores/Lalaland-Horn_in_F.pdf",
  mp3: "audio/Lalaland-V1.mp3"
  },
  {
  title: "Carol of the Bells",
  composer: "?",
  group: "Orchestre",
  pdf: "scores/Carol-of-the-Bells-Cor_en_Fa.pdf",
  mp3: "audio/Carol-of-the-Bells-Audio.mp3"
  },
  {
  title: "Jingle Bells Rock",
  composer: "?",
  group: "Orchestre",
  pdf: "scores/Jingle-bell-Rock-Cor_en_Fa.pdf",
  mp3: "audio/Jingle-bell_Rock2026.mp3"
  },
  {
  title: "Waloyo Yamoni",
  composer: "Christopher Tin",
  opus: "We Overcome The Wind - from 'The drop that contained the sea'",
  group: "Orchestre",
  parts: [
    { label: "Cor 1", pdf: "scores/waloyo-yamoni-Cor1.pdf" },
    { label: "Cor 2", pdf: "scores/waloyo-yamoni-Cor2.pdf" }
  ],
  mp3: "audio/waloyo-yamoni.mp3"
  },
  {
  title: "Frosty the Snowman",
  composer: "?",
  group: "Orchestre",
  pdf: "scores/Frosty-the-Snowman-Cor_en_Fa.pdf",
  mp3: "audio/Frosty-the-Snowman.mp3"
  },
  {
  title: "Santa Claus is Coming to Town",
  composer: "?",
  group: "Orchestre",
  pdf: "scores/Santa-Claus-is-coming-to-town-Cor_en_Fa.pdf",
  mp3: "audio/Santa_Claus_is_coming_to_town.mp3"
  },
  {
  title: "We Wish You a Merry Christmas",
  composer: "?",
  group: "Orchestre",
  pdf: "scores/We-Wish-You-A-Merry-Christmass-Horn_in_F_1_&_3.pdf",
  mp3: "audio/We-Wish-You-A-Merry-Christmass.mp3"
  },
];

window.SCORES = SCORES;
