import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Camera } from 'lucide-react';

interface BackgroundEditorProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function BackgroundEditor({ onChange }: BackgroundEditorProps) {
  const lightTheme = useAppStore((s) => s.lightTheme);
  return (
    <div className="fixed bottom-6 left-6 z-50">
      <label
        className={`${
          lightTheme
            ? 'bg-black/30 border border-white/20 text-white/80 hover:text-white'
            : 'bg-black/60 border border-white/10 text-white/70 hover:text-white'
        } flex items-center gap-2 backdrop-blur-xl px-4 py-3 rounded-full cursor-pointer transition-all hover:scale-105 shadow-xl`}
      >
        <Camera className="w-5 h-5" />
        <span className="text-sm font-medium">Edit Background</span>
        <input type="file" accept="image/*" onChange={onChange} className="hidden" />
      </label>
    </div>
  );
}
