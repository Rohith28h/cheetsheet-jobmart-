import { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CodeBlock = ({ code, language = 'javascript' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  if (!code) {
    return null;
  }

  return (
    <div className="relative group">
      <div className="bg-muted/50 border border-input rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-muted/80 border-b border-input">
          <span className="text-xs font-medium text-muted-foreground uppercase">
            {language}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors rounded"
            title="Copy code"
          >
            <Icon name={copied ? "Check" : "Copy"} size={12} />
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <pre className="p-4 text-sm overflow-x-auto">
          <code className="text-foreground">{code}</code>
        </pre>
      </div>
    </div>
  );
};

export default CodeBlock;