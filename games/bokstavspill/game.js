var totalStars = 0;
var totalGold = 0;
var maxLevelReached = 1;
var unlockedItems = [];
var currentQuest = 0;
var currentLevel = 1;
var streak = 0;
var comboCount = 0;
var doubleStarsActive = false;
var powerupEnergy = 0;
var lastItem = '';
var currentItem = '';
var currentSelectedItem = null;
var roundSolved = false;
var roundStartTime = 0;
var hasHadPerfect = false;
var currentLetterIndex = 0;
var achievements = [];
var gameMode = 'normal';
var challengeScore = 0;
var challengeTimer = null;
var isBonusRound = false;
var bonusRoundTimer = null;
var bossActive = false;
var bossHealth = 0;
var bossMaxHealth = 5;

var levelData = {
    1: {
        name: "Enkel",
        items: {
            'A': [{ name: 'Ape', emoji: '🐒' }, { name: 'Ananas', emoji: '🍍' }, { name: 'Appelsin', emoji: '🍊' }, { name: 'Albatros', emoji: '🐦' }, { name: 'Avis', emoji: '📰' }, { name: 'Aure', emoji: '🐟' }, { name: 'Apotek', emoji: '💊' }, { name: 'Asterix', emoji: '🛡️' }, { name: 'Akvarium', emoji: '🐠' }, { name: 'Alve', emoji: '🧝‍♀️' }, { name: 'Astronaut', emoji: '👩‍🚀' }, { name: 'Anker', emoji: '⚓' }, { name: 'Aksel', emoji: '🚲' }, { name: 'Akkord', emoji: '🎸' }],
            'B': [{ name: 'Bjørn', emoji: '🐻' }, { name: 'Banan', emoji: '🍌' }, { name: 'Bil', emoji: '🚗' }, { name: 'Ball', emoji: '⚽' }, { name: 'Båt', emoji: '⛵' }, { name: 'Bok', emoji: '📖' }, { name: 'Bille', emoji: '🐞' }, { name: 'Bær', emoji: '🍓' }, { name: 'Bursdag', emoji: '🎂' }, { name: 'Buss', emoji: '🚌' }, { name: 'Bikube', emoji: '🐝' }, { name: 'Bølge', emoji: '🌊' }, { name: 'Blyant', emoji: '✏️' }, { name: 'Bilde', emoji: '🖼️' }, { name: 'Blink', emoji: '✨' }, { name: 'Babeltårn', emoji: '🏗️' }],
            'C': [{ name: 'Cirkus', emoji: '🎪' }, { name: 'Cola', emoji: '🥤' }, { name: 'Candy', emoji: '🍬' }, { name: 'Cykel', emoji: '🚲' }, { name: 'Camel', emoji: '🐫' }, { name: 'Cello', emoji: '🎻' }, { name: 'Champagne', emoji: '🍾' }, { name: 'Cactus', emoji: '🌵' }, { name: 'Citron', emoji: '🍋' }, { name: 'Cheddar', emoji: '🧀' }, { name: 'Cyklist', emoji: '🚴' }, { name: 'chips', emoji: '🥔' }],
            'D': [{ name: 'Delfin', emoji: '🐬' }, { name: 'Drage', emoji: '🐉' }, { name: 'Dukke', emoji: '🪆' }, { name: 'Dinosaur', emoji: '🦖' }, { name: 'Dør', emoji: '🚪' }, { name: 'Dykkermaske', emoji: '🤿' }, { name: 'Diamant', emoji: '💎' }, { name: 'Dromedar', emoji: '🐪' }, { name: 'Dugurd', emoji: '🕰️' }, { name: 'Dahlia', emoji: '🌸' }],
            'E': [{ name: 'Elefant', emoji: '🐘' }, { name: 'Eple', emoji: '🍎' }, { name: 'Egg', emoji: '🥚' }, { name: 'Ekorrn', emoji: '🐿️' }, { name: 'Eland', emoji: '🦌' }, { name: 'Emu', emoji: '🐦' }, { name: 'Eksamen', emoji: '📝' }, { name: 'Energi', emoji: '⚡' }, { name: 'Egel', emoji: '🦎' }, { name: 'Eira', emoji: '❄️' }],
            'F': [{ name: 'Fisk', emoji: '🐟' }, { name: 'Fugl', emoji: '🐦' }, { name: 'Frosk', emoji: '🐸' }, { name: 'Fjell', emoji: '🏔️' }, { name: 'Frukt', emoji: '🍐' }, { name: 'Flue', emoji: '🪰' }, { name: 'Flagg', emoji: '🚩' }, { name: 'Farge', emoji: '🎨' }, { name: 'Fløyte', emoji: '🪈' }, { name: 'Fyrstikk', emoji: '🔥' }, { name: 'Fjord', emoji: '🌊' }],
            'G': [{ name: 'Gresskar', emoji: '🎃' }, { name: 'Gule', emoji: '💛' }, { name: 'Gris', emoji: '🐷' }, { name: 'Gave', emoji: '🎁' }, { name: 'Gull', emoji: '💰' }, { name: 'Gress', emoji: '🌿' }, { name: 'Gitar', emoji: '🎸' }, { name: 'Galopp', emoji: '🐎' }, { name: 'Gnome', emoji: '🎅' }],
            'H': [{ name: 'Hund', emoji: '🐶' }, { name: 'Hest', emoji: '🐴' }, { name: 'Hatt', emoji: '🎩' }, { name: 'Hval', emoji: '🐋' }, { name: 'Hjerte', emoji: '❤️' }, { name: 'Hus', emoji: '🏠' }, { name: 'Hanske', emoji: '🧤' }, { name: 'Honeykake', emoji: '🍯' }, { name: 'Hage', emoji: '🏡' }],
            'I': [{ name: 'Igle', emoji: '🐛' }, { name: 'Is', emoji: '🍦' }, { name: 'Isbjørn', emoji: '🐻‍❄️' }, { name: 'Ild', emoji: '🔥' }, { name: 'Ibis', emoji: '🐦' }, { name: 'Insekt', emoji: '🐜' }, { name: 'Idé', emoji: '💡' }, { name: 'Idyll', emoji: '🏞️' }],
            'J': [{ name: 'Jaguar', emoji: '🐆' }, { name: 'Juletre', emoji: '🎄' }, { name: 'Jordbær', emoji: '🍓' }, { name: 'Jernbane', emoji: '🚂' }, { name: 'Jakke', emoji: '🧥' }, { name: 'Jojo', emoji: '🪀' }, { name: 'Jern', emoji: '⛓️' }, { name: 'Julelys', emoji: '💡' }],
            'K': [{ name: 'Katt', emoji: '🐱' }, { name: 'Kake', emoji: '🍰' }, { name: 'Kanin', emoji: '🐰' }, { name: 'Ko', emoji: '🐮' }, { name: 'Kameleon', emoji: '🦎' }, { name: 'Krone', emoji: '👑' }, { name: 'Kopp', emoji: '☕' }, { name: 'Klovn', emoji: '🤡' }],
            'L': [{ name: 'Løve', emoji: '🦁' }, { name: 'Lam', emoji: '🐑' }, { name: 'Lilla', emoji: '💜' }, { name: 'Laks', emoji: '🐟' }, { name: 'Lykke', emoji: '🍀' }, { name: 'Lampe', emoji: '💡' }, { name: 'Lønn', emoji: '🍁' }, { name: 'Liten', emoji: '🐭' }, { name: 'Lys', emoji: '💡' }, { name: 'Lure', emoji: '🦊' }],
            'M': [{ name: 'Mus', emoji: '🐭' }, { name: 'Melon', emoji: '🍈' }, { name: 'Måne', emoji: '🌙' }, { name: 'Maur', emoji: '🐜' }, { name: 'Mat', emoji: '🍱' }, { name: 'Moped', emoji: '🛵' }, { name: 'Mango', emoji: '🥭' }, { name: 'Måke', emoji: '🐦' }],
            'N': [{ name: 'Neshorn', emoji: '🦏' }, { name: 'Nisse', emoji: '🎅' }, { name: 'Nøtt', emoji: '🥜' }, { name: 'Nautilus', emoji: '🐚' }, { name: 'Nøkkel', emoji: '🔑' }, { name: 'Nese', emoji: '👃' }, { name: 'Nål', emoji: '🪡' }, { name: 'Natt', emoji: '🌙' }, { name: 'Natur', emoji: '🌲' }],
            'O': [{ name: 'Oter', emoji: '🦦' }, { name: 'Ost', emoji: '🧀' }, { name: 'Oransje', emoji: '🟠' }, { name: 'Orm', emoji: '🐍' }, { name: 'Oks', emoji: '🐂' }, { name: 'Onkel', emoji: '👨' }, { name: 'Okse', emoji: '🐂' }, { name: 'Oppgave', emoji: '📝' }, { name: 'Overraskelse', emoji: '🎁' }],
            'P': [{ name: 'Panda', emoji: '🐼' }, { name: 'Pære', emoji: '🍐' }, { name: 'Papegøye', emoji: '🦜' }, { name: 'Pingvin', emoji: '🐧' }, { name: 'Pike', emoji: '👧' }, { name: 'Pil', emoji: '🏹' }, { name: 'Pizza', emoji: '🍕' }, { name: 'Pels', emoji: '🧥' }, { name: 'Puss', emoji: '🧼' }],
            'R': [{ name: 'Rødrev', emoji: '🦊' }, { name: 'Robot', emoji: '🤖' }, { name: 'Regnbue', emoji: '🌈' }, { name: 'Rake', emoji: '🧹' }, { name: 'Reker', emoji: '🦐' }, { name: 'Rute', emoji: '🏁' }, { name: 'Radio', emoji: '📻' }, { name: 'Rose', emoji: '🌹' }, { name: 'Ring', emoji: '💍' }],
            'S': [{ name: 'Sel', emoji: '🦭' }, { name: 'Sol', emoji: '☀️' }, { name: 'Slange', emoji: '🐍' }, { name: 'Snegle', emoji: '🐌' }, { name: 'Svane', emoji: '🦢' }, { name: 'Sykkel', emoji: '🚲' }, { name: 'Seng', emoji: '🛏️' }, { name: 'Sugerør', emoji: '🥤' }, { name: 'Sjiraff', emoji: '🦒' }],
            'T': [{ name: 'Tiger', emoji: '🐯' }, { name: 'Tog', emoji: '🚂' }, { name: 'Traktor', emoji: '🚜' }, { name: 'Turteldue', emoji: '🕊️' }, { name: 'Tann', emoji: '🦷' }, { name: 'Telt', emoji: '⛺' }, { name: 'Tromme', emoji: '🥁' }, { name: 'Tallerken', emoji: '🍽️' }, { name: 'Tåke', emoji: '🌫️' }],
            'U': [{ name: 'Ugle', emoji: '🦉' }, { name: 'Ur', emoji: '⌚' }, { name: 'Underbukse', emoji: '🩲' }, { name: 'Ulv', emoji: '🐺' }, { name: 'Ull', emoji: '🧶' }, { name: 'Utgang', emoji: '🚪' }, { name: 'UFO', emoji: '🛸' }, { name: 'Utrolig', emoji: '🤩' }, { name: 'Utforske', emoji: '🗺️' }],
            'V': [{ name: 'Vannlilje', emoji: '🪷' }, { name: 'Vaffel', emoji: '🧇' }, { name: 'Vinter', emoji: '❄️' }, { name: 'Vann', emoji: '💧' }, { name: 'Vogn', emoji: '🛒' }, { name: 'Vind', emoji: '💨' }, { name: 'Vampyr', emoji: '🧛' }, { name: 'Vår', emoji: '🌱' }, { name: 'Venn', emoji: '👫' }],
            'Y': [{ name: 'Yak', emoji: '🐂' }, { name: 'Ytterdør', emoji: '🚪' }, { name: 'Yoyo', emoji: '🪀' }, { name: 'Yoghurt', emoji: '🍦' }, { name: 'Ymse', emoji: '🌀' }, { name: 'Ynde', emoji: '🦢' }],
            'Z': [{ name: 'Zebra', emoji: '🦓' }, { name: 'Zipp', emoji: '🤐' }, { name: 'Zulu', emoji: '🇿🇼' }, { name: 'Zink', emoji: '⚙️' }, { name: 'Zen', emoji: '🧘' }, { name: 'Zoom', emoji: '🔍' }, { name: 'Zink-plate', emoji: '⬜' }],
            'W': [{ name: 'Waffle', emoji: '🧇' }, { name: 'Web', emoji: '🕸️' }, { name: 'Wifi', emoji: '📶' }, { name: 'Walkman', emoji: '🎧' }, { name: 'Watt', emoji: '💡' }, { name: 'Weekend', emoji: '🏖️' }],
            'X': [{ name: 'Xylofon', emoji: '🎹' }, { name: 'X-ray', emoji: '🩻' }, { name: 'Xenia', emoji: '👩' }, { name: 'Xenon', emoji: '💡' }, { name: 'Xylitol', emoji: '🍬' }, { name: 'Xylograf', emoji: '✒️' }, { name: 'Xenops', emoji: '🐦' }],
            'Q': [{ name: 'Quiz', emoji: '❓' }, { name: 'Quiche', emoji: '🥧' }, { name: 'Qatar', emoji: '🇶🇦' }, { name: 'Quinoa', emoji: '🌾' }, { name: 'Quark', emoji: '🧀' }, { name: 'Quartz', emoji: '💎' }, { name: 'Quasar', emoji: '🌌' }, { name: 'Quetzal', emoji: '🐦' }],
            'Æ': [{ name: 'Ærfugl', emoji: '🦆' }, { name: 'Ætt', emoji: '🌳' }, { name: 'Æra', emoji: '⏳' }, { name: 'Ærlig', emoji: '😇' }, { name: 'Æstetikk', emoji: '🎨' }],
            'Ø': [{ name: 'Ørn', emoji: '🦅' }, { name: 'Øks', emoji: '🪓' }, { name: 'Øye', emoji: '👁️' }, { name: 'Øre', emoji: '👂' }, { name: 'Østers', emoji: '🦪' }, { name: 'Øyenvippe', emoji: '👁️' }, { name: 'Økonomi', emoji: '📈' }, { name: 'Ønsket', emoji: '🌠' }],
            'Å': [{ name: 'Ål', emoji: '🐍' }, { name: 'Åker', emoji: '🌾' }, { name: 'Århundre', emoji: '⏳' }, { name: 'Åpen', emoji: '🔓' }, { name: 'Åsna', emoji: '🐴' }, { name: 'Åstad', emoji: '📍' }, { name: 'Åre', emoji: '🚣' }, { name: 'Årstid', emoji: '🍂' }],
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
            'Br': [{ name: 'Brød', emoji: '🍞', audioHint: 'lyden i starten av brød' }, { name: 'Brosme', emoji: '🐟', audioHint: 'lyden i starten av brosme' }, { name: 'Brannbil', emoji: '🚒', audioHint: 'lyden i starten av brannbil' }],
            'Dr': [{ name: 'Drage', emoji: '🐉', audioHint: 'lyden i starten av drage' }, { name: 'Drøm', emoji: '💤', audioHint: 'lyden i starten av drøm' }, { name: 'Drue', emoji: '🍇', audioHint: 'lyden i starten av drue' }],
            'Kr': [{ name: 'Krone', emoji: '👑', audioHint: 'lyden i starten av krone' }, { name: 'Krake', emoji: '🐙', audioHint: 'lyden i starten av krake' }, { name: 'Krukke', emoji: '🏺', audioHint: 'lyden i starten av krukke' }],
            'Vr': [{ name: 'Vridning', emoji: '🌀', audioHint: 'lyden i starten av vridning' }, { name: 'Vrang', emoji: '🙃', audioHint: 'lyden i starten av vrang' }],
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
        },
    },
};
    
const ellieFeedback = {
    correct: [
        "Helt riktig! Du er en stjerne! ⭐", "Wow! For en fantastisk innsats! 🌈", "Heia! Du knuser dette! 🚀",
        "Riktig! Ellie er så stolt av deg! 💖", "Kjempebra! Du er superflink! ✨", "Ja! Du traff blink! 🎯",
        "Utrolig! Du er en ekte bokstav-mester! 📚", "Helt perfekt! Du er helt rå! 🌟", "Super! Du får en virtuell klem! 🤗",
        "Fantastisk! Du er ustopperlig! ⚡", "Ja ja ja! Du er en ekte proff! 🎓", "Helt magisk! Du stråler! ✨",
        "Oi! Se på deg! En ekte bokstav-helt! 🦸‍♀️", "Sukkertopp! Det var helt riktig! 🍭", "Du er så flink at jeg nesten hopper av glede! 🐰",
        "Oi, for en match! 🎈", "Du er en bokstav-magiker! 🪄", "Helt perfekt! 🍬", "Wow, du ser alt! 🔍",
        "Riktig! 🎉", "Kjempebra! ✨", "Helt riktig! 🌟", "Du er superflink! 🦄", "Ja, det var den! 🌸", 
        "Fantastisk! 🚀", "Du knuser dette! 💎", "Helt topp! 🌈"
    ],
    wrong: [
        "Nesten! Prøv en gang til, du klarer det! 💪", "Ikke helt, men du er på god vei! ✨", "Ups! Prøv igjen, jeg heier på deg! 🌸",
        "Liten bommert, men vi prøver bare igjen! 🎈", "Helt greit! Prøv en annen bokstav! 🌈", "Ingen fare! Vi lærer sammen! 🦄",
        "Nesten der! Prøv en gang til! 🍭", "Ikke tenk på det! Du er fortsatt super! 💖", "Prøv en gang til, jeg vet du kan! 🌟",
        "Bare en liten glipp! Du fikser det nå! 🚀", "Ikke gi opp, du klarer det! 💖", "Litt til, så er du der! 🎈", "Hoppsann! Prøv en annen! 🍭",
        "Nesten! Prøv igjen! 🌸", "Ikke helt, men du er nær! ✨", "Prøv en gang til! 🌈", "Oisann! Prøv igjen! 🦄", "Helt innpå! 🌟"
    ],
    perfect: [
        "PERFEKT! ✨", "Lynraskt! ⚡", "Utrolig timing! 🌟", "Du er en lyn-lærer! 🚀"
    ],
    levelUp: [
        "Wow! Du er superflink! Nå går vi opp et nivå! 🌈", "Utrolig! Du klatrer i nivåene! 🚀", "Nye utfordringer venter! ✨"
    ]
};

function setupLuckySpin() {
    const spinBtn = document.getElementById('lucky-spin-btn');
    const spinOverlay = document.getElementById('lucky-spin-overlay');
    const closeSpinBtn = document.getElementById('close-lucky-spin-btn');
    const executeSpinBtn = document.getElementById('spin-btn');
    const canvas = document.getElementById('wheel-canvas');
    const ctx = canvas.getContext('2d');
    const wheelContainer = document.getElementById('wheel-container');

    if (!spinBtn) return;
    spinBtn.onclick = () => {
        spinOverlay.style.display = 'flex';
        drawWheel(ctx);
    };

    if (closeSpinBtn) {
        closeSpinBtn.onclick = () => spinOverlay.style.display = 'none';
    }

    if (executeSpinBtn) {
        executeSpinBtn.onclick = () => {
            executeSpinBtn.disabled = true;
            const randomDeg = Math.floor(Math.random() * 360) + 3600; // 10 full spins + random
            wheelContainer.style.transform = `rotate(${randomDeg}deg)`;

            setTimeout(() => {
                executeSpinBtn.disabled = false;
                const actualDeg = randomDeg % 360;
                const prizeIndex = Math.floor((360 - actualDeg) / 60) % 6;
                const prizes = [
                    { name: '100 Gull', reward: () => { totalGold += 100; } },
                    { name: '50 Stjerner', reward: () => { totalStars += 50; } },
                    { name: 'En Gratis Powerup', reward: () => { powerupEnergy = 100; } },
                    { name: '200 Gull', reward: () => { totalGold += 200; } },
                    { name: '100 Stjerner', reward: () => { totalStars += 100; } },
                    { name: 'Lykke-gave!', reward: () => { totalGold += 500; totalStars += 200; } },
                ];
                const prize = prizes[prizeIndex];
                speak(`Du vant ${prize.name}! Hurra! 🎡`);
                prize.reward();
                updateStatus();
                createConfetti();
                celebrate(`VANT ${prize.name}! ✨`);
            }, 4000);
        };
    }
}

function drawWheel(ctx) {
    const prizes = ['💰', '⭐', '✨', '💰💰', '⭐⭐', '🎁'];
    const colors = ['#ffeb3b', '#ff69b4', '#b2e2f2', '#ffeb3b', '#ff69b4', '#b2e2f2'];
    const centerX = 150, centerY = 150, radius = 140;

    ctx.clearRect(0, 0, 300, 300);
    for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, (i * 60 * Math.PI) / 180, ((i + 1) * 60 * Math.PI) / 180);
        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.stroke();
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(((i * 60 + 30) * Math.PI) / 180);
        ctx.font = '30px Arial';
        ctx.fillText(prizes[i], 70, 10);
        ctx.restore();
    }
}


// --- Feedback and Shop ---


const SHOP_ITEMS = [
   { id: 'theme_pink', name: 'Rosa Drøm 🌸', cost: 100, type: 'theme', value: '#ffcce6' },
   { id: 'theme_blue', name: 'Blå Magi 💧', cost: 100, type: 'theme', value: '#cceeff' },
   { id: 'theme_green', name: 'Grønn Natur 🌿', cost: 100, type: 'theme', value: '#ccffcc' },
   { id: 'theme_purple', name: 'Lilla Eventyr 🔮', cost: 150, type: 'theme', value: '#e6ccff' },
   { id: 'theme_orange', name: 'Appelsin Glede 🍊', cost: 150, type: 'theme', value: '#ffe6cc' },
   { id: 'theme_gold', name: 'Gull-glans ✨', cost: 500, type: 'theme', value: '#fff4bc' },
   { id: 'theme_rainbow', name: 'Regnbue-drøm 🌈', cost: 800, type: 'theme', value: 'linear-gradient(45deg, #ff9a9e, #fad0c4, #fbc2eb, #a18cd1)' },
   { id: 'theme_night', name: 'Stjernenatt 🌌', cost: 800, type: 'theme', value: 'linear-gradient(135deg, #2c3e50, #4ca1af)' },
   { id: 'theme_sunset', name: 'Solnedgang 🌅', cost: 800, type: 'theme', value: 'linear-gradient(to right, #ff5f6d, #ffc371)' },
   { id: 'theme_ocean', name: 'Hav-dybde 🌊', cost: 800, type: 'theme', value: 'linear-gradient(to bottom, #1e3c72, #2a5298)' },
   { id: 'theme_forest', name: 'Magi-skog 🌲', cost: 800, type: 'theme', value: 'linear-gradient(to bottom, #134e5e, #71b280)' },
   { id: 'theme_candy', name: 'Sukkerspinn 🍭', cost: 1000, type: 'theme', value: 'linear-gradient(45deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)' },
   { id: 'theme_cosmic', name: 'Kosmisk Godteri 🍬', cost: 1200, type: 'theme', value: 'linear-gradient(to right, #ff9a9e, #fecfef, #a18cd1)' },
   { id: 'theme_moonlight', name: 'Mystisk Måneskinn 🌙', cost: 1200, type: 'theme', value: 'linear-gradient(to bottom, #0f2027, #203a43, #2c5364)' },
   { id: 'theme_sunny', name: 'Solsiden ☀️', cost: 1200, type: 'theme', value: 'linear-gradient(to top, #fdfcfb 0%, #e2d1c3 100%)' },
   { id: 'crown_sticker', name: 'Krone-klistremerke 👑', cost: 200, type: 'sticker', value: '👑' },
   { id: 'unicorn_sticker', name: 'Enhjørning-merke 🦄', cost: 250, type: 'sticker', value: '🦄' },
   { id: 'star_sticker', name: 'Superstjerne-merke ⭐', cost: 250, type: 'sticker', value: '⭐' },
   { id: 'heart_sticker', name: 'Kjærlighets-merke ❤️', cost: 250, type: 'sticker', value: '❤️' },
   { id: 'dragon_sticker', name: 'Drage-merke 🐉', cost: 300, type: 'sticker', value: '🐉' },
   { id: 'rocket_sticker', name: 'Rakett-merke 🚀', cost: 300, type: 'sticker', value: '🚀' },
   { id: 'butterfly_sticker', name: 'Sommerfugl-merke 🦋', cost: 200, type: 'sticker', value: '🦋' },
   { id: 'rainbow_sticker', name: 'Regnbue-merke 🌈', cost: 300, type: 'sticker', value: '🌈' },
   { id: 'diamond_sticker', name: 'Diamant-merke 💎', cost: 500, type: 'sticker', value: '💎' },
   { id: 'magic_wand_sticker', name: 'Tryllestav-merke 🪄', cost: 400, type: 'sticker', value: '🪄' },
];

// --- DOM Elements ---
const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');
const letterGrid = document.getElementById('letter-grid');
const resultDiv = document.getElementById('result');
const nameDiv = document.getElementById('animal-name');
const levelText = document.getElementById('level-text');
const streakText = document.getElementById('streak-text');
const starsText = document.getElementById('stars-text');
const goldText = document.getElementById('gold-text');
const levelUpBanner = document.getElementById('level-up-banner');
const progressBar = document.getElementById('progress-bar');
const galleryBtn = document.getElementById('gallery-btn');
const explorerBtn = document.getElementById('explorer-btn');
const shopBtn = document.getElementById('shop-btn');
const collectionOverlay = document.getElementById('collection-overlay');
const collectionDiv = document.getElementById('collection');
const explorerOverlay = document.getElementById('explorer-overlay');
const zenModeCheckbox = document.getElementById('zen-mode');
const hintBtn = document.getElementById('hint-btn');
const shopOverlay = document.getElementById('shop-overlay');
const shopContainer = document.getElementById('shop-container');
const closeShopBtn = document.getElementById('close-shop-btn');
const challengeBtn = document.getElementById('challenge-btn');
const challengeEndScreen = document.getElementById('challenge-end-screen');
const challengeScoreText = document.getElementById('challenge-score');
const challengeBestText = document.getElementById('challenge-best');
const challengeRestartBtn = document.getElementById('challenge-restart-btn');
const timerDisplay = document.getElementById('timer-display');
const highScoreDisplay = document.getElementById('high-score-display');

// --- Initialization ---
function initGame() {
    totalStars = parseInt(localStorage.getItem('bokstavspillStars')) || 0;
    totalGold = parseInt(localStorage.getItem('bokstavspillGold')) || 0;
    maxLevelReached = parseInt(localStorage.getItem('bokstavspillMaxLevel')) || 1;
    const boughtStickers = JSON.parse(localStorage.getItem('bokstavspillStickers')) || [];
    currentQuest = parseInt(localStorage.getItem('bokstavspillQuest')) || 0;
    unlockedItems = JSON.parse(localStorage.getItem('bokstavspillUnlocked')) || [];
    
    const savedTheme = localStorage.getItem('bokstavspillTheme');
    if (savedTheme) {
        document.body.style.background = savedTheme;
    }
    
    updateStatus();
    
    // Restore bought stickers
    const badgesContainer = document.getElementById('badges-container');
    if (badgesContainer) {
        boughtStickers.forEach(stickerValue => {
            const badge = document.createElement('div');
            badge.className = 'badge';
            badge.innerText = stickerValue;
            badgesContainer.appendChild(badge);
        });
    }

    const savedAchievements = JSON.parse(localStorage.getItem('bokstavspillAchievements')) || [];
    achievements = savedAchievements;

    if (typeof updateQuest === 'function') updateQuest();
    updateGallery();
    
    checkDailyReward();
    setupDailyReward();
    setupLuckySpin();
    
    const best = localStorage.getItem('bokstavspillBest') || 0;
    const highScoreDisp = document.getElementById('high-score-display');
    if (highScoreDisp) {
        highScoreDisp.innerText = `Beste utfordring: ${best} 🔥`;
    }
    createBackgroundBubbles();
}

function updateGallery() {
    if (!collectionDiv) return;
    collectionDiv.innerHTML = '';
    const allItems = [];
    Object.values(levelData).forEach(lvl => {
        Object.entries(lvl.items).forEach(([key, val]) => {
            allItems.push({ key, ...val[0] });
        });
    });

    allItems.forEach(item => {
        const span = document.createElement('span');
        span.className = 'collection-item' + (unlockedItems.includes(item.key) ? ' unlocked' : '');
        span.innerText = item.emoji;
        span.title = item.name;
        collectionDiv.appendChild(span);
    });
}

function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'no-NO';
    utterance.rate = 0.8;
    utterance.pitch = 1.2; 
    window.speechSynthesis.speak(utterance);
    updateEllieSpeech(text);
}

function speakPrompt() {
    const data = currentSelectedItem;
    let promptText = "";
    let itemText = (currentLevel === 2 && data) ? data.audioHint : (data ? data.name : currentItem);

    if (currentLevel === 1) {
        promptText = "Hvilken bokstav starter dette ordet med?";
    } else if (currentLevel === 2) {
        promptText = "Hvilken lyd er dette?";
    } else if (currentLevel === 3) {
        promptText = "Hvilket ord er dette?";
    } else {
        promptText = "Hvilken lyd eller bokstav er dette?";
    }

    if (currentLevel === 3) {
        speak(`Se på bildet! ${promptText}`);
    } else {
        speak(`${itemText}. ${promptText}`);
    }
}

function nextRound() {
    const pool = levelData[currentLevel].items;
    const keys = Object.keys(pool);

    let newItem;
    const mistakes = JSON.parse(localStorage.getItem('bokstavspillMistakes')) || {};
    const levelMistakes = mistakes[currentLevel] || [];

    if ((isReviewMode || (levelMistakes.length > 0 && Math.random() < 0.3)) && levelMistakes.length > 0) {
        newItem = levelMistakes[Math.floor(Math.random() * levelMistakes.length)];
    } else {
        newItem = keys[Math.floor(Math.random() * keys.length)];
        if (newItem === lastItem && keys.length > 1) {
            do {
                newItem = keys[Math.floor(Math.random() * keys.length)];
            } while (newItem === lastItem);
        }
    }

    setupRound(newItem);
}

function setupRound(itemKey) {
    resultDiv.innerText = '';
    nameDiv.innerText = '';
    roundSolved = false;
    letterGrid.innerHTML = '';

    const pool = levelData[currentLevel].items;
    const keys = Object.keys(pool);
    
    currentItem = itemKey;
    const items = pool[currentItem];
    currentSelectedItem = items ? items[Math.floor(Math.random() * items.length)] : null;
    
    currentLetterIndex = 0;

    if (currentLevel === 3 && currentSelectedItem) {
        // Use a placeholder for spelling: e.g., "S _ _"
        let placeholders = "";
        for (let i = 0; i < currentItem.length; i++) {
            placeholders += "_ ";
        }
        resultDiv.innerText = `${currentSelectedItem.emoji} ${placeholders}`;
    }
    lastItem = currentItem;
    
    let options = [currentItem];
    if (currentLevel === 3) {
        // For Level 3, options are individual letters of the word + some random ones
        options = currentItem.split('');
        const allLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ";
        while (options.length < 8) {
            let randomL = allLetters[Math.floor(Math.random() * allLetters.length)];
            if (!options.includes(randomL)) options.push(randomL);
        }
    } else {
        while(options.length < Math.min(3, keys.length)) {
            let randomK = keys[Math.floor(Math.random() * keys.length)];
            if(!options.includes(randomK)) options.push(randomK);
        }
    }
    
    options.sort(() => Math.random() - 0.5);

    options.forEach(k => {
        const btn = document.createElement('button');
        btn.className = 'letter-btn';
        btn.innerText = k;
        btn.onclick = (e) => checkAnswer(k, btn, e);
        letterGrid.appendChild(btn);
    });

    roundStartTime = Date.now();
    setTimeout(speakPrompt, 500);
}

function checkAnswer(letter, btn, event) {
    if (roundSolved) return;
 
    if (currentLevel === 3) {
        if (letter === currentItem[currentLetterIndex]) {
            currentLetterIndex++;
            // Update progress in resultDiv
            let progress = "";
            for (let i = 0; i < currentItem.length; i++) {
                progress += (i < currentLetterIndex) ? currentItem[i] + " " : "_ ";
            }
            resultDiv.innerText = `${currentSelectedItem.emoji} ${progress}`;
            
            if (currentLetterIndex === currentItem.length) {
                letter = currentItem; // Treat as correct for the rest of the logic
            } else {
                return; // Not yet fully solved
            }
        } else {
            letter = 'WRONG'; // Force wrong path
        }
    }
 
    if(letter === currentItem) {
        roundSolved = true;
        btn.classList.add('correct');
        streak++;

        if (bossActive) {
            bossHealth--;
            updateBossUI();
            if (bossHealth <= 0) defeatBoss();
        }

        comboCount++;
        if (comboCount >= 3) {
            const comboText = new FloatingText(window.innerWidth / 2, window.innerHeight / 2, `COMBO x${comboCount}! 🚀`, '#ff69b4');
            totalStars += comboCount * 2;
        }

        if (doubleStarsActive) {
            totalStars += (comboCount * 2);
        }

        if (streak > 0 && streak % 10 === 0 && !isBonusRound && gameMode === 'normal') {
            startBonusRound();
        }
        
        if (streak > 0 && streak % 25 === 0 && !bossActive && gameMode === 'normal') {
            startBossFight();
        }

        const responseTime = Date.now() - roundStartTime;
        if (responseTime < 1500 && gameMode === 'normal') {
            const perfText = ellieFeedback.perfect[Math.floor(Math.random() * ellieFeedback.perfect.length)];
            const perf = new FloatingText(window.innerWidth / 2, window.innerHeight / 2, perfText, '#ffeb3b');
            hasHadPerfect = true;
            localStorage.setItem('bokstavspillHasHadPerfect', hasHadPerfect);
            totalStars += doubleStarsActive ? 10 : 5;
        }

        let baseStars = isBonusRound ? 20 : 10;
        totalStars += doubleStarsActive ? baseStars * 2 : baseStars;
        
        // Increase powerup energy
        powerupEnergy = Math.min(100, powerupEnergy + 15);

    const item = currentSelectedItem;
    if (item) {
        resultDiv.innerText = item.emoji;
        resultDiv.classList.add('pop-in');
    }
    resultDiv.style.transform = 'scale(1.5)';
    setTimeout(() => resultDiv.style.transform = 'scale(1)', 200);

    if (item) {
        if (currentLevel === 3) {
            nameDiv.innerText = `Riktig! Det er ${item.name}!`;
        } else {
            nameDiv.innerText = `${currentItem} er for ${item.name}!`;
        }
    } else {
        nameDiv.innerText = '';
    }
        
        if (!unlockedItems.includes(currentItem)) {
            unlockedItems.push(currentItem);
            localStorage.setItem('bokstavspillUnlocked', JSON.stringify(unlockedItems));
        }

        const cheer = ellieFeedback.correct[Math.floor(Math.random() * ellieFeedback.correct.length)];
        let fullResponse = `${cheer} ${currentItem}`;
        if (item) {
            fullResponse = currentLevel === 3 
                ? `${cheer} Det er ${item.name}!` 
                : `${cheer} ${currentItem} er for ${item.name}`;
        }
        speak(fullResponse);
        playSfx('correct');
        createSparkle(event.clientX, event.clientY);
        
        if (typeof updateQuest === 'function') updateQuest();
        updateStatus();
        
        if(gameMode === 'challenge') {
            challengeScore++;
        }

        checkAchievements();

        if (streak >= 10) {
            document.getElementById('game-container').classList.add('fever-mode');
        } else {
            document.getElementById('game-container').classList.remove('fever-mode');
        }

        if(streak >= 5 && currentLevel < 3 && gameMode === 'normal') {
            levelUp();
        }

        setTimeout(() => {
            resultDiv.classList.remove('pop-in');
            nextRound();
        }, 3000);
    } else {
        btn.classList.add('wrong');
    if (zenModeCheckbox && zenModeCheckbox.checked) {
        // Zen mode: no streak penalty, no game over in challenge
        streak = Math.max(0, streak - 1);
        
        // Track mistake
        const mistakes = JSON.parse(localStorage.getItem('bokstavspillMistakes')) || {};
        if (!mistakes[currentLevel]) mistakes[currentLevel] = [];
        if (!mistakes[currentLevel].includes(currentItem)) mistakes[currentLevel].push(currentItem);
        localStorage.setItem('bokstavspillMistakes', JSON.stringify(mistakes));

        comboCount = 0;
        document.getElementById('game-container').classList.remove('fever-mode');
        powerupEnergy = Math.max(0, powerupEnergy - 5);
        playSfx('wrong');
        updateStatus();
        const oops = ellieFeedback.wrong[Math.floor(Math.random() * ellieFeedback.wrong.length)];
        speak(oops);
        
        const container = document.getElementById('game-container');
        container.classList.add('shake');
        setTimeout(() => container.classList.remove('shake'), 500);

        if(gameMode === 'challenge') {
            // In Zen mode, maybe just a small time penalty instead of endChallenge?
            // For now, let's keep it simple and just NOT end the challenge.
        }
        if (bossActive) {
            bossHealth = Math.min(bossMaxHealth, bossHealth + 1);
            updateBossUI();
        }
        setTimeout(() => btn.classList.remove('wrong'), 500);
    } else {
        if (isBonusRound) endBonusRound();
        streak = 0;
        comboCount = 0;
        
        // Track mistake
        const mistakes = JSON.parse(localStorage.getItem('bokstavspillMistakes')) || {};
        if (!mistakes[currentLevel]) mistakes[currentLevel] = [];
        if (!mistakes[currentLevel].includes(currentItem)) mistakes[currentLevel].push(currentItem);
        localStorage.setItem('bokstavspillMistakes', JSON.stringify(mistakes));

        document.getElementById('game-container').classList.remove('fever-mode');
        powerupEnergy = Math.max(0, powerupEnergy - 10);
        playSfx('wrong');
        updateStatus();
        const oops = ellieFeedback.wrong[Math.floor(Math.random() * ellieFeedback.wrong.length)];
        speak(oops);

        const container = document.getElementById('game-container');
        container.classList.add('shake');
        setTimeout(() => container.classList.remove('shake'), 500);

        if(gameMode === 'challenge') {
            endChallenge();
        }
        if (bossActive) {
            bossHealth = Math.min(bossMaxHealth, bossHealth + 1);
            updateBossUI();
        }
        setTimeout(() => btn.classList.remove('wrong'), 500);
    }
    }
}

function updateStatus() {
    if (levelText) levelText.innerText = `Nivå: ${currentLevel} (${levelData[currentLevel].name})`;
    if (streakText) streakText.innerText = `Streak: ${streak} 🔥`;
    if (starsText) starsText.innerText = `Stjerner: ${totalStars} ⭐`;
    if (goldText) goldText.innerText = `Gull: ${totalGold} 💰`;
    
    updatePowerups();
    const powerupFill = document.getElementById('powerup-fill');
    const powerupBtn = document.getElementById('powerup-btn');
    if (powerupFill) powerupFill.style.width = `${powerupEnergy}%`;
    if (powerupBtn) powerupBtn.disabled = powerupEnergy < 100;

    localStorage.setItem('bokstavspillStars', totalStars);
    localStorage.setItem('bokstavspillGold', totalGold);
}

function updateEllieSpeech(text) {
    const speech = document.getElementById('ellie-speech');
    if (speech) {
        speech.innerText = text;
        speech.style.animation = 'none';
        speech.offsetHeight; // trigger reflow
        speech.style.animation = 'bubble-pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        speech.classList.remove('hidden');
        setTimeout(() => {
            speech.classList.add('hidden');
        }, 3000);
    }
}

function levelUp() {
    if (currentLevel >= 3) {
        celebrate("Du er en ekte mester! 🏆");
        maxLevelReached = Math.max(maxLevelReached, currentLevel);
        localStorage.setItem('bokstavspillMaxLevel', maxLevelReached);
        return;
    }
    currentLevel++;
    streak = 0;
    levelUpBanner.style.display = 'block';
    const levelUpText = ellieFeedback.levelUp[Math.floor(Math.random() * ellieFeedback.levelUp.length)];
    speak(levelUpText);
    
    celebrate(`Nivå ${currentLevel} nådd! 🎉`);

    maxLevelReached = Math.max(maxLevelReached, currentLevel);
    localStorage.setItem('bokstavspillMaxLevel', maxLevelReached);

    // Removed nextRound() call from here to avoid double-calling with checkAnswer's timeout
    setTimeout(() => {
        levelUpBanner.style.display = 'none';
    }, 3000);
}

function openGallery() {
    updateGallery();
    collectionOverlay.style.display = 'flex';
}

function openExplorer() {
    const explorerGrid = document.getElementById('explorer-grid');
    if (!explorerGrid) return;
    explorerGrid.innerHTML = '';
    
    Object.values(levelData).forEach(lvl => {
        Object.entries(lvl.items).forEach(([key, val]) => {
            const btn = document.createElement('button');
            btn.className = 'explorer-item-btn';
            btn.innerText = key;
            btn.onclick = () => {
                // Find the level this item belongs to
                for (let lvlNum in levelData) {
                    if (levelData[lvlNum].items[key]) {
                        currentLevel = parseInt(lvlNum);
                        break;
                    }
                }
                setupRound(key);
            };
            explorerGrid.appendChild(btn);
        });
    });
    explorerOverlay.style.display = 'flex';
}

if (startBtn) {
    startBtn.onclick = () => {
        showLevelScreen();
    };
}

function showLevelScreen() {
    startScreen.style.display = 'none';
    const levelScreen = document.getElementById('level-screen');
    const levelButtons = document.getElementById('level-buttons');
    
    levelScreen.style.display = 'flex';
    levelButtons.innerHTML = '';
    
    Object.keys(levelData).forEach(lvlNum => {
        const lvl = parseInt(lvlNum);
        const btn = document.createElement('button');
        btn.className = 'level-select-btn';
        btn.innerText = `Nivå ${lvl}: ${levelData[lvl].name} ${lvl <= maxLevelReached ? '✅' : '🔒'}`;
        btn.disabled = lvl > maxLevelReached;
        btn.onclick = () => {
            currentLevel = lvl;
            levelScreen.style.display = 'none';
            updateStatus();
            nextRound();
        };
        levelButtons.appendChild(btn);
    });
}

if (document.getElementById('back-to-start')) {
    document.getElementById('back-to-start').onclick = () => {
        document.getElementById('level-screen').style.display = 'none';
        startScreen.style.display = 'flex';
    };
}

if (challengeBtn) {
    challengeBtn.onclick = startChallenge;
}

if (shopBtn) {
    shopBtn.onclick = openShop;
}

if (closeShopBtn) {
    closeShopBtn.onclick = () => shopOverlay.style.display = 'none';
}

if (hintBtn) {
    hintBtn.onclick = showHint;
}

if (document.getElementById('achievements-btn')) {
    document.getElementById('achievements-btn').onclick = openAchievements;
}

if (document.getElementById('close-achievements-btn')) {
    document.getElementById('close-achievements-btn').onclick = () => {
        document.getElementById('achievements-overlay').style.display = 'none';
    };
}

if (challengeRestartBtn) {
    challengeRestartBtn.onclick = () => {
        challengeEndScreen.style.display = 'none';
        startChallenge();
    };
}

if (document.querySelector('.repeat-btn')) {
    document.querySelector('.repeat-btn').onclick = speakPrompt;
}

if (document.getElementById('home-btn')) {
    document.getElementById('home-btn').onclick = () => {
        startScreen.style.display = 'flex';
        timerDisplay.style.display = 'none';
    };
}

const powerupBtn = document.getElementById('powerup-btn');
if (powerupBtn) {
    powerupBtn.onclick = () => {
        if (powerupEnergy < 100) return;
        
        powerupEnergy = 0;
        updateStatus();
        
        // Special case for double stars if they want to use this btn for that too? 
        // No, they have a separate double-stars-btn.
        // Let's implement the double stars button separately.
        
        // Remove a wrong option
        const buttons = Array.from(document.querySelectorAll('.letter-btn'));
        const wrongButtons = buttons.filter(btn => btn.innerText !== currentItem);
        
        if (wrongButtons.length > 0) {
            const btnToRemove = wrongButtons[Math.floor(Math.random() * wrongButtons.length)];
            btnToRemove.style.opacity = '0.3';
            btnToRemove.disabled = true;
            btnToRemove.style.pointerEvents = 'none';
            
            speak('Magisk hjelp! Jeg fjerner en feil bokstav!');
            playSfx('correct');
            createSparkle(window.innerWidth / 2, window.innerHeight / 2);
        }
    };
}

const dStarsBtn = document.getElementById('double-stars-btn');
if (dStarsBtn) {
    dStarsBtn.onclick = () => {
        if (powerupEnergy < 50) return;
        
        powerupEnergy -= 50;
        doubleStarsActive = true;
        updateStatus();
        
        speak('Dobbelte stjerner aktivert! Kjør på!');
        playSfx('levelup');
        
        setTimeout(() => {
            doubleStarsActive = false;
            updateStatus();
            speak('Dobbelstjerne-bonusen er over.');
        }, 15000);
    };
}

function openAchievements() {
    const grid = document.getElementById('achievements-grid');
    if (!grid) return;
    grid.innerHTML = '';
    
    const allPossibleAchievements = [
        { id: 'first_star', text: 'Første stjerne! ⭐', icon: '🌟', check: () => totalStars >= 1 },
        { id: 'streak_5', text: 'Streak på 5! 🔥', icon: '🔥', check: () => streak >= 5 },
        { id: 'streak_20', text: 'Sprinting Scholar (Streak 20)! 🚀', icon: '⚡', check: () => streak >= 20 },
        { id: 'collector_10', text: 'Samler (10 ord)! 📚', icon: '📚', check: () => unlockedItems.length >= 10 },
        { id: 'collector_50', text: 'Polyglot (50 ord)! 🌍', icon: '📖', check: () => unlockedItems.length >= 50 },
        { id: 'level_2', text: 'Nivå 2 nådd! 🌈', icon: '🌈', check: () => currentLevel >= 2 },
        { id: 'level_3', text: 'Mester (Nivå 3)! 🏆', icon: '🏆', check: () => currentLevel >= 3 },
        { id: 'gold_100', text: 'Gullgraver (100 gull)! 💰', icon: '💰', check: () => totalGold >= 100 },
        { id: 'gold_5000', text: 'Gull-magnat (5000 gull)! 💎', icon: '💎', check: () => totalGold >= 5000 },
        { id: 'perfekt', text: 'Perfekt timing! ✨', icon: '✨', check: () => hasHadPerfect },
    ];
    
    // Note: 'perfekt' needs to be handled by setting a flag in the game logic
    
    allPossibleAchievements.forEach(ach => {
        const div = document.createElement('div');
        div.className = 'collection-item' + (achievements.includes(ach.id) ? ' unlocked' : '');
        div.style.cssText = 'display: flex; flex-direction: column; align-items: center; margin: 10px; padding: 10px; background: white; border-radius: 15px; border: 2px solid #ff69b4; width: 120px; text-align: center; font-size: 0.8rem;';
        div.innerHTML = `<span style="font-size: 2rem;">${ach.icon}</span><span>${ach.text}</span>`;
        grid.appendChild(div);
    });
    
    document.getElementById('achievements-overlay').style.display = 'flex';
}

function checkAchievements() {
    const allPossibleAchievements = [
        { id: 'first_star', check: () => totalStars >= 1 },
        { id: 'streak_5', check: () => streak >= 5 },
        { id: 'streak_20', check: () => streak >= 20 },
        { id: 'collector_10', check: () => unlockedItems.length >= 10 },
        { id: 'collector_50', check: () => unlockedItems.length >= 50 },
        { id: 'level_2', check: () => currentLevel >= 2 },
        { id: 'level_3', check: () => currentLevel >= 3 },
        { id: 'gold_100', check: () => totalGold >= 100 },
        { id: 'gold_5000', check: () => totalGold >= 5000 },
        { id: 'perfekt', check: () => hasHadPerfect },
    ];

    allPossibleAchievements.forEach(ach => {
        if (!achievements.includes(ach.id) && ach.check()) {
            achievements.push(ach.id);
            localStorage.setItem('bokstavspillAchievements', JSON.stringify(achievements));
            const ft = new FloatingText(window.innerWidth / 2, window.innerHeight / 2, `NY MERITT! 🏆`, '#ffd700');
            playSfx('levelup');
        }
    });
}

if (galleryBtn) {
    galleryBtn.onclick = openGallery;
}

if (explorerBtn) {
    explorerBtn.onclick = openExplorer;
}

function updatePowerups() {
    const dStarsBtn = document.getElementById('double-stars-btn');
    if (dStarsBtn) {
        dStarsBtn.disabled = powerupEnergy < 50;
        if (doubleStarsActive) {
            dStarsBtn.style.backgroundColor = '#ffeb3b';
            dStarsBtn.innerText = '🌟 AKTIV!';
        } else {
            dStarsBtn.style.backgroundColor = '';
            dStarsBtn.innerText = '🌟 Dobbel Stjerner';
        }
    }
}

window.onload = initGame;



function startChallenge() {
    runChallengeSession();
}

function runChallengeSession() {
    gameMode = 'challenge';
    challengeScore = 0;
    currentLevel = 1;
    streak = 0;
    
    updateStatus();
    startScreen.style.display = 'none';
    timerDisplay.style.display = 'block';
    
    let timeLeft = 60;
    timerDisplay.innerText = `Tid: ${timeLeft}s`;
    
    if (challengeTimer) clearInterval(challengeTimer);
    challengeTimer = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = `Tid: ${timeLeft}s`;
        if (timeLeft <= 0) {
            endChallenge();
        }
    }, 1000);
    
    nextRound();
}

function startBonusRound() {
    isBonusRound = true;
    const banner = document.getElementById('bonus-banner');
    if (banner) {
        banner.classList.add('bonus-active');
        banner.style.display = 'block';
    }
    speak("BONUSRUNDE! Dobbelte stjerner!");
    playSfx('levelup');
    createConfetti();

    bonusRoundTimer = setTimeout(endBonusRound, 15000);
}

function endBonusRound() {
    isBonusRound = false;
    const banner = document.getElementById('bonus-banner');
    if (banner) {
        banner.classList.remove('bonus-active');
        banner.style.display = 'none';
    }
    clearTimeout(bonusRoundTimer);
}

function setupDailyReward() {
    const claimBtn = document.getElementById('claim-reward-btn');
    if (claimBtn) {
        claimBtn.onclick = claimDailyReward;
    }
}

if (document.getElementById('daily-challenge-btn')) {
    document.getElementById('daily-challenge-btn').onclick = () => {
        startDailyChallenge();
    };
}

function endChallenge() {
    clearInterval(challengeTimer);
    timerDisplay.style.display = 'none';
    challengeEndScreen.style.display = 'flex';
    
    challengeScoreText.innerText = `Poengsum: ${challengeScore}`;
    
    const best = parseInt(localStorage.getItem('bokstavspillBest')) || 0;
    if (challengeScore > best) {
        localStorage.setItem('bokstavspillBest', challengeScore);
        challengeBestText.innerText = `NY PERSONLIG REKORD! Beste: ${challengeScore}`;
        playSfx('levelup');
        createConfetti();
    } else {
        challengeBestText.innerText = `Beste: ${best}`;
    }
    
    gameMode = 'normal';
}

function checkDailyReward() {
    const lastRewardDate = localStorage.getItem('bokstavspillLastRewardDate');
    const today = new Date().toDateString();

    if (lastRewardDate !== today) {
        const rewardAmount = Math.floor(Math.random() * 50) + 50; // 50-100 gold
        const rewardAmountEl = document.getElementById('daily-reward-amount');
        const rewardOverlay = document.getElementById('daily-reward-overlay');

        if (rewardAmountEl && rewardOverlay) {
            rewardAmountEl.innerText = `${rewardAmount} 💰`;
            rewardOverlay.style.display = 'flex';
        }
    }
}

function claimDailyReward() {
    const rewardAmountEl = document.getElementById('daily-reward-amount');
    const rewardOverlay = document.getElementById('daily-reward-overlay');
    
    if (!rewardAmountEl || !rewardOverlay) return;

    const amount = parseInt(rewardAmountEl.innerText.replace(/[^\d]/g, ''));
    totalGold += amount;
    
    const today = new Date().toDateString();
    localStorage.setItem('bokstavspillLastRewardDate', today);
    
    updateStatus();
    rewardOverlay.style.display = 'none';
    
    speak(`Tusen takk! Du fikk ${amount} gullstykker!`);
    playSfx('correct');
    createConfetti();
}

function startDailyChallenge() {
    speak("Velkommen til dagens utfordring! Klar, ferdig, gå!");
    runChallengeSession();
}

function openShop() {
    shopOverlay.style.display = 'flex';
    shopContainer.innerHTML = '';
    
    SHOP_ITEMS.forEach(item => {
        const div = document.createElement('div');
        div.className = 'shop-item';
        div.style.cssText = 'background: white; padding: 15px; margin: 10px; border-radius: 20px; border: 2px solid #ff69b4; display: flex; justify-content: space-between; align-items: center; width: 80%;';
        div.innerHTML = `
            <span>${item.name}</span>
            <button class="powerup-btn" style="padding: 5px 15px; font-size: 1rem;" onclick="buyItem('${item.id}')">${item.cost} 💰</button>
        `;
        shopContainer.appendChild(div);
    });
}

function buyItem(id) {
    const item = SHOP_ITEMS.find(i => i.id === id);
    if (!item) return;
    
    if (totalGold >= item.cost) {
        totalGold -= item.cost;
        updateStatus();
        
        if (item.type === 'theme') {
            document.body.style.background = item.value;
            localStorage.setItem('bokstavspillTheme', item.value);
        } else if (item.type === 'sticker') {
            const badge = document.createElement('div');
            badge.className = 'badge';
            badge.innerText = item.value;
            document.getElementById('badges-container').appendChild(badge);
            
            const boughtStickers = JSON.parse(localStorage.getItem('bokstavspillStickers')) || [];
            boughtStickers.push(item.value);
            localStorage.setItem('bokstavspillStickers', JSON.stringify(boughtStickers));
        }
        
        speak(`Du kjøpte ${item.name}! Så fint!`);
        playSfx('correct');
    } else {
        speak(`Du har ikke nok gull, dessverre.`);
    }
}

function showHint() {
    if (gameMode === 'challenge') return;
    
    if (!currentSelectedItem) return;
    
    const firstLetter = currentItem[0];
    speak(`Her er et hint: Det starter med ${firstLetter}!`);
    
    // Show emoji briefly to give a visual clue
    resultDiv.innerText = currentSelectedItem.emoji;
    resultDiv.classList.add('pop-in');
    setTimeout(() => {
        resultDiv.innerText = '';
        resultDiv.classList.remove('pop-in');
    });
}

function startBossFight() {
    bossActive = true;
    bossHealth = bossMaxHealth;
    const bossBanner = document.getElementById('boss-banner');
    if (bossBanner) bossBanner.style.display = 'block';
    
    updateBossUI();
    speak("Å nei! Lyd-Løven har dukket opp! Kan du beseire den med riktige svar?");
    playSfx('wrong'); // Use a dramatic sound
}

function updateBossUI() {
    const hpDisplay = document.getElementById('boss-hp');
    if (hpDisplay) {
        hpDisplay.innerText = '❤️'.repeat(bossHealth) + '🖤'.repeat(bossMaxHealth - bossHealth);
    }
}

function defeatBoss() {
    bossActive = false;
    const bossBanner = document.getElementById('boss-banner');
    if (bossBanner) bossBanner.style.display = 'none';
    
    const rewardStars = 500;
    const rewardGold = 1000;
    totalStars += rewardStars;
    totalGold += rewardGold;
    updateStatus();
    
    speak(`Hurra! Du beseiret Lyd-Løven! Du fikk ${rewardStars} stjerner og ${rewardGold} gull!`);
    celebrate(`Lyd-Løven er beseiret! 🦁🏆`);
    createConfetti();
    playSfx('levelup');
}

