import React, { useState } from 'react';
import { SearchInput } from './SearchInput';
import { SearchDropdown } from './SearchDropdown';
import { useSearchQuery } from './useSearchQuery';

export function SearchBar() {
  const [value, setValue] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const { results, loading } = useSearchQuery(value);

  const handleChange = (next) => {
    setValue(next);
    setIsOpen(true);
    setHighlightedIndex(0);
  };

  const handleSelect = (item) => {
    setValue(item.id);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      const selected = results[highlightedIndex];
      if (selected) {
        setValue(selected.id);
        setIsOpen(false);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleBlur = () => {
    setIsOpen(false);
  };

  const handleFocus = () => {
    if (value.length > 0) setIsOpen(true);
  };

  return (
    <div data-testid="search-bar" className="search-bar">
      <SearchInput
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
      {isOpen && (
        <SearchDropdown
          items={results}
          highlightedIndex={highlightedIndex}
          onSelect={handleSelect}
          loading={loading}
        />
      )}
    </div>
  );
}
