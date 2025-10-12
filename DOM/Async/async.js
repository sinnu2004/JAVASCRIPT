// Javascript is synchronous and single threaded language
// -> execution context 
//      -> execute one line of code at a time

// Blocking Code -> block the flow of program, -> Read file sync
// Non Blocking Code -> Read file async

// Event loop -> <img src="/DOM/Async/image.png>";


setTimeout(() => {
    for(let i=0;i<4;i++){
        console.log(i);
    }
}, 1000);
console.log();
for(let i=0;i<4;i++){
    setTimeout(() => {
        console.log(i);
    }, i*2000);
}

