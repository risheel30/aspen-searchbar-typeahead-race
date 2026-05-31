import React from 'react';
import { SearchBar } from './search/SearchBar';

export function App() {
  return (
    <div>
      <h1>Searchbar Demo</h1>
      <SearchBar />
      <div data-testid="outside-area" style={{ marginTop: 20 }}>
        outside the search bar
      </div>
    </div>
  );
}

export default App;
