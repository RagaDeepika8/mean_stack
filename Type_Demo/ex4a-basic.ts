// Declaring variables with basic types using let

const manufacturers = [{ id: 'GoldPlatinum', price: 150 },
    { id: 'PinkGold', price: 200 },
    { id: 'SilverTitanium', price: 400  }
];

for (const item of manufacturers) {
    console.log(item.id +": "+ item.price);
}

