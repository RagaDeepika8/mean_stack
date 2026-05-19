// Declaring variables with basic types using let
var manufacturers = [{ id: 'GoldPlatinum', price: 150 },
    { id: 'PinkGold', price: 200 },
    { id: 'SilverTitanium', price: 400 }
];
for (var _i = 0, manufacturers_1 = manufacturers; _i < manufacturers_1.length; _i++) {
    var item = manufacturers_1[_i];
    console.log(item.id + ": " + item.price);
}
