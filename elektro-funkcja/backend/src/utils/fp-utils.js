class Maybe {
  static just(a) { return new Just(a); }
  static nothing() { return new Nothing(); }
  static fromNullable(a) { 
    return (a !== null && a !== undefined) ? Maybe.just(a) : Maybe.nothing();
  }
  static of(a) { return Maybe.just(a); }
}

class Just extends Maybe {
  constructor(value) { super(); this._value = value; }
  map(f) { return Maybe.fromNullable(f(this._value)); }
  getOrElse() { return this._value; }
  isJust() { return true; }
}

class Nothing extends Maybe {
  map(f) { return this; }
  getOrElse(other) { return other; }
  isJust() { return false; }
}

class Either {
  constructor(value) { this._value = value; }
  static right(v) { return new Right(v); }
  static left(v) { return new Left(v); }
}

class Right extends Either {
  map(f) { return Either.right(f(this._value)); }
  fold(f, g) { return g(this._value); }
}

class Left extends Either {
  map(f) { return this; }
  fold(f, g) { return f(this._value); }
}

module.exports = { Maybe, Either, Right, Left };