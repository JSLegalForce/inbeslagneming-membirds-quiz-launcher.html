const ALLE_VRAGEN = [
  {
    thema: "Begrip inbeslagneming",
    vraag: "Wat wordt onder inbeslagneming verstaan?",
    opties: [
      "Het in beslag nemen van voorwerpen die de waarheid aan de dag kunnen brengen.",
      "Het in beslag nemen van voorwerpen ten behoeve van het strafrechtelijk onderzoek.",
      "Het onder zich gaan nemen of houden van voorwerpen ten behoeve van de strafvordering."
    ],
    juist: 2,
    uitleg: "Onder inbeslagneming wordt verstaan: het onder zich gaan nemen of houden van voorwerpen ten behoeve van de strafvordering.",
    artikel: "Begrip inbeslagneming"
  },
  {
    thema: "Gronden voor inbeslagneming",
    vraag: "Wat zijn onder andere gronden voor inbeslagneming?",
    opties: [
      "Waarheidsvinding, verbeurdverklaring en onttrekking aan het verkeer.",
      "Strafrechtelijk onderzoek, het aan de dag brengen van de waarheid en sporenonderzoek.",
      "Strafrechtelijk onderzoek, strafvorderlijk onderzoek en sporenonderzoek."
    ],
    juist: 0,
    uitleg: "De gronden op basis waarvan een voorwerp vatbaar kan zijn voor inbeslagneming, zijn: waarheidsvinding, zoals bedoeld in artikel 94, eerste lid, Wetboek van Strafvordering; verbeurdverklaring, zoals bedoeld in artikel 94, tweede lid, Wetboek van Strafvordering; en onttrekking aan het verkeer, zoals bedoeld in artikel 94, tweede lid, Wetboek van Strafvordering. Wederrechtelijk verkregen voordeel wordt in deze module buiten beschouwing gelaten.",
    artikel: "Art. 94 lid 1 en 2 Wetboek van Strafvordering"
  },
  {
    thema: "Bevoegdheid opsporingsambtenaar",
    vraag: "Wanneer ben je als opsporingsambtenaar bevoegd om een voorwerp in beslag te nemen?",
    opties: [
      "Bij een aanhouding of staandehouding, bij ontdekking op heterdaad van een strafbaar feit of bij verdenking van een misdrijf als omschreven in artikel 67, eerste lid, Wetboek van Strafvordering.",
      "Alleen bij een aanhouding of staandehouding.",
      "Alleen bij ontdekking op heterdaad van een strafbaar feit of bij verdenking van een misdrijf waarvoor voorlopige hechtenis is toegelaten."
    ],
    juist: 0,
    uitleg: "Een opsporingsambtenaar is bevoegd een voor inbeslagneming vatbaar voorwerp in beslag te nemen bij: de aanhouding of staandehouding van een verdachte; ontdekking op heterdaad van een strafbaar feit; en verdenking van een misdrijf als omschreven in artikel 67, eerste lid, Wetboek van Strafvordering.",
    artikel: "Art. 67 lid 1 Wetboek van Strafvordering"
  },
  {
    thema: "Waarheidsvinding",
    vraag: "Wanneer is een voorwerp in het kader van waarheidsvinding vatbaar voor inbeslagneming?",
    opties: [
      "Als de inbeslagneming kan bijdragen aan het aan de dag brengen van de waarheid over het strafbare feit waarnaar onderzoek wordt verricht.",
      "Als de inbeslagneming voorkomt dat de verdachte het voorwerp opnieuw gebruikt voor het plegen van een strafbaar feit.",
      "Als het voorwerp kan worden verkocht om de door het strafbare feit veroorzaakte schade te vergoeden."
    ],
    juist: 0,
    uitleg: "Een voorwerp is in het kader van waarheidsvinding vatbaar voor inbeslagneming als het kan bijdragen aan het aan de dag brengen van de waarheid over het strafbare feit waarnaar onderzoek wordt verricht. Het voorwerp moet daarom van belang kunnen zijn voor de waarheidsvinding binnen het strafrechtelijk onderzoek.",
    artikel: "Art. 94 lid 1 Wetboek van Strafvordering"
  },
  {
    thema: "Verbeurdverklaring",
    vraag: "Wanneer is een voorwerp in het kader van verbeurdverklaring vatbaar voor inbeslagneming?",
    opties: [
      "Als het verboden wapens of drugs betreft.",
      "Als het strafbare feit ermee is gepleegd.",
      "Als het voorwerp geen waarde meer heeft, maar aan het verkeer moet worden onttrokken."
    ],
    juist: 1,
    uitleg: "Een voorwerp is vatbaar voor verbeurdverklaring als het strafbare feit ermee is gepleegd. Denk bijvoorbeeld aan een schroevendraaier waarmee een vernieling is gepleegd. Deze zal veelal eerst in het kader van waarheidsvinding in beslag worden genomen. Als is aangetoond dat het strafbare feit ermee is gepleegd, kan de rechter de schroevendraaier als bijkomende straf verbeurdverklaren. Stel dat een verdachte meerdere oplichtingen heeft gepleegd en met het verkregen geld dure spullen heeft gekocht. Deze spullen kunnen eveneens in beslag worden genomen met het oog op verbeurdverklaring.",
    artikel: "Art. 94 lid 2 Wetboek van Strafvordering"
  },
  {
    thema: "Onttrekking aan het verkeer",
    vraag: "Wanneer is een voorwerp in het kader van onttrekking aan het verkeer vatbaar voor inbeslagneming?",
    opties: [
      "Als het verboden wapens of drugs betreft.",
      "Als nader onderzoek aan het voorwerp moet worden verricht.",
      "Als het bijvoorbeeld levensmiddelen betreft waarvan de houdbaarheidsdatum is verstreken."
    ],
    juist: 0,
    uitleg: "De grond voor inbeslagneming met het oog op onttrekking aan het verkeer is bedoeld om te voorkomen dat bijvoorbeeld verboden wapens en drugs opnieuw in het verkeer terechtkomen. Deze beslaggrond dient ter bescherming van de samenleving tegen gevaarlijke of verboden voorwerpen, zoals wapens en drugs.",
    artikel: "Art. 94 lid 2 Wetboek van Strafvordering"
  },
  {
    thema: "Verplichtingen na inbeslagneming",
    vraag: "Welke verplichtingen heb je nadat je een voorwerp in beslag hebt genomen?",
    opties: [
      "De HOvJ informeren.",
      "De HOvJ informeren en een proces-verbaal opmaken.",
      "Een kennisgeving van inbeslagneming en, voor zover mogelijk, een bewijs van ontvangst opmaken en het beslag voorleggen aan de HOvJ."
    ],
    juist: 2,
    uitleg: "Als je als opsporingsambtenaar een voorwerp in beslag hebt genomen, dien je een kennisgeving van inbeslagneming op te maken. Voor zover mogelijk geef je aan degene bij wie het voorwerp in beslag is genomen een bewijs van ontvangst af. Daarnaast dien je de kennisgeving zo spoedig mogelijk voor te leggen aan de HOvJ. De HOvJ beoordeelt of het beslag moet worden gehandhaafd, zoals bedoeld in artikel 94, derde lid, Wetboek van Strafvordering.",
    artikel: "Art. 94 lid 3 Wetboek van Strafvordering"
  }
];
