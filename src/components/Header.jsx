import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import iconSvg from '../images/icon.svg';
import iconMoon from '../images/icon-moon.svg';
import iconSun from '../images/icon-sun.svg';

export const Header = () => {
  const { isDark, toggleTheme, fontFamily, setFontFamily } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fonts = [
    { value: 'sans', label: 'Sans Serif' },
    { value: 'serif', label: 'Serif' },
    { value: 'mono', label: 'Mono' },
  ];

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

  const currentFont = fonts.find(f => f.value === fontFamily);

  return (
    <header className="header">
      <img
        src={iconSvg}
        alt="Dictionary"
        className="header-logo"
      />

      <div className="header-controls">
        <div className="font-selector" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`font-selector-button ${getFontClass()}`}
          >
            <span>{currentFont?.label}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="font-selector-arrow"
              viewBox="0 0 12 8"
              fill="none"
            >
              <path
                d="M1 1L6 6L11 1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {isDropdownOpen && (
            <div className="font-dropdown">
              {fonts.map((font) => (
                <button
                  key={font.value}
                  onClick={() => {
                    setFontFamily(font.value);
                    setIsDropdownOpen(false);
                  }}
                  className={`font-dropdown-item ${
                    fontFamily === font.value ? 'active' : ''
                  } ${font.value === 'serif' ? 'font-serif' : font.value === 'mono' ? 'font-mono' : 'font-sans'}`}
                >
                  {font.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="divider" />

        <button
          onClick={toggleTheme}
          className="theme-toggle"
          aria-label="Toggle theme"
        >
          <img
            src={isDark ? iconSun : iconMoon}
            alt={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="theme-icon"
          />
        </button>
      </div>
    </header>
  );
};

