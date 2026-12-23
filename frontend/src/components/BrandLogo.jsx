import brandmarkLight from '../assets/Logos/CoreHub Brandmark Light.png'
import finalLogoLight from '../assets/Logos/CoreHub Final Light.png'

/** Tightly framed CoreHub light brandmark icon without canvas whitespace. */
export function BrandmarkLight({ className = 'h-24', alt = 'CoreHub ME' }) {
  return (
    <span
      className={`relative inline-block overflow-hidden select-none ${className}`}
      style={{ aspectRatio: '321 / 574' }}
    >
      <img
        src={brandmarkLight}
        alt={alt}
        draggable="false"
        style={{
          position: 'absolute',
          maxWidth: 'none',
          width: '555.45%',
          height: '193.21%',
          left: '-227.73%',
          top: '-46.69%',
        }}
      />
    </span>
  )
}

/** Tightly framed CoreHub Final Light lockup for dark navigation & footer surfaces. */
export function FinalLogoLight({ className = 'h-9', alt = 'CoreHub ME' }) {
  return (
    <span
      className={`relative inline-block overflow-hidden select-none ${className}`}
      style={{ aspectRatio: '1328 / 573' }}
    >
      <img
        src={finalLogoLight}
        alt={alt}
        draggable="false"
        style={{
          position: 'absolute',
          maxWidth: 'none',
          width: '134.26%',
          height: '193.54%',
          left: '-17.17%',
          top: '-46.77%',
        }}
      />
    </span>
  )
}
