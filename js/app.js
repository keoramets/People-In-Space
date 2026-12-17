// Crew roster served over HTTPS (Open Notify is HTTP-only, so GitHub Pages blocks it)
const astrosUrl = 'https://corquaid.github.io/international-space-station-APIs/JSON/people-in-space.json';
const wikiUrl = 'https://en.wikipedia.org/api/rest_v1/page/summary/';
const header = document.querySelector('header');
const peopleList = document.getElementById('people');
const btn = document.querySelector('button');

// Handle all fetch requests
async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${url}`);
  }
  return response.json();
}

// Escape text from the APIs before it goes into innerHTML
function escapeHTML(text = '') {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Use the exact Wikipedia article from the roster, so astronauts who share a
// name with someone else (e.g. Luke Delaney, Wu Yi) get the right page
function getWikiTitle(person) {
  const match = person.url && person.url.match(/\/wiki\/(.+)$/);
  return match ? decodeURIComponent(match[1]) : person.name;
}

async function getPeopleInSpace(url) {
  const peopleJSON = await getJSON(url);

  // One missing Wikipedia page shouldn't stop everyone else from showing
  const profiles = peopleJSON.people.map(async (person) => {
    let profile = {};
    try {
      profile = await getJSON(wikiUrl + encodeURIComponent(getWikiTitle(person)));
    } catch (error) {
      console.warn(`No Wikipedia summary for ${person.name}`, error);
    }
    return { person, profile };
  });

  return {
    number: peopleJSON.number,
    people: await Promise.all(profiles),
  };
}

function generateHTML(data) {
  header.innerHTML = `
    <h1>People Currently in Space</h1>
    <h2>${escapeHTML(data.number)}</h2>
  `;

  data.people.forEach(({ person, profile }) => {
    const wiki = profile.type === 'standard' ? profile : {};
    const image = (wiki.thumbnail && wiki.thumbnail.source) || person.image;
    const role = [person.position, person.agency].filter(Boolean).join(' · ');
    const link = (wiki.content_urls && wiki.content_urls.desktop.page) || person.url;

    const section = document.createElement('section');
    section.innerHTML = `
      <span>Spacecraft: ${escapeHTML(person.spacecraft)}</span>
      ${image ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(person.name)}" loading="lazy">` : ''}
      <h3>${escapeHTML(person.name)}</h3>
      ${role ? `<p class="role">${escapeHTML(role)}</p>` : ''}
      ${wiki.description ? `<p>${escapeHTML(wiki.description)}</p>` : ''}
      ${wiki.extract ? `<p>${escapeHTML(wiki.extract)}</p>` : ''}
      ${link ? `<a href="${escapeHTML(link)}" target="_blank" rel="noopener">Read more on Wikipedia</a>` : ''}
    `;
    peopleList.appendChild(section);
  });
}

btn.addEventListener('click', () => {
  btn.textContent = 'Loading...';
  btn.disabled = true;
  peopleList.innerHTML = '';

  getPeopleInSpace(astrosUrl)
    .then(generateHTML)
    .catch((error) => {
      peopleList.innerHTML = '<h3>Something went wrong! Please try again.</h3>';
      btn.textContent = 'Try Again';
      btn.disabled = false;
      console.error(error);
    });
});
