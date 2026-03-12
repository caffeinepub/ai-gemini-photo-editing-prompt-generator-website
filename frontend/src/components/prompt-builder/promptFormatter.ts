import { PromptFormData } from './types';

export function formatPrompt(data: PromptFormData): string {
  const sections: string[] = [];

  // Main goal/description
  if (data.goal) {
    sections.push(`EDIT GOAL: ${data.goal}`);
  }

  // Subject details
  if (data.subject) {
    sections.push(`SUBJECT: ${data.subject}`);
  }

  // Style and aesthetic
  const styleElements: string[] = [];
  if (data.style) styleElements.push(`Style: ${data.style}`);
  if (data.lighting) styleElements.push(`Lighting: ${data.lighting}`);
  if (data.composition) styleElements.push(`Composition: ${data.composition}`);
  if (data.colorTone) styleElements.push(`Color/Tone: ${data.colorTone}`);
  if (data.realism) styleElements.push(`Realism: ${data.realism}`);
  
  if (styleElements.length > 0) {
    sections.push(`AESTHETIC:\n${styleElements.join('\n')}`);
  }

  // Constraints
  if (data.constraints) {
    sections.push(`CONSTRAINTS (must preserve): ${data.constraints}`);
  }

  // Advanced parameters
  const advancedElements: string[] = [];
  if (data.cameraLens) advancedElements.push(`Camera/Lens: ${data.cameraLens}`);
  if (data.aspectRatio) advancedElements.push(`Aspect Ratio: ${data.aspectRatio}`);
  if (data.outputQuality) advancedElements.push(`Output Quality: ${data.outputQuality}`);
  
  if (advancedElements.length > 0) {
    sections.push(`TECHNICAL:\n${advancedElements.join('\n')}`);
  }

  // Step-by-step instructions
  if (data.stepByStep) {
    sections.push(`PROCESS:\n${data.stepByStep}`);
  }

  // Negative instructions
  if (data.negative) {
    sections.push(`AVOID: ${data.negative}`);
  }

  return sections.join('\n\n');
}
