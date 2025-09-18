// filter out even element
function fun(ele){
    if(ele%2!=0) return false;
    else return true;
}
let arr = [1,2,4,6,26,6,7,3];

console.log(arr);

arr = arr.filter((ele)=>{
    if(ele%2!=0) return false;
    else return true;
});

console.log(arr);
