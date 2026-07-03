import React, { useState } from 'react';
import { CAREERS } from '../data';
import { JobOpening } from '../types';
import { Briefcase, MapPin, Clock, DollarSign, Search, CheckCircle, AlertCircle, X, ChevronRight, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CareersView() {
  const [selectedDepartment, setSelectedDepartment] = useState<'All' | 'Engineering' | 'Operations' | 'Sales' | 'Management'>('All');
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  
  // Application Form States
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formLinkedIn, setFormLinkedIn] = useState('');
  const [formResume, setFormResume] = useState<File | null>(null);
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  const departments: ('All' | 'Engineering' | 'Operations' | 'Sales' | 'Management')[] = [
    'All', 'Engineering', 'Operations', 'Sales', 'Management'
  ];

  const filteredJobs = selectedDepartment === 'All'
    ? CAREERS
    : CAREERS.filter(j => j.department === selectedDepartment);

  const handleApplyClick = (job: JobOpening) => {
    setSelectedJob(job);
    setShowApplyModal(true);
    setFormSuccess(false);
    setFormError('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormResume(e.target.files[0]);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formPhone.trim()) {
      setFormError('Please fill in all required fields (Name, Email, Phone).');
      return;
    }
    if (!formResume) {
      setFormError('Please upload your Resume/CV to proceed.');
      return;
    }

    setFormError('');
    setFormSuccess(true);
  };

  const handleCloseModal = () => {
    setShowApplyModal(false);
    setSelectedJob(null);
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormLinkedIn('');
    setFormResume(null);
    setFormMessage('');
    setFormSuccess(false);
  };

  return (
    <div className="w-full bg-[#0B0F19] py-16 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-left mb-12">
          <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Join Our Team</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight mt-3">Shape the Future of IT Infrastructure</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-3xl mt-4 leading-relaxed">
            We are looking for dedicated systems engineers, network administrators, and infrastructure architects. If you speak bare-metal calibrations, routing fabrics, and Ceph synchronization, apply today!
          </p>
        </div>

        {/* Filters Panel */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-white/5">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDepartment(dept)}
              className={`px-4.5 py-2.5 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all cursor-pointer ${
                selectedDepartment === dept
                  ? 'bg-[#E41E26] text-white border border-[#E41E26] shadow-md shadow-[#E41E26]/5'
                  : 'bg-[#111111]/60 border border-white/5 text-slate-400 hover:text-white hover:border-white/10 hover:bg-white/5'
              }`}
            >
              {dept.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Career Listings */}
        <div className="flex flex-col gap-6 max-w-5xl">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div 
                key={job.id} 
                className="glass-panel rounded-xl border border-white/5 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-white/10 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="bg-[#E41E26]/10 text-[#E41E26] text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-[#E41E26]/10">
                      {job.department}
                    </span>
                    <span className="bg-white/5 text-slate-400 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-white/5">
                      {job.type}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg md:text-xl text-white tracking-tight">{job.title}</h3>
                  
                  {/* Job Metadata details */}
                  <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#E41E26]" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-[#E41E26]" />
                      {job.salary}
                    </span>
                  </div>

                  <p className="text-slate-300 text-xs md:text-sm mt-4 leading-relaxed line-clamp-2">
                    {job.description}
                  </p>
                </div>

                <div className="shrink-0 flex self-stretch md:self-center">
                  <button
                    onClick={() => handleApplyClick(job)}
                    className="w-full md:w-auto px-6 py-3 bg-[#E41E26] text-white font-sans text-xs font-semibold rounded-lg hover:glow-red hover:bg-[#ff2730] transition-all cursor-pointer text-center"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-slate-500 font-mono text-sm">
              No open roles found in this division. Please check back later.
            </div>
          )}
        </div>

        {/* Benefits Strip */}
        <div className="mt-24 bg-black/40 border border-white/5 rounded-2xl p-8 md:p-12 text-center">
          <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold mb-3 inline-block">Company Culture</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-8">What We Offer Our Engineers</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto text-left">
            <div className="p-5 bg-[#111111]/40 border border-white/5 rounded-xl">
              <h3 className="font-display font-bold text-sm text-white mb-1">State-of-the-Art Gear</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Dedicated testing hypervisors and modern development devices.</p>
            </div>
            <div className="p-5 bg-[#111111]/40 border border-white/5 rounded-xl">
              <h3 className="font-display font-bold text-sm text-white mb-1">Continuous Learning</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Company-paid certification voucher programs from Cisco, Palo Alto, and Veeam.</p>
            </div>
            <div className="p-5 bg-[#111111]/40 border border-white/5 rounded-xl">
              <h3 className="font-display font-bold text-sm text-white mb-1">Flexible Schedule</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Hybrid and full remote working schemes catering to timezone balances.</p>
            </div>
            <div className="p-5 bg-[#111111]/40 border border-white/5 rounded-xl">
              <h3 className="font-display font-bold text-sm text-white mb-1">Health Care Sizing</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Top-tier corporate wellness coverages protecting you and your dependents.</p>
            </div>
          </div>
        </div>

        {/* 5. Applying Modal Sheet */}
        <AnimatePresence>
          {showApplyModal && selectedJob && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-[#0B0F19] border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh]"
              >
                {/* Modal Header */}
                <div className="bg-[#111111] px-6 py-4 border-b border-white/5 flex justify-between items-center">
                  <div>
                    <h3 className="font-display font-bold text-base text-white">Application Form</h3>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">Role: {selectedJob.title}</p>
                  </div>
                  <button
                    onClick={handleCloseModal}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Form / Success view scrollable */}
                <div className="p-6 md:p-8 overflow-y-auto">
                  {formSuccess ? (
                    <div className="flex flex-col items-center text-center py-8">
                      <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle className="w-10 h-10" />
                      </div>
                      <h4 className="font-display font-extrabold text-xl text-white mb-2">Application Submitted!</h4>
                      <p className="text-slate-300 text-sm max-w-sm leading-relaxed mb-6">
                        Thank you for applying for the **{selectedJob.title}** role. Our systems engineering division will review your qualifications and contact you within 3 business days.
                      </p>
                      <button
                        onClick={handleCloseModal}
                        className="px-6 py-3 bg-[#E41E26] hover:bg-[#ff2730] text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
                      >
                        Return to Listings
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                      
                      {formError && (
                        <div className="bg-red-950/40 border border-red-500/30 text-red-300 p-4 rounded-lg flex items-start gap-2.5 text-xs">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{formError}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col">
                          <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1.5 font-semibold">Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="Navin Kumar"
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] transition-colors"
                          />
                        </div>
                        <div className="flex flex-col">
                          <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1.5 font-semibold">Email *</label>
                          <input
                            type="email"
                            required
                            placeholder="navin@example.com"
                            value={formEmail}
                            onChange={(e) => setFormEmail(e.target.value)}
                            className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col">
                          <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1.5 font-semibold">Phone *</label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 XXXXX XXXXX"
                            value={formPhone}
                            onChange={(e) => setFormPhone(e.target.value)}
                            className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] transition-colors"
                          />
                        </div>
                        <div className="flex flex-col">
                          <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1.5 font-semibold">LinkedIn / GitHub Profile URL</label>
                          <input
                            type="url"
                            placeholder="https://linkedin.com/in/..."
                            value={formLinkedIn}
                            onChange={(e) => setFormLinkedIn(e.target.value)}
                            className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] transition-colors"
                          />
                        </div>
                      </div>

                      {/* File Upload component (supports click + drag styling) */}
                      <div className="flex flex-col">
                        <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1.5 font-semibold">Upload Resume / CV * (PDF, DOCX)</label>
                        <div className="relative border border-dashed border-white/15 hover:border-[#E41E26]/40 rounded-xl p-6 text-center cursor-pointer bg-black/10 hover:bg-black/20 transition-all">
                          <input
                            type="file"
                            accept=".pdf,.docx"
                            required
                            onChange={handleFileChange}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                          />
                          <FileText className="w-8 h-8 text-[#E41E26] mx-auto mb-3" />
                          {formResume ? (
                            <div className="flex flex-col items-center">
                              <span className="text-sm font-semibold text-white">{formResume.name}</span>
                              <span className="text-xs text-emerald-400 font-mono mt-1">✓ File attached ready to upload</span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center">
                              <span className="text-xs text-slate-300 font-semibold">Drag and drop files here, or click to browse</span>
                              <span className="text-[10px] text-slate-500 font-mono mt-1">Max file size: 10MB</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <label className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1.5">Cover Letter / Message</label>
                        <textarea
                          rows={4}
                          placeholder="Briefly tell us about your virtualization or network firewall experience..."
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E41E26] resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 bg-[#E41E26] hover:bg-[#ff2730] text-white font-bold text-xs rounded-lg shadow-lg hover:glow-red transition-all mt-4 cursor-pointer"
                      >
                        SUBMIT APPLICATION
                      </button>

                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
