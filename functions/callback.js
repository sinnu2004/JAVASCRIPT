// callback function ek esa function hota hai jo ek function ke andar pass hota hai


function Product(a,b,c){
    console.log(a*b*c);
    console.log('belll');
}

function fun(x,y) {
    console.log('bello')
}

fun(Product(3,8,9),7);