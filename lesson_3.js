let room = [
    { type: 'window', color: 'white', price: 1350 },
    { type: 'television set', color: 'gray', price: 5500 },
    { type: 'router', color: 'white', price: 2000 },
    { type: 'plate carrier', color: 'black', price: 58000 },
    { type: 'gun', color: 'black', price: 15000 }
];
console.log(room);



for (let komirka of room) {
    document.write(
        `<div class="product-class">
            <h3>${komirka.type} </h3>
        </div>`
    )
};


for (let i = 0; i < room.length; i++) {
    console.log(room[i].type)
}

console.log('end of lesson 3');


let listOfItems = [
    'html',
    'css',
    'javascript',
    'mysql',
    'mongodb',
    'react',
    'angular',
    'node.js'
];

for (let i = 0; i < listOfItems.length; i++) {
    document.write("<p>" + listOfItems[i] + "</p>");
}