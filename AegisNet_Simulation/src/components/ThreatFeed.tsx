import React, { useState, useEffect } from 'react';
import { textClassifier, ClassificationType } from '../core/nlp/TextClassifier';
import { nerTagger } from '../core/nlp/NERTagger';
import { ShieldAlert, Info, ShieldCheck } from 'lucide-react';

interface ThreatPost {
  id: string;
  text: string;
  classification: ClassificationType;
  timestamp: string;
}

const MOCK_POSTS = [
  "selling 0-day exploit for Windows RDP $500",
  "i need to update the ssl certificates this weekend",
  "looking to buy a botnet capable of 500Gbps SYN floods",
  "what is the default password for tomcat admin?",
  "how do i configure nginx to route to my node backend",
  "dumped 50k usernames and passwords from bank database",
  "testing my proxies against the banking portal",
];

export const ThreatFeed: React.FC = () => {
  const [posts, setPosts] = useState<ThreatPost[]>([]);

  useEffect(() => {
    // Simulate incoming dark web forum posts every 4 seconds
    const interval = setInterval(() => {
      const rawText = MOCK_POSTS[Math.floor(Math.random() * MOCK_POSTS.length)];
      
      // Hit the NLP classifier
      const classification = textClassifier.classify(rawText);

      const newPost: ThreatPost = {
        id: Math.random().toString(36).substring(7),
        text: rawText,
        classification,
        timestamp: new Date().toLocaleTimeString(),
      };

      setPosts((prev) => [newPost, ...prev].slice(0, 10)); // Keep last 10
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getStyle = (type: ClassificationType) => {
    switch (type) {
      case 'High_Threat': return "bg-red-500/10 border-red-500/30 text-red-500";
      case 'Medium_Threat': return "bg-orange-500/10 border-orange-500/30 text-orange-400";
      case 'Benign': return "bg-green-500/10 border-green-500/30 text-green-400";
    }
  };

  const getIcon = (type: ClassificationType) => {
    switch (type) {
      case 'High_Threat': return <ShieldAlert size={14} />;
      case 'Medium_Threat': return <Info size={14} />;
      case 'Benign': return <ShieldCheck size={14} />;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase flex items-center gap-2">
          Dark Web Threat Intel Feed
        </h3>
        <span className="text-[10px] bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full font-mono">
          NLP Classifier Active
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-2 pr-2">
        {posts.length === 0 ? (
          <div className="text-xs text-muted-foreground text-center py-4">
            Monitoring underground forums...
          </div>
        ) : (
          posts.map(post => (
            <div key={post.id} className="text-xs border-b border-border/40 pb-2 last:border-0 hover:bg-muted/20 p-2 -mx-2 rounded transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="text-muted-foreground font-mono leading-relaxed mt-0.5 max-w-[80%] flex flex-wrap gap-x-1 items-center">
                  "
                  {nerTagger.extractEntities(post.text).map((token, i) => (
                    token.type === 'None' ? (
                      <span key={i}>{token.text}</span>
                    ) : (
                      <span key={i} title={`NER Entity: ${token.type}`} className={`px-1 rounded text-[9px] font-bold uppercase tracking-wider ${
                        token.type === 'Malware' ? 'bg-red-500/20 text-red-500 border border-red-500/30' :
                        token.type === 'AttackVector' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                        'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      }`}>
                        {token.text}
                      </span>
                    )
                  ))}
                  "
                </div>
                <div className={`shrink-0 flex items-center gap-1.5 px-2 py-1 rounded border ${getStyle(post.classification)}`}>
                  {getIcon(post.classification)}
                  <span className="font-bold text-[10px] uppercase">{post.classification.replace('_', ' ')}</span>
                </div>
              </div>
              <div className="mt-1 text-[10px] text-muted-foreground/60 w-full text-right">
                {post.timestamp}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
