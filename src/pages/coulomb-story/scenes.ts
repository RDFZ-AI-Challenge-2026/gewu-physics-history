import type { SceneDef } from './StageCanvas'
import { canScene, coverScene, dailyScene, introScene, newtonScene, priestleyScene } from './scenes1'
import { armScene, gaussScene, greenScene, pendulumScene, poissonScene, shellScene, torsionFailScene } from './scenes2'
import { DURATION as TORSION_DURATION, drawTorsion } from './torsionScene'

export const SCENES: Record<string, SceneDef> = {
  cover: coverScene,
  daily: dailyScene,
  intro: introScene,
  newton: newtonScene,
  can: canScene,
  priestley: priestleyScene,
  arm: armScene,
  shell: shellScene,
  pendulum: pendulumScene,
  torsionfail: torsionFailScene,
  poisson: poissonScene,
  green: greenScene,
  gauss: gaussScene,
  torsion: {
    frame: { x: 690, y: 130, w: 680, h: 670 },
    duration: TORSION_DURATION,
    draw(ctx, t, o) {
      drawTorsion(ctx, t, { labels: o.labels })
    },
  },
}
