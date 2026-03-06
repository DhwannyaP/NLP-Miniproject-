import nlp from 'compromise';

export interface TaggedToken {
  text: string;
  tags: string[];
}

/**
 * PosTagger fulfills Laboratory Experiments 1 & 2:
 * - Tokenization
 * - Part-of-Speech Tagging
 */
export class PosTagger {
  
  public tagSentence(sentence: string): TaggedToken[] {
    const doc = nlp(sentence);
    const tagged: TaggedToken[] = [];

    // Use the official .json() export from compromise which is much safer
    // and returns a standard array of sentence objects, containing terms.
    const jsonOutput = doc.json() as Record<string, unknown>[];
    
    if (jsonOutput && jsonOutput.length > 0) {
      jsonOutput.forEach(sentenceObj => {
        if (sentenceObj && sentenceObj.terms) {
          (sentenceObj.terms as Record<string, unknown>[]).forEach((term) => {
             tagged.push({
                text: (term.text as string) || (term.normal as string) || '',
                tags: (term.tags as string[]) || []
             });
          });
        }
      });
    }

    return tagged;
  }

  // Helper function for the UI to determine the color of a word based on its POS tag
  public getColorForTags(tags: string[]): string {
    if (tags.includes('Verb')) return 'text-red-400 font-bold'; // Actions
    if (tags.includes('Noun')) return 'text-blue-400 font-bold'; // Targets/Objects
    if (tags.includes('Adjective')) return 'text-green-400 italic'; // Descriptors
    if (tags.includes('Preposition')) return 'text-purple-400 opacity-80'; // Connectors
    
    return 'text-muted-foreground'; // Default (particles, conjunctions, etc)
  }
}

export const posTagger = new PosTagger();
