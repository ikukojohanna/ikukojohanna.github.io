/*
  YOUR WORKS
  ==========
  This is the only file you need to edit to add, change or remove works.

  Each work is one block between { and }, followed by a comma.
  The list on the website follows the order here: put the newest first.

    title      the name shown in the list
    year       the year
    materials  what it is made of, e.g. "Folding rule, wood, screws" (leave "" for none)
    dimensions optional, e.g. "Variable dimensions" or "120 × 80 × 40 cm"
    place      optional, where it was shown, e.g. "Hillside, 11.07.–09.08.2026"
    folder     the folder inside "images/" that holds this work's photos
    images     the photo file names, in the order they should appear.
               To add a caption, write ["file.jpg", "Your caption"] instead of "file.jpg".
               If you leave the list empty, [], grey placeholders are shown instead.
    text       optional: a text shown with the work, one "..." per paragraph, e.g.
               text: ["First paragraph.", "Second paragraph."],
    links      optional: texts or reviews, shown under the title. Each one is
               ["the words shown", "https://the-address"]. Leave it out if there are none.

  EXAMPLE with real photos (photos in images/copper-siphon-study/):

    {
      title: "Untitled (Copper Siphon Study)",
      year: 2026,
      materials: "Copper tube, pump, glycerin, steel",
      folder: "copper-siphon-study",
      images: [
        "1.jpg",
        ["2.jpg", "Installation view, Kunsthal, 2026"],
        "3.jpg"
      ]
    },

  Photos: use .jpg, .png or .webp, about 2000 px on the longest side.
  File names are best without spaces, e.g. "1.jpg" or "detail-2.jpg".
*/

/* Galleries and spaces: wherever one of these names appears in a work's "Place:" line,
   that whole line links to the website (no arrow; it turns bold when you hover over it). */
window.PLACES = {
  "Hillside": "https://hillside.page",
  "Shore Gallery": "https://shore-gallery.eu",
  "Galerie 1900–2000": "https://galerie1900-2000.com",
  "Sans titre": "https://sanstitre.gallery",
};

window.WORKS = [
  { title: "6 circles, 20 pairs", year: 2026, materials: "Folding rules, wood, screws", dimensions: "Variable dimensions", folder: "6-circles-20-pairs", images: ["1.jpg", "3.jpg", "4.jpg", "5.jpg"] },
  { title: "Of Bodies, Of Cities", year: "11.07.–09.08.2026", materials: "", place: "Hillside, Berlin", folder: "of-bodies-of-cities", images: ["1.jpg", ["2.jpg", "6 circles, 20 pairs, 2026, folding rules, wood, screws, variable dimensions"], "3.jpg", "4.jpg", ["5.jpg", "Untitled, 2026, acrylic on folded canvas, 32×48 cm & Untitled, 2026, acrylic on folded canvas, 31×35 cm"], "6.jpg", "7.jpg", "8.jpg"],
    links: [
      ["Text", "https://hillside.page/wp-content/uploads/2026/06/Johanna-Odersky.pdf"],
      ["Press review", "https://www.passe-avant.net/reviews/conditioned-to-duality-johanna-odersky-at-hillside"]
    ] },
  { title: "Everyday Encores", year: "", materials: "", details: "Everyday Encores\n2024\nthree-channel video and sound,\n12 min\n\nNowhere to Stand\n2020\nforged steel\n100 × 100 × 120 cm", dimensions: "", folder: "everyday-encores", images: ["1c.jpg", "video.mp4", "3c.jpg", "video2.mp4", "2b.jpg", "6.jpg"] },
  { title: "Memory Aids", year: "04.11.2022–14.01.2023", materials: "", dimensions: "", place: "Shore Gallery, Vienna", folder: "memory-aids", images: ["1.jpg", "2.jpg", ["3.jpg", "Landscape in Drag (score), 2022, canvas, epoxy clay, wire mesh, steel rings, wood, 110×135 cm"], ["4.jpg", "A Path (score), 2022, canvas, epoxy clay, wire mesh, steel rings, wood, 135×110 cm"], ["5.jpg", "World, Come Back to Me, 2022, oil on folded canvas, 70 × 60 cm"], "7.jpg", ["8.jpg", "As A Minor is to C, 2022, bronze cast, steel rings, spotlights, LEDs, epoxy clay, variable dimensions"], "9.jpg"],
    links: [
      ["Text", "https://shore-gallery.eu/assets/Johanna%20Odersky%20-%20Memory%20Aids%3B%20at%20Shore%20Gallery%20Paper.pdf"]
    ] },
  { title: "Where Water Touches All Around / Spin", hidden: true, year: "", materials: "", dimensions: "", folder: "where-water-touches-all-around", images: [["1.jpg", "Where Water Touches All Around, 2021, folding rules, spray paint, styrofoam, epoxy, 140 × 160 × 160 cm"], "2.jpg", "3-tif.jpg", "3.jpg", "4.jpg", ["7.jpg", "Spin, 2021, video and sound loop, 20 min"], ["5.jpg", "Spin, video still"], ["6.jpg", "Spin, video still"]],
    details: "Where Water Touches All Around\n02.07.–04.07.2021\nLes Urbaines, Lausanne\n\nSpin\n04.09.–16.10.2021\nSans titre, Paris" },
  { title: "Where Water Touches All Around", year: "2021", materials: "Folding rules, spray paint,\nstyrofoam, epoxy", dimensions: "140 × 160 × 160 cm", place: "", folder: "where-water-lausanne", address: "where-water-touches-all-around", /* web address: johannaodersky.com/where-water-touches-all-around/ */ images: ["1.jpg", "2.jpg", "video.mp4"] },
  { title: "Voyeuse", year: "02.04.–02.05.2021", materials: "", dimensions: "", place: "Galerie 1900–2000, Paris\n(organised by Sans titre, Paris)", folder: "voyeuse", images: ["6.jpg", "1.jpg", ["2.jpg", "Study with Lozenges, 2021, coloured pencil on folding rules, thermoplastic, epoxy clay, 180 × 50 cm each"], ["3.jpg", "All Things Nocturnal, 2021, oil on folded canvas, 82 × 56 cm"], "5.jpg", "4.jpg"] },
  { title: "Paintings", listTitle: "Paintings (2020–2021)", year: "2020–2021", materials: "Oil on folded canvas", folder: "paintings-2020-2022", address: "paintings", /* web address: johannaodersky.com/paintings/ */ images: [["1.jpg", "Echolalia, 2021, oil on folded canvas, 85 × 90 cm"], "2.jpg", ["3.jpg", "Adrift in Time with No Land in Sight, 2020, oil on folded canvas, 70 × 65 cm"], "4.jpg", ["7s2.jpg", "Topographical Souvenir I, 2021, oil on folded canvas, 65 × 60 cm"], ["7s1.jpg", "Installation view, left: Pedro Herrero Ferrán, Low Flight, 2021"], ["5.jpg", "Topographical Souvenir II, 2020, oil on folded canvas, 90 × 95 cm"], "5b.jpg", ["9.jpg", "Days, Moons, Seasons, Do Well with a Spinning Mind, 2020, oil on folded canvas, 60 × 60 cm"], ["11.jpg", "Losing Count, 2020, oil on folded canvas, 65 × 75 cm"]], links: [["Text", "paintings-text.pdf"]], draftOnlyImages: ["5b", "9", "11"] /* shown on the draft only */ },
  { title: "Time Keepers", year: "05.09.–17.10.2020", materials: "", dimensions: "", place: "Intersticio, London", folder: "time-keepers", images: ["1.jpg", ["2.jpg", "Types of Clouds I, 2020, oil on folded canvas, 115 × 100 cm"], "3.jpg", "4.jpg", ["5.jpg", "Types of Clouds II, 2020, oil on folded canvas, 55 × 50 cm"], ["6.jpg", "Types of Clouds III, 2020, oil on folded canvas, 110 × 90 cm"], "7.jpg", "8.jpg", ["9.jpg", "Time Keeper I, 2020, watercolor on paper, frame of thermoplastic, silk paper, steel and museum glass, 40 × 60 cm"], "10.jpg", ["11.jpg", "Time Keeper II, 2020, watercolor on paper, frame of thermoplastic, silk paper, steel and museum glass, 40 × 60 cm"], "12.jpg", "13.jpg", ["14.jpg", "Time Keeper III, 2020, watercolor on paper, frame of thermoplastic, silk paper, steel and museum glass, 40 × 40 cm"], "15.jpg"], links: [["Text", "time-keepers-text.pdf"]] },
  { hidden: true, /* hidden for launch, still being worked on */ title: "Held Together by So Little Skin", year: "", materials: "", dimensions: "", folder: "held-together-by-so-little-skin", images: [] },
  { hidden: true, /* hidden for launch, still being worked on */ title: "The Itch", year: "", materials: "", dimensions: "", folder: "the-itch", images: ["1.jpg", "1.5.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg"] },
  { hidden: true, /* hidden for launch, still being worked on */ title: "The Itch", listTitle: "The Itch (sorted)", background: "black", draftOnly: true, year: "2021–2024", materials: "Performance series and album", dimensions: "", folder: "the-itch-sorted", images: ["1d.jpg", "2d.jpg", "3d.jpg", "4d.mp4", "5d.jpg", "6d.jpg", "7d.jpg", "8d.jpg", "9d.jpg", "10d.jpg", "11d.jpg", "12d.jpg", "13d.jpg", "14d.jpg", "15d.jpg"] },
];
