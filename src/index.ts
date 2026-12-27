export abstract class CheckedException extends Error {
  declare private readonly checkedException: void
}

type ExceptionClass = abstract new (...args: never[]) => CheckedException

/** Declare the checked exceptions that may escape a method. */
export function throws(..._types: [ExceptionClass, ...ExceptionClass[]]) {
  return function (_method: Function, _context: ClassMethodDecoratorContext): void {}
}
