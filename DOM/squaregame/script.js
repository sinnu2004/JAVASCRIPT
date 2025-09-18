let s1 = document.getElementById("sq1");
let s2 = document.getElementById("sq2");
let s3 = document.getElementById("sq3");
let s4 = document.getElementById("sq4");

// apply random number in square 1 on mouse enter
s1.addEventListener("mouseenter",function(){
    let r = Math.floor(Math.random()*100);
    s1.innerHTML = `<h1>${r}</h1>`
});

s1.addEventListener("mouseleave",function(){
    s1.innerHTML = "<h1>1</h1>"
});

// change in bg-color with double click
s1.addEventListener("dblclick",function(){
    s1.style.backgroundColor = "red";
});


// apply three random color in square 2 on mouseenter

let clr = "green";
s2.addEventListener("mouseenter",function(){
    if(clr=="green") {
        s2.style.backgroundColor = clr;
        clr = "red";
    }
    else if(clr=="red"){
        s2.style.backgroundColor = clr;
        clr = "blue";
    }
    else {
        s2.style.backgroundColor = clr;
        clr = "green";
    }
});

s2.addEventListener("mouseleave",function(){
    s2.style.backgroundColor = "white";
});


// apply random color in square 3 on mouse enter
s3.addEventListener("mouseenter",function(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    s3.style.backgroundColor = `rgb(${r},${g},${b})`;
});

s3.addEventListener("mouseleave",function(){
    s3.style.backgroundColor = "white";
});


// apply random colors in 1,2 and 3 square on click
s4.addEventListener("click",function(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    s1.style.backgroundColor = `rgb(${r},255,255)`;
    s2.style.backgroundColor = `rgb(255,${g},255)`;
    s3.style.backgroundColor = `rgb(255,255,${b})`;
});

s4.addEventListener("mouseleave",function(){
    s1.style.backgroundColor = "white";
    s2.style.backgroundColor = "white";
    s3.style.backgroundColor = "white";
});


// custom cursor

let crsr = document.getElementById("cursor");
let main = document.getElementById("main");
main.addEventListener("mousemove",function(details){
    console.log(details.x,details.y);
    crsr.style.left = details.x + "px";
    crsr.style.top = details.y + "px";
});
