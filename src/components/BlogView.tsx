import React, { useState } from 'react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';
import { Search, Calendar, User, Clock, ArrowLeft, Bookmark, Heart, Share2, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BlogView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Virtualization' | 'Storage & Hardware' | 'Cybersecurity'>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const categories: ('All' | 'Virtualization' | 'Storage & Hardware' | 'Cybersecurity')[] = [
    'All', 'Virtualization', 'Storage & Hardware', 'Cybersecurity'
  ];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const renderContentWithFormatting = (content: string) => {
    // Basic formatting parser for bold text, lists, and tables
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      
      // Empty line
      if (!trimmed) return <div key={idx} className="h-4" />;

      // Main header ###
      if (trimmed.startsWith('###')) {
        return <h3 key={idx} className="font-display font-extrabold text-xl text-white mt-8 mb-4 border-b border-white/5 pb-2">{trimmed.replace('###', '').trim()}</h3>;
      }
      
      // Header ##
      if (trimmed.startsWith('##')) {
        return <h2 key={idx} className="font-display font-extrabold text-2xl text-white mt-10 mb-4">{trimmed.replace('##', '').trim()}</h2>;
      }

      // Ordered list numbered
      if (/^\d+\./.test(trimmed)) {
        return (
          <div key={idx} className="flex gap-3 pl-4 mb-3 items-start">
            <span className="font-mono text-xs text-[#E41E26] font-bold mt-1">{trimmed.split('.')[0]}.</span>
            <p className="text-sm text-slate-300 leading-relaxed">{trimmed.substring(trimmed.indexOf('.') + 1).trim()}</p>
          </div>
        );
      }

      // Unordered list bullet
      if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
        // Render simple bullet point
        return (
          <div key={idx} className="flex gap-3 pl-4 mb-3 items-start">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E41E26] mt-2 shrink-0"></span>
            <p className="text-sm text-slate-300 leading-relaxed">{trimmed.substring(1).trim()}</p>
          </div>
        );
      }

      // Table Row Parser
      if (trimmed.startsWith('|')) {
        const cells = trimmed.split('|').map(c => c.trim()).filter(c => c !== '');
        
        // Skip separator line (e.g. |:---|:---|:---|)
        if (trimmed.includes(':---') || trimmed.includes('---:')) {
          return null;
        }

        // Check if it's the table header
        const isHeader = idx === 5 || trimmed.toLowerCase().includes('feature') || trimmed.toLowerCase().includes('platform');

        return (
          <div 
            key={idx} 
            className={`grid grid-cols-3 border-b border-white/5 py-3 px-4 text-xs font-mono gap-4 ${
              isHeader ? 'bg-white/5 text-white font-extrabold border-t border-white/10 uppercase' : 'text-slate-300'
            }`}
          >
            {cells.map((cell, cIdx) => (
              <span key={cIdx} className="truncate">{cell}</span>
            ))}
          </div>
        );
      }

      // Default paragraph
      return <p key={idx} className="text-sm md:text-base text-slate-300 leading-relaxed mb-4">{trimmed}</p>;
    });
  };

  return (
    <div className="w-full bg-[#0B0F19] py-16 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        
        <AnimatePresence mode="wait">
          {!activePost ? (
            /* 1. BLOG LISTING VIEW */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-10"
            >
              {/* Header Section */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-10">
                <div className="text-left">
                  <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Publications</span>
                  <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight mt-3">The Infrastructure Journal</h1>
                  <p className="text-slate-400 text-sm md:text-base max-w-xl mt-3 leading-relaxed">
                    Granular technical insights, benchmarks, and platform guides curated by our principal systems engineers.
                  </p>
                </div>

                {/* Search Bar Input */}
                <div className="relative w-full max-w-sm shrink-0">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search systems, virtualization, Ceph..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-black/40 border border-white/5 rounded-lg pl-10 pr-4 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#E41E26] transition-colors placeholder:text-slate-600"
                  />
                </div>
              </div>

              {/* Categorization Tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#E41E26] text-white border border-[#E41E26]'
                        : 'bg-[#111111]/60 border border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Blog Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.length > 0 ? (
                  filteredPosts.map((post) => (
                    <article 
                      key={post.id} 
                      onClick={() => {
                        setActivePost(post);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="glass-panel rounded-xl border border-white/5 flex flex-col justify-between hover:border-white/10 hover:scale-[1.01] transition-all duration-300 cursor-pointer overflow-hidden group"
                    >
                      {/* Body Content */}
                      <div className="p-6 md:p-8 flex-1">
                        {/* Meta strip */}
                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#E41E26]" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1 bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                            {post.readTime}
                          </span>
                        </div>

                        <h3 className="font-display font-extrabold text-lg text-white mb-3 group-hover:text-[#E41E26] transition-colors leading-snug">
                          {post.title}
                        </h3>
                        
                        <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-6 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Bottom author band */}
                      <div className="bg-black/20 p-5 border-t border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E41E26] to-black flex items-center justify-center font-display font-bold text-white text-[10px]">
                            {post.author.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-white leading-tight">{post.author.name}</p>
                            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{post.author.role}</p>
                          </div>
                        </div>
                        <span className="text-xs text-[#E41E26] font-semibold flex items-center gap-1 hover:text-white transition-colors">
                          Read Article →
                        </span>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="text-center py-16 col-span-1 md:col-span-3 text-slate-500 font-mono text-sm">
                    No articles found matching the selected parameters.
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            /* 2. SINGLE BLOG READING VIEW */
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto bg-[#0B0F19]"
            >
              {/* Back CTA Button */}
              <button
                onClick={() => setActivePost(null)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors mb-12 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to publications
              </button>

              {/* Publication Header */}
              <div className="border-b border-white/5 pb-8 mb-10">
                <span className="bg-[#E41E26]/10 border border-[#E41E26]/20 text-[#E41E26] text-[10px] font-mono uppercase font-bold px-3 py-1 rounded-full">
                  {activePost.category}
                </span>

                <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight mt-6 leading-tight">
                  {activePost.title}
                </h1>

                {/* Author Credentials Row */}
                <div className="flex flex-wrap items-center justify-between gap-6 mt-8">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E41E26] to-black flex items-center justify-center font-display font-bold text-white text-xs">
                      {activePost.author.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white leading-tight">{activePost.author.name}</p>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">{activePost.author.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#E41E26]" />
                      {activePost.date}
                    </span>
                    <span className="text-slate-700">|</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#E41E26]" />
                      {activePost.readTime}
                    </span>
                  </div>
                </div>
              </div>

              {/* Formatted body contents */}
              <div className="prose prose-invert max-w-none text-slate-300 mb-12">
                {renderContentWithFormatting(activePost.content)}
              </div>

              {/* Tag Strips Footer */}
              <div className="border-t border-white/5 pt-8 flex flex-wrap gap-2 items-center">
                <span className="flex items-center gap-1 text-slate-500 text-xs font-mono uppercase tracking-wider mr-2">
                  <Tag className="w-3.5 h-3.5" />
                  Keywords:
                </span>
                {activePost.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 bg-white/5 text-slate-300 border border-white/5 rounded text-xs font-mono">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Internal related actions */}
              <div className="mt-16 bg-black/40 border border-white/5 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Need professional advice on this subject?</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">Our certified engineers provide zero-cost layout assessments and licensing calculations.</p>
                </div>
                <button
                  onClick={() => {
                    setActivePost(null);
                    // Open contact or something
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 bg-[#E41E26] text-white hover:bg-[#ff2730] font-sans text-xs font-bold rounded-lg hover:glow-red transition-all cursor-pointer whitespace-nowrap"
                >
                  Schedule technical consultation
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
