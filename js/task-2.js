// 2. Напиши сценарій керування особистим кабінетом інтернет-банку. Є об'єкт account в якому необхідно реалізувати методи для роботи з балансом та історією транзакцій.

const transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};

const account = {
  balance: 0,

  transactions: [],

  id: 1,
  createTransaction(amount, type) {
    const newTransaction = {
      amount: amount,
      type: type,
      id: this.id,
    };
    this.id += 1;
    return newTransaction;
  },

  deposit(amount) {
    this.balance += amount;
    const transaction = this.createTransaction(amount, transaction.DEPOSIT);
    this.transactions.push(transaction);
    return "Операція успішна";
  },

  withdraw(amount) {
    if (amount <= this.balance) {
      this.balance -= amount;
      const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
      this.transactions.push(transaction);
      return "Операція успішна";
    } else {
      console.log("Не достатньо коштів на вашому рахунку");
    }
  },

  getBalance() {
    return `на балансі ${this.balance} коштів`;
  },

  getTransactionDetails(id) {
    for (const el of this.transactions) {
      if (id === el.id) {
        return el;
      }
    }
    return `Такого id не існує`;
  },

  getTransactionTotal(type) {
    let total = 0;
    for (const el of this.transactions) {
      if (type === el.type) {
        total += el.amount;
      }
    }
    return `Загальна сума по вашому типу транзакцій ${type} : ${total}`;
  },
};

const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};

const acount = {
  balance: 0,
  transactions: [],
  id: 1,

  createTransaction(amount, type) {
    const newTransaction = {
      amount: amount,
      type: type,
      id: this.id,
    };
    this.id += 1;
    return newTransaction;
  },

  deposit(amount) {
    this.balance += amount;
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.transactions.push(transaction);
    return "Операція успішна";
  },

  withdraw(amount) {
    if (amount <= this.balance) {
      this.balance -= amount;
      const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
      this.transactions.push(transaction);
      return "Операція успішна";
    } else {
      return "Недостатньо коштів на вашому рахунку";
    }
  },

  getBalance() {
    return `На балансі ${this.balance} коштів`;
  },

  getTransactionDetails(id) {
    for (const el of this.transactions) {
      if (id === el.id) {
        return JSON.stringify(el);
      }
    }
    return `Такого id не існує`;
  },

  getTransactionTotal(type) {
    let total = 0;
    for (const el of this.transactions) {
      if (type === el.type) {
        total += el.amount;
      }
    }
    return `Загальна сума по типу "${type}": ${total}`;
  },
};

function start() {
  let action;
  do {
    action = prompt(
      "Що ви хочете зробити?\n" +
        "1 - Поповнити рахунок\n" +
        "2 - Зняти кошти\n" +
        "3 - Перевірити баланс\n" +
        "4 - Отримати інформацію про транзакцію за ID\n" +
        "5 - Отримати загальну суму транзакцій певного типу\n" +
        "0 - Вийти"
    );

    switch (action) {
      case "1":
        const depAmount = Number(prompt("Введіть суму для поповнення:"));
        alert(acount.deposit(depAmount));
        break;
      case "2":
        const wdAmount = Number(prompt("Введіть суму для зняття:"));
        alert(acount.withdraw(wdAmount));
        break;
      case "3":
        alert(acount.getBalance());
        break;
      case "4":
        const id = Number(prompt("Введіть ID транзакції:"));
        alert(acount.getTransactionDetails(id));
        break;
      case "5":
        const type = prompt("Введіть тип транзакції (deposit/withdraw):");
        alert(acount.getTransactionTotal(type));
        break;
      case "0":
        alert("Дякуємо, до побачення!");
        break;
      default:
        alert("Невірна команда. Спробуйте ще раз.");
    }
  } while (action !== "0");
}

start();