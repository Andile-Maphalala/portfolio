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
    {
      title: 'Photographs',
      photos: [
        { file: '20260129185434_1.jpg', alt: 'Sunset over the bay', caption: 'Cap Run' },
        { file: '20260130175726_1.jpg', alt: 'Sunset over the bay', caption: 'Home' },
        { file: '20260205191920_1.jpg', alt: 'Sunset over the bay', caption: 'MVP' },
        { file: '20260208201139_1.jpg', alt: 'Sunset over the bay', caption: 'Haha' },
        { file: '20260208201139_2.jpg', alt: 'Sunset over the bay', caption: 'sdfsdf' },
        { file: '20260628200043_1.jpg', alt: 'Sunset over the bay', caption: 'sdfertetsdfsfsdf' },
        { file: '20260629191341_1.jpg', alt: 'Sunset over the bay', caption: 'sdfsdfsfsdf' },
        { file: '20260705170249_1.jpg', alt: 'Sunset over the bay', caption: 'sdfertertetsdfsfsdf' },
        { file: '20261006180126_1.jpg', alt: 'Sunset over the bay', caption: 'dgdfg' },
        { file: '20261205205125_1.jpg', alt: 'Sunset over the bay', caption: 'dfgdgd' },
        { file: '20261205213920_1.jpg', alt: 'Sunset over the bay', caption: 'sdfdfgdfgsdfsfsdf' },
        { file: '20261206173256_1.jpg', alt: 'Sunset over the bay', caption: 'ertetete' },
        { file: '20261206174122_1.jpg', alt: 'Sunset over the bay', caption: 'sdfsddfgdfgfsfsdf' },
      ],
    },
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
