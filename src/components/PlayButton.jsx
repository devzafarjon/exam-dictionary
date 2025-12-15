import React from 'react';

export const PlayButton = ({ onClick, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`play-button ${className}`}
      aria-label="Play pronunciation"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M7 4L16 10L7 16V4Z"
          fill="#A445ED"
          className="play-icon-path"
        />
      </svg>
    </button>
  );
};

