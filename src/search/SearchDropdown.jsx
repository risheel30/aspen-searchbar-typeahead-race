import React from 'react';

export function SearchDropdown({ items, highlightedIndex, onSelect, loading }) {
  if (loading) {
    return <div data-testid="search-loading">Loading...</div>;
  }
  if (!items || items.length === 0) {
    return null;
  }
  return (
    <ul id="search-dropdown" data-testid="search-dropdown">
      {items.map((item, idx) => (
        <li
          key={item.id}
          data-testid={`search-option-${item.id}`}
          role="option"
          aria-selected={idx === highlightedIndex ? 'true' : 'false'}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onSelect(item)}
        >
          {item.name}
        </li>
      ))}
    </ul>
  );
}
