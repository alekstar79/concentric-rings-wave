export type RGBAColor = [number, number, number, number]

export interface CirclesOptions
{
  numCircles?: number
  maxDelay?: number
  colorFrom?: RGBAColor
  colorTo?: RGBAColor
}

export interface EasingFunction {
  (t: number): number
}

export interface ICircle
{
  x: number
  y: number

  destX: number
  destY: number

  width: number
  height: number

  delay: number
  color: RGBAColor

  update: (destX: number, destY: number, easingFunc?: EasingFunction) => void

  draw: (ctx: CanvasRenderingContext2D) => void
}
