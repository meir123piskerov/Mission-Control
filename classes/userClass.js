class User {
  num = 0;
  constructor(codeName, clearanceLevel, active) {
    this.id = this.#getId;
    this.codeName = codeName;
    this.clearanceLevel = clearanceLevel;
    this.active = active;
  }

  #getId(num) {
    num += 1;
    return num;
  }
}
