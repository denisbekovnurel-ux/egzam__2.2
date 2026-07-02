const multiply = (a, b) => {
  return a * b;
};

const isEven = (number) => {
  return number % 2 === 0;
};

console.log(multiply(4, 5));
console.log(isEven(7));
console.log(isEven(10));

/////////----2;

const countVowels = (str) => {
  let sum = 0;
  for (let i = 0; i < str.length; i++) {
    if ("aeiouAEIOU".includes(str[i])) {
      sum++;
    }
  }
  return sum;
};

const result = countVowels("ugvweahcsxhvaaa");

console.log("В этом слове " + result + " гласных");

////////----3

const reverseString = (str) => {
  return str.split("").reverse().join("");
};

console.log(reverseString("hello"));

///////-----4

const factorial = (n) => {
  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
};

console.log(factorial(5));

////-----5

const sumTo = (n) => {
  let result = 0;
  for (let i = 0; i <= n; i++) {
    result += i;
  }
  return result;
};

console.log(sumTo(5));

/////-----6

const createProduct = (name, price) => {
  return { name: name, price: price, currency: "сом" };
};

console.log(createProduct("Телефон", 25000));

//////-----7

const products = [
  { name: "Ноутбук", price: 45000, inStock: true },
  { name: "Мышь", price: 800, inStock: false },
  { name: "Клавиатура", price: 2500, inStock: true },
  { name: "Монитор", price: 15000, inStock: true },
  { name: "Наушники", price: 3200, inStock: false },
];

const nameProducts = products.map((elem) => {
  return elem.name;
});

console.log(nameProducts);

const filterProducts = products.filter((elem) => {
  return elem.inStock;
});

console.log(filterProducts);

const findProducts = products.find((elem) => {
  return elem.price > 10000;
});

console.log(findProducts);

const reduceProducts = products.reduce((acc, elem) => {
  return acc + elem.price;
}, 0);

console.log(reduceProducts);

const someProducts = products.some((elem) => {
  return elem.price < 1000;
});

console.log(someProducts);

const namePriceProducts = products.map((elem) => {
  return { name: elem.name, price: elem.price };
});

console.log(namePriceProducts);

const everyProducts = products.every((elem) => {
  return elem.price > 500;
});

console.log(everyProducts);

const findIndexProducts = products.findIndex((elem) => {
  return elem.name === "Монитор";
});

console.log(findIndexProducts);

const sortProducts = [...products].sort((a, b) => {
  return a.price - b.price;
});

console.log(sortProducts);

const reduce2Products = products.reduce((acc, elem) => {
  if (elem.inStock) {
    return acc + 1;
  } else {
    return acc;
  }
}, 0);

console.log(reduce2Products);

const mapProducts = products.map((elem) => {
  return "«" + elem.name + " — " + elem.price + " сом»";
});

console.log(mapProducts);

const reduce3Products = products.reduce((acc, elem) => {
  if (acc < elem.price) {
    return (acc = elem.price);
  } else {
    return acc;
  }
}, 0);

console.log(reduce3Products);

const filter2Products = products
  .filter((elem) => elem.inStock)
  .reduce((acc, elem) => acc + elem.price, 0);

console.log(filter2Products);

const map2Products = products.map((elem) => {
  return { ...elem, price: elem.price * 0.9 };
});

console.log(map2Products);

const some2Products = products.some((elem) => {
  return elem.name === "Клавиатура";
});

console.log(some2Products);

/////----9

const students = [
  { name: "Айгуль", grade: 85, active: true },
  { name: "Бек", grade: 42, active: false },
  { name: "Дана", grade: 91, active: true },
  { name: "Эрлан", grade: 67, active: true },
  { name: "Мария", grade: 38, active: false },
];

const nameStudents = students.map((elem) => {
  return elem.name;
});

console.log(nameStudents);

const filterStudents = students.filter((elem) => {
  return elem.grade > 60;
});

console.log(filterStudents);

const findStudents = students.find((elem) => {
  return elem.grade < 50;
});

console.log(findStudents);

const reduceStudents =
  students.reduce((acc, elem) => {
    return acc + elem.grade;
  }, 0) / students.length;

console.log(reduceStudents);

const someStudents = students.some((elem) => {
  return !elem.active;
});

console.log(someStudents);

const everyStudents = students.every((elem) => {
  return elem.grade > 30;
});

console.log(everyStudents);

const mapStudents = students.map((elem) => {
  return elem.name + ": " + elem.grade + " баллов";
});

console.log(mapStudents);

const countActiveStudents = students.filter((elem) => elem.active).length;

console.log(countActiveStudents);

const reduce2Students = students.reduce((acc, elem) => {
  if (acc.grade < elem.grade) {
    return elem;
  } else {
    return acc;
  }
}, students[0]);

console.log(reduce2Students);

const filter2Students = students
  .filter((elem) => elem.active)
  .map((elem) => elem.name);

console.log(filter2Students);

const user = {
  id: 1,
  username: "coder_01",
  address: { city: "Бишкек", street: "Чуй 120" },
};

const { username, address } = user;

const {
  address: { city, street, country = "Кыргызстан" },
} = user;

console.log(city, street, country);

const average = (...numbers) => {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
};

console.log(average(2, 2, 2, 2, 2));

const a = [1, 2, 3];
const b = [4, 5, 6];

const c = [0, ...a, ...b];

console.log(c);

const copyUser = { ...user };

copyUser.username = "michurina_47";

console.log(user);
console.log(copyUser);

const settings = { theme: "dark", fontSize: 16, notifications: true };

const strJs = JSON.stringify(settings);

console.log(strJs);

const parseJs = JSON.parse(strJs);

console.log(parseJs.theme);

localStorage.setItem("settings", JSON.stringify(settings));
const result2 = localStorage.getItem("settings");

const parsed = JSON.parse(result2);

console.log(parsed.fontSize);
