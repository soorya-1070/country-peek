import { useState, useEffect } from 'react'
import SearchBar from '../components/SearchBar'
import CountryCard from '../components/CountryCard'

function Home() {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    // If query is empty, clear results and return early
    if (!query) {
      setCountries([])
      setError(null)
      return
    }

    // Set up debounce — wait 400ms after user stops typing
    const timer = setTimeout(() => {
      setLoading(true)

      fetch(`https://restcountries.com/v3.1/name/${query}`)
        .then((res) => {
          if (!res.ok) throw new Error('No countries found.')
          return res.json()
        })
        .then((data) => {
          setCountries(data)
          setError(null)
        })
        .catch((err) => {
          setCountries([])
          setError(err.message || 'Something went wrong.')
        })
        .finally(() => {
          setLoading(false)
        })
    }, 400)

    // Cleanup: cancel the previous timer if query changes again
    return () => clearTimeout(timer)
  }, [query])

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />

      {/* Loading state */}
      {loading && <p className="home__status">Loading...</p>}

      {/* Error state */}
      {error && !loading && (
        <p className="home__status home__status--error">{error}</p>
      )}

      {/* Results grid */}
      {!loading && !error && countries.length > 0 && (
        <div className="cards-grid">
          {countries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}

      {/* Empty state — no query entered yet */}
      {!loading && !error && countries.length === 0 && !query && (
        <p className="home__status">Start searching to explore countries.</p>
      )}
    </div>
  )
}

export default Home