type IconName = 'arrow' | 'back' | 'pause' | 'play' | 'move' | 'reset' | 'plus' | 'minus' | 'close' | 'code';
const paths: Record<IconName, string> = {
  arrow: 'M7 17 17 7M7 7h10v10',
  back: 'm14 6-6 6 6 6M8 12h12',
  pause: 'M8 5v14M16 5v14',
  play: 'm8 5 11 7-11 7Z',
  move: 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
  reset: 'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'm6 6 12 12M6 18 18 6',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',
};
export default function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
