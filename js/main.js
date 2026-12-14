const perfumes = [
  {
    name: "Layton",
    brand: "Parfums de Marly",
    price: 250,
    gender: "Men",
    available: true,
    rating: 4.8,
  },
  {
    name: "Aventus",
    brand: "Creed",
    price: 320,
    gender: "Men",
    available: true,
    rating: 4.6,
  },
  {
    name: "Sauvage",
    brand: "Dior",
    price: 150,
    gender: "Men",
    available: false,
    rating: 4.5,
  },
];
console.log(perfumes[0].price);

for (const perfumes of perfumes) {
  console.log(perfumes.name);
}

const affordable = price.filter((price) => price < 250);
