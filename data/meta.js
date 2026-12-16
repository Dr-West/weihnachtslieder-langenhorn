window.SONGBOOK_META = {
  title: "Weihnachtslieder",
  subtitle: "Rotes und grünes Liederbuch · Christmas Carols · Nr. 1–61",
  books: [
    { id: "red", label: "Rotes Buch", range: "1–29", start: 1, end: 29 },
    { id: "green", label: "Grünes Buch", range: "30–42", start: 30, end: 42 }
  ],
  collections: [
    { id: "carols", label: "Christmas Carols", range: "43–61", start: 43, end: 61 }
  ],
  occasions: [
    "Advent",
    "Nikolaus & Schule",
    "Heiligabend",
    "Weihnachten (Schule)",
    "Dreikönige",
    "Englische Carols"
  ],
  archivePages: [
    { title: "Titelblatt (Christmas)", page: 1, image: "assets/sheets/pages/page-01.jpg" },
    { title: "Inhalt: Weihnachten in Langenhorn (1–29)", page: 2, image: "assets/sheets/pages/page-02.jpg" },
    { title: "Inhalt: Advent in Langenhorn (30–45)", page: 3, image: "assets/sheets/pages/page-03.jpg" },
    { title: "Inhalt: Christmas Carols (46–61)", page: 4, image: "assets/sheets/pages/page-04.jpg" },
    { title: "Trennblatt: Carols", page: 37, image: "assets/sheets/pages/page-37.jpg" },
    { title: "Handschriftliche Sortierung (Teil 1)", page: 72, image: "assets/sheets/pages/page-72.jpg" },
    { title: "Handschriftliche Sortierung (Teil 2)", page: 73, image: "assets/sheets/pages/page-73.jpg" }
  ]
};

window.SONGS = []
  .concat(window.SONGS_PART_1 || [])
  .concat(window.SONGS_PART_2 || [])
  .sort(function (a, b) {
    return a.number - b.number;
  });
