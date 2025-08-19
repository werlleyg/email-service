type Either<L, R> = Left<L> | Right<R>;

class Left<L> {
  _value: L;

  constructor(public readonly leftValue: L) {
    this._value = leftValue;
  }

  public get value(): L {
    return this._value;
  }

  isLeft(): this is Left<L> {
    return true;
  }

  isRight(): this is Right<any> {
    return false;
  }
}

class Right<R> {
  _value: R;

  constructor(public readonly rightValue: R) {
    this._value = rightValue;
  }

  public get value(): R {
    return this._value;
  }

  isLeft(): this is Left<any> {
    return false;
  }

  isRight(): this is Right<R> {
    return true;
  }
}

const left = <L, R>(l: L): Either<L, R> => new Left(l);
const right = <L, R>(r: R): Either<L, R> => new Right(r);

const handleEither = <L, R>(
  either: Either<L, R>,
  handleLeft: (left: L) => void,
  handleRight: (right: R) => void,
): void => {
  if (either.isLeft()) {
    handleLeft(either.value as L);
  } else {
    handleRight((either as Right<R>).value);
  }
};

export { Either, Left, Right, left, right, handleEither };
