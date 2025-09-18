function twice(ele){
    return 2*ele;
}

let arr = [1,2,4,5];
console.log(arr);

// with function use
let crr = arr.map(twice);
console.log(crr);

// directly inside the fuction
let brr = arr.map(function(ele){
    return ele*2;
});
console.log(brr);

// without fucntion use
let c = arr.map((ele)=>{
    return ele+10;
});
console.log(c);

// without function use no return type
let br = arr.map(ele => ele*ele);
console.log(br);




