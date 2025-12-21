export const NETFLIX_LOGO = "https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-08-26/consent/87b6a5c0-0104-4e96-a291-092c11350111/0198e689-25fa-7d64-bb49-0f7e75f898d2/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png";

export const NETFLIX_BG = "https://assets.nflxext.com/ffe/siteui/vlv3/5bbd5406-7b54-42cd-845d-2d5ec7380bff/web/IN-en-20251103-TRIFECTA-perspective_a5e70090-74e0-4244-b0ce-28aae6b063e3_medium.jpg";

export const PHOTO_URL = "https://i0.wp.com/picjumbo.com/wp-content/uploads/tiger-eyes-looking-from-the-bushes-free-image.jpeg?h=800&quality=80";

export const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer ' + import.meta.env.VITE_TMDB_KEY
  }
};

export const IMG_CDN_URL = "https://image.tmdb.org/t/p/w500";

export const SUPPORTED_LANG = [
  { identifier: "en", name: "English" }, 
  { identifier: "hindi", name: "Hindi" },
  { identifier: "spanish", name: "Spanish" }
]

export const GROQAI_KEY = import.meta.env.VITE_GROQAI_KEY;