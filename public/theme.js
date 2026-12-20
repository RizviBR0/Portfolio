// Run before the stylesheet paints, including on direct project links.
(() => {
  let theme
  try {
    theme = localStorage.getItem('portfolio-theme')
  } catch { /* Private browsing may block storage. */ }
  if (theme !== 'light' && theme !== 'dark') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#171619' : '#f4efee'
})()
