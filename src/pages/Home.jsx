import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import CountryCard from '../components/CountryCard'
import FilterBar from '../components/FilterBar'
import useCountries from '../hooks/useCountries'

function Home() {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('All')
  const [sortBy, setSortBy] = useState('')

  const { countries, loading } = useCountries(query)

  const displayed = [...countries]
    .filter(country => region === 'All' || country.region === region)
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.common.localeCompare(b.name.common)
      }
      if (sortBy === 'population') {
        return b.population - a.population
      }
      return 0
    })

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />

      <FilterBar
        region={region}
        onRegionChange={setRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading && <p>Loading...</p>}

      {!loading && displayed.length === 0 && (
        <p className="home__placeholder">Start searching to explore countries.</p>
      )}

      <div className="grid">
        {displayed.map(country => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  )
}

export default Home