import { Suspense, lazy } from 'react';
import { LogoMarkSvg } from './LogoMarkSvg';
import type { ThreeSceneMode } from './ThreeLogoScene';

const ThreeLogoScene = lazy(() =>
  import('./ThreeLogoScene').then((mod) => ({ default: mod.ThreeLogoScene })),
);

/**
 * Lazy-loaded wrapper around ThreeLogoScene that displays a flat solid-color
 * SVG logo mark until Three.js finishes hydrating, ensuring zero FCP blocking.
 */
export function LazyThreeLogo({
  mode = 'hero',
  className = '',
  dark = false,
  onPurple = false,
  onIntroComplete,
}: {
  mode?: ThreeSceneMode;
  className?: string;
  dark?: boolean;
  onPurple?: boolean;
  onIntroComplete?: () => void;
}) {
  const placeholderSize =
    mode === 'footer' ? 'h-12 w-12' : 'h-40 w-40 sm:h-52 sm:w-52';

  return (
    <Suspense
      fallback={
        <div
          aria-hidden="true"
          className={`flex items-center justify-center ${className}`}
        >
          <LogoMarkSvg dark={dark} onPurple={onPurple} className={placeholderSize} />
        </div>
      }
    >
      <ThreeLogoScene
        mode={mode}
        className={className}
        dark={dark}
        onPurple={onPurple}
        onIntroComplete={onIntroComplete}
      />
    </Suspense>
  );
}
