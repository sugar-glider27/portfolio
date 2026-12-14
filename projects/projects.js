import { fetchJSON, renderProjects } from '../global.js';

const projects = await fetchJSON('../lib/projects.json');

const projectsContainer = document.querySelector('.projects');

renderProjects(projects, projectsContainer, 'h2');

const projectTitle = document.querySelector('.projects-title');

projectTitle.textContent = `${projects.length} Projects`;

let query = '';
let searchInput = document.querySelector('.searchBar');

searchInput.addEventListener('input', (event) => {
  query = event.target.value.toLowerCase().trim();
  let searchResults = getFilteredSearch();
  renderProjects(searchResults, projectsContainer, 'h2');
  projectTitle.textContent = `${searchResults.length} ${
    searchResults.length === 1 ? 'Project' : 'Projects'
  }`;
});


function getFilteredSearch() {
    return projects.filter((project) => {
      let values = Object.values(project).join('\n').toLowerCase();
      return values.includes(query);
  });
}