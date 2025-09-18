// print 1 to 10 but with delay of 1 sec after each number get printed


for(let i=1;i<=10;i++){
    setTimeout(() => {
        console.log(i);
    }, i*1000);
}

// above and below both gives same output as the time timeout of value is same for printing in reverse update console.log(11-i);

for(let i=10;i>=1;i--){
    setTimeout(() => {
        console.log(i);
    }, (11-i)*1000);
}