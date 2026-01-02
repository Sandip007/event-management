import type { ElementType } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Sparkles, Megaphone, Users, Image as ImageIcon, Link as LinkIcon, Ticket, Dice5 } from 'lucide-react';
import { toast } from 'sonner';
import type { CustomModule } from '@/app/ModuleRenderer';

export function CustomizeQuickAddBar() {
  const lightTheme = useAppStore((s) => s.lightTheme);
  const event = useAppStore((s) => s.event);
  const setEventField = useAppStore((s) => s.setEventField);

  const availableModules = [
    {
      type: 'announcements',
      title: 'Announcements',
      icon: 'megaphone',
      renderConfig: { componentType: 'announcements-feed', props: { announcements: [] } },
    },
    {
      type: 'capacity',
      title: 'Capacity',
      icon: 'users',
      renderConfig: { componentType: 'capacity-tracker', props: { maxCapacity: 100, currentAttendees: 0 } },
    },
    {
      type: 'photo-gallery',
      title: 'Gallery',
      icon: 'image',
      renderConfig: { componentType: 'photo-gallery', props: { photos: [] } },
    },
    {
      type: 'links',
      title: 'Links',
      icon: 'link',
      renderConfig: { componentType: 'links-list', props: { links: [] } },
    },
    {
      type: 'rsvp',
      title: 'RSVP',
      icon: 'ticket',
      renderConfig: { componentType: 'rsvp-form', props: { allowGuestCount: true } },
    },
    {
      type: 'poll',
      title: 'Poll',
      icon: 'dice',
      renderConfig: { componentType: 'poll-widget', props: { question: '', options: [] } },
    },
  ] as const;

  const icons: Record<string, ElementType> = {
    megaphone: Megaphone,
    users: Users,
    image: ImageIcon,
    link: LinkIcon,
    ticket: Ticket,
    dice: Dice5,
  };

  const getModuleIcon = (iconName: string, size = 'w-4 h-4 opacity-70') => {
    const Icon = icons[iconName] || Users;
    return <Icon className={size} />;
  };

  const addModule = (moduleTemplate: typeof availableModules[number]) => {
    if (event.modules.some((m) => m.type === moduleTemplate.type)) {
      toast.message(`${moduleTemplate.title} already added`);
      return;
    }
    const newModule: CustomModule = {
      id: `${moduleTemplate.type}-${crypto.randomUUID()}`,
      type: moduleTemplate.type,
      title: moduleTemplate.title,
      icon: moduleTemplate.icon,
      renderConfig: JSON.parse(JSON.stringify(moduleTemplate.renderConfig)),
    };
    setEventField('modules', [...event.modules, newModule]);
    toast.success(`${moduleTemplate.title} added`);
  };

  return (
    <div className="sticky top-4 z-50 mb-8">
      <div
        className={`backdrop-blur-xl rounded-2xl p-1.5 shadow-2xl flex items-center gap-2 flex-nowrap overflow-x-auto no-scrollbar min-w-0 ${
          lightTheme ? 'bg-white/30 border border-white/40' : 'bg-white/5 border border-white/10'
        }`}
      >
        <div
          className={`px-2.5 py-1.5 flex items-center gap-2 text-xs font-medium mr-1 whitespace-nowrap shrink-0 border-r ${
            lightTheme ? 'text-white/90 border-white/40' : 'text-white/40 border-white/10'
          }`}
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>Quick Add</span>
        </div>
        {availableModules.map((module) => {
          const exists = event.modules.some((m) => m.type === module.type);
          return (
            <button
              key={module.type}
              onClick={() => !exists && addModule(module)}
              disabled={exists}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all text-xs sm:text-sm font-medium whitespace-nowrap active:scale-95 shrink-0 ${
                exists
                  ? 'opacity-40 cursor-not-allowed'
                  : lightTheme
                  ? 'hover:bg-white/40 text-white hover:text-white'
                  : 'hover:bg-white/10 text-white/80 hover:text-white'
              }`}
              title={exists ? `${module.title} already added` : ''}
            >
              {getModuleIcon(module.icon)}
              {module.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
