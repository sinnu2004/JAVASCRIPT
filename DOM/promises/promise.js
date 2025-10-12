// const promisOne = new Promise(function(resolve,reject){
//     // Do an async task
//     // DB calls, cryptography, network
//     let a = 1;
//     setTimeout(function() {
//         // if(a==2) resolve();
//         // else reject();
//         console.log('async task is complete');
//         resolve();
//         // reject();
//     }, 1000);
// });


// promisOne.then(function(){
//     console.log('Promise consume');
// });
// promisOne.catch(function(){
//     console.log('promise not completee')
// });

// new Promise(function(resolve,reject){
//     setTimeout(() => {
//         console.log('async task 2');
//         resolve();
//     }, 1000);
// }).then(function(){
//     console.log('async task 2 completed');
// });


// const promiseThree = new Promise(function(resolve,reject){
//     setTimeout(() => {
//         resolve({username : "saurabh", email : "saurabh@gmail.com"})
//     }, 1000);
// });

// promiseThree.then(function(username){
//     console.log(`${username}`);
// });


const promis1 = new Promise(function(resolve,reject){
    let a = 1;
    if(a==2) {
        setTimeout(() => {
            console.log('task complete');
            resolve();
        }, 1000);
    }
    else {
        setTimeout(() => {
            console.log('task not complete');
            reject();
        }, 1000);
    }
});
promis1.then(function(){
    console.log('task done');
});
promis1.catch(function(){
    console.log('task not done');
})

