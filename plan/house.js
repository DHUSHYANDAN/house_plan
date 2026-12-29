// SINGLE SOURCE OF TRUTH for Plot 54 duplex. Units: feet. Edit numbers here only.
// Road is SOUTH (per DTCP layout, Maruthi Nagar Ph-II). Building coords: x = across width (0 = WEST / Plot 53 side),
// y = depth from FRONT (south) face of building, increasing to NORTH.
window.HOUSE = {
  plot: { w: 30, d: 63.5, name: "Plot 54" },
  road: { w: 30 },
  facing: "SOUTH (30' road on south side, per approved layout)",
  zone: 36.25,                                               // house zone depth from road; rest (north) = future zone
  setback: { front: 5, rear: 0.4167, left: 0.4167, right: 0.4167 },  // front 5' (DTCP front) for steps + car ramp; 5" elsewhere
  building: { x: 0.4167, y: 5, w: 29.167, d: 30.833 },       // 29'2" x 30'10" = 899 sq ft per floor
  wall: { ext: 0.75, int: 0.375, h: 10, slab: 0.5, sill: 3, lintel: 7, parapet: 3.5 },
  floors: [ { id: "GF", name: "Ground Floor", z: 1.5 }, { id: "FF", name: "First Floor", z: 11.5 } ],
  stair: { risers: 18, tread: 0.8333 },
  future: { x: 0.4167, y: 36.667, w: 29.167, d: 26.417 },    // plot coords: future block (~770 sq ft)

  rooms: [
    // ---------- GROUND FLOOR ----------
    { f: "GF", id: "park",   n: "Car Parking / Porch", t: "park",    x: 0,  y: 0,    w: 10,    d: 14,     out: true },
    { f: "GF", id: "hall",   n: "Hall",               t: "hall",    x: 10, y: 0,    w: 11,    d: 14 },
    { f: "GF", id: "kitchen",n: "Kitchen",            t: "kitchen", x: 21, y: 0,    w: 8.167, d: 10 },
    { f: "GF", id: "pooja",  n: "Pooja",              t: "pooja",   x: 21, y: 10,   w: 8.167, d: 4 },
    { f: "GF", id: "stair",  n: "Staircase",          t: "stair",   x: 0,  y: 14,   w: 8,     d: 11 },
    { f: "GF", id: "dining", n: "Dining",             t: "dining",  x: 8,  y: 14,   w: 21.167,d: 5.5 },
    { f: "GF", id: "bed",    n: "Master Bedroom",     t: "bed",     x: 8,  y: 19.5, w: 13,    d: 11.333 },
    { f: "GF", id: "cbath",  n: "Common Bath",        t: "bath",    x: 21, y: 19.5, w: 8.167, d: 6 },
    { f: "GF", id: "court",  n: "Open Court (shaft)", t: "shaft",   x: 21, y: 25.5, w: 8.167, d: 5.333, out: true },
    { f: "GF", id: "store",  n: "Dress / Store",      t: "dress",   x: 0,  y: 25,   w: 8,     d: 5.833 },
    // ---------- FIRST FLOOR ----------
    { f: "FF", id: "balc",   n: "Front Balcony",      t: "balcony", x: 0,    y: 0,    w: 29.167, d: 3,    out: true },
    { f: "FF", id: "bed1",   n: "Master Bedroom 1",   t: "bed",     x: 0,    y: 3,    w: 13,     d: 11 },
    { f: "FF", id: "bath1",  n: "Bath (Bed 1)",       t: "bath",    x: 13,   y: 3,    w: 5.5,    d: 6.5 },
    { f: "FF", id: "dress1", n: "Dress (Bed 1)",      t: "dress",   x: 13,   y: 9.5,  w: 5.5,    d: 4.5 },
    { f: "FF", id: "lounge", n: "Family Lounge",      t: "lounge",  x: 18.5, y: 3,    w: 10.667, d: 16.5 },
    { f: "FF", id: "stair",  n: "Staircase",          t: "stair",   x: 0,    y: 14,   w: 8,      d: 11 },
    { f: "FF", id: "lobby",  n: "Lobby",              t: "lobby",   x: 8,    y: 14,   w: 10.5,   d: 5.5 },
    { f: "FF", id: "bed2",   n: "Master Bedroom 2",   t: "bed",     x: 8,    y: 19.5, w: 13,     d: 11.333 },
    { f: "FF", id: "bath2",  n: "Bath (Bed 2)",       t: "bath",    x: 21,   y: 19.5, w: 8.167,  d: 6 },
    { f: "FF", id: "court",  n: "Open Court (shaft)", t: "shaft",   x: 21,   y: 25.5, w: 8.167,  d: 5.333, out: true },
    { f: "FF", id: "dress2", n: "Dress (Bed 2)",      t: "dress",   x: 0,    y: 25,   w: 8,      d: 5.833 }
  ],

  // o: "h" = wall along x at y=at (x from a to b); "v" = wall along y at x=at (y from a to b)
  // k: door | open | win | vent | rail.  full:true = no lintel.  sw: door swing override (+1/-1)
  openings: [
    { f: "GF", o: "h", at: 0,      a: 0,     b: 10,    k: "open", full: true, n: "Car entry" },
    { f: "GF", o: "v", at: 0,      a: 0,     b: 14,    k: "open", full: true },
    { f: "GF", o: "h", at: 0,      a: 16.5,  b: 20,    k: "door", sw: 1, n: "Main door" },
    { f: "GF", o: "h", at: 0,      a: 11.5,  b: 15.5,  k: "win" },
    { f: "GF", o: "h", at: 0,      a: 23,    b: 27.5,  k: "win" },
    { f: "GF", o: "v", at: 21,     a: 5.5,   b: 9,     k: "door" },
    { f: "GF", o: "v", at: 21,     a: 10.75, b: 13.25, k: "door" },
    { f: "GF", o: "h", at: 14,     a: 10.5,  b: 20.5,  k: "open", n: "Hall-Dining arch" },
    { f: "GF", o: "v", at: 8,      a: 14.5,  b: 17.5,  k: "open" },
    { f: "GF", o: "h", at: 19.5,   a: 9,     b: 11.75, k: "door" },
    { f: "GF", o: "h", at: 19.5,   a: 22.5,  b: 25,    k: "door" },
    { f: "GF", o: "h", at: 25.5,   a: 23,    b: 27,    k: "vent" },
    { f: "GF", o: "v", at: 21,     a: 26.25, b: 29.75, k: "win" },
    { f: "GF", o: "h", at: 30.833, a: 11,    b: 17,    k: "win" },
    { f: "GF", o: "v", at: 8,      a: 26,    b: 28.5,  k: "door" },

    { f: "FF", o: "h", at: 0,      a: 0,     b: 29.167, k: "rail" },
    { f: "FF", o: "v", at: 0,      a: 0,     b: 3,     k: "rail" },
    { f: "FF", o: "v", at: 29.167, a: 0,     b: 3,     k: "rail" },
    { f: "FF", o: "h", at: 3,      a: 2,     b: 7,     k: "win" },
    { f: "FF", o: "h", at: 3,      a: 8.5,   b: 11.5,  k: "door" },
    { f: "FF", o: "h", at: 3,      a: 14.5,  b: 17,    k: "vent" },
    { f: "FF", o: "h", at: 3,      a: 20,    b: 23.5,  k: "door" },
    { f: "FF", o: "h", at: 3,      a: 24.5,  b: 28,    k: "win" },
    { f: "FF", o: "v", at: 13,     a: 10.25, b: 12.75, k: "door" },
    { f: "FF", o: "h", at: 9.5,    a: 14.25, b: 16.75, k: "door" },
    { f: "FF", o: "h", at: 14,     a: 9,     b: 11.75, k: "door" },
    { f: "FF", o: "v", at: 8,      a: 14.5,  b: 17.5,  k: "open", full: true },
    { f: "FF", o: "v", at: 18.5,   a: 14.75, b: 19,    k: "open" },
    { f: "FF", o: "h", at: 19.5,   a: 10,    b: 12.75, k: "door" },
    { f: "FF", o: "v", at: 21,     a: 20.5,  b: 23,    k: "door" },
    { f: "FF", o: "v", at: 21,     a: 26.25, b: 29.75, k: "win" },
    { f: "FF", o: "h", at: 30.833, a: 11,    b: 17,    k: "win" },
    { f: "FF", o: "h", at: 25.5,   a: 23,    b: 27,    k: "vent" },
    { f: "FF", o: "v", at: 8,      a: 26,    b: 28.5,  k: "door" }
  ],

  furn: [
    { f: "GF", t: "car",      x: 1.8,  y: -1,   w: 5.9, d: 14.5, h: 4.8 },
    { f: "GF", t: "sofa",     x: 18.1, y: 1.5,  w: 2.5, d: 7,   h: 2.8 },
    { f: "GF", t: "tv",       x: 10.5, y: 2,    w: 1.2, d: 5.5, h: 2.2 },
    { f: "GF", t: "table",    x: 13,   y: 15,   w: 5,   d: 3,   h: 2.5 },
    { f: "GF", t: "bed",      x: 8.3,  y: 22.5, w: 6.5, d: 5,   h: 1.8 },
    { f: "GF", t: "wardrobe", x: 0.8,  y: 28.5, w: 6.4, d: 1.8, h: 7 },
    { f: "GF", t: "counter",  x: 21.3, y: 0.8,  w: 7.1, d: 2,   h: 2.8 },
    { f: "GF", t: "counter",  x: 26.4, y: 2.8,  w: 2,   d: 6,   h: 2.8 },
    { f: "GF", t: "shelf",    x: 24,   y: 12.5, w: 3,   d: 1.2, h: 3 },
    { f: "FF", t: "bed",      x: 0.8,  y: 6,    w: 6.5, d: 5,   h: 1.8 },
    { f: "FF", t: "wardrobe", x: 16.4, y: 9.8,  w: 1.8, d: 3.8, h: 7 },
    { f: "FF", t: "sofa",     x: 26.3, y: 7,    w: 2.5, d: 7,   h: 2.8 },
    { f: "FF", t: "bed",      x: 8.3,  y: 22.5, w: 6.5, d: 5,   h: 1.8 },
    { f: "FF", t: "wardrobe", x: 0.8,  y: 28.5, w: 6.4, d: 1.8, h: 7 }
  ],

  site: {
    neighbors: [
      { n: "Plot 53 (WEST) – neighbour", x: -30, w: 30, d: 63, house: true },
      { n: "Plot 55 (EAST) – neighbour", x: 30,  w: 30, d: 64, house: true }
    ],
    rear: { n: "NORTH – S.No. 145/2 / 146/2 boundary (verify on site)", d: 14 }
  },

  minClear: { bed: [10, 11], bath: [4, 5.5], kitchen: [6.5, 9], park: [9, 13], stair: [7, 10], pooja: [3.5, 4], hall: [10, 12], dining: [4.5, 10] },

  colors: {
    park: "#bdbdbd", hall: "#f3e3c3", dining: "#f6edd4", pooja: "#ffe08a", bath: "#bfe9e4", bed: "#cfe0f5",
    kitchen: "#f9d3b5", stair: "#d9d9d9", shaft: "#a9c7a0", utility: "#d6e6d0", balcony: "#e8d9c4",
    lounge: "#f1e2c8", lobby: "#efe7d8", dress: "#e3d9f2"
  }
};
