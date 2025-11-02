// Demo data for jobs and users
const featuredJobs = [
  { id: 1, title: "Frontend Developer", company: "Techify", location: "Remote", desc: "React.js, CSS, UX." },
  { id: 2, title: "Backend Engineer", company: "DataX", location: "Mumbai", desc: "Node.js, MongoDB." }
];
const jobs = [...featuredJobs,
  { id: 3, title: "Designer", company: "StudioPro", location: "Bangalore", desc: "Figma, UI/UX." }
];

window.onload = function() {
  showFeaturedJobs();
  showJobs();
  document.getElementById('searchBar').addEventListener('input', searchJobs);
  document.getElementById('application-form').addEventListener('submit', applyForJob);
  document.getElementById('post-job-form').addEventListener('submit', postJob);
  document.getElementById('profile-form').addEventListener('submit', updateProfile);
};

function showFeaturedJobs() {
  const container = document.getElementById('featured-jobs');
  container.innerHTML = "<h3>Featured Jobs:</h3>";
  featuredJobs.forEach(job => {
    container.innerHTML += `<div>
      <strong>${job.title}</strong> at ${job.company}, ${job.location}
    </div>`;
  });
}

function showJobs() {
  document.getElementById('jobs').style.display = '';
  document.getElementById('job-detail').style.display = 'none';
  document.getElementById('employer').style.display = 'none';
  document.getElementById('candidate').style.display = 'none';
  const list = document.getElementById('job-list');
  list.innerHTML = "";
  jobs.forEach(job => {
    list.innerHTML += `<div class="job-item">
      <a href="#" onclick="showJobDetail(${job.id});return false;"><strong>${job.title}</strong></a>
      <span>${job.company}, ${job.location}</span>
    </div>`;
  });
}

function searchJobs() {
  const value = document.getElementById('searchBar').value.toLowerCase();
  const list = document.getElementById('job-list');
  list.innerHTML = "";
  jobs.filter(job => job.title.toLowerCase().includes(value)).forEach(job => {
    list.innerHTML += `<div class="job-item">
      <a href="#" onclick="showJobDetail(${job.id});return false;"><strong>${job.title}</strong></a>
      <span>${job.company}, ${job.location}</span>
    </div>`;
  });
}

function showJobDetail(id) {
  const job = jobs.find(j => j.id === id);
  if (!job) return;
  document.getElementById('jobs').style.display = 'none';
  document.getElementById('job-detail').style.display = '';
  document.getElementById('employer').style.display = 'none';
  document.getElementById('candidate').style.display = 'none';
  document.getElementById('job-info').innerHTML = `
    <h2>${job.title}</h2>
    <h4>${job.company} - ${job.location}</h4>
    <p>${job.desc}</p>`;
}

function applyForJob(e) {
  e.preventDefault();
  document.getElementById('application-status').innerHTML =
    "<b>Your application has been submitted! (Email notification demo)</b>";
}

function postJob(e) {
  e.preventDefault();
  const title = e.target.title.value;
  const company = e.target.company.value;
  const location = e.target.location.value;
  const desc = e.target.desc.value;
  jobs.push({ id: jobs.length + 1, title, company, location, desc });
  document.getElementById('posted-jobs').innerHTML =
    `<div>Posted: ${title} at ${company}, ${location}</div>`;
  showJobs();
}

function updateProfile(e) {
  e.preventDefault();
  document.getElementById('my-applications').innerHTML =
    '<b>Profile updated. Applications pending...</b>';
}

// Navigation (basic - for demo)
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    document.querySelectorAll('section.container').forEach(s => s.style.display = 'none');
    const id = this.getAttribute('href').replace('#', '');
    document.getElementById(id).style.display = '';
    e.preventDefault();
    if (id === 'jobs') showJobs();
  });
});
