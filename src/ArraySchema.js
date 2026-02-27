// ArraySchema.js
export default class ArraySchema {
  constructor() {
    this._checks = [];
    this._customCheck = null;
  }

  containsNumber() {
    this._checks.push((arr) => arr.every((el) => /\d/.test(el)));
    return this;
  }

  custom(fn) {
    this._customCheck = fn;
    return this;
  }

  isValid(value) {
    if (!Array.isArray(value)) return false;
    if (this._customCheck) return value.every(this._customCheck);
    if (this._checks.length) return this._checks.every((check) => check(value));
    return true;
  }
}
