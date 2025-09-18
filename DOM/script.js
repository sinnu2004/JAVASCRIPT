// declaring and initialiasing variable
let x = document.querySelector("#chari");
let y = document.querySelector("#pika");
let z = document.querySelector("#mew");

// // css and html changes with javascript 
// let x = document.querySelector("h2");
// setTimeout(function(){ // using time to change color
//     x.style.color = "red";
// }, 4000);
// // x.style.color = "red";


// let y = document.querySelector("h1");
// y.style.backgroundColor = "red";
// y.innerHTML = "changed";


// Event listener

// changes in x colors with same variable through click
x.addEventListener("click",function(){
    x.style.color = "white";
    x.style.backgroundColor = "red";
});


// changes in y through mourse hover
y.addEventListener("mouseenter",function(){
    y.style.color = "white";
    y.style.backgroundColor = "orange";
});

// after leave change to default
y.addEventListener("mouseleave",function(){
    y.style.color = "black";
    y.style.backgroundColor = "white";
});

// changes in z by y variable 
y.addEventListener("mouseenter",function(){
    z.style.color = "white";
    z.style.backgroundColor = "purple";
});


// changes in css and html of y through z
z.addEventListener("click",function(){
    y.style.color = "white";
    y.style.backgroundColor = "green";
    y.innerHTML = "Bulbasaur";
});




