// Q2. Online Food Ordering

const menu = {
    Pizza: 200,
    Burger: 120,
    Pasta: 150,
    Coke: 50
};

function calculateBill(orderItems) {
    let prices = orderItems.map(item => {
        if (!(item in menu)) {
            throw new Error(`Invalid item ordered: ${item}`);
        }

        return menu[item];
    });

    let total = prices.reduce((sum, price) => sum + price, 0);

    return total;
}

try {
    let order = ["Pizza", "Burger", "Coke"];
    console.log("Total Bill: ₹" + calculateBill(order));
} catch (error) {
    console.log("Error:", error.message);
}

try {
    let order = ["Pizza", "Burger", "Ice Cream"];
    console.log("Total Bill: ₹" + calculateBill(order));
} catch (error) {
    console.log("Error:", error.message);
}
