export interface LayoutState {
  lightTheme: boolean;
}

export interface LayoutActions {
  setLightTheme: (v: boolean) => void;
  toggleTheme: () => void;
}

export type LayoutSlice = LayoutState & LayoutActions;
