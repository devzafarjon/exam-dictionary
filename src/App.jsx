import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Header } from './components/Header';
import { SearchField } from './components/SearchField';
import { DictionaryEntry } from './components/DictionaryEntry';
import { NotFound } from './components/NotFound';
import { fetchWordDefinition } from './services/dictionaryApi';

const AppContent = () => {
  const { isDark, fontFamily } = useTheme();
  const [searchValue, setSearchValue] = useState('');
  const [searchState, setSearchState] = useState('idle');
  const [error, setError] = useState('');
  const [wordData, setWordData] = useState(null);
  const [audio, setAudio] = useState(null);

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

  const handleSearch = async () => {
    const trimmedValue = searchValue.trim();
    
    if (!trimmedValue) {
      setError("Whoops, can't be empty...");
      setSearchState('error');
      return;
    }

    setError('');
    setSearchState('loading');
    setWordData(null);

    try {
      const data = await fetchWordDefinition(trimmedValue);
      if (data && data.length > 0) {
        setWordData(data[0]);
        setSearchState('success');
      } else {
        setSearchState('not-found');
      }
    } catch (err) {
      if (err instanceof Error && err.message === 'NOT_FOUND') {
        setSearchState('not-found');
      } else {
        setError('Something went wrong. Please try again.');
        setSearchState('error');
      }
    }
  };

  const handlePlayAudio = (audioUrl) => {
    if (audio) {
      audio.pause();
    }
    const newAudio = new Audio(audioUrl);
    newAudio.play().catch(console.error);
    setAudio(newAudio);
  };

  const handleInputChange = (value) => {
    setSearchValue(value);
    if (error) {
      setError('');
      setSearchState('idle');
    }
  };

  return (
    <div className={`app-container ${getFontClass()}`}>
      <div className="container">
        <Header />
        
        <div className="search-container">
          <SearchField
            value={searchValue}
            onChange={handleInputChange}
            onSubmit={handleSearch}
            error={error}
          />
        </div>

        <main>
          {searchState === 'loading' && (
            <div className="loading-state">
              <p className="state-text">Loading...</p>
            </div>
          )}

          {searchState === 'success' && wordData && (
            <DictionaryEntry data={wordData} onPlayAudio={handlePlayAudio} />
          )}

          {searchState === 'not-found' && <NotFound />}

          {searchState === 'idle' && (
            <div className="idle-state">
              <p className="state-text">Start typing a word to search...</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;

