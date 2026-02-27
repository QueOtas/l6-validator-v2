// ObjectSchema.js
export default class ObjectSchema {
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
      return validator.isValid(value[key]);
    });
  }
}
