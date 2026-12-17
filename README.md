# People in Space

[View live site](https://keoramets.github.io/People-In-Space/) · [Portfolio](https://keoramets.github.io/julius-portfolio-website/)

A JavaScript demo that joins a spacecraft roster with biographical summaries from Wikipedia.

[![People in Space homepage](https://raw.githubusercontent.com/keoramets/julius-portfolio-website/bf85e342d9e8867324977ae8ba4236f391b25b3c/docs/previews/People-In-Space.jpg)](https://keoramets.github.io/People-In-Space/)

## Try it

Select **View People** to request the crew list. The roster endpoint uses HTTP, which browsers can block on GitHub Pages. If the request fails, the page shows an error.

## Implementation

[js/app.js](js/app.js) uses async functions to fetch the crew list, requests profiles in parallel with Promise.all and renders each person’s spacecraft and biography. The external services must be available.

## Run locally

From the repository root, run `python -m http.server 8000` with Python 3 and open [localhost:8000](http://localhost:8000/).
