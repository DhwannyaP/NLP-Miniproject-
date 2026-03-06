import { NaiveBayes } from './NaiveBayes';

export type Intent = 'Greeting' | 'Status' | 'Mitigation' | 'Explanation' | 'Unknown';

/**
 * ChatbotEngine fulfills Laboratory Experiment 10:
 * Design a rule-based or model-based chatbot capable of handling basic conversation flow.
 */
export class ChatbotEngine {
  private classifier: NaiveBayes;

  constructor() {
    this.classifier = new NaiveBayes();
    this.train();
  }

  private train() {
    // Greetings
    this.classifier.addDocument('hello', 'Greeting');
    this.classifier.addDocument('hi there', 'Greeting');
    this.classifier.addDocument('good morning', 'Greeting');
    this.classifier.addDocument('start system', 'Greeting');

    // Status Queries
    this.classifier.addDocument('what is the system status', 'Status');
    this.classifier.addDocument('are we under attack', 'Status');
    this.classifier.addDocument('show me the current threat level', 'Status');
    this.classifier.addDocument('how many packets are blocked', 'Status');

    // Mitigation Queries
    this.classifier.addDocument('how do i stop a dos attack', 'Mitigation');
    this.classifier.addDocument('what is the mitigation for syn flood', 'Mitigation');
    this.classifier.addDocument('block the source ip', 'Mitigation');
    this.classifier.addDocument('execute lockdown protocol', 'Mitigation');

    // Explanation Queries (XAI)
    this.classifier.addDocument('why was this flagged', 'Explanation');
    this.classifier.addDocument('explain this anomaly', 'Explanation');
    this.classifier.addDocument('what does z-score mean', 'Explanation');
    this.classifier.addDocument('show me the feature importance', 'Explanation');
    
    this.classifier.train();
  }

  public getResponse(input: string, context?: unknown): { intent: Intent, text: string } {
    // Basic NLP preprocessing (Tokenization & Stemming)
    const tokens = this.classifier.tokenize(input);
    if (!tokens || tokens.length === 0) return { intent: 'Unknown', text: "I didn't quite catch that." };

    const intent = this.classifier.classify(input) as Intent;

    switch (intent) {
      case 'Greeting':
        return { intent, text: "Hello, Operator. AegisNet SOC Assistant is online and monitoring network traffic." };
      case 'Status': {
        const c = context as any;
        const alertCount = c?.alerts?.length || 0;
        return { intent, text: `Current status: Tracking ${alertCount} active alerts. System mitigation engine is standing by.` };
      }
      case 'Mitigation':
        return { intent, text: "For active attacks, I recommend utilizing the 'Full Lockdown' feature in the forensics modal, which applies iptables rules and rate limiting dynamically." };
      case 'Explanation':
        return { intent, text: "Anomalies are flagged using an Isolation Forest model. The Z-Score represents how far a packet feature deviates from the normal baseline." };
      default:
        return { intent: 'Unknown', text: "I am not sure how to respond to that. Try asking about 'system status', 'mitigations', or 'explanations'." };
    }
  }
}

export const chatbotEngine = new ChatbotEngine();
