import { useEffect, useRef, useState } from 'react'

const WIDTH = 600
const HEIGHT = 160

export default function SignaturePad({ placeholder }) {
  const canvasRef = useRef(null)
  const drawingRef = useRef(false)
  const [hasInk, setHasInk] = useState(false)

  useEffect(() => {
    const context = canvasRef.current?.getContext('2d')
    if (!context) return
    context.lineWidth = 2
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.strokeStyle = '#271718'
  }, [])

  function point(event) {
    const rect = canvasRef.current.getBoundingClientRect()
    return {
      x: ((event.clientX - rect.left) / rect.width) * WIDTH,
      y: ((event.clientY - rect.top) / rect.height) * HEIGHT,
    }
  }

  function start(event) {
    event.preventDefault()
    const context = canvasRef.current.getContext('2d')
    const { x, y } = point(event)
    context.beginPath()
    context.moveTo(x, y)
    drawingRef.current = true
    setHasInk(true)
  }

  function move(event) {
    if (!drawingRef.current) return
    event.preventDefault()
    const context = canvasRef.current.getContext('2d')
    const { x, y } = point(event)
    context.lineTo(x, y)
    context.stroke()
  }

  function end() {
    drawingRef.current = false
  }

  function clear() {
    canvasRef.current?.getContext('2d').clearRect(0, 0, WIDTH, HEIGHT)
    setHasInk(false)
  }

  return (
    <div className="flex flex-col gap-1.5">
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        aria-label={placeholder || 'İmza alanı'}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onPointerLeave={end}
        className="aspect-[15/4] w-full cursor-crosshair touch-none rounded border border-outline-variant bg-surface-lowest"
      />
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] text-on-surface-variant">
          {placeholder || 'İmzanızı çizin'}
        </span>
        <button
          type="button"
          onClick={clear}
          disabled={!hasInk}
          className="text-[11px] font-semibold text-primary disabled:text-on-surface-variant"
        >
          Temizle
        </button>
      </div>
    </div>
  )
}
