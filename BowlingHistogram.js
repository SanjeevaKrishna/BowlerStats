import { useState } from 'react'

// ============================================================
// HISTOGRAM COMPONENT
// Shows each bowler's runs-per-over as colored bars
// W = wicket shown as red circle above the bar
// Circles below = bowler photo slots
// ============================================================

export default function BowlingHistogram({ team, matchId }) {
  const maxRuns = Math.max(...team.bowlers.flatMap(b => b.overs), 1)
  const CHART_HEIGHT = 200 // px

  return (
    <div className="innings-card">
      {/* Team Header */}
      <div
        className="innings-header"
        style={{ borderLeft: `4px solid ${team.color}` }}
      >
        <div className="innings-team-name" style={{ color: team.color }}>
          {team.shortName} — Bowling Figures
        </div>
        <div className="innings-score-badge">
          {team.score}
        </div>
      </div>

      {/* Histogram */}
      <div className="histogram-container">
        <div className="histogram-scroll">
          {/* Bars */}
          <div className="histogram-bars">
            {team.bowlers.map((bowler) =>
              bowler.overs.map((runs, overIdx) => {
                const barHeight = Math.max((runs / maxRuns) * CHART_HEIGHT, 8)
                const isWicket = bowler.wickets[overIdx] === 1

                return (
                  <div
                    key={`${bowler.id}-${overIdx}`}
                    className="bar-wrapper tooltip-container"
                  >
                    {/* Wicket badge */}
                    {isWicket && (
                      <div className="wicket-badge">W</div>
                    )}
                    {/* Run label */}
                    <div className="bar-label">{runs}</div>
                    {/* The bar itself */}
                    <div
                      className="bar"
                      style={{
                        height: `${barHeight}px`,
                        background: `linear-gradient(180deg, ${team.color} 0%, ${team.color}99 100%)`,
                        borderTop: `3px solid ${team.color}`,
                      }}
                    />
                    {/* Tooltip on hover */}
                    <div className="tooltip">
                      {bowler.shortName} — Over {overIdx + 1}: {runs} runs{isWicket ? ' (W)' : ''}
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {/* Bowler Photo Circles */}
          <BowlerPhotosRow bowlers={team.bowlers} teamColor={team.color} matchId={matchId} />
        </div>
      </div>

      {/* Match Description */}
      {team.inningsDescription && (
        <div className="match-description-box">
          📝 {team.inningsDescription}
        </div>
      )}
    </div>
  )
}

// ============================================================
// BOWLER PHOTOS ROW
// Shows circles below the histogram for bowler photos
// If no photo uploaded, shows initials + "Add Photo" hint
// ============================================================

function BowlerPhotosRow({ bowlers, teamColor, matchId }) {
  return (
    <div className="bowler-photos-row" style={{ marginTop: '60px' }}>
      {bowlers.map((bowler) => (
        <BowlerPhotoSlot
          key={bowler.id}
          bowler={bowler}
          teamColor={teamColor}
          matchId={matchId}
        />
      ))}
    </div>
  )
}

function BowlerPhotoSlot({ bowler, teamColor, matchId }) {
  const [imgError, setImgError] = useState(false)
  const photoPath = bowler.photoFile
    ? `/photos/${matchId}/${bowler.photoFile}`
    : null

  const initials = bowler.shortName
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="bowler-photo-slot">
      <div
        className="bowler-avatar"
        style={{ borderColor: teamColor }}
        title={bowler.photoUploaded ? bowler.name : `Upload: /public/photos/${matchId}/${bowler.photoFile}`}
      >
        {photoPath && !imgError ? (
          <img
            src={photoPath}
            alt={bowler.name}
            onError={() => setImgError(true)}
          />
        ) : (
          <span style={{ fontSize: '0.9rem', color: teamColor, fontWeight: 700 }}>
            {initials}
          </span>
        )}
      </div>
      <div className="bowler-name-label">{bowler.shortName}</div>
    </div>
  )
}
