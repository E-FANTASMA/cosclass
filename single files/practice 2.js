/*const practice = require('./practice.js');

console.log(practice.greet('James'));
console.log(practice.minus(10,11));

class person{
    constructor(name, age){
        this.name = name;
        this.age= age;
    }

    walk(){
        console.log(`${this.name} is walking`);
    }
}

const person1 = new person('Jeremiah', '22');
console.log(person1.name);
console.log(person1.age);
person1.walk() */


class Animal {
    constructor(name, habitat){
        this.name = name;
        this.habitat = habitat;
    }

    eat(){console.log(`${this.name} is eating in ${this.habitat}`)};
}

class Dog extends Animal{
    constructor(name, breed){
        super(name, 'domestic'); // Call the parent class constructor
        this.breed = breed;
    }

    bark(){console.log(`${this.name} of ${this.breed} is barking`)};
}

class Lion extends Animal{
    constructor(name, prideSize){
        super(name, 'wild');
        this.prideSize = prideSize;
    }

    roar(){console.log(`${this.name} with a pride size of ${this.prideSize} is roaring`)};
}


const dog1 =new Dog('Buddy', 'Golden Retriever');  
console.log(dog1.name); // Output: Buddy
console.log(dog1.habitat); // Output: domestic
console.log(dog1.breed);   // Output: Golden Retriever
dog1.eat();  // Output: Buddy is eating in domestic
dog1.bark(); // Output: Buddy of Golden Retriever is barking

const lion1 = new Lion('Simba', 10);
console.log(lion1.name); // Output: Simba
console.log(lion1.habitat); // Output: wild
console.log(lion1.prideSize); // Output: 10
lion1.eat(); // Output: Simba is eating in wild
lion1.roar(); // Output: Simba with a pride size of 10 is roaring   