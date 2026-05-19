let passcode = "secret passcode";
class Product {
    private _productName: any;
    get productName(): string {
        return this._productName;
    }
    set productName(newName: boolean | string | number) {
        if (passcode == "secret passcode") {
            this._productName = newName;
        }
        else {
            console.log("Error: Unauthorized update of employee!");
        }
    }
}
let product: Product = new Product();
product.productName = "Fridge";
if (product.productName) {
    console.log(product.productName);
}
product.productName = true;
if (product.productName) {
    console.log(product.productName);
}
product.productName = 123;
if (product.productName) {
    console.log(product.productName);
} 
