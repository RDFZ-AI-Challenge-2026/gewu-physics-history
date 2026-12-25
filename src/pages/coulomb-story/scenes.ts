import type { SceneDef } from './StageCanvas'
import {
  bookScene,
  canScene,
  coverScene,
  introScene,
  mouldScene,
  newtonScene,
  paperScene,
  priestleyScene,
} from './scenes1'
import { armScene, gaussScene, greenScene, pendulumScene, poissonScene, shellScene } from './scenes2'
import { DURATION as TORSION_DURATION, drawTorsion } from './torsionScene'

export const SCENES: Record<string, SceneDef> = {
  cover: coverScene,
  intro: introScene,
  newton: newtonScene,
  book: bookScene,
  paper: paperScene,
  mould: mouldScene,
  can: canScene,
  priestley: priestleyScene,
  arm: armScene,
  shell: shellScene,
  pendulum: pendulumScene,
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
