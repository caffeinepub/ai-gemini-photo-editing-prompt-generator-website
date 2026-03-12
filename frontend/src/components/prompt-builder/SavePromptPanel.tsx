import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Loader2 } from 'lucide-react';
import { useSavePrompt } from '../../hooks/usePromptHistory';
import { toast } from 'sonner';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LogIn } from 'lucide-react';

interface SavePromptPanelProps {
  prompt: string;
}

export default function SavePromptPanel({ prompt }: SavePromptPanelProps) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const [title, setTitle] = useState('');
  const { mutate: savePrompt, isPending } = useSavePrompt();

  if (!isAuthenticated) {
    return (
      <Alert>
        <LogIn className="h-4 w-4" />
        <AlertDescription>
          Sign in to save your prompts and access them later.
        </AlertDescription>
      </Alert>
    );
  }

  const handleSave = () => {
    if (!title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    if (!prompt.trim()) {
      toast.error('No prompt to save');
      return;
    }

    savePrompt(
      { title: title.trim(), content: prompt },
      {
        onSuccess: () => {
          toast.success('Prompt saved successfully!');
          setTitle('');
        },
        onError: () => {
          toast.error('Failed to save prompt');
        },
      }
    );
  };

  return (
    <div className="border-t pt-4 space-y-3">
      <div className="space-y-2">
        <Label htmlFor="promptTitle">Save Prompt</Label>
        <Input
          id="promptTitle"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a title for this prompt"
          disabled={isPending}
        />
      </div>
      <Button onClick={handleSave} disabled={isPending || !title.trim()} className="w-full">
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            Save Prompt
          </>
        )}
      </Button>
    </div>
  );
}
