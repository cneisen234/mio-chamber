const LOOKS = {
  home: 'glow-sky glow-top size-[600px] opacity-20',
  homeLow: 'glow-green glow-bottom size-[460px] opacity-20',
  pageSky: 'glow-sky glow-top size-[480px] opacity-20',
  pageGreen: 'glow-green glow-top size-[480px] opacity-20',
  banner: 'glow-green glow-corner size-[500px] opacity-20',
  volunteer: 'glow-green glow-corner size-[520px] opacity-20',
  volunteerLow: 'glow-sky glow-bottom size-[400px] opacity-15',
  menu: 'glow-green glow-corner size-[500px] opacity-25',
  menuLow: 'glow-sky glow-corner-low size-[420px] opacity-20',
  footer: 'glow-green glow-corner size-[500px] opacity-15',
  footerLow: 'glow-sky glow-corner-low size-[420px] opacity-10',
};

/** A soft light in the corner of a section. */
export default function Glow({ look }: { look: keyof typeof LOOKS }) {
  return <div className={`glow ${LOOKS[look]}`} />;
}
