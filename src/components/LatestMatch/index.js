import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  if (!latestMatchDetails) {
    return <p>Loading latest match...</p>
  }
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchDetails
  return (
    <div className="latestmatchcontainer">
      <h1 className="lmheading">Latest Matches</h1>
      <div className="latestmatchescard">
        <div className="firstsession">
          <div className="match-details">
            <p className="competingteam">{competingTeam}</p>
            <p className="date">{date}</p>
            <p className="text">{venue}</p>
            <p className="text">{result}</p>
          </div>
          <img
            src={competingTeamLogo}
            className="teamlogo"
            alt={`latest match ${competingTeam}`}
          />
        </div>
        <hr className="seperator" />
        <div className="secondsession">
          <p className="innings">First Innings</p>
          <p className="inningsvalue">{firstInnings}</p>
          <p className="innings">Second Innings</p>
          <p className="inningsvalue">{secondInnings}</p>
          <p className="innings">Man Of The Match</p>
          <p className="inningsvalue">{manOfTheMatch}</p>
          <p className="innings">Umpires</p>
          <p className="inningsvalue">{umpires}</p>
        </div>
      </div>
    </div>
  )
}
export default LatestMatch
