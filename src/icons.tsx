import icon from '../site/icon.svg'

const paths = {
  next: 'M9 5l7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  close: 'M5 5l14 14M5 19 19 5',
  settings:
    'M3 7h4m4 0h10M3 17h10m4 0h4 M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  pause: 'M8 5v14m8-14v14',
  play: 'M6 4l13 8-13 8Z',
  check: 'M4 13l5 5L20 6',
  checkFile: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Zm0 0v6h6M8 14l3 3 5-5',
  export: 'M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M12 15V3M7 8l5-5 5 5',
  compare: 'M4 5h7v14H4z M15 5h5v14h-5z',
  link: 'M10 13a4.5 4.5 0 0 0 6 .3l4-4a4.5 4.5 0 0 0-6-6l-2 2 M14 11a4.5 4.5 0 0 0-6-.3l-4 4a4.5 4.5 0 0 0 6 6l2-2',
  download: 'M12 3v12M7 10l5 5 5-5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4',
  image:
    'M4 3.5h16a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1ZM3 17l6-6 6 6 3-3 3 3M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
  copy: 'M9 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM16 5V3H3v13h1',
  external: 'M8 16 20 4M10 4h10v10M6 5H4v15h15v-2',
  shield: 'M12 2a21 21 0 0 0 9 4c0 9-3 12-9 16C6 19 3 16 3 6a21 21 0 0 0 9-4Zm-4 9 3 3 5-5',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  swap: 'M3 8h17l-4-4M21 16H4l4 4',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
  history: 'M3 5v5h5M3.3 10a9 9 0 1 1 2.1 8M12 7v5l4 2',
  code: 'M8 5 2 12l6 7m8-14 6 7-6 7m-2-16-4 18',
  pen: 'M4 16 16 4a2.8 2.8 0 0 1 4 4L8 20l-5 1Zm10-10 4 4',
  refresh: 'M4 11a8 8 0 1 1 1 5M4 4v7h7',
}
export type IconName = keyof typeof paths
export function Icon({ name, size = 17 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}
export function Mark() {
  return <span class="mark" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon }} />
}
export function Brand() {
  return (
    <span class="brand">
      <Mark />
      RenderSlip
    </span>
  )
}
