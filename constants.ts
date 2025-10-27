
import type { ConversionFormat } from './types';

export const SUPPORTED_FORMATS: ConversionFormat[] = [
  { id: 'png', name: 'PNG', mimeType: 'image/png', extension: '.png' },
  { id: 'jpeg', name: 'JPEG', mimeType: 'image/jpeg', extension: '.jpeg' },
  { id: 'webp', name: 'WEBP', mimeType: 'image/webp', extension: '.webp' },
  { id: 'gif', name: 'GIF', mimeType: 'image/gif', extension: '.gif' },
  { id: 'bmp', name: 'BMP', mimeType: 'image/bmp', extension: '.bmp' },
];
