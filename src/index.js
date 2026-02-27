// src/index.js

// --- StringSchema ---
class StringSchema {
  constructor() {
    this._checks = [];
  }

  containsNumber() {
    this._checks.push((value) => typeof value === 'string' && /\d/.test(value));
    return this;
  }

  isValid(value) {
    if (typeof value !== 'string') return false;
    return this._checks.every((check) => check(value));
  }
}

// --- ArraySchema ---
class ArraySchema {
  constructor() {
    this._customCheck = null;
    this._checks = [];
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

// --- ObjectSchema ---
class ObjectSchema {
  constructor() {
    this._shape = null;
  }

  shape(schemaObj) {
    this._shape = schemaObj;
    return this;
  }

  isValid(value) {
    if (typeof value !== 'object' || value === null) return false;
    if (!this._shape) return true;

    return Object.entries(this._shape).every(([key, validator]) => {
      if (!(key in value)) return false;
      if (typeof validator.isValid !== 'function') return false;
      return validator.isValid(value[key]);
    });
  }
}

// --- Validator ---
export default class Validator {
  string() {
    return new StringSchema();
  }

  array() {
    return new ArraySchema();
  }

  object() {
    return new ObjectSchema();
  }
}