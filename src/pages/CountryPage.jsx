import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function CountryPage() {
  const { name } = useParams()
  const navigate = useNavigate()
  const [country, setCountry] = useState(null)

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${name}`)
      .then(res => res.json())
      .then(data => setCountry(data[0]))
  }, [name])

  if (!country) return <p>Loading...</p>

  return (
    <div className="country-page">
      <button onClick={() => navigate(-1)}>Back</button>
      <h2>{country.name.common}</h2>
      <img src={country.flags.png} alt={country.name.common} width="250" />
      <p>Region: {country.region}</p>
      <p>Population: {country.population}</p>
    </div>
  )
}

export default CountryPage