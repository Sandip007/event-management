import type { LayoutSlice } from './types';
import { layoutInitialLightTheme } from './service';

export const layoutInitialState: LayoutSlice = {
  lightTheme: layoutInitialLightTheme,
  setLightTheme: () => {},
  toggleTheme: () => {},
};

export const layoutSlice = (
  set: (fn: (state: LayoutSlice) => Partial<LayoutSlice>) => void,
  get: () => LayoutSlice
) => ({
  ...layoutInitialState,
  setLightTheme: (v: boolean) => set(() => ({ lightTheme: v })),
  toggleTheme: () => set((state) => ({ lightTheme: !state.lightTheme })),
});
