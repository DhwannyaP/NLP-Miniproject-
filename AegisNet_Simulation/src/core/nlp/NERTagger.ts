import nlp from 'compromise';

export type EntityType = 'Malware' | 'Organization' | 'AttackVector' | 'None';

export interface NamedEntity {
  text: string;
  type: EntityType;
}

/**
 * NERTagger fulfills Information Extraction / Named Entity Recognition
 * Uses compromise.js to perform dictionary-based entity extraction on raw Threat Feed text.
 */
export class NERTagger {
  // Ontological dictionaries for Cybersecurity context
  private dictionaries = {
    Malware: ['botnet', 'ransomware', 'trojan', 'worm', 'rootkit', 'spyware', 'adware', 'keylogger'],
    Organization: ['cisco', 'windows', 'cloudflare', 'nginx', 'tomcat', 'github', 'aws', 'azure', 'linux'],
    AttackVector: ['0-day', 'zero day', 'syn flood', 'ddos', 'sql injection', 'xss', 'phishing', 'brute force', 'exploit']
  };

  public extractEntities(sentence: string): NamedEntity[] {
    const doc = nlp(sentence);
    const words = doc.terms().out('array') as string[];
    const result: NamedEntity[] = [];

    // Simple custom plugin logic for compromise
    words.forEach(word => {
        const cleanWord = word.toLowerCase().replace(/[^a-z0-9-]/g, '');
        let type: EntityType = 'None';

        if (this.dictionaries.Malware.includes(cleanWord)) type = 'Malware';
        else if (this.dictionaries.Organization.includes(cleanWord)) type = 'Organization';
        else if (this.dictionaries.AttackVector.includes(cleanWord)) type = 'AttackVector';
        
        // Also catch multi-word phrases loosely
        if (type === 'None') {
             if (this.dictionaries.AttackVector.find(v => sentence.toLowerCase().includes(v) && v.includes(cleanWord) && v.split(' ').length > 1)) {
                 // Try to catch multi word phrases like "syn flood" if the word is "syn" or "flood"
                 // This is a naive approximation for the frontend
                 const phrase = this.dictionaries.AttackVector.find(v => sentence.toLowerCase().includes(v) && v.includes(cleanWord));
                 if (phrase) {
                     // Only tag it if we haven't already extracted the whole phrase
                     type = 'AttackVector';
                 }
             }
        }

        result.push({ text: word, type });
    });

    return result;
  }
}

export const nerTagger = new NERTagger();
