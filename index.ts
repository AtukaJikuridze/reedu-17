import { type IHero, type ISuperHero } from "./interfaces/hero.interface.js";
import { type IProduct } from "./interfaces/product.interface.js";

function getUserInfo(name: string, age: number): string {
  return `User ${name} is ${age} years old.`;
}

console.log(getUserInfo("Nika", 22));

function calculateTotalPrice(products: IProduct[]): void {
  const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
  console.log(`Total price: ${totalPrice}`);

  if (totalPrice > 100) {
    console.log("Discount available!");
  }
}

const products: IProduct[] = [
  { name: "Laptop", price: 50 },
  { name: "Mouse", price: 30 },
  { name: "Keyboard", price: 40 },
];
calculateTotalPrice(products);

function levelUp(hero: ISuperHero): void {
  if (hero.age > 30) {
    hero.level = "Pro";
  } else {
    hero.level = "Newbie";
  }
  console.log(`${hero.name} is now level: ${hero.level}`);
}

const hero1: ISuperHero = {
  name: "Batman",
  age: 35,
  power: "Stealth",
};
levelUp(hero1);

function getFirstElement<T>(array: T[]): T | undefined {
  return array[0];
}

const numbers = [1, 2, 3, 4, 5];
const firstNumber = getFirstElement(numbers);
console.log(`First number: ${firstNumber}`);

const strings = ["apple", "banana", "cherry"];
const firstString = getFirstElement(strings);
console.log(`First string: ${firstString}`);
