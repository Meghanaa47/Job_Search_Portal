const API_KEY = '2f875b5e27mshfa217744e949288p1c5c33jsn6fce10974ecd';
const API_HOST = 'jsearch.p.rapidapi.com';

const searchBtn = document.getElementById('searchBtn');
const jobsContainer = document.getElementById('jobsContainer');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('errorMessage');

async function fetchJobs() {
    const role = document.getElementById('jobRole').value;
    const location = document.getElementById('location').value;

    if (!role) {
        alert("Please enter a job title.");
        return;
    }

    // UI Reset
    jobsContainer.innerHTML = '';
    errorMessage.classList.add('hidden');
    loader.classList.remove('hidden');

    const searchQuery = location ? `${role} in ${location}` : role;
    const url = `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(searchQuery)}&num_pages=1`;

    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': API_KEY,
            'x-rapidapi-host': API_HOST
        }
    };

    try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`Server responded with status ${response.status}`);
        
        const result = await response.json();
        renderJobs(result.data);
    } catch (error) {
        errorMessage.innerText = "Error: " + error.message;
        errorMessage.classList.remove('hidden');
    } finally {
        loader.classList.add('hidden');
    }
}

function renderJobs(jobs) {
    if (!jobs || jobs.length === 0) {
        jobsContainer.innerHTML = '<p>No jobs found for this search.</p>';
        return;
    }

    jobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <h3>${job.job_title}</h3>
            <p><strong>🏢 ${job.employer_name}</strong></p>
            <p>📍 ${job.job_city || 'Location N/A'}, ${job.job_country || ''}</p>
            <p>💼 ${job.job_employment_type || 'Full-time'}</p>
            <a href="${job.job_apply_link}" target="_blank" class="apply-btn">Apply Now →</a>
        `;
        jobsContainer.appendChild(card);
    });
}

searchBtn.addEventListener('click', fetchJobs);