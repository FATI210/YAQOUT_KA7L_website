// Edit this file to add / remove products.
const YK_PRODUCTS = {
  hoodies: [
    { id: "hd-01", name: "Collection Hoodie — Minimal Emblem", price: 1200, currency: "TL", img: "assets/img/hero-1.png", tag: "Front print" },
    { id: "hd-02", name: "Collection Hoodie — Dual Showcase", price: 1200, currency: "TL", img: "assets/img/hero-2.png", tag: "Front/Back" },
    { id: "hd-03", name: "Collection Hoodie — Monochrome Pair", price: 1200, currency: "TL", img: "assets/img/hero-3.png", tag: "Classic fit" },
    { id: "hd-04", name: "Collection Hoodie — Team Edition Pair", price: 1200, currency: "TL", img: "assets/img/hero-4.png", tag: "Statement" },
    { id: "hd-05", name: "Collection Hoodie — Heritage Collage", price: 1200, currency: "TL", img: "assets/img/hero-5.png", tag: "Back artwork" },
    { id: "hd-07", name: "Collection Hoodie — Barcelona Pair", price: 1200, currency: "TL", img: "assets/img/collection-7.png", tag: "Front/Back" },
    { id: "hd-08", name: "Collection Hoodie — Palestine Map", price: 1200, currency: "TL", img: "assets/img/collection-8.png", tag: "Back print" },
    { id: "hd-09", name: "Collection Hoodie — Minimal Icons", price: 1200, currency: "TL", img: "assets/img/collection-9.png", tag: "Clean" },
    { id: "hd-10", name: "Collection Hoodie — Triple Layout", price: 1200, currency: "TL", img: "assets/img/collection-10.png", tag: "Message" },
    { id: "hd-11", name: "Collection Hoodie — Poster Back", price: 1200, currency: "TL", img: "assets/img/collection-11.png", tag: "Graphic" }
  ],
  tshirts: [
    { id: "ts-01", name: "T‑Shirt — Black/White Minimal", price: 600, currency: "TL", img: "assets/img/hero-1.png", tag: "Soft cotton" },
    { id: "ts-02", name: "T‑Shirt — Heritage Detail", price: 600, currency: "TL", img: "assets/img/collection-8.png", tag: "Back print" },
    { id: "ts-03", name: "T‑Shirt — Bold Typography", price: 600, currency: "TL", img: "assets/img/collection-10.png", tag: "Front print" }
  ]
};

const YK_SIZES = ["S","M","L","XL","2XL","3XL"];

function ykMoney(amount, currency="TL"){
  return `${amount}${currency}`;
}
