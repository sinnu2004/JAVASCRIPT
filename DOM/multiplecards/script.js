var main = document.querySelector("#main");
var s = "";
let arr = [1,3,6,3,3,7,7,3,2,7]
for(let i = 0;i<=10;i++){
    let r = Math.floor(Math.random()*arr.length);
    s += `<div class = "card">            <img src="/DOM/multiplecards/Detective Pikachu, Mayank Kumarr.jpeg"></div>`;
}

main.innerHTML = s;

