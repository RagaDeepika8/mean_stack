// declaring an array of any datatype
var manufact = [{ id: 'Samsung', checked: false },
    { id: 'Motorola', checked: false },
    { id: 'Apple', checked: false },
    { id: 'Sony', checked: false }
];
console.log('Available Products are: ');
// logic to populate the above declared array's id value
for (var _i = 0, manufact_1 = manufact; _i < manufact_1.length; _i++) {
    var item = manufact_1[_i];
    console.log(item.id);
}
