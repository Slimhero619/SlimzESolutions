const paths = {
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2',
  laptop: 'M4 16V5h16v11M1 19l3-3h16l3 3v1H1z',
  monitor: 'M2 3h20v14H2zM12 17v4m-4 0h8',
  headset: 'M3 14v-2a9 9 0 0 1 18 0v6a3 3 0 0 1-3 3h-5M3 12h4v6H5a2 2 0 0 1-2-2zm18 0h-4v6h4',
  chart: 'M3 3v18h18M8 16v-5m5 5V4m5 12V8',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  diagonal: 'M5 19 19 5M6 5h13v13',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  plus: 'M4 12h16M12 4v16',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  cloud: 'M7 18.5h11a4.5 4.5 0 1 0-.2-9A6.6 6.6 0 0 0 5 10.2 4.2 4.2 0 0 0 7 18.5Z',
  automation: 'm14 2-11 12h8l-1 8 11-13h-8z',
  shield: 'M12 2c2 1.7 5.6 3.1 8 3.5v6c0 4.9-4.1 8.9-8 10.5-3.9-1.6-8-5.6-8-10.5v-6C6.4 5.1 10 3.7 12 2Zm-3.5 10 2.5 2.5 5-5',
  layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  flow: 'M2 3h8v6H2zM14 15h8v6h-8zM6 9v6a3 3 0 0 0 3 3h5M14 6h5m-2-2 2 2-2 2',
  folder: 'M2 7V5a1 1 0 0 1 1-1h6l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7Zm0 3h20',
  check: 'm4 12 5 5L20 6',
  enlarge: 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
  reset: 'M3 4v6h6M3.6 10A8.5 8.5 0 1 1 4 16',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
}

type IconName = keyof typeof paths

export default function Icon({ name, size = 20 }: { name: IconName, size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
