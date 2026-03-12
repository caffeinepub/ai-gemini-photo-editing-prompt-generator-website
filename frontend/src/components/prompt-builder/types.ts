export interface PromptFormData {
  goal: string;
  subject: string;
  style: string;
  lighting: string;
  composition: string;
  colorTone: string;
  realism: string;
  constraints: string;
  negative: string;
  // Advanced fields
  cameraLens: string;
  aspectRatio: string;
  outputQuality: string;
  stepByStep: string;
}

export function getDefaultFormData(): PromptFormData {
  return {
    goal: '',
    subject: '',
    style: '',
    lighting: '',
    composition: '',
    colorTone: '',
    realism: '',
    constraints: '',
    negative: '',
    cameraLens: '',
    aspectRatio: '',
    outputQuality: '',
    stepByStep: '',
  };
}
