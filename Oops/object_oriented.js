// javascript and classes

// OOPs

// object -> collection of properties and methods.

// why use oops
// the code is so mess up that's why oops is intorduced in js

// parts of oops

// -> constructor function
// -> prototypes
// -> classes
// -> Instances (new, this)


// 4 pillars 
//-> Abstraction
// -> Encapsulation
// -> Inheritance
// -> Polymorphism

const user = {
    name : "saurabh",
    surname: "prajapat",
    age: 20
};

function User(username,logincount, islog) {
    this.username = username;
    this.logincount = logincount;
    this.islog = islog;

    return this;
}

const userone = new User("sinnu", 10, true);
console.log(userone);
// constructor create a new instance of similar type copy 

console.log(user.name);
console.log(user.surname);
console.log(user.age);
console.log(this);