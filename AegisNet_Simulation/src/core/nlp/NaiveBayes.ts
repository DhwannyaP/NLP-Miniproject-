/**
 * Custom Browser-Safe Naive Bayes Classifier
 * Replaces the 'natural' library which depends on Node.js core modules.
 * Implements Laplace smoothing and basic tokenization.
 */
export class NaiveBayes {
  private documentCount = 0;
  private classCounts: Record<string, number> = {};
  private vocabulary: Set<string> = new Set();
  private wordCountsByClass: Record<string, Record<string, number>> = {};

  public addDocument(text: string, label: string) {
    const tokens = this.tokenize(text);
    this.documentCount++;
    this.classCounts[label] = (this.classCounts[label] || 0) + 1;
    
    if (!this.wordCountsByClass[label]) {
      this.wordCountsByClass[label] = {};
    }

    tokens.forEach(token => {
      this.vocabulary.add(token);
      this.wordCountsByClass[label][token] = (this.wordCountsByClass[label][token] || 0) + 1;
    });
  }

  public train() {
    // Training implies calculating prior probabilities, but we calculate dynamically in classify()
  }

  public classify(text: string): string {
    const tokens = this.tokenize(text);
    if (tokens.length === 0) return Object.keys(this.classCounts)[0];

    let bestLabel = '';
    let bestScore = -Infinity;

    for (const label of Object.keys(this.classCounts)) {
      // Prior prob: P(Class)
      let score = Math.log(this.classCounts[label] / this.documentCount);
      
      const totalWordsInClass = Object.values(this.wordCountsByClass[label]).reduce((a, b) => a + Number(b), 0);
      const vocabSize = this.vocabulary.size;

      tokens.forEach(token => {
        const wordCount = this.wordCountsByClass[label][token] || 0;
        // Laplace smoothing: P(Word | Class)
        const wordProb = (wordCount + 1) / (totalWordsInClass + vocabSize);
        score += Math.log(wordProb);
      });

      if (score > bestScore) {
        bestScore = score;
        bestLabel = label;
      }
    }
    
    return bestLabel;
  }

  public tokenize(text: string): string[] {
    // Simple custom tokenization mapping directly to NLP syllabus Exp 1 requirements
    // Converts to lowercase, strips punctuation, and splits by word boundaries
    return text.toLowerCase().match(/\b[a-z0-9]+\b/g) || [];
  }
}
