let pages = [
  { url: '', title: 'Home' },
  { url: 'projects/', title: 'Projects' },
  { url: 'resume/', title: 'Résumé' },
  { url: 'contact/', title: 'Contact' },
  // { url: 'meta/', title: 'Meta' },
  { url: 'https://github.com/sugar-glider27', title: 'GitHub' }
];

let nav = document.createElement('nav');
document.body.prepend(nav);

const BASE_PATH = (
  location.hostname === "localhost" || 
  location.hostname === "127.0.0.1")
    ? "/"                    // Local server
    : "/portfolio/";         // GitHub Pages repo name


// navigation links
const links = document.createElement('div');
links.className = 'nav-links';
nav.append(links);

for (let p of pages) {
  let url = p.url;
  let title = p.title;
  // create link and add it to nav
  url = !url.startsWith('http') ? BASE_PATH + url : url;
  let a = document.createElement('a');
  a.href = url;
  a.textContent = title;
  links.append(a);

  if (a.host === location.host && a.pathname === location.pathname) {
    a.classList.add('current');
    a.setAttribute('aria-current', 'page');
  }

  if (a.host !== location.host) {
   a.target = '_blank';
   a.rel = 'noopener noreferrer';
  }
}

// theme button
const themeButton = document.createElement('button');
themeButton.className = 'theme-toggle';
themeButton.type = 'button';
nav.append(themeButton);

let theme = localStorage.getItem('colorScheme');

if (theme !== 'light' && theme !== 'dark') {
  theme = window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function updateTheme() {
  document.documentElement.style.setProperty('color-scheme', theme);

  themeButton.textContent = theme === 'dark' ? '☀' : '☾';

  const label = theme === 'dark'
    ? 'Switch to light mode'
    : 'Switch to dark mode';

  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
}

themeButton.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('colorScheme', theme);
  updateTheme();
});

updateTheme();

// Contact email
const emailLink = document.querySelector('#email-link');

if (emailLink) {
  const username = 'martanycsd';
  const domain = 'gmail.com';

  emailLink.href = `mailto:${username}@${domain}`;
}


// let form = document.querySelector('form');
// form?.addEventListener('submit', function (event) {
//   event.preventDefault();

//   let url = form.action + "?";

//   let data = new FormData(form);

//   for (let [name, value] of data) {
//     console.log(name, encodeURIComponent(value));
//     url += name + "=" + encodeURIComponent(value) + "&";
//   }

//   location.href = url;
// });


// Projects page

export async function fetchJSON(url) {
  try {
    // Fetch the JSON file from the given URL
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Error fetching or parsing JSON data:', error);
    return [];
  }
}

export function renderProjects(projects, containerElement, headingLevel = 'h2') {
  if (!containerElement) {
    console.error('Invalid container');
    return;
  }
  
  containerElement.innerHTML = '';

  if (projects.length === 0) {
    containerElement.innerHTML = '<p>No projects found.</p>';
    return;
  }

  const validHead = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

  if (!validHead.includes(headingLevel)) {
    headingLevel = 'h2';
  }

  for (const proj of projects) {
    const article = document.createElement('article');
    const imageURL = new URL(proj.image, import.meta.url).href;
    
    article.innerHTML = `
      <img src="${imageURL}" alt="${proj.title}"
        class="project-image">
      <div class="project-content">
        <div class="project-meta">
          <span class="project-category">${proj.category ?? ''}</span>
          <span class="project-year">${proj.year}</span>
        </div>

        <${headingLevel}>${proj.title}</${headingLevel}>
        <p class="project-description">${proj.description}</p>

        ${proj.tags?.length ? `
          <div class="project-tags">
            ${proj.tags.map(tag => `
              <span class="project-tag">${tag}</span>
            `).join('')}
          </div>
        ` : ''}

        ${proj.url ? `
          <a href="${proj.url}" class="project-link">
            View project →
          </a>
        ` : ''}
      </div>
    `;

    containerElement.appendChild(article);
  }
}



// API stuff

// export async function fetchGitHubData(username) {
//   return fetchJSON(`https://api.github.com/users/${username}`);
// }