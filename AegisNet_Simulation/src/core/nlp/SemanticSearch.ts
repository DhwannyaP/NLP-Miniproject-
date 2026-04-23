export interface IncidentRecord {
  id: string;
  title: string;
  description: string;
}

export interface SearchResult {
  incident: IncidentRecord;
  score: number;
}

/**
 * SemanticSearch fulfills Vector Space Models and Cosine Similarity syllabus requirements.
 * Implements a pure TF-IDF mathematical search engine over historical incident reports.
 */
export class SemanticSearch {
  private corpus: IncidentRecord[] = [
    { id: 'INC-001', title: 'SYN Flood DDoS', description: 'Massive influx of SYN requests targeting the main web server, resulting in resource exhaustion and connection timeouts.' },
    { id: 'INC-002', title: 'SQL Injection Attempt', description: 'Repeated malformed database queries containing UNION SELECT statements detected on the login endpoint.' },
    { id: 'INC-003', title: 'SSH Brute Force', description: 'Multiple failed login attempts for the root user from an external IP address trying dictionary passwords.' },
    { id: 'INC-004', title: 'Ransomware Beaconing', description: 'Suspicious outbound HTTP requests to malicious command and control servers, indicating a possible lateral movement or ransomware beacon.' },
    { id: 'INC-005', title: 'Cross-Site Scripting (XSS)', description: 'Reflected script tags execution detected in URL parameters submitted to the customer portal search function.' },
    { id: 'INC-006', title: 'Data Exfiltration', description: 'Large volume of encrypted outbound traffic to an unknown geographical region detected during off-hours, over UDP port 53.' }
  ];

  private vocabulary: string[] = [];
  private idf: Record<string, number> = {};
  private documentVectors: { id: string, vector: Record<string, number> }[] = [];

  constructor() {
    this.buildIndex();
  }

  // 1. Text Normalization and Tokenization
  private tokenize(text: string): string[] {
    return text.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(w => w.length > 2);
  }

  // 2. Build TF-IDF mappings
  private buildIndex() {
    const docTokens = this.corpus.map(doc => this.tokenize(doc.title + " " + doc.description));
    
    // Calculate Document Frequency
    const df: Record<string, number> = {};
    docTokens.forEach(tokens => {
      const uniqueTokens = Array.from(new Set(tokens));
      uniqueTokens.forEach(token => {
        df[token] = (df[token] || 0) + 1;
        if (!this.vocabulary.includes(token)) this.vocabulary.push(token);
      });
    });

    // Calculate Inverse Document Frequency (IDF)
    const N = this.corpus.length;
    this.vocabulary.forEach(token => {
      this.idf[token] = Math.log(N / (df[token] || 1));
    });

    // Calculate TF-IDF vectors for the corpus
    docTokens.forEach((tokens, i) => {
      const vector: Record<string, number> = {};
      tokens.forEach(token => {
        const tf = tokens.filter(t => t === token).length / tokens.length;
        vector[token] = tf * this.idf[token];
      });
      this.documentVectors.push({ id: this.corpus[i].id, vector });
    });
  }

  // 3. Cosine Similarity Match
  public search(query: string): SearchResult[] {
    const queryTokens = this.tokenize(query);
    if (queryTokens.length === 0) return [];

    // Create TF-IDF vector for query
    const queryVector: Record<string, number> = {};
    queryTokens.forEach(token => {
      // Only process known vocabulary
      if (this.vocabulary.includes(token)) {
          const tf = queryTokens.filter(t => t === token).length / queryTokens.length;
          queryVector[token] = tf * this.idf[token];
      }
    });

    // Calculate Cosine Similarity against all documents
    const results = this.documentVectors.map(docVec => {
      const vecA = queryVector;
      const vecB = docVec.vector;
      
      let dotProduct = 0;
      let magA = 0;
      let magB = 0;

      // Magnitude of A
      Object.values(vecA).forEach(val => magA += val * val);
      magA = Math.sqrt(magA);

      // Magnitude of B and Dot Product
      Object.keys(vecB).forEach(token => {
          magB += vecB[token] * vecB[token];
          if (vecA[token]) {
              dotProduct += vecA[token] * vecB[token];
          }
      });
      magB = Math.sqrt(magB);

      let similarity = 0;
      if (magA > 0 && magB > 0) {
          similarity = dotProduct / (magA * magB);
      }

      const incident = this.corpus.find(c => c.id === docVec.id)!;
      return { incident, score: similarity };
    });

    // Sort by descending score and filter zeroes
    return results.filter(r => r.score > 0).sort((a, b) => b.score - a.score);
  }
}

export const semanticSearch = new SemanticSearch();
