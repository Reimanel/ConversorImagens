
export interface ConversionFormat {
  id: string;
  name: string;
  mimeType: string;
  extension: string;
}

export interface AppFile {
  id: string;
  file: File;
  previewUrl: string;
}

export interface ConvertedFile {
  id: string;
  url: string;
  fileName: string;
  originalName: string;
}
