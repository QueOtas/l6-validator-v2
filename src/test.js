// src/test.js

import Validator from './index.js';

const v = new Validator();

console.log('===== STEP 1: StringValidator =====');
const strSchema = v.string();
console.log(strSchema.isValid(null));       // false
console.log(strSchema.isValid(''));         // true
console.log(strSchema.isValid('Hello'));    // true
console.log(strSchema.isValid(123));        // false

const strNumSchema = v.string().containsNumber();
console.log(strNumSchema.isValid('abc'));   // false
console.log(strNumSchema.isValid('abc1'));  // true
console.log(strNumSchema.isValid('123'));   // true

console.log('\n===== STEP 2: ArrayValidator =====');
const arrSchema = v.array();
console.log(arrSchema.isValid([]));               // true
console.log(arrSchema.isValid(['1','2']));       // true
console.log(arrSchema.isValid(12));              // false
console.log(arrSchema.isValid({}));              // false

const arrNumSchema = v.array().containsNumber();
console.log(arrNumSchema.isValid(['1','2']));    // true
console.log(arrNumSchema.isValid(['1','a']));    // false
console.log(arrNumSchema.isValid([1,2]));        // false

console.log('\n===== STEP 3: ArrayValidator with custom =====');
const arrCustom = v.array().custom((el) => el.length > 2);
console.log(arrCustom.isValid(['abc','def']));   // true
console.log(arrCustom.isValid(['a','b']));       // false

console.log('\n===== STEP 4: ObjectValidator with nested shape =====');
const schema = v.object().shape({
  str: v.string(),
  obj: v.object().shape({
    array: v.array(),
    innerObj: v.object().shape({
      str: v.string(),
      deepestObj: v.object().shape({
        str: v.string(),
      }),
    }),
  }),
});

const testObj = {
  str: 'Hey',
  obj: {
    array: ['1','2'],
    innerObj: { str: 'Hello', deepestObj: { str: 'World' } },
  },
};

console.log(schema.isValid(testObj)); // true

// Пример неверного объекта
const badObj = {
  str: 'Hey',
  obj: {
    array: ['1','a'],  // 'a' не содержит число
    innerObj: { str: 'Hello', deepestObj: { str: 'World' } },
  },
};

console.log(schema.isValid(badObj)); // false
