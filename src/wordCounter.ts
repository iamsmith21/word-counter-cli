export interface CountResult {
  words: number;
  lines: number;
  characters: number;
}

// Now we will write the core logic. Handling different line endings and multiple spaces

export function analyzeText(text: string): CountResult {
  const lines = text.split(/\r\n|\r|\n/).length;

  //Counting characters including spaces
  const characters = text.length;

  //Trimming it first to handle empty or whitespace only files and then split by one plus spaces
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return { words, lines, characters };
}
