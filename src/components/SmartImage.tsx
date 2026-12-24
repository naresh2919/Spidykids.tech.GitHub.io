import {useState} from 'react';
import {Layers} from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Spidy-Kids Studio',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-dark-surface-container-high via-dark-surface-container to-dark-surface-container-lowest text-dark-on-surface-variant p-4 ${className}`}
      >
        <Layers className="w-7 h-7 text-dark-primary/80" aria-hidden="true" />
        <span className="font-label text-[11px] tracking-wider uppercase text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
