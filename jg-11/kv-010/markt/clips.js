const CLIPS = [
 {
  "nr": "1",
  "wer": "zhou",
  "py": "Nǐ hǎo! Xiǎng mǎi shénme? Wǒ de shuǐguǒ hé shūcài dōu hěn xīnxiān!",
  "de": "Hallo! Was möchtest du kaufen? Mein Obst und Gemüse ist ganz frisch!",
  "auftrag": "Begrüße die Händlerin und frag, was die Äpfel kosten",
  "zeit": 35,
  "hilfen": [
   "Nín hǎo!",
   "Píngguǒ zěnme mài?"
  ],
  "profi": [
   "Gruß",
   "Äpfel: Preis?"
  ],
  "muster": "Nín hǎo! Píngguǒ zěnme mài?"
 },
 {
  "nr": "2",
  "wer": "zhou",
  "py": "Wǒ de píngguǒ yòu dà yòu tián, bā kuài yī jīn.",
  "de": "Meine Äpfel sind groß und süß, acht Kuài pro Pfund.",
  "auftrag": "Sag, dass es zu teuer ist, und handle",
  "zeit": 30,
  "hilfen": [
   "Tài … le!",
   "Kěyǐ piányi yīdiǎnr ma?"
  ],
  "profi": [
   "zu teuer",
   "billiger?"
  ],
  "muster": "Tài guì le! Kěyǐ piányi yīdiǎnr ma?"
 },
 {
  "nr": "3",
  "wer": "zhou",
  "py": "Hǎo ba! Nǐ mǎi sān jīn, qī kuài yī jīn.",
  "de": "Na gut! Wenn du drei Pfund kaufst, sieben Kuài pro Pfund.",
  "auftrag": "Nimm drei Pfund und frag nach den Tomaten",
  "zeit": 35,
  "hilfen": [
   "Hǎo, wǒ yào … jīn.",
   "Xīhóngshì zěnme mài?"
  ],
  "profi": [
   "3 Pfund Äpfel",
   "Tomaten: Preis?"
  ],
  "muster": "Hǎo, wǒ yào sān jīn. Xīhóngshì zěnme mài?"
 },
 {
  "nr": "4",
  "wer": "zhou",
  "py": "Xīhóngshì liù kuài yī jīn, huángguā sì kuài yī jīn. Nǐ yào jǐ jīn?",
  "de": "Tomaten sechs Kuài pro Pfund, Gurken vier Kuài pro Pfund. Wie viel Pfund möchtest du?",
  "auftrag": "Sag, wie viel du laut Zettel brauchst",
  "zeit": 35,
  "hilfen": [
   "Wǒ yào … jīn xīhóngshì",
   "hé … jīn huángguā."
  ],
  "profi": [
   "2 Pfund Tomaten",
   "1 Pfund Gurken"
  ],
  "muster": "Wǒ yào liǎng jīn xīhóngshì hé yī jīn huángguā."
 },
 {
  "nr": "5",
  "wer": "zhou",
  "py": "Hǎo. Nǐ yào bu yào tǔdòu? Jīntiān hěn piányi.",
  "de": "Gut. Möchtest du Kartoffeln? Heute sind sie sehr billig.",
  "auftrag": "Lehne höflich ab und frag, ob die Bananen süß sind",
  "zeit": 30,
  "hilfen": [
   "Bù yào, xièxie.",
   "Xiāngjiāo tián ma?"
  ],
  "profi": [
   "keine Kartoffeln",
   "Bananen süß?"
  ],
  "muster": "Bù yào, xièxie. Xiāngjiāo tián ma?"
 },
 {
  "nr": "6",
  "wer": "zhou",
  "py": "Hěn tián! Xiāngjiāo hé júzi dōu shì wǔ kuài yī jīn. Hái yào shénme?",
  "de": "Sehr süß! Bananen und Mandarinen kosten beide fünf Kuài pro Pfund. Was möchtest du noch?",
  "auftrag": "Nimm ein Pfund Bananen und frag, ob es auch Fleisch gibt",
  "zeit": 35,
  "hilfen": [
   "Wǒ yào … jīn xiāngjiāo.",
   "Nǐmen yǒu ròu ma?"
  ],
  "profi": [
   "1 Pfund Bananen",
   "Fleisch?"
  ],
  "muster": "Wǒ yào yī jīn xiāngjiāo. Nǐmen yǒu ròu ma?"
 },
 {
  "nr": "7",
  "wer": "zhou",
  "py": "Yǒu! Wǒmen yǒu niúròu, zhūròu hé jīròu, hái yǒu yú. Niúròu sìshí kuài yī jīn.",
  "de": "Ja! Wir haben Rindfleisch, Schweinefleisch und Hähnchenfleisch, außerdem Fisch. Rindfleisch kostet 40 Kuài pro Pfund.",
  "auftrag": "Nimm ein Pfund Rindfleisch und frag, was die Eier kosten",
  "zeit": 35,
  "hilfen": [
   "Wǒ yào … jīn niúròu.",
   "Jīdàn zěnme mài?"
  ],
  "profi": [
   "1 Pfund Rindfleisch",
   "Eier: Preis?"
  ],
  "muster": "Wǒ yào yī jīn niúròu. Jīdàn zěnme mài?"
 },
 {
  "nr": "8",
  "wer": "zhou",
  "py": "Jīdàn yī kuài qián yī ge. Nǐ yào jǐ ge?",
  "de": "Ein Ei kostet einen Kuài. Wie viele möchtest du?",
  "auftrag": "Sag, wie viele du brauchst, und frag nach Käse",
  "zeit": 35,
  "hilfen": [
   "Wǒ yào … ge jīdàn.",
   "Nǐmen yǒu nǎilào ma?"
  ],
  "profi": [
   "10 Eier",
   "Käse?"
  ],
  "muster": "Wǒ yào shí ge jīdàn. Nǐmen yǒu nǎilào ma?"
 },
 {
  "nr": "9",
  "wer": "zhou",
  "py": "Nǎilào méi yǒu. Chāoshì yǒu nǎilào, niúnǎi hé miànbāo. Hái yào shénme?",
  "de": "Käse haben wir nicht. Im Supermarkt gibt es Käse, Milch und Brot. Was möchtest du noch?",
  "auftrag": "Sag, dass du nichts mehr brauchst, und frag nach dem Gesamtpreis",
  "zeit": 30,
  "hilfen": [
   "Bù yào le, xièxie.",
   "Yīgòng duōshao qián?"
  ],
  "profi": [
   "nichts mehr",
   "zusammen?"
  ],
  "muster": "Bù yào le, xièxie. Yīgòng duōshao qián?"
 },
 {
  "nr": "10",
  "wer": "zhou",
  "py": "Yīgòng jiǔshí’èr kuài.",
  "de": "Zusammen 92 Kuài.",
  "auftrag": "Rechne nach und handle noch einmal",
  "zeit": 35,
  "hilfen": [
   "… kuài, xíng ma?"
  ],
  "profi": [
   "nachrechnen",
   "handeln: runder Preis"
  ],
  "muster": "Jiǔshí kuài, xíng ma?"
 },
 {
  "nr": "11",
  "wer": "zhou",
  "py": "Hǎo ba, jiǔshí kuài! Nǐ de Zhōngwén zhēn hǎo! Nǐ shì nǎ guó rén?",
  "de": "Na gut, 90 Kuài! Dein Chinesisch ist wirklich gut! Woher kommst du?",
  "auftrag": "Antworte und frag, ob du scannen kannst",
  "zeit": 35,
  "hilfen": [
   "Wǒ shì … rén.",
   "Wǒ kěyǐ sǎo mǎ ma?"
  ],
  "profi": [
   "Herkunft",
   "scannen?"
  ],
  "muster": "Wǒ shì Déguó rén. Wǒ kěyǐ sǎo mǎ ma?"
 },
 {
  "nr": "12",
  "wer": "zhou",
  "py": "Kěyǐ, zài zhèlǐ sǎo mǎ. Wǒ hái sòng nǐ liǎng ge júzi!",
  "de": "Ja, scanne hier. Ich schenke dir noch zwei Mandarinen!",
  "auftrag": "Bedanke dich",
  "zeit": 20,
  "hilfen": [
   "Nín tài hǎo le!",
   "Xièxie!"
  ],
  "profi": [
   "Dank"
  ],
  "muster": "Nín tài hǎo le! Xièxie!"
 },
 {
  "nr": "13",
  "wer": "zhou",
  "py": "Bù kèqi! Xià ge xīngqī zài lái!",
  "de": "Gern geschehen! Komm nächste Woche wieder!",
  "auftrag": "Verabschiede dich",
  "zeit": 20,
  "hilfen": [
   "Hǎo, zàijiàn!"
  ],
  "profi": [
   "Abschied"
  ],
  "muster": "Hǎo, zàijiàn!"
 }
];
