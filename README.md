# Ethan Wong | Portfolio

Personal portfolio site for Ethan Wong, a Master of Data Science graduate of UC Irvine.

Live site: https://txchnothunder.github.io

The site collects my resume, projects, and the posters and slides from my research and coursework, with plain-language summaries so anyone can follow the work.

## Built with

Plain HTML, CSS, and JavaScript with no build step. It is hosted on GitHub Pages and follows the visitor's light or dark mode setting.

## Structure

- `index.html` is the page layout
- `style.css` holds the styling
- `script.js` builds the page from the data files
- `data/resume.js` holds the intro, experience, education, and skills
- `data/projects.js` holds the projects and the files attached to each
- `assets/` holds the photo, resume PDF, and project files

## Adding slides, docs, posters and other materials

Open `data/projects.js`. Every project has an `items` list, and every item becomes a button under that project, in the order written (keep the newest first). To add one, paste a line like this into the list:

    { label: "Poster", url: "PASTE THE LINK OR FILE PATH HERE" }

The url can be:

- a Google Slides link, which shows the slides on the page
- a Google Docs link, which shows the document on the page
- a Google Drive PDF or image link, which shows it on the page
- a file in `assets/`, such as `assets/hippocampal-capstone/poster.pdf`
- any other web link, which opens in a new tab

Set Google files to "Anyone with the link can view" first, or visitors will see a sign-in screen. An item with `url: ""` shows as a greyed out "coming soon" button, so you can list the name now and add the link later.

To add a whole new project, copy one of the blocks in `PROJECTS`, change the title, dates, summary and tags, and list its items. Put the resume PDF at `assets/resume.pdf` and the profile photo at `assets/photo.jpg`; replacing a file with the same name updates the site.
