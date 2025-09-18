const arr = [2,4,5,5];
arr.push(3);
console.log(arr);
//arr = 4.5; // it shows error due to const

let a = [2,4,5,4];
a[0] = 0;
console.log(a);
a = 4;
console.log(a);


brr = ['sau',2,2.4,true,[3,4,1]]; // it can behaves like list 
console.log(brr);

b = [[1,3,4],[1,4,5]];
console.log(b); // 2d array

// for loop
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}
console.log(typeof(arr)); 

// forof Loop
crr = [3,4,5,6,6,3,2,3];
for(const ele of crr) {
    console.log(ele);
}

// forEach loop
drr = [5,6,7,3,7,2];
drr.forEach((ele,i) => {
    console.log(ele,i);
});

