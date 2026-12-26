const CLIPS = [
 {
  "nr": "1",
  "wer": "zhou",
  "py": "Wéi, nǐ hǎo! Zhèlǐ shì Jīnshānlǐng kèzhàn.",
  "de": "Hallo! Hier ist das Gästehaus Jīnshānlǐng.",
  "auftrag": "Begrüße den Wirt und frag nach freien Zimmern",
  "zeit": 30,
  "hilfen": [
   "Nín hǎo! Wǒ jiào …",
   "Nǐmen yǒu fángjiān ma?"
  ],
  "profi": [
   "Begrüßung + Name",
   "Zimmer frei?"
  ],
  "muster": "Nín hǎo! Wǒ jiào Ben. Nǐmen yǒu fángjiān ma?"
 },
 {
  "nr": "2",
  "wer": "zhou",
  "py": "Yǒu. Nǐmen jǐ ge rén? Nǎ tiān lái? Zhù jǐ ge wǎnshang?",
  "de": "Ja. Wie viele seid ihr? Wann kommt ihr? Wie viele Nächte bleibt ihr?",
  "auftrag": "Antworte und frag, welche Zimmer es gibt",
  "zeit": 45,
  "hilfen": [
   "Wǒmen … ge rén.",
   "Wǒmen xīngqī… lái.",
   "Zhù … ge wǎnshang.",
   "Nǐmen yǒu shénme fángjiān?"
  ],
  "profi": [
   "6 Personen",
   "Samstag",
   "1 Nacht",
   "Welche Zimmer?"
  ],
  "muster": "Wǒmen liù ge rén, xīngqīliù lái, zhù yī ge wǎnshang. Nǐmen yǒu shénme fángjiān?"
 },
 {
  "nr": "3",
  "wer": "zhou",
  "py": "Wǒmen yǒu dānrénjiān, shuāngrénjiān hé sānrénjiān.",
  "de": "Wir haben Einzelzimmer, Doppelzimmer und Dreibettzimmer.",
  "auftrag": "Frag nach den Betten im Doppelzimmer",
  "zeit": 35,
  "hilfen": [
   "Shuāngrénjiān yǒu …",
   "yī zhāng dà chuáng háishi liǎng zhāng xiǎo chuáng?"
  ],
  "profi": [
   "ein großes Bett oder zwei kleine?"
  ],
  "muster": "Shuāngrénjiān yǒu yī zhāng dà chuáng háishi liǎng zhāng xiǎo chuáng?"
 },
 {
  "nr": "4",
  "wer": "zhou",
  "py": "Dōu yǒu. Nǐmen xiǎng yào nǎ ge?",
  "de": "Es gibt beides. Welches möchtet ihr?",
  "auftrag": "Sag, was ihr möchtet, und frag nach dem Preis",
  "zeit": 35,
  "hilfen": [
   "Wǒmen xiǎng yào …",
   "Yī ge wǎnshang duōshao qián?"
  ],
  "profi": [
   "Wunsch: welche Betten?",
   "Preis für eine Nacht?"
  ],
  "muster": "Wǒmen xiǎng yào liǎng zhāng xiǎo chuáng. Yī ge wǎnshang duōshao qián?"
 },
 {
  "nr": "5",
  "wer": "zhou",
  "py": "Dānrénjiān yībǎi èrshí kuài, shuāngrénjiān yībǎi bāshí kuài, sānrénjiān liǎng bǎi sìshí kuài.",
  "de": "Einzelzimmer 120 Kuài, Doppelzimmer 180 Kuài, Dreibettzimmer 240 Kuài.",
  "auftrag": "Frag nach dem Frühstück und was es kostet",
  "zeit": 30,
  "hilfen": [
   "Yǒu zǎofàn ma?",
   "Zǎofàn duōshao qián?"
  ],
  "profi": [
   "Frühstück?",
   "Preis?"
  ],
  "muster": "Yǒu zǎofàn ma? Zǎofàn duōshao qián?"
 },
 {
  "nr": "6",
  "wer": "zhou",
  "py": "Yǒu zǎofàn, bù yào qián. Méi yǒu wǔfàn. Wǎnfàn yī ge rén sìshí kuài.",
  "de": "Frühstück gibt es, es kostet nichts. Mittagessen gibt es nicht. Das Abendessen kostet 40 Kuài pro Person.",
  "auftrag": "Frag, was es zum Abendessen gibt",
  "zeit": 30,
  "hilfen": [
   "Wǎnfàn yǒu shénme?",
   "Hǎochī ma?"
  ],
  "profi": [
   "Was gibt es abends?"
  ],
  "muster": "Wǎnfàn yǒu shénme? Hǎochī ma?"
 },
 {
  "nr": "7",
  "wer": "zhou",
  "py": "Yǒu jiǎozi, mǐfàn hé hěn duō cài. Dōu hěn hǎochī!",
  "de": "Es gibt Jiǎozi, Reis und viele Gerichte. Alles sehr lecker!",
  "auftrag": "Frag nach dem Wetter in den Bergen",
  "zeit": 30,
  "hilfen": [
   "Shān shang tiānqì zěnmeyàng?",
   "Wǎnshang lěng ma?"
  ],
  "profi": [
   "Wetter in den Bergen?",
   "abends kalt?"
  ],
  "muster": "Shān shang tiānqì zěnmeyàng? Wǎnshang lěng ma?"
 },
 {
  "nr": "8",
  "wer": "zhou",
  "py": "Hěn lěng! Wǎnshang kěnéng huì xià xuě. Nǐmen yào duō chuān yīdiǎnr! Nǐmen jǐ diǎn dào?",
  "de": "Sehr kalt! Abends schneit es vielleicht. Zieht euch warm an! Um wie viel Uhr kommt ihr an?",
  "auftrag": "Bedanke dich und nenne die Ankunftszeit",
  "zeit": 30,
  "hilfen": [
   "Xièxie!",
   "Wǒmen dàgài … diǎn dào."
  ],
  "profi": [
   "Dank",
   "Ankunft: gegen 16 Uhr"
  ],
  "muster": "Xièxie! Wǒmen dàgài xiàwǔ sì diǎn dào."
 },
 {
  "nr": "9",
  "wer": "zhou",
  "py": "Hǎo. Qǐng nǐ zài shuō yī cì: Jǐ ge rén, nǎ tiān, jǐ diǎn?",
  "de": "Gut. Sag es bitte noch einmal: wie viele Personen, an welchem Tag, um wie viel Uhr?",
  "auftrag": "Fass alles zusammen: Personen, Tag, Uhrzeit und Zimmer",
  "zeit": 50,
  "hilfen": [
   "Wǒmen … ge rén, xīngqī… lái.",
   "Wǒmen … diǎn dào.",
   "Wǒmen xiǎng yào … ge …rénjiān."
  ],
  "profi": [
   "Personen · Tag · Uhrzeit",
   "Welche Zimmer für 6 Personen?"
  ],
  "muster": "Wǒmen liù ge rén, xīngqīliù lái, xiàwǔ sì diǎn dào. Wǒmen xiǎng yào sān ge shuāngrénjiān."
 },
 {
  "nr": "10",
  "wer": "zhou",
  "py": "Hǎo de! Xīngqīwǔ zhōngwǔ yǐqián zài gěi wǒ dǎ diànhuà. Bié wàng le!",
  "de": "Gut! Ruf mich bis Freitagmittag noch einmal an. Vergiss es nicht!",
  "auftrag": "Versprich es und verabschiede dich",
  "zeit": 25,
  "hilfen": [
   "Méi wèntí!",
   "Xièxie nín! Zàijiàn!"
  ],
  "profi": [
   "Versprechen",
   "Dank + Abschied"
  ],
  "muster": "Méi wèntí! Xièxie nín! Zàijiàn!"
 }
];
