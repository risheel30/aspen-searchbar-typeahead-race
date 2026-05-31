import React from 'react';

export function SearchInput({ value, onChange, onKeyDown, onFocus, onBlur }) {
  return (
    <input
      type="text"
      data-testid="search-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      aria-autocomplete="list"
      aria-controls="search-dropdown"
    />
  );
}
