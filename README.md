# People in Space

[View live site](https://keoramets.github.io/People-In-Space/) · [Portfolio](https://keoramets.github.io/julius-portfolio-website/)

A JavaScript demo that joins a spacecraft roster with biographical summaries from Wikipedia.

[![People in Space homepage](https://raw.githubusercontent.com/keoramets/julius-portfolio-website/main/docs/previews/People-In-Space.jpg)](https://keoramets.github.io/People-In-Space/)

## Try it

Select **View People** to request the crew list. If the request fails, the page shows an error and a **Try Again** button.

## Data sources

- **Crew roster:** [International Space Station APIs](https://github.com/corquaid/international-space-station-APIs) people-in-space JSON, served over HTTPS and updated after each launch and landing. It replaced Open Notify (`api.open-notify.org`), which only serves HTTP, so browsers block it on the HTTPS GitHub Pages site.
- **Biographies and photos:** the [Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/) page summary endpoint.

## Implementation

[js/app.js](js/app.js) uses async functions to fetch the crew list, requests each person’s Wikipedia summary in parallel with Promise.all and renders their spacecraft, role, photo and biography. Profiles are looked up by each person’s exact Wikipedia article rather than their name, so astronauts who share a name with someone else get the right page. If one profile can’t be loaded, that person still appears with the roster details.

## Run locally

From the repository root, run `python -m http.server 8000` with Python 3 and open [localhost:8000](http://localhost:8000/).
