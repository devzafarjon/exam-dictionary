import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { PlayButton } from './PlayButton';
import iconNewWindow from '../images/icon-new-window.svg';

export const DictionaryEntry = ({ data, onPlayAudio }) => {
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

  // Get first available audio URL
  const audioUrl = data.phonetics?.find(p => p.audio)?.audio;

  const handlePlayAudio = () => {
    if (audioUrl && onPlayAudio) {
      // Fix audio URL if it starts with // (relative protocol)
      const fixedUrl = audioUrl.startsWith('//') ? `https:${audioUrl}` : audioUrl;
      onPlayAudio(fixedUrl);
    }
  };

  const phonetic = data.phonetic || data.phonetics?.find(p => p.text)?.text || '';

  return (
    <div className={`dictionary-entry ${getFontClass()}`}>
      {/* Word and Phonetic */}
      <div className="word-header">
        <div className="word-title-container">
          <div className="word-row">
            <h1 className="word-title">{data.word}</h1>
            {audioUrl && <PlayButton onClick={handlePlayAudio} />}
          </div>
          {phonetic && (
            <p className="word-phonetic">{phonetic}</p>
          )}
        </div>
      </div>

      {/* Meanings */}
      {data.meanings.map((meaning, index) => (
        <div key={index} className="meaning-section">
          <div className="meaning-header">
            <h2 className="part-of-speech">{meaning.partOfSpeech}</h2>
            <div className="meaning-divider" />
          </div>

          <div className="meaning-content">
            <h3 className="meaning-label">Meaning</h3>
            <ul className="definitions-list">
              {meaning.definitions.map((def, defIndex) => (
                <li key={defIndex} className="definition-item">
                  <span className="definition-bullet" />
                  <p className="definition-text">{def.definition}</p>
                  {def.example && (
                    <p className="definition-example">"{def.example}"</p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {meaning.synonyms && meaning.synonyms.length > 0 && (
            <div className="synonyms-section">
              <h3 className="synonyms-label">Synonyms</h3>
              <div className="synonyms-list">
                {meaning.synonyms.slice(0, 5).map((synonym, synIndex) => (
                  <span
                    key={synIndex}
                    className="synonym-item"
                  >
                    {synonym}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Source */}
      {data.sourceUrls && data.sourceUrls.length > 0 && (
        <div className="source-section">
          <h3 className="source-label">Source</h3>
          <a
            href={data.sourceUrls[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="source-link"
          >
            {data.sourceUrls[0]}
            <img
              src={iconNewWindow}
              alt="Open in new window"
              className="source-icon"
            />
          </a>
        </div>
      )}
    </div>
  );
};

