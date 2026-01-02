import { useAppStore } from '@/store/useAppStore';
import { ImageWithFallback } from '@/components/image/ImageWithFallback';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Camera } from 'lucide-react';

interface Step1HeaderProps {
  onOpenFlyerUpload: () => void;
}

export function Step1Header({ onOpenFlyerUpload }: Step1HeaderProps) {
  const lightTheme = useAppStore((s) => s.lightTheme);
  const event = useAppStore((s) => s.event);
  const setEventField = useAppStore((s) => s.setEventField);
  const minDateTime = (() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const yyyy = d.getFullYear();
    const mm = pad(d.getMonth() + 1);
    const dd = pad(d.getDate());
    const hh = pad(d.getHours());
    const mi = pad(d.getMinutes());
    return `${yyyy}-${mm}-${dd}T${hh}:${mi}`;
  })();

  return (
    <div className="flex flex-col md:flex-row gap-6 mb-8 items-start">
      {/* Flyer Image */}
      <div className="group relative w-full md:w-1/3 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-white/5 transition-transform hover:scale-[1.02]">
        <ImageWithFallback src={event.flyerImage} alt="Event Flyer" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button onClick={onOpenFlyerUpload} variant="ghost" className="text-white hover:bg-white/20">
            <Camera className="w-6 h-6 mr-2" />
            Change Cover
          </Button>
        </div>
      </div>

      {/* Event Basic Info */}
      <div className="flex-1 space-y-6 w-full">
        <div className="space-y-2">
          <label className="block mb-1 text-sm font-medium text-white/50 uppercase tracking-wider">Event Name</label>
          <Input
            placeholder="Untitled Event"
            value={event.name}
            onChange={(e) => setEventField('name', e.target.value)}
            className="text-3xl md:text-4xl font-bold bg-transparent border-none p-0 h-auto focus:ring-0 placeholder:text-white/20 text-white"
          />
        </div>

        <div className="flex items-center gap-2 text-white/60">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white shadow-lg">
            {event.creatorName.slice(0, 2).toUpperCase()}
          </div>
          <span className="text-sm">Hosted by {event.creatorName}</span>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-2">
          <div className="flex items-center gap-3 text-white/80 group">
            <div
              className={`${lightTheme ? 'bg-white/15 ring-white/25 group-hover:bg-white/25' : 'bg-white/5 ring-white/10 group-hover:bg-white/10'} p-2 rounded-xl ring-1 transition-colors`}
            >
              <Calendar className="w-5 h-5 text-indigo-400" />
            </div>
            <Input
              type="datetime-local"
              value={event.dateTime}
              onChange={(e) => setEventField('dateTime', e.target.value)}
              onFocus={(e) => (e.currentTarget as any).showPicker?.()}
              onClick={(e) => (e.currentTarget as any).showPicker?.()}
              min={minDateTime}
              className="bg-transparent border-none p-0 h-auto focus:ring-0 text-base md:text-lg w-full"
            />
          </div>

          <div className="flex items-center gap-3 text-white/80 group">
            <div
              className={`${lightTheme ? 'bg-white/15 ring-white/25 group-hover:bg-white/25' : 'bg-white/5 ring-white/10 group-hover:bg-white/10'} p-2 rounded-xl ring-1 transition-colors`}
            >
              <MapPin className="w-5 h-5 text-emerald-400" />
            </div>
            <Input
              placeholder="Add location"
              value={event.location}
              onChange={(e) => setEventField('location', e.target.value)}
              className="bg-transparent border-none p-0 h-auto focus:ring-0 text-base md:text-lg w-full placeholder:text-white/30"
            />
          </div>
        </div>

        <div className="pt-2">
          <Textarea
            placeholder="Add a description..."
            value={event.description}
            onChange={(e) => setEventField('description', e.target.value)}
            className={`border-none resize-none min-h-[96px] min-w-[200px] w-full rounded-2xl p-3 focus:ring-1 ${
              lightTheme
                ? 'bg-white/20 text-white/95 placeholder:text-white/60 focus:ring-white/40'
                : 'bg-white/5 text-white/80 placeholder:text-white/30 focus:ring-white/20'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
