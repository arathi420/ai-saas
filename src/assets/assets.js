import { Pencil, Hash, Image, Scissors, Eraser, FileText } from 'lucide-react';

export const AiToolsData = [
  {
    title: 'AI Article Writer',
    description: 'Generate high-quality, engaging articles on any topic with our AI writing technology.',
    path: '/ai-article-writer',
    bg: { from: '#3b82f6', to: '#2563eb' },
    Icon: Pencil
  },
  {
    title: 'Blog Title Generator',
    description: 'Find the perfect, catchy title for your blog posts with our AI-powered generator.',
    path: '/blog-title-generator',
    bg: { from: '#a855f7', to: '#7e22ce' },
    Icon: Hash
  },
  {
    title: 'AI Image Generation',
    description: 'Create stunning visuals with our AI image generation tool. Experience the power of AI.',
    path: '/ai-image-generation',
    bg: { from: '#22c55e', to: '#16a34a' },
    Icon: Image
  },
  {
    title: 'Background Removal',
    description: 'Effortlessly remove backgrounds from your images with our AI-driven tool.',
    path: '/background-removal',
    bg: { from: '#f97316', to: '#ea580c' },
    Icon: Scissors
  },
  {
    title: 'Object Removal',
    description: 'Remove unwanted objects from your images seamlessly with our AI object removal tool.',
    path: '/object-removal',
    bg: { from: '#6366f1', to: '#4f46e5' },
    Icon: Eraser
  },
  {
    title: 'Resume Reviewer',
    description: 'Get your resume reviewed by AI to improve your chances of landing your dream job.',
    path: '/resume-reviewer',
    bg: { from: '#14b8a6', to: '#0d9488' },
    Icon: FileText
  }
];
