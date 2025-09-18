let s = "  Saurabh  ";
console.log(s);
console.log(s.toUpperCase()); //  convert into uppercase
console.log(s);
console.log(s.toLowerCase()); // convert into lowercase

console.log(s.trim());// remove the unwanted spaces 

console.log(s.indexOf('S')); // pick the index of the char in the string s 

console.log(s.lastIndexOf('a')); // pick the index of last char in the string s

console.log(s.charAt(3)); // return the value of that index


// slicing in js
let S = "saurabh";
console.log(S.slice(2));
console.log(S.slice(2,4));


// spliting in js
let str = "saurabh is a good boy";
console.log(str);
let arr = str.split(' ');
console.log(arr);

