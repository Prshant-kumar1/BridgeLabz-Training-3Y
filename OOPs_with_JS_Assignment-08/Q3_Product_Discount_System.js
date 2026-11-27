// Q3. Product Discount System

function Product(name, price) {
    this.name = name;
    this.price = price;
}

Product.prototype.applyDiscount = function(percent) {
    let discount = this.price * percent / 100;
    return this.price - discount;
};

let product1 = new Product("Laptop", 60000);
let product2 = new Product("Phone", 30000);
let product3 = new Product("Headphones", 5000);

console.log(product1.name + ": ₹" + product1.applyDiscount(10));
console.log(product2.name + ": ₹" + product2.applyDiscount(15));
console.log(product3.name + ": ₹" + product3.applyDiscount(20));

// Abstraction:
// The discount calculation is hidden inside applyDiscount().
// We only need to call the method with the discount percentage.
