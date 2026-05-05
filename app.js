"use strict";
const user1 = {
    id: 1,
    name: "Alice",
    createdAt: new Date(),
    greet() {
        console.log(`Hello, my name is ${this.name}`);
    }
};
