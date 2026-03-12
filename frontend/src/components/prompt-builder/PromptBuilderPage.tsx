import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { PromptFormData, getDefaultFormData } from './types';
import { formatPrompt } from './promptFormatter';
import { PRESETS, PresetKey } from './presets';
import AdvancedSection from './AdvancedSection';
import PromptActions from './PromptActions';
import SavePromptPanel from './SavePromptPanel';
import PromptHistory from '../history/PromptHistory';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';

export default function PromptBuilderPage() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  
  const [formData, setFormData] = useState<PromptFormData>(getDefaultFormData());
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<PresetKey>('custom');

  const updateField = <K extends keyof PromptFormData>(field: K, value: PromptFormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePresetChange = (preset: PresetKey) => {
    setSelectedPreset(preset);
    if (preset !== 'custom') {
      const presetData = PRESETS[preset];
      setFormData({ ...getDefaultFormData(), ...presetData.defaults });
    }
  };

  const handleGenerate = () => {
    const prompt = formatPrompt(formData);
    setGeneratedPrompt(prompt);
  };

  const handleReset = () => {
    if (selectedPreset !== 'custom') {
      const presetData = PRESETS[selectedPreset];
      setFormData({ ...getDefaultFormData(), ...presetData.defaults });
    } else {
      setFormData(getDefaultFormData());
    }
    setGeneratedPrompt('');
  };

  const handleLoadPrompt = (content: string) => {
    setGeneratedPrompt(content);
    // Optionally try to parse back into form fields, but at minimum show the prompt
  };

  useEffect(() => {
    if (Object.values(formData).some((val) => val !== '')) {
      handleGenerate();
    }
  }, [formData]);

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-chart-1" />
              Prompt Builder
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Preset Selection */}
            <div className="space-y-2">
              <Label htmlFor="preset">Preset Template</Label>
              <Select value={selectedPreset} onValueChange={(val) => handlePresetChange(val as PresetKey)}>
                <SelectTrigger id="preset">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="custom">Custom</SelectItem>
                  <SelectItem value="portrait">Portrait Retouch</SelectItem>
                  <SelectItem value="background">Background Remove/Replace</SelectItem>
                  <SelectItem value="product">Product Photo Cleanup</SelectItem>
                  <SelectItem value="colorGrade">Color Grade</SelectItem>
                  <SelectItem value="objectRemoval">Object Removal</SelectItem>
                  <SelectItem value="upscale">Upscale/Sharpen</SelectItem>
                </SelectContent>
              </Select>
              {selectedPreset !== 'custom' && (
                <p className="text-xs text-muted-foreground">{PRESETS[selectedPreset].description}</p>
              )}
            </div>

            {/* Main Fields */}
            <div className="space-y-2">
              <Label htmlFor="goal">Edit Goal / Description *</Label>
              <Textarea
                id="goal"
                value={formData.goal}
                onChange={(e) => updateField('goal', e.target.value)}
                placeholder="What do you want to achieve? (e.g., 'Remove background and replace with studio backdrop')"
                rows={3}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject Details</Label>
                <Input
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  placeholder="e.g., 'Portrait of a woman'"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="style">Desired Style</Label>
                <Input
                  id="style"
                  value={formData.style}
                  onChange={(e) => updateField('style', e.target.value)}
                  placeholder="e.g., 'Natural, professional'"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="lighting">Lighting</Label>
                <Input
                  id="lighting"
                  value={formData.lighting}
                  onChange={(e) => updateField('lighting', e.target.value)}
                  placeholder="e.g., 'Soft, even lighting'"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="composition">Composition / Crop</Label>
                <Input
                  id="composition"
                  value={formData.composition}
                  onChange={(e) => updateField('composition', e.target.value)}
                  placeholder="e.g., 'Center-framed'"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="colorTone">Color / Tone</Label>
                <Input
                  id="colorTone"
                  value={formData.colorTone}
                  onChange={(e) => updateField('colorTone', e.target.value)}
                  placeholder="e.g., 'Warm tones, vibrant'"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="realism">Realism Level</Label>
                <Select value={formData.realism} onValueChange={(val) => updateField('realism', val)}>
                  <SelectTrigger id="realism">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Not specified</SelectItem>
                    <SelectItem value="photorealistic">Photorealistic</SelectItem>
                    <SelectItem value="natural">Natural</SelectItem>
                    <SelectItem value="enhanced">Enhanced</SelectItem>
                    <SelectItem value="artistic">Artistic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="constraints">Constraints (Must Not Change)</Label>
              <Input
                id="constraints"
                value={formData.constraints}
                onChange={(e) => updateField('constraints', e.target.value)}
                placeholder="e.g., 'Keep facial features unchanged'"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="negative">Negative Instructions (Avoid)</Label>
              <Textarea
                id="negative"
                value={formData.negative}
                onChange={(e) => updateField('negative', e.target.value)}
                placeholder="What to avoid (e.g., 'No artificial smoothing, no color shifts')"
                rows={2}
              />
            </div>

            {/* Advanced Section */}
            <AdvancedSection formData={formData} updateField={updateField} />

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button onClick={handleGenerate} className="flex-1">
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Prompt
              </Button>
              <Button onClick={handleReset} variant="outline">
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Generated Prompt Output */}
        {generatedPrompt && (
          <Card>
            <CardHeader>
              <CardTitle>Generated Prompt</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={generatedPrompt}
                onChange={(e) => setGeneratedPrompt(e.target.value)}
                rows={8}
                className="font-mono text-sm"
              />
              <PromptActions
                prompt={generatedPrompt}
                onReset={handleReset}
              />
              {isAuthenticated && (
                <SavePromptPanel prompt={generatedPrompt} />
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* History Sidebar */}
      <div className="lg:col-span-1">
        <PromptHistory onLoadPrompt={handleLoadPrompt} />
      </div>
    </div>
  );
}
