import React from 'react';
import {
  Camera,
  Diamond,
  Film,
  Hammer,
  HelpCircle,
  Keyboard,
  Palette,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

interface HelpModalProps {
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      onClick={onClose}
    >
      <div
        className="st-modal w-full max-w-2xl max-h-[86vh] flex flex-col rounded-2xl border overflow-hidden text-xs"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--st-border)]">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#C85A17] dark:text-[#E07A2E]" />
            <h2 className="text-sm font-semibold">
              Sraonex Studio — User Guide
            </h2>
          </div>
          <button
            onClick={onClose}
            className="st-tile rounded-lg p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
            aria-label="Close help"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-[#CFD4DC] dark:border-[#2E3138] bg-[#EAECEF] dark:bg-[#16171A] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#181A1F] dark:text-[#ECEEF2]">
                <Hammer className="w-3.5 h-3.5 text-[#C85A17] dark:text-[#E07A2E]" />
                1. Build Sets &amp; 104+ Assets
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Search and filter over 104 cinema grip, interior, office, music, stage, and vehicle props in the left drawer, or click <strong>Build Room</strong> to generate architectural walls with doors &amp; windows.
              </p>
            </div>

            <div className="rounded-lg border border-[#CFD4DC] dark:border-[#2E3138] bg-[#EAECEF] dark:bg-[#16171A] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#181A1F] dark:text-[#ECEEF2]">
                <Users className="w-3.5 h-3.5 text-[#C85A17] dark:text-[#E07A2E]" />
                2. Cast &amp; Performance
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Place <strong>Woman</strong>, <strong>Man</strong>, or <strong>Child</strong> performers. Adjust body build, height, hairstyle, wardrobe, and standing/sitting/walking poses in the Inspector.
              </p>
            </div>

            <div className="rounded-lg border border-[#CFD4DC] dark:border-[#2E3138] bg-[#EAECEF] dark:bg-[#16171A] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#181A1F] dark:text-[#ECEEF2]">
                <Camera className="w-3.5 h-3.5 text-[#C85A17] dark:text-[#E07A2E]" />
                3. Spring Camera Glide &amp; Viewfinder
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Click any camera chip or click a 3D camera marker directly inside the Viewfinder to smoothly glide between angles via damped spring physics. Drag to pan/tilt; hold <strong>Alt + Drag</strong> to zoom lens.
              </p>
            </div>

            <div className="rounded-lg border border-[#CFD4DC] dark:border-[#2E3138] bg-[#EAECEF] dark:bg-[#16171A] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#181A1F] dark:text-[#ECEEF2]">
                <Palette className="w-3.5 h-3.5 text-[#C85A17] dark:text-[#E07A2E]" />
                4. Color / B&amp;W Modes &amp; Grading
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Toggle between <strong>Rec.709 Color</strong>, <strong>B&amp;W Noir</strong>, <strong>B&amp;W High Contrast</strong>, and film looks directly in the 3D monitor bar or Inspector, with Exposure, Contrast, Saturation, Temperature, Vignette, and Grain sliders.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-[#CFD4DC] dark:border-[#2E3138] bg-[#EAECEF] dark:bg-[#16171A] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#181A1F] dark:text-[#ECEEF2]">
                <Diamond className="w-3.5 h-3.5 text-[#E07A2E]" />
                5. Keyframes (Press K) &amp; Video Export
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Select any element, press <strong>K</strong> at start time, scrub the timeline, move it, and press <strong>K</strong> again. Use <strong>Make Video</strong> for 1-click camera moves &amp; 1080p offline WebM export.
              </p>
            </div>

            <div className="rounded-lg border border-[#C85A17]/30 dark:border-[#E07A2E]/30 bg-[#C85A17]/5 dark:bg-[#E07A2E]/10 p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#181A1F] dark:text-[#ECEEF2]">
                <Sparkles className="w-3.5 h-3.5 text-[#C85A17] dark:text-[#E07A2E]" />
                6. Optional AI Scene Director
              </div>
              <p className="text-[11px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Click <strong>AI Scene</strong> in the top bar (18+ &amp; Terms required). Scene requests run securely on the app server with no browser API key required. AI generates 3D sets, cast, props &amp; lighting only—it cannot alter the app UI.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
              <Keyboard className="w-3.5 h-3.5 text-zinc-400" />
              Keyboard &amp; Mouse Shortcuts
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              {[
                ['K', 'Add Keyframe at current time'],
                ['Space', 'Play / Pause timeline'],
                ['← / →', 'Step playhead backward / forward'],
                ['V / W / R / M', 'Select / Wall / Road / Measure tool'],
                ['Ctrl / Cmd + D', 'Duplicate selected item'],
                ['Del / Backspace', 'Delete selected item'],
                ['Shift + Drag (Rotate)', 'Snap rotation to 15° angles'],
                ['Alt + Drag (3D View)', 'Zoom focal length (14–200mm)'],
              ].map(([keyLabel, desc]) => (
                <div
                  key={keyLabel}
                  className="flex items-center justify-between gap-2 rounded-md border border-[#CFD4DC] dark:border-[#2E3138] bg-[#EAECEF] dark:bg-[#16171A] px-2.5 py-1.5"
                >
                  <span className="text-zinc-600 dark:text-zinc-400">{desc}</span>
                  <kbd className="rounded bg-[#F7F8FA] dark:bg-[#1F2126] border border-[#CFD4DC] dark:border-[#2E3138] px-1.5 py-0.5 text-[10px] font-mono-tabular font-semibold text-[#181A1F] dark:text-[#ECEEF2] shrink-0">
                    {keyLabel}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-[#CFD4DC] dark:border-[#2E3138] flex justify-end">
          <button
            onClick={onClose}
            className="rounded-md bg-[#C85A17] hover:bg-[#B24E12] dark:bg-[#E07A2E] dark:hover:bg-[#CE6A20] px-4 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
