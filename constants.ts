import { Project } from './types';

export const HERO_IMAGE = "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop";

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Casa Horizonte',
    category: 'RESIDENCIAL',
    location: 'Valle de Bravo, México',
    year: '2023',
    description: 'Una residencia unifamiliar que se funde con el paisaje boscoso, utilizando materiales locales y grandes ventanales para maximizar la luz natural.',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800'
    ]
  },
  {
    id: '2',
    title: 'Torre Reforma Centro',
    category: 'COMERCIAL',
    location: 'Ciudad de México',
    year: '2022',
    description: 'Espacios corporativos de vanguardia diseñados para la colaboración y la productividad, con certificación LEED Gold.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800'
    ]
  },
  {
    id: '3',
    title: 'Loft Industrial',
    category: 'INTERIORISMO',
    location: 'Guadalajara, Jalisco',
    year: '2024',
    description: 'Rehabilitación de una antigua fábrica textil convertida en lofts de lujo, respetando la estructura original de acero y concreto.',
    imageUrl: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=800',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?q=80&w=800'
    ]
  },
  {
    id: '4',
    title: 'Sueño de una Noche',
    category: 'ESCENOGRAFIA',
    location: 'Teatro Principal, CDMX',
    year: '2023',
    description: 'Diseño escenográfico que explora la dualidad entre lo etéreo y lo tangible mediante el uso de luz dramática y estructuras modulares móviles.',
    imageUrl: 'https://images.unsplash.com/photo-1514306191717-45224512c2d2?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1514306191717-45224512c2d2?q=80&w=800',
      'https://images.unsplash.com/photo-1503095392237-fa4221e35a87?q=80&w=800',
      'https://images.unsplash.com/photo-1468359601543-843bfaef291a?q=80&w=800',
      'https://images.unsplash.com/photo-1507676184212-d03ab07a11d0?q=80&w=800',
      'https://images.unsplash.com/photo-1478720568477-152d9b164e63?q=80&w=800'
    ]
  },
    {
    id: '5',
    title: 'Villa Serena',
    category: 'RESIDENCIAL',
    location: 'Tulum, Quintana Roo',
    year: '2023',
    description: 'Arquitectura brutalista suavizada con vegetación tropical endémica.',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800'
    ]
  }
];