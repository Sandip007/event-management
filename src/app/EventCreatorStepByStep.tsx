import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { TicketCard } from '@/components/ui/ticket-card';
import { 
  Camera,
  Trash,
  Pencil,
  DollarSign,
  ShoppingCart
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { useAppStore } from '@/store/useAppStore';
import { ThemeToggle } from '../components/ThemeToggle';
import { StepIndicator } from '../components/StepIndicator';
import { Step1Header } from '../components/Step1Header';
import { CustomizeQuickAddBar } from '../components/CustomizeQuickAddBar';
import { ModulesList } from '../components/ModulesList';
import { BackgroundEditor } from '../components/BackgroundEditor';
import { GoLiveButton } from '../components/GoLiveButton';

export function EventCreator() {
  // Store hooks
  const lightTheme = useAppStore(s => s.lightTheme);
  const step = useAppStore(s => s.step);
  const setStep = useAppStore(s => s.setStep);
  const ticketSubTab = useAppStore(s => s.ticketSubTab);
  const setTicketSubTab = useAppStore(s => s.setTicketSubTab);
  const event = useAppStore(s => s.event);
  const setEventField = useAppStore(s => s.setEventField);
  const ticketNumber = useAppStore(s => s.ticketNumber);
  const setTicketNumber = useAppStore(s => s.setTicketNumber);
  const tickets = useAppStore(s => s.tickets);
  const addTicketToStore = useAppStore(s => s.addTicket);
  const removeTicketFromStore = useAppStore(s => s.removeTicket);
  const updateTicketInStore = useAppStore(s => s.updateTicket);
  const addons = useAppStore(s => s.addons);
  const addAddonToStore = useAppStore(s => s.addAddon);
  const updateAddonInStore = useAppStore(s => s.updateAddon);
  const removeAddonFromStore = useAppStore(s => s.removeAddon);
  const donation = useAppStore(s => s.donation);
  const setDonation = useAppStore(s => s.setDonation);
  const donations = useAppStore(s => s.donations);

  // Local UI state
  const [showFlyerUpload, setShowFlyerUpload] = useState(false);

  const [ticketPrice, setTicketPrice] = useState<string>('');
  const [ticketTotal, setTicketTotal] = useState<string>('');
  const [ticketName, setTicketName] = useState<string>('');
  const [ticketDesc, setTicketDesc] = useState<string>('');
  // tickets are managed in store

  const [addonName, setAddonName] = useState<string>('');
  const [addonDesc, setAddonDesc] = useState<string>('');
  const [addonPrice, setAddonPrice] = useState<string>('');
  const [addonQty, setAddonQty] = useState<string>('');
  const [showAddonForm, setShowAddonForm] = useState<boolean>(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string>('');
  const [editingAddonId, setEditingAddonId] = useState<string | null>(null);
  const [confirmDeleteAddonId, setConfirmDeleteAddonId] = useState<string | null>(null);
  const [editingTicketId, setEditingTicketId] = useState<string | null>(null);
  const [confirmDeleteTicketId, setConfirmDeleteTicketId] = useState<string | null>(null);

  const [donationAmountInput, setDonationAmountInput] = useState<string>('');
  const [donationTicketId, setDonationTicketId] = useState<string>('');
  const [donationItems, setDonationItems] = useState<Array<{ id: string; name: string; description?: string; ticketId: string; amount: number }>>([]);
  const [editingDonationId, setEditingDonationId] = useState<string | null>(null);
  const [confirmDeleteDonationId, setConfirmDeleteDonationId] = useState<string | null>(null);

  // Autofill addon price/qty when selecting a ticket
  React.useEffect(() => {
    if (!selectedTicketId) return;
    const t = tickets.find(tt => tt.id === selectedTicketId);
    if (t) {
      setAddonPrice(String(t.price));
      if (!addonQty) setAddonQty(String(t.total));
    }
  }, [selectedTicketId]);

  // Default donation ticket and autofill amount input from ticket price
  React.useEffect(() => {
    if (ticketSubTab !== 'donation') return;
    if (!donationTicketId && tickets[0]) {
      setDonationTicketId(tickets[0].id);
      setDonationAmountInput(String(tickets[0].price));
    }
  }, [ticketSubTab]);

  React.useEffect(() => {
    if (!donationTicketId) return;
    const t = tickets.find(tt => tt.id === donationTicketId);
    if (t) setDonationAmountInput(String(t.price));
  }, [donationTicketId, tickets]);

  const handleAddTicket = (goToAddons: boolean) => {
    if (!ticketName || !ticketPrice || !ticketTotal) return;
    const priceNum = Number(String(ticketPrice).replace(/[^0-9.]/g, ''));
    const totalNum = Number(ticketTotal);
    const safePrice = isNaN(priceNum) ? 0 : priceNum;
    const safeTotal = isNaN(totalNum) ? 0 : totalNum;
    if (editingTicketId) {
      // update existing ticket
      updateTicketInStore(editingTicketId, { name: ticketName.trim(), price: safePrice, total: safeTotal, description: ticketDesc || undefined });
      setEditingTicketId(null);
    } else {
      addTicketToStore({ name: ticketName.trim(), price: safePrice, total: safeTotal, description: ticketDesc || undefined });
    }
    setTicketName('');
    setTicketPrice('');
    setTicketTotal('');
    setTicketDesc('');
    if (goToAddons) {
      setTicketSubTab('addons');
      setShowAddonForm(false);
    }
  };

  const navigate = useNavigate();

  const generateTicketNumber = () => {
    const base = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 8; i++) out += base[Math.floor(Math.random() * base.length)];
    return `EVT-${out}`;
  };

  // Available modules configuration moved into CustomizeQuickAddBar component

  const handleFlyerImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEventField('flyerImage', reader.result as string);
        toast.success('Flyer image updated');
        setShowFlyerUpload(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBackgroundImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEventField('backgroundImage', reader.result as string);
        toast.success('Background image updated');
      };
      reader.readAsDataURL(file);
    }
  };
  const handleGoLive = () => {
    if (!event.name.trim()) {
      toast.error('Please enter an event name');
      return;
    }
    console.log('Event going live:', event);
    toast.success('🎉 Event is now live!');
  };

  // Step 1 validation: require name, future date, location, description
  const nowMs = Date.now();
  const eventDateMs = event.dateTime ? new Date(event.dateTime).getTime() : NaN;
  const isEventDateValid = !isNaN(eventDateMs) && eventDateMs > nowMs;
  const isStep1Valid = Boolean(
    event.name?.trim() &&
    event.location?.trim() &&
    event.description?.trim() &&
    isEventDateValid
  );

  return (
    <div className={`relative min-h-screen w-full overflow-x-hidden ${lightTheme ? 'bg-[#2a2a36]' : 'bg-[#0d0d10]'} text-white`}>
      {/* Dynamic Background */}
      <div 
        className="fixed inset-0 z-0 transition-all duration-700 ease-in-out"
        style={{
          backgroundImage: event.backgroundImage ? `url(${event.backgroundImage})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: event.backgroundImage ? 1 : 1
        }}
      >
        {!event.backgroundImage && (
          <div className={`absolute inset-0 ${lightTheme ? 'bg-gradient-to-br from-indigo-900/0 via-purple-900/0 to-transparent' : 'bg-gradient-to-br from-indigo-900/50 via-purple-900/50 to-black/70'}`} />
        )}
        <div className={`absolute inset-0 ${lightTheme ? 'bg-gradient-to-t from-[#2a2a36]/5 via-transparent to-transparent' : 'bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-transparent'}`} />
        <div className={`absolute inset-0 ${lightTheme ? 'backdrop-blur-xl' : 'backdrop-blur-3xl'}`} />
      </div>

      <ThemeToggle />

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8 md:py-12">

        {/* Step Indicator */}
        <StepIndicator />
        
        {/* Step 1: Header Section (Create Event) */}
        {step === 1 && (
          <Step1Header onOpenFlyerUpload={() => setShowFlyerUpload(true)} />
        )}

        {/* Step 2: Tickets (tabbed) */}
        {step === 2 && (
          <div className="mb-10">
            <div className="backdrop-blur-xl rounded-2xl p-1.5 shadow-2xl flex items-center gap-2 overflow-x-auto no-scrollbar min-w-0 bg-white/5 border border-white/10 max-w-3xl mx-auto">
              {(
                [
                  { key: 'tickets', label: 'Tickets' },
                  { key: 'addons', label: 'Add-ons' },
                  { key: 'donation', label: 'Donation' }
                ] as const
              ).map(tab => (
                <button
                  key={tab.key}
                  onClick={() => {
                    if ((tab.key === 'addons' || tab.key === 'donation') && tickets.length === 0) {
                      toast.error('Create at least one ticket first');
                      return;
                    }
                    setTicketSubTab(tab.key);
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${ticketSubTab === tab.key ? 'bg-white/20 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {ticketSubTab === 'tickets' && (
              <div className="mt-3 space-y-6 max-w-3xl mx-auto backdrop-blur-xl rounded-2xl bg-white/5 border border-white/10 p-6">
                <div>
                  <h3 className="text-lg font-semibold">Tickets</h3>
                  <p className="text-sm text-white/60">Enter ticket details. You can connect payments after going live.</p>
                </div>
                {tickets.length > 0 && (
                  <div className="space-y-3">
                    {tickets.map(t => (
                      <TicketCard
                        key={t.id}
                        name={t.name}
                        price={t.price}
                        totalAvailable={t.total}
                        onEdit={() => {
                          setTicketSubTab('tickets');
                          setTicketName(t.name);
                          setTicketPrice(String(t.price));
                          setTicketTotal(String(t.total));
                          setTicketDesc(t.description ? String(t.description) : '');
                          setEditingTicketId(t.id);
                        }}
                        onDelete={() => setConfirmDeleteTicketId(t.id)}
                      />
                    ))}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold mb-2">Ticket price & availability <span className="text-red-400">*</span></p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="p-2 rounded-xl bg-white/10 ring-1 ring-white/10">
                        <DollarSign className="w-5 h-5 text-white/70" />
                      </div>
                      <div className="flex-1">
                        <label className="text-xs text-white/50">Price</label>
                        <Input
                          placeholder="$1"
                          value={ticketPrice}
                          onChange={(e) => setTicketPrice(e.target.value)}
                          className="bg-transparent border-none p-0 h-auto focus:ring-0 text-base w-full placeholder:text-white/30"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="p-2 rounded-xl bg-white/10 ring-1 ring-white/10">
                        <ShoppingCart className="w-5 h-5 text-white/70" />
                      </div>
                      <div className="flex-1">
                        <label className="text-xs text-white/50">Total tickets</label>
                        <Input
                          placeholder="10"
                          value={ticketTotal}
                          onChange={(e) => setTicketTotal(e.target.value)}
                          className="bg-transparent border-none p-0 h-auto focus:ring-0 text-base w-full placeholder:text-white/30"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-semibold">Ticket name</label>
                  <Input
                    placeholder="e.g. VIP ticket"
                    value={ticketName}
                    onChange={(e) => setTicketName(e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 w-full"
                  />
                  <Textarea
                    placeholder="Optional: short description"
                    value={ticketDesc}
                    onChange={(e) => setTicketDesc(e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 w-full"
                    rows={3}
                  />
                </div>
                <div className="flex items-center justify-end gap-4">
                  <Button
                    className={`px-6 ${(!ticketName || !ticketPrice || !ticketTotal) ? 'opacity-40 pointer-events-none' : ''}`}
                    disabled={!ticketName || !ticketPrice || !ticketTotal}
                    onClick={() => handleAddTicket(false)}
                  >
                    {editingTicketId ? 'Update ticket' : 'Add Another Ticket'}
                  </Button>
                </div>
              </div>
            )}

            {ticketSubTab === 'addons' && (
              <>
                {!showAddonForm ? (
                  <div className="mt-3 space-y-6 max-w-3xl mx-auto backdrop-blur-xl rounded-2xl bg-white/5 border border-white/10 p-6">
                    {tickets.length === 0 ? (
                      <div className="text-center space-y-3">
                        <p className="text-white/60">Create a ticket first to add add-ons.</p>
                        <Button className="px-6" onClick={() => setTicketSubTab('tickets')}>Go to Tickets</Button>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Button className="px-6" onClick={() => { setShowAddonForm(true); if (!selectedTicketId && tickets[0]) setSelectedTicketId(tickets[0].id); }}>Add add-on</Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-3 space-y-6 max-w-3xl mx-auto backdrop-blur-xl rounded-2xl bg-white/5 border border-white/10 p-6">
                    <div>
                      <h3 className="text-lg font-semibold">Add-ons</h3>
                      <p className="text-sm text-white/60">Extra items guests can purchase along with a ticket.</p>
                    </div>
                    {addons.length > 0 && (
                      <div className="space-y-2">
                        {addons.map(a => (
                          <div key={a.id} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-4">
                            <div>
                              <div className="font-medium">{a.name}</div>
                              <div className="text-sm text-white/60">${a.price} • {a.quantity} qty • for {tickets.find(t => t.id === a.ticketId)?.name || 'Ticket'}</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setShowAddonForm(true);
                                  setEditingAddonId(a.id);
                                  setAddonName(a.name);
                                  setAddonDesc(a.description || '');
                                  setAddonPrice(String(a.price));
                                  setAddonQty(String(a.quantity));
                                  setSelectedTicketId(a.ticketId);
                                }}
                                className="text-white/70 hover:text-white hover:bg-white/10"
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setConfirmDeleteAddonId(a.id)}
                                className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                              >
                                <Trash className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="space-y-3">
                      <label className="text-sm font-semibold">Select ticket <span className="text-red-400">*</span></label>
                      <select value={selectedTicketId} onChange={(e)=>setSelectedTicketId(e.target.value)} className="bg-white/5 border border-white/10 text-white rounded-2xl p-3 w-full">
                        <option value="">Select a ticket</option>
                        {tickets.map(t => (
                          <option key={t.id} value={t.id}>{t.name} — ${t.price}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-semibold">Name</label>
                      <Input placeholder="e.g. Meal Pass" value={addonName} onChange={(e)=>setAddonName(e.target.value)} className="bg-white/5 border-white/10 text-white placeholder:text-white/30 w-full" />
                      <Textarea placeholder="e.g. Grants access to 1 meal" value={addonDesc} onChange={(e)=>setAddonDesc(e.target.value)} className="bg-white/5 border-white/10 text-white placeholder:text-white/30 w-full" rows={3} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-2">Price and quantity</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                          <div className="p-2 rounded-xl bg-white/10 ring-1 ring-white/10"><DollarSign className="w-5 h-5 text-white/70" /></div>
                          <Input placeholder="$1" value={addonPrice} onChange={(e)=>setAddonPrice(e.target.value)} className="bg-transparent border-none p-0 h-auto focus:ring-0 text-base w-full placeholder:text-white/30" />
                        </div>
                        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                          <div className="p-2 rounded-xl bg-white/10 ring-1 ring-white/10"><ShoppingCart className="w-5 h-5 text-white/70" /></div>
                          <Input placeholder="10" value={addonQty} onChange={(e)=>setAddonQty(e.target.value)} className="bg-transparent border-none p-0 h-auto focus:ring-0 text-base w-full placeholder:text-white/30" />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <Button variant="ghost" className="px-6" onClick={() => setShowAddonForm(false)}>Cancel</Button>
                      <div className="flex items-center gap-3">
                        <Button
                          className={`px-6 ${(!addonName || !addonPrice || !addonQty || !selectedTicketId) ? 'opacity-40 pointer-events-none' : ''}`}
                          disabled={!addonName || !addonPrice || !addonQty || !selectedTicketId}
                          onClick={() => {
                            const priceNum = Number(String(addonPrice).replace(/[^0-9.]/g, ''));
                            const qtyNum = Number(addonQty);
                            if (isNaN(priceNum) || isNaN(qtyNum) || !selectedTicketId) return;
                            if (editingAddonId) {
                              updateAddonInStore(editingAddonId, { name: addonName.trim(), price: priceNum, quantity: qtyNum, ticketId: selectedTicketId, description: addonDesc || undefined });
                              setEditingAddonId(null);
                            } else {
                              addAddonToStore({ name: addonName.trim(), price: priceNum, quantity: qtyNum, ticketId: selectedTicketId, description: addonDesc || undefined });
                            }
                            setAddonName(''); setAddonDesc(''); setAddonPrice(''); setAddonQty('');
                          }}
                        >
                          {editingAddonId ? 'Update Add-on' : 'Add Another Add-on'}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {ticketSubTab === 'donation' && (
              <div className="mt-3 space-y-6 max-w-3xl mx-auto backdrop-blur-xl rounded-2xl bg-white/5 border border-white/10 p-6">
                <div>
                  <h3 className="text-lg font-semibold">Donation</h3>
                  <p className="text-sm text-white/60">Guests can support your event with an optional donation.</p>
                </div>
                {donationItems.length > 0 && (
                  <div className="space-y-2">
                    {donationItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-4">
                        <div>
                          <div className="font-medium">{item.name}</div>
                          <div className="text-sm text-white/60">${item.amount} • for {tickets.find(t => t.id === item.ticketId)?.name || 'Ticket'}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setDonation({ name: item.name, description: item.description || '' });
                              setDonationTicketId(item.ticketId);
                              setDonationAmountInput(String(item.amount));
                              setEditingDonationId(item.id);
                            }}
                            className="text-white/70 hover:text-white hover:bg-white/10"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setConfirmDeleteDonationId(item.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                          >
                            <Trash className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="space-y-3">
                  <label className="text-sm font-semibold">Name</label>
                  <Input placeholder="e.g. Support the cause" value={donation.name} onChange={(e)=>setDonation({ name: e.target.value })} className="bg-white/5 border-white/10 text-white placeholder:text-white/30 w-full" />
                  <Textarea placeholder="e.g. Donate to support this event" value={donation.description} onChange={(e)=>setDonation({ description: e.target.value })} className="bg-white/5 border-white/10 text-white placeholder:text-white/30 w-full" rows={3} />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-semibold">Select ticket</label>
                  <select value={donationTicketId} onChange={(e)=>setDonationTicketId(e.target.value)} className="bg-white/5 border border-white/10 text-white rounded-2xl p-3 w-full">
                    <option value="">Select a ticket</option>
                    {tickets.map(t => (
                      <option key={t.id} value={t.id}>{t.name} — ${t.price}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-semibold">Amount</label>
                  <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                    <div className="p-2 rounded-xl bg-white/10 ring-1 ring-white/10"><DollarSign className="w-5 h-5 text-white/70" /></div>
                    <Input placeholder="$1" value={donationAmountInput} onChange={(e)=>setDonationAmountInput(e.target.value)} className="bg-transparent border-none p-0 h-auto focus:ring-0 text-base w-full placeholder:text-white/30" />
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3">
                  <Button
                    className={`px-6 ${(!donation.name || !donationAmountInput || !donationTicketId) ? 'opacity-40 pointer-events-none' : ''}`}
                    disabled={!donation.name || !donationAmountInput || !donationTicketId}
                    onClick={() => {
                      const amt = Number(String(donationAmountInput).replace(/[^0-9.]/g, ''));
                      if (isNaN(amt) || amt <= 0 || !donationTicketId || !donation.name.trim()) return;
                      if (editingDonationId) {
                        setDonationItems(prev => prev.map(d => d.id === editingDonationId ? { ...d, name: donation.name.trim(), description: donation.description || undefined, ticketId: donationTicketId, amount: amt } : d));
                        setEditingDonationId(null);
                      } else {
                        setDonationItems(prev => [...prev, { id: crypto.randomUUID(), name: donation.name.trim(), description: donation.description || undefined, ticketId: donationTicketId, amount: amt }]);
                      }
                      setDonation({ name: '', description: '' });
                      setDonationAmountInput('');
                    }}
                  >
                    {editingDonationId ? 'Update Donation' : 'Create Donation'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Customize (Quick Add + Modules) */}
        {step === 3 && <CustomizeQuickAddBar />}

        {step === 3 && <ModulesList />}

        {/* Step Navigation Controls */}
        <div className="mt-8 flex items-center justify-between max-w-3xl mx-auto">
          <Button
            type="button"
            variant="ghost"
            className={`px-5 ${step === 1 ? 'opacity-40 pointer-events-none' : ''}`}
            onClick={() => { if (step > 1) setStep(((step - 1) as 1|2|3)); }}
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            {step === 2 ? (
              ticketSubTab === 'tickets' ? (
                <Button
                  type="button"
                  className={`px-6 ${(!ticketName || !ticketPrice || !ticketTotal) ? 'opacity-40 pointer-events-none' : ''}`}
                  disabled={!ticketName || !ticketPrice || !ticketTotal}
                  onClick={() => handleAddTicket(true)}
                >
                  {editingTicketId ? 'Update ticket' : 'Create ticket'}
                </Button>
              ) : ticketSubTab === 'addons' ? (
                <Button type="button" className="px-6" onClick={() => setTicketSubTab('donation')}>Next</Button>
              ) : (
                <Button type="button" className="px-6" onClick={() => setStep(3)}>Next</Button>
              )
            ) : step < 3 ? (
              <Button
                type="button"
                className={`px-6 ${step === 1 && !isStep1Valid ? 'opacity-40 pointer-events-none' : ''}`}
                disabled={step === 1 && !isStep1Valid}
                onClick={() => {
                  if (step === 1 && !isStep1Valid) return;
                  if (step === 1) {
                    if (!ticketNumber) {
                      const id = generateTicketNumber();
                      setTicketNumber(id);
                    }
                  }
                  if (step < 3) setStep(((step + 1) as 1|2|3));
                }}
              >
                Next
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => {
                  let id = ticketNumber;
                  if (!id) {
                    id = generateTicketNumber();
                    setTicketNumber(id);
                  }
                  try {
                    const snapshot = { event, tickets, addons, donation, donations };
                    localStorage.setItem(`event:${id}`, JSON.stringify(snapshot));
                  } catch {}
                  navigate(`/${id}`);
                }}
                className="px-6"
              >
                Preview
              </Button>
            )}
          </div>
        </div>

        {/* Floating Background Edit */}
        <BackgroundEditor onChange={handleBackgroundImageChange} />

        {/* Go Live Button */}
        <GoLiveButton onClick={handleGoLive} />

      </div>

      {/* Dialogs */}
      <Dialog open={showFlyerUpload} onOpenChange={setShowFlyerUpload}>
        <DialogContent className="bg-[#09090b] border-white/10 text-white sm:rounded-3xl">
          <DialogHeader>
            <DialogTitle>Update Flyer Image</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <label className="block w-full aspect-video border-2 border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-white/40 hover:bg-white/5 transition-all">
              <div className="p-4 rounded-full bg-white/5 mb-3">
                <Camera className="w-8 h-8 text-white/60" />
              </div>
              <p className="text-sm text-white/60 font-medium">Click to upload new flyer</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFlyerImageChange}
                className="hidden"
              />
            </label>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirm Delete Ticket */}
      <Dialog open={!!confirmDeleteTicketId} onOpenChange={(open) => { if (!open) setConfirmDeleteTicketId(null); }}>
        <DialogContent className="bg-[#09090b] border-white/10 text-white sm:rounded-3xl">
          <DialogHeader>
            <DialogTitle>Delete ticket?</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <p className="text-white/70">This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setConfirmDeleteTicketId(null)}>Cancel</Button>
              <Button
                className="bg-red-500/80 hover:bg-red-500"
                onClick={() => {
                  if (confirmDeleteTicketId) {
                    removeTicketFromStore(confirmDeleteTicketId);
                    if (editingTicketId === confirmDeleteTicketId) setEditingTicketId(null);
                  }
                  setConfirmDeleteTicketId(null);
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirm Delete Add-on */}
      <Dialog open={!!confirmDeleteAddonId} onOpenChange={(open) => { if (!open) setConfirmDeleteAddonId(null); }}>
        <DialogContent className="bg-[#09090b] border-white/10 text-white sm:rounded-3xl">
          <DialogHeader>
            <DialogTitle>Delete add-on?</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <p className="text-white/70">This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setConfirmDeleteAddonId(null)}>Cancel</Button>
              <Button
                className="bg-red-500/80 hover:bg-red-500"
                onClick={() => {
                  if (confirmDeleteAddonId) {
                    removeAddonFromStore(confirmDeleteAddonId);
                    if (editingAddonId === confirmDeleteAddonId) setEditingAddonId(null);
                  }
                  setConfirmDeleteAddonId(null);
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirm Delete Donation */}
      <Dialog open={!!confirmDeleteDonationId} onOpenChange={(open) => { if (!open) setConfirmDeleteDonationId(null); }}>
        <DialogContent className="bg-[#09090b] border-white/10 text-white sm:rounded-3xl">
          <DialogHeader>
            <DialogTitle>Delete donation?</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <p className="text-white/70">This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setConfirmDeleteDonationId(null)}>Cancel</Button>
              <Button
                className="bg-red-500/80 hover:bg-red-500"
                onClick={() => {
                  if (confirmDeleteDonationId) {
                    setDonationItems(prev => prev.filter(d => d.id !== confirmDeleteDonationId));
                    if (editingDonationId === confirmDeleteDonationId) setEditingDonationId(null);
                  }
                  setConfirmDeleteDonationId(null);
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
