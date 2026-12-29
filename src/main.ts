import { startGame } from './core/bootstrap.js'

function requireElement<T extends HTMLElement>(id: string, expected: new () => T): T {
  const element = document.getElementById(id)
  if (!(element instanceof expected)) throw new Error('Missing game element #' + id)
  return element
}

await startGame({
  query: new URLSearchParams(location.search),
  scene: requireElement('scene', HTMLCanvasElement),
  selection: requireElement('selection', HTMLElement),
  overlay: requireElement('overlay', HTMLElement),
})
