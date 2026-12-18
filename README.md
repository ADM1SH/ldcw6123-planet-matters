# Planet Matters: Building a Sustainable Future

This repository holds the LDCW6123 Assignment 1 website of Group 4. The website is "IklimKita: Know your climate risk. Act together."

- Theme: Planet Matters: Building a Sustainable Future
- Course: LDCW6123 Fundamentals of Digital Competence for Programmers
- Due date: 18/12/2026
- Live site (after GitHub Pages is on): https://adm1sh.github.io/ldcw6123-planet-matters/

## Files

| Path | Purpose |
| :--- | :--- |
| `index.html` | The full report on one page: 8 stages, team, references. |
| `css/style.css` | All styles. Light and dark themes use the tokens at the top of the file. |
| `js/main.js` | Theme toggle, mobile menu, section highlight and the Campus Challenge. |
| `404.html` | The "page not found" page for GitHub Pages. |
| `favicon.svg`, `og.png` | The tab icon and the share image. |
| `screenshots/` | The Whiteboard screenshots. |
| `img/team/` | The team photos (`m1.jpg` to `m6.jpg`). |
| `.nojekyll` | Stops the Jekyll build on GitHub Pages. |

The site has no build step and no dependencies.

## Preview on your computer

Open a terminal in the repository folder. Then run this command:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://localhost:8765/ in your browser.

## Open TODO items

Each open item shows a `TODO` badge on the page. To find all of them, run this command:

```bash
grep -n "TODO" index.html
```

### Team photos

1. Use a square photo of each member. A size of 512 x 512 px is sufficient.
2. Save the photos as `img/team/m1.jpg` to `img/team/m6.jpg`. Use lowercase names.
3. In `index.html`, find the `photo-slot` element of the member.
4. Replace the full `<div class="photo-slot" ...>...</div>` element with this element:

```html
<img class="member-photo" src="img/team/m1.jpg" alt="Adam Bin Anwar" width="128" height="128" loading="lazy">
```

5. Change the file name and the `alt` text for each member.

### Student IDs

Find the Student ID line of the member. Replace `<span class="todo">TODO</span>` with the ID in this format:

```html
<span class="id">1221301330</span>
```

### Individual contributions

Each member writes their own text of 100 to 150 words. Replace the full `<p class="todo-block">...</p>` element with a normal `<p>` element.

### Roles of M4, M5 and M6

The roles of Alsaiad Nabil, Ryan Adri and Ahmed Wisam are not final. When the group agrees, replace the `TODO` badge in the Role line.

### Scoring matrix (Stage 6)

Replace each `<span class="todo">TODO</span>` in the matrix with a score from 1 to 5. The last column is the total out of 20. When all members agree on the scores, remove the `TODO` badge from the table caption.

### Close-up Whiteboard screenshots (Stage 8)

1. Save each stage screenshot as `screenshots/wb-stage-1.png` to `screenshots/wb-stage-8.png`.
2. In `index.html`, find the `<ul class="shots">` list.
3. Replace the content of each `<li>` element with a linked image:

```html
<a href="screenshots/wb-stage-1.png"><img src="screenshots/wb-stage-1.png" alt="Whiteboard Stage 1 close-up" loading="lazy"></a>
```

### QR poster print cost (Stage 6 feasibility)

Replace the `TODO` badge with the real print quote in RM.

## Rules for edits

- Do not use em dashes in any text.
- Outside the APA reference list, write dates as DD/MM/YYYY. The reference list keeps the APA 7th edition date format.
- Write money in RM, for example RM933.4 million.
- Do not add inline `style` attributes or inline scripts. The Content Security Policy blocks them.
- Link each new fact to an entry in the References section.

## Content Security Policy

The `<head>` of `index.html` and `404.html` holds a Content Security Policy in a `<meta>` tag. The policy allows only one inline script: the theme script in the `<head>`. The policy identifies that script by its SHA-256 hash.

If you change the theme script, update the hash in both files. To get the new hash, run this command in the repository folder:

```bash
python3 -c "import re,hashlib,base64;s=re.search(r'<script>(.*?)</script>',open('index.html').read(),re.S).group(1);print('sha256-'+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode())"
```

## Publish with GitHub Pages

The repository must be public for GitHub Pages on a free account.

1. On GitHub, open Settings, then Pages.
2. Under "Build and deployment", set Source to "Deploy from a branch".
3. Set the branch to `main` and the folder to `/ (root)`. Then select Save.
4. Wait for the deployment to complete. Then open the live site URL.
5. Open the live site in a private browser window. Make sure that the page, the images and the 404 page load.

## Disclaimer

LDCW6123 | Group 4 | Student project. Not an official service. For official warnings, use MetMalaysia and JPS Public Infobanjir.
