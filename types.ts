
// Added import to resolve missing React namespace
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ConsultantResponse {
  features: string[];
  rationale: string;
  estimatedTimeline: string;
  suggestedStack: string;
  exampleUrl?: string; // New field for budget-specific examples
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
