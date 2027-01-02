declare module 'virtual:news-days-*' {
  type LocalizedNewsDay = import('./filter').LocalizedNewsDay;

  const days: LocalizedNewsDay[];
  export default days;
}
