import { PromptFormData } from './types';

export type PresetKey = 'custom' | 'portrait' | 'background' | 'product' | 'colorGrade' | 'objectRemoval' | 'upscale';

interface Preset {
  name: string;
  description: string;
  defaults: Partial<PromptFormData>;
}

export const PRESETS: Record<PresetKey, Preset> = {
  custom: {
    name: 'Custom',
    description: 'Start from scratch',
    defaults: {},
  },
  portrait: {
    name: 'Portrait Retouch',
    description: 'Professional portrait enhancement with natural skin retouching',
    defaults: {
      goal: 'Enhance portrait with professional retouching while maintaining natural appearance',
      subject: 'Portrait photograph',
      style: 'Professional, natural',
      lighting: 'Soft, flattering light',
      realism: 'natural',
      constraints: 'Preserve facial features and natural skin texture',
      negative: 'No artificial smoothing, no plastic-looking skin, no color shifts',
    },
  },
  background: {
    name: 'Background Remove/Replace',
    description: 'Clean background removal or replacement',
    defaults: {
      goal: 'Remove background and replace with clean backdrop',
      style: 'Clean, professional',
      constraints: 'Keep subject edges sharp and natural',
      negative: 'No halos, no edge artifacts, no color spill',
    },
  },
  product: {
    name: 'Product Photo Cleanup',
    description: 'Clean up product photos for e-commerce',
    defaults: {
      goal: 'Clean up product photo for professional e-commerce use',
      subject: 'Product photograph',
      style: 'Clean, commercial',
      lighting: 'Even, professional lighting',
      realism: 'photorealistic',
      constraints: 'Maintain accurate product colors and details',
      negative: 'No shadows, no reflections, no background distractions',
    },
  },
  colorGrade: {
    name: 'Color Grade',
    description: 'Professional color grading and tone adjustment',
    defaults: {
      goal: 'Apply professional color grading',
      style: 'Cinematic, polished',
      realism: 'enhanced',
      constraints: 'Preserve original composition and details',
    },
  },
  objectRemoval: {
    name: 'Object Removal',
    description: 'Remove unwanted objects or blemishes',
    defaults: {
      goal: 'Remove unwanted objects while maintaining natural appearance',
      realism: 'photorealistic',
      constraints: 'Preserve surrounding context and textures',
      negative: 'No visible patches, no blurring, no artifacts',
    },
  },
  upscale: {
    name: 'Upscale/Sharpen',
    description: 'Enhance resolution and sharpness',
    defaults: {
      goal: 'Upscale and enhance image sharpness',
      realism: 'photorealistic',
      outputQuality: 'Maximum quality, high resolution',
      constraints: 'Preserve original details and avoid over-sharpening',
      negative: 'No artificial sharpening halos, no noise amplification',
    },
  },
};
