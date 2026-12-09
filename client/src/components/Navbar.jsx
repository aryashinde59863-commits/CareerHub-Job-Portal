import React from 'react';
import { Briefcase, UserCheck, LayoutDashboard } from 'lucide-react';

export default function Navbar({ activeRole, setActiveRole, activeTab, setActiveTab }) {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center font-bold shadow-sm">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Career<span className="text-blue-700">Hub</span>
            </span>
            <p className="text-[11px] text-slate-500 -mt-1">Centralized Recruitment Platform</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {activeRole === 'candidate' ? (
            <>
              <button
                onClick={() => setActiveTab('jobs')}
                className={`py-1.5 transition ${activeTab === 'jobs' ? 'text-blue-700 font-semibold border-b-2 border-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Explore Jobs
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={`py-1.5 transition ${activeTab === 'applications' ? 'text-blue-700 font-semibold border-b-2 border-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
              >
                My Applications
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setActiveTab('pipeline')}
                className={`py-1.5 transition ${activeTab === 'pipeline' ? 'text-blue-700 font-semibold border-b-2 border-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Recruitment Pipeline
              </button>
              <button
                onClick={() => setActiveTab('post-job')}
                className={`py-1.5 transition ${activeTab === 'post-job' ? 'text-blue-700 font-semibold border-b-2 border-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
              >
                + Publish Job
              </button>
            </>
          )}
        </nav>

        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => {
              setActiveRole('candidate');
              setActiveTab('jobs');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeRole === 'candidate'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Candidate
          </button>
          <button
            onClick={() => {
              setActiveRole('recruiter');
              setActiveTab('pipeline');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeRole === 'recruiter'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Recruiter
          </button>
        </div>
      </div>
    </header>
  );
}
