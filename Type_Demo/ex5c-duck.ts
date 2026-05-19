
//Duck Typing is a way of programming in which an object passed into a function or method supports all method signatures and attributes expected of that object at run time. 
// declaring an interface

interface Product {
    productId: number;
    productName: string;

}

// logic to display the Product details with interface object as parameter
// tslint:disable-next-line:adjacent-overload-signatures
function getProductDetails(productobj: Product): string {
    return 'The product name is : ' + productobj.productName;
}

// declaring a variable along with interface properties
const prodObject = {productId: 1001, productName: 'Mobile', productCategory: 'Gadget'};

// declaring variable and invoking Product details function
const productDetails: string = getProductDetails(prodObject);

// line to populate the created product variable on console
console.log(productDetails);
