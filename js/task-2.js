// 2. Напиши сценарій керування особистим кабінетом інтернет-банку. Є об'єкт account в якому необхідно реалізувати методи для роботи з балансом та історією транзакцій.

/*
 * Типів транзакцій всього два.
 */
const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};

const account = {
  // Поточний баланс
  balance: 0,

  // Історія транзакцій
  transactions: [],

  /*
   * Створює об'єкт транзакції
   */
  createTransaction(amount, type) {
    return {
      id: Date.now(), // унікальний id
      type,
      amount,
    };
  },

  /*
   * Поповнення рахунку
   */
  deposit(amount) {
    if (amount <= 0) {
      console.log('Сума має бути більшою за 0');
      return;
    }

    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);

    this.balance += amount;
    this.transactions.push(transaction);
  },

  /*
   * Зняття коштів
   */
  withdraw(amount) {
    if (amount <= 0) {
      console.log('Сума має бути більшою за 0');
      return;
    }

    if (amount > this.balance) {
      console.log('Недостатньо коштів для зняття!');
      return;
    }

    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);

    this.balance -= amount;
    this.transactions.push(transaction);
  },

  /*
   * Отримати баланс
   */
  getBalance() {
    return this.balance;
  },

  /*
   * Отримати транзакцію по id
   */
  getTransactionDetails(id) {
    return this.transactions.find(transaction => transaction.id === id);
  },

  /*
   * Отримати суму всіх транзакцій певного типу
   */
  getTransactionTotal(type) {
    return this.transactions
      .filter(transaction => transaction.type === type)
      .reduce((total, transaction) => total + transaction.amount, 0);
  },
};

account.deposit(1000);
account.withdraw(300);

console.log(account.getBalance());
console.log(account.getTransactionTotal(Transaction.DEPOSIT));
console.log(account.getTransactionTotal(Transaction.WITHDRAW));
console.log(account.transactions);