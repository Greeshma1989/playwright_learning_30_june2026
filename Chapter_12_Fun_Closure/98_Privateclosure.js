function bankAccount() {
    let balance = 1000;

    return {
        getBalance: function () {
            return balance;
        },

        deposit: function (amount) {
            balance += amount;
        }
    };
}

const account = bankAccount();

console.log(account.getBalance());

account.deposit(500);

console.log(account.getBalance());