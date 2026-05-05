interface User {
    name: string;
    age: number;
    sayHello(): void;
};

const userName: User = {
    name: "pom",
    age: 20,
    sayHello() { 
        console.log(`Hello, ${this.name} and ${this.age} years old.`);
    }
};
userName.sayHello();