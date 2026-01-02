import type { TicketItem, AddonItem, DonationConfig, EventData } from './type';

export const createEventInitialEvent: EventData = {
  name: '',
  creatorName: 'Sandip Das',
  dateTime: '',
  location: '',
  description: '',
  flyerImage: 'https://images.unsplash.com/photo-1669670617524-5f08060c8dcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwcGFydHklMjBldmVudHxlbnwxfHx8fDE3NjcxMDIyNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  backgroundImage: '',
  modules: []
};

export const createEventInitialDonation: DonationConfig = {
  name: '',
  description: '',
  amounts: [10]
};

export const createEventService = {
  addTicket(list: TicketItem[], t: Omit<TicketItem, 'id'>): { list: TicketItem[]; created: TicketItem } {
    const created: TicketItem = { id: crypto.randomUUID(), ...t };
    return { list: [...list, created], created };
  },
  updateTicket(list: TicketItem[], id: string, patch: Partial<Omit<TicketItem, 'id'>>): TicketItem[] {
    return list.map(it => (it.id === id ? { ...it, ...patch } : it));
  },
  removeTicket(list: TicketItem[], id: string): TicketItem[] {
    return list.filter(it => it.id !== id);
  },

  addAddon(list: AddonItem[], a: Omit<AddonItem, 'id'>): { list: AddonItem[]; created: AddonItem } {
    const created: AddonItem = { id: crypto.randomUUID(), ...a };
    return { list: [...list, created], created };
  },
  updateAddon(list: AddonItem[], id: string, patch: Partial<Omit<AddonItem, 'id'>>): AddonItem[] {
    return list.map(it => (it.id === id ? { ...it, ...patch } : it));
  },
  removeAddon(list: AddonItem[], id: string): AddonItem[] {
    return list.filter(it => it.id !== id);
  },
};
