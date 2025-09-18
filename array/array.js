arr = [1,3,4,5,5];
console.log(arr);

arr.push(9);// push at last of arr
console.log(arr);

n = arr.length;
console.log(n);

arr.pop(); // pop last element
console.log(arr);

arr.unshift(2); // add at first

console.log(arr);

arr.shift();// pop first element
console.log(arr);


for(let i=0;i<n;i++){
    if(arr[i]==3) {
        console.log('present');
    }
}


