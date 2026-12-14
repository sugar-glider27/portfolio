function $$(selector, context = document) {
  return Array.from(context.querySelectorAll(selector));
}

// let navLinks = $$("nav a");

// let currentLink = navLinks.find(
//   (a) => a.host === location.host && a.pathname === location.pathname,
// );

// currentLink?.classList.add('current');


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
  // nav.insertAdjacentHTML('beforeend', `<a href="${url}">${title}</a>`);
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

// document.body.insertAdjacentHTML(
//   'afterbegin',
//   `
// 	<label class="color-scheme">
// 		Theme:
// 		<select>
// 			<option value="light dark">Auto🌓</option>
//       <option value="light">Light🌕</option>
//       <option value="dark">Dark🌑</option>
// 		</select>
// 	</label>`,
// );

// let select = document.querySelector('select');

// if ("colorScheme" in localStorage) {
//   document.documentElement.style.setProperty('color-scheme', localStorage.colorScheme);
//   select.value = localStorage.colorScheme;
// }

// select.addEventListener('input', function (event) {
//   console.log('color scheme changed to', event.target.value);

//   document.documentElement.style.setProperty('color-scheme', event.target.value);

//   localStorage.colorScheme = event.target.value;
// });

function updateTheme() {
  document.documentElement.style.setProperty('color-scheme', theme);

  themeButton.textContent = theme === 'dark' ? '☀' : '☾';
  themeButton.setAttribute(
    'aria-label',
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  );
  themeButton.title = theme === 'dark'
    ? 'Switch to light mode'
    : 'Switch to dark mode';
}

themeButton.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('colorScheme', theme);
  updateTheme();
});

updateTheme();


let form = document.querySelector('form');
form?.addEventListener('submit', function (event) {
  event.preventDefault();

  let url = form.action + "?";

  let data = new FormData(form);

  for (let [name, value] of data) {
    console.log(name, encodeURIComponent(value));
    url += name + "=" + encodeURIComponent(value) + "&";
  }

  location.href = url;
});


// Projects page (lab04)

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
      <${headingLevel}>${proj.title}</${headingLevel}>
      <p class="project-year">${proj.year}</p>
      <img src="${imageURL}" alt="${proj.title}">
      <p>${proj.description}</p>
      ${proj.url ? `<p><a href="${proj.url}">View project →</a></p>` : ''}
    `;

    containerElement.appendChild(article);
  }
}



// API stuff

export async function fetchGitHubData(username) {
  return fetchJSON(`https://api.github.com/users/${username}`);
}