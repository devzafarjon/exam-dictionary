const API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

export const fetchWordDefinition = async (word) => {
  try {
    const response = await fetch(`${API_URL}/${encodeURIComponent(word.toLowerCase().trim())}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('NOT_FOUND');
      }
      throw new Error('Failed to fetch word definition');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error && error.message === 'NOT_FOUND') {
      throw error;
    }
    throw new Error('Network error. Please check your connection and try again.');
  }
};

