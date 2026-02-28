let jobs = [
    { id: 1, 
        companyName: "Mobile First Corp",
             position: "React Native Developer", 
            location: "Remote", 
            type: "Full-time", 
            salary: "$130,000 - $175,000", 
            description: "Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.",
            status: "All" },


    { id: 2,
         companyName: "WebFlow Agency",
          position: "Web Designer & Developer", 
          location: "Los Angeles, CA",
           type: "Part-time", salary: "$80,000 - $120,000",
            description: "Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.", 
            status: "All" },


    { id: 3,
         companyName: "Tech Giants",
          position: "Frontend Engineer",
           location: "New York, NY",
            type: "Full-time", 
            salary: "$140,000 - $180,000",
             description: "Develop high-performance web applications using React and TypeScript for enterprise-level clients.",
              status: "All" },


    { id: 4,
         companyName: "Cloud Soft",
          position: "Backend Developer",
           location: "Remote",
            type: "Contract",
             salary: "$90,000 - $115,000",
              description: "Architect and maintain robust server-side logic using Node.js and AWS infrastructure.",
               status: "All" },


    { id: 5,
         companyName: "Data Insights",
          position: "Data Scientist",
           location: "Chicago, IL",
            type: "Hybrid",
             salary: "$120,000 - $160,000",
              description: "Analyze complex datasets to drive business insights and build predictive models using Python.",
               status: "All" },


    { id: 6,
         companyName: "Creative Hub",
          position: "UI/UX Designer",
           location: "Remote",
            type: "Full-time",
             salary: "$70,000 - $100,000",
              description: "Design intuitive user interfaces and delightful user experiences for web and mobile platforms.",
               status: "All" },


    { id: 7,
         companyName: "Innovate Solutions",
          position: "Full Stack Developer",
           location: "Austin, TX",
            type: "Full-time",
             salary: "$110,000 - $150,000",
              description: "Work across the entire stack to build scalable features from database to front-end.",
               status: "All" },


    { id: 8,
         companyName: "SecureNet",
          position: "Cyber Security Analyst",
           location: "Washington, DC",
            type: "On-site",
             salary: "$100,000 - $135,000",
              description: "Protect our infrastructure and data by implementing advanced security protocols and monitoring.",
               status: "All" }
];

let currentFilter = 'All';

function updateDashboard() {
    const total = jobs.length;
    const interviewCount = jobs.filter(j => j.status === 'Interview').length;
    const rejectedCount = jobs.filter(j => j.status === 'Rejected').length;

    document.getElementById('total-jobs').innerText = total;
    document.getElementById('interview-count').innerText = interviewCount;
    document.getElementById('rejected-count').innerText = rejectedCount;
}

function renderCards(filter = 'All') {
    const container = document.getElementById('job-container');
    const filteredJobs = filter === 'All' ? jobs : jobs.filter(j => j.status === filter);
    
    document.getElementById('section-count').innerText = `${filteredJobs.length} jobs`;
    container.innerHTML = '';

    //  if there no job
    
    if (filteredJobs.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-20 bg-white rounded-lg shadow-sm border border-gray-100">
                <img src="assets/img/notFound.png" class="w-48 mb-6" alt="No data found">
                <h3 class="text-2xl font-bold text-[#00305C] mb-2">No jobs available</h3>
                <p class="text-gray-400">Check back soon for new job opportunities</p>
            </div>
        `;
        return;
    }

    filteredJobs.forEach(job => {
        const card = document.createElement('div');
        card.className = "bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative group transition-all hover:shadow-md";
        
        card.innerHTML = `
            <button onclick="deleteJob(${job.id})" class="absolute top-6 right-8 p-2 text-gray-300 hover:text-red-500 transition-colors bg-gray-50 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </button>
            <h3 class="text-xl font-bold text-[#00305C] mb-1">${job.companyName}</h3>
            <p class="text-gray-500 font-medium mb-3">${job.position}</p>
            <p class="text-xs text-gray-400 mb-5 uppercase tracking-wide font-bold">${job.location} • ${job.type} • ${job.salary}</p>
            
            <div class="mb-5">
                <span class="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-md text-xs font-bold uppercase">
                    ${job.status === 'All' ? 'NOT APPLIED' : job.status}
                </span>
            </div>
            
            <p class="text-gray-500 text-sm mb-8 leading-relaxed">${job.description}</p>
            
            <div class="flex gap-4">
                <button onclick="updateStatus(${job.id}, 'Interview')" class="btn btn-sm btn-outline btn-success px-6 font-bold ${job.status === 'Interview' ? 'btn-active' : ''}">INTERVIEW</button>
                <button onclick="updateStatus(${job.id}, 'Rejected')" class="btn btn-sm btn-outline btn-error px-6 font-bold ${job.status === 'Rejected' ? 'btn-active' : ''}">REJECTED</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function updateStatus(id, newStatus) {
    const job = jobs.find(j => j.id === id);
    if (job.status === newStatus) {
        job.status = 'All';
    } else {
        job.status = newStatus;
    }
    updateDashboard();
    renderCards(currentFilter);
}

function deleteJob(id) {
    jobs = jobs.filter(j => j.id !== id);
    updateDashboard();
    renderCards(currentFilter);
}

function filterJobs(filter) {
    currentFilter = filter;
    ['All', 'Interview', 'Rejected'].forEach(tab => {
        const btn = document.getElementById(`tab-${tab.toLowerCase()}`);
        if(tab === filter) {
            btn.className = "px-6 py-2 rounded-md text-sm font-medium bg-blue-500 text-white shadow-md";
        } else {
            btn.className = "px-6 py-2 rounded-md text-sm font-medium bg-white border border-gray-200 text-gray-400";
        }
    });
    renderCards(filter);
}

updateDashboard();
renderCards('All');