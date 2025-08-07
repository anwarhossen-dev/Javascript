let price = 28;
const comp_price = price;

 price = 20;

// console.log(price);
// console.log(comp_price);

const products = [30,30,30]
const comp_products = [];
// const comp_products = products;
for(const product of products){
    comp_products.push(product);
}

// console.log(products);
// console.log(comp_products);

comp_products[0] = 15;
products[1] = 55;

// console.log(products);
// console.log(comp_products);

const numbers = [1,2,3,4,8]
//const new_numbers = Array.from(numbers);
// const new_numbers = [].concat(numbers);

const new_numbers = [...numbers];

new_numbers.push(119)
console.log(numbers);
console.log(new_numbers)