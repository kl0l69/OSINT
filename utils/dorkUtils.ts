import { DorkTemplate, GeneratedDork, Platform } from '../types';
import { dorkTemplates } from '../data/dorks';
import { platforms } from '../data/platforms';

// This is the object we build from the single query string
export interface UserInput {
  username: string;
  fullname: string;
  email: string;
  phone: string;
  domain: string;
  location: string;
  imageUrl: string;
}

const platformMap = new Map<string, Platform>(platforms.map(p => [p.id, p]));

// --- Smart Input Analysis ---
const REGEX = {
    // A simple email regex
    EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    // Detects common image file extensions
    IMAGE_URL: /\.(jpg|jpeg|png|gif|bmp|webp)$/i,
    // A very loose phone number pattern
    PHONE: /[\s\d-()+.]{7,}/,
    // A simple domain pattern
    DOMAIN: /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
};

/**
 * Analyzes a single query string and breaks it down into a UserInput object.
 * @param query The single string from the user.
 * @returns A UserInput object.
 */
export const analyzeInput = (query: string): UserInput => {
    const cleanQuery = query.trim();
    const emptyInput: UserInput = { username: '', fullname: '', email: '', phone: '', domain: '', location: '', imageUrl: '' };

    if (REGEX.EMAIL.test(cleanQuery)) {
        return {
            ...emptyInput,
            email: cleanQuery,
            username: cleanQuery.split('@')[0], // Use part before @ as potential username
            domain: cleanQuery.split('@')[1], // Use part after @ as domain
        };
    }
    if (REGEX.IMAGE_URL.test(cleanQuery)) {
        return { ...emptyInput, imageUrl: cleanQuery };
    }
     if (REGEX.DOMAIN.test(cleanQuery) && !cleanQuery.includes(' ')) {
        return { ...emptyInput, domain: cleanQuery };
    }
    if (REGEX.PHONE.test(cleanQuery) && cleanQuery.length < 20) {
        return { ...emptyInput, phone: cleanQuery.replace(/\s/g, '') }; // Remove spaces for consistency
    }
    
    // Default case: treat as username and/or fullname
    return { ...emptyInput, username: cleanQuery.replace(/\s/g, ''), fullname: cleanQuery };
};


const replacePlaceholders = (template: string, input: UserInput): string | null => {
  let result = template;
  const placeholders = template.match(/\{\{([A-Z_]+)\}\}/g) || [];

  for (const placeholder of placeholders) {
    const key = placeholder.replace(/[{}]/g, '').toLowerCase();
    
    const mappedKey = key === 'image_url' ? 'imageUrl' : key as keyof UserInput;
    
    const value = input[mappedKey as keyof UserInput]?.trim();

    if (!value) {
      // If a placeholder is required but its value is missing from the analyzed input,
      // we invalidate this specific dork so it doesn't get generated.
      return null;
    }
    result = result.replace(new RegExp(placeholder, 'g'), value);
  }

  return result;
};

export const generateDorks = (input: UserInput, selectedPlatformIds: string[]): GeneratedDork[] => {
  const generatedDorks: GeneratedDork[] = [];
  const allPlatformsSelected = selectedPlatformIds.includes('all');

  const relevantTemplates = allPlatformsSelected
    ? dorkTemplates
    : dorkTemplates.filter(template => selectedPlatformIds.includes(template.platform));

  relevantTemplates.forEach(template => {
    const platform = platformMap.get(template.platform);
    if (!platform) return;

    // Main template
    const mainDork = replacePlaceholders(template.template, input);
    if (mainDork) {
      generatedDorks.push({
        id: `${template.platform}-${template.name}-main-${Math.random()}`,
        platform,
        dork: mainDork,
        name: template.name,
        description: template.description,
      });
    }

    // Variants
    template.variants.forEach((variant, index) => {
      const variantDork = replacePlaceholders(variant, input);
      if (variantDork) {
        generatedDorks.push({
          id: `${template.platform}-${template.name}-variant-${index}-${Math.random()}`,
          platform,
          dork: variantDork,
          name: `${template.name} (متغير)`,
          description: template.description,
        });
      }
    });
  });

  return generatedDorks;
};
