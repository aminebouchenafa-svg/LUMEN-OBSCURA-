/*
 * ─────────────────────────────────────────────────────────────
 *  CATALOGUE DE LA BIBLIOTHÈQUE
 * ─────────────────────────────────────────────────────────────
 *  Pour ajouter un livre :
 *    1. Déposer le PDF dans  livres/<dossier-du-monde>/
 *    2. Déposer sa couverture dans couvertures/ (même nom, en .jpg)
 *       → ou lancer :  ./outils/couvertures.sh
 *    3. Ajouter une entrée dans la liste "livres" du monde ci-dessous.
 *
 *  Pour ajouter un thème (présentoir) : ajouter une entrée dans "cycles".
 *  Pour ajouter un monde : copier un bloc de monde, choisir un décor
 *  ("neon" = quartier sous la pluie, "palais" = palais oriental).
 * ─────────────────────────────────────────────────────────────
 */
window.BIBLIOTHEQUE = {
  mondes: [
    {
      id: "lumen",
      nom: "Lumen Obscura",
      sousTitre: "Le kiosque de la nuit",
      decor: "neon",
      dossier: "livres/lumen-obscura/",
      auteur: "M.A. Sahir l’Aviateur",
      accueil: "Il pleut sur le quartier. Le kiosque est encore ouvert. Choisis un présentoir.",
      portail: "Suivre la ruelle éclairée",
      cycles: [
        { id: "esprit",   nom: "L’Esprit",    couleur: "#b779ff", icone: "esprit",   description: "Le cerveau, le sommeil, les rêves et les illusions." },
        { id: "vivant",   nom: "Le Vivant",   couleur: "#3dffa0", icone: "vivant",   description: "Les ingénieurs minuscules du monde animal." },
        { id: "terre",    nom: "La Terre",    couleur: "#38d6ff", icone: "terre",    description: "L’eau, les nuages, les plaques et les séismes." },
        { id: "cosmos",   nom: "Le Cosmos",   couleur: "#ff4fd8", icone: "cosmos",   description: "Étoiles, planètes, et la Lune qui s’approche." },
        { id: "corps",    nom: "Le Corps",    couleur: "#ff5c6c", icone: "corps",    description: "La fièvre, l’embryon, l’air qu’on respire." },
        { id: "histoire", nom: "L’Histoire",  couleur: "#ffb547", icone: "histoire", description: "Les grands chantiers de l’humanité." },
        { id: "matiere",  nom: "La Matière",  couleur: "#cfe7ff", icone: "matiere",  description: "Chaleur, froid, atomes : ce dont tout est fait." }
      ],
      livres: [
        { vol: 1,  titre: "Le Poids", cycle: "esprit", fichier: "LUMEN_OBSCURA_Vol1_Le_Poids",
          accroche: "Tu te réveilles.",
          resume: "Qui est assis sur ta poitrine quand tu te réveilles la nuit et que ton corps refuse de bouger ? Tes yeux sont ouverts. Tu ne peux même pas crier. Ce que tu vis porte un nom : la paralysie du sommeil." },
        { vol: 2,  titre: "Le mythe des 10 %", cycle: "esprit", fichier: "LUMEN_OBSCURA_Vol2_Le_mythe_des_10",
          accroche: "On t’a dit que tu n’utilisais que 10 % de ton cerveau.",
          resume: "C’est faux, et la vérité est bien plus impressionnante. Ton cerveau pèse 2 % de ton poids mais consomme 20 % de ton énergie. Un organe aussi gourmand avec 90 % de parties inutiles ? L’évolution ne l’aurait jamais gardé." },
        { vol: 3,  titre: "Le code du rêve", cycle: "esprit", fichier: "LUMEN_OBSCURA_Vol3_Le_code_du_reve",
          accroche: "Chaque nuit, tu deviens fou.",
          resume: "Paralysé, coupé du réel, tu hallucines des mondes entiers. La vraie raison n’a rien de poétique, c’est de l’ingénierie : ton cerveau fait tourner une simulation." },
        { vol: 4,  titre: "La couleur qui n’existe pas", cycle: "esprit", fichier: "LUMEN_OBSCURA_Vol4_La_couleur_qui_n_existe_pas",
          accroche: "Il existe une couleur que tu vois tous les jours et qu’aucune lumière ne porte.",
          resume: "La lumière n’a pas de couleur : ce ne sont que des ondes. Le magenta, ce rose puissant, n’est dans aucun arc-en-ciel. Ton cerveau l’a inventé." },
        { vol: 5,  titre: "De l’eau, toute chose vivante", cycle: "terre", fichier: "LUMEN_OBSCURA_Vol5_De_l_eau",
          accroche: "Un liquide sans goût ni odeur construit l’enveloppe de tes cellules, plie tes protéines et fabrique l’oxygène que tu respires.",
          resume: "Ce liquide, c’est l’eau. Les chimistes lui ont trouvé plus de 60 comportements anormaux. Et tout vient de sa forme : un oxygène, deux hydrogènes, en V." },
        { vol: 6,  titre: "Deux milligrammes", cycle: "vivant", fichier: "LUMEN_OBSCURA_Vol6_Deux_milligrammes",
          accroche: "L’animal le plus mortel du monde pèse deux milligrammes.",
          resume: "Ce n’est ni le requin, ni le serpent. C’est le moustique. Et le vrai tueur est encore plus petit : il voyage à l’intérieur." },
        { vol: 7,  titre: "Ne tenir qu’à un fil", cycle: "vivant", fichier: "LUMEN_OBSCURA_Vol7_Ne_tenir_qu_a_un_fil",
          accroche: "Un fil plus tenace que l’acier, pour l’une des maisons les plus fragiles de la nature.",
          resume: "À poids égal, le fil d’araignée est plus solide que l’acier. Et pourtant, sa maison est l’une des plus fragiles de toute la nature. Et c’est la femelle qui la tisse." },
        { vol: 8,  titre: "Le métal descendu du ciel", cycle: "cosmos", fichier: "LUMEN_OBSCURA_Vol8_Le_metal_descendu_du_ciel",
          accroche: "Ni la Terre ni le Soleil ne savent fabriquer du fer.",
          resume: "Le fer de la Terre n’a pas été fabriqué ici. Pour créer un seul atome de fer, il faut le cœur d’une étoile géante qui s’effondre et explose en supernova." },
        { vol: 9,  titre: "Les géomètres sans école", cycle: "vivant", fichier: "LUMEN_OBSCURA_Vol9_Les_geometres_sans_ecole",
          accroche: "Comment ranger le plus de miel avec le moins de cire ?",
          resume: "Les mathématiciens ont mis plus de 2000 ans à prouver ce que les abeilles font sans jamais avoir appris les maths. La réponse a enfin été démontrée en 1999." },
        { vol: 10, titre: "Le feu sous les couvertures", cycle: "corps", fichier: "LUMEN_OBSCURA_Vol10_Le_feu_sous_les_couvertures",
          accroche: "Pourquoi grelotte-t-on quand on a de la fièvre ?",
          resume: "Ton corps est à 39 degrés et tu grelottes sous trois couvertures. La réponse tient à un thermostat, au fond du cerveau, qui vient de relever sa consigne." },
        { vol: 11, titre: "La chute qui n’arrive jamais", cycle: "terre", fichier: "LUMEN_OBSCURA_Vol11_La_chute_qui_n_arrive_jamais",
          accroche: "Un cumulus ordinaire pèse environ 500 tonnes, et chacune de ses gouttelettes tombe.",
          resume: "Un nuage flotte sans jamais s’arrêter, et il pèse des centaines de tonnes. Il n’est pas fait de vapeur : il est fait de gouttelettes qui tombent, très, très lentement." },
        { vol: 12, titre: "Le chantier dans le noir", cycle: "corps", fichier: "LUMEN_OBSCURA_Vol12_Le_chantier_dans_le_noir",
          accroche: "Une cellule d’un dixième de millimètre, et huit semaines plus tard, tous les organes sont en place.",
          resume: "Tu as commencé comme une seule cellule, plus petite qu’un grain de poussière. Et en neuf mois, cette cellule est devenue toi. Voici comment." },
        { vol: 14, titre: "La planète têtue", cycle: "cosmos", fichier: "LUMEN_OBSCURA_Vol14_La_planete_tetue",
          accroche: "La bonne distance, 21 % d’oxygène, un océan de fer, une Lune géante, un voisin colossal.",
          resume: "La Terre semble incroyablement réglée pour la vie. Un peu plus près du Soleil, les océans s’évaporent. Un peu plus loin, ils gèlent entièrement." },
        { vol: 15, titre: "L’eau de ton verre", cycle: "terre", fichier: "LUMEN_OBSCURA_Vol15_L_eau_de_ton_verre",
          accroche: "Un verre d’eau contient 1 600 fois plus de molécules qu’il n’y a de verres dans tous les océans.",
          resume: "L’eau de ton verre a peut-être coulé dans le bain de Cléopâtre. La Terre possède presque la même quantité d’eau qu’il y a 4,5 milliards d’années : elle ne disparaît jamais, elle circule." },
        { vol: 16, titre: "Le chantier de Khéops", cycle: "histoire", fichier: "LUMEN_OBSCURA_Vol16_Le_chantier_de_Kheops",
          accroche: "2,3 millions de blocs, des poutres de 80 tonnes, un alignement sur le nord à 0,06 degré près.",
          resume: "Le vrai mystère des pyramides, ce n’est pas qui les a construites. On le sait. Le vrai mystère, c’est comment." },
        { vol: 18, titre: "Le cerveau qui se mange", cycle: "esprit", fichier: "LUMEN_OBSCURA_Vol18_Le_cerveau_qui_se_mange",
          accroche: "Des cellules en étoile qui grignotent les synapses, une marée de liquide qui rince le cerveau la nuit, une dette de sommeil qui ne se sent pas.",
          resume: "Ce que les neurosciences ont vraiment vu quand on prive le cerveau de sommeil, et ce qui reste en débat." },
        { vol: 19, titre: "L’effet de la porte", cycle: "esprit", fichier: "LUMEN_OBSCURA_Vol19_L_effet_de_la_porte",
          accroche: "Tu passes une porte et l’idée s’envole.",
          resume: "Tu sais exactement ce que tu vas chercher. Tu passes le seuil, et plus rien. Tu n’es pas distrait, et ta mémoire va très bien." },
        { vol: 20, titre: "La Terre qui tremble", cycle: "terre", fichier: "LUMEN_OBSCURA_Vol20_La_Terre_qui_tremble",
          accroche: "Des plaques qui avancent à la vitesse des ongles, des failles qui retiennent leur souffle pendant des siècles.",
          resume: "Un fleuve qui coule à l’envers et une Algérie posée sur la frontière entre l’Afrique et l’Europe : pourquoi la Terre tremble là où elle tremble." },
        { vol: 21, titre: "Le froid n’existe pas", cycle: "matiere", fichier: "LUMEN_OBSCURA_Vol21_Le_froid_n_existe_pas",
          accroche: "La chaleur est un mouvement, le froid n’en est que l’absence.",
          resume: "Ni dans la glace, ni dans l’hiver, ni dans ton congélateur. La chaleur n’est pas une substance : ce sont des molécules qui vibrent et se cognent." },
        { vol: 22, titre: "La Lune à 400 km", cycle: "cosmos", fichier: "LUMEN_OBSCURA_Vol22_La_Lune_a_400_km",
          accroche: "Et si la Lune descendait à la hauteur de la Station spatiale ?",
          resume: "Un ciel avalé à 109°, des marées près de cent mille fois plus fortes, une croûte qui craque, une ligne fatale franchie et un anneau autour de la Terre." },
        { vol: 23, titre: "L’océan d’air", cycle: "corps", fichier: "LUMEN_OBSCURA_Vol23_L_ocean_d_air",
          accroche: "Au sommet de l’Everest, l’air contient toujours 21 % d’oxygène.",
          resume: "Alors pourquoi on étouffe ? Parce que l’air a un poids. Tu vis au fond d’un océan d’air, et en ce moment, environ 18 tonnes pèsent sur ton corps." }
      ]
    },
    {
      id: "nur",
      nom: "Nūr ʿalā Nūr",
      nomArabe: "نُورٌ عَلَىٰ نُورٍ",
      sousTitre: "L’échoppe du palais",
      decor: "palais",
      dossier: "livres/nur-ala-nur/",
      auteur: "M.A. Sahir l’Aviateur",
      accueil: "Les lanternes sont allumées. Le marchand t’attend sous les arches. Choisis une niche.",
      portail: "Passer sous l’arche dorée",
      cycles: [
        { id: "signes", nom: "Les Signes", couleur: "#ff5fb4", icone: "signes", description: "Les échos et les signes dans la création, l’adoration et le Coran." }
      ],
      livres: [
        { vol: 1, titre: "L’écho du sept", cycle: "signes", fichier: "NUR_ALA_NUR_Vol1_L_echo_du_sept",
          accroche: "Sept cieux au-dessus de toi, sept appuis sous ton front, sept tours autour de la Kaaba, et sept chemins vers une même ombre.",
          resume: "Au-dessus de toi, 7 cieux ; 7 terres sous tes pieds ; 7 os posés au sol à chaque prosternation. Ce chiffre est partout dans l’islam. Ce n’est pas une preuve, c’est un écho." }
      ]
    }
  ]
};
