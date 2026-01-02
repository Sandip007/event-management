import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { CreateEventSlice } from './createEvent';
import { createEventSlice } from './createEvent';
import type { LayoutSlice } from './layout';
import { layoutSlice } from './layout';

export type AppStore = CreateEventSlice & LayoutSlice;

export const useAppStore = create<AppStore>()(
  devtools(
    (set, get) => ({
      // compose slices here
      ...createEventSlice(
        (fn) => set((state) => ({ ...(fn(state as AppStore) as Partial<AppStore>) })),
        () => get() as AppStore
      ),
      ...layoutSlice(
        (fn) => set((state) => ({ ...(fn(state as AppStore) as Partial<AppStore>) })),
        () => get() as AppStore
      ),
    }),
    { name: 'app-store' }
  )
);
