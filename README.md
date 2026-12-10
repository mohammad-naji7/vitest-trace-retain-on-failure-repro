# Vitest `trace: 'retain-on-failure'` writes traces of passing tests

400 passing browser tests in 10 files (Chromium).

```sh
npm install
npx playwright install chromium
TRACE=off npm test
TRACE=retain-on-failure npm test
```

Every test passes and no trace is kept, but the `retain-on-failure` run is much slower:
each attempt's trace zip is written, then deleted because the test passed.
