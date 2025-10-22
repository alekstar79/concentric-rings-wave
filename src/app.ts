import { CirclesAnimation } from '@/animation'
import './styles/main.css'

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init)
} else {
  init()
}

function init(): void
{
  CirclesAnimation.run(document.querySelector('canvas') as HTMLCanvasElement)
}
