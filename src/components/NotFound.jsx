import React from 'react';
import { useTheme } from '../context/ThemeContext';

export const NotFound = () => {
  const { fontFamily } = useTheme();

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

  return (
    <div className={`not-found ${getFontClass()}`}>
      <div className="not-found-emoji">😕</div>
      <h2 className="not-found-title">No Definitions Found</h2>
      <p className="not-found-text">
        Sorry pal, we couldn't find definitions for the word you were looking for. You can try the search again at later time or head to the web instead.
      </p>
    </div>
  );
};

