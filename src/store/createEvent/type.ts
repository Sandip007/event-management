import type { CustomModule } from '@/app/ModuleRenderer';

export type Step = 1 | 2 | 3;
export type TicketSubTab = 'tickets' | 'addons' | 'donation';

export interface TicketItem {
  id: string;
  name: string;
  price: number;
  total: number;
  description?: string;
}

export interface AddonItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  ticketId: string;
  description?: string;
}

export interface DonationConfig {
  name: string;
  description: string;
  amounts: number[];
}

export interface DonationItem {
  id: string;
  name: string;
  amount: number;
  ticketId: string;
  description?: string;
}

export interface EventData {
  name: string;
  creatorName: string;
  dateTime: string;
  location: string;
  description: string;
  flyerImage: string;
  backgroundImage: string;
  modules: CustomModule[];
}

export interface CreateEventState {
  step: Step;
  ticketSubTab: TicketSubTab;
  event: EventData;
  tickets: TicketItem[];
  addons: AddonItem[];
  donation: DonationConfig;
  donations: DonationItem[];
  ticketNumber: string;
}

export interface CreateEventActions {
  setStep: (s: Step) => void;
  setTicketSubTab: (tab: TicketSubTab) => void;
  setEventField: <K extends keyof EventData>(key: K, value: EventData[K]) => void;
  setTicketNumber: (id: string) => void;
  addTicket: (t: Omit<TicketItem, 'id'>) => TicketItem;
  updateTicket: (id: string, patch: Partial<Omit<TicketItem, 'id'>>) => void;
  removeTicket: (id: string) => void;
  addAddon: (a: Omit<AddonItem, 'id'>) => AddonItem;
  updateAddon: (id: string, patch: Partial<Omit<AddonItem, 'id'>>) => void;
  removeAddon: (id: string) => void;
  addDonation: (d: Omit<DonationItem, 'id'>) => DonationItem;
  updateDonation: (id: string, patch: Partial<Omit<DonationItem, 'id'>>) => void;
  removeDonation: (id: string) => void;
  setDonation: (patch: Partial<DonationConfig>) => void;
  reset: () => void;
}

export type CreateEventSlice = CreateEventState & CreateEventActions;
