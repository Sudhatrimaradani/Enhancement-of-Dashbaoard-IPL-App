import './index.css'

const MatchCard = props => {
  const {matchCardDetails} = props
  const {result, competingTeam, competingTeamLogo, matchStatus} =
    matchCardDetails
  const getMatchStatusClassName = status =>
    status === 'Won' ? 'match-won' : 'match-lost'
  const matchStatusClassName = `match-status ${getMatchStatusClassName(
    matchStatus,
  )}`
  return (
    <li className="matchcardcontainer">
      <img
        src={competingTeamLogo}
        className="teamlogo"
        alt={`competing team ${competingTeam}`}
      />
      <p className="competing-team">{competingTeam}</p>
      <p className="text-result">{result}</p>
      <p className={matchStatusClassName}>{matchStatus}</p>
    </li>
  )
}
export default MatchCard
