const fs = require("fs");
const prompt = require("prompt-sync")();
//let products = JSON.parse(fs.readFileSync("products.json", "utf-8"));
let products = loadProducts();

// let products = [
//     {name : "laptop" , price : 50000 , inStock : true},
//     {name : "mouse" , price : 1500 , inStock : false}
// ];  

let choice = 0;
while (choice !== 13){

    showMenu();
    choice = Number(prompt("Enter your choice: "));
    if (choice === 1){
        showProducts(products);
    }
    else if (choice === 2){
        addProduct(products);
        console.log("");
        showProducts(products);
    }
    else if (choice === 3){
        let findProduct = getProductName("Enter the name of the product to find: ");
        checkProduct(findProduct, products);
    }
    else if (choice === 4){
        let delProduct = getProductName("Enter the name of the product to delete from the list: ");
        deleteProduct(delProduct, products);
    }
    else if (choice === 5){
        let prodName = getProductName("Enter the name of the product to update: ");
        updateProduct(prodName, products);
    }
    else if (choice === 6){
        showAvailableProducts(products);
    }
    else if (choice === 7){
        let minPrice = getProductPrice("Enter minimum price for the products: ");
        if(isNaN(minPrice) || minPrice < 0){
            console.log("Invalid Price");
        }else{
            showProductsAbovePrice(products, minPrice);
        }
        
    }
    else if (choice === 8){
       showOutOfStockProducts(products);
        
    }
    else if (choice === 9){
        showSummary(products);
        
    }
    else if (choice === 10){
        showMostExpensiveProduct(products);
        
    }
    else if (choice === 11){
        showCheapestProduct(products);
    }
     else if (choice === 12){
        showAveragePrice(products);
        
    }
     else if (choice === 13){
        console.log("Program Ended.");
        
    }
    else{
        console.log("Invalid choice. ");
    }
}





function showProducts(products){
    if (products.length === 0) {
        console.log("No products available.");
        return;
    }

    console.log("Product List:");
    for(let i = 0 ; i < products.length ; i++){
        if(products[i].inStock === true){
            console.log(products[i].name + " - " + products[i].price + " - Available");
        } else{
            console.log(products[i].name + " - " + products[i].price + " - Out of Stock");
        }
    }
}

function addProduct(products){
    let iname = getProductName("Enter name of product: ");
    if(iname === ""){
        console.log("Product name cannot be empty.");
        return;
    }
    for (let i =0 ; i < products.length; i++){
        if( iname === products[i].name){
            console.log("Product already exists.");
            return;
        }
    }
    let iprice = getProductPrice("Enter price of the product: ");
    if(isNaN(iprice) || iprice <= 0){
        console.log("Invalid price.");
        return;
    }
    let inStock = getStockStatus("Is the product available? (yes/no): ");
    // let inStock = inStockInput ;

    // if(inStockInput === "yes"){
    //     inStock = true;
    // }

    let newProduct ={
        name : iname,
        price : iprice,
        inStock : inStock
    };
    products.push(newProduct);
    saveProducts(products);
    console.log("Product added successfully!");
}

function checkProduct(name, products){
    if(name === ""){
        console.log("Product name cannot be empty.");
        return;
    }
    let found = false;
    let status = "Out of Stock";
    for(let i = 0 ;  i < products.length ; i++){
        if( name === products[i].name){
            console.log("Product found!");
            console.log("Name: " + products[i].name);
            console.log("Price: " + products[i].price);
            if(products[i].inStock === true){
                status = "Available";
            }
            
            console.log("Status: " + status);

            found = true;
            break;
        }
    }
    if(found === false){
        console.log("Product not found.");
    }
}

function deleteProduct(name, products){
    if(name === ""){
        console.log("Product name cannot be empty.");
        return;
    }
    let found  = false;

    for(let i = 0 ; i < products.length ; i++){
        if(name === products[i].name){
            products.splice(i, 1);
            saveProducts(products);
            console.log("Product deleted successfully! ");
            found   = true;
            showProducts(products);
            break;
        }
    }
    if(found === false){
        console.log("Product not found.");
    }
}
function updateProduct(name, products) {
    let found = false;

    if(name === ""){

        console.log("Product name cannot be empty.");
        return;
    }
    for (let i = 0; i < products.length; i++) {
        if (name === products[i].name) {
            found = true;

            let newName = getProductName("Enter the new name for the product: ");
            if(newName === ""){
                console.log("Product name cannot be empty.");
                return;
            }

            for (let j = 0; j < products.length; j++) {
                if (j !== i && products[j].name === newName) {
                    console.log("Another product with this name already exists.");
                    return;
                }
            }
            
            let newPrice = getProductPrice("Enter price for the product: ");
            if(isNaN(newPrice) || newPrice <= 0){
                console.log("Invalid price.");
                return;
            }

            let newStock = getStockStatus("Is the product available? (yes/no): ");
            // let newStock = stockInput;
            // if (stockInput === "yes") {
            //     newStock = true;
            // }

            products[i].name = newName;
            products[i].price = newPrice;
            products[i].inStock = newStock;
            saveProducts(products);
            console.log("Product updated successfully!");
            showProducts(products);
            break;
        }
    }

    if (found === false) {
        console.log("Product not found.");
    }
}

function getProductName(message){
    let name = prompt(message).trim().toLowerCase();
    return name;
}

function getProductPrice(message){
    let price = Number(prompt(message));
    return price;
}

function getStockStatus(message){
    let stockInput = prompt(message).trim().toLowerCase();
    if (stockInput === "yes"){
        return true;
    }else{
        return false;
    }
}


function showMenu(){
    console.log("");
    console.log("1. Show Products");
    console.log("2. Add Product");
    console.log("3. Find Product");
    console.log("4. Delete Product");
    console.log("5. Update Product");
    console.log("6. Show Available Products");
    console.log("7. Show Products above Price");
    console.log("8. Show Out of Stock Products");
    console.log("9. Show Summary");
    console.log("10. Show Most Expensive Product");
    console.log("11. Show Cheapest Product");
    console.log("12. Show Average Price");
    console.log("13. Exit");

    return;
}

function showAvailableProducts(products){
    let found = false;
    console.log("Available Products:");
    for (let i = 0; i < products.length; i++) {
        if (products[i].inStock === true) {
            console.log(products[i].name + " - " + products[i].price + " - Available");
            found = true;
        }
    }

    if (found === false) {
        console.log("No available products.");
    }
}

function showProductsAbovePrice(products, minPrice){
    let found  = false;
    for(let i = 0 ; i < products.length ; i++){
        
        if(products[i].price > minPrice){
            if(found === false){
            console.log("Products Above Price:");

        }
            found = true;
             if(products[i].inStock === true){
            console.log(products[i].name + " - " + products[i].price + " - Available");
            } else{
                console.log(products[i].name + " - " + products[i].price + " - Out of Stock");
            }
        }
    }

    if(found === false)
    {
        console.log("No product found above this price.");
    }
        
}

function showOutOfStockProducts(products){
    let found = false;
    for(let i = 0 ; i < products.length ; i++){
        if (products[i].inStock === false){
            if(found === false){
                console.log("Out of Stock Products:");
            }
            console.log(products[i].name + " - " + products[i].price + " - Out of Stock");
            found = true;
        }
    }
    if(found === false){
        console.log("No out of stock products.");
    }
}



function saveProducts(products) {
    fs.writeFileSync("products.json", JSON.stringify(products, null, 2));
}

function loadProducts()
{
    try{
        let data = fs.readFileSync("products.json", "utf-8");
        if(data.trim() === ""){
            return [];
        }
        return JSON.parse(data);
    }catch (error){
        return [];
    }
}

function showSummary(products){
    let totalProducts = products.length;
    let availableCount = 0;
    let outOfStockCount = 0;
    let totalValue = 0;
    for(let i = 0 ; i < products.length ; i++){
        totalValue  = totalValue + products[i].price;

        if(products[i].inStock === true){
            availableCount++;
        }else{
            outOfStockCount++;
        }
    }
    console.log("Product Summary:");
    console.log("Total Products: " + totalProducts);
    console.log("Available Products: " + availableCount);
    console.log("Out of Stock Products: " + outOfStockCount);
    console.log("Total Price Value: " + totalValue);
}

function showMostExpensiveProduct(products){
    if (products.length === 0) {
        console.log("No products available.");
        return;
    }

    let maxPrice = products[0].price;
    let j = 0;
    let stock = "Out of Stock";
    if(products[0].inStock === true){
        stock = "Available";
    }
    for(let i = 1 ; i < products.length ; i++){
        if(products[i].price > maxPrice){
            maxPrice = products[i].price;
            j = i ;
            if(products[i].inStock === true){
                stock = "Available";
            }else{
                stock = "Out of Stock";
            }
        }
    }
    console.log("Most Expensive Product is : ");
    console.log(products[j].name + " - " + products[j].price + " - " + stock);
}

function showCheapestProduct(products){
    if (products.length === 0) {
        console.log("No products available.");
        return;
    }

    let minPrice = products[0].price;
    let j = 0;
    let stock = "Out of Stock";
    if(products[0].inStock === true){
        stock = "Available";
    }
    for(let i = 1 ; i < products.length ; i++){
        if(products[i].price < minPrice){
            minPrice = products[i].price;
            j = i ;
            if(products[i].inStock === true){
                stock = "Available";
            }else{
                stock = "Out of Stock";
            }
        }
    }
    console.log("Cheapest Product is : ");
    console.log(products[j].name + " - " + products[j].price + " - " + stock);

}

function showAveragePrice(products){
     if (products.length === 0) {
        console.log("No products available.");
        return;
    }
    let totalValue = products[0].price;
    for(let i = 1 ; i < products.length ; i++){
        totalValue += products[i].price;
    }
    let avgPrice = totalValue/products.length;

    console.log("Average Product Price:");
    console.log(avgPrice);

}