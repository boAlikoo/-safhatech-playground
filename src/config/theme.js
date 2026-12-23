// Colour and font tokens. Key names come from the Business Website master and become
// CSS variables (--gym-<key>) in src/main.jsx. `red` is the master's accent slot.
export const theme = {
  carbon: '#11152A',     // deep navy: page background and dark sections
  graphite: '#1B2142',   // lifted navy: panels on dark sections
  canvas: '#F5F3FF',     // soft lilac white: light sections
  red: '#FF7138',        // vivid orange: main accent and call-to-action buttons
  'red-dark': '#E2551C', // orange hover
  white: '#FFFFFF',
  muted: '#B9BEDA',      // secondary text on navy
  'ink-muted': '#4B5072',// secondary text on light sections
  line: '#2C3360',       // rules on navy
  'paper-line': '#DCD8F2',// rules on light sections
  green: '#34D399',      // open-now dot
  blue: '#345CFF',       // electric blue
  purple: '#7548D8',     // purple
  display: '"Unbounded", "Arial Black", sans-serif',
  body: '"DM Sans", system-ui, sans-serif',
};
