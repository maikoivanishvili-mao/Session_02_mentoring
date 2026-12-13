// კაფე
const cafeName = "corner";
let cafeisOpen = true;
const cafeLocation = "Tbilisi";
const lattePrice = 5;
const cappuccinoPrice = 4;
let espressoPrice = 3;
espressoPrice = 3 + 1;
let cafeMenu = ["latte", "cappuccino", "espresso", "americano"];
let customerCount = 0;
customerCount = 0 + 1;
let customername = "maiko";
let cupCount = 0;
cupCount = 0 + 1;
let totalPrice = 0;
let ispaid = true;
totalPrice = lattePrice; 
totalPrice = cappuccinoPrice;
totalPrice = espressoPrice;
console.log(`typeof cafeName: ${typeof cafeName}`);
console.log(`typeof cafeisOpen: ${typeof cafeisOpen}`);
console.log(`typeof cafeLocation: ${typeof cafeLocation}`);
console.log(`typeof lattePrice: ${typeof lattePrice}`);
console.log(`typeof cappuccinoPrice: ${typeof cappuccinoPrice}`);
console.log(`typeof espressoPrice: ${typeof espressoPrice}`);
console.log(`typeof cafeMenu: ${typeof cafeMenu}`);
console.log(`typeof customerCount: ${typeof customerCount}`);
console.log(`typeof customername: ${typeof customername}`);
console.log(`typeof cupCount: ${typeof cupCount}`);
console.log(`typeof totalPrice: ${typeof totalPrice}`);
console.log(`typeof ispaid: ${typeof ispaid}`);
console.log(`============ corner cafe ============
    customer name: ${customername}
    customer count: ${customerCount}
    cup count: ${cupCount}
    total price: ${totalPrice}
    paid: ${ispaid ? "yes" : "no"}
    ==============
    thank you for visiting ${customername}`);