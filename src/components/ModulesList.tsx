import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import { ModuleRenderer } from '@/app/ModuleRenderer';
import { Megaphone, Users, Image as ImageIcon, Link as LinkIcon, Ticket, Dice5, Trash } from 'lucide-react';
import { toast } from 'sonner';

export function ModulesList() {
  const event = useAppStore((s) => s.event);
  const setEventField = useAppStore((s) => s.setEventField);
  const lightTheme = useAppStore((s) => s.lightTheme);

  const icons: Record<string, React.ElementType> = {
    megaphone: Megaphone,
    users: Users,
    image: ImageIcon,
    link: LinkIcon,
    ticket: Ticket,
    dice: Dice5,
  };

  const getModuleIcon = (iconName: string, size = 'w-5 h-5') => {
    const Icon = icons[iconName] || Users;
    return <Icon className={size} />;
  };

  const removeModule = (moduleId: string) => {
    setEventField('modules', event.modules.filter((m) => m.id !== moduleId));
    toast.success('Module removed');
  };

  if (event.modules.length === 0) {
    return (
      <div className={`text-center py-12 border-2 border-dashed rounded-3xl ${lightTheme ? 'border-white/40' : 'border-white/10'}`}>
        <p className="text-white/40">No modules added yet. Use the Quick Add bar above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {event.modules.map((module) => (
        <div
          key={module.id}
          className={`group relative backdrop-blur-md rounded-3xl overflow-hidden transition-all ${
            lightTheme ? 'bg-white/30 border border-white/40 hover:border-white/50' : 'bg-white/5 border border-white/10 hover:border-white/20'
          }`}
        >
          <div className="p-5">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-2xl ring-1 ${lightTheme ? 'bg-white/30 ring-white/40' : 'bg-white/5 ring-white/10'}`}>
                  {getModuleIcon(module.icon)}
                </div>
                <span className="font-semibold text-base">{module.title}</span>
              </div>
              <button
                onClick={() => removeModule(module.id)}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all p-2 rounded-md"
                aria-label="Remove module"
              >
                <Trash className="w-4 h-4" />
              </button>
            </div>
            <div>
              <ModuleRenderer module={module} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
