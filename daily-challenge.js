let client = "John";

const groceries = {
    fruits: ["pear", "apple", "banana"],
    vegetables: ["tomatoes", "cucumber", "salad"],
    totalPrice: "20$",
    other: {
        paid: true,
        meansOfPayment: ["cash", "creditCard"]
    }
};

// 1. Display the 3 fruits using forEach
const displayGroceries = () => {
    groceries.fruits.forEach(fruit => console.log(fruit));
};

displayGroceries(); //pear, apple, banana

const cloneGroceries = () => {
    let user = client;
    client = "Betty";
    console.log("client:", client); // Betty
    console.log("user:", user);     // John


    // "Copy" of the groceries object
    let shopping = groceries;

    groceries.totalPrice = "35$";
    console.log("shopping.totalPrice:", shopping.totalPrice); // 35$


    groceries.other.paid = false;
    console.log("shopping.other.paid:", shopping.other.paid); // false
};

cloneGroceries();
