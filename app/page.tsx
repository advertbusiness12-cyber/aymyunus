'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence } from 'framer-motion'
import { LoadingScreen } from '@/components/ui/loading-screen'
import { CustomCursor } from '@/components/ui/custom-cursor'
import { Navigation } from '@/components/ui/navigation'
import { SoundController } from '@/components/ui/sound-controller'
import { IntroSection } from '@/components/sections/intro-section'
import { AboutSection } from '@/components/sections/about-section'
import { ProjectsSection } from '@/components/sections/projects-section'
import { SkillsSection } from '@/components/sections/skills-section'
import { ContactSection } from '@/components/sections/contact-section'

// Dynamically import 3D scene to avoid SSR issues
const Scene = dynamic(() => import('@/components/three/scene').then((mod) => mod.Scene), {
  ssr: false,
  loading: () => null,
})

const SECTION_COUNT = 5

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentSection, setCurrentSection] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Handle loading complete
  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false)
  }, [])

  // Navigate to a specific section
  const navigateToSection = useCallback((sectionIndex: number) => {
    const clampedIndex = Math.max(0, Math.min(sectionIndex, SECTION_COUNT - 1))
    setCurrentSection(clampedIndex)
    setScrollProgress(clampedIndex / (SECTION_COUNT - 1))
  }, [])

  // Handle scroll/wheel events for section navigation
  useEffect(() => {
    if (isLoading) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      
      if (isScrolling) return

      const delta = e.deltaY
      const threshold = 50

      if (Math.abs(delta) > threshold) {
        setIsScrolling(true)
        
        if (delta > 0 && currentSection < SECTION_COUNT - 1) {
          // Scroll down
          navigateToSection(currentSection + 1)
        } else if (delta < 0 && currentSection > 0) {
          // Scroll up
          navigateToSection(currentSection - 1)
        }

        // Reset scrolling state after animation
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current)
        }
        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false)
        }, 1000)
      }
    }

    // Touch handling for mobile
    let touchStartY = 0
    
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (isScrolling) return

      const touchEndY = e.changedTouches[0].clientY
      const delta = touchStartY - touchEndY
      const threshold = 50

      if (Math.abs(delta) > threshold) {
        setIsScrolling(true)
        
        if (delta > 0 && currentSection < SECTION_COUNT - 1) {
          navigateToSection(currentSection + 1)
        } else if (delta < 0 && currentSection > 0) {
          navigateToSection(currentSection - 1)
        }

        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current)
        }
        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false)
        }, 1000)
      }
    }

    // Keyboard navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isScrolling) return

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        if (currentSection < SECTION_COUNT - 1) {
          setIsScrolling(true)
          navigateToSection(currentSection + 1)
          scrollTimeoutRef.current = setTimeout(() => setIsScrolling(false), 1000)
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        if (currentSection > 0) {
          setIsScrolling(true)
          navigateToSection(currentSection - 1)
          scrollTimeoutRef.current = setTimeout(() => setIsScrolling(false), 1000)
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('keydown', handleKeyDown)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [isLoading, isScrolling, currentSection, navigateToSection])

  return (
    <main ref={containerRef} className="relative w-full h-screen overflow-hidden bg-background">
      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* 3D Scene */}
      {!isLoading && (
        <Scene scrollProgress={scrollProgress} currentSection={currentSection} />
      )}

      {/* Content sections */}
      {!isLoading && (
        <div className="relative z-10 w-full h-full pointer-events-none">
          <div className="pointer-events-auto">
            {/* Navigation */}
            <Navigation currentSection={currentSection} onNavigate={navigateToSection} />

            {/* Sections */}
            <AnimatePresence mode="wait">
              <IntroSection 
                key="intro"
                isActive={currentSection === 0} 
                onScrollDown={() => navigateToSection(1)}
              />
              <AboutSection 
                key="about"
                isActive={currentSection === 1} 
              />
              <ProjectsSection 
                key="projects"
                isActive={currentSection === 2} 
              />
              <SkillsSection 
                key="skills"
                isActive={currentSection === 3} 
              />
              <ContactSection 
                key="contact"
                isActive={currentSection === 4} 
              />
            </AnimatePresence>

            {/* Sound controller */}
            <SoundController />
          </div>
        </div>
      )}
    </main>
  )
}
