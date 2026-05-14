import { Link } from 'react-router-dom'

function CountryCard({ country }) {
  return (
    <Link to={`/country/${country.cca3}`} className="card">
      <img src={country.flags.png} alt={country.name.common} width="200" />
      <h3>{country.name.common}</h3>
      <p>{country.region}</p>
    </Link>
  )
}

export default CountryCard