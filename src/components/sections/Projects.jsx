import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, GitFork, ExternalLink, Github, Loader2, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import { useGitHubRepos } from '../../hooks/useGitHubRepos'
import { githubUsername, personal, repoDescriptions, hiddenRepos, featuredRepos } from '../../data/resumeData'

const INITIAL_COUNT = 6

const LANGUAGE_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Java: '#ed8b00',
  Python: '#3572A5',
  'C++': '#f34b7d',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
}

function RepoCard({ repo, index }) {
  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % INITIAL_COUNT) * 0.07, duration: 0.4 }}
      className="glass-card-hover p-5 flex flex-col gap-3 group"
    >
      {/* Repo name */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Github size={15} className="text-slate-400 shrink-0" />
          <h3 className="text-white font-semibold text-sm group-hover:text-accent-light transition-colors leading-snug">
            {repo.name}
          </h3>
        </div>
        <ExternalLink
          size={14}
          className="text-slate-500 group-hover:text-accent-light transition-colors shrink-0 mt-0.5"
        />
      </div>

      {/* Description */}
      <p className="text-slate-400 text-xs leading-relaxed flex-1 line-clamp-3">
        {repoDescriptions[repo.name] || repo.description || 'No description provided.'}
      </p>

      {/* Meta */}
      <div className="flex items-center gap-4 text-xs text-slate-500 mt-auto pt-1 border-t border-white/5">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#6b7280' }}
            />
            {repo.language}
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="flex items-center gap-1">
            <Star size={11} />
            {repo.stargazers_count}
          </span>
        )}
        {repo.forks_count > 0 && (
          <span className="flex items-center gap-1">
            <GitFork size={11} />
            {repo.forks_count}
          </span>
        )}
        <span className="ml-auto text-slate-600">
          {new Date(repo.pushed_at).toLocaleDateString('en-IN', {
            month: 'short',
            year: 'numeric',
          })}
        </span>
      </div>
    </motion.a>
  )
}

export default function Projects() {
  const { repos: allRepos, loading, error } = useGitHubRepos(githubUsername)
  const [showAll, setShowAll] = useState(false)
  const publicRepos = allRepos.filter(r => !hiddenRepos.includes(r.name))
  const featured = featuredRepos.map(name => publicRepos.find(r => r.name === name)).filter(Boolean)
  const repos = [...featured, ...publicRepos.filter(r => !featuredRepos.includes(r.name))]
  const visibleRepos = showAll ? repos : repos.slice(0, INITIAL_COUNT)

  return (
    <SectionWrapper id="projects" className="bg-surface-800/30">
      <div className="section-container">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-accent font-mono text-sm mb-2">04. projects</p>
          <h2 className="section-heading text-white">GitHub Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-3" />
        </div>

        <div className="flex items-center justify-between mb-8">
          <p className="text-slate-400 text-sm">
            Live data fetched from{' '}
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-light hover:underline"
            >
              github.com/{githubUsername}
            </a>
          </p>
          {!loading && !error && repos.length > 0 && (
            <span className="text-xs text-slate-500">
              {repos.length} public repositor{repos.length !== 1 ? 'ies' : 'y'}
            </span>
          )}
        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 size={32} className="text-accent animate-spin" />
            <p className="text-slate-400 text-sm">Fetching repositories from GitHub…</p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="glass-card p-8 flex flex-col items-center gap-4 text-center">
            <AlertCircle size={36} className="text-red-400" />
            <div>
              <p className="text-white font-semibold mb-1">Could not load repositories</p>
              <p className="text-slate-400 text-sm max-w-md">{error}</p>
            </div>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-2"
            >
              <Github size={15} />
              View Profile on GitHub
            </a>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && repos.length === 0 && (
          <div className="glass-card p-8 flex flex-col items-center gap-4 text-center">
            <Github size={36} className="text-slate-400" />
            <p className="text-slate-400">No public repositories found.</p>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              View GitHub Profile
            </a>
          </div>
        )}

        {/* Repo grid */}
        {!loading && !error && repos.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleRepos.map((repo, i) => (
              <RepoCard key={repo.id} repo={repo} index={i} />
            ))}
          </div>
        )}

        {/* CTA */}
        {!loading && !error && repos.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            {repos.length > INITIAL_COUNT && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="btn-primary"
                aria-expanded={showAll}
              >
                {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                {showAll ? 'Show Less' : `View All Repositories (${repos.length})`}
              </button>
            )}
            <a
              href={`${personal.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Github size={16} />
              Open on GitHub
            </a>
          </div>
        )}
      </div>
    </SectionWrapper>
  )
}
