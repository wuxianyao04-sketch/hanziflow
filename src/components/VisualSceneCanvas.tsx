import { useId } from 'react';
import { ANIMALS_AND_BODY_SCENES } from './visualScenes/animalsAndBody';
import { EXPANDED_SCENES } from './visualScenes/expandedScenes';
import { NATURE_AND_PLANT_SCENES } from './visualScenes/natureAndPlants';
import { OBJECTS_AND_ICON_SCENES } from './visualScenes/objectsAndIcons';
import type { SceneRenderer } from './visualScenes/primitives';

interface VisualSceneCanvasProps {
  sceneKey: string;
  compact?: boolean;
  hideChar?: boolean;
}

const SCENE_RENDERERS: Record<string, SceneRenderer> = {
  ...NATURE_AND_PLANT_SCENES,
  ...ANIMALS_AND_BODY_SCENES,
  ...OBJECTS_AND_ICON_SCENES,
  ...EXPANDED_SCENES,
};

/**
 * Lightweight animated Xuan-paper SVG scene illustrations for concrete character meaning
 * visualization and the "Look at Picture -> Choose Character" game.
 */
export function VisualSceneCanvas({
  sceneKey,
  compact = false,
  hideChar = false,
}: VisualSceneCanvasProps) {
  const uid = useId();
  const heightClass = compact ? 'h-32' : 'h-44';
  const renderer = SCENE_RENDERERS[sceneKey];

  if (!renderer) {
    return null;
  }

  return (
    <div
      role="img"
      className={`relative w-full overflow-hidden rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] ${heightClass}`}
      aria-label={`Visual scene: ${sceneKey}`}
    >
      {renderer({ hideChar, uid })}
    </div>
  );
}
