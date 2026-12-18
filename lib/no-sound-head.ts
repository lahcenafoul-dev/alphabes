// Runs in <head> on English pages (components/LocaleDocument.tsx), before the
// first paint: with "No sound needed" on (lib/no-sound.ts), <html> gets the
// "no-sound" class, so app/globals.css hides sound-only UI and shows the
// no-sound variants straight away, with no flash. The server HTML keeps both
// (the sound text stays for search engines). Its own file, with no imports,
// so the server layout can use it; the key and class match lib/no-sound.ts
// (tests/no-sound.test.ts checks).
export const NO_SOUND_HEAD_SCRIPT =
  'try{if(localStorage.getItem("alphabes-no-sound")==="1")document.documentElement.classList.add("no-sound")}catch(e){}';
