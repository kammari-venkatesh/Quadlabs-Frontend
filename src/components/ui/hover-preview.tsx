"use client"

import type React from "react"
import { useState, useCallback, useRef, useEffect } from "react"

export interface PreviewItem {
  image: string
  title: string
  subtitle: string
}

export interface HoverPreviewProps {
  previewData: Record<string, PreviewItem>
  children: (props: {
    HoverLink: React.FC<{ previewKey: string; children: React.ReactNode }>
  }) => React.ReactNode
}

const styles = `
  .preview-card {
    position: fixed;
    pointer-events: none;
    z-index: 1000;
    opacity: 0;
    transform: translateY(10px) scale(0.95);
    transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
    will-change: transform, opacity;
  }
  .preview-card.visible {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  .preview-card-inner {
    background: #1a1a1a;
    border-radius: 16px;
    padding: 8px;
    box-shadow: 0 25px 50px -12px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.1), 0 0 60px rgba(168,85,247,0.1);
    overflow: hidden;
    backdrop-filter: blur(10px);
  }
  .preview-card img {
    width: 280px;
    height: auto;
    border-radius: 10px;
    display: block;
  }
  .preview-card-title {
    padding: 12px 8px 4px;
    font-size: 0.85rem;
    color: #fff;
    font-weight: 600;
  }
  .preview-card-subtitle {
    padding: 0 8px 8px;
    font-size: 0.75rem;
    color: #666;
  }
  .hover-link-underline {
    position: relative;
    display: inline-block;
    color: #a855f7;
    font-weight: 700;
    cursor: pointer;
    transition: color 0.3s ease;
  }
  .hover-link-underline::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #a855f7, #ec4899, #a855f7);
    transition: width 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  .hover-link-underline:hover::after {
    width: 100%;
  }
`

export function HoverPreview({ previewData, children }: HoverPreviewProps) {
  const [activePreview, setActivePreview] = useState<PreviewItem | null>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    Object.values(previewData).forEach((data) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.src = data.image
    })
  }, [previewData])

  const updatePosition = useCallback((e: React.MouseEvent | MouseEvent) => {
    const cardWidth = 300
    const cardHeight = 250
    const offsetY = 20
    let x = e.clientX - cardWidth / 2
    let y = e.clientY - cardHeight - offsetY
    if (x + cardWidth > window.innerWidth - 20) x = window.innerWidth - cardWidth - 20
    if (x < 20) x = 20
    if (y < 20) y = e.clientY + offsetY
    setPosition({ x, y })
  }, [])

  const handleHoverStart = useCallback((key: string, e: React.MouseEvent) => {
    setActivePreview(previewData[key])
    setIsVisible(true)
    updatePosition(e)
  }, [previewData, updatePosition])

  const handleHoverMove = useCallback((e: React.MouseEvent) => {
    if (isVisible) updatePosition(e)
  }, [isVisible, updatePosition])

  const handleHoverEnd = useCallback(() => { setIsVisible(false) }, [])

  const HoverLink: React.FC<{ previewKey: string; children: React.ReactNode }> = ({ previewKey, children: linkChildren }) => (
    <span
      className="hover-link-underline"
      onMouseEnter={(e) => handleHoverStart(previewKey, e)}
      onMouseMove={handleHoverMove}
      onMouseLeave={handleHoverEnd}
    >
      {linkChildren}
    </span>
  )

  return (
    <>
      <style>{styles}</style>
      {children({ HoverLink })}
      {activePreview && (
        <div ref={cardRef} className={`preview-card ${isVisible ? "visible" : ""}`} style={{ left: position.x, top: position.y }}>
          <div className="preview-card-inner">
            <img src={activePreview.image} alt={activePreview.title} crossOrigin="anonymous" referrerPolicy="no-referrer" />
            <div className="preview-card-title">{activePreview.title}</div>
            <div className="preview-card-subtitle">{activePreview.subtitle}</div>
          </div>
        </div>
      )}
    </>
  )
}
