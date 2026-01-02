import React, { useState } from 'react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Plus, Trash, User, Mail } from 'lucide-react';
import Editor, { EditorProvider, Toolbar, BtnUndo, BtnRedo, BtnBold, BtnItalic, BtnUnderline, BtnStrikeThrough, BtnNumberedList, BtnBulletList, BtnLink } from 'react-simple-wysiwyg';
import { useAppStore } from '@/store/useAppStore';

export type RenderConfig =
  | { componentType: 'capacity-tracker'; props: { maxCapacity: number; currentAttendees: number } }
  | { componentType: 'photo-gallery'; props: { photos: string[] } }
  | { componentType: 'links-list'; props: { links: Array<{ title: string; url: string }> } }
  | { componentType: 'rsvp-form'; props: { allowGuestCount: boolean } }
  | { componentType: 'announcements-feed'; props: { announcements: Array<{ text: string; time: string }> } }
  | { componentType: 'poll-widget'; props: { question: string; options: string[] } };

export interface CustomModule {
  id: string;
  type: string;
  title: string;
  icon: string;
  renderConfig: RenderConfig;
}

interface ModuleRendererProps {
  module: CustomModule;
}

// This component interprets the "code" from backend and renders the appropriate UI
export function ModuleRenderer({ module }: ModuleRendererProps) {
  const rc = module.renderConfig;

  // Render different components based on the backend-provided componentType
  switch (rc.componentType) {
    case 'capacity-tracker':
      return <CapacityTracker moduleId={module.id} {...rc.props} />;
    case 'photo-gallery':
      return <PhotoGallery moduleId={module.id} {...rc.props} />;
    case 'links-list':
      return <LinksList moduleId={module.id} {...rc.props} />;
    case 'rsvp-form':
      return <RSVPForm {...rc.props} />;
    case 'announcements-feed':
      return <AnnouncementsFeed moduleId={module.id} {...rc.props} />;
    case 'poll-widget':
      return <PollWidget moduleId={module.id} {...rc.props} />;
    default:
      return null;
  }
}

// Individual module components rendered based on backend config

function CapacityTracker({ moduleId, maxCapacity, currentAttendees }: { moduleId: string; maxCapacity: number; currentAttendees: number }) {
  const [capacity, setCapacity] = useState(maxCapacity);
  const [attendees, setAttendees] = useState(currentAttendees);
  const safeCapacity = Math.max(0, capacity);
  const safeAttendees = Math.max(0, Math.min(attendees, safeCapacity));
  const percentage = safeCapacity > 0 ? Math.min((safeAttendees / safeCapacity) * 100, 100) : 0;
  const event = useAppStore(s => s.event);
  const setEventField = useAppStore(s => s.setEventField);
  const persist = (mc: number, ca: number) => {
    const modules = event.modules.map(m => m.id === moduleId ? ({
      ...m,
      renderConfig: { ...(m.renderConfig as any), props: { ...((m.renderConfig as any).props || {}), maxCapacity: mc, currentAttendees: ca } }
    }) : m);
    setEventField('modules', modules as any);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-white/50 text-xs mb-2 block">Max Capacity</label>
          <Input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={String(safeCapacity)}
            onChange={(e) => {
              const raw = e.target.value || '';
              const digits = raw.replace(/[^0-9]/g, '');
              const normalized = digits.replace(/^0+(?=\d)/, '');
              const n = normalized === '' ? 0 : Math.max(0, Math.floor(Number(normalized)));
              setCapacity(n);
              const nextAtt = attendees > n ? n : attendees;
              if (attendees > n) setAttendees(n);
              persist(n, nextAtt);
            }}
            className="bg-white/5 border-white/10 text-white"
          />
        </div>
        <div>
          <label className="text-white/50 text-xs mb-2 block">Current</label>
          <Input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={String(safeAttendees)}
            onChange={(e) => {
              const raw = e.target.value || '';
              const digits = raw.replace(/[^0-9]/g, '');
              const normalized = digits.replace(/^0+(?=\d)/, '');
              const n = normalized === '' ? 0 : Math.max(0, Math.floor(Number(normalized)));
              const next = Math.min(n, capacity);
              setAttendees(next);
              persist(capacity, next);
            }}
            className="bg-white/5 border-white/10 text-white"
          />
        </div>
      </div>
      <div>
        <div className="flex justify-between text-white/50 text-sm mb-2">
          <span>{safeAttendees} / {safeCapacity} attendees</span>
          <span>{percentage.toFixed(0)}% full</span>
        </div>
        <Progress value={percentage} className="h-2 bg-white/10" />
      </div>
    </div>
  );
}

function PhotoGallery({ moduleId, photos: initialPhotos }: { moduleId: string; photos: string[] }) {
  const [photos, setPhotos] = useState<string[]>(initialPhotos);
  const event = useAppStore(s => s.event);
  const setEventField = useAppStore(s => s.setEventField);
  const persist = (list: string[]) => {
    const modules = event.modules.map(m => m.id === moduleId ? ({
      ...m,
      renderConfig: { ...(m.renderConfig as any), props: { ...((m.renderConfig as any).props || {}), photos: list } }
    }) : m);
    setEventField('modules', modules as any);
  };

  const handleAddPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const next = [...photos, reader.result as string];
        setPhotos(next);
        persist(next);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-3">
      {photos.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {photos.map((photo, idx) => (
            <div key={idx} className="relative group">
              <img
                src={photo}
                alt={`Gallery ${idx + 1}`}
                className="w-full h-24 object-cover rounded-xl border border-white/10"
              />
              <button
                onClick={() => { const next = photos.filter((_, i) => i !== idx); setPhotos(next); persist(next); }}
                className="absolute top-1 right-1 bg-black/60 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash className="w-3 h-3 text-white" />
              </button>
            </div>
          ))}
        </div>
      )}
      <label className="block">
        <div className="bg-white/5 border-2 border-dashed border-white/20 rounded-xl p-6 text-center cursor-pointer hover:bg-white/10 hover:border-white/30 transition-all">
          <Plus className="w-6 h-6 text-white/40 mx-auto mb-2" />
          <span className="text-white/40 text-sm">Add Photo</span>
        </div>
        <input type="file" accept="image/*" onChange={handleAddPhoto} className="hidden" />
      </label>
    </div>
  );
}

function LinksList({ moduleId, links: initialLinks }: { moduleId: string; links: Array<{ title: string; url: string }> }) {
  const [links, setLinks] = useState(initialLinks);
  const [newLink, setNewLink] = useState({ title: '', url: '' });
  const [urlError, setUrlError] = useState('');
  const event = useAppStore(s => s.event);
  const setEventField = useAppStore(s => s.setEventField);

  const persist = (list: Array<{ title: string; url: string }>) => {
    const modules = event.modules.map(m => m.id === moduleId ? ({
      ...m,
      renderConfig: { ...(m.renderConfig as any), props: { ...((m.renderConfig as any).props || {}), links: list } }
    }) : m);
    setEventField('modules', modules as any);
  };

  const normalizeUrl = (value: string) => {
    const v = value.trim();
    if (!v) return '';
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(v)) return v;
    return `https://${v}`;
  };

  const isValidHttpUrl = (value: string) => {
    try {
      const u = new URL(value);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const addLink = () => {
    const normalized = normalizeUrl(newLink.url);
    const ok = newLink.title.trim().length > 0 && isValidHttpUrl(normalized);
    if (!ok) {
      setUrlError('Enter a valid URL (https://...)');
      return;
    }
    const next = [...links, { title: newLink.title.trim(), url: normalized }];
    setLinks(next);
    persist(next);
    setNewLink({ title: '', url: '' });
    setUrlError('');
  };

  return (
    <div className="space-y-3">
      {links.map((link, idx) => (
        <div
          key={idx}
          className="bg-white/5 border border-white/10 rounded-xl p-3 flex justify-between items-center group hover:bg-white/10 transition-all"
        >
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm">{link.title}</div>
            <div className="text-white/40 text-xs truncate">{link.url}</div>
          </div>
          <Button
            onClick={() => { const next = links.filter((_, i) => i !== idx); setLinks(next); persist(next); }}
            variant="ghost"
            size="sm"
            className="text-white/30 hover:text-white hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash className="w-4 h-4" />
          </Button>
        </div>
      ))}
      <div className="space-y-2">
        <Input
          placeholder="Link title"
          value={newLink.title}
          onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
          className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
        />
        <div className="flex gap-2">
          <Input
            type="url"
            placeholder="https://..."
            value={newLink.url}
            onChange={(e) => { setNewLink({ ...newLink, url: e.target.value }); if (urlError) setUrlError(''); }}
            onBlur={(e) => {
              const normalized = normalizeUrl(e.target.value);
              setNewLink((prev) => ({ ...prev, url: normalized }));
              setUrlError(normalized && !isValidHttpUrl(normalized) ? 'Enter a valid URL (https://...)' : '');
            }}
            aria-invalid={!!urlError}
            className={`bg-white/5 border ${urlError ? 'border-red-500/60' : 'border-white/10'} text-white placeholder:text-white/30 flex-1`}
          />
          {urlError && (
            <div className="text-red-400 text-xs self-center">{urlError}</div>
          )}
          <Button
            onClick={addLink}
            disabled={!newLink.title.trim() || !isValidHttpUrl(normalizeUrl(newLink.url))}
            className={`text-white border ${(!newLink.title.trim() || !isValidHttpUrl(normalizeUrl(newLink.url))) ? 'bg-white/10 opacity-40 cursor-not-allowed border-white/10' : 'bg-white/10 hover:bg-white/20 border-white/20'}`}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function RSVPForm({ allowGuestCount }: { allowGuestCount: boolean }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [nameTouched, setNameTouched] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isNameValid = name.trim().length > 0;
  const isEmailValid = emailRegex.test(email.trim());

  const handleSubmit = () => {
    if (name && email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="space-y-3">
      {submitted ? (
        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 text-center">
          <div className="text-green-400 text-2xl mb-2">✓</div>
          <div className="text-white">RSVP Confirmed!</div>
          <div className="text-white/40 text-sm mt-1">Thank you for your response</div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative">
              <User className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                placeholder="Your name"
                value={name}
                onChange={(e) => { setName(e.target.value); if (!nameTouched) setNameTouched(true); }}
                onBlur={() => setNameTouched(true)}
                aria-invalid={nameTouched && !isNameValid}
                className={`bg-white/5 border ${nameTouched && !isNameValid ? 'border-red-500/60' : 'border-white/10'} text-white placeholder:text-white/30 pl-9 w-full`}
              />
              {nameTouched && !isNameValid && (
                <div className="text-red-400 text-xs mt-1">Name is required</div>
              )}
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                placeholder="Your email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (!emailTouched) setEmailTouched(true); }}
                onBlur={() => setEmailTouched(true)}
                aria-invalid={emailTouched && !isEmailValid}
                className={`bg-white/5 border ${emailTouched && !isEmailValid ? 'border-red-500/60' : 'border-white/10'} text-white placeholder:text-white/30 pl-9 w-full`}
              />
              {emailTouched && !isEmailValid && (
                <div className="text-red-400 text-xs mt-1">Enter a valid email address</div>
              )}
            </div>
          </div>
          {allowGuestCount && (
            <div>
              <label className="text-white/50 text-xs mb-2 block">Number of guests</label>
              <Input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={String(guests)}
                onChange={(e) => {
                  const raw = e.target.value || '';
                  const digits = raw.replace(/[^0-9]/g, '');
                  const normalized = digits.replace(/^0+(?=\d)/, '');
                  const n = normalized === '' ? 1 : Math.max(1, Math.floor(Number(normalized)));
                  setGuests(n);
                }}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          )}
          <Button
            onClick={handleSubmit}
            disabled={!isNameValid || !isEmailValid}
            className={`w-full text-white ${(!isNameValid || !isEmailValid) ? 'bg-green-500/40 cursor-not-allowed' : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'}`}
          >
            Submit RSVP
          </Button>
        </>
      )}
    </div>
  );
}

function AnnouncementsFeed({ moduleId, announcements: initialAnnouncements }: { moduleId: string; announcements: Array<{ text: string; time: string }> }) {
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [newAnnouncement, setNewAnnouncement] = useState('');
  const event = useAppStore(s => s.event);
  const setEventField = useAppStore(s => s.setEventField);

  const persist = (list: Array<{ text: string; time: string }>) => {
    const modules = event.modules.map(m => m.id === moduleId ? ({
      ...m,
      renderConfig: { ...(m.renderConfig as any), props: { ...((m.renderConfig as any).props || {}), announcements: list } }
    }) : m);
    setEventField('modules', modules as any);
  };

  const addAnnouncement = () => {
    if (newAnnouncement.trim()) {
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const next = [{ text: newAnnouncement, time: now }, ...announcements];
      setAnnouncements(next);
      persist(next);
      setNewAnnouncement('');
    }
  };

  return (
    <div className="space-y-3">
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {announcements.map((announcement, idx) => (
          <div
            key={idx}
            className="bg-white/5 border border-white/10 rounded-xl p-4"
          >
            <div className="text-white text-sm mb-1" dangerouslySetInnerHTML={{ __html: announcement.text }} />
            <div className="text-white/30 text-xs">{announcement.time}</div>
          </div>
        ))}
        {announcements.length === 0 && (
          <div className="text-white/30 text-center py-8 text-sm">No announcements yet</div>
        )}
      </div>
      <div className="space-y-2">
        <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
          <EditorProvider>
            <Editor
              value={newAnnouncement}
              onChange={(e) => setNewAnnouncement((e as any).target.value)}
            >
              <Toolbar>
                <BtnUndo />
                <BtnRedo />
                <BtnBold />
                <BtnItalic />
                <BtnUnderline />
                <BtnStrikeThrough />
                <BtnNumberedList />
                <BtnBulletList />
                <BtnLink />
              </Toolbar>
            </Editor>
          </EditorProvider>
        </div>
        <Button
          onClick={addAnnouncement}
          className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20"
        >
          Post Announcement
        </Button>
      </div>
    </div>
  );
}

function PollWidget({ moduleId, question, options }: { moduleId: string; question: string; options: string[] }) {
  const [pollQuestion, setPollQuestion] = useState(question);
  const [pollOptions, setPollOptions] = useState<string[]>(options.length > 0 ? options : ['']);
  const [votes, setVotes] = useState<Record<number, number>>({});
  const event = useAppStore(s => s.event);
  const setEventField = useAppStore(s => s.setEventField);

  const persist = (patch: { question?: string; options?: string[] }) => {
    const modules = event.modules.map(m => m.id === moduleId ? ({
      ...m,
      renderConfig: { ...(m.renderConfig as any), props: { ...((m.renderConfig as any).props || {}), question: patch.question ?? pollQuestion, options: patch.options ?? pollOptions } }
    }) : m);
    setEventField('modules', modules as any);
  };

  const addOption = () => {
    const next = [...pollOptions, ''];
    setPollOptions(next);
    persist({ options: next });
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...pollOptions];
    newOptions[index] = value;
    setPollOptions(newOptions);
    persist({ options: newOptions });
  };

  const removeOption = (index: number) => {
    const next = pollOptions.filter((_, i) => i !== index);
    setPollOptions(next);
    persist({ options: next });
  };

  const vote = (index: number) => {
    setVotes({ ...votes, [index]: (votes[index] || 0) + 1 });
  };

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-4">
      <div>
        <label className="text-white/50 text-xs mb-2 block">Poll Question</label>
        <Input
          placeholder="What's your question?"
          value={pollQuestion}
          onChange={(e) => { setPollQuestion(e.target.value); persist({ question: e.target.value }); }}
          className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
        />
      </div>
      <div>
        <label className="text-white/50 text-xs mb-2 block">Options</label>
        <div className="space-y-2">
          {pollOptions.map((option, idx) => (
            <div key={idx} className="flex gap-2">
              <Input
                placeholder={`Option ${idx + 1}`}
                value={option}
                onChange={(e) => updateOption(idx, e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 flex-1"
              />
              {pollOptions.length > 1 && (
                <Button
                  onClick={() => removeOption(idx)}
                  variant="ghost"
                  size="sm"
                  className="text-white/30 hover:text-white hover:bg-white/10"
                >
                  <Trash className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
          <Button
            onClick={addOption}
            variant="ghost"
            className="w-full bg-white/5 hover:bg-white/10 text-white/50 border border-dashed border-white/20"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Option
          </Button>
        </div>
      </div>
      {pollQuestion && pollOptions.some(o => o.trim()) && (
        <div className="pt-4 border-t border-white/10">
          <div className="text-white/50 text-xs mb-3">Preview ({totalVotes} votes)</div>
          <div className="space-y-2">
            {pollOptions.filter(o => o.trim()).map((option, idx) => {
              const voteCount = votes[idx] || 0;
              const percentage = totalVotes > 0 ? (voteCount / totalVotes) * 100 : 0;
              return (
                <button
                  key={idx}
                  onClick={() => vote(idx)}
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 text-left transition-all"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-white text-sm">{option}</span>
                    <span className="text-white/40 text-xs">{voteCount} votes</span>
                  </div>
                  <Progress value={percentage} className="h-1 bg-white/10" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
