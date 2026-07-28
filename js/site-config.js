// Bu üç değeri değiştirerek sitedeki temel bilgileri güncelleyebilirsiniz.
export const siteConfig = {
  bride: 'Zekiye',
  groom: 'Barkın',
  date: '14 Ağustos 2026',
};

document.querySelectorAll('[data-config]').forEach((element) => {
  const value = siteConfig[element.dataset.config];
  if (value) element.textContent = value;
});
