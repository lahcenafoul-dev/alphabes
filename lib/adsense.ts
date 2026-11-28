// Google AdSense for alphabes.com. The site is for young children, so every
// ad request is tagged for child treatment with Google's Tag for age
// treatment (TFAT), which replaces the deprecated TFCD/TFUA tags:
// https://support.google.com/adsense/answer/3248194 (AdSense ad code)
// https://support.google.com/adsense/answer/17042704 (TFAT)
// 1 = child, 2 = teen, 0 = no specific treatment.
export const ADSENSE_CLIENT = "ca-pub-9542065245953914";
export const AGE_TREATMENT_CHILD = "1";
export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

// Ad-unit slot IDs from AdSense → Ads → By ad unit. `learning` is shown on the
// letter, number, worksheet-list, phonics (English skill pages only),
// preschool, kindergarten and activities pages; `reading` on the story list
// and the parent articles (blog). A unit whose slot isn't a real numeric ID
// renders nothing, so a placeholder can never send a broken ad request.
export const AD_SLOTS = {
  learning: "7307290043",
  reading: "4681126704",
} as const;

export function isRealSlot(slot: string): boolean {
  return /^\d{6,}$/.test(slot);
}
