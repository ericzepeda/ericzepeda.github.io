# Field Notes

A small digital garden built with Jekyll, CSS, and browser JavaScript. GitHub Pages can build the site directly from the repository. Readers receive regular HTML, and the slider loads JavaScript only on the Projects page.

## Make it yours

- Change the name and description in `_config.yml`.
- Edit `about/index.md` and the opening lines in `index.html`.
- Replace or remove the sample essay and demo as you add your own material.

## Publish an essay

1. In the repository, choose **Add file → Create new file**.
2. Name it `_posts/YYYY-MM-DD-your-title.md`, using the publication date and a short URL-friendly slug.
3. Paste this header and start writing Markdown below it.

```markdown
---
title: "The title readers see"
description: "One sentence for the Writing index."
stage: "Working note"
---

Your opening paragraph.

## A section heading
```

4. Commit to the publishing branch. Jekyll adds the entry to Writing and to the three most recent entries on the home page. Keep private material off the public repository. A future-dated post may be omitted by the build until its date is current and the site is rebuilt.

## Add a browser demo

For a small widget, add the HTML to `projects/index.html` and load its plain JavaScript from `assets/`. For a standalone demo, place its HTML, CSS, and JS in a new directory under `projects/`, use relative URLs for its assets, and link to it from the Projects page. See the reading measure for an inline example.

## Publish with GitHub Pages

Put these files at the root of a public GitHub repository. Under **Settings → Pages**, select **Deploy from a branch**, then choose **main** and **/(root)**. Track the build under **Actions** and find the website URL under **Settings → Pages**. A repository named `USERNAME.github.io` uses the account's root Pages address.

For local previews, use Jekyll with the GitHub Pages gem. If it is installed, run `jekyll serve` in the site directory and open the URL it prints.
