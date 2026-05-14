import { useEffect, useState } from 'react'

function useCountries(query) {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!query) {
      setCountries([])
      return
    }

    setLoading(true)

    fetch(`https://restcountries.com/v3.1/name/${query}`)
      .then(res => res.json())
      .then(data => setCountries(Array.isArray(data) ? data : []))
      .catch(() => setCountries([]))
      .finally(() => setLoading(false))
  }, [query])

  return { countries, loading }
}

export default useCountries