import { createEventService, createEventInitialDonation, createEventInitialEvent } from './service';
import type { CreateEventSlice, Step, TicketSubTab, EventData, TicketItem, AddonItem, DonationConfig, DonationItem } from './type';

export const createEventInitialState: CreateEventSlice = {
  step: 1,
  ticketSubTab: 'tickets',
  event: createEventInitialEvent,
  tickets: [],
  addons: [],
  donation: createEventInitialDonation,
  ticketNumber: '',
  donations: [],

  setStep: () => {},
  setTicketSubTab: () => {},
  setEventField: () => {},
  setTicketNumber: () => {},
  addTicket: () => ({ id: '', name: '', price: 0, total: 0 }),
  updateTicket: () => {},
  removeTicket: () => {},
  addAddon: () => ({ id: '', name: '', price: 0, quantity: 0, ticketId: '' }),
  updateAddon: () => {},
  removeAddon: () => {},
  setDonation: () => {},
  addDonation: () => ({ id: '', name: '', amount: 0, ticketId: '' }),
  updateDonation: () => {},
  removeDonation: () => {},
  reset: () => {},
};

export const createEventSlice = (
  set: (fn: (state: CreateEventSlice) => Partial<CreateEventSlice>) => void,
  get: () => CreateEventSlice
) => ({
  ...createEventInitialState,
  setStep: (s: Step) => set(() => ({ step: s })),
  setTicketSubTab: (tab: TicketSubTab) => set(() => ({ ticketSubTab: tab })),
  setEventField: <K extends keyof EventData>(key: K, value: EventData[K]) => set((state) => ({ event: { ...state.event, [key]: value } as EventData })),
  setTicketNumber: (id: string) => set(() => ({ ticketNumber: id })),
  addTicket: (t: Omit<TicketItem, 'id'>) => {
    const { list, created } = createEventService.addTicket(get().tickets, t);
    set(() => ({ tickets: list }));
    return created;
  },
  updateTicket: (id: string, patch: Partial<Omit<TicketItem, 'id'>>) => set((state) => ({ tickets: createEventService.updateTicket(state.tickets, id, patch) })),
  removeTicket: (id: string) => set((state) => ({ tickets: createEventService.removeTicket(state.tickets, id) })),
  addAddon: (a: Omit<AddonItem, 'id'>) => {
    const { list, created } = createEventService.addAddon(get().addons, a);
    set(() => ({ addons: list }));
    return created;
  },
  updateAddon: (id: string, patch: Partial<Omit<AddonItem, 'id'>>) => set((state) => ({ addons: createEventService.updateAddon(state.addons, id, patch) })),
  removeAddon: (id: string) => set((state) => ({ addons: createEventService.removeAddon(state.addons, id) })),
  setDonation: (patch: Partial<DonationConfig>) => set((state) => ({ donation: { ...state.donation, ...patch } })),
  addDonation: (d: Omit<DonationItem, 'id'>) => {
    const created: DonationItem = { id: crypto.randomUUID(), ...d };
    set((state) => ({ donations: [...state.donations, created] }));
    return created;
  },
  updateDonation: (id: string, patch: Partial<Omit<DonationItem, 'id'>>) => set((state) => ({ donations: state.donations.map(it => (it.id === id ? { ...it, ...patch } : it)) })),
  removeDonation: (id: string) => set((state) => ({ donations: state.donations.filter(it => it.id !== id) })),
  reset: () => set(() => ({ ...createEventInitialState })),
});
