'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

export function SoundController() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorRef = useRef<OscillatorNode | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)

  useEffect(() => {
    // Show sound control after a delay
    const timer = setTimeout(() => setIsVisible(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  const createAmbientSound = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    }

    const ctx = audioContextRef.current

    // Create gain node for volume control
    gainNodeRef.current = ctx.createGain()
    gainNodeRef.current.gain.value = 0.03 // Very quiet ambient sound
    gainNodeRef.current.connect(ctx.destination)

    // Create a low-frequency oscillator for ambient drone
    oscillatorRef.current = ctx.createOscillator()
    oscillatorRef.current.type = 'sine'
    oscillatorRef.current.frequency.value = 60 // Low frequency drone

    // Add slight frequency modulation for movement
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.1
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 5
    lfo.connect(lfoGain)
    lfoGain.connect(oscillatorRef.current.frequency)
    lfo.start()

    // Create filter for softer sound
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 200

    oscillatorRef.current.connect(filter)
    filter.connect(gainNodeRef.current)
    oscillatorRef.current.start()
  }

  const toggleSound = () => {
    if (isPlaying) {
      // Stop sound
      if (oscillatorRef.current) {
        oscillatorRef.current.stop()
        oscillatorRef.current = null
      }
      if (audioContextRef.current) {
        audioContextRef.current.close()
        audioContextRef.current = null
      }
      setIsPlaying(false)
    } else {
      // Start sound
      createAmbientSound()
      setIsPlaying(true)
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={toggleSound}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full glass hover:bg-primary/10 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          data-cursor-hover
        >
          {isPlaying ? (
            <Volume2 className="w-5 h-5 text-primary" />
          ) : (
            <VolumeX className="w-5 h-5 text-muted-foreground" />
          )}
        </motion.button>
      )}
    </AnimatePresence>
  )
}
