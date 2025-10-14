// ES6

class user {
    constructor(username, email, password) {
        this.username = username;
        this.email = email;
        this.password = password
    }

    encryptPassword() {
        return `${this.password}abc`;
    }

    changeUsername() {
        return `${this.username.toUpperCase()}`;
    }
};

const chai = new user("chai","gmail","123");
const tea = new user('tea','teagmail','www');
console.log(chai.encryptPassword());
console.log(chai.changeUsername());
console.log(tea.changeUsername());

console.log(tea.encryptPassword());

