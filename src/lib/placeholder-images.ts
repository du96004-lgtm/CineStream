import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// The imported JSON file's content is the array itself when using default import.
export const placeholderImages: ImagePlaceholder[] = (data as any).placeholderImages;
