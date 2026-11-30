console.log("Hoisting and closure");


//Hoisting

console.log(a);

var a =10;

greet();

function greet() {
    console.log("Hello Mani");
}


//Closure

function outer() {
    let count = 0;

    function inner() {
        count++;
        console.log(count);
    }

    return inner;
}

const counter = outer();

counter();
counter();
counter();



function bankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            balance += amount;
            return balance;
        },

        withdraw(amount) {
            if (amount > balance) {
                return "Insufficient balance";
            }

            balance -= amount;
            return balance;
        },

        getBalance() {
            return balance;
        }
    };
}

const account = bankAccount(1400);

console.log(account.deposit(100));  // 1500
console.log(account.withdraw(200)); // 1300
console.log(account.getBalance());  // 1300



function outer() {
    let x = 10;

    return function () {
        x += 5;
        console.log(x);
    };
}

const a1 = outer();
const b1 = outer();

a1();
a1();
b1();
a1();
b1();




// this
// call()
// apply()
// bind()


//this

const user = {
    name: "Mani",
    age: 25,

    greet: function () {
        console.log("Hello " + this.name);
    }
};

user.greet();

//call

const user1 = {
    name: "Mani"
};

function greet11(age, city) {
    console.log(
        `My name is ${this.name}, age ${age}, city ${city}`
    );
}

greet11.call(user1, 25, "Chennai");



//apply

const user2 = {
    name: "Mani"
};

function greet1(age, city) {
    console.log(
        `My name is ${this.name}, age ${age}, city ${city}`
    );
}

greet1.apply(user2, [25, "Chennai"]);


//bind

const user3 = {
    name: "Mani"
};

function greet2() {
    console.log("Hello " + this.name);
}

const newFunction = greet2.bind(user3);

newFunction();


console.log('this')