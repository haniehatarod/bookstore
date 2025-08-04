import { createGlobalStyle } from "styled-components";
const GlobalStyles = createGlobalStyle`
  :root{
    //colors
    --color-sky-0:#fff;
    --color-sky-50:#f0f9ff;
    --color-sky-100:#e0f2fe;
    --color-sky-200:#bae6fd;
    --color-sky-300:#7dd3fc;
    --color-sky-400:#38bdf8;
    --color-sky-500:#0ea5e9;
    --color-sky-600:#0284c7;
    --color-sky-700:#0369a1;
    --color-sky-800:#075985;
    --color-sky-900:#0c4a6e;
    --color-sky-950:#082f49;
    //
     --color-slate-0:#fff;
    --color-slate-50:#f8fafc;
    --color-slate-100:#f1f5f9;
    --color-slate-200:#e2e8f0;
    --color-slate-300:#cbd5e1;
    --color-slate-400:#94a3b8;
    --color-slate-500:#64748b;
    --color-slate-600:#475569;
    --color-slate-700:#334155;
    --color-slate-800:#1e293b;
    --color-slate-900:#0f172a;
    --color-slate-950:#020617;
    //
        --color-red-100:#fee2e2;
        --color-red-700:#b91c1c;
        --color-red-800:#991b1b;
//
        --color-green-100:#dcfce7;
        --color-green-700:#15803d;
        --color-green-800:#166534;
    //borders
   
    //shadows
    --shadow-sm:0 0 2px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 2rem 2.8rem rgba(0, 0, 0, 0.12);
    //general
    
  --border-radius-tiny: 3px;
  --border-radius-sm: 5px;
  --border-radius-md: 7px;
  --border-radius-lg: 9px;

  /* For dark mode */
  --image-grayscale: 0;
  --image-opacity: 100%;
  }
  *,
*::before,
*::after {
  box-sizing: border-box;
  padding: 0;
  margin: 0;

  /* Creating animations for dark mode */
  transition: background-color 0.3s, border 0.3s;
}

html {
  font-size: 62.5%;
}

body {
  color: var(--color-neutral-700);
  font-family: Arial, Helvetica, sans-serif;
  transition: color 0.3s, background-color 0.3s;
  min-height: 100vh;
  line-height: 1.5;
  font-size: 1.6rem;
}

input,
button,
textarea,
select {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

*:disabled {
  cursor: not-allowed;
}

select:disabled,
input:disabled {
  background-color: var(--color-grey-200);
  color: var(--color-grey-500);
}

input:focus,
button:focus,
textarea:focus,
select:focus {
  outline: 2px solid var(--color-brand-600);
  outline-offset: -1px;
}

/* Parent selector, finally 😃 */
button:has(svg) {
  line-height: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

p,
h1,
h2,
h3,
h4,
h5,
h6 {
  overflow-wrap: break-word;
  hyphens: auto;
}

img {
  max-width: 100%;
  filter: grayscale(var(--image-grayscale)) opacity(var(--image-opacity))}

 
`;
export default GlobalStyles;
