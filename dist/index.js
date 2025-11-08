import {} from "./interfaces/hero.interface.js";
import {} from "./interfaces/product.interface.js";
function getUserInfo(name, age) {
    return `User ${name} is ${age} years old.`;
}
console.log(getUserInfo("Nika", 22));
function calculateTotalPrice(products) {
    const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
    console.log(`Total price: ${totalPrice}`);
    if (totalPrice > 100) {
        console.log("Discount available!");
    }
}
const products = [
    { name: "Laptop", price: 50 },
    { name: "Mouse", price: 30 },
    { name: "Keyboard", price: 40 },
];
calculateTotalPrice(products);
function levelUp(hero) {
    if (hero.age > 30) {
        hero.level = "Pro";
    }
    else {
        hero.level = "Newbie";
    }
    console.log(`${hero.name} is now level: ${hero.level}`);
}
const hero1 = {
    name: "Batman",
    age: 35,
    power: "Stealth",
};
levelUp(hero1);
function getFirstElement(array) {
    return array[0];
}
const numbers = [1, 2, 3, 4, 5];
const firstNumber = getFirstElement(numbers);
console.log(`First number: ${firstNumber}`);
const strings = ["apple", "banana", "cherry"];
const firstString = getFirstElement(strings);
console.log(`First string: ${firstString}`);
//# sourceMappingURL=index.js.map