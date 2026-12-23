// Public app release checked against the live build, its guides and preset selector.
export const appVersion = "7.25.0";
export const presets = [
  { name: "Turbo", duration: "1 h 33", minutes: 6, chips: 10000 },
  { name: "Standard", duration: "3 h 18", minutes: 12, chips: 20000 },
  { name: "Deep Stack", duration: "7 h 20", minutes: 20, chips: 40000 },
] as const;
