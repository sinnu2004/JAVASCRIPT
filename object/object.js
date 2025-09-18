// object is kind of like map/dictionary where we have key-value pairs

var details = ["saurabh", 23,24.2, false];

let x = {
    // key : values 
    name : "saurabh",
    class: "datascience",
    year : 3,
    "nick name": "sinnu"
};

// printing values of objects
console.log(x);
console.log(x.name);

x.year++;
console.log(x.year);

//console.log(x[name]) it shows error 

console.log(x['name']);
console.log(x["nick name"]);

x.name = "rohan";
console.log(x);


// for in loop 
for (const key in x) {
    if (Object.prototype.hasOwnProperty.call(x, key)) {
        console.log(key,x[key]);
    }
}

for (const key in x){
    console.log(key,x[key]);
}


