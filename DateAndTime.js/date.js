// Dates

// let myDate = new Date();

// console.log(myDate);

// console.log(myDate.toString());
// console.log(myDate.toISOString());
// console.log(myDate.toDateString());
// console.log(myDate.toJSON());
// console.log(typeof myDate);

// let myCreatedDate = new Date(2023,0,23);

// console.log(myCreatedDate.toDateString());
function start() {
    let countDouwn;
    countDouwn = setInterval(function(){
        let NewDate = new Date(2025,8,14);
        let currDate = new Date().getTime();
        let distance = NewDate - currDate;
        console.log(distance);
        if(distance<=0) clearInterval(countDouwn);


        let days = Math.floor(distance / (1000 * 60 * 60 * 24));
        let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("Date").innerHTML = (`days: ${days}, hours: ${hours}, minutes: ${minutes}, seconds: ${seconds}`);
    }, 1000);
}