"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import type { Loop, PolySynth } from "tone";
import { Button } from "@/components/ui/button";
import { Music2, VolumeX } from "lucide-react";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const audioResources = useRef<{ synth: PolySynth, loop: Loop } | null>(null);

  const cleanupAudio = useCallback(() => {
    if (audioResources.current) {
        import("tone").then(Tone => {
            Tone.Transport.stop();
            Tone.Transport.cancel();
            audioResources.current?.loop.dispose();
            audioResources.current?.synth.dispose();
            audioResources.current = null;
        });
    }
  }, []);

  useEffect(() => {
    const initializeAudio = async () => {
      try {
        const Tone = await import("tone");
        
        const synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: "fatsine" },
          envelope: { attack: 0.01, decay: 0.2, sustain: 0.2, release: 0.8 },
        }).toDestination();
        synth.volume.value = -12;

        const melody = ["C4", null, "E4", "G4", "C5", null, "G4", null, "E4", "C4", null, "D4", "F4", "A4", "D5", null, "A4", "F4", null, "D4"];
        let index = 0;
        
        const loop = new Tone.Loop(time => {
          const note = melody[index % melody.length];
          if (note) {
            synth.triggerAttackRelease(note, "8n", time);
          }
          index++;
        }, "8n").start(0);

        Tone.Transport.bpm.value = 80;
        audioResources.current = { synth, loop };
        setIsInitialized(true);
      } catch (error) {
        console.error("Failed to initialize audio:", error);
      }
    };

    initializeAudio();

    return () => {
      cleanupAudio();
    };
  }, [cleanupAudio]);

  const toggleMusic = async () => {
    if (!isInitialized || !audioResources.current) return;
    
    try {
        const Tone = await import("tone");
        if (Tone.context.state !== "running") {
            await Tone.start();
        }
        
        if (isPlaying) {
            Tone.Transport.pause();
        } else {
            Tone.Transport.start();
        }
        setIsPlaying(!isPlaying);
    } catch (error) {
        console.error("Could not toggle music:", error);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Mute music" : "Play music"}
        className="rounded-full bg-background/50 dark:bg-background/30 backdrop-blur-sm hover:bg-accent/80"
        disabled={!isInitialized}
      >
        {isPlaying ? (
          <Music2 className="h-5 w-5 animate-pulse" />
        ) : (
          <VolumeX className="h-5 w-5" />
        )}
      </Button>
    </div>
  );
};

export default MusicPlayer;
