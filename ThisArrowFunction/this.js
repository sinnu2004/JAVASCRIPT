const user = {
    username: "saurabh",
    price : 99,

    welcomeMessage: function(){
    console.log(`${this.username} , welcome to website`);
    console.log(this);
    }
}

// user.welcomeMessage();

// user.username = "sam";

// user.welcomeMessage();

// console.log(this);

// function chai(){
//     console.log(this);
// }
// chai();

const chai = () => {
    let username = "saurabh";
    console.log(this);
}

const addTwo = (num1,num2) => {
    return num1+num2;
}


console.log(addTwo(3,4));
