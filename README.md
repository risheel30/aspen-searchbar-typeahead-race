# aspen-searchbar-typeahead-race

React typeahead search bar substrate for the Aspen `aspen__searchbar_typeahead_race_001` test-authoring task.

The repo intentionally contains bugs in the async fetch + selection flow. The agent reads `src/` and writes Jest + React Testing Library + MSW tests under `tests/` that pin down the right behavior.

## Layout

- `src/search/` — SearchBar, SearchInput, SearchDropdown, useSearchQuery hook, parseQuery utility
- `src/server/` — MSW handlers, seeded store, test server bootstrap
- `tests/` — smoke tests covering the legitimate flow

## Local

```
npm ci
npm test
```
