// Curated portfolio gallery. Photos are public — only add shots you're happy
// for anyone to see. Put the optimised image files (e.g. ~1600px wide JPEG/WebP)
// in `public/photos/` and reference them here by filename.
//
// Photos are grouped into sections; each section renders its own heading and grid.
// The lightbox arrows move through all photos across sections in display order.
//
// The "full gallery" button links to a passwordless, non-expiring Immich album
// share link. Leave albumUrl empty to hide the button.

export interface Photo {
  /** File name inside public/photos/ */
  file: string;
  /** Short description for screen readers */
  alt: string;
  /** Optional caption shown under the image and in the lightbox */
  caption?: string;
}

export interface PhotoSection {
  /** Section heading */
  title: string;
  /** Optional one-liner under the heading */
  description?: string;
  photos: Photo[];
}

export interface PhotographyGallery {
  albumUrl: string;
  sections: PhotoSection[];
}

export const photographyGallery: PhotographyGallery = {
  albumUrl: '',
  sections: [
    // Add more sections like this:
    // {
    //   title: 'Travel',
    //   description: 'Roads, coastlines and long drives.',
    //   photos: [
    //     { file: 'travel-01.jpg', alt: 'Mountain road at dawn', caption: 'Somewhere on the R62' },
    //   ],
    // },
  ],
};
