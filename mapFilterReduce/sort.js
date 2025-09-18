arr = [1,-2,-5,6,36,7];
console.log(arr);
arr = arr.sort();  // galat sorting deta h agar negative values ho to
console.log(arr);

arr = arr.sort((a,b)=>a-b); // actual sort
console.log(arr);

// reverse sorting

arr = arr.sort((a,b)=>b-a);
console.log(arr);

// sorting with abs by ignoring negative sign

arr = arr.sort((a,b) => Math.abs(a)-Math.abs(b));
console.log(arr);