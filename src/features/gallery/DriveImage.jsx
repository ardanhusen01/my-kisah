import { useState } from 'react'
import { Film, Image as ImageIcon } from 'lucide-react'
import {
  getDriveFallbackThumbUrl,
  getDriveImageUrl,
} from '../../utils/driveMedia.js'

function DriveImageInner({
  fileId,
  width,
  alt,
  type,
  fit,
  loading,
  placeholderLabel,
  className,
  imgClassName,
  sizes,
}) {
  const [stage, setStage] = useState(fileId ? 0 : 2)
  const [loaded, setLoaded] = useState(false)

  const handleError = () => {
    setLoaded(false)
    setStage((prev) => (prev < 2 ? prev + 1 : 2))
  }

  if (!fileId || stage >= 2) {
    const isVideo = type === 'video'
    const label =
      placeholderLabel ?? (isVideo ? 'Arsip Video Drive' : 'Arsip Foto Drive')

    return (
      <div
        role="img"
        aria-label={alt || label}
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-surface px-4 text-center text-ink-secondary ${className}`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-canvas text-accent">
          {isVideo ? (
            <Film className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <ImageIcon
              className="h-5 w-5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          )}
        </div>
        <span className="max-w-[22ch] font-mono text-xs text-ink-secondary">
          {label}
        </span>
      </div>
    )
  }

  const src =
    stage === 0
      ? getDriveImageUrl(fileId, width)
      : getDriveFallbackThumbUrl(fileId, width)

  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover'

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${
        fit === 'contain' ? 'bg-transparent' : 'bg-surface'
      } ${className}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex items-center justify-center ${
            fit === 'contain' ? 'bg-overlay-text/5' : 'bg-surface'
          }`}
        >
          {type === 'video' ? (
            <Film
              className={`h-6 w-6 ${
                fit === 'contain' ? 'text-overlay-text/40' : 'text-ink-secondary/45'
              }`}
              strokeWidth={1.75}
            />
          ) : (
            <ImageIcon
              className={`h-6 w-6 ${
                fit === 'contain' ? 'text-overlay-text/40' : 'text-ink-secondary/45'
              }`}
              strokeWidth={1.75}
            />
          )}
        </div>
      )}

      <img
        key={`${fileId}-${stage}`}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`h-full w-full transition-opacity duration-300 ease-out ${fitClass} ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  )
}

export default function DriveImage({
  fileId,
  width = 800,
  alt = '',
  type = 'image',
  fit = 'cover',
  loading = 'lazy',
  placeholderLabel,
  className = '',
  imgClassName = '',
  sizes,
}) {
  return (
    <DriveImageInner
      key={`${fileId ?? 'empty'}-${width}`}
      fileId={fileId}
      width={width}
      alt={alt}
      type={type}
      fit={fit}
      loading={loading}
      placeholderLabel={placeholderLabel}
      className={className}
      imgClassName={imgClassName}
      sizes={sizes}
    />
  )
}
