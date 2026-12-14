const language = document.querySelector('#language');
try {
  const stored = localStorage.getItem('token-language');
  const url = new URL(location.href);
  if (!url.searchParams.has('lang') && stored && stored !== language.value && [...language.options].some(option => option.value === stored)) {
    url.searchParams.set('lang', stored);
    location.replace(url);
  } else {
    localStorage.setItem('token-language', language.value);
  }
} catch {}
language.addEventListener('change', () => {
  const url = new URL(location.href);
  url.searchParams.set('lang', language.value);
  location.assign(url);
});
