import React from 'react';

export interface Project {
  id: number;
  title: string;
  sector: string;
  description: string;
  year: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  imageUrl: string;
  link: string;
}

export interface TechItem {
  id: number;
  name: string;
  icon: React.ReactNode;
}