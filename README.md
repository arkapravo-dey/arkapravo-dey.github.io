# My Academic Website

Static site (HTML/CSS/JS), no build step needed. Works directly on GitHub Pages.

## Customise
- Name, email and social links: edit the HTML files directly:
  - `index.html` (about, news, selected publications)
  - `blog/`, `publications/`, `projects/`, `cv/`, `teaching/` (each has an `index.html`)
- Replace `assets/img/prof_pic.svg` with your photo (update the `src` in `index.html`, e.g. `prof_pic.jpg`).
- Replace `assets/pdf/cv.pdf` with your real CV.
- Colours: edit the variables at the top of `assets/css/style.css`.

## Preview locally
    python3 -m http.server 8000
then open http://localhost:8000
