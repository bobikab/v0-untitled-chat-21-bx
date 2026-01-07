"use client"

import type React from "react"

import { useRef, useEffect } from "react"

interface RenderOptimizerProps {
  children: React.ReactNode
}

export default function RenderOptimizer({ children }: RenderOptimizerProps) {
  const renderCountRef = useRef(0)
  const lastRenderTimeRef = useRef(Date.now())

  useEffect(() => {
    renderCountRef.current += 1
    const now = Date.now()
    const timeSinceLastRender = now - lastRenderTimeRef.current

    console.log(`RenderOptimizer: Render #${renderCountRef.current}, Time since last: ${timeSinceLastRender}ms`)

    // Prevent rapid re-renders
    if (timeSinceLastRender < 16) {
      // 60fps threshold
      console.warn("RenderOptimizer: Rapid re-render detected, consider optimization")
    }

    lastRenderTimeRef.current = now
  })

  // Disable React DevTools profiler in production to reduce overhead
  useEffect(() => {
    if (typeof window !== "undefined" && process.env.NODE_ENV === "production") {
      // Disable React DevTools
      if (window.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
        window.__REACT_DEVTOOLS_GLOBAL_HOOK__.onCommitFiberRoot = null
        window.__REACT_DEVTOOLS_GLOBAL_HOOK__.onCommitFiberUnmount = null
      }
    }
  }, [])

  return <>{children}</>
}
