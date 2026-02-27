const Validator = require('./index.js');
const v = new Validator();

// Строки
const schemaStr = v.string();
console.log(schemaStr.isValid('Hexlet')); // true
console.log(schemaStr.isValid(123)); // false

const schemaNum = v.string().containsNumber();
console.log(schemaNum.isValid('abc')); // false
console.log(schemaNum.isValid('abc123')); // true

// Массивы
const schemaArr = v.array();
console.log(schemaArr.isValid([1, 2, 3])); // true
console.log(schemaArr.isValid('not array')); // false

const schemaArrCustom = v.array().custom((el) => el.length > 3);
console.log(schemaArrCustom.isValid(['Hi'])); // false
console.log(schemaArrCustom.isValid(['Hello'])); // true

// Объекты
const schemaObj = v.object().shape({
  str: v.string(),
  nested: v.object().shape({
    arr: v.array().custom((el) => el.length > 0),
  }),
});

console.log(
  schemaObj.isValid({
    str: 'Hello',
    nested: { arr: ['item'] },
  })
); // true