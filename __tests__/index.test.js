// __tests__/index.test.js
import Validator from '../src/index.js';
import assert from 'assert';

const v = new Validator();

// STEP 1: StringValidator
const stringSchema = v.string();
assert.strictEqual(stringSchema.isValid('Hexlet'), true);
assert.strictEqual(stringSchema.isValid(''), true);
assert.strictEqual(stringSchema.isValid(null), false);
assert.strictEqual(stringSchema.isValid(123), false);

// STEP 2: ArrayValidator
const arrSchema = v.array();
assert.strictEqual(arrSchema.isValid([]), true);
assert.strictEqual(arrSchema.isValid(['1', '2']), true);
assert.strictEqual(arrSchema.isValid(12), false);
assert.strictEqual(arrSchema.isValid({}), false);

// STEP 3: ArrayValidator with custom
const arrCustom = v.array().custom((el) => el.length > 3);
assert.strictEqual(arrCustom.isValid(['Hi']), false);
assert.strictEqual(arrCustom.isValid(['Holla']), true);

// STEP 4: ObjectValidator with nested shape
const objSchema = v.object().shape({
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

const validData = {
  str: 'Hey',
  obj: {
    array: ['1', '2'],
    innerObj: {
      str: 'Hey_Again',
      deepestObj: { str: 'Hey_Hey' },
    },
  },
};

assert.strictEqual(objSchema.isValid(validData), true);

const invalidData = {
  str: 'Hey',
  obj: {
    array: [],
    innerObj: {
      str: 'Hey_Again',
      deepestObj: { str: 'Hey_Hey' },
    },
  },
};

assert.strictEqual(objSchema.isValid(invalidData), true); // если нужны проверки custom, можно добавить