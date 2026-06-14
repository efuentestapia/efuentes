import React, { useState, useEffect } from 'react'

const PerformanceMonitor: React.FC = () => {
  const [fps, setFps] = useState(0)

  useEffect(() => {
    let frameCount = 0
    let lastTime = performance.now()

    const updateFps = () => {
      const now = performance.now()
      const delta = now - lastTime
      frameCount++

      if (delta > 1000) {
        setFps(Math.round((frameCount * 1000) / delta))
        frameCount = 0
        lastTime = now
      }

      requestAnimationFrame(updateFps)
    }

    const animationId = requestAnimationFrame(updateFps)

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded">
      FPS: {fps}
    </div>
  )
}

export default PerformanceMonitor

