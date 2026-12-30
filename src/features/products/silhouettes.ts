import shampoo from '../../assets/products/waadi/keratin-shampoo.png';
import mask from '../../assets/products/waadi/keratin-hair-mask.png';

// Paths follow the original photographs in their native pixel coordinates.
// Keep the label pixels untouched and the rest of the SVG transparent.
export const silhouettes: Record<string, { viewBox: string; path: string }> = {
  [shampoo]: {
    viewBox: '0 0 1013 991',
    path: `M448 57 Q448 52 461 52 L526 53 Q595 46 654 71
      L639 87 Q605 76 547 77 L544 116 L548 120 V145
      Q562 146 562 152 L564 224 L555 225 V229
      L638 236 Q646 236 646 242 V256 Q653 257 653 269
      L652 870 Q652 879 647 890 L634 924 Q631 933 620 933
      Q504 936 383 933 Q373 933 369 923 L354 884 Q351 876 351 869
      V269 Q351 257 359 256 L360 242 Q361 236 369 236
      L445 230 V226 L440 224 L442 152 Q442 147 455 146
      V121 L458 117 V78 Q448 79 448 73 Z`,
  },
  [mask]: {
    viewBox: '0 0 960 1042',
    path: `M142 189 Q142 171 158 170
      C279 157 689 157 800 170 Q817 171 817 190
      V363 L813 364 V370 Q795 372 795 386 L787 866
      Q787 893 763 905 C668 950 291 950 196 905
      Q174 893 173 866 L164 386 Q164 374 146 371
      V365 L142 363 Z`,
  },
};
