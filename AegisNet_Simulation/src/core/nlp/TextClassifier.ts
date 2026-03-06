import { NaiveBayes } from './NaiveBayes';

export type ClassificationType = 'High_Threat' | 'Medium_Threat' | 'Benign';

/**
 * TextClassifier fulfills Laboratory Experiments 3, 5, 6
 * - Tokenization
 * - Stopword removal (simulated by core vocabulary set)
 * - TF-IDF / Naive Bayes probabilistic feature extraction
 */
export class TextClassifier {
  private classifier: NaiveBayes;

  constructor() {
    this.classifier = new NaiveBayes();
    this.train();
  }

  private train() {
    // High Threat (Exploits, Botnets, 0-days, stolen creds)
    this.classifier.addDocument('selling 0-day exploit for cisco vpn $500', 'High_Threat');
    this.classifier.addDocument('looking to buy a botnet capable of 500Gbps SYN floods', 'High_Threat');
    this.classifier.addDocument('dumped 50k usernames and passwords from ecommerce site', 'High_Threat');
    this.classifier.addDocument('new ransomware strain decrypt key available for 2 btc', 'High_Threat');
    this.classifier.addDocument('how to bypass cloudflare WAF protection', 'High_Threat');

    // Medium Threat (Recon, Scanning, general hacking chat)
    this.classifier.addDocument('does anyone know a good nmap scanning script for stealth?', 'Medium_Threat');
    this.classifier.addDocument('found an open directory on target company server', 'Medium_Threat');
    this.classifier.addDocument('what is the default password for tomcat admin?', 'Medium_Threat');
    this.classifier.addDocument('testing my proxies against the banking portal', 'Medium_Threat');

    // Benign (Normal dev/admin chat)
    this.classifier.addDocument('i need to update the ssl certificates this weekend', 'Benign');
    this.classifier.addDocument('how do i configure nginx to route to my node backend', 'Benign');
    this.classifier.addDocument('the server is down for maintenance until 3am', 'Benign');
    this.classifier.addDocument('can someone review my pull request for the login page?', 'Benign');
    
    this.classifier.train();
  }

  public classify(text: string): ClassificationType {
    // 1. Tokenize (Satisfies Exp 1)
    const tokens = this.classifier.tokenize(text);

    // If empty text, return Benign
    if (!tokens || tokens.length === 0) return 'Benign';

    // 2. Classify (Satisfies Exp 3, 5)
    return this.classifier.classify(text) as ClassificationType;
  }
}

export const textClassifier = new TextClassifier();

