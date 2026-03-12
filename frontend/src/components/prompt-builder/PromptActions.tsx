import { Button } from '@/components/ui/button';
import { Copy, Download, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import { copyToClipboard, downloadAsText } from './promptActions';

interface PromptActionsProps {
  prompt: string;
  onReset: () => void;
}

export default function PromptActions({ prompt, onReset }: PromptActionsProps) {
  const handleCopy = async () => {
    const success = await copyToClipboard(prompt);
    if (success) {
      toast.success('Prompt copied to clipboard!');
    } else {
      toast.error('Failed to copy prompt');
    }
  };

  const handleDownload = () => {
    downloadAsText(prompt, 'gemini-prompt.txt');
    toast.success('Prompt downloaded!');
  };

  return (
    <div className="flex gap-2">
      <Button onClick={handleCopy} variant="outline" size="sm" className="flex-1">
        <Copy className="mr-2 h-4 w-4" />
        Copy
      </Button>
      <Button onClick={handleDownload} variant="outline" size="sm" className="flex-1">
        <Download className="mr-2 h-4 w-4" />
        Download
      </Button>
      <Button onClick={onReset} variant="outline" size="sm">
        <RotateCcw className="h-4 w-4" />
      </Button>
    </div>
  );
}
