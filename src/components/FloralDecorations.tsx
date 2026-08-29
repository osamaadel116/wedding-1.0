import React from 'react';
import { ThemeType } from '../types';

interface FloralProps {
  theme: ThemeType;
  className?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center' | 'header';
}

/**
 * Botanical Leaf Background Wallpaper Pattern
 * Faint sketched leaf and botanical contour watermark matching the invitation card background
 */
export const BotanicalLeafBackground: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`} aria-hidden="true">
      <svg
        className="w-full h-full opacity-35"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 800 1100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="botanicalSketchPattern" width="200" height="240" patternUnits="userSpaceOnUse">
            {/* Delicate line-art leaf branches */}
            <g stroke="#d5c8ba" strokeWidth="1" fill="none" opacity="0.65">
              {/* Branch 1 */}
              <path d="M20,40 Q60,60 100,50 Q140,40 170,70" />
              <path d="M50,48 C45,30 65,25 70,40 C75,55 55,55 50,48 Z" />
              <path d="M90,52 C95,35 115,40 110,55 C105,65 85,62 90,52 Z" />
              <path d="M130,46 C135,28 155,32 150,48 C145,58 125,56 130,46 Z" />
              
              {/* Branch 2 */}
              <path d="M160,140 Q120,160 80,150 Q40,140 10,170" />
              <path d="M130,148 C135,130 115,125 110,140 C105,155 125,155 130,148 Z" />
              <path d="M90,152 C85,135 65,140 70,155 C75,165 95,162 90,152 Z" />
              <path d="M50,146 C45,128 25,132 30,148 C35,158 55,156 50,146 Z" />

              {/* Single scattered botanical leaf outlines */}
              <path d="M170,20 C185,5 195,18 185,28 C175,38 160,30 170,20 Z" />
              <path d="M25,190 C40,175 50,188 40,198 C30,208 15,200 25,190 Z" />
              <path d="M180,210 C165,195 155,208 165,218 C175,228 190,220 180,210 Z" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#botanicalSketchPattern)" />
      </svg>
    </div>
  );
};

/**
 * Authentic Vector Arabic Bismillah Calligraphy
 * "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
 */
export const BismillahCalligraphy: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#4a2e2b'
}) => {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`} aria-label="Bismillahir Rahmanir Rahim">
      <svg
        viewBox="0 0 420 110"
        className="w-full max-w-[280px] sm:max-w-[340px] h-auto drop-shadow-xs"
        fill={color}
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="translate(0, 5)">
          {/* Detailed Calligraphic Bismillah rendering */}
          {/* Main Bismillah flow curves & diacritics */}
          <path d="M 45 42 C 48 38 52 35 56 32 C 62 28 69 26 76 29 C 81 31 84 36 83 41 C 82 45 77 48 72 49 C 64 51 55 49 48 44 L 45 42 Z" opacity="0.95" />
          <path d="M 52 68 C 50 64 53 60 57 59 C 61 58 65 61 66 65 C 67 69 64 73 60 74 C 56 75 52 72 52 68 Z" />
          
          {/* Allah ligature */}
          <path d="M 85 45 C 92 32 98 22 105 20 C 112 18 118 24 116 32 C 114 42 106 58 100 70 C 97 76 90 78 84 75 C 79 72 80 64 83 58 L 85 45 Z" />
          <path d="M 108 42 C 114 30 120 22 127 20 C 134 18 139 23 138 31 C 136 42 128 58 122 70 C 119 76 113 78 107 75 C 102 72 103 64 106 58 L 108 42 Z" />
          <path d="M 130 45 C 137 38 145 35 153 38 C 160 41 163 48 160 55 C 156 63 147 68 138 67 C 130 66 126 59 128 52 L 130 45 Z" />
          
          {/* Ar-Rahman */}
          <path d="M 165 48 C 172 35 180 25 188 24 C 196 23 200 29 198 38 C 195 48 187 63 180 74 C 177 79 171 81 165 78 C 160 75 161 67 164 61 L 165 48 Z" />
          <path d="M 195 44 C 205 38 215 36 225 40 C 233 43 236 50 232 58 C 227 66 217 71 207 69 C 198 67 193 60 195 52 L 195 44 Z" />
          <path d="M 230 46 C 238 36 248 30 258 32 C 267 34 272 42 269 51 C 265 62 254 70 243 69 C 234 68 228 60 229 52 L 230 46 Z" />
          <path d="M 265 48 C 274 38 285 32 296 35 C 305 38 308 46 304 55 C 299 65 287 72 276 71 C 267 70 262 61 264 53 L 265 48 Z" />
          
          {/* Ar-Rahim */}
          <path d="M 305 45 C 313 32 322 22 331 21 C 340 20 344 26 342 35 C 339 46 330 61 323 72 C 320 77 314 79 308 76 C 303 73 304 65 307 59 L 305 45 Z" />
          <path d="M 335 42 C 345 36 357 34 368 38 C 377 41 380 49 376 57 C 371 66 359 72 348 70 C 338 68 333 60 335 51 L 335 42 Z" />
          <path d="M 370 45 C 378 35 389 28 400 31 C 409 34 413 42 410 51 C 405 62 393 70 382 69 C 373 68 368 59 369 51 L 370 45 Z" />

          {/* Diacritical Tashkeel & Harakat Swashes */}
          <path d="M 92 14 C 98 12 104 15 106 20 C 103 22 97 21 92 18 Z" opacity="0.9" />
          <path d="M 122 14 C 128 12 134 15 136 20 C 133 22 127 21 122 18 Z" opacity="0.9" />
          <path d="M 172 16 C 178 14 184 17 186 22 C 183 24 177 23 172 20 Z" opacity="0.9" />
          <path d="M 312 14 C 318 12 324 15 326 20 C 323 22 317 21 312 18 Z" opacity="0.9" />
          
          {/* Subtle dots (Nuqat) */}
          <circle cx="218" cy="22" r="3.5" />
          <circle cx="356" cy="78" r="3.2" />
          <circle cx="366" cy="78" r="3.2" />
        </g>
      </svg>
      {/* Fallback & Screen Reader Typography in Amiri script */}
      <span className="font-arabic text-2xl sm:text-3xl text-[#4a2e2b] leading-tight mt-1 dir-rtl font-medium tracking-wide">
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </span>
    </div>
  );
};

/**
 * High-Fidelity Watercolor Arch Floral Wreath
 * Recreates the lush vintage dusty-rose peonies, deep wine/bronze leaves, 
 * rosebuds, and botanical accents framing the invitation arch from the reference image.
 */
export const WatercolorPeonyArch: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none select-none z-10 overflow-visible ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 600 840"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full filter drop-shadow-md overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Dusty Rose Petal Gradients */}
          <radialGradient id="peonyGlow1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f5cdd4" stopOpacity="1" />
            <stop offset="45%" stopColor="#d98997" stopOpacity="0.95" />
            <stop offset="85%" stopColor="#ab5262" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#7a3442" stopOpacity="1" />
          </radialGradient>
          <radialGradient id="peonyGlow2" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fbe4e8" stopOpacity="1" />
            <stop offset="50%" stopColor="#e39aa7" stopOpacity="0.9" />
            <stop offset="85%" stopColor="#be6777" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8d3d4c" stopOpacity="1" />
          </radialGradient>
          <radialGradient id="peonyCenter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#eed095" stopOpacity="1" />
            <stop offset="40%" stopColor="#d4af37" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#8c4722" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#501a24" stopOpacity="1" />
          </radialGradient>

          {/* Deep Plum & Bronze Watercolor Foliage Gradients */}
          <linearGradient id="plumFoliage1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#72464f" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#4e2c34" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#2c161c" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="plumFoliage2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5762" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#5d353e" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#371e24" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="roseBudGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#68343e" stopOpacity="1" />
            <stop offset="50%" stopColor="#ca7382" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#f3b4be" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="calyxGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#76856b" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#414d3a" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* ========================================================
            1. TOP ARCH BOTANICALS & FOLIAGE SPRAY
            ======================================================== */}
        <g id="top-arch-foliage">
          {/* Top curve cascading vine stem */}
          <path
            d="M 60 140 Q 160 40 300 45 Q 440 40 540 140"
            stroke="url(#plumFoliage1)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />

          {/* Deep plum / burgundy leaves along top arch curve */}
          {/* Left top foliage */}
          <path d="M 120 75 C 95 50 115 25 145 35 C 170 45 155 80 120 75 Z" fill="url(#plumFoliage1)" />
          <path d="M 155 55 C 140 25 170 15 190 30 C 205 45 185 70 155 55 Z" fill="url(#plumFoliage2)" />
          <path d="M 195 40 C 185 10 215 5 235 20 C 250 35 225 55 195 40 Z" fill="url(#plumFoliage1)" />

          {/* Center apex foliage */}
          <path d="M 270 35 C 265 10 295 5 305 25 C 315 45 290 55 270 35 Z" fill="url(#plumFoliage2)" />
          <path d="M 330 35 C 335 10 365 5 375 25 C 385 45 350 55 330 35 Z" fill="url(#plumFoliage1)" />

          {/* Right top foliage */}
          <path d="M 405 40 C 415 10 445 5 465 20 C 480 35 455 55 405 40 Z" fill="url(#plumFoliage2)" />
          <path d="M 445 55 C 460 25 490 15 510 30 C 525 45 505 70 445 55 Z" fill="url(#plumFoliage1)" />
          <path d="M 480 75 C 505 50 525 25 555 35 C 570 45 545 80 480 75 Z" fill="url(#plumFoliage2)" />

          {/* Rosebuds on top arch */}
          {/* Top-Right Bud 1 */}
          <g transform="translate(425, 60) rotate(25)">
            <path d="M 0 20 C -5 5 5 -10 18 -5 C 28 0 25 20 12 25 Z" fill="url(#roseBudGrad)" />
            <path d="M -2 18 C -6 24 2 30 6 22 Z" fill="url(#calyxGreen)" />
            <path d="M 14 18 C 18 24 10 30 6 22 Z" fill="url(#calyxGreen)" />
          </g>
          {/* Top-Right Bud 2 */}
          <g transform="translate(535, 115) rotate(45)">
            <path d="M 0 22 C -6 6 6 -12 20 -6 C 30 0 28 22 14 28 Z" fill="url(#roseBudGrad)" />
            <path d="M -2 20 C -6 28 2 34 8 26 Z" fill="url(#calyxGreen)" />
            <path d="M 16 20 C 20 28 12 34 8 26 Z" fill="url(#calyxGreen)" />
          </g>
        </g>

        {/* ========================================================
            2. TOP-LEFT SIGNATURE WATERCOLOR PEONY (Large Hero Bloom)
            ======================================================== */}
        <g id="top-left-peony" transform="translate(55, 125)">
          {/* Backing leafy base */}
          <path d="M -20 -40 C -60 -70 -20 -110 30 -80 C 70 -55 30 -20 -20 -40 Z" fill="url(#plumFoliage1)" />
          <path d="M -50 0 C -100 -20 -110 40 -60 60 C -20 70 -10 30 -50 0 Z" fill="url(#plumFoliage2)" />

          {/* Peony outer ruffled petals */}
          <path d="M -65 -30 C -85 -5  -65 45 -25 55 C 20 65 50 35 45 -15 C 40 -55 -40 -50 -65 -30 Z" fill="url(#peonyGlow1)" opacity="0.9" />
          <path d="M -50 -55 C -30 -85 30 -85 55 -50 C 75 -20 60 25 20 25 C -20 25 -65 -25 -50 -55 Z" fill="url(#peonyGlow2)" opacity="0.95" />
          <path d="M -15 -65 C 20 -90 75 -65 75 -25 C 75 15 35 45 -5 30 C -40 15 -45 -40 -15 -65 Z" fill="url(#peonyGlow1)" opacity="0.95" />

          {/* Intermediate layered petal folds */}
          <path d="M -40 -25 C -55 -5 -40 25 -10 30 C 20 35 40 15 35 -15 C 30 -40 -25 -40 -40 -25 Z" fill="url(#peonyGlow2)" />
          <path d="M -25 -40 C -10 -60 30 -55 40 -30 C 50 -5 30 20 5 15 C -20 10 -35 -20 -25 -40 Z" fill="url(#peonyGlow1)" />
          <path d="M -10 -20 C -25 -5 -15 20 10 20 C 30 20 40 -5 25 -25 C 10 -40 0 -30 -10 -20 Z" fill="url(#peonyGlow2)" />

          {/* Center core deep cup & golden stamen */}
          <path d="M -15 -10 C -20 5 -5 18 10 12 C 22 6 20 -10 5 -15 C -8 -18 -12 -18 -15 -10 Z" fill="url(#peonyCenter)" />
          <circle cx="2" cy="0" r="14" fill="url(#peonyCenter)" opacity="0.9" />
          
          {/* Delicate center textured stamen dots */}
          <g fill="#f8e7b5" opacity="0.95">
            <circle cx="-3" cy="-4" r="1.8" />
            <circle cx="3" cy="-5" r="1.6" />
            <circle cx="6" cy="0" r="1.8" />
            <circle cx="2" cy="5" r="1.7" />
            <circle cx="-4" cy="3" r="1.5" />
            <circle cx="0" cy="0" r="2.2" fill="#fff" />
          </g>

          {/* Companion rosebud attached */}
          <g transform="translate(65, -45) rotate(35)">
            <path d="M 0 20 C -6 5 6 -12 20 -6 C 30 0 28 20 14 26 Z" fill="url(#roseBudGrad)" />
            <path d="M -2 18 C -6 25 2 30 8 22 Z" fill="url(#calyxGreen)" />
            <path d="M 16 18 C 20 25 12 30 8 22 Z" fill="url(#calyxGreen)" />
          </g>
        </g>

        {/* ========================================================
            3. LEFT BORDER CASCADE (Blossoms & Leaf Sprigs)
            ======================================================== */}
        <g id="left-border-cascade">
          {/* Foliage stem down left */}
          <path d="M 60 220 Q 35 340 55 480 Q 40 600 65 720" stroke="url(#plumFoliage1)" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.75" />

          {/* Mid-Left Blossom */}
          <g transform="translate(55, 450)">
            <path d="M -30 -30 C -60 -40 -50 10 -20 25 C 0 35 25 15 20 -15 C 15 -35 -10 -20 -30 -30 Z" fill="url(#plumFoliage2)" />
            {/* Flower petals */}
            <path d="M -35 -15 C -50 5 -30 35 0 35 C 30 35 40 10 30 -15 C 20 -35 -20 -35 -35 -15 Z" fill="url(#peonyGlow1)" opacity="0.95" />
            <path d="M -20 -20 C -5 -40 25 -30 30 -10 C 35 15 10 25 -10 20 C -25 15 -30 -5 -20 -20 Z" fill="url(#peonyGlow2)" />
            <circle cx="5" cy="2" r="8" fill="url(#peonyCenter)" />
          </g>

          {/* Mid-Left Buds & Leaves */}
          <g transform="translate(45, 310) rotate(-20)">
            <path d="M 0 20 C -6 5 6 -12 20 -6 C 30 0 28 20 14 26 Z" fill="url(#roseBudGrad)" />
            <path d="M -2 18 C -6 25 2 30 8 22 Z" fill="url(#calyxGreen)" />
            <path d="M 16 18 C 20 25 12 30 8 22 Z" fill="url(#calyxGreen)" />
          </g>
          <g transform="translate(40, 590) rotate(15)">
            <path d="M 0 22 C -6 6 6 -12 20 -6 C 30 0 28 22 14 28 Z" fill="url(#roseBudGrad)" />
            <path d="M -2 20 C -6 28 2 34 8 26 Z" fill="url(#calyxGreen)" />
            <path d="M 16 20 C 20 28 12 34 8 26 Z" fill="url(#calyxGreen)" />
          </g>
          <path d="M 25 660 C 0 635 15 605 45 615 C 65 625 55 660 25 660 Z" fill="url(#plumFoliage1)" />
        </g>

        {/* ========================================================
            4. RIGHT BORDER CASCADE (Blossoms, Buds & Leaves)
            ======================================================== */}
        <g id="right-border-cascade">
          {/* Foliage stem down right */}
          <path d="M 540 200 Q 565 340 545 480 Q 565 600 540 700" stroke="url(#plumFoliage1)" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.75" />

          {/* Mid-Right Rosebuds */}
          <g transform="translate(555, 290) rotate(25)">
            <path d="M 0 22 C -6 6 6 -12 20 -6 C 30 0 28 22 14 28 Z" fill="url(#roseBudGrad)" />
            <path d="M -2 20 C -6 28 2 34 8 26 Z" fill="url(#calyxGreen)" />
            <path d="M 16 20 C 20 28 12 34 8 26 Z" fill="url(#calyxGreen)" />
          </g>

          {/* Mid-Right Floating Blossom */}
          <g transform="translate(545, 420)">
            <path d="M 20 -30 C 50 -40 45 10 20 25 C 0 35 -25 15 -20 -15 C -15 -35 5 -20 20 -30 Z" fill="url(#plumFoliage1)" />
            <path d="M 30 -15 C 45 5 25 35 0 35 C -30 35 -35 10 -25 -15 C -15 -35 15 -35 30 -15 Z" fill="url(#peonyGlow1)" opacity="0.95" />
            <path d="M 15 -20 C 0 -40 -25 -30 -30 -10 C -35 15 -10 25 10 20 C 25 15 25 -5 15 -20 Z" fill="url(#peonyGlow2)" />
            <circle cx="-5" cy="2" r="7" fill="url(#peonyCenter)" />
          </g>

          <g transform="translate(555, 560) rotate(-15)">
            <path d="M 0 20 C -6 5 6 -12 20 -6 C 30 0 28 20 14 26 Z" fill="url(#roseBudGrad)" />
            <path d="M -2 18 C -6 25 2 30 8 22 Z" fill="url(#calyxGreen)" />
            <path d="M 16 18 C 20 25 12 30 8 22 Z" fill="url(#calyxGreen)" />
          </g>
          <path d="M 570 640 C 595 620 580 590 550 600 C 530 610 540 645 570 640 Z" fill="url(#plumFoliage2)" />
        </g>

        {/* ========================================================
            5. BOTTOM-RIGHT SIGNATURE WATERCOLOR PEONY (Large Bloom)
            ======================================================== */}
        <g id="bottom-right-peony" transform="translate(500, 755)">
          {/* Deep plum foliage backing */}
          <path d="M 20 -40 C 60 -70 80 -20 50 20 C 30 45 -10 10 20 -40 Z" fill="url(#plumFoliage1)" />
          <path d="M -40 30 C -60 70 10 80 40 50 C 60 25 20 -10 -40 30 Z" fill="url(#plumFoliage2)" />

          {/* Peony outer petals */}
          <path d="M -60 -25 C -80 0 -60 50 -20 60 C 25 70 55 40 50 -10 C 45 -50 -35 -45 -60 -25 Z" fill="url(#peonyGlow1)" opacity="0.9" />
          <path d="M -45 -50 C -25 -80 35 -80 60 -45 C 80 -15 65 30 25 30 C -15 30 -60 -20 -45 -50 Z" fill="url(#peonyGlow2)" opacity="0.95" />
          <path d="M -10 -60 C 25 -85 80 -60 80 -20 C 80 20 40 50 0 35 C -35 20 -40 -35 -10 -60 Z" fill="url(#peonyGlow1)" opacity="0.95" />

          {/* Inner ruffled petal layers */}
          <path d="M -35 -20 C -50 0 -35 30 -5 35 C 25 40 45 20 40 -10 C 35 -35 -20 -35 -35 -20 Z" fill="url(#peonyGlow2)" />
          <path d="M -20 -35 C -5 -55 35 -50 45 -25 C 55 0 35 25 10 20 C -15 15 -30 -15 -20 -35 Z" fill="url(#peonyGlow1)" />
          <path d="M -5 -15 C -20 0 -10 25 15 25 C 35 25 45 0 30 -20 C 15 -35 5 -25 -5 -15 Z" fill="url(#peonyGlow2)" />

          {/* Golden Center */}
          <circle cx="5" cy="2" r="13" fill="url(#peonyCenter)" opacity="0.95" />
          <g fill="#fae8c0" opacity="0.95">
            <circle cx="2" cy="-2" r="1.7" />
            <circle cx="8" cy="-1" r="1.6" />
            <circle cx="9" cy="5" r="1.7" />
            <circle cx="4" cy="8" r="1.6" />
            <circle cx="-1" cy="4" r="1.5" />
            <circle cx="5" cy="3" r="2.2" fill="#fff" />
          </g>
        </g>

        {/* ========================================================
            6. BOTTOM-CENTER / BOTTOM-LEFT FLORAL ACCENTS
            ======================================================== */}
        <g id="bottom-left-accents">
          {/* Bottom Left Blossom */}
          <g transform="translate(100, 770)">
            <path d="M -25 -30 C -55 -40 -45 10 -15 25 C 5 35 30 15 25 -15 C 20 -35 -5 -20 -25 -30 Z" fill="url(#plumFoliage1)" />
            <path d="M -30 -15 C -45 5 -25 35 5 35 C 35 35 45 10 35 -15 C 25 -35 -15 -35 -30 -15 Z" fill="url(#peonyGlow1)" opacity="0.95" />
            <path d="M -15 -20 C 0 -40 30 -30 35 -10 C 40 15 15 25 -5 20 C -20 15 -25 -5 -15 -20 Z" fill="url(#peonyGlow2)" />
            <circle cx="10" cy="2" r="7" fill="url(#peonyCenter)" />
          </g>

          {/* Bottom Center Blossom */}
          <g transform="translate(260, 790)">
            <path d="M -20 -25 C -45 -35 -35 10 -10 20 C 10 30 30 10 20 -10 C 15 -25 -5 -15 -20 -25 Z" fill="url(#plumFoliage2)" />
            <path d="M -25 -10 C -40 5 -20 30 5 30 C 30 30 40 5 30 -10 C 20 -25 -10 -25 -25 -10 Z" fill="url(#peonyGlow1)" opacity="0.9" />
            <path d="M -10 -15 C 0 -30 25 -25 30 -5 C 35 15 15 20 0 15 C -15 10 -20 -5 -10 -15 Z" fill="url(#peonyGlow2)" />
            <circle cx="8" cy="2" r="6" fill="url(#peonyCenter)" />
          </g>

          {/* Bottom-left buds */}
          <g transform="translate(180, 785) rotate(-25)">
            <path d="M 0 20 C -6 5 6 -12 20 -6 C 30 0 28 20 14 26 Z" fill="url(#roseBudGrad)" />
            <path d="M -2 18 C -6 25 2 30 8 22 Z" fill="url(#calyxGreen)" />
            <path d="M 16 18 C 20 25 12 30 8 22 Z" fill="url(#calyxGreen)" />
          </g>
          <g transform="translate(370, 790) rotate(15)">
            <path d="M 0 20 C -6 5 6 -12 20 -6 C 30 0 28 20 14 26 Z" fill="url(#roseBudGrad)" />
            <path d="M -2 18 C -6 25 2 30 8 22 Z" fill="url(#calyxGreen)" />
            <path d="M 16 18 C 20 25 12 30 8 22 Z" fill="url(#calyxGreen)" />
          </g>
        </g>
      </svg>
    </div>
  );
};
export const CornerFloral: React.FC<FloralProps> = ({
  theme,
  className = '',
  position = 'top-left'
}) => {
  const isBlush = theme === 'blush';

  // Rotation and placement based on position
  const getTransform = () => {
    switch (position) {
      case 'top-right':
        return 'scaleX(-1)';
      case 'bottom-left':
        return 'scaleY(-1)';
      case 'bottom-right':
        return 'scale(-1, -1)';
      default:
        return 'none';
    }
  };

  return (
    <div
      className={`pointer-events-none select-none z-10 transition-opacity duration-700 ${className}`}
      style={{ transform: getTransform() }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full opacity-90 filter drop-shadow-xs"
      >
        <defs>
          {/* Blush Gradients */}
          <linearGradient id="blushPetal1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5c2c7" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#e898a3" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#c76d7e" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="blushPetal2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fae1dd" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#eec1b8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#d88a8a" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="blushLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9caf88" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#6e8259" stopOpacity="0.85" />
          </linearGradient>

          {/* Sage Gradients */}
          <linearGradient id="sageLeaf1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b4c5b1" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#879f84" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#5d755a" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="sageEucalyptus" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d1ded0" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#95aa94" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="ivoryFlower" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#f4efe6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#e6dcce" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="goldStem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#aa7c11" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {isBlush ? (
          /* Blush Watercolor Floral Corner */
          <g className="animate-gentle-sway origin-top-left">
            {/* Subtle stem arches */}
            <path
              d="M10 10 Q80 40 160 30 Q220 20 260 5"
              stroke="url(#goldStem)"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.6"
            />
            <path
              d="M10 10 Q40 80 30 160 Q20 220 5 260"
              stroke="url(#goldStem)"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.6"
            />

            {/* Sage & Olive background leaves */}
            <path
              d="M30 40 C60 10 110 20 120 45 C130 70 80 80 30 40 Z"
              fill="url(#blushLeaf)"
            />
            <path
              d="M40 30 C10 60 20 110 45 120 C70 130 80 80 40 30 Z"
              fill="url(#blushLeaf)"
            />
            <path
              d="M70 15 C110 5 145 25 150 40 C155 55 120 60 70 15 Z"
              fill="url(#blushLeaf)"
              opacity="0.7"
            />
            <path
              d="M15 70 C5 110 25 145 40 150 C55 155 60 120 15 70 Z"
              fill="url(#blushLeaf)"
              opacity="0.7"
            />

            {/* Small golden berries */}
            <circle cx="95" cy="25" r="4.5" fill="#c5a059" opacity="0.8" />
            <circle cx="115" cy="18" r="3.5" fill="#d4af37" opacity="0.9" />
            <circle cx="25" cy="95" r="4.5" fill="#c5a059" opacity="0.8" />
            <circle cx="18" cy="115" r="3.5" fill="#d4af37" opacity="0.9" />

            {/* Main Rose Blossom (Corner Bloom) */}
            <g transform="translate(10, 10)">
              {/* Outer petals */}
              <path
                d="M10 60 C-5 40 15 10 45 15 C75 20 85 50 65 75 C45 100 25 80 10 60 Z"
                fill="url(#blushPetal2)"
              />
              <path
                d="M50 15 C80 -5 110 15 105 45 C100 75 70 80 45 65 C20 50 20 35 50 15 Z"
                fill="url(#blushPetal1)"
              />
              <path
                d="M15 50 C-5 80 15 110 45 105 C75 100 80 70 65 45 C50 20 35 20 15 50 Z"
                fill="url(#blushPetal1)"
              />

              {/* Inner delicate folds */}
              <path
                d="M35 35 C25 25 45 15 55 25 C65 35 55 55 45 45 C35 35 45 45 35 35 Z"
                fill="#d88a8a"
                opacity="0.8"
              />
              <path
                d="M40 40 C35 30 50 25 55 35 C60 45 48 50 40 40 Z"
                fill="#b85d6d"
                opacity="0.9"
              />
              <circle cx="46" cy="38" r="4" fill="#a04455" opacity="0.95" />
            </g>

            {/* Secondary companion bud */}
            <g transform="translate(70, 70)">
              <path
                d="M10 20 C0 10 15 0 25 5 C35 10 35 25 25 30 C15 35 20 30 10 20 Z"
                fill="url(#blushPetal2)"
              />
              <circle cx="18" cy="18" r="3" fill="#c07a83" opacity="0.8" />
            </g>
          </g>
        ) : (
          /* Ivory Sage Botanical Corner */
          <g className="animate-gentle-sway origin-top-left">
            {/* Elegant thin gold geometric accent line */}
            <path
              d="M5 140 L5 5 L140 5"
              stroke="#bfa15f"
              strokeWidth="1.2"
              strokeDasharray="4 2"
              fill="none"
              opacity="0.65"
            />
            <circle cx="5" cy="5" r="2.5" fill="#bfa15f" />

            {/* Eucalyptus curved branch */}
            <path
              d="M15 15 Q90 60 175 45 Q220 35 250 10"
              stroke="#5d755a"
              strokeWidth="1.2"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M15 15 Q60 90 45 175 Q35 220 10 250"
              stroke="#5d755a"
              strokeWidth="1.2"
              fill="none"
              opacity="0.5"
            />

            {/* Eucalyptus disc leaves */}
            <ellipse cx="65" cy="35" rx="14" ry="18" transform="rotate(25 65 35)" fill="url(#sageEucalyptus)" />
            <ellipse cx="110" cy="45" rx="16" ry="13" transform="rotate(-15 110 45)" fill="url(#sageLeaf1)" />
            <ellipse cx="160" cy="40" rx="13" ry="10" transform="rotate(30 160 40)" fill="url(#sageEucalyptus)" />
            <ellipse cx="205" cy="25" rx="11" ry="8" transform="rotate(-20 205 25)" fill="url(#sageLeaf1)" />

            <ellipse cx="35" cy="65" rx="18" ry="14" transform="rotate(65 35 65)" fill="url(#sageEucalyptus)" />
            <ellipse cx="45" cy="110" rx="13" ry="16" transform="rotate(-75 45 110)" fill="url(#sageLeaf1)" />
            <ellipse cx="40" cy="160" rx="10" ry="13" transform="rotate(60 40 160)" fill="url(#sageEucalyptus)" />
            <ellipse cx="25" cy="205" rx="8" ry="11" transform="rotate(-70 25 205)" fill="url(#sageLeaf1)" />

            {/* White Anemone / Magnolia Flower Bloom */}
            <g transform="translate(15, 15)">
              <path
                d="M20 50 C5 30 25 5 50 15 C75 25 80 55 60 70 C40 85 35 70 20 50 Z"
                fill="url(#ivoryFlower)"
              />
              <path
                d="M50 15 C75 -5 100 15 95 40 C90 65 65 70 45 55 C25 40 25 35 50 15 Z"
                fill="url(#ivoryFlower)"
              />
              <path
                d="M25 45 C5 70 20 95 45 90 C70 85 75 60 60 40 C45 20 45 20 25 45 Z"
                fill="url(#ivoryFlower)"
              />
              {/* Botanical center with gold stamen */}
              <circle cx="48" cy="42" r="7" fill="#445746" opacity="0.9" />
              <circle cx="48" cy="42" r="5" fill="#bfa15f" opacity="0.9" />
              <circle cx="48" cy="42" r="2.5" fill="#2d3b2e" />
            </g>

            {/* Small golden twig sprigs */}
            <path
              d="M75 15 L95 5 M15 75 L5 95"
              stroke="#bfa15f"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>
        )}
      </svg>
    </div>
  );
};

/**
 * Circular Medallion Wreath Frame
 * The signature framing element for Theme A (Blush) and Theme B (Ivory Sage)
 */
export const MedallionFrame: React.FC<{
  theme: ThemeType;
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ theme, children, className = '', size = 'lg' }) => {
  const isBlush = theme === 'blush';

  const sizeClasses = {
    sm: 'w-64 h-64 sm:w-72 sm:h-72',
    md: 'w-80 h-80 sm:w-96 sm:h-96',
    lg: 'w-[310px] h-[310px] sm:w-[420px] sm:h-[420px] md:w-[480px] md:h-[480px]'
  }[size];

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses} mx-auto ${className}`}>
      {/* Outer Rotating / Pulsing Floral Ring */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="medallionGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4af37" />
            <stop offset="50%" stopColor="#f3e5ab" />
            <stop offset="100%" stopColor="#aa7c11" />
          </linearGradient>
        </defs>

        {/* Double Gold Ring */}
        <circle
          cx="200"
          cy="200"
          r="188"
          stroke={isBlush ? '#e2c59b' : '#bfa15f'}
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.6"
        />
        <circle
          cx="200"
          cy="200"
          r="182"
          stroke={isBlush ? '#c5a059' : '#889f85'}
          strokeWidth="1.2"
          opacity="0.8"
        />

        {/* 4 Cardinal Diamond Accents */}
        <path d="M200 10 L204 18 L200 26 L196 18 Z" fill="#c5a059" />
        <path d="M200 390 L204 382 L200 374 L196 382 Z" fill="#c5a059" />
        <path d="M10 200 L18 204 L26 200 L18 196 Z" fill="#c5a059" />
        <path d="M390 200 L382 204 L374 200 L382 196 Z" fill="#c5a059" />

        {/* Foliage leaves along circumference */}
        <g opacity="0.85">
          <ellipse cx="80" cy="80" rx="14" ry="7" transform="rotate(-45 80 80)" fill={isBlush ? '#b8c5a9' : '#8fa88c'} />
          <ellipse cx="320" cy="80" rx="14" ry="7" transform="rotate(45 320 80)" fill={isBlush ? '#b8c5a9' : '#8fa88c'} />
          <ellipse cx="80" cy="320" rx="14" ry="7" transform="rotate(45 80 320)" fill={isBlush ? '#b8c5a9' : '#8fa88c'} />
          <ellipse cx="320" cy="320" rx="14" ry="7" transform="rotate(-45 320 320)" fill={isBlush ? '#b8c5a9' : '#8fa88c'} />
          
          {/* Petal accents */}
          <circle cx="70" cy="90" r="4.5" fill={isBlush ? '#e297a1' : '#bfa15f'} />
          <circle cx="330" cy="90" r="4.5" fill={isBlush ? '#e297a1' : '#bfa15f'} />
          <circle cx="70" cy="310" r="4.5" fill={isBlush ? '#e297a1' : '#bfa15f'} />
          <circle cx="330" cy="310" r="4.5" fill={isBlush ? '#e297a1' : '#bfa15f'} />
        </g>
      </svg>

      {/* Inner Content Card */}
      <div className="relative z-10 w-[84%] h-[84%] rounded-full bg-white/80 backdrop-blur-xs shadow-md border border-amber-900/10 flex flex-col items-center justify-center p-6 text-center">
        {children}
      </div>
    </div>
  );
};

/**
 * Elegant Section Divider with Gold Diamond / Botanical motif
 */
export const BotanicalDivider: React.FC<{ theme: ThemeType; className?: string }> = ({
  theme,
  className = ''
}) => {
  const isBlush = theme === 'blush';

  return (
    <div className={`flex items-center justify-center gap-3 my-8 opacity-75 ${className}`} aria-hidden="true">
      <div className="h-[1px] w-12 sm:w-20 bg-linear-to-r from-transparent to-amber-700/30" />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          fill={isBlush ? '#c5a059' : '#8fa88c'}
          opacity="0.8"
        />
        <circle cx="12" cy="12" r="2" fill="#fff" />
      </svg>
      <div className="h-[1px] w-12 sm:w-20 bg-linear-to-l from-transparent to-amber-700/30" />
    </div>
  );
};
