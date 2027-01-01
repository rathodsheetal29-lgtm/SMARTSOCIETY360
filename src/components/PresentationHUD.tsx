import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sun,
  Sunset,
  Moon,
  Compass,
  Play,
  X,
  Menu,
} from 'lucide-react';
import { useSociety, LightingMode } from '../store/societyStore';
import { SCENES } from '../data/scenesData';
import { GatePanel } from './panels/GatePanel';
import { ParkingPanel } from './panels/ParkingPanel';
import { ResidentAppPanel } from './panels/ResidentAppPanel';
import { MaintenancePanel } from './panels/MaintenancePanel';
import { FinancePanel } from './panels/FinancePanel';
import { SecurityPanel } from './panels/SecurityPanel';
import { AmenitiesPanel } from './panels/AmenitiesPanel';
import { EcosystemPanel } from './panels/EcosystemPanel';
import { DifferentiationPanel } from './panels/DifferentiationPanel';
import { ArchitecturePanel } from './panels/ArchitecturePanel';
import { BusinessModelPanel } from './panels/BusinessModelPanel';
import { RoadmapPanel } from './panels/RoadmapPanel';

export const PresentationHUD: React.FC = () => {
  const {
    sceneIndex,
    setSceneIndex,
    nextScene,
    prevScene,
    lighting,
    setLighting,
    muted,
    toggleMute,
    resetDemo,
    parkingStats,
    runScenario,
  } = useSociety();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  const currentScene = SCENES[sceneIndex];
  const progressPct = ((sceneIndex + 1) / SCENES.length) * 100;

  // Keyboard arrow navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') nextScene();
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') prevScene();
      if (e.key === 'Escape') setNavOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nextScene, prevScene]);

  // Trigger a gentle live gate opening when arriving at the Finale scene
  useEffect(() => {
    if (sceneIndex === 13) {
      const t = window.setTimeout(() => runScenario('preapproved'), 900);
      return () => window.clearTimeout(t);
    }
  }, [sceneIndex, runScenario]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const renderPanel = () => {
    switch (currentScene.id) {
      case 'gate':
        return <GatePanel />;
      case 'parking':
        return <ParkingPanel />;
      case 'resident-app':
        return <ResidentAppPanel />;
      case 'maintenance':
        return <MaintenancePanel />;
      case 'finance':
        return <FinancePanel />;
      case 'security':
        return <SecurityPanel />;
      case 'amenities':
        return <AmenitiesPanel />;
      case 'ecosystem':
        return <EcosystemPanel />;
      case 'differentiation':
        return <DifferentiationPanel />;
      case 'architecture':
        return <ArchitecturePanel />;
      case 'business-model':
        return <BusinessModelPanel />;
      case 'roadmap':
        return <RoadmapPanel />;
      default:
        return null;
    }
  };

  const lightingOptions: { id: LightingMode; icon: React.ReactNode; label: string }[] = [
    { id: 'day', icon: <Sun className="w-3.5 h-3.5" />, label: 'Day' },
    { id: 'dusk', icon: <Sunset className="w-3.5 h-3.5" />, label: 'Dusk' },
    { id: 'evening', icon: <Moon className="w-3.5 h-3.5" />, label: 'Evening' },
  ];

  // Center-focused modal overlays for wide diagrams/trees/matrices
  const isCenteredScene = ['ecosystem', 'differentiation', 'architecture', 'roadmap'].includes(currentScene.id);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between">
      {/* Subtle atmospheric top & bottom vignette for legible typography */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-28 bg-gradient-to-b from-[#091815]/80 via-[#091815]/30 to-transparent -z-10" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#091815]/88 via-[#091815]/40 to-transparent -z-10" />

      {/* Top Executive Bar */}
      <header className="pointer-events-auto flex items-center justify-between px-4 sm:px-6 pt-3.5 gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setNavOpen(true)}
            className="flex items-center justify-center w-9 h-9 rounded-xl arch-panel hover:border-[#C8A96A]/70 text-[#F4F0E7] transition"
            title="Open chapter menu"
          >
            <Menu className="w-4 h-4" />
          </button>
          <button onClick={() => setSceneIndex(0)} className="text-left group">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#F4F0E7] group-hover:text-[#C8A96A] transition">
                SMARTSOCIETY <span className="text-[#C8A96A]">360</span>
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[9px] font-mono-tech uppercase tracking-widest bg-[#102B27]/90 border border-[#C8A96A]/45 text-[#C8A96A]">
                Concept · Demo
              </span>
            </div>
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Lighting Toggle */}
          <div className="hidden md:flex items-center rounded-xl arch-panel p-1 gap-0.5">
            {lightingOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setLighting(opt.id)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-medium transition ${
                  lighting === opt.id
                    ? 'bg-[#C8A96A] text-[#0B1F1C]'
                    : 'text-[#F4F0E7]/70 hover:text-[#F4F0E7]'
                }`}
                title={`${opt.label} lighting`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={resetDemo}
            className="flex items-center gap-1.5 px-2.5 h-9 rounded-xl arch-panel text-[11px] font-medium text-[#F4F0E7]/85 hover:border-[#C87855]/70 transition"
            title="Reset all demo states"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#C87855]" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            onClick={toggleMute}
            className="flex items-center justify-center w-9 h-9 rounded-xl arch-panel text-[#F4F0E7]/85 hover:border-[#C8A96A]/70 transition"
            title={muted ? 'Unmute subtle sound' : 'Mute sound'}
          >
            {muted ? <VolumeX className="w-4 h-4 text-[#C87855]" /> : <Volume2 className="w-4 h-4 text-[#C8A96A]" />}
          </button>

          <button
            onClick={toggleFullscreen}
            className="flex items-center justify-center w-9 h-9 rounded-xl arch-panel text-[#F4F0E7]/85 hover:border-[#C8A96A]/70 transition"
            title="Toggle fullscreen presentation"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Center Stage Content */}
      <main className="relative flex-1 flex items-center justify-between px-4 sm:px-8 py-4 overflow-hidden">
        {/* Scene 0: Opening Cinematic Reveal */}
        {currentScene.id === 'opening' && (
          <div className="pointer-events-auto max-w-2xl mt-auto mb-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102B27]/85 border border-[#C8A96A]/45 text-[#C8A96A] font-mono-tech text-[10px] uppercase tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A] animate-pulse-soft" />
              {currentScene.eyebrow}
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#F4F0E7] leading-[1.03] drop-shadow-[0_6px_30px_rgba(0,0,0,0.65)]">
              {currentScene.headline}
            </h1>
            <div className="gold-rule w-32 my-4" />
            <p className="text-base sm:text-lg text-[#F4F0E7]/90 font-light tracking-wide mb-6 drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]">
              {currentScene.subtitle}
              <span className="block text-sm text-[#C8A96A] mt-1 font-medium">
                “Beyond Society Management. Into Intelligent Living.”
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setSceneIndex(1)}
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#C8A96A] hover:bg-[#D8BA7C] text-[#0B1F1C] font-semibold text-sm shadow-[0_12px_40px_rgba(200,169,106,0.35)] transition"
              >
                <Play className="w-4 h-4 fill-current" />
                Enter Smart Gate Demo
              </button>
              <button
                onClick={() => setLighting(lighting === 'day' ? 'evening' : 'day')}
                className="px-4 py-3 rounded-xl arch-panel text-sm text-[#F4F0E7] hover:border-[#C8A96A]/65 transition"
              >
                Preview {lighting === 'day' ? 'Evening View' : 'Daylight View'}
              </button>
            </div>
          </div>
        )}

        {/* Scene 13: Final Cinematic Vision */}
        {currentScene.id === 'finale' && (
          <div className="pointer-events-auto max-w-2xl mt-auto mb-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102B27]/88 border border-[#C8A96A]/50 text-[#C8A96A] font-mono-tech text-[10px] uppercase tracking-[0.2em] mb-3">
              {currentScene.eyebrow}
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#F4F0E7] leading-[1.04] drop-shadow-[0_6px_30px_rgba(0,0,0,0.68)]">
              {currentScene.headline}
            </h1>
            <div className="gold-rule w-40 my-4" />
            <div className="font-display text-2xl sm:text-3xl text-[#C8A96A] font-semibold tracking-wide mb-1">
              SMARTSOCIETY 360
            </div>
            <p className="text-sm sm:text-base text-[#F4F0E7]/85 mb-5">
              “Beyond Society Management. Into Intelligent Living.”
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="arch-panel rounded-xl px-4 py-2 text-[11px] font-mono-tech flex items-center gap-4">
                <span>TOTAL <strong className="text-[#F4F0E7]">{parkingStats.total}</strong></span>
                <span>OCCUPIED <strong className="text-[#C87855]">{parkingStats.occupied}</strong></span>
                <span>AVAILABLE <strong className="text-[#6DD09C]">{parkingStats.vacantAvailable}</strong></span>
              </div>
              <button
                onClick={() => runScenario('preapproved')}
                className="px-4 py-2.5 rounded-xl bg-[#C8A96A] text-[#0B1F1C] font-semibold text-xs hover:bg-[#D8BA7C] transition"
              >
                Replay Gate Sequence
              </button>
              <button
                onClick={() => setSceneIndex(0)}
                className="px-4 py-2.5 rounded-xl arch-panel text-xs text-[#F4F0E7] hover:border-[#C8A96A]/65 transition"
              >
                Restart Presentation
              </button>
            </div>
          </div>
        )}

        {/* Standard Interactive Scenes (2..12) */}
        {currentScene.id !== 'opening' && currentScene.id !== 'finale' && (
          <>
            {isCenteredScene ? (
              <div className="w-full flex flex-col items-center justify-center gap-3 animate-fade-up">
                <div className="text-center max-w-2xl">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C8A96A] mb-1">
                    {currentScene.eyebrow}
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F0E7] drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
                    {currentScene.headline}
                  </h2>
                </div>
                {renderPanel()}
              </div>
            ) : (
              <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Left Editorial Headline Block */}
                <div className="pointer-events-none max-w-md lg:self-end lg:mb-6 animate-fade-up">
                  <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#102B27]/88 border border-[#C8A96A]/45 font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#C8A96A] mb-2">
                    {currentScene.eyebrow}
                  </div>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F4F0E7] leading-[1.06] drop-shadow-[0_6px_26px_rgba(0,0,0,0.72)]">
                    {currentScene.headline}
                  </h2>
                  <div className="gold-rule w-20 my-3" />
                  <p className="text-xs sm:text-sm text-[#F4F0E7]/85 leading-relaxed drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)]">
                    {currentScene.subtitle}
                  </p>
                </div>

                {/* Right Interactive Panel */}
                <div className="self-end lg:self-center animate-fade-up">{renderPanel()}</div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Bottom Executive Navigation Dock */}
      <footer className="pointer-events-auto px-4 sm:px-6 pb-3.5">
        <div className="arch-panel rounded-2xl px-3.5 py-2 flex items-center justify-between gap-3">
          {/* Prev / Chapter Label */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={prevScene}
              disabled={sceneIndex === 0}
              className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#202723] border border-[#F4F0E7]/12 text-[#F4F0E7] hover:border-[#C8A96A]/60 disabled:opacity-30 transition"
              title="Previous scene (←)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setNavOpen(true)}
              className="text-left min-w-0 hidden sm:block hover:text-[#C8A96A] transition"
            >
              <div className="font-mono-tech text-[10px] text-[#C8A96A] truncate">
                {sceneIndex + 1} / {SCENES.length} · {currentScene.shortLabel.toUpperCase()}
              </div>
              <div className="text-[11px] text-[#F4F0E7]/80 truncate max-w-[200px]">
                {currentScene.label}
              </div>
            </button>
          </div>

          {/* Center Progress Track & Quick Dots */}
          <div className="flex-1 max-w-md flex flex-col gap-1">
            <div className="hidden sm:flex items-center justify-between gap-1">
              {SCENES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSceneIndex(s.index)}
                  title={s.label}
                  className={`h-1.5 flex-1 rounded-full transition-all ${
                    s.index === sceneIndex
                      ? 'bg-[#C8A96A]'
                      : s.index < sceneIndex
                      ? 'bg-[#4E9A74]/75 hover:bg-[#6DD09C]'
                      : 'bg-[#F4F0E7]/16 hover:bg-[#F4F0E7]/35'
                  }`}
                />
              ))}
            </div>
            <div className="sm:hidden h-1 rounded-full bg-[#F4F0E7]/15 overflow-hidden">
              <div className="h-full bg-[#C8A96A] transition-all" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          {/* Right Hint & Next */}
          <div className="flex items-center gap-2.5">
            <span className="hidden xl:flex items-center gap-1.5 text-[10px] font-mono-tech text-[#F4F0E7]/50">
              <Compass className="w-3.5 h-3.5 text-[#C8A96A]/70" />
              Drag to orbit 3D · Use ← →
            </span>
            <button
              onClick={nextScene}
              disabled={sceneIndex === SCENES.length - 1}
              className="flex items-center gap-1.5 px-3.5 h-8 rounded-lg bg-[#C8A96A] hover:bg-[#D8BA7C] text-[#0B1F1C] font-semibold text-xs disabled:opacity-35 transition"
              title="Next scene (→)"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* Slide-out Chapter Navigation Drawer */}
      {navOpen && (
        <div className="pointer-events-auto fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-sm" onClick={() => setNavOpen(false)} />
          <aside className="relative z-10 w-[300px] max-w-[85vw] h-full arch-panel-solid border-r border-[#C8A96A]/30 flex flex-col">
            <div className="p-4 border-b border-[#F4F0E7]/10 flex items-center justify-between">
              <div>
                <div className="font-display text-xl font-bold text-[#F4F0E7]">
                  SMARTSOCIETY <span className="text-[#C8A96A]">360</span>
                </div>
                <div className="text-[10px] font-mono-tech text-[#F4F0E7]/55 uppercase tracking-wider">
                  Presentation Chapters
                </div>
              </div>
              <button
                onClick={() => setNavOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#202723] flex items-center justify-center text-[#F4F0E7]/80 hover:text-[#C8A96A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto arch-scroll p-3 space-y-1">
              {SCENES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setSceneIndex(s.index);
                    setNavOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border transition ${
                    s.index === sceneIndex
                      ? 'bg-[#16342F] border-[#C8A96A]/70 text-[#F4F0E7]'
                      : 'border-transparent text-[#F4F0E7]/75 hover:bg-[#202723]/80 hover:text-[#F4F0E7]'
                  }`}
                >
                  <div className="font-mono-tech text-[10px] text-[#C8A96A]">{s.label}</div>
                  <div className="text-[11px] text-[#F4F0E7]/55 truncate">{s.headline}</div>
                </button>
              ))}
            </nav>
            <div className="p-3.5 border-t border-[#F4F0E7]/10 text-[10px] text-[#F4F0E7]/50">
              Proposed SaaS concept by Albiorix Technology. All data and integrations shown are illustrative.
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
