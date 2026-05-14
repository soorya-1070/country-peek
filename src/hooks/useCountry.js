import { useState, useEffect } from 'react'

function useCountry(code) {
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // If no code, return early
    if (!code) return

    // Reset states before each fetch
    setLoading(true)
    setError(null)
    setCountry(null)

    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => {
        if (!res.ok) throw new Error('Country not found.')
        return res.json()
      })
      .then((data) => {
        // API returns an array — take the first item
        setCountry(data[0])
      })
      .catch((err) => {
        setError(err.message || 'Something went wrong.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [code])

  return { country, loading, error }
}

export default useCountry