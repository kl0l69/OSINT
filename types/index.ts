import React from 'react';

export interface Platform {
  id: string;
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  color?: string; // e.g., 'text-blue-500'
  borderColor?: string; // e.g., 'border-blue-500'
  bgColor?: string; // e.g., 'bg-blue-50'
  hoverBgColor?: string; // e.g., 'hover:bg-blue-100'
  profileUrl?: (username: string) => string;
}

export interface DorkTemplate {
  platform: string;
  name: string;
  category: string;
  template: string;
  description: string;
  variants: string[];
}

export interface GeneratedDork {
  id:string;
  platform: Platform;
  dork: string;
  name: string;
  description: string;
}

// Updated to be more comprehensive for the tools page
export interface Command {
    name: string;
    description: string;
    usage: string;
    example: string;
    category: string;
}