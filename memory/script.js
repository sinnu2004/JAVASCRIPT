// stack (Primitive) , heap(non-Primitive)

let myName = "saurabh";
console.log(myName);

// stack ke andar copy hoti h value or heap me refrence jata h jisse dono jagah ki value change ho jati h 
let userOne = {
    email: "sau",
    upi : "rabh"
};

console.log(userOne.email);
console.log(userOne.upi);

let userTwo = userOne;

userTwo.email = "sarau";

console.log(userTwo.email);
console.log(userOne.email);





