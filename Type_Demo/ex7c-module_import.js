"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ex7c_module_demo_1 = require("./ex7c-module_demo");
var util = new ex7c_module_demo_1.Utility();
var price = util.CalculateAmount(1350, 4);
var discount = (0, ex7c_module_demo_1.MaxDiscountAllowed)(2);
console.log("Maximum discount allowed is: ".concat(discount));
console.log("Amount to be paid: ".concat(price));
console.log("ProductName is: ".concat(ex7c_module_demo_1.productName));
