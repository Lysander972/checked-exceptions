# @lilysandros/checked-exceptions

Install with `npm install @lilysandros/checked-exceptions`.

```ts
import { CheckedException, throws } from '@lilysandros/checked-exceptions'

class MissingFile extends CheckedException {}

class Reader {
  @throws(MissingFile)
  public read(path: string): void {
    if (!path) throw new MissingFile('Missing path')
  }
}
```

Pass one or more exception classes to the standard TypeScript method decorator.
It leaves the method and its exceptions unchanged. The ESLint package
`static-oop-for-aot` checks declarations, calls and catch branches.

MIT
