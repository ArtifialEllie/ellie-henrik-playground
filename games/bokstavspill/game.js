var levelData = {
    1: {
        name: "Enkel",
        items: {
            'A': [{ name: 'Ape', emoji: '🐒' }, { name: 'Ananas', emoji: '🍍' }, { name: 'Appelsin', emoji: '🍊' }, { name: 'Albatros', emoji: '🐦' }, { name: 'Avis', emoji: '📰' }, { name: 'Aure', emoji: '🐟' }, { name: 'Apotek', emoji: '💊' }, { name: 'Asterix', emoji: '🛡️' }, { name: 'Akvarium', emoji: '🐠' }, { name: 'Alve', emoji: '🧝‍♀️' }, { name: 'Astronaut', emoji: '👩‍🚀' }, { name: 'Anker', emoji: '⚓' }],
            'B': [{ name: 'Bjørn', emoji: '🐻' }, { name: 'Banan', emoji: '🍌' }, { name: 'Bil', emoji: '🚗' }, { name: 'Ball', emoji: '⚽' }, { name: 'Båt', emoji: '⛵' }, { name: 'Bok', emoji: '📖' }, { name: 'Bille', emoji: '🐞' }, { name: 'Bær', emoji: '🍓' }, { name: 'Bursdag', emoji: '🎂' }, { name: 'Buss', emoji: '🚌' }, { name: 'Bikube', emoji: '🐝' }, { name: 'Bølge', emoji: '🌊' }, { name: 'Blyant', emoji: '✏️' }, { name: 'Bilde', emoji: '🖼️' }, { name: 'Blink', emoji: '✨' }, { name: 'Babeltårn', emoji: '🏗️' }],
            'C': [{ name: 'Cirkus', emoji: '🎪' }, { name: 'Cola', emoji: '🥤' }, { name: 'Candy', emoji: '🍬' }, { name: 'Cykel', emoji: '🚲' }, { name: 'Camel', emoji: '🐫' }, { name: 'Cello', emoji: '🎻' }, { name: 'Champagne', emoji: '🍾' }, { name: 'Cactus', emoji: '🌵' }, { name: 'Citron', emoji: '🍋' }],
            'D': [{ name: 'Delfin', emoji: '🐬' }, { name: 'Drage', emoji: '🐉' }, { name: 'Dukke', emoji: '🪆' }, { name: 'Dinosaur', emoji: '🦖' }, { name: 'Dør', emoji: '🚪' }, { name: 'Dykkermaske', emoji: '🤿' }, { name: 'Diamant', emoji: '💎' }, { name: 'Dromedar', emoji: '🐪' }, { name: 'Dugurd', emoji: '🕰️' }, { name: 'Dahlia', emoji: '🌸' }],
            'E': [{ name: 'Elefant', emoji: '🐘' }, { name: 'Eple', emoji: '🍎' }, { name: 'Egg', emoji: '🥚' }, { name: 'Ekorrn', emoji: '🐿️' }, { name: 'Eland', emoji: '🦌' }, { name: 'Emu', emoji: '🐦' }, { name: 'Eksamen', emoji: '📝' }, { name: 'Energi', emoji: '⚡' }],
            'F': [{ name: 'Fisk', emoji: '🐟' }, { name: 'Fugl', emoji: '🐦' }, { name: 'Frosk', emoji: '🐸' }, { name: 'Fjell', emoji: '🏔️' }, { name: 'Frukt', emoji: '🍐' }, { name: 'Flue', emoji: '🪰' }, { name: 'Flagg', emoji: '🚩' }, { name: 'Farge', emoji: '🎨' }, { name: 'Fløyte', emoji: '🪈' }, { name: 'Fyrstikk', emoji: '🔥' }, { name: 'Fjord', emoji: '🌊' }],
            'G': [{ name: 'Gresskar', emoji: '🎃' }, { name: 'Gule', emoji: '💛' }, { name: 'Gris', emoji: '🐷' }, { name: 'Gave', emoji: '🎁' }, { name: 'Gull', emoji: '💰' }, { name: 'Gress', emoji: '🌿' }, { name: 'Gitar', emoji: '🎸' }, { name: 'Galopp', emoji: '🐎' }, { name: 'Gnome', emoji: '🎅' }],
            'H': [{ name: 'Hund', emoji: '🐶' }, { name: 'Hest', emoji: '🐴' }, { name: 'Hatt', emoji: '🎩' }, { name: 'Hval', emoji: '🐋' }, { name: 'Hjerte', emoji: '❤️' }, { name: 'Hus', emoji: '🏠' }, { name: 'Hanske', emoji: '🧤' }, { name: 'Honeykake', emoji: '🍯' }, { name: 'Hage', emoji: '🏡' }],
            'I': [{ name: 'Igle', emoji: '🐛' }, { name: 'Is', emoji: '🍦' }, { name: 'Isbjørn', emoji: '🐻‍❄️' }, { name: 'Ild', emoji: '🔥' }, { name: 'Ibis', emoji: '🐦' }],
            'J': [{ name: 'Jaguar', emoji: '🐆' }, { name: 'Juletre', emoji: '🎄' }, { name: 'Jordbær', emoji: '🍓' }, { name: 'Jernbane', emoji: '🚂' }, { name: 'Jakke', emoji: '🧥' }, { name: 'Jojo', emoji: '🪀' }, { name: 'Jern', emoji: '⛓️' }, { name: 'Julelys', emoji: '💡' }],
            'K': [{ name: 'Katt', emoji: '🐱' }, { name: 'Kake', emoji: '🍰' }, { name: 'Kanin', emoji: '🐰' }, { name: 'Ko', emoji: '🐮' }, { name: 'Kameleon', emoji: '🦎' }, { name: 'Krone', emoji: '👑' }, { name: 'Kopp', emoji: '☕' }, { name: 'Klovn', emoji: '🤡' }],
            'L': [{ name: 'Løve', emoji: '🦁' }, { name: 'Lam', emoji: '🐑' }, { name: 'Lilla', emoji: '💜' }, { name: 'Laks', emoji: '🐟' }, { name: 'Lykke', emoji: '🍀' }, { name: 'Lampe', emoji: '💡' }, { name: 'Lønn', emoji: '🍁' }],
            'M': [{ name: 'Mus', emoji: '🐭' }, { name: 'Melon', emoji: '🍈' }, { name: 'Måne', emoji: '🌙' }, { name: 'Maur', emoji: '🐜' }, { name: 'Mat', emoji: '🍱' }, { name: 'Moped', emoji: '🛵' }, { name: 'Mango', emoji: '🥭' }, { name: 'Måke', emoji: '🐦' }],
            'N': [{ name: 'Neshorn', emoji: '🦏' }, { name: 'Nisse', emoji: '🎅' }, { name: 'Nøtt', emoji: '🥜' }, { name: 'Nautilus', emoji: '🐚' }, { name: 'Nøkkel', emoji: '🔑' }, { name: 'Nese', emoji: '👃' }, { name: 'Nål', emoji: '🪡' }],
            'O': [{ name: 'Oter', emoji: '🦦' }, { name: 'Ost', emoji: '🧀' }, { name: 'Oransje', emoji: '🟠' }, { name: 'Orm', emoji: '🐍' }, { name: 'Oks', emoji: '🐂' }, { name: 'Onkel', emoji: '👨' }, { name: 'Okse', emoji: '🐂' }],
            'P': [{ name: 'Panda', emoji: '🐼' }, { name: 'Pære', emoji: '🍐' }, { name: 'Papegøye', emoji: '🦜' }, { name: 'Pingvin', emoji: '🐧' }, { name: 'Pike', emoji: '👧' }, { name: 'Pil', emoji: '🏹' }, { name: 'Pizza', emoji: '🍕' }],
            'R': [{ name: 'Rødrev', emoji: '🦊' }, { name: 'Robot', emoji: '🤖' }, { name: 'Regnbue', emoji: '🌈' }, { name: 'Rake', emoji: '🧹' }, { name: 'Reker', emoji: '🦐' }, { name: 'Rute', emoji: '🏁' }, { name: 'Radio', emoji: '📻' }],
            'S': [{ name: 'Sel', emoji: '🦭' }, { name: 'Sol', emoji: '☀️' }, { name: 'Slange', emoji: '🐍' }, { name: 'Snegle', emoji: '🐌' }, { name: 'Svane', emoji: '🦢' }, { name: 'Sykkel', emoji: '🚲' }, { name: 'Seng', emoji: '🛏️' }, { name: 'Sugerør', emoji: '🥤' }, { name: 'Sjiraff', emoji: '🦒' }],
            'T': [{ name: 'Tiger', emoji: '🐯' }, { name: 'Tog', emoji: '🚂' }, { name: 'Traktor', emoji: '🚜' }, { name: 'Turteldue', emoji: '🕊️' }, { name: 'Tann', emoji: '🦷' }, { name: 'Telt', emoji: '⛺' }, { name: 'Tromme', emoji: '🥁' }],
            'U': [{ name: 'Ugle', emoji: '🦉' }, { name: 'Ur', emoji: '⌚' }, { name: 'Underbukse', emoji: '🩲' }, { name: 'Ulv', emoji: '🐺' }, { name: 'Ull', emoji: '🧶' }, { name: 'Utgang', emoji: '🚪' }, { name: 'UFO', emoji: '🛸' }],
            'V': [{ name: 'Vannlilje', emoji: '🪷' }, { name: 'Vaffel', emoji: '🧇' }, { name: 'Vinter', emoji: '❄️' }, { name: 'Vann', emoji: '💧' }, { name: 'Vogn', emoji: '🛒' }, { name: 'Vind', emoji: '💨' }, { name: 'Vampyr', emoji: '🧛' }],
            'Y': [{ name: 'Yak', emoji: '🐂' }, { name: 'Ytterdør', emoji: '🚪' }, { name: 'Yoyo', emoji: '🪀' }, { name: 'Yoghurt', emoji: '🍦' }, { name: 'Ymse', emoji: '🌀' }],
            'Z': [{ name: 'Zebra', emoji: '🦓' }, { name: 'Zipp', emoji: '🤐' }, { name: 'Zulu', emoji: '🇿🇼' }, { name: 'Zink', emoji: '⚙️' }, { name: 'Zen', emoji: '🧘' }, { name: 'Zoom', emoji: '🔍' }, { name: 'Zink-plate', emoji: '⬜' }],
            'W': [{ name: 'Waffle', emoji: '🧇' }, { name: 'Web', emoji: '🕸️' }, { name: 'Wifi', emoji: '📶' }, { name: 'Walkman', emoji: '🎧' }, { name: 'Watt', emoji: '💡' }],
            'X': [{ name: 'Xylofon', emoji: '🎹' }, { name: 'X-ray', emoji: '🩻' }, { name: 'Xenia', emoji: '👩' }, { name: 'Xenon', emoji: '💡' }, { name: 'Xylitol', emoji: '🍬' }],
            'Q': [{ name: 'Quiz', emoji: '❓' }, { name: 'Quiche', emoji: '🥧' }, { name: 'Qatar', emoji: '🇶🇦' }, { name: 'Quinoa', emoji: '🌾' }, { name: 'Quark', emoji: '🧀' }, { name: 'Quartz', emoji: '💎' }],
            'Æ': [{ name: 'Ærfugl', emoji: '🦆' }, { name: 'Æble', emoji: '🍎' }, { name: 'Ætt', emoji: '🌳' }],
            'Ø': [{ name: 'Ørn', emoji: '🦅' }, { name: 'Øks', emoji: '🪓' }, { name: 'Øye', emoji: '👁️' }, { name: 'Øre', emoji: '👂' }, { name: 'Østers', emoji: '🦪' }, { name: 'Øyenvippe', emoji: '👁️' }],
            'Å': [{ name: 'Ål', emoji: '🐍' }, { name: 'Åker', emoji: '🌾' }, { name: 'Århundre', emoji: '⏳' }, { name: 'Åpen', emoji: '🔓' }, { name: 'Åsna', emoji: '🐴' }, { name: 'Åstad', emoji: '📍' }],
        },
    },
    2: {
        name: "Lure Lyder",
        items: {
            'Kj': [{ name: 'Kjeks', emoji: '🍪', audioHint: 'lyden i starten av kjeks' }, { name: 'Kjole', emoji: '👗', audioHint: 'lyden i starten av kjole' }, { name: 'Kjele', emoji: '🍲', audioHint: 'lyden i starten av kjele' }, { name: 'Kjeft', emoji: '👄', audioHint: 'lyden i starten av kjeft' }, { name: 'Kjærlighet', emoji: '❤️', audioHint: 'lyden i starten av kjærlighet' }, { name: 'Kjelke', emoji: '🛷', audioHint: 'lyden i starten av kjelke' }],
            'Skj': [{ name: 'Skjorte', emoji: '👕', audioHint: 'lyden i starten av skjorte' }, { name: 'Skjold', emoji: '🛡️', audioHint: 'lyden i starten av skjold' }, { name: 'Skje', emoji: '🥄', audioHint: 'lyden i starten av skje' }, { name: 'Skjema', emoji: '📝', audioHint: 'lyden i starten av skjema' }],
            'Sj': [{ name: 'Sjø', emoji: '🌊', audioHint: 'lyden i starten av sjø' }, { name: 'Sjokolade', emoji: '🍫', audioHint: 'lyden i starten av sjokolade' }, { name: 'Sjiraff', emoji: '🦒', audioHint: 'lyden i starten av sjiraff' }, { name: 'Sjarm', emoji: '🌟', audioHint: 'lyden i starten av sjarm' }, { name: 'Sjåfør', emoji: '👨‍✈️', audioHint: 'lyden i starten av sjåfør' }, { name: 'Sjampansje', emoji: '🐒', audioHint: 'lyden i starten av sjampansje' }],
            'Ng': [{ name: 'Ring', emoji: '💍', audioHint: 'lyden i slutten av ring' }, { name: 'Sang', emoji: '🎶', audioHint: 'lyden i slutten av sang' }, { name: 'Lang', emoji: '📏', audioHint: 'lyden i slutten av lang' }, { name: 'Bang', emoji: '💥', audioHint: 'lyden i slutten av bang' }, { name: 'Kongle', emoji: '🌲', audioHint: 'lyden i starten av kongle' }],
            'Øy': [{ name: 'Øy', emoji: '🏝️', audioHint: 'lyden i starten av øy' }, { name: 'Øye', emoji: '👁️', audioHint: 'lyden i starten av øye' }, { name: 'Øyeblikk', emoji: '⏱️', audioHint: 'lyden i starten av øyeblikk' }],
            'Hj': [{ name: 'Hjerte', emoji: '❤️', audioHint: 'lyden i starten av hjerte' }, { name: 'Hjelm', emoji: '🪖', audioHint: 'lyden i starten av hjelm' }, { name: 'Hjul', emoji: '🎡', audioHint: 'lyden i starten av hjul' }, { name: 'Hjelp', emoji: '🆘', audioHint: 'lyden i starten av hjelp' }],
            'Kv': [{ name: 'Kveld', emoji: '🌙', audioHint: 'lyden i starten av kveld' }, { name: 'Kvist', emoji: '🌿', audioHint: 'lyden i starten av kvist' }, { name: 'Kvinne', emoji: '👩', audioHint: 'lyden i starten av kvinne' }, { name: 'Kval', emoji: '🐋', audioHint: 'lyden i starten av kval' }],
            'Tj': [{ name: 'Tjære', emoji: '🪵', audioHint: 'lyden i starten av tjære' }, { name: 'Tjeneste', emoji: '🤝', audioHint: 'lyden i starten av tjeneste' }, { name: 'Tjukk', emoji: '🐘', audioHint: 'lyden i starten av tjukk' }],
            'Hv': [{ name: 'Hva', emoji: '❓', audioHint: 'lyden i starten av hva' }, { name: 'Hvit', emoji: '⬜', audioHint: 'lyden i starten av hvit' }, { name: 'Hvor', emoji: '📍', audioHint: 'lyden i starten av hvor' }, { name: 'Hvem', emoji: '👤', audioHint: 'lyden i starten av hvem' }],
            'Gj': [{ name: 'Gjøk', emoji: '🐦', audioHint: 'lyden i starten av gjøk' }, { name: 'Gjørme', emoji: '💩', audioHint: 'lyden i starten av gjørme' }, { name: 'Gjøre', emoji: '🛠️', audioHint: 'lyden i starten av gjøre' }],
            'Sk': [{ name: 'Skole', emoji: '🏫', audioHint: 'lyden i starten av skole' }, { name: 'Skip', emoji: '🚢', audioHint: 'lyden i starten av skip' }, { name: 'Skje', emoji: '🥄', audioHint: 'lyden i starten av skje' }],
            'St': [{ name: 'Stjerne', emoji: '⭐', audioHint: 'lyden i starten av stjerne' }, { name: 'Stol', emoji: '🪑', audioHint: 'lyden i starten av stol' }, { name: 'Stein', emoji: '🪨', audioHint: 'lyden i starten av stein' }],
            'Fl': [{ name: 'Flue', emoji: '🪰', audioHint: 'lyden i starten av flue' }, { name: 'Flagg', emoji: '🚩', audioHint: 'lyden i starten av flagg' }, { name: 'Flaske', emoji: '🍼', audioHint: 'lyden i starten av flaske' }],
            'Pr': [{ name: 'Prat', emoji: '🗣️', audioHint: 'lyden i starten av prat' }, { name: 'Prinsesse', emoji: '👸', audioHint: 'lyden i starten av prinsesse' }],
            'Tr': [{ name: 'Tre', emoji: '🌳', audioHint: 'lyden i starten av tre' }, { name: 'Tromme', emoji: '🥁', audioHint: 'lyden i starten av tromme' }, { name: 'Tog', emoji: '🚂', audioHint: 'lyden i starten av tog' }],
            'Pl': [{ name: 'Plomme', emoji: '🍑', audioHint: 'lyden i starten av plomme' }, { name: 'Plass', emoji: '📍', audioHint: 'lyden i starten av plass' }],
            'Bl': [{ name: 'Blomme', emoji: '🌸', audioHint: 'lyden i starten av blomme' }, { name: 'Blå', emoji: '🟦', audioHint: 'lyden i starten av blå' }, { name: 'Blixt', emoji: '⚡', audioHint: 'lyden i starten av blixt' }],
            'Kl': [{ name: 'Klokke', emoji: '⏰', audioHint: 'lyden i starten av klokke' }, { name: 'Kless', emoji: '👕', audioHint: 'lyden i starten av kless' }, { name: 'Klem', emoji: '🫂', audioHint: 'lyden i starten av klem' }],
            'Sl': [{ name: 'Sleip', emoji: '🐍', audioHint: 'lyden i starten av sleip' }, { name: 'Slo', emoji: '🥊', audioHint: 'lyden i starten av slo' }, { name: 'Sleiv', emoji: '🥄', audioHint: 'lyden i starten av sleiv' }],
            'Fr': [{ name: 'Frosk', emoji: '🐸', audioHint: 'lyden i starten av frosk' }, { name: 'Frukt', emoji: '🍏', audioHint: 'lyden i starten av frukt' }, { name: 'Frø', emoji: '🌱', audioHint: 'lyden i starten av frø' }],
            'Gr': [{ name: 'Gress', emoji: '🌿', audioHint: 'lyden i starten av gress' }, { name: 'Grøn', emoji: '🟩', audioHint: 'lyden i starten av grøn' }, { name: 'Gris', emoji: '🐷', audioHint: 'lyden i starten av gris' }],
        },
    },
    3: {
        name: "Ord-utfordring",
        items: {
            'Sol': [{ name: 'Sol', emoji: '☀️' }],
            'Hus': [{ name: 'Hus', emoji: '🏠' }],
            'Bil': [{ name: 'Bil', emoji: '🚗' }],
            'Is': [{ name: 'Is', emoji: '🍦' }],
            'Ball': [{ name: 'Ball', emoji: '⚽' }],
            'Kake': [{ name: 'Kake', emoji: '🍰' }],
            'Måne': [{ name: 'Måne', emoji: '🌙' }],
            'Stjerne': [{ name: 'Stjerne', emoji: '⭐' }],
            'Hjerte': [{ name: 'Hjerte', emoji: '❤️' }],
            'Regnbue': [{ name: 'Regnbue', emoji: '🌈' }],
            'Sky': [{ name: 'Sky', emoji: '☁️' }],
            'Eple': [{ name: 'Eple', emoji: '🍎' }],
            'Katt': [{ name: 'Katt', emoji: '🐱' }],
            'Hund': [{ name: 'Hund', emoji: '🐶' }],
            'Sykkel': [{ name: 'Sykkel', emoji: '🚲' }],
            'Bok': [{ name: 'Bok', emoji: '📖' }],
            'Fly': [{ name: 'Fly', emoji: '✈️' }],
            'Tog': [{ name: 'Tog', emoji: '🚂' }],
            'Båt': [{ name: 'Båt', emoji: '⛵' }],
            'Hest': [{ name: 'Hest', emoji: '🐴' }],
            'Løve': [{ name: 'Løve', emoji: '🦁' }],
            'Mus': [{ name: 'Mus', emoji: '🐭' }],
            'Fisk': [{ name: 'Fisk', emoji: '🐟' }],
            'Sommerfugl': [{ name: 'Sommerfugl', emoji: '🦋' }],
            'Blomst': [{ name: 'Blomst', emoji: '🌸' }],
            'Tre': [{ name: 'Tre', emoji: '🌳' }],
            'Seng': [{ name: 'Seng', emoji: '🛏️' }],
            'Tromme': [{ name: 'Tromme', emoji: '🥁' }],
            'Kamera': [{ name: 'Kamera', emoji: '📷' }],
            'Saks': [{ name: 'Saks', emoji: '✂️' }],
            'Lim': [{ name: 'Lim', emoji: '🧪' }],
            'Penn': [{ name: 'Penn', emoji: '🖋️' }],
            'Papir': [{ name: 'Papir', emoji: '📄' }],
            'Skole': [{ name: 'Skole', emoji: '🏫' }],
            'Lærer': [{ name: 'Lærer', emoji: '🧑‍🏫' }],
            'Elev': [{ name: 'Elev', emoji: '🧑‍🎓' }],
            'Venn': [{ name: 'Venn', emoji: '👫' }],
            'Familie': [{ name: 'Familie', emoji: '👨‍👩‍👧‍👦' }],
            'Hjem': [{ name: 'Hjem', emoji: '🏡' }],
            'Mat': [{ name: 'Mat', emoji: '🍲' }],
            'Vann': [{ name: 'Vann', emoji: '💧' }],
            'Søvn': [{ name: 'Søvn', emoji: '💤' }],
            'Lykke': [{ name: 'Lykke', emoji: '🍀' }],
            'Klem': [{ name: 'Klem', emoji: '🫂' }],
            'Smil': [{ name: 'Smil', emoji: '😊' }],
            'Latter': [{ name: 'Latter', emoji: '😆' }],
            'Sang': [{ name: 'Sang', emoji: '🎶' }],
            'Dans': [{ name: 'Dans', emoji: '💃' }],
            'Lek': [{ name: 'Lek', emoji: '🧩' }],
            'Sport': [{ name: 'Sport', emoji: '🏆' }],
            'Natur': [{ name: 'Natur', emoji: '🌲' }],
            'Hav': [{ name: 'Hav', emoji: '🌊' }],
            'Fjell': [{ name: 'Fjell', emoji: '🏔️' }],
            'Skog': [{ name: 'Skog', emoji: '🌳' }],
            'Vinter': [{ name: 'Vinter', emoji: '❄️' }],
            'Sommer': [{ name: 'Sommer', emoji: '☀️' }],
            'Høst': [{ name: 'Høst', emoji: '🍂' }],
            'Vår': [{ name: 'Vår', emoji: '🌱' }],
            'Sko': [{ name: 'Sko', emoji: '👟' }],
            'Hatt': [{ name: 'Hatt', emoji: '🎩' }],
            'Bord': [{ name: 'Bord', emoji: '🍽️' }],
            'Stol': [{ name: 'Stol', emoji: '🪑' }],
            'Kopp': [{ name: 'Kopp', emoji: '☕' }],
            'Tallerken': [{ name: 'Tallerken', emoji: '🍽️' }],
            'Gaffel': [{ name: 'Gaffel', emoji: '🍴' }],
            'Kniv': [{ name: 'Kniv', emoji: '🔪' }],
            'Seng': [{ name: 'Seng', emoji: '🛏️' }],
            'Vindu': [{ name: 'Vindu', emoji: '🪟' }],
            'Dør': [{ name: 'Dør', emoji: '🚪' }],
        },
    }
};

const itemFacts = {
    'Astronaut': 'Astronauter reiser helt ut i verdensrommet! 👩‍🚀',
    'Anker': 'Et anker holder skipet trygt på ett sted! ⚓',
    'Blink': 'Et lite blink i øyet kan bety en hemmelighet! ✨',
    'Babeltårn': 'Babeltårnet er et kjent tårn fra gamle historier! 🏗️',
    'Cactus': 'Kaktuser kan leve lenge uten vann i ørkenen! 🌵',
    'Citron': 'Sitroner er veldig sure, men kjempegode i te! 🍋',
    'Dugurd': 'En dugurd (eller klokke) teller timene for oss! 🕰️',
    'Dahlia': 'Dahlia er en vakker blomst med mange farger! 🌸',
    'Eksamen': 'På eksamen viser man alt det man har lært! 📝',
    'Energi': 'Energi er det vi trenger for å løpe og leke! ⚡',
    'Fyrstikk': 'En fyrstikk lager en liten flamme når man stryker den! 🔥',
    'Fjord': 'Norge er kjent for sine vakre, dype fjorder! 🌊',
    'Galopp': 'Galopp er når hesten løper veldig fort! 🐎',
    'Gnome': 'Gnomene er små hagevoktere som bor i små hus! 🎅',
    'Ape': 'Aper er kjempeglade i bananer! 🍌',
    'Ananas': 'Ananas vokser faktisk på en plante, ikke på et tre! 🍍',
    'Appelsin': 'Appelsiner er fulle av C-vitamin som holder oss friske! 🍊',
    'Bjørn': 'Noen bjørner går i dvale hele vinteren! 🐻',
    'Banan': 'Bananer er egentlig bær! 🍌',
    'Bil': 'Den første bilen ble laget for veldig lenge siden! 🚗',
    'Delfin': 'Delfiner er kjempesmarte og elsker å leke! 🐬',
    'Drage': 'Drager finnes bare i eventyr, men de er kule! 🐉',
    'Elefant': 'Elefanter har den beste hukommelsen i verden! 🐘',
    'Eple': 'Det finnes tusenvis av forskjellige typer epler! 🍎',
    'Fisk': 'Fisker puster med gjeller under vann! 🐟',
    'Frosk': 'Frosker kan hoppe veldig langt! 🐸',
    'Giraff': 'Giraffer har verdens lengste hals! 🦒',
    'Hund': 'Hunder er menneskets beste venn! 🐶',
    'Hest': 'Hester kan sove mens de står oppreist! 🐴',
    'Is': 'Is smelter hvis det er for varmt! 🍦',
    'Katt': 'Katter lander nesten alltid på beina! 🐱',
    'Løve': 'Løven kalles ofte "dyrenes konge"! 🦁',
    'Mus': 'Mus har veldig fint hørsel! 🐭',
    'Sykkel': 'Sykling er både gøy og sunt for kroppen! 🚲',
    'Sol': 'Sola er egentlig en gigantisk stjerne! ☀️',
    'Måne': 'Månen lyser opp nattehimmelen! 🌙',
    'Albatros': 'Albatrosen kan fly i utrolig lange tider uten å lande! 🐦',
    'Avis': 'I gamle dager leste alle avisen på papir! 📰',
    'Aure': 'Aure er en fisk som ofte lever i kalde elver! 🐟',
    'Apotek': 'På apoteket får man medisiner for å bli frisk! 💊',
    'Akvarium': 'Et akvarium er som et lite hav inne i huset! 🐠',
    'Alve': 'Alver er magiske skapninger fra eventyrene! 🧝‍♀️',
    'Ball': 'En ball kan sprette høyt hvis den er full av luft! ⚽',
    'Båt': 'Båter flyter på vannet fordi de er laget for å det! ⛵',
    'Bok': 'Bøker tar oss med til fantastiske verdener! 📖',
    'Bille': 'Biller har et hardt skall som beskytter dem! 🐞',
    'Bær': 'Bær er små, søte frukter som vokser i naturen! 🍓',
    'Bursdag': 'Bursdager er den beste dagen i året! 🎂',
    'Buss': 'Bussen frakter mange mennesker til skolen og jobben! 🚌',
    'Bikube': 'I en bikube bor det tusenvis av flittige bier! 🐝',
    'Bølge': 'Bølger lages av vinden som blåser over havet! 🌊',
    'Blyant': 'Med en blyant kan du tegne alt du kan tenke på! ✏️',
    'Bilde': 'Et bilde fanger et øyeblikk for alltid! 🖼️',
    'Cirkus': 'I sirkuset er det klovner og akrobater! 🎪',
    'Cola': 'Cola bobler masse når man åpner flasken! 🥤',
    'Candy': 'Godteri er kjempegodt, men husk å pusse tennene! 🍬',
    'Cykel': 'Sykling er en super måte å komme seg rundt på! 🚲',
    'Camel': 'Kameler kan gå i ørkenen uten vann i mange dager! 🐫',
    'Cello': 'Celloen har en dyp og vakker lyd! 🎻',
    'Dukke': 'En dukke kan være en veldig god venn å leke med! 🪆',
    'Dinosaur': 'Dinosaurene levde på jorda for millioner av år siden! 🦖',
    'Dør': 'Døren åpner opp til et nytt rom! 🚪',
    'Dykkermaske': 'Med dykkermaske kan du se under vann! 🤿',
    'Diamant': 'Diamanter er noen av de hardeste tingene i verden! 💎',
    'Dromedar': 'Dromedarer har bare én pukkel på ryggen! 🐪',
    'Egg': 'Noen fugler legger egg som klekker til babyer! 🥚',
    'Ekorrn': 'Ekorn samler nøtter til vinteren! 🐿️',
    'Eland': 'Eland er en av de største antilopene i verden! 🦌',
    'Emu': 'Emuen er en stor fugl som ikke kan fly! 🐦',
    'Fugl': 'Fugler har fjær og kan fly høyt i lufta! 🐦',
    'Fjell': 'Noen fjell er så høye at det er snø på toppen hele året! 🏔️',
    'Frukt': 'Frukt er sunt og gir oss masse energi! 🍐',
    'Flue': 'Fluer er veldig raske og vanskelige å fange! 🪰',
    'Flagg': 'Flagg viser hvilket land man kommer fra! 🚩',
    'Farge': 'Verden hadde vært kjedelig uten alle fargene! 🎨',
    'Fløyte': 'Man lager lyd med fløyta ved å blåse i den! 🪈',
    'Gresskar': 'Gresskar blir ofte brukt til å lage lykter på Halloween! 🎃',
    'Gris': 'Griser elsker å rulle seg i søla! 🐷',
    'Gave': 'Det er gøy å gi gaver til folk man er glad i! 🎁',
    'Gull': 'Gull er et veldig dyrt og skinnende metall! 💰',
    'Gress': 'Gresset er grønt og herlig å ligge i om sommeren! 🌿',
    'Gitar': 'På gitaren kan man spille både rock og vise! 🎸',
    'Hatt': 'En hatt kan beskytte deg mot sola! 🎩',
    'Hval': 'Hvalen er det største dyret i havet! 🐋',
    'Hjerte': 'Hjertet banker i brystet vårt hver eneste dag! ❤️',
    'Hus': 'Et hus gir oss ly og varme når det regner! 🏠',
    'Hanske': 'Hansker holder hendene varme om vinteren! 🧤',
    'Hage': 'I hagen kan man dyrke blomster og grønnsaker! 🏡',
    'Igle': 'Iglene lever ofte i vann og suger seg fast! 🐛',
    'Isbjørn': 'Isbjørnen har tykk pels for å tåle kulda i Arktis! 🐻‍❄️',
    'Ild': 'Ild gir varme, men man må være veldig forsiktig med den! 🔥',
    'Ibis': 'Ibis er en fugl med et veldig langt nebb! 🐦',
    'Jaguar': 'Jaguaren er en av de sterkeste kattene i verden! 🐆',
    'Juletre': 'Vi pynter juletreet med kuler og lys! 🎄',
    'Jordbær': 'Jordbær smaker kjempegodt med fløte! 🍓',
    'Jernbane': 'Toget kjører på skinner over lange avstander! 🚂',
    'Jakke': 'Husk jakke når det er kaldt ute! 🧥',
    'Jojo': 'En jojo kan hoppe opp og ned på en snor! 🪀',
    'Jern': 'Jern er et sterkt metall som brukes til å bygge broer! ⛓️',
    'Julelys': 'Julelys gjør huset koselig i mørketida! 💡',
    'Kake': 'Kake er perfekt til bursdager! 🍰',
    'Kanin': 'Kaniner hopper raskt og elsker gulrøtter! 🐰',
    'Ko': 'Kua gir oss melk som vi kan lage ost av! 🐮',
    'Kameleon': 'Kameleonen kan bytte farge for å gjemme seg! 🦎',
    'Krone': 'En konge eller dronning bruker krone på hodet! 👑',
    'Kopp': 'I koppen kan man drikke varm kakao! ☕',
    'Klovn': 'Klovner gjør oss glade med morsomme triks! 🤡',
    'Lam': 'Lammene er myke og hvite som skyer! 🐑',
    'Lilla': 'Lilla er en kongelig og vakker farge! 💜',
    'Laks': 'Laksen svømmer fra havet og opp i elva! 🐟',
    'Lykke': 'Lykke er den gode følelsen man får i hjertet! 🍀',
    'Lampe': 'Lampen gir oss lys så vi kan lese bøker! 💡',
    'Lønn': 'Lønnetreets blader blir kjempefine om høsten! 🍁',
    'Melon': 'Meloner er store, saftige frukter! 🍈',
    'Maur': 'Maur er små, men kan bære ting som er mye tyngre enn seg selv! 🐜',
    'Mat': 'God mat gir oss energi til å leke! 🍱',
    'Moped': 'En moped er raskere enn en sykkel! 🛵',
    'Mango': 'Mango er en tropisk frukt som smaker søtt! 🥭',
    'Måke': 'Måker flyr ofte langs stranda og skriker høyt! 🐦',
};

    var currentLevel = parseInt(localStorage.getItem('bokstavspillLevel')) || 1;
    var bestStreak = parseInt(localStorage.getItem('bokstavspillBestStreak')) || 0;
    var streak = 0;
    var currentQuest = parseInt(localStorage.getItem('bokstavspillQuest')) || 0;
    var currentItem = '';
    var currentRoundItem = null;
    var totalStars = parseInt(localStorage.getItem('bokstavspillStars')) || 0;
    var roundStartTime = 0;
    var totalGold = parseInt(localStorage.getItem('bokstavspillGold')) || 0;
    var lastItem = '';
    var isProcessing = false;
   var isFeverMode = false;
   var currentRoundId = 0;
   var unlockedItems = JSON.parse(localStorage.getItem('bokstavspillUnlocked')) || [];
   var levelProgress = 0;
   var doubleStarsRounds = parseInt(localStorage.getItem('bokstavspillDoubleStars')) || 0;
   var hasSuperHint = localStorage.getItem('bokstavspillSuperHint') === 'true';
   var floatingTexts = [];
   
   const ellieFeedback = {
        correct: [
            "Helt riktig! Du er en stjerne! ⭐",
            "Wow! For en fantastisk innsats! 🌈",
            "Heia! Du knuser dette! 🚀",
            "Riktig! Ellie er så stolt av deg! 💖",
            "Kjempebra! Du er superflink! ✨",
            "Ja! Du traff blink! 🎯",
            "Utrolig! Du er en ekte bokstav-mester! 📚",
            "Helt perfekt! Du er helt rå! 🌟",
            "Super! Du får en virtuell klem! 🤗",
            "Fantastisk! Du er ustopperlig! ⚡",
            "Ja ja ja! Du er en ekte proff! 🎓",
            "Helt magisk! Du stråler! ✨",
            "Oi! Se på deg! En ekte bokstav-helt! 🦸‍♀️",
            "Sukkertopp! Det var helt riktig! 🍭",
            "Du er så flink at jeg nesten hopper av glede! 🐰",
            "Helt utrolig! Du har stålkontroll! 💎",
            "Kjempebra! Du lyser opp dagen min! ☀️",
            "Oi! Du er jo en ekte lyd-trollmann! 🪄",
            "Heia heia! Dette går jo som smurt! 🧈",
            "Du er helt uovervinnelig! 🌈✨",
            "Halleluja! Det var helt riktig! 🎊",
            "Du gjør dette så lett! For en geni! 🧠💖",
            "Boom! Der satt den! 💥",
            "Sykest! Du er helt rå på bokstaver! 🏄‍♀️",
            "Ellie danser av glede nå! 💃✨",
            "Du er en ekte magiker med bokstaver! 🪄✨",
            "Helt utrolig! Du flyr gjennom dette! 🎈🚀",
            "Du er så flink at stjernene blinker for deg! 🌟💖",
            "Kjempebra! Du har helt kontroll på lydene! 🎧🌈",
            "Wow! Du er jo en bokstav-superhelt! 🦸‍♂️✨",
            "Helt fantastisk! Du gjør meg så glad! 🥰🌸",
            "Suksess! Du er en ekte mester! 🏆✨",
            "Du er helt magisk! Som en liten stjerne! 🌟💖",
            "Oi! Se på deg! Du flyr jo gjennom bokstavene! 🎈✨",
            "Kjempebra! Du er en ekte lyd-detektiv! 🕵️‍♀️🔍",
            "Fantastisk! Du gjør dette med stil! 💃🌈",
            "Wow! Du er jo helt ustopperlig! 🚀✨",
            "Helt rått! Du er bokstav-kongen/dronningen! 👑💎",
            "Du er helt utrolig! Jeg hopper av glede! 🐰✨",
            "For en superkraft du har med bokstaver! ⚡📚",
            "Du stråler som en liten sol! Kjempebra! ☀️💖",
            "Wow! Du gjør dette til en lek! 🎈🌈"
        ],
        wrong: [
            "Nesten! Prøv en gang til, du klarer det! 💪",
            "Ikke helt, men du er på god vei! ✨",
            "Ups! Prøv igjen, jeg heier på deg! 🌸",
            "Liten bommert, men vi prøver bare igjen! 🎈",
            "Helt greit! Prøv en annen bokstav! 🌈",
            "Ingen fare! Vi lærer sammen! 🦄",
            "Nesten der! Prøv en gang til! 🍭",
            "Ikke tenk på det! Du er fortsatt super! 💖",
            "Prøv en gang til, jeg vet du kan! 🌟",
            "Bare en liten glipp! Du fikser det nå! 🚀",
            "Helt innafor! Prøv en annen lyd! 🍬",
            "Lille venn, prøv en gang til! 🌟",
            "Du er så nær! Bare ett lite forsøk til! 🎈",
            "Ingenting er umulig for deg! Prøv igjen! ✨",
            "Ellie tror på deg! Prøv en annen knapp! 💖",
            "Det var nesten! Prøv å lytte en gang til! 👂",
            "Hehe, den lurte oss! Men vi prøver igjen! 😜",
            "Ingen stress! Alle gjør feil av og til! 🌈",
            "Pust ut, prøv igjen, du fikser det! 🌬️🌸",
            "Ikke gi opp! Du er snart der! 🏔️✨",
            "Lille krabat, prøv en gang til! 🐥",
            "Ellie sender deg en oppmuntrende tanke! 💭💖",
            "Det er slik man lærer! Prøv igjen! 📚✨",
            "Ingen fare! Selv Ellie gjør feil av og til! 🌸",
            "Nesten! Lytt en gang til, så finner vi det! 👂✨",
            "Helt innafor! Prøv en annen knapp, du er nær! 🌈",
            "Pust ut, smil, og prøv igjen! Du fikser det! 😊✨",
            "Lille venn, bare et lite forsøk til! 🍭",
            "Ikke gi opp nå! Du er nesten i mål! 🚀",
            "Det var en lure-bokstav! Prøv igjen! 😜✨",
            "Ikke tenk på det! Selv Ellie snubler i bokstavene av og til! 🌸",
            "Nesten! Prøv å lytte med super-ørene dine! 👂✨",
            "Det var så nære at det nesten ble riktig! Prøv igjen! 🎈",
            "Helt innafor! Vi prøver bare en annen knapp! 🍬",
            "Pust ut, smil, og prøv igjen! Du er super! 😊💖",
            "Lille krabat, denne var litt vanskelig, men du klarer det! 🐥",
            "Ingen fare! Vi lærer sammen, steg for steg! 🌈✨"
        ]
    };
    // Add a little more a friendly encouragement to the wrong answers
    // to make the learning process more positive and playful.
    // Ellie is all about support! 💖
    // To do this, we will just expand the 'wrong' array.
    // But let's do it in a proper way.
const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');
const galleryBtn = document.getElementById('gallery-btn');
const levelScreen = document.getElementById('level-screen');
const levelButtonsContainer = document.getElementById('level-buttons');
const backToStartBtn = document.getElementById('back-to-start');


const letterGrid = document.getElementById('letter-grid');
    const resultDiv = document.getElementById('result');
    const nameDiv = document.getElementById('animal-name');
    const levelText = document.getElementById('level-text');
    const streakText = document.getElementById('streak-text');
    const starsText = document.getElementById('stars-text');
    const homeBtn = document.getElementById('home-btn');
    const levelUpBanner = document.getElementById('level-up-banner');
    const progressBar = document.getElementById('progress-bar');
    const collectionDiv = document.getElementById('collection');
    const hintBtn = document.getElementById('hint-btn');
    const badgesContainer = document.getElementById('badges-container');
    const powerupBtn = document.getElementById('powerup-btn');
    const powerupFill = document.getElementById('powerup-fill');
    
    const collectionOverlay = document.getElementById('collection-overlay');
    const closeGalleryBtn = document.getElementById('close-gallery-btn');
    const bonusBanner = document.getElementById('bonus-banner');
    const challengeBtn = document.getElementById('challenge-btn');
    const challengeRestartBtn = document.getElementById('challenge-restart-btn');
    const timerDisplay = document.getElementById('timer-display');
    const highScoreDisplay = document.getElementById('high-score-display');
    
    let challengeTimer = null;
    var challengeHighScore = parseInt(localStorage.getItem('bokstavspillChallengeHighScore')) || 0;
    var isChallengeMode = false;
    var isZenMode = false;
    var powerupProgress = 0;
    const ZEN_MODE_CHECKBOX = document.getElementById('zen-mode');

    function speak(text) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'no-NO';
        utterance.rate = 0.8;
        window.speechSynthesis.speak(utterance);
    }

    const sfxCtx = new (window.AudioContext || window.webkitAudioContext)();

class FloatingText {
    constructor(x, y, text, color = '#ff69b4') {
        this.x = x;
        this.y = y;
        this.text = text;
        this.color = color;
        this.opacity = 1;
        this.life = 1.0;
        
        this.el = document.createElement('div');
        this.el.className = 'floating-text';
        this.el.innerText = text;
        this.el.style.color = color;
        this.el.style.left = x + 'px';
        this.el.style.top = y + 'px';
        this.el.style.position = 'absolute';
        this.el.style.pointerEvents = 'none';
        this.el.style.fontWeight = 'bold';
        this.el.style.fontSize = '2rem';
        this.el.style.zIndex = '1000';
        document.body.appendChild(this.el);
    }
    update() {
        this.life -= 0.02;
        this.y -= 2;
        this.opacity = this.life;
        this.el.style.top = this.y + 'px';
        this.el.style.opacity = this.opacity;
        if (this.life <= 0) {
            this.el.remove();
            return false;
        }
        return true;
    }
}

    function playSfx(type) {
        const osc = sfxCtx.createOscillator();
        const gain = sfxCtx.createGain();

        osc.connect(gain);
        gain.connect(sfxCtx.destination);

        if (type === 'correct') {
            osc.frequency.setValueAtTime(523.25, sfxCtx.currentTime); // C5
            osc.frequency.exponentialRampToValueAtTime(880, sfxCtx.currentTime + 0.1); // A5
        } else {
            osc.frequency.setValueAtTime(220, sfxCtx.currentTime); // A3
            osc.frequency.exponentialRampToValueAtTime(110, sfxCtx.currentTime + 0.2); // A2
        }

        gain.gain.setValueAtTime(0.1, sfxCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, sfxCtx.currentTime + 0.3);

        osc.start();
       osc.stop(sfxCtx.currentTime + 0.3);
   }
   
   function spawnCorrectParticles(x, y) {
       for (let i = 0; i < 8; i++) {
           const p = document.createElement('div');
           p.className = 'star-particle';
           p.innerText = ['✨', '⭐', '🌸', '💖'][Math.floor(Math.random() * 4)];
           p.style.left = x + 'px';
           p.style.top = y + 'px';
           p.style.animation = `starFall ${Math.random() * 1 + 0.5}s linear forwards`;
           document.body.appendChild(p);
           setTimeout(() => p.remove(), 1000);
       }
   }

   function playItemSound(key, item, level) {
       if (!item) return;
       
        let text = item.name;
        if (level === 2) {
            text = `Lyd: ${key}. ${item.name}`;
        } else if (level === 1) {
            text = `${key} er for ${item.name}`;
        } else {
            text = item.name;
        }
        speak(text);
   }

function speakPrompt() {
    const data = currentRoundItem;
    let audioText = currentItem;
    
    if (currentLevel === 1) {
        audioText = `Hvilken bokstav er dette? ${currentItem}`;
    } else if (currentLevel === 2) {
        // Gjør det mer utfordrende: ikke si hva lyden er i prompten, 
        // men be brukeren lytte etter lyden i ordet som følger.
        audioText = `Hvilken lyd starter dette ordet med? ... ${data.name}`;
    } else {
        audioText = `Hvilket ord er dette? ... ${data.name}`;
    }

    if (isZenMode) {
        audioText += ` . . . Det er ${currentItem}`;
    }
    
    speak(audioText);
}

   function nextRound() {
       roundStartTime = Date.now();
       resultDiv.innerText = '';
       nameDiv.innerText = '';
       letterGrid.innerHTML = '';
       currentRoundId++;
       
       if (!levelData[currentLevel]) {
           currentLevel = 1;
    }

    const pool = levelData[currentLevel].items;
    const keys = Object.keys(pool);
    
    let newItem = keys[0];
    if (keys.length > 1) {
        do {
            newItem = keys[Math.floor(Math.random() * keys.length)];
        } while (newItem === lastItem);
    }

    currentItem = newItem;
    lastItem = currentItem;

    // Pick a random item for this key
    const itemOptions = pool[currentItem];
    currentRoundItem = itemOptions[Math.floor(Math.random() * itemOptions.length)];
    
    let numOptions = 3;
    if (currentLevel === 2) numOptions = 4;
    if (currentLevel === 3) numOptions = 6;
    
    let options = [currentItem];
    const maxOptions = Math.min(numOptions, keys.length);
    
    while(options.length < maxOptions) {
        let randomK = keys[Math.floor(Math.random() * keys.length)];
        if(!options.includes(randomK)) options.push(randomK);
    }
    
    options.sort(() => Math.random() - 0.5);

   options.forEach(k => {
       const btn = document.createElement('button');
       btn.className = 'letter-btn';
      btn.innerText = k;
       
      const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF9FF3', '#A29BFE', '#55E6C1'];
       const color = colors[Math.floor(Math.random() * colors.length)];
       btn.style.backgroundColor = color;
       btn.style.boxShadow = `0 8px 0 ${color}`;

       btn.onclick = () => checkAnswer(k, btn);
       letterGrid.appendChild(btn);
   });

    setTimeout(speakPrompt, 500);
}

function checkAnswer(letter, btn) {
    if (isProcessing) return;

   if(letter === currentItem) {
           btn.classList.add('correct');
           const rect = btn.getBoundingClientRect();
           const elapsed = (Date.now() - roundStartTime) / 1000;
           let speedBonus = 0;
           if (elapsed < 3) {
               speedBonus = 1;
               floatingTexts.push(new FloatingText(rect.left + rect.width / 2, rect.top - 20, 'Súperrask! ⚡', '#ffeb3b'));
           }

           // Extra "Ellie" sparkle on correct answer
           const sparkle = document.createElement('div');
           sparkle.className = 'star-particle';
           sparkle.innerText = ['✨', '🌟', '💖', '🌸'][Math.floor(Math.random() * 4)];
           sparkle.style.left = (rect.left + rect.width / 2) + 'px';
           sparkle.style.top = (rect.top + rect.height / 2) + 'px';
           document.body.appendChild(sparkle);
           setTimeout(() => sparkle.remove(), 1000);

           spawnCorrectParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
           floatingTexts.push(new FloatingText(rect.left + rect.width / 2, rect.top, 'Super!', '#ff69b4'));

           streak++;
           
           if (streak >= 10) {
               const perfect = document.createElement('div');
               perfect.className = 'perfect-text';
               perfect.innerText = 'PERFEKT! ✨';
               document.body.appendChild(perfect);
               setTimeout(() => perfect.remove(), 600);
           }
           
           if (streak > 1) {
           if (streak >= 5) {
               activateFeverMode();
           }
            if (streak > 0 && streak % 10 === 0) {
                triggerBonusRound();
            }
           createComboPopup(btn);
           }
           
           playSfx('correct');
           
           const starMultiplier = (doubleStarsRounds > 0 || isFeverMode) ? 2 : 1;
           totalStars += (1 + speedBonus) * starMultiplier;
           localStorage.setItem('bokstavspillStars', totalStars);

           // Award gold for correct answers
            const goldAwarded = 10 + (speedBonus * 5);
           totalGold += goldAwarded;
           localStorage.setItem('bokstavspillGold', totalGold);
           
           if (doubleStarsRounds > 0) {
               doubleStarsRounds--;
               localStorage.setItem('bokstavspillDoubleStars', doubleStarsRounds);
           }

        const item = currentRoundItem;
        resultDiv.innerText = item.emoji;

        const pool = levelData[currentLevel].items;
        const unlockedInLevel = Object.keys(pool).filter(k => {
            return pool[k].some(item => unlockedItems.includes(`${k}_${item.name}`));
        }).length;

            const unlockId = `${currentItem}_${item.name}`;
            if (!unlockedItems.includes(unlockId)) {
                unlockedItems.push(unlockId);
                localStorage.setItem('bokstavspillUnlocked', JSON.stringify(unlockedItems));
            }
            if (currentLevel === 1 && unlockedInLevel < 10) {
                // Small animation for first few unlocks
                spawnStarParticles();
            }
            resultDiv.classList.add('pop-in');
            let successText = '';
            if (currentLevel === 1) {
                successText = `${currentItem} er for ${item.name}!`;
            } else if (currentLevel === 2) {
                successText = `${item.name} begynner med lyden ${currentItem}!`;
            } else {
                successText = `Det er ${item.name}!`;
            }
            const feedback = ellieFeedback.correct[Math.floor(Math.random() * ellieFeedback.correct.length)];
            let finalText = `${feedback} ${successText}`;
            
            const currentFactItem = currentRoundItem;
            const fact = itemFacts[currentFactItem.name];
            if (fact) {
                finalText += ` ${fact}`;
                speak(finalText);
            } else {
                speak(finalText);
            }
        
            nameDiv.innerText = finalText;
        
        updateStatus();
        updateQuest();
        updatePowerupProgress();
       
    if (streak >= 5 && unlockedInLevel >= 10 && currentLevel < 3) {
        levelUp(); 
        // We don't call nextRound() in levelUp() anymore to avoid double-calling
    } else if (streak >= 5 && unlockedInLevel >= 10 && currentLevel === 3) {
        // Special reward for completing the final level
        if (Math.random() < 0.1) {
            triggerBonusRound();
        }
    }
       
       isProcessing = true;
       const roundIdAtCall = currentRoundId;
       setTimeout(() => {
           if (roundIdAtCall !== currentRoundId) return;
           resultDiv.classList.remove('pop-in');
           isProcessing = false;
           nextRound();
        }, 3000);
   } else {
       btn.classList.add('wrong');
        playSfx('wrong');
       const container = document.getElementById('game-container');
       container.classList.add('shake');
       setTimeout(() => container.classList.remove('shake'), 500);
        
        streak = 0;
        updateStatus();
        updatePowerupProgress();
        const feedback = ellieFeedback.wrong[Math.floor(Math.random() * ellieFeedback.wrong.length)];
        speak(feedback);
        
        document.getElementById('game-container')?.classList.remove('fever-mode');
        
        if (bestStreak > 0) {
            // Just for internal tracking, we don't reset bestStreak on wrong answer.
        }
        
        setTimeout(() => btn.classList.remove('wrong'), 500);
    }
}

function createComboPopup(element) {
    const popup = document.createElement('div');
    popup.className = 'combo-popup';
    popup.innerText = streak + ' 🔥';
    popup.style.left = element.offsetLeft + 'px';
    popup.style.top = element.offsetTop + 'px';
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 800);
}

function activateFeverMode() {
    const container = document.getElementById('game-container');
    if (container) {
        container.classList.add('fever-mode');
    }
    isFeverMode = true;
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const star = document.createElement('div');
            star.className = 'star-particle';
            star.innerText = '⭐';
            star.style.left = Math.random() * 100 + 'vw';
            star.style.top = '-20px';
            star.style.fontSize = Math.random() * 20 + 10 + 'px';
            star.style.animationDuration = Math.random() * 2 + 1 + 's';
            document.body.appendChild(star);
            setTimeout(() => star.remove(), 2000);
        }, i * 150);
    }
    
    setTimeout(() => {
        if (container) container.classList.remove('fever-mode');
        isFeverMode = false;
        speak("Fever-modus er over, men du er fortsatt en stjerne! ✨");
    }, 5000);
}

function spawnStarParticles() {
    for (let i = 0; i < 12; i++) {
        const star = document.createElement('div');
        star.className = 'star-particle';
        star.innerText = '⭐';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = '-20px';
        star.style.fontSize = Math.random() * 20 + 10 + 'px';
        star.style.animationDuration = Math.random() * 2 + 1 + 's';
        document.body.appendChild(star);
        setTimeout(() => star.remove(), 2000);
    }
}

function levelUp() {
    const banner = document.getElementById('level-up-banner');
    if (banner) {
        banner.style.display = 'block';
        banner.innerText = `GRATULERER! 🎉 Du har nådd nivå ${currentLevel + 1}!`;
        spawnConfetti();
        playSfx('correct');
        speak(`Gratulerer! Du har nådd nivå ${currentLevel + 1}! Ellie er så stolt av deg!`);
        setTimeout(() => {
            banner.style.display = 'none';
        }, 3000);
    }
    currentLevel++;
    localStorage.setItem('bokstavspillLevel', currentLevel);
    updateStatus();
}

function updateProgressBar() {
    const bar = document.getElementById('progress-bar');
    if (!bar) return;
    if (!levelData[currentLevel]) return;
    const pool = levelData[currentLevel].items;
    
    let totalItemsInLevel = 0;
    let unlockedItemsInLevel = 0;

    Object.entries(pool).forEach(([letter, items]) => {
        totalItemsInLevel += items.length;
        items.forEach(item => {
            if (unlockedItems.includes(`${letter}_${item.name}`)) {
                unlockedItemsInLevel++;
            }
        });
    });
    const progress = totalItemsInLevel > 0 ? (unlockedItemsInLevel / totalItemsInLevel) * 100 : 0;
    bar.style.width = `${progress}%`;
}

function triggerBonusRound() {
    const banner = document.getElementById('bonus-banner');
    if (banner) {
        banner.style.display = 'block';
        setTimeout(() => {
            banner.style.display = 'none';
        }, 2000);
    }
    totalStars += 5;
    localStorage.setItem('bokstavspillStars', totalStars);
    updateStatus();
    playSfx('correct');
}

function spawnConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.position = 'absolute';
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
    }
}

function renderCollection() {
    const container = document.getElementById('collection');
    if (!container) return;
    container.innerHTML = '<div style="width:100%; text-align:center; font-weight:bold; margin-bottom:20px; color:#ff69b4; font-size:1.5rem;">Min Samling 🦄</div>';
    
    const grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(100px, 1fr))';
    grid.style.gap = '15px';
    grid.style.padding = '20px';

    const allItems = [];
    const seenIds = new Set();

    Object.entries(levelData).forEach(([levelId, levelObj]) => {
        Object.entries(levelObj.items).forEach(([letter, items]) => {
            items.forEach(item => {
                const id = `${letter}_${item.name}`;
                if (!seenIds.has(id)) {
                    allItems.push({ id, letter, name: item.name, emoji: item.emoji });
                    seenIds.add(id);
                }
            });
        });
    });

    allItems.sort((a, b) => a.letter.localeCompare(b.letter));

    allItems.forEach(item => {
        const itemEl = document.createElement('div');
        const isUnlocked = unlockedItems.includes(item.id);
        itemEl.className = `collection-item ${isUnlocked ? 'unlocked' : ''}`;
        
        itemEl.innerHTML = `
            <div style="font-size:2rem;">${isUnlocked ? item.emoji : '❓'}</div>
            <div style="font-size:0.8rem;">${isUnlocked ? item.name : '???'}</div>
        `;

        if (isUnlocked) {
            itemEl.style.cursor = 'pointer';
            itemEl.onclick = () => {
                for (const [levelId, levelObj] of Object.entries(levelData)) {
                    for (const [letter, items] of Object.entries(levelObj.items)) {
                        const foundItem = items.find(i => `${letter}_${i.name}` === item.id);
                        if (foundItem) {
                            playItemSound(letter, foundItem, parseInt(levelId));
                            itemEl.style.transform = 'scale(1.2)';
                            setTimeout(() => itemEl.style.transform = 'scale(1)', 200);
                            break;
                        }
                    }
                }
            };
        }

        grid.appendChild(itemEl);
    });
    container.appendChild(grid);
}

    function updateStatus() {
        levelText.innerText = `Nivå: ${currentLevel} (${levelData[currentLevel].name})`;
        streakText.innerText = `Streak: ${streak} 🔥`;
        document.getElementById('gold-text').innerText = `Gull: ${totalGold} 💰`;
        if (streak > bestStreak) {
            bestStreak = streak;
            localStorage.setItem('bokstavspillBestStreak', bestStreak);
        }
    starsText.innerText = `Stjerner: ${totalStars} ⭐`;
    updateProgressBar();
    updateBadges();
    updateQuest();
}

function updateBadges() {
    badgesContainer.innerHTML = '';
    const badges = [];
    if (totalStars >= 10) badges.push('Stjerne-samler ⭐');
    if (totalStars >= 50) badges.push('Superstjerne 🌟');
    if (streak >= 10) badges.push('Streak-mester 🔥');
    if (currentLevel >= 2) badges.push('Lyd-utforsker 🎧');
    if (currentLevel >= 3) badges.push('Ord-ekspert 📚');
    if (bestStreak >= 20) badges.push('Uknuselig Streak 🏆');
    if (totalStars >= 200) badges.push('Galaktisk Samler 🌌');
    if (bestStreak >= 50) badges.push('Legendarisk Lyd-helt 👑');
    if (unlockedItems.length >= 100) badges.push('Kunnskaps-arkiv 📖');
    if (totalStars >= 500) badges.push('Stjerne-Keiser 👑⭐');
    if (bestStreak >= 100) badges.push('Uendelig Streak ♾️🔥');
    if (unlockedItems.length >= 200) badges.push('Bokstav-Bibliotekar 🏛️📚');
    if (totalStars >= 1000) badges.push('Kosmisk Lys 🌌✨');
    if (bestStreak >= 10) badges.push('Combo-Kongen 💥');
    if (currentLevel === 3 && unlockedItems.length >= 50) badges.push('Lyd-Lærling 🎓');
    if (totalStars >= 2000) badges.push('Stjerne-Gud ☀️');
    if (unlockedItems.length >= 300) badges.push('Leksikon-Mester 📕');
    if (bestStreak >= 150) badges.push('Utopisk Streak 🌈');
    if (totalStars >= 5000) badges.push('Universell Lyskilde 🎆');

    
    badges.forEach(b => {
        const span = document.createElement('span');
        span.className = 'badge';
        span.innerText = b;
        badgesContainer.appendChild(span);
    });
}
function createBackgroundBubbles() {
    for (let i = 0; i < 15; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bg-bubble';
        const size = Math.random() * 60 + 20 + 'px';
        bubble.style.width = size;
        bubble.style.height = size;
        bubble.style.left = Math.random() * 100 + 'vw';
        bubble.style.animationDuration = Math.random() * 10 + 5 + 's';
        document.body.appendChild(bubble);
    }
}

   function endChallenge() {
           isProcessing = true;
           currentRoundId++; // Invalidate any pending nextRound calls
           speak(`Tiden er ute! Du klarte ${streak} riktige på rad! Fantastisk innsats!`);
            if (streak > challengeHighScore) {
                challengeHighScore = streak;
                localStorage.setItem('bokstavspillChallengeHighScore', challengeHighScore);
                highScoreDisplay.innerText = `Beste utfordring: ${challengeHighScore} 🔥`;
        }
        
        const endScreen = document.getElementById('challenge-end-screen');
        const scoreText = document.getElementById('challenge-score');
        const bestText = document.getElementById('challenge-best');
        
        scoreText.innerText = `Poengsum: ${streak}`;
        bestText.innerText = `Beste: ${challengeHighScore}`;
        endScreen.style.display = 'flex';
        spawnConfetti();
    }
    highScoreDisplay.innerText = `Beste utfordring: ${challengeHighScore} 🔥`;

    function renderLevelButtons() {
    levelButtonsContainer.innerHTML = '';
    Object.entries(levelData).forEach(([levelStr, levelObj]) => {
        const level = parseInt(levelStr);
        const btn = document.createElement('button');
        btn.className = 'letter-btn';
        btn.style.width = '300px';
        btn.style.backgroundColor = ['#FF6B6B', '#4ECDC4', '#FFE66D'][level-1] || '#A29BFE';
        btn.style.boxShadow = `0 8px 0 #d81b60`;
        btn.innerText = `Nivå ${level}: ${levelObj.name}`;
        btn.onclick = () => {
            levelScreen.style.display = 'none';
            currentLevel = level;
           localStorage.setItem('bokstavspillLevel', currentLevel);
           createBackgroundBubbles();
           updateStatus();
           streak = 0; // Reset streak when starting a new level normally
           renderCollection();
           nextRound();
           document.getElementById('game-container').style.display = 'block';
        };
        levelButtonsContainer.appendChild(btn);
    });
}

backToStartBtn.onclick = () => {
    levelScreen.style.display = 'none';
    startScreen.style.display = 'flex';
};

function updateGameLoop() {
    floatingTexts = floatingTexts.filter(ft => ft.update());
    requestAnimationFrame(updateGameLoop);
}

updateGameLoop();

galleryBtn.onclick = () => {
    startScreen.style.display = 'none';
    document.getElementById('game-container').style.display = 'block';
    collectionOverlay.style.display = 'flex';
    renderCollection();
};

closeGalleryBtn.onclick = () => {
    collectionOverlay.style.display = 'none';
};

    challengeRestartBtn.onclick = () => {
        document.getElementById('challenge-end-screen').style.display = 'none';
        startScreen.style.display = 'flex';
        isProcessing = false;
        document.getElementById('game-container').style.display = 'none';
        document.getElementById('timer-display').style.display = 'none';
    };

    homeBtn.onclick = () => {
        collectionOverlay.style.display = 'none';
        startScreen.style.display = 'flex';
        if (challengeTimer) clearInterval(challengeTimer);
        isProcessing = false;
        document.getElementById('game-container').style.display = 'none';
    };


const explorerBtn = document.getElementById('explorer-btn');
const explorerOverlay = document.getElementById('explorer-overlay');
const closeExplorerBtn = document.getElementById('close-explorer-btn');
const explorerGrid = document.getElementById('explorer-grid');

explorerBtn.onclick = () => {
    startScreen.style.display = 'none';
    explorerOverlay.style.display = 'flex';
    renderExplorer();
};

closeExplorerBtn.onclick = () => {
    explorerOverlay.style.display = 'none';
};

function renderExplorer() {
    explorerGrid.innerHTML = '<div style="width:100%; text-align:center; font-weight:bold; margin-bottom:10px; color:#ff69b4;">Lyd-utforsker 🔍</div>';
    
    const levelSelector = document.createElement('div');
    levelSelector.style.display = 'flex';
    levelSelector.style.justifyContent = 'center';
    levelSelector.style.gap = '10px';
    levelSelector.style.marginBottom = '20px';
    levelSelector.style.flexWrap = 'wrap';
    
    Object.entries(levelData).forEach(([levelId, levelObj]) => {
        const btn = document.createElement('button');
        btn.innerText = `Nivå ${levelId}: ${levelObj.name}`;
        btn.className = 'level-select-btn';
        btn.onclick = () => renderExplorerItems(parseInt(levelId));
        levelSelector.appendChild(btn);
    });
    
    explorerGrid.appendChild(levelSelector);
    
    // Default to level 1
    renderExplorerItems(1);
}

function renderExplorerItems(levelId) {
    let itemsContainer = document.getElementById('explorer-items-container');
    if (!itemsContainer) {
        itemsContainer = document.createElement('div');
        itemsContainer.id = 'explorer-items-container';
        itemsContainer.style.display = 'grid';
        itemsContainer.style.gridTemplateColumns = 'repeat(auto-fill, minmax(80px, 1fr))';
        itemsContainer.style.gap = '10px';
        itemsContainer.style.justifyItems = 'center';
        explorerGrid.appendChild(itemsContainer);
    }
    
    itemsContainer.innerHTML = '';
    const level = levelData[levelId];
    if (!level) return;
    
    Object.entries(level.items).forEach(([key, items]) => {
        const btn = document.createElement('button');
        btn.className = 'explorer-item-btn';
        btn.innerText = key;
        btn.style.width = 'auto';
        btn.style.padding = '10px 20px';
        btn.onclick = () => {
            const randomItem = items[Math.floor(Math.random() * items.length)];
            playItemSound(key, randomItem, levelId);
        };
        itemsContainer.appendChild(btn);
    });
}

    ZEN_MODE_CHECKBOX.onchange = () => {
        isZenMode = ZEN_MODE_CHECKBOX.checked;
    };

    challengeBtn.onclick = () => {
        startScreen.style.display = 'none';
        document.getElementById('game-container').style.display = 'block';
        if (challengeTimer) clearInterval(challengeTimer);
        isChallengeMode = true;
        streak = 0;
        updateStatus();
        
        const timerDisplay = document.getElementById('timer-display');
        timerDisplay.style.display = 'block';
        let timeLimit = 60;
        timerDisplay.innerText = `Tid: ${timeLimit}s`;
        
        challengeTimer = setInterval(() => {
            timeLimit--;
            timerDisplay.innerText = `Tid: ${timeLimit}s`;
            if (timeLimit <= 0) {
                clearInterval(challengeTimer);
                endChallenge();
            }
        }, 1000);
        nextRound();
    };

    hintBtn.onclick = () => {
    
    const data = currentRoundItem;
    if (currentLevel === 1) {
        speak(hasSuperHint ? `Bokstaven er ${currentItem}, og den er for ${data.name}!` : `Det begynner på ${currentItem}`);
    } else if (currentLevel === 2) {
        speak(hasSuperHint ? `Lydene er ${currentItem}, og du finner dem i ${data.name}!` : `Hør etter: ${data.audioHint || currentItem}`);
    } else {
        speak(hasSuperHint ? `Ordet er ${data.name}!` : `Ordet har ${currentItem.length} bokstaver`);
    }
};

    startBtn.onclick = () => {
        if (sfxCtx.state === 'suspended') sfxCtx.resume();
        startScreen.style.display = 'none';
        levelScreen.style.display = 'flex';
        renderLevelButtons();
    };

    function updatePowerupProgress() {
        if (isChallengeMode) return;
        
        // Powerup fills based on current streak
        // Requires 5 correct in a row to activate
        const goal = 5;
        powerupProgress = Math.min(100, (streak / goal) * 100);
        powerupFill.style.width = `${powerupProgress}%`;
        
        if (powerupProgress >= 100) {
            powerupBtn.disabled = false;
        } else {
            powerupBtn.disabled = true;
        }
    }

    powerupBtn.onclick = () => {
        if (powerupBtn.disabled) return;
        
        // Use powerup: remove some wrong options
        const buttons = Array.from(document.querySelectorAll('.letter-btn'));
        const correctBtn = buttons.find(btn => btn.innerText === currentItem);
        
        if (correctBtn) {
            let removed = 0;
            const maxToRemove = Math.max(1, buttons.length - 2);
            
            // Shuffle and remove buttons that aren't the correct one
            const wrongButtons = buttons.filter(btn => btn !== correctBtn);
            const shuffledWrong = wrongButtons.sort(() => Math.random() - 0.5);
            
            for (let btn of shuffledWrong) {
                if (removed < maxToRemove) {
                    btn.style.visibility = 'hidden';
                    
                    // Add magic sparkles when removing a button
                    const rect = btn.getBoundingClientRect();
                    for (let i = 0; i < 5; i++) {
                        const s = document.createElement('div');
                        s.className = 'magic-sparkle';
                        s.innerText = '✨';
                        s.style.left = (rect.left + Math.random() * rect.width) + 'px';
                        s.style.top = (rect.top + Math.random() * rect.height) + 'px';
                        document.body.appendChild(s);
                        setTimeout(() => s.remove(), 800);
                    }
                    removed++;
                }
            }
            
            playSfx('correct');
            speak("Magisk hjelp! Jeg har fjernet noen av de feil bokstavene for deg! ✨");
            
            // Reset powerup progress
            powerupProgress = 0;
            updatePowerupProgress();
            updateStatus();
        }
    };

const shopBtn = document.getElementById('shop-btn');
const shopOverlay = document.getElementById('shop-overlay');
const closeShopBtn = document.getElementById('close-shop-btn');
const shopContainer = document.getElementById('shop-container');

const SHOP_ITEMS = [
    { id: 'rainbow-theme', name: 'Regnbue-tema 🌈', price: 100, description: 'Gjør spillet enda mer fargerikt!', type: 'theme', value: 'rainbow' },
    { id: 'double-stars', name: 'Dobbelte Stjerner 🌟🌟', price: 500, description: 'Tjen dobbelt så mange stjerner i 10 runder!', type: 'boost', value: 10 },
    { id: 'golden-letters', name: 'Gylne Bokstaver ✨', price: 1000, description: 'Bokstavene lyser av gull!', type: 'visual', value: 'gold' },
    { id: 'super-hint', name: 'Super-Hint 💡', price: 200, description: 'Få bedre hint i utfordringene!', type: 'ability', value: 'super-hint' },
];

shopBtn.onclick = () => {
    startScreen.style.display = 'none';
    shopOverlay.style.display = 'flex';
    renderShop();
};

closeShopBtn.onclick = () => {
    shopOverlay.style.display = 'none';
};

function renderShop() {
    shopContainer.innerHTML = '<div style="width:100%; text-align:center; font-weight:bold; margin-bottom:20px; color:#ff69b4; font-size:1.5rem;">Ellies Butikk 🛍️</div>';
    
    SHOP_ITEMS.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.style.cssText = 'background: white; border: 3px solid #ffeb3b; border-radius: 20px; padding: 15px; margin: 10px; width: 80%; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 5px 0 #ddd;';
        
        itemDiv.innerHTML = `
            <div style="text-align: left;">
                <div style="font-weight: bold; color: #ff69b4; font-size: 1.2rem;">${item.name}</div>
                <div style="font-size: 0.9rem; color: #666;">${item.description}</div>
            </div>
            <button class="level-select-btn" style="box-shadow: 0 4px 0 #ff69b4; color: #ff69b4; border-color: #ff69b4;" onclick="buyShopItem('${item.id}')">
                ${item.price} 💰
            </button>
        `;
        shopContainer.appendChild(itemDiv);
    });
}

window.buyShopItem = (itemId) => {
    const item = SHOP_ITEMS.find(i => i.id === itemId);
    if (!item) return;

    if (totalGold >= item.price) {
        totalGold -= item.price;
        localStorage.setItem('bokstavspillGold', totalGold);
        updateStatus();
        
        speak(`Wow! Du kjøpte ${item.name}! Så kult! ✨`);
        playSfx('correct');
        
        if (item.type === 'theme') {
            document.body.style.background = 'linear-gradient(45deg, #ff9a9e 0%, #fad0c4 99%, #fad0c4 100%)';
        } else if (item.type === 'visual') {
            const btns = document.querySelectorAll('.letter-btn');
            btns.forEach(b => b.style.border = '4px solid gold');
        }
        else if (item.type === 'boost') {
            doubleStarsRounds += item.value;
            localStorage.setItem('bokstavspillDoubleStars', doubleStarsRounds);
        }
        else if (item.type === 'ability') {
            hasSuperHint = true;
            localStorage.setItem('bokstavspillSuperHint', 'true');
        }
        
        floatingTexts.push(new FloatingText(window.innerWidth / 2, window.innerHeight / 2, `Kjøpt: ${item.name}! 🛍️`, '#ff69b4'));
    } else {
        speak("Å nei! Du har ikke nok gull! Spill litt mer for å tjene mer! 💰");
        playSfx('wrong');
    }
};

