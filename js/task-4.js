// Task 4 Загальний баланс

// Стрілочна функція, яка повертає загальний баланс користувачів зазначеної статі
const getTotalBalanceByGender = (users, gender) => {
  return users
    .filter(user => user.gender === gender)  // 1. Фільтруємо користувачів за статтю
    .map(user => user.balance)               // 2. Отримуємо масив балансів
    .reduce((total, balance) => total + balance, 0); // 3. Сумуємо всі баланси
};

// Перевірка коректності роботи
const clients = [
  {
    name: "Moore Hensley",
    gender: "male",
    balance: 2811
  },
  {
    name: "Sharlene Bush",
    gender: "female",
    balance: 3821
  },
  {
    name: "Ross Vazquez",
    gender: "male",
    balance: 3793
  },
  {
    name: "Elma Head",
    gender: "female",
    balance: 2278
  },
  {
    name: "Carey Barr",
    gender: "male",
    balance: 3951
  },
  {
    name: "Blackburn Dotson",
    gender: "male",
    balance: 1498
  },
  {
    name: "Sheree Anthony",
    gender: "female",
    balance: 2764
  }
];

console.log(getTotalBalanceByGender(clients, "male"));   // 12053
console.log(getTotalBalanceByGender(clients, "female")); // 8863