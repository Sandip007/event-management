import { useParams, Link } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Progress } from '@/components/ui/progress';

export default function PreviewPage() {
  const { ticketNumber: ticketParam } = useParams();
  const event = useAppStore(s => s.event);
  const tickets = useAppStore(s => s.tickets);
  const addons = useAppStore(s => s.addons);
  const donation = useAppStore(s => s.donation);
  const donations = useAppStore(s => s.donations);
  const ticketNumber = useAppStore(s => s.ticketNumber);

  const renderModulePreview = (module: any) => {
    const rc = module.renderConfig;
    if (!rc || !rc.componentType) return null;
    switch (rc.componentType) {
      case 'capacity-tracker': {
        const max = Number(rc.props?.maxCapacity ?? 0);
        const curr = Math.min(Number(rc.props?.currentAttendees ?? 0), Math.max(0, max));
        const safeMax = Math.max(0, max);
        const percentage = safeMax > 0 ? Math.min((curr / safeMax) * 100, 100) : 0;
        return (
          <div className="space-y-2">
            <div className="flex justify-between text-white/50 text-sm">
              <span>{curr} / {safeMax} attendees</span>
              <span>{percentage.toFixed(0)}% full</span>
            </div>
            <Progress value={percentage} className="h-2 bg-white/10" />
          </div>
        );
      }
      case 'announcements-feed': {
        const items = rc.props?.announcements || [];
        if (!items.length) return null;
        return (
          <div className="space-y-2">
            {items.map((a: any, idx: number) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="text-white text-sm mb-1" dangerouslySetInnerHTML={{ __html: a.text }} />
                <div className="text-white/30 text-xs">{a.time}</div>
              </div>
            ))}
          </div>
        );
      }
      case 'photo-gallery': {
        const photos = rc.props?.photos || [];
        if (!photos.length) return null;
        return (
          <div className="grid grid-cols-3 gap-2">
            {photos.map((src: string, idx: number) => (
              <img key={idx} src={src} alt={`Photo ${idx + 1}`} className="w-full h-24 object-cover rounded-xl border border-white/10" />
            ))}
          </div>
        );
      }
      case 'links-list': {
        const links = rc.props?.links || [];
        if (!links.length) return null;
        return (
          <div className="space-y-2">
            {links.map((l: any, idx: number) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-3 flex justify-between items-center">
                <div className="text-white text-sm">{l.title}</div>
                <a href={l.url} target="_blank" rel="noreferrer" className="text-indigo-300 text-xs underline break-all">{l.url}</a>
              </div>
            ))}
          </div>
        );
      }
      case 'rsvp-form': {
        // Show a minimal read-only note
        return <div className="text-white/70 text-sm">RSVP enabled{rc.props?.allowGuestCount ? ' (guest count allowed)' : ''}</div>;
      }
      case 'poll-widget': {
        const question = rc.props?.question || '';
        const options = (rc.props?.options || []).filter((o: string) => o.trim());
        if (!question && options.length === 0) return null;
        return (
          <div className="space-y-2">
            {question && <div className="text-white text-sm font-medium">{question}</div>}
            {options.length > 0 && (
              <ul className="list-disc list-inside text-white/80 text-sm">
                {options.map((o: string, idx: number) => (<li key={idx}>{o}</li>))}
              </ul>
            )}
          </div>
        );
      }
      default:
        return null;
    }
  };

  return (
    <div
      className={`min-h-screen text-white ${event.backgroundImage ? '' : 'bg-[#0d0d10]'}`}
      style={
        event.backgroundImage
          ? {
              backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${event.backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }
          : undefined
      }
    >
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Preview</h1>
            <p className="text-white/60 text-sm">Ticket Number: {ticketParam || ticketNumber}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/create">
              <Button variant="ghost">Back to Edit</Button>
            </Link>
            <Button onClick={() => toast.success('Event added')}>Save</Button>
          </div>
        </div>

        <div className="space-y-6">
          {/* Event Header */}
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
            {event.flyerImage && (
              <img src={event.flyerImage} alt="Flyer" className="w-full h-64 object-cover" />
            )}
            <div className="p-5 space-y-1">
              <h2 className="text-xl font-semibold">{event.name || 'Untitled Event'}</h2>
              <div className="text-white/60 text-sm">{event.dateTime || 'Date/Time not set'}</div>
              <div className="text-white/60 text-sm">{event.location || 'No location'}</div>
              {event.description && <p className="text-white/80 text-sm mt-2">{event.description}</p>}
            </div>
          </div>

          {/* Tickets */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold mb-3">Tickets</h3>
            {tickets.length === 0 ? (
              <div className="text-white/50 text-sm">No tickets added</div>
            ) : (
              <div className="space-y-2">
                {tickets.map(t => (
                  <div key={t.id} className="flex justify-between items-center bg-white/5 border border-white/10 rounded-xl p-3">
                    <div>
                      <div className="font-medium">{t.name}</div>
                      <div className="text-white/60 text-sm">${t.price} • {t.total} available</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add-ons */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold mb-3">Add-ons</h3>
            {addons.length === 0 ? (
              <div className="text-white/50 text-sm">No add-ons added</div>
            ) : (
              <div className="space-y-2">
                {addons.map(a => (
                  <div key={a.id} className="flex justify-between items-center bg-white/5 border border-white/10 rounded-xl p-3">
                    <div>
                      <div className="font-medium">{a.name}</div>
                      <div className="text-white/60 text-sm">${a.price} • {a.quantity} qty • for {tickets.find(t => t.id === a.ticketId)?.name || 'Ticket'}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Donation */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold mb-3">Donation</h3>
            {donations.length > 0 ? (
              <div className="space-y-2">
                {donations.map(d => (
                  <div key={d.id} className="flex justify-between items-center bg-white/5 border border-white/10 rounded-xl p-3">
                    <div>
                      <div className="font-medium">{d.name}</div>
                      <div className="text-white/60 text-sm">${d.amount} • for {tickets.find(t => t.id === d.ticketId)?.name || 'Ticket'}</div>
                      {d.description && <div className="text-white/50 text-xs mt-1">{d.description}</div>}
                    </div>
                  </div>
                ))}
              </div>
            ) : donation.name ? (
              <div>
                <div className="font-medium">{donation.name}</div>
                {donation.description && <div className="text-white/70 text-sm mt-1">{donation.description}</div>}
                {donation.amounts && donation.amounts.length > 0 && (
                  <div className="text-white/60 text-sm mt-2">Suggested: {donation.amounts.map((a) => `$${a}`).join(', ')}</div>
                )}
              </div>
            ) : (
              <div className="text-white/50 text-sm">No donation configured</div>
            )}
          </div>

          {/* Modules Preview (read-only content only) */}
          {(() => {
            const rendered = event.modules
              .map((m) => ({ id: m.id, el: renderModulePreview(m) }))
              .filter((x) => x.el !== null);
            if (rendered.length === 0) return null;
            return (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-lg font-semibold mb-4">Modules</h3>
                <div className="space-y-4">
                  {rendered.map(x => (
                    <div key={x.id} className="rounded-xl border border-white/10 p-4 bg-white/5">{x.el}</div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}

