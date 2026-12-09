import React, { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import {
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Upload,
  CheckCircle2,
  Building2,
  Users,
  FileText,
  PlusCircle,
} from 'lucide-react';

const INITIAL_JOBS = [
  {
    id: 1,
    title: 'Full Stack Software Engineer',
    company: 'TechNova Systems',
    location: 'Pune, Maharashtra (Hybrid)',
    job_type: 'Full-Time',
    salary_range: '₹8.5 LPA – ₹14 LPA',
    description: 'Build scalable web applications using Next.js, Node.js, and PostgreSQL.',
    skills: ['Next.js', 'Node.js', 'PostgreSQL', 'REST APIs'],
    posted: '2 days ago',
  },
  {
    id: 2,
    title: 'Frontend React Developer',
    company: 'CloudScale Labs',
    location: 'Bengaluru, Karnataka (Remote)',
    job_type: 'Remote',
    salary_range: '₹6.5 LPA – ₹11 LPA',
    description: 'Craft responsive, accessible UI systems and real-time analytics dashboards.',
    skills: ['React', 'Tailwind CSS', 'TypeScript'],
    posted: '4 days ago',
  },
  {
    id: 3,
    title: 'Backend & Cloud Engineer',
    company: 'FinEdge Solutions',
    location: 'Mumbai, Maharashtra',
    job_type: 'Full-Time',
    salary_range: '₹10 LPA – ₹16 LPA',
    description: 'Architect high-throughput microservices, database schemas, and cloud storage pipelines.',
    skills: ['Node.js', 'PostgreSQL', 'AWS S3', 'Docker'],
    posted: '1 week ago',
  },
];

const INITIAL_APPLICATIONS = [
  {
    id: 101,
    jobId: 1,
    jobTitle: 'Full Stack Software Engineer',
    company: 'TechNova Systems',
    candidateName: 'Aryaa Shinde',
    candidateEmail: 'aryashinde59863@gmail.com',
    resumeName: 'Aryaa_Shinde_FullStack_Resume.pdf',
    appliedDate: '2026-12-07',
    stage: 'Shortlisted',
  },
  {
    id: 102,
    jobId: 2,
    jobTitle: 'Frontend React Developer',
    company: 'CloudScale Labs',
    candidateName: 'Rohan Deshmukh',
    candidateEmail: 'rohan.dev@example.com',
    resumeName: 'Rohan_Deshmukh_Frontend.pdf',
    appliedDate: '2026-12-08',
    stage: 'Interview',
  },
];

const PIPELINE_STAGES = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Hired', 'Rejected'];

export default function Home() {
  const [activeRole, setActiveRole] = useState('candidate');
  const [activeTab, setActiveTab] = useState('jobs');

  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  // Apply modal state
  const [selectedJob, setSelectedJob] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [coverNote, setCoverNote] = useState('');
  const [toast, setToast] = useState('');

  // New Job form state (Recruiter)
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    job_type: 'Full-Time',
    salary_range: '',
    description: '',
    skills: '',
  });

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLoc = job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = typeFilter === 'All' || job.job_type === typeFilter;
    return matchesSearch && matchesLoc && matchesType;
  });

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!selectedJob) return;

    const alreadyApplied = applications.some(
      (app) => app.jobId === selectedJob.id && app.candidateEmail === 'aryashinde59863@gmail.com'
    );
    if (alreadyApplied) {
      triggerToast('You have already applied to this position.');
      setSelectedJob(null);
      return;
    }

    const newApp = {
      id: Date.now(),
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      company: selectedJob.company,
      candidateName: 'Aryaa Shinde',
      candidateEmail: 'aryashinde59863@gmail.com',
      resumeName: resumeFile ? resumeFile.name : 'Aryaa_Shinde_Resume.pdf',
      appliedDate: new Date().toISOString().split('T')[0],
      stage: 'Applied',
      coverNote,
    };

    setApplications([newApp, ...applications]);
    setSelectedJob(null);
    setResumeFile(null);
    setCoverNote('');
    triggerToast(`Application submitted to ${selectedJob.company}!`);
  };

  const handleCreateJob = (e) => {
    e.preventDefault();
    const created = {
      id: Date.now(),
      ...newJob,
      skills: newJob.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      posted: 'Just now',
    };
    setJobs([created, ...jobs]);
    setNewJob({
      title: '',
      company: '',
      location: '',
      job_type: 'Full-Time',
      salary_range: '',
      description: '',
      skills: '',
    });
    setActiveTab('pipeline');
    triggerToast('New job listing published to CareerHub!');
  };

  const updateStage = (appId, newStage) => {
    setApplications(
      applications.map((app) => (app.id === appId ? { ...app, stage: newStage } : app))
    );
    triggerToast(`Candidate moved to "${newStage}"`);
  };

  return (
    <>
      <Head>
        <title>CareerHub | Modern Recruitment & Job Portal</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar
          activeRole={activeRole}
          setActiveRole={setActiveRole}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {toast && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-sm font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {toast}
          </div>
        )}

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* CANDIDATE VIEW */}
          {activeRole === 'candidate' && activeTab === 'jobs' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-2xl p-6 sm:p-8 text-white shadow-md">
                <h1 className="text-2xl sm:text-3xl font-bold">Find Your Next Career Opportunity</h1>
                <p className="text-blue-100 mt-1 text-sm sm:text-base max-w-2xl">
                  Search verified openings, upload your resume once, and track every stage of your application in real time.
                </p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3 bg-white p-2.5 rounded-xl text-slate-900 shadow-sm">
                  <div className="flex items-center gap-2 px-3 py-2 border-b md:border-b-0 md:border-r border-slate-200">
                    <Search className="w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Job title or company..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full text-sm focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 border-b md:border-b-0 md:border-r border-slate-200">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Location (e.g. Pune, Remote)"
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                      className="w-full text-sm focus:outline-none"
                    />
                  </div>
                  <div className="px-3 py-2">
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="w-full text-sm bg-transparent focus:outline-none font-medium text-slate-700"
                    >
                      <option value="All">All Job Types</option>
                      <option value="Full-Time">Full-Time</option>
                      <option value="Remote">Remote</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                  <button
                    onClick={() => {}}
                    className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-lg py-2.5 px-4 transition"
                  >
                    Search Jobs ({filteredJobs.length})
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md">
                            {job.job_type}
                          </span>
                          <h3 className="text-lg font-bold text-slate-900 mt-2">{job.title}</h3>
                          <p className="text-sm font-medium text-slate-600 flex items-center gap-1.5 mt-0.5">
                            <Building2 className="w-4 h-4 text-slate-400" />
                            {job.company}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                        <p className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {job.location}
                        </p>
                        <p className="flex items-center gap-1.5 font-medium text-slate-800">
                          <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                          {job.salary_range}
                        </p>
                      </div>

                      <p className="mt-3 text-sm text-slate-600 line-clamp-2">{job.description}</p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {job.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-400">{job.posted}</span>
                      <button
                        onClick={() => setSelectedJob(job)}
                        className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CANDIDATE APPLICATION TRACKER */}
          {activeRole === 'candidate' && activeTab === 'applications' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">My Application Tracker</h2>
                  <p className="text-sm text-slate-500">
                    Centralized status updates directly from company hiring pipelines.
                  </p>
                </div>
                <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                  {applications.length} Total Applications
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider border-b border-slate-200">
                      <th className="py-3.5 px-6">Role & Company</th>
                      <th className="py-3.5 px-6">Submitted Resume</th>
                      <th className="py-3.5 px-6">Applied Date</th>
                      <th className="py-3.5 px-6">Pipeline Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {applications.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/70">
                        <td className="py-4 px-6">
                          <p className="font-semibold text-slate-900">{app.jobTitle}</p>
                          <p className="text-xs text-slate-500">{app.company}</p>
                        </td>
                        <td className="py-4 px-6 text-slate-600 flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-blue-600" />
                          {app.resumeName}
                        </td>
                        <td className="py-4 px-6 text-slate-500">{app.appliedDate}</td>
                        <td className="py-4 px-6">
                          <StatusBadge stage={app.stage} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* RECRUITER PIPELINE DASHBOARD */}
          {activeRole === 'recruiter' && activeTab === 'pipeline' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Active Job Listings</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{jobs.length}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Total Candidates</p>
                  <p className="text-2xl font-bold text-blue-700 mt-1">{applications.length}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Shortlisted / Interview</p>
                  <p className="text-2xl font-bold text-emerald-600 mt-1">
                    {
                      applications.filter((a) =>
                        ['Shortlisted', 'Interview', 'Hired'].includes(a.stage)
                      ).length
                    }
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-700" />
                      Candidate Recruitment Pipeline
                    </h2>
                    <p className="text-sm text-slate-500">
                      Review resumes and advance candidates across hiring stages.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('post-job')}
                    className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Post New Job
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider border-b border-slate-200">
                        <th className="py-3.5 px-6">Candidate</th>
                        <th className="py-3.5 px-6">Applied Role</th>
                        <th className="py-3.5 px-6">Resume</th>
                        <th className="py-3.5 px-6">Current Stage</th>
                        <th className="py-3.5 px-6">Move Stage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {applications.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50/70">
                          <td className="py-4 px-6">
                            <p className="font-semibold text-slate-900">{app.candidateName}</p>
                            <p className="text-xs text-slate-500">{app.candidateEmail}</p>
                          </td>
                          <td className="py-4 px-6">
                            <p className="font-medium text-slate-800">{app.jobTitle}</p>
                            <p className="text-xs text-slate-500">{app.company}</p>
                          </td>
                          <td className="py-4 px-6 text-blue-700 font-medium text-xs">
                            {app.resumeName}
                          </td>
                          <td className="py-4 px-6">
                            <StatusBadge stage={app.stage} />
                          </td>
                          <td className="py-4 px-6">
                            <select
                              value={app.stage}
                              onChange={(e) => updateStage(app.id, e.target.value)}
                              className="border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            >
                              {PIPELINE_STAGES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* RECRUITER PUBLISH JOB FORM */}
          {activeRole === 'recruiter' && activeTab === 'post-job' && (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900">Publish New Job Opening</h2>
              <p className="text-sm text-slate-500 mt-1">
                Create a job listing visible immediately to candidates on CareerHub.
              </p>

              <form onSubmit={handleCreateJob} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Job Title *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Full Stack Developer"
                      value={newJob.title}
                      onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. CareerHub Tech"
                      value={newJob.company}
                      onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Location *</label>
                    <input
                      required
                      type="text"
                      placeholder="Pune / Remote"
                      value={newJob.location}
                      onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Job Type</label>
                    <select
                      value={newJob.job_type}
                      onChange={(e) => setNewJob({ ...newJob, job_type: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white"
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Remote">Remote</option>
                      <option value="Internship">Internship</option>
                      <option value="Contract">Contract</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Salary Range *</label>
                    <input
                      required
                      type="text"
                      placeholder="₹8 LPA – ₹12 LPA"
                      value={newJob.salary_range}
                      onChange={(e) => setNewJob({ ...newJob, salary_range: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Required Skills (comma-separated)
                  </label>
                  <input
                    type="text"
                    placeholder="Next.js, Node.js, PostgreSQL"
                    value={newJob.skills}
                    onChange={(e) => setNewJob({ ...newJob, skills: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Job Description *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Outline responsibilities, qualifications, and team culture..."
                    value={newJob.description}
                    onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('pipeline')}
                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition"
                  >
                    Publish Job
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>

        {/* APPLY MODAL */}
        {selectedJob && (
          <div className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900">Apply for {selectedJob.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{selectedJob.company} • {selectedJob.location}</p>

              <form onSubmit={handleApplySubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Upload Resume (PDF / DOCX) *
                  </label>
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-4 cursor-pointer hover:border-blue-600 transition bg-slate-50">
                    <Upload className="w-6 h-6 text-blue-600 mb-1" />
                    <span className="text-xs font-medium text-slate-700">
                      {resumeFile ? resumeFile.name : 'Click to attach your resume'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResumeFile(e.target.files[0])}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Cover Note (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly highlight why you're a great fit..."
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
