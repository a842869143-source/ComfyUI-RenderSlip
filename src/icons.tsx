import icon from '../site/icon.svg'

const paths = {
  expand: 'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
  groups:
    'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m5 0h7M9 3l2 3-2 3-2-3 2-3Zm6 6 2 3-2 3-2-3 2-3ZM11.5 15l2.5 3-2.5 3L9 18l2.5-3Z',
  report: 'M5 3h10l4 4v14H5zM14 3v5h5M8 17v-2m4 2v-6m4 6v-4',
  spark: 'M2 16h4l3-10 4 14 3-9 2 5h4',
  pin: 'm15 3 6 6-3 1-4 5v4l-9-9h4l5-4 1-3ZM9 15l-6 6',
  chart: 'M3 19.5h18M6 15.5v-5m6 5v-12m6 12V7',
  list: 'M9 6h12M9 12h12M9 18h12M4 6h.1M4 12h.1M4 18h.1',
  timer: 'M9 2h6m-3 0v3m7 2 1.5-1.5M12 9v4l3 2m5-2a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z',
  search: 'M17 10.3a6.7 6.7 0 1 1-13.4 0 6.7 6.7 0 1 1 13.4 0ZM15.1 15.1l5.3 5.3',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.3 1.3m11.4 11.4L19 19M5 19l1.3-1.3M18 6l1-1M16.4 12a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 1 1 8.8 0Z',
  moon: 'M20.7 14.3A9 9 0 0 1 9.7 3.4a9 9 0 1 0 11 10.9Z',
  folder: 'M3 7v-2a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z M3 10h18',
  info: 'M12 11v5m0-9v.25M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z',
  enter: 'M20 5v11H4m5-5-5 5 5 5',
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
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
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
