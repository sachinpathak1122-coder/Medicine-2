
import { Category } from './types';

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.ANTIBIOTIC]: 'bg-red-100 text-red-800 border-red-200',
  [Category.STEROID]: 'bg-orange-100 text-orange-800 border-orange-200',
  [Category.OTC]: 'bg-green-100 text-green-800 border-green-200',
  [Category.PAINKILLER]: 'bg-blue-100 text-blue-800 border-blue-200',
  [Category.ALLERGY]: 'bg-purple-100 text-purple-800 border-purple-200',
  [Category.PRESCRIPTION]: 'bg-amber-100 text-amber-800 border-amber-200',
  [Category.GENERAL]: 'bg-gray-100 text-gray-800 border-gray-200',
};

export const CATEGORY_TAG_COLORS: Record<Category, string> = {
  [Category.ANTIBIOTIC]: 'bg-red-500',
  [Category.STEROID]: 'bg-orange-500',
  [Category.OTC]: 'bg-green-500',
  [Category.PAINKILLER]: 'bg-blue-500',
  [Category.ALLERGY]: 'bg-purple-500',
  [Category.PRESCRIPTION]: 'bg-amber-500',
  [Category.GENERAL]: 'bg-gray-500',
};

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const DISCLAIMER_TEXT = "This app is for informational and organizational purposes only. It does not provide medical diagnosis or treatment advice. Always consult a qualified healthcare professional before taking any medication.";
