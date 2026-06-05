"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { MeterFolder } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { 
  ArrowLeft, 
  Download, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw
} from "lucide-react"

interface MeterEditorProps {
  meter: MeterFolder
  onBack: () => void
}

const TEXT_COLORS = [
  { name: "Black", value: "#000000" },
  { name: "White", value: "#FFFFFF" },
  { name: "Red", value: "#FF0000" },
  { name: "Yellow", value: "#FFD700" },
  { name: "Orange", value: "#FF6600" },
  { name: "Gray", value: "#808080" },
  { name: "Green", value: "#00FF00" },
  { name: "Pink", value: "#FF69B4" },
  { name: "Blue", value: "#0066FF" },
  { name: "Dark Gray", value: "#333333" },
]

export function MeterEditor({ meter, onBack }: MeterEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Image state
  const [imageZoom, setImageZoom] = useState(100)
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 })
  const [isDraggingImage, setIsDraggingImage] = useState(false)
  const [imageDragStart, setImageDragStart] = useState({ x: 0, y: 0 })
  
  // Text state
  const [text, setText] = useState("1234567890")
  const [textZoom, setTextZoom] = useState(100)
  const [textColor, setTextColor] = useState("#000000")
  const [textDarkness, setTextDarkness] = useState(100)
  const [textPosition, setTextPosition] = useState({ x: 37, y: 48 })
  
  // Image loading
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null)

  // Load image
  useEffect(() => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => setLoadedImage(img)
    img.src = meter.image
  }, [meter.image])

  // Adjust color darkness
  const getAdjustedColor = useCallback((color: string, darkness: number) => {
    const hex = color.replace("#", "")
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    
    const factor = darkness / 100
    const newR = Math.min(255, Math.round(r * factor))
    const newG = Math.min(255, Math.round(g * factor))
    const newB = Math.min(255, Math.round(b * factor))
    
    return `rgb(${newR}, ${newG}, ${newB})`
  }, [])

  // Draw canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !loadedImage) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size to match container while maintaining aspect ratio
    const container = containerRef.current
    if (!container) return

    const containerWidth = container.clientWidth
    const containerHeight = container.clientHeight
    
    const imgAspect = loadedImage.width / loadedImage.height
    const containerAspect = containerWidth / containerHeight
    
    let canvasWidth, canvasHeight
    if (imgAspect > containerAspect) {
      canvasWidth = containerWidth
      canvasHeight = containerWidth / imgAspect
    } else {
      canvasHeight = containerHeight
      canvasWidth = containerHeight * imgAspect
    }
    
    canvas.width = canvasWidth
    canvas.height = canvasHeight

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Calculate image dimensions with zoom
    const scale = imageZoom / 100
    const imgWidth = canvas.width * scale
    const imgHeight = canvas.height * scale
    
    // Center the image and apply position offset
    const imgX = (canvas.width - imgWidth) / 2 + imagePosition.x
    const imgY = (canvas.height - imgHeight) / 2 + imagePosition.y

    // Draw image
    ctx.drawImage(loadedImage, imgX, imgY, imgWidth, imgHeight)

    // Draw text with digital font
    const fontSize = Math.round(24 * (textZoom / 100))
    ctx.font = `${fontSize}px "DSEG7Classic", "DSEG7", monospace`
    ctx.fillStyle = getAdjustedColor(textColor, textDarkness)
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    
    const textX = (canvas.width * textPosition.x) / 100
    const textY = (canvas.height * textPosition.y) / 100
    ctx.fillText(text, textX, textY)
  }, [loadedImage, imageZoom, imagePosition, text, textZoom, textColor, textDarkness, textPosition, getAdjustedColor])

  // Handle mouse/touch events for dragging
  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    
    const x = clientX - rect.left
    const y = clientY - rect.top
    
    setIsDraggingImage(true)
    setImageDragStart({ x, y })
  }

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    
    const x = clientX - rect.left
    const y = clientY - rect.top
    
    if (isDraggingImage) {
      const dx = x - imageDragStart.x
      const dy = y - imageDragStart.y
      setImagePosition((prev) => ({
        x: prev.x + dx,
        y: prev.y + dy,
      }))
      setImageDragStart({ x, y })
    }
  }

  const handleMouseUp = () => {
    setIsDraggingImage(false)
  }

  // Download edited image
  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const link = document.createElement("a")
    link.download = `${meter.name}_edited.png`
    link.href = canvas.toDataURL("image/png")
    link.click()
  }

  // Reset all settings
  const handleReset = () => {
    setImageZoom(100)
    setImagePosition({ x: 0, y: 0 })
    setText("1234567890")
    setTextZoom(100)
    setTextColor("#000000")
    setTextDarkness(100)
    setTextPosition({ x: 37, y: 48 })
  }

  return (
    <div className="h-screen flex flex-col bg-[#1a1a2e] overflow-hidden">
      {/* Digital Clock Font */}
      <style jsx global>{`
        @font-face {
          font-family: 'DSEG7Classic';
          src: url('https://cdn.jsdelivr.net/npm/dseg@0.46.0/fonts/DSEG7-Classic/DSEG7Classic-Bold.woff2') format('woff2'),
               url('https://cdn.jsdelivr.net/npm/dseg@0.46.0/fonts/DSEG7-Classic/DSEG7Classic-Bold.woff') format('woff');
          font-weight: bold;
          font-style: normal;
        }
        @font-face {
          font-family: 'DSEG7';
          src: url('https://cdn.jsdelivr.net/npm/dseg@0.46.0/fonts/DSEG7-Modern/DSEG7Modern-Bold.woff2') format('woff2'),
               url('https://cdn.jsdelivr.net/npm/dseg@0.46.0/fonts/DSEG7-Modern/DSEG7Modern-Bold.woff') format('woff');
          font-weight: bold;
          font-style: normal;
        }
      `}</style>

      {/* Header - Orange bar like in screenshot */}
      <header className="flex-shrink-0 bg-[#FF9933] px-3 py-2 flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="text-white hover:bg-white/20 p-1 h-auto"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-white font-semibold text-sm truncate flex-1 text-center px-2">{meter.name}</h1>
        <div className="w-5" /> {/* Spacer for centering */}
      </header>

      {/* Meter Image - Fixed, Stable Area */}
      <div 
        ref={containerRef}
        className="flex-shrink-0 bg-[#1a1a2e] flex items-center justify-center p-4"
        style={{ height: '50vh' }}
      >
        <canvas
          ref={canvasRef}
          className="max-w-full max-h-full cursor-move rounded"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
        />
      </div>

      {/* Controls Panel - Scrollable area below meter */}
      <div className="flex-1 bg-[#1a1a2e] overflow-y-auto px-3 pb-4">
        {/* Drag text hint */}
        <p className="text-gray-400 text-xs mb-2">+ Drag text to position</p>

        {/* Meter Reading Input */}
        <div className="mb-3">
          <label className="text-gray-400 text-xs mb-1 block">Meter Reading</label>
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter reading..."
            className="bg-[#2a2a3e] border-2 border-[#FF9933] text-white font-mono text-center h-10"
            style={{ fontFamily: "'DSEG7Classic', monospace" }}
          />
        </div>

        {/* Image and Text Zoom Row */}
        <div className="flex items-center gap-4 mb-3">
          {/* Image Zoom */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-xs">Image:</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 bg-[#2a2a3e] text-white hover:bg-[#3a3a4e]"
              onClick={() => setImageZoom(Math.max(10, imageZoom - 10))}
            >
              <ZoomOut className="w-3 h-3" />
            </Button>
            <span className="text-white text-xs min-w-[40px] text-center">{imageZoom}%</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 bg-[#2a2a3e] text-white hover:bg-[#3a3a4e]"
              onClick={() => setImageZoom(Math.min(300, imageZoom + 10))}
            >
              <ZoomIn className="w-3 h-3" />
            </Button>
          </div>

          {/* Text Zoom */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-xs">Text:</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 bg-[#2a2a3e] text-white hover:bg-[#3a3a4e]"
              onClick={() => setTextZoom(Math.max(10, textZoom - 10))}
            >
              <ZoomOut className="w-3 h-3" />
            </Button>
            <span className="text-white text-xs min-w-[40px] text-center">{textZoom}%</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 bg-[#2a2a3e] text-white hover:bg-[#3a3a4e]"
              onClick={() => setTextZoom(Math.min(300, textZoom + 10))}
            >
              <ZoomIn className="w-3 h-3" />
            </Button>
          </div>

          {/* Reset Button */}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 bg-[#2a2a3e] text-white hover:bg-[#3a3a4e] ml-auto"
            onClick={handleReset}
          >
            <RotateCcw className="w-3 h-3" />
          </Button>
        </div>

        {/* Color Palette */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-gray-400 text-xs">Color:</span>
          <div className="flex gap-1.5 flex-wrap">
            {TEXT_COLORS.map((color) => (
              <button
                key={color.value}
                onClick={() => setTextColor(color.value)}
                className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                  textColor === color.value 
                    ? "border-[#FF9933] ring-2 ring-[#FF9933]" 
                    : "border-gray-600"
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>
        </div>

        {/* Darkness Slider */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-400 text-xs">Darkness:</span>
            <span className="text-[#FF9933] text-xs">{textDarkness}%</span>
          </div>
          <Slider
            value={[textDarkness]}
            onValueChange={(v) => setTextDarkness(Array.isArray(v) ? v[0] : v)}
            min={10}
            max={300}
            step={1}
            className="[&_[role=slider]]:bg-[#FF9933] [&_[role=slider]]:border-[#FF9933] [&_.bg-primary]:bg-[#FF9933]"
          />
        </div>

        {/* X Position Slider */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-400 text-xs">X: {textPosition.x}%</span>
          </div>
          <Slider
            value={[textPosition.x]}
            onValueChange={(v) => setTextPosition((p) => ({ ...p, x: Array.isArray(v) ? v[0] : v }))}
            min={0}
            max={100}
            step={1}
            className="[&_[role=slider]]:bg-[#FF9933] [&_[role=slider]]:border-[#FF9933] [&_.bg-primary]:bg-[#FF9933]"
          />
        </div>

        {/* Y Position Slider */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-400 text-xs">Y: {textPosition.y}%</span>
          </div>
          <Slider
            value={[textPosition.y]}
            onValueChange={(v) => setTextPosition((p) => ({ ...p, y: Array.isArray(v) ? v[0] : v }))}
            min={0}
            max={100}
            step={1}
            className="[&_[role=slider]]:bg-[#FF9933] [&_[role=slider]]:border-[#FF9933] [&_.bg-primary]:bg-[#FF9933]"
          />
        </div>

        {/* Save Button */}
        <Button
          onClick={handleDownload}
          className="w-full bg-[#FF9933] hover:bg-[#e68a2e] text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          Save Image
        </Button>
      </div>
    </div>
  )
}
