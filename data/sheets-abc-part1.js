window.SHEETS_ABC_PART_1 = {
  1: {
    defaultMode: "piano",
    parts: [
      {
        id: "piano",
        label: "Klaviernoten (Satz)",
        abc: [
          "X:1",
          "T:Ich steh an deiner Krippe hier (Klaviersatz)",
          "C:Johann Sebastian Bach (BWV 469)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=76",
          "%%staves {RH LH}",
          "V:RH clef=treble name=\"Melodie\"",
          "V:LH clef=bass name=\"Klavier\"",
          "K:Cm",
          "[V:RH] \"Cm\"G | \"Cm\"c G \"Fm\"A \"G7\"=B/c/ | \"G\"d \"Cm\"c \"Eb\"B B | \"Ab\"c \"Bb\"d \"Eb\"e \"Bb\"d/c/ | \"G\"=B2 \"Cm\"z G |",
          "[V:LH] G, | C, E, F, D, | G, A, G, G,, | A,, B,, E, F, | G,2 z G, |",
          "[V:RH] \"Cm\"c \"G\"d \"Ab\"e \"Fm\"f | \"G\"d2 \"Cm\"c c | \"Bb\"d \"Eb\"c \"Fm\"B \"Cm\"A | \"G\"G2 z G |",
          "[V:LH] E, D, C, F, | G,2 C, A, | B, G, F, F,, | G,,2 z G, |",
          "[V:RH] \"Fm\"A \"G\"=B \"Cm\"c \"Fm\"d | \"G\"=B2 \"Cm\"!fermata!c2 |]",
          "[V:LH] F, D, E, F, | G,2 !fermata!C,2 |]"
        ].join("\n")
      },
      {
        id: "recorder",
        label: "Blockflöte / Melodie",
        abc: [
          "X:1",
          "T:Ich steh an deiner Krippe hier (Blockflöte / Gesang)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=76",
          "K:Cm",
          "\"Cm\"G | c G \"Fm\"A \"G7\"=B/c/ | \"G\"d \"Cm\"c \"Eb\"B B | \"Ab\"c \"Bb\"d \"Eb\"e \"Bb\"d/c/ | \"G\"=B2 \"Cm\"z G |",
          "w: Ich steh an Dei-ner Krip-pe hier, o Je-su, Du mein Le-ben; nimm",
          "\"Cm\"c \"G\"d \"Ab\"e \"Fm\"f | \"G\"d2 \"Cm\"c c | \"Bb\"d \"Eb\"c \"Fm\"B \"Cm\"A | \"G\"G2 z G |",
          "w: hin, es ist mein Geist und Sinn, Herz, Seel und Mut, nimm al-les hin, und",
          "\"Fm\"A \"G\"=B \"Cm\"c \"Fm\"d | \"G\"=B2 \"Cm\"!fermata!c2 |]",
          "w: laß Dirs wohl-ge-fal-len."
        ].join("\n")
      }
    ]
  },
  2: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöte / Melodie",
        abc: [
          "X:2",
          "T:Wach, Nachtigall, wach auf!",
          "C:Bamberger Gesangbuch (1670)",
          "M:4/4",
          "L:1/8",
          "Q:1/4=108",
          "K:F",
          "\"F\"F2 F2 \"C7\"G2 A2 | \"F\"A2 G2 \"C\"G2 z C | \"F\"F2 F2 \"C7\"G2 A2 | \"F\"A4 \"C\"G4 |",
          "w: 1.~Wach, Nach-ti-gall, wach auf! Wach auf, du schö-nes Vö-ge-lein",
          "\"Dm\"A2 A2 \"Bb\"B2 d2 | \"F\"c2 A2 \"C7\"G2 cB | \"F\"A2 F2 \"C7\"G2 E2 | \"F\"F4 z4 |",
          "w: auf je-nem grü-nen Zwei-ge-lein, wach hur-tig auf, wach auf!",
          "\"F\"c2 cc \"Bb\"d2 d2 | \"C7\"c2 BB \"F\"A4 | \"Bb\"d2 dd \"F\"c2 A2 | \"C7\"G2 F2 \"F\"F4 |]",
          "w: Dem Kin-de-lein aus-er-ko-ren, heut ge-bo-ren, fast er-fro-ren, sing, sing, sing dem zar-ten Je-su-lein!"
        ].join("\n")
      }
    ]
  },
  3: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (3-stimmig)",
        abc: [
          "X:3",
          "T:Lobt Gott, ihr Christen, allzugleich",
          "C:Nikolaus Herman (1560)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=112",
          "%%staves 1 2 3",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "V:3 clef=treble name=\"3. Flöte\"",
          "K:F",
          "[V:1] F | \"F\"c c c c | \"Bb\"d B \"F\"c2 | z A \"C7\"B c | \"Dm\"d c \"G7\"d =B | \"C\"c2 z c |",
          "w: 1.~Lobt Gott, ihr Chri-sten, all-zu-gleich in sei-nem höch-sten Thron, der",
          "[V:2] C | F A G F | F F F2 | z F G A | F A G G | G2 z A |",
          "[V:3] A, | A, C E F | B, D C2 | z C D E | D F D D | E2 z F |",
          "[V:1] \"F\"f e d c | \"Bb\"d B \"F\"c A | \"C7\"B A G G | \"F\"F2 z A | \"C7\"B A G G | \"F\"F3 |]",
          "w: heut schließt auf sein Him-mel-reich und schenkt uns sei-nen Sohn, und schenkt uns sei-nen Sohn.",
          "[V:2] A G F F | F D C F | G F E E | F2 z F | G F E E | F3 |]",
          "[V:3] C C D A, | B, B, A, C | D C C B, | A,2 z C | D C C B, | A,3 |]"
        ].join("\n")
      },
      {
        id: "melody",
        label: "Nur Melodie / Gesang",
        abc: [
          "X:3",
          "T:Lobt Gott, ihr Christen, allzugleich (Melodie)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=112",
          "K:F",
          "F | \"F\"c c c c | \"Bb\"d B \"F\"c2 | z A \"C7\"B c | \"Dm\"d c \"G7\"d =B | \"C\"c2 z c |",
          "w: 1.~Lobt Gott, ihr Chri-sten, all-zu-gleich in sei-nem höch-sten Thron, der",
          "\"F\"f e d c | \"Bb\"d B \"F\"c A | \"C7\"B A G G | \"F\"F2 z A | \"C7\"B A G G | \"F\"F3 |]",
          "w: heut schließt auf sein Him-mel-reich und schenkt uns sei-nen Sohn, und schenkt uns sei-nen Sohn."
        ].join("\n")
      }
    ]
  },
  4: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten-Vorspiel & Lied",
        abc: [
          "X:4",
          "T:Kommet, ihr Hirten (Vorspiel aus Österreich & Lied aus Böhmen)",
          "M:2/2",
          "L:1/4",
          "Q:1/2=72",
          "%%staves (1 2)",
          "V:1 clef=treble name=\"1. Flöte\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:F",
          "P:Vorspiel (Aus Österreich)",
          "[V:1] |: \"F\"c2 A2 | F2 A2 | \"C7\"G>A B G | \"F\"A2 z2 | \"F\"c2 A2 | F2 A2 | \"C7\"G>A B G | \"F\"F2 z2 :|",
          "[V:2] |: A2 F2 | C2 F2 | E>F G E | F2 z2 | A2 F2 | C2 F2 | E>F G E | F2 z2 :|",
          "P:Lied (Aus Böhmen)",
          "[M:3/4][Q:1/4=120]",
          "[V:1] \"F\"c2 A | \"C7\"B>A G | \"F\"A c A | \"C7\"G3 | \"F\"c2 A | \"C7\"B>A G | \"F\"A c A | \"C7\"G3 |",
          "w: 1.~Kom-met, ihr Hir-ten, ihr Män-ner und Frau'n! Kom-met, das lieb-li-che Kind-lein zu schaun!",
          "[V:2] A2 F | G>F E | F A F | E3 | A2 F | G>F E | F A F | E3 |",
          "[V:1] \"Bb\"d>c B | \"F\"c2 A | \"C7\"G>A B | \"F\"A2 F | \"Bb\"d>c B | \"F\"c2 A | \"C7\"G>A B | \"F\"A3 | \"C7\"G G G | \"F\"F3 |]",
          "w: Chri-stus, der Herr, ist heu-te ge-bo-ren, den Gott zum Hei-land euch hat er-ko-ren. Fürch-tet euch nicht!",
          "[V:2] B>A G | A2 F | E>F G | F2 C | B>A G | A2 F | E>F G | F3 | E E E | F3 |]"
        ].join("\n")
      },
      {
        id: "melody",
        label: "Nur Liedmelodie",
        abc: [
          "X:4",
          "T:Kommet, ihr Hirten (Aus Böhmen)",
          "M:3/4",
          "L:1/4",
          "Q:1/4=120",
          "K:F",
          "\"F\"c2 A | \"C7\"B>A G | \"F\"A c A | \"C7\"G3 | \"F\"c2 A | \"C7\"B>A G | \"F\"A c A | \"C7\"G3 |",
          "w: 1.~Kom-met, ihr Hir-ten, ihr Män-ner und Frau'n! Kom-met, das lieb-li-che Kind-lein zu schaun!",
          "\"Bb\"d>c B | \"F\"c2 A | \"C7\"G>A B | \"F\"A2 F | \"Bb\"d>c B | \"F\"c2 A | \"C7\"G>A B | \"F\"A3 | \"C7\"G G G | \"F\"F3 |]",
          "w: Chri-stus, der Herr, ist heu-te ge-bo-ren, den Gott zum Hei-land euch hat er-ko-ren. Fürch-tet euch nicht!"
        ].join("\n")
      }
    ]
  },
  5: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöte / Melodie",
        abc: [
          "X:5",
          "T:Meerstern, ich dich grüße",
          "C:Westfälische Volksweise (1850)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=96",
          "K:F",
          "\"F\"F>G A B | \"F\"c2 A2 | \"Bb\"d>c B d | \"F\"c3 z |:",
          "w: 1.~Meer-stern, ich dich grü-ße – o Ma-ri-a hilf!",
          "\"F\"A>B c A | \"Gm\"B2 G2 | \"C7\"G>A B G | \"F\"A2 F z |",
          "w: Ma-ri-a hilf uns al-len aus uns'-rer schwe-ren Not.",
          "\"F\"A>G F G | \"C7\"A G E2 | \"F\"F4 |]",
          "w: aus uns'-rer schwe-ren Not."
        ].join("\n")
      }
    ]
  },
  6: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten / 2-stimmig",
        abc: [
          "X:6",
          "T:Goldnes Blatt vom Himmelsbaum",
          "C:Mährische Volksweise",
          "M:2/4",
          "L:1/8",
          "Q:1/4=108",
          "%%staves (1 2)",
          "V:1 clef=treble name=\"1. Flöte\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:C",
          "[V:1] \"C\"c2 G2 | \"C\"c2 G2 | \"F\"A A \"G\"G F | \"C\"E2 C2 | \"C\"c2 G2 | \"C\"c2 G2 | \"F\"A A \"G\"G B | \"C\"c4 |",
          "w: 1.~Gold-nes Blatt vom Him-mels-baum fiel zur Er-de nie-der, lief ich schnell nach Beth-le-hem, fands im Krip-plein wie-der.",
          "[V:2] c2 G2 | c2 G2 | A A G F | E2 C2 | c2 G2 | c2 G2 | A A G B | c4 |",
          "[V:1] \"C\"c B c d | e2 c2 | \"G7\"d c B A | \"C\"G2 E2 | \"C\"c B c d | e2 c2 | \"G7\"d c B d | \"C\"c4 |]",
          "w: Hay dom ty-de-lom, ty-de-lom dom, hay dom ty-de-lom, ty-de-lom dom.",
          "[V:2] E D E F | G2 E2 | F E D F | E2 C2 | E D E F | G2 E2 | F E D F | E4 |]"
        ].join("\n")
      }
    ]
  },
  7: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:7",
          "T:Es kommt ein Schiff, geladen",
          "C:Andernacher Gesangbuch (1608)",
          "M:3/4",
          "L:1/4",
          "Q:1/4=96",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:Dm",
          "[V:1] \"Dm\"D | D2 E | F2 G | \"Am\"A2 G | \"Dm\"A3 | F2 G | \"C\"E2 C | \"Dm\"D3- | D2 F |",
          "w: 1.~Es kommt ein Schiff, ge-la-den bis an sein höch-sten Bord,_ trägt",
          "[V:2] D | D2 C | D2 E | E2 E | F3 | D2 D | C2 C | D3- | D2 D |",
          "[V:1] \"Bb\"F2 F | \"F\"A2 A | \"Gm\"G2 G | \"Dm\"F2 E | \"Am\"A2 G | \"Dm\"F E2 | D3 |]",
          "w: Got-tes Sohn voll Gna-den, des Va-ters e-wigs Wort.",
          "[V:2] D2 D | C2 F | D2 E | D2 C | C2 E | D2 C | D3 |]"
        ].join("\n")
      },
      {
        id: "melody",
        label: "Nur Melodie / Gesang",
        abc: [
          "X:7",
          "T:Es kommt ein Schiff, geladen",
          "M:3/4",
          "L:1/4",
          "Q:1/4=96",
          "K:Dm",
          "\"Dm\"D | D2 E | F2 G | \"Am\"A2 G | \"Dm\"A3 | F2 G | \"C\"E2 C | \"Dm\"D3- | D2 F |",
          "w: 1.~Es kommt ein Schiff, ge-la-den bis an sein höch-sten Bord,_ trägt",
          "\"Bb\"F2 F | \"F\"A2 A | \"Gm\"G2 G | \"Dm\"F2 E | \"Am\"A2 G | \"Dm\"F E2 | D3 |]",
          "w: Got-tes Sohn voll Gna-den, des Va-ters e-wigs Wort."
        ].join("\n")
      }
    ]
  },
  8: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:8",
          "T:Es ist ein Ros' entsprungen",
          "C:Michael Praetorius (1609)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=84",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:F",
          "[V:1] \"F\"c2 | c c \"Bb\"d \"F\"c | c2 \"Dm\"A2 | \"Bb\"B2 \"F\"A G | \"C\"G2 \"F\"F2 | \"C\"z2 \"F\"A2 |",
          "w: 1.~Es ist ein Ros' ent-sprun-gen aus ei-ner Wur-zel zart, und",
          "[V:2] A2 | A A B A | G2 F2 | F2 F D | E2 C2 | z2 F2 |",
          "[V:1] \"C\"G E \"F\"F D | \"C\"C2 z c | \"F\"c c \"Bb\"d \"F\"c | c2 \"Dm\"A2 | \"Bb\"B2 \"F\"A G | \"C\"G2 \"F\"!fermata!F2 |]",
          "w: hat ein Blüm-lein bracht, mit-ten im kal-ten Win-ter wohl zu der hal-ben Nacht.",
          "[V:2] E C D B, | C2 z A | A A B A | G2 F2 | F2 F D | E2 !fermata!C2 |]"
        ].join("\n")
      },
      {
        id: "piano",
        label: "Klaviernoten (Satz)",
        abc: [
          "X:8",
          "T:Es ist ein Ros' entsprungen (Klavier)",
          "C:Michael Praetorius (1609)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=84",
          "%%staves {RH LH}",
          "V:RH clef=treble",
          "V:LH clef=bass",
          "K:F",
          "[V:RH] [Fc]2 | [Fc] [Fc] [FBd] [Fc] | [Ec]2 [FA]2 | [DFB]2 [CFA] [DG] | [CG]2 [CF]2 | z2 [CFA]2 |",
          "[V:LH] F,2 | F, A, B, A, | C,2 D,2 | B,,2 C, D, | C,2 F,,2 | z2 F,2 |",
          "[V:RH] [EG] [CE] [DF] [B,D] | [G,C]2 z [Fc] | [Fc] [Fc] [FBd] [Fc] | [Ec]2 [FA]2 | [DFB]2 [CFA] [DG] | [CG]2 !fermata![CF]2 |]",
          "[V:LH] C, E, D, B,, | C,2 z A, | F, A, B, A, | C,2 D,2 | B,,2 C, D, | C,2 !fermata!F,,2 |]"
        ].join("\n")
      },
      {
        id: "melody",
        label: "Nur Melodie / Gesang",
        abc: [
          "X:8",
          "T:Es ist ein Ros' entsprungen",
          "M:4/4",
          "L:1/4",
          "Q:1/4=84",
          "K:F",
          "\"F\"c2 | c c \"Bb\"d \"F\"c | c2 \"Dm\"A2 | \"Bb\"B2 \"F\"A G | \"C\"G2 \"F\"F2 | \"C\"z2 \"F\"A2 |",
          "w: 1.~Es ist ein Ros' ent-sprun-gen aus ei-ner Wur-zel zart, und",
          "\"C\"G E \"F\"F D | \"C\"C2 z c | \"F\"c c \"Bb\"d \"F\"c | c2 \"Dm\"A2 | \"Bb\"B2 \"F\"A G | \"C\"G2 \"F\"!fermata!F2 |]",
          "w: hat ein Blüm-lein bracht, mit-ten im kal-ten Win-ter wohl zu der hal-ben Nacht."
        ].join("\n")
      }
    ]
  },
  9: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:9",
          "T:Ihr Kinderlein kommet",
          "C:Johann Abraham Peter Schulz (1790)",
          "M:2/4",
          "L:1/8",
          "Q:1/4=96",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:F",
          "[V:1] \"F\"c2 | c A c A | \"C7\"G2 c B | \"F\"A2 F2 | \"C7\"z2 c2 | \"F\"c A c A | \"C7\"G2 c B | \"F\"A2 z2 |",
          "w: 1.~Ihr Kin-der-lein kom-met, o kom-met doch all, zur Krip-pe her kom-met in Beth-le-hems Stall,",
          "[V:2] A2 | A F A F | E2 G E | F2 C2 | z2 A2 | A F A F | E2 G E | F2 z2 |",
          "[V:1] \"C7\"G2 G G | \"F\"A2 c2 | \"C7\"B2 G2 | \"F\"A2 c2 | \"Bb\"d2 d d | \"F\"c2 A c | \"C7\"G2 c B | \"F\"A4 |]",
          "w: und seht, was in die-ser hoch-hei-li-gen Nacht der Va-ter im Him-mel für Freu-de uns macht.",
          "[V:2] E2 E E | F2 A2 | G2 E2 | F2 A2 | B2 B B | A2 F A | E2 G E | F4 |]"
        ].join("\n")
      },
      {
        id: "piano",
        label: "Klaviernoten (Satz)",
        abc: [
          "X:9",
          "T:Ihr Kinderlein kommet (Klavier)",
          "M:2/4",
          "L:1/8",
          "Q:1/4=96",
          "%%staves {RH LH}",
          "V:RH clef=treble",
          "V:LH clef=bass",
          "K:F",
          "[V:RH] [Ac]2 | [Ac] [FA] [Ac] [FA] | [EG]2 [Ec] [DB] | [CA]2 [A,F]2 | z2 [Ac]2 | [Ac] [FA] [Ac] [FA] | [EG]2 [Ec] [DB] | [CA]2 z2 |",
          "[V:LH] F,2 | F,2 F,2 | C,2 C,2 | F,2 F,2 | z2 F,2 | F,2 F,2 | C,2 C,2 | F,2 z2 |",
          "[V:RH] [EG]2 [EG] [EG] | [FA]2 [Ac]2 | [GB]2 [EG]2 | [FA]2 [Ac]2 | [FBd]2 [FBd] [FBd] | [FAc]2 [FA] [Ac] | [EG]2 [Ec] [DB] | [CA]4 |]",
          "[V:LH] C,2 C,2 | F,2 F,2 | C,2 C,2 | F,2 F,2 | B,,2 B,,2 | F,2 F,2 | C,2 C,2 | F,4 |]"
        ].join("\n")
      },
      {
        id: "melody",
        label: "Nur Melodie / Gesang",
        abc: [
          "X:9",
          "T:Ihr Kinderlein kommet",
          "M:2/4",
          "L:1/8",
          "Q:1/4=96",
          "K:F",
          "\"F\"c2 | c A c A | \"C7\"G2 c B | \"F\"A2 F2 | z2 c2 | c A c A | \"C7\"G2 c B | \"F\"A2 z2 |",
          "w: 1.~Ihr Kin-der-lein kom-met, o kom-met doch all, zur Krip-pe her kom-met in Beth-le-hems Stall,",
          "\"C7\"G2 G G | \"F\"A2 c2 | \"C7\"B2 G2 | \"F\"A2 c2 | \"Bb\"d2 d d | \"F\"c2 A c | \"C7\"G2 c B | \"F\"A4 |]",
          "w: und seht, was in die-ser hoch-hei-li-gen Nacht der Va-ter im Him-mel für Freu-de uns macht."
        ].join("\n")
      }
    ]
  },
  10: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:10",
          "T:Lieb Nachtigall, wach auf!",
          "C:Bamberger Gesangbuch (1670)",
          "M:3/4",
          "L:1/8",
          "Q:1/4=108",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:D",
          "[V:1] \"D\"D2 D2 \"A\"E2 | \"D\"F2 F2 \"A\"E2 | \"D\"F2 \"A\"E2 \"D\"D2 | A4 A2 | \"G\"B2 B2 \"A\"c2 | \"D\"d2 A2 \"A\"E2 | \"D\"F4 D2 |",
          "w: 1.~Lieb Nach-ti-gall wach auf! Wach auf, du schö-nes Vö-ge-lein auf je-nem grü-nen Zwei-ge-lein,",
          "[V:2] D2 D2 C2 | D2 D2 C2 | D2 C2 D2 | F4 F2 | G2 G2 A2 | F2 F2 C2 | D4 D2 |",
          "[V:1] \"D\"A2 A2 \"G\"B2 | \"D\"A2 F2 \"A\"E2 | \"D\"D4 z2 | \"D\"A2 AA \"G\"B2 | \"A\"A2 GG \"D\"F4 | \"G\"B2 BB \"D\"A2 F2 | \"A7\"E2 D2 \"D\"D4 |]",
          "w: wach hur-tig ohn Ver-schnauf. Dem Kin-de-lein aus-er-ko-ren, heut ge-bo-ren, halb er-fro-ren, sing, sing, sing, sing dem zar-ten Je-su-lein.",
          "[V:2] F2 F2 G2 | F2 D2 C2 | D4 z2 | F2 FF G2 | F2 EE D4 | G2 GG F2 D2 | C2 D2 D4 |]"
        ].join("\n")
      }
    ]
  },
  11: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:11",
          "T:Joseph, lieber Joseph mein",
          "C:Aus dem 14. Jahrhundert",
          "M:6/4",
          "L:1/4",
          "Q:1/4=126",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Maria\"",
          "V:2 clef=treble name=\"2. Flöte / Joseph\"",
          "K:F",
          "[V:1] \"F\"c2 A c2 A | \"C7\"G2 E \"F\"F2 C | \"F\"c2 A c2 A | \"C7\"G2 E \"F\"F3 |",
          "w: 1.~Jo-seph, lie-ber Jo-seph mein, hilf mir wie-gen mein Kin-de-lein,",
          "[V:2] A2 F A2 F | E2 C F2 C | A2 F A2 F | E2 C F3 |",
          "[V:1] \"F\"F2 F \"Bb\"G2 G | \"F\"A2 B \"C\"c2 c | \"Dm\"d2 c \"Bb\"B2 A | \"C7\"G3 \"F\"F3 |]",
          "w: Gott der wird dein Loh-ner sein im Him-mel-reich, der Jung-frau Sohn Ma-ri-a.",
          "[V:2] D2 D E2 E | F2 G A2 A | B2 A G2 F | E3 F3 |]"
        ].join("\n")
      }
    ]
  },
  12: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:12",
          "T:Hört ihr Hirten",
          "C:Volkslied (Donauschwaben / Burgenland)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=108",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:F",
          "[V:1] \"F\"F3/2 G/ A B | c c A2 | \"Bb\"d d \"C7\"c B | \"F\"A2 z2 | \"F\"F3/2 G/ A B | c c A2 | \"C7\"G G E E | \"F\"F2 z2 |",
          "w: 1.~Hört ihr Hir-ten laßt euch sa-gen, ei-ne Jung-frau keusch und rein hat ge-born ein Kin-de-lein.",
          "[V:2] F3/2 E/ F G | A A F2 | B B A G | F2 z2 | F3/2 E/ F G | A A F2 | E E C C | F2 z2 |",
          "[V:1] \"F\"A3/2 B/ c2 | \"C7\"G3/2 A/ B2 | \"F\"A c \"C7\"B G | \"F\"F2 z2 |]",
          "w: Ei ei ei, ei ei ei, in der Nacht auf ei-ner Streu.",
          "[V:2] F3/2 G/ A2 | E3/2 F/ G2 | F A G E | F2 z2 |]"
        ].join("\n")
      }
    ]
  },
  13: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:13",
          "T:Vom Himmel hoch, da komm ich her",
          "C:Martin Luther (1539)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=104",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:C",
          "[V:1] \"C\"c | \"G\"B A \"Am\"B G | \"F\"A \"G\"B \"C\"!fermata!c c | \"C\"c G \"G\"G E | \"C\"G \"F\"F \"C\"!fermata!E E |",
          "w: 1.~Vom Him-mel hoch da komm ich her, ich bring euch gu-te neu-e Mär, der",
          "[V:2] E | D D D E | F D !fermata!E G | E E D C | C D !fermata!C C |",
          "[V:1] \"F\"A A \"G\"G B | \"Am\"c A \"G\"!fermata!G c | \"G\"B A \"C\"G E | \"F\"F/E/ \"G\"D \"C\"!fermata!C |]",
          "w: gu-ten Mär bring ich so viel, da-von ich sing'n und sa-gen will.",
          "[V:2] F F D G | E F !fermata!D E | D D E C | A, B, !fermata!C |]"
        ].join("\n")
      },
      {
        id: "piano",
        label: "Klaviernoten (Satz)",
        abc: [
          "X:13",
          "T:Vom Himmel hoch (Klavier)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=104",
          "%%staves {RH LH}",
          "V:RH clef=treble",
          "V:LH clef=bass",
          "K:C",
          "[V:RH] [Ec] | [DB] [DA] [DB] [EG] | [FA] [DB] !fermata![Ec] [Ec] | [Ec] [EG] [DG] [CE] | [EG] [DF] !fermata![CE] [CE] |",
          "[V:LH] C, | G, F, G, E, | F, G, !fermata!C, C, | C, E, B,, C, | E, G, !fermata!C, C, |",
          "[V:RH] [FA] [FA] [DG] [GB] | [Ec] [FA] !fermata![DG] [Ec] | [DB] [DA] [EG] [CE] | [DF] [B,D] !fermata![CE] |]",
          "[V:LH] F, D, G, E, | A, F, !fermata!G, C, | G, F, E, C, | F, G, !fermata!C, |]"
        ].join("\n")
      }
    ]
  },
  14: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (3-stimmig, J. Walter)",
        abc: [
          "X:14",
          "T:In dulci jubilo",
          "C:14. Jh. / Satz: Johann Walter (1544)",
          "M:6/4",
          "L:1/4",
          "Q:1/4=132",
          "%%staves 1 2 3",
          "V:1 clef=treble name=\"1. Flöte\"",
          "V:2 clef=treble name=\"2. Flöte (Melodie)\"",
          "V:3 clef=treble name=\"3. Flöte\"",
          "K:F",
          "[V:1] c | c2 c d2 d | c2 A c2 c | c2 c d2 d | c2 A A2 c |",
          "[V:2] F | \"F\"F2 F A2 B | \"F\"c2 d \"C\"c2 F | \"F\"F2 F \"Bb\"A2 B | \"F\"c2 d \"C\"c2 c |",
          "w: 1.~In dul-ci ju-bi-lo nun sin-get und seid froh! Un-sers Her-zens Won-ne liegt",
          "[V:3] A, | A,2 A, F2 F | F2 F E2 A, | A,2 A, F2 F | F2 F E2 A |",
          "[V:1] d2 c B2 A | G2 G A2 c | d2 c B2 A | G2 A F2 |]",
          "[V:2] \"Dm\"d2 c \"Bb\"B2 A | \"C\"G2 G \"F\"A2 A | \"C\"G2 G \"Bb\"F2 E | \"C\"G2 G \"F\"F2 |]",
          "w: in prae-se-pi-o und leuch-tet als die Son-ne ma-tris in gre-mi-o.",
          "[V:3] F2 F D2 D | E2 E F2 F | E2 E D2 C | E2 E F2 |]"
        ].join("\n")
      },
      {
        id: "melody",
        label: "Nur Melodie / Gesang",
        abc: [
          "X:14",
          "T:In dulci jubilo (Melodie)",
          "M:6/4",
          "L:1/4",
          "Q:1/4=132",
          "K:F",
          "F | \"F\"F2 F \"Bb\"A2 B | \"F\"c2 d \"C\"c2 F | \"F\"F2 F \"Bb\"A2 B | \"F\"c2 d \"C\"c2 c |",
          "w: 1.~In dul-ci ju-bi-lo nun sin-get und seid froh! Un-sers Her-zens Won-ne liegt",
          "\"Dm\"d2 c \"Bb\"B2 A | \"C\"G2 G \"F\"A2 A | \"C\"G2 G \"Bb\"F2 E | \"C\"G2 G \"F\"F2 z |",
          "w: in prae-se-pi-o und leuch-tet als die Son-ne ma-tris in gre-mi-o.",
          "\"C\"G2 A \"F\"F2 F | \"C\"G2 A \"F\"F3 |]",
          "w: Al-pha es et O, Al-pha es et O."
        ].join("\n")
      }
    ]
  },
  15: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöte (unvollständig)",
        abc: [
          "X:15",
          "T:Quem pastores (Den die Hirten lobeten sehre)",
          "C:14./15. Jh. / Erfurt 1555",
          "M:3/4",
          "L:1/4",
          "Q:1/4=116",
          "K:F",
          "\"F\"F A c | \"C\"G2 A | \"F\"F3 | F A c | \"C\"G2 A | \"F\"F3 |",
          "w: I: Den die Hir-ten lo-be-ten seh-re, II: und die En-gel noch viel meh-re,",
          "\"Dm\"d c A | \"Gm\"B2 G | \"F\"A3 | \"C7\"G A B | \"F\"A2 G | \"F\"F3 |",
          "w: III: fürcht' euch für-baß nim-mer-meh-re, IV: euch ist ge-born ein Kö-nig der Ehrn.",
          "[M:4/4] \"F\"c | c c \"Bb\"d d | \"F\"c c A c | \"C7\"B G \"F\"A F | \"C7\"G2 \"F\"F2 |]",
          "w: Alle: Heut sein die lie-ben En-ge-lein er-schie-nen bei der Nach-te!"
        ].join("\n")
      }
    ]
  },
  16: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:16",
          "T:Macht hoch die Tür",
          "C:Georg Weissel (1623) / J. A. Freylinghausen (1704)",
          "M:6/4",
          "L:1/4",
          "Q:1/4=126",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:F",
          "[V:1] \"F\"A2 | c2 B A2 G | \"Bb\"F2 G \"F\"A2 c | \"C7\"B2 A G2 G | \"F\"A4 z A |",
          "w: 1.~Macht hoch die Tür, die Tor macht weit, es kommt der Herr der Herr-lich-keit, ein",
          "[V:2] F2 | A2 G F2 E | D2 E F2 A | G2 F E2 E | F4 z F |",
          "[V:1] \"F\"c2 c \"C\"G2 G | \"F\"A2 A \"C\"E2 E | \"Dm\"F2 G \"G7\"A2 =B | \"C\"c4 z G |",
          "w: Kö-nig al-ler Kö-nig-reich, ein Hei-land al-ler Welt zu-gleich, der",
          "[V:2] A2 A E2 E | F2 F C2 C | D2 E F2 D | E4 z E |",
          "[V:1] \"F\"A2 A \"C\"G2 G | \"F\"A2 A \"C\"G2 G | \"Dm\"F2 G \"Bb\"A2 B | \"F\"c2 A \"C7\"G2 G | \"F\"F4 |]",
          "w: Heil und Le-ben mit sich bringt; der-hal-ben jauchzt, mit Freu-den singt: Ge-lo-bet sei mein Gott!",
          "[V:2] F2 F E2 E | F2 F E2 E | D2 E F2 G | A2 F E2 E | F4 |]"
        ].join("\n")
      }
    ]
  },
  17: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:17",
          "T:Was soll das bedeuten?",
          "C:Aus Schlesien (1842)",
          "M:3/4",
          "L:1/8",
          "Q:1/4=108",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:G",
          "[V:1] |: \"G\"B2 B2 c2 | d4 B2 | \"D7\"A2 A2 B2 | \"G\"G4 z2 :| \"D7\"A2 A2 B2 | c4 z2 |",
          "w: 1.~Was soll das be-deu-ten? Es ta-get ja schon. Schaut nur da-her!",
          "[V:2] |: G2 G2 A2 | B4 G2 | F2 F2 D2 | G4 z2 :| F2 F2 G2 | A4 z2 |",
          "[V:1] \"D7\"A2 A2 B2 | c4 B2 | \"G\"d2 d2 B2 | \"D7\"c2 B2 A2 | \"G\"G4 z2 |]",
          "w: Schaut nur da-her! Wie glän-zen die Stern-lein je län-ger je mehr.",
          "[V:2] F2 F2 G2 | A4 G2 | B2 B2 G2 | A2 G2 F2 | G4 z2 |]"
        ].join("\n")
      }
    ]
  },
  18: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:18",
          "T:Engel haben Himmelslieder",
          "C:Französische Volksweise (18. Jh.)",
          "M:4/4",
          "L:1/8",
          "Q:1/4=104",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:F",
          "[V:1] \"F\"A2 A2 A2 c2 | \"C7\"c3 B \"F\"A4 | \"F\"A2 G2 A2 c2 | \"C7\"A3 G \"F\"F4 |",
          "w: 1.~En-gel ha-ben Him-mels-lie-der auf den Fel-dern an-ge-stimmt,",
          "[V:2] F2 F2 F2 A2 | E3 G F4 | F2 E2 F2 A2 | E3 E F4 |",
          "[V:1] \"F\"c4 dcBA | \"C\"B4 cBAG | \"Dm\"A4 BAGF | \"C\"G3 C C4 | \"F\"F2 G2 A2 B2 | \"C7\"A4 \"F\"G4 | F4 z4 |]",
          "w: Glo- - - - - - - - - - - - - - - ria in ex-cel-sis De-o!",
          "[V:2] A4 F4 | G4 E4 | F4 D4 | E3 C C4 | D2 E2 F2 G2 | F4 E4 | F4 z4 |]"
        ].join("\n")
      }
    ]
  },
  19: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:19",
          "T:O Tannenbaum",
          "C:August Zarnack (1819) / Ernst Anschütz (1824)",
          "M:3/4",
          "L:1/8",
          "Q:1/4=96",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:G",
          "[V:1] D2 | \"G\"G3 G G2 | \"D7\"A4 B2 | \"G\"B3 B B2 | \"C\"A2 B2 c2 | \"D7\"F2 A2 G2 | \"G\"G4 z d |",
          "w: 1.~O Tan-nen-baum, o Tan-nen-baum, wie treu sind dei-ne Blät-ter! Du",
          "[V:2] D2 | B,3 B, D2 | F4 G2 | G3 G G2 | E2 G2 A2 | D2 F2 D2 | B,4 z B |",
          "[V:1] \"Em\"d2 B2 e2 | \"D\"d3 c c2 | \"D7\"c2 A2 d2 | \"G\"c3 B B2 | \"G\"D2 G3 G | \"D7\"G2 A4 | \"G\"B3 B B2 | \"D7\"A2 B2 c2 | \"G\"G4 |]",
          "w: grünst nicht nur zur Som-mers-zeit, nein auch im Win-ter, wenn es schneit, o Tan-nen-baum, o Tan-nen-baum, wie treu sind dei-ne Blät-ter!",
          "[V:2] B2 G2 G2 | F3 A A2 | A2 F2 F2 | G3 D D2 | B,2 B,3 D | D2 F4 | G3 G G2 | F2 G2 A2 | B,4 |]"
        ].join("\n")
      },
      {
        id: "piano",
        label: "Klaviernoten (Satz)",
        abc: [
          "X:19",
          "T:O Tannenbaum (Klavier)",
          "M:3/4",
          "L:1/8",
          "Q:1/4=96",
          "%%staves {RH LH}",
          "V:RH clef=treble",
          "V:LH clef=bass",
          "K:G",
          "[V:RH] D2 | [B,G]3 [B,G] [DG]2 | [FA]4 [GB]2 | [GB]3 [GB] [GB]2 | [EA]2 [GB]2 [Ec]2 | [CF]2 [FA]2 [DG]2 | [B,G]4 z [Bd] |",
          "[V:LH] z2 | G,,2 D,2 B,,2 | D,2 A,2 G,2 | G,,2 D,2 G,2 | C,2 E,2 A,,2 | D,2 D,,2 G,,2 | G,4 z2 |",
          "[V:RH] [Bd]2 [GB]2 [Ge]2 | [Fd]3 [Ac] [Ac]2 | [Ac]2 [FA]2 [Ad]2 | [Ac]3 [GB] [GB]2 | D2 [B,G]3 [DG] | [DG]2 [FA]4 | [GB]3 [GB] [GB]2 | [FA]2 [GB]2 [Ac]2 | [B,G]4 |]",
          "[V:LH] E,2 G,2 C,2 | D,2 F,2 A,2 | D,2 F,2 D,2 | G,,2 D,2 G,2 | z2 G,,2 B,,2 | D,2 D,4 | G,,2 D,2 G,2 | D,2 D,,2 D,2 | G,,4 |]"
        ].join("\n")
      }
    ]
  },
  20: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:20",
          "T:Susani (Vom Himmel hoch, o Englein kommt!)",
          "C:Kölner Gesangbuch (1623)",
          "M:6/4",
          "L:1/4",
          "Q:1/4=126",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:F",
          "[V:1] \"F\"c2 c c2 d | c2 A F2 F | \"Bb\"B3 \"F\"A3 | \"C\"G3 \"F\"F3 | \"F\"A2 G A2 G | \"Bb\"F2 G \"F\"A2 c | \"C7\"G2 A B2 G | \"F\"A2 F \"C\"G2 C | \"F\"F3 |]",
          "w: 1.~Vom Him-mel hoch, o Eng-lein kommt! Ei-a, ei-a! Su-sa-ni, su-sa-ni, su-sa-ni! Kommt singt und klingt, kommt pfeift und trombt! Hal-le-lu-ja!",
          "[V:2] A2 A A2 B | A2 F C2 C | D3 F3 | E3 C3 | F2 E F2 E | D2 E F2 A | E2 F G2 E | F2 C E2 C | C3 |]"
        ].join("\n")
      }
    ]
  },
  21: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:21",
          "T:Du lieber, heilger, frommer Christ",
          "C:Ernst Moritz Arndt (1818) / Gottlob Siegert (1821)",
          "M:4/4",
          "L:1/8",
          "Q:1/4=88",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:G",
          "[V:1] \"G\"D2 | G3 G B2 G2 | \"D7\"F2 A2 G2 D2 | \"C\"E2 G2 \"D7\"F2 A2 | \"G\"G4 z2 D2 |",
          "w: 1.~Du lie-ber, heil-ger, from-mer Christ, der für uns Kin-der kom-men ist, da-",
          "[V:2] B,2 | B,3 B, D2 B,2 | D2 F2 D2 B,2 | C2 E2 D2 C2 | B,4 z2 B,2 |",
          "[V:1] \"G\"B3 B d2 B2 | \"D7\"A2 c2 \"G\"B2 G2 | \"C\"E2 G2 \"D7\"F2 A2 | \"G\"G4 z2 |]",
          "w: mit wir sol-len weiß und rein und rech-te Kin-der Got-tes sein.",
          "[V:2] D3 D G2 D2 | F2 A2 G2 D2 | C2 E2 D2 C2 | B,4 z2 |]"
        ].join("\n")
      }
    ]
  },
  22: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:22",
          "T:Gelobet seist du, Jesu Christ",
          "C:Martin Luther / Johann Walter (1524)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=96",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:G",
          "[V:1] \"G\"G G G A | \"D\"F2 \"G\"G2 | \"C\"E G \"D\"A G | \"G\"B2 z d | \"Em\"d B \"C\"c d | \"G\"B2 \"D\"A2 | \"G\"G2 \"C\"E G | \"D\"F2 \"G\"G2 | \"C\"G A \"D\"F2 | \"G\"G4 |]",
          "w: 1.~Ge-lo-bet seist du, Je-su Christ, daß du Mensch ge-bo-ren bist von ei-ner Jung-frau. Das ist wahr, des freu-et sich der En-gel Schar. Hal-le-lu-ja!",
          "[V:2] B, D D D | D2 B,2 | C E F D | G2 z G | G G E F | G2 F2 | D2 C E | D2 B,2 | E D D2 | B,4 |]"
        ].join("\n")
      }
    ]
  },
  23: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:23",
          "T:Alle Jahre wieder",
          "C:Wilhelm Hey (1837) / Friedrich Silcher (1842)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=92",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:F",
          "[V:1] \"F\"A>B c A | \"C7\"G2 \"F\"F2 | \"Bb\"G>A B G | \"F\"A2 z2 | \"F\"c>d c B | \"C7\"A2 G2 | \"F\"F>G A G | \"F\"F2 z2 |]",
          "w: 1.~Al-le Jah-re wie-der kommt das Chri-stus-kind, auf die Er-de nie-der, wo wir Men-schen sind.",
          "[V:2] F>G A F | E2 C2 | D>E F E | F2 z2 | A>B A G | F2 E2 | C>E F E | F2 z2 |]"
        ].join("\n")
      },
      {
        id: "piano",
        label: "Klaviernoten (Satz)",
        abc: [
          "X:23",
          "T:Alle Jahre wieder (Klavier)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=92",
          "%%staves {RH LH}",
          "V:RH clef=treble",
          "V:LH clef=bass",
          "K:F",
          "[V:RH] [FA]>[GB] [Ac] [FA] | [EG]2 [CF]2 | [DFG]>[FA] [GB] [EG] | [FA]2 z2 | [Ac]>[Bd] [Ac] [GB] | [FA]2 [EG]2 | [CF]>[EG] [FA] [EG] | [CF]2 z2 |]",
          "[V:LH] F,2 F,2 | C,2 F,,2 | B,,2 C,2 | F,2 z2 | F,2 C,2 | F,2 C,2 | A,,2 C,2 | F,,2 z2 |]"
        ].join("\n")
      }
    ]
  },
  24: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöte / Gitarre",
        abc: [
          "X:24",
          "T:Luleise, still mein Kind (Lulajże, Jezuniu)",
          "C:Polnisches Weihnachtslied (17. Jh.)",
          "M:3/4",
          "L:1/8",
          "Q:1/4=88",
          "K:C",
          "\"C\"E2 E2 E2 | \"G\"G2 F2 E2 | \"G\"D2 D2 D2 | \"C\"F2 E2 D2 | \"C\"E2 E2 E2 | \"G\"G2 F2 E2 | \"C\"E4 D2 | C4 z2 |",
          "w: 1.~Lu-lei-se, still mein Kind, hör auf zu wei-nen, weckt dich der hel-le Stern mit sei-nem Schei-nen?",
          "\"F\"A2 A2 A2 | \"C\"G2 F2 E2 | \"G\"D2 D2 D2 | \"C\"F2 E2 D2 | \"F\"A2 A2 A2 | \"C\"G2 F2 E2 | \"G\"D4 D2 | \"C\"C4 z2 |]",
          "w: Lu-lei-se, Got-tes-sohn, sei end-lich stil-le, daß du hier lie-gen mußt, ist Got-tes Wil-le."
        ].join("\n")
      }
    ]
  },
  25: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöte / Melodie",
        abc: [
          "X:25",
          "T:We Three Kings of Orient Are",
          "C:John Henry Hopkins Jr. (1857)",
          "M:3/4",
          "L:1/4",
          "Q:1/4=120",
          "K:Em",
          "\"Em\"B2 A | G2 E | F G F | \"Em\"E3 | B2 A | G2 E | F G F | \"Em\"E3 |",
          "w: We three kings of O-rient are, bear-ing gifts we tra-verse a-far,",
          "\"G\"G2 G | \"D\"A2 A | \"G\"B2 B | d c B | \"Em\"A B A | \"B7\"G2 F | \"Em\"E3 |",
          "w: field and foun-tain, moor and moun-tain, fol-low-ing yon-der star.",
          "\"D7\"F2 A | \"G\"G2 G | G2 D | \"C\"G2 E | \"G\"G3 | G2 G | G2 D | \"C\"G2 E | \"G\"G3 |",
          "w: O star of won-der, star of might, star with roy-al beau-ty bright,",
          "\"Em\"G2 A | \"Am\"B2 A | \"G\"G2 A | \"D\"B2 A | \"Em\"G2 G | \"C\"E2 G | \"G\"G3 |]",
          "w: west-ward lead-ing, still pro-ceed-ing, guide us to thy per-fect light."
        ].join("\n")
      }
    ]
  },
  26: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten-Vorspiel & Lied",
        abc: [
          "X:26",
          "T:Wir sagen euch an den lieben Advent",
          "C:Maria Ferschl / Heinrich Rohr (1954)",
          "M:3/4",
          "L:1/4",
          "Q:1/4=112",
          "%%staves (1 2)",
          "V:1 clef=treble name=\"1. Flöte / Singstimme\"",
          "V:2 clef=treble name=\"2. Flöte (Vor-/Zwischenspiel)\"",
          "K:F",
          "P:Lied",
          "[V:1] \"F\"C | F G A | \"C7\"G2 A | \"F\"F2 C | F G A | \"C7\"G2 A | \"F\"F2 F |",
          "w: 1.~Wir sa-gen euch an den lie-ben Ad-vent. Se-het, die er-ste Ker-ze brennt!",
          "[V:2] C | C E F | E2 F | C2 C | C E F | E2 F | C2 D |",
          "[V:1] \"Bb\"d2 c | \"F\"A2 F | \"C7\"G2 A | \"F\"F2 z | \"F\"A A B | c2 A | \"C7\"G G A | \"F\"F2 |]",
          "w: Freut euch, ihr Chri-sten, freu-et euch sehr! Schon ist na-he der Herr.",
          "[V:2] B2 A | F2 D | E2 F | C2 z | F F G | A2 F | E E F | C2 |]",
          "P:Vor- und Zwischenspiel (2 Blockflöten)",
          "[M:6/4]",
          "[V:1] \"F\"C | F2 G A2 B | c3- c2 A | \"Bb\"d2 c B2 A | \"C7\"G3- G2 z |]",
          "[V:2] C | A,2 E F2 G | A3- A2 F | B2 A G2 F | E3- E2 z |]"
        ].join("\n")
      }
    ]
  },
  27: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (3-stimmig)",
        abc: [
          "X:27",
          "T:Maria durch ein'n Dornwald ging",
          "C:16. Jahrhundert / Eichsfeld",
          "M:4/4",
          "L:1/8",
          "Q:1/4=84",
          "%%staves 1 2 3",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "V:3 clef=treble name=\"3. Flöte\"",
          "K:Dm",
          "[V:1] \"Dm\"D2 | F2 G2 A2 A2 | \"Bb\"B2 d2 \"Am\"A4 | z2 c2 B2 A2 | \"Gm\"G4 \"Dm\"F4 |",
          "w: 1.~Ma-ri-a durch ein'n Dorn-wald ging, Ky-ri-e-e-leis!",
          "[V:2] D2 | D2 E2 F2 F2 | F2 F2 E4 | z2 A2 G2 F2 | E4 D4 |",
          "[V:3] A,2 | A,2 C2 D2 D2 | D2 B,2 C4 | z2 E2 D2 D2 | B,4 A,4 |",
          "[V:1] z2 D2 F2 G2 | \"Dm\"A2 A2 \"Bb\"B2 d2 | \"Am\"A4 z2 c2 | \"Gm\"B2 A2 \"A7\"G2 E2 | \"Dm\"D6 |]",
          "w: Ma-ri-a durch ein'n Dorn-wald ging, der hat in sieb'n Jahr kein Laub ge-tra-gen. Je-sus und Ma-ri-a.",
          "[V:2] z2 D2 D2 E2 | F2 F2 F2 F2 | E4 z2 A2 | G2 F2 E2 ^C2 | D6 |]",
          "[V:3] z2 A,2 A,2 C2 | D2 D2 D2 B,2 | C4 z2 E2 | D2 D2 B,2 A,2 | A,6 |]"
        ].join("\n")
      }
    ]
  },
  28: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöten (2-stimmig)",
        abc: [
          "X:28",
          "T:O du fröhliche",
          "C:Sizilianische Volksweise / J. D. Falk (1815)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=96",
          "%%staves 1 2",
          "V:1 clef=treble name=\"1. Flöte / Melodie\"",
          "V:2 clef=treble name=\"2. Flöte\"",
          "K:C",
          "[V:1] \"C\"G2 A2 | G3/2 F/ E F | \"C\"G2 \"G\"A2 | \"C\"G3 z | \"C\"c2 c2 | \"G\"d2 c B | \"C\"c4 |",
          "w: 1.~O du fröh-li-che, o du se-li-ge, gna-den-brin-gen-de Weih-nachts-zeit!",
          "[V:2] E2 F2 | E3/2 D/ C D | E2 F2 | E3 z | E2 G2 | F2 E D | E4 |",
          "[V:1] \"G\"G3/2 A/ G A | \"C\"B c \"G\"d2 | \"C\"c3/2 B/ c d | \"G\"B2 A2 | \"C\"G2 \"F\"A2 | \"C\"G F \"G7\"E D | \"C\"C4 |]",
          "w: Welt ging ver-lo-ren, Christ ist ge-bo-ren: freu-e, freu-e dich, o Chri-sten-heit!",
          "[V:2] B,3/2 C/ B, C | D E F2 | E3/2 D/ E F | D2 C2 | E2 F2 | E D C B, | C4 |]"
        ].join("\n")
      },
      {
        id: "piano",
        label: "Klaviernoten (Satz)",
        abc: [
          "X:28",
          "T:O du fröhliche (Klavier)",
          "M:4/4",
          "L:1/4",
          "Q:1/4=96",
          "%%staves {RH LH}",
          "V:RH clef=treble",
          "V:LH clef=bass",
          "K:C",
          "[V:RH] [EG]2 [FA]2 | [EG]3/2 [DF]/ [CE] [DF] | [EG]2 [FA]2 | [EG]3 z | [Ec]2 [Gc]2 | [Fd]2 [Ec] [DB] | [Ec]4 |",
          "[V:LH] C,2 F,2 | C,2 C,2 | C,2 F,2 | C,3 z | C,2 E,2 | G,2 G,,2 | C,4 |",
          "[V:RH] [B,G]3/2 [CA]/ [B,G] [CA] | [DB] [Ec] [Fd]2 | [Ec]3/2 [DB]/ [Ec] [Fd] | [DB]2 [CA]2 | [EG]2 [FA]2 | [EG] [DF] [CE] [B,D] | [CE]4 |]",
          "[V:LH] G,2 G,2 | G,2 G,2 | C,2 C,2 | G,2 D,2 | E,2 F,2 | G,2 G,,2 | C,4 |]"
        ].join("\n")
      }
    ]
  },
  29: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöte / Melodie",
        abc: [
          "X:29",
          "T:Komm, wir gehn nach Bethlehem",
          "C:Aus Böhmen (Tschechien)",
          "M:2/2",
          "L:1/4",
          "Q:1/2=76",
          "K:F",
          "\"F\"F G A2 | \"C7\"G A B2 | \"F\"c/B/ c/B/ c/B/ c/B/ | \"F\"c A F2 |",
          "w: 1.~Komm, wir gehn nach Beth-le-hem, di-del-du-del di-del-du-del di-del-du-del-dei!",
          "\"F\"F3/2 G/ A2 | \"C7\"G3/2 A/ B2 | \"F\"c A \"C7\"G E | \"F\"F4 |]",
          "w: Je-su-lein, Her-re mein, wie-gen wol-len wir dich gar fein."
        ].join("\n")
      }
    ]
  },
  30: {
    defaultMode: "recorder",
    parts: [
      {
        id: "recorder",
        label: "Blockflöte / Glockenspiel & Lied",
        abc: [
          "X:30",
          "T:Bimmelt was die Straß' entlang",
          "C:Bearb. Richard Rudolf Klein",
          "M:4/4",
          "L:1/8",
          "Q:1/4=108",
          "%%staves 1 2",
          "V:1 clef=treble name=\"Gesang / Blockflöte\"",
          "V:2 clef=treble name=\"Glockenspiel (Vor-/Nachspiel)\"",
          "K:G",
          "[V:1] \"G\"B2 B A G2 G2 | \"D7\"A2 A G F4 | \"G\"B2 B A G2 G2 | \"D7\"A2 A F \"G\"G4 |",
          "w: 1.~Bim-melt was die Straß' ent-lang, kling und klang und kling und klang.",
          "[V:2] d2 B2 d2 B2 | c2 A2 d4 | d2 B2 d2 B2 | c2 A2 G4 |",
          "[V:1] \"G\"d2 d B \"C\"c2 c2 | \"D7\"c2 c A \"G\"B4 | \"G\"B2 B A \"D7\"F2 A2 | \"G\"G4 z4 |]",
          "w: Hält ein Schlit-ten vor dem Tor, und ein Schim-mel schnauft da-vor.",
          "[V:2] d2 B2 e2 c2 | c2 A2 d4 | d2 B2 c2 A2 | G4 z4 |]"
        ].join("\n")
      }
    ]
  }
};
