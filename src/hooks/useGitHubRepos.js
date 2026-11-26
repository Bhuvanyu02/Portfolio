import { useState, useEffect } from 'react'

/**
 * useGitHubRepos
 * Fetches public repositories for a GitHub username via the public REST API.
 * Handles loading, error, and rate-limit states gracefully.
 */
export function useGitHubRepos(username) {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!username) return

    let cancelled = false

    async function fetchRepos() {
      try {
        setLoading(true)
        setError(null)

        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`,
          {
            headers: {
              Accept: 'application/vnd.github+json',
            },
          }
        )

        if (res.status === 403 || res.status === 429) {
          throw new Error('GitHub API rate limit reached. Please try again later.')
        }
        if (res.status === 404) {
          throw new Error(`GitHub user "${username}" not found.`)
        }
        if (!res.ok) {
          throw new Error(`GitHub API error: ${res.status} ${res.statusText}`)
        }

        const data = await res.json()

        if (!cancelled) {
          // Filter out forks, newest activity first
          const sorted = data
            .filter(r => !r.fork)
            .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
          setRepos(sorted)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchRepos()

    return () => {
      cancelled = true
    }
  }, [username])

  return { repos, loading, error }
}
