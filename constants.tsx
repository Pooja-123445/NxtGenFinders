
import React from 'react';

export const COLORS = {
  primary: '#16a34a', // Emerald 600
  secondary: '#0891b2', // Cyan 600
  accent: '#ca8a04', // Yellow 600
  danger: '#dc2626', // Red 600
  bg: '#f8fafc'
};

export const FEATURE_INFO = [
  {
    id: 'weather',
    title: 'Weather Forecast',
    icon: <i className="fas fa-cloud-sun text-2xl"></i>,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    description: 'Check rain & temperature'
  },
  {
    id: 'crops',
    title: 'Crop Suggestions',
    icon: <i className="fas fa-leaf text-2xl"></i>,
    color: 'text-green-600',
    bg: 'bg-green-50',
    description: 'Best seeds for your soil'
  },
  {
    id: 'water',
    title: 'Water Level',
    icon: <i className="fas fa-tint text-2xl"></i>,
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
    description: 'Soil moisture & irrigation'
  },
  {
    id: 'schemes',
    title: 'Govt. Schemes',
    icon: <i className="fas fa-landmark text-2xl"></i>,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    description: 'Subsidies & loan help'
  }
];
