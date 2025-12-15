import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export const SearchField = ({
  value,
  onChange,
  onSubmit,
  error,
  placeholder = 'Search for any word...',
}) => {
  const { isDark, fontFamily } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSubmit();
    }
  };

  const getFontClass = () => {
    switch (fontFamily) {
      case 'serif':
        return 'font-serif';
      case 'mono':
        return 'font-mono';
      default:
        return 'font-sans';
    }
  };

  const getInputClasses = () => {
    let classes = `search-input ${getFontClass()}`;
    
    if (error) {
      classes += ' error';
    } else if (isFocused) {
      classes += ' focused';
    } else if (value) {
      classes += ' filled';
    }
    
    return classes;
  };

  return (
    <div className="search-container">
      <div className="search-wrapper">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={getInputClasses()}
        />
        <svg
          className="search-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </div>
      {error && (
        <p className="search-error">{error}</p>
      )}
    </div>
  );
};

