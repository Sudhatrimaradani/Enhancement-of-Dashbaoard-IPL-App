import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {teamcard} = props
  const {id, name, teamImageUrl} = teamcard
  return (
    <Link className="teamcardcontainer" to={`/team-matches/${id}`}>
      <img src={teamImageUrl} alt={name} className="teamcardlogo" />
      <p className="teamcard-heading">{name}</p>
    </Link>
  )
}
export default TeamCard
