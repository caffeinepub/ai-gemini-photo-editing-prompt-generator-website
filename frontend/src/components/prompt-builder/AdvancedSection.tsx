import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronDown } from 'lucide-react';
import { PromptFormData } from './types';
import { useState } from 'react';

interface AdvancedSectionProps {
  formData: PromptFormData;
  updateField: <K extends keyof PromptFormData>(field: K, value: PromptFormData[K]) => void;
}

export default function AdvancedSection({ formData, updateField }: AdvancedSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="border rounded-lg p-4">
      <CollapsibleTrigger className="flex items-center justify-between w-full text-sm font-medium hover:underline">
        <span>Advanced Options</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="cameraLens">Camera / Lens Metadata</Label>
            <Input
              id="cameraLens"
              value={formData.cameraLens}
              onChange={(e) => updateField('cameraLens', e.target.value)}
              placeholder="e.g., '50mm f/1.8'"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="aspectRatio">Aspect Ratio</Label>
            <Input
              id="aspectRatio"
              value={formData.aspectRatio}
              onChange={(e) => updateField('aspectRatio', e.target.value)}
              placeholder="e.g., '16:9' or '4:3'"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="outputQuality">Output Quality Notes</Label>
          <Input
            id="outputQuality"
            value={formData.outputQuality}
            onChange={(e) => updateField('outputQuality', e.target.value)}
            placeholder="e.g., 'High resolution, print quality'"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="stepByStep">Step-by-Step Edit Instructions</Label>
          <Textarea
            id="stepByStep"
            value={formData.stepByStep}
            onChange={(e) => updateField('stepByStep', e.target.value)}
            placeholder="Detailed editing steps (e.g., '1. Remove blemishes, 2. Adjust exposure, 3. Enhance colors')"
            rows={3}
          />
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
