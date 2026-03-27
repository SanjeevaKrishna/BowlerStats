// ============================================================
// HOMEPAGE - index.js
// Shows today's live/current match + list of previous matches
// All data comes from /data/matches.json
// ============================================================

import { promises as fs } from 'fs'
import path from 'path'
import Link from 'next/link'

import SEOHead from '../components/SEOHead'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SponsorBanner from '../components/SponsorBanner'
import BowlingHistogram from '../components/BowlingHistogram'
import Poll from '../components/Poll'
import AdBlock from '../components/AdBlock'

export default function Home({ data }) {
  const { siteInfo, currentMatch, previousMatches } = data

  return (
    <>
      <SEOHead
        title={`${currentMatch.matchName} — Live Bowling Stats`}
        description={`Live bowling figures for ${currentMatch.matchName} at ${currentMatch.venue}. Histogram charts of every bowler's performance.`}
        matchName={currentMatch.matchName}
        venue={currentMatch.venue}
        date={currentMatch.date}
        siteInfo={siteInfo}
      />

      <Header siteInfo={siteInfo} />

      {/* ---- MATCH HERO ---- */}
      <div className="match-hero">
        <div className="match-hero-inner">
          {currentMatch.isLive && (
            <div className="live-badge">
              <div className="live-dot" />
              LIVE
            </div>
          )}
          <h1 className="match-title">{currentMatch.matchName}</h1>
          <p className="match-meta">
            {currentMatch.tournament} &bull; {currentMatch.venue} &bull; {currentMatch.date} {currentMatch.time}
          </p>
          {currentMatch.result && (
            <span className="result-badge">{currentMatch.result}</span>
          )}
          <div className="match-scores">
            <div className="team-score-chip">
              {currentMatch.teamA.shortName}: <strong>{currentMatch.teamA.score}</strong>{' '}
              <span>({currentMatch.teamA.overs} ov)</span>
            </div>
            <div className="team-score-chip">
              {currentMatch.teamB.shortName}: <strong>{currentMatch.teamB.score}</strong>{' '}
              <span>({currentMatch.teamB.overs} ov)</span>
            </div>
          </div>
        </div>
      </div>

      {/* ---- SPONSOR BANNER (below match name) ---- */}
      <SponsorBanner sponsor={currentMatch.localSponsor} />

      {/* ---- TOP AD ---- */}
      <div className="main-content" style={{ paddingBottom: 0, paddingTop: 16 }}>
        <AdBlock slot="top" />
      </div>

      <main className="main-content">

        {/* ====== BOWLING HISTOGRAMS ====== */}
        <section className="page-section">
          <h2 className="section-title">🎯 Bowling Performance</h2>
          <p className="section-subtitle">Each bar = runs given in that over. W circle = wicket taken.</p>

          {/* Team A Bowling */}
          <BowlingHistogram team={currentMatch.teamA} matchId={currentMatch.id} />

          {/* Mid Ad */}
          <AdBlock slot="mid" style={{ margin: '24px auto' }} />

          {/* Team B Bowling */}
          <BowlingHistogram team={currentMatch.teamB} matchId={currentMatch.id} />
        </section>

        {/* ====== POLL ====== */}
        <section className="page-section">
          <h2 className="section-title">🗳️ Fan Poll</h2>
          <Poll poll={currentMatch.poll} matchId={currentMatch.id} />
        </section>

        {/* ====== PREVIOUS MATCHES ====== */}
        <section className="page-section">
          <h2 className="section-title">📁 Previous Matches</h2>
          <p className="section-subtitle">Click any match to see full bowling stats</p>

          <div className="prev-match-grid">
            {previousMatches.map((match) => (
              <Link key={match.id} href={`/match/${match.id}`} passHref>
                <div className="prev-match-card">
                  <div className="prev-match-name">{match.matchName}</div>
                  <div className="prev-match-meta">
                    {match.tournament} &bull; {match.date}
                  </div>
                  <div className="prev-match-meta" style={{ marginTop: 4 }}>
                    📍 {match.venue}
                  </div>
                  {match.result && (
                    <div className="prev-match-result" style={{ marginTop: 8 }}>
                      🏆 {match.result}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: 16, textAlign: 'center' }}>
            <Link
              href="/matches"
              style={{
                color: '#f59e0b',
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 600,
                fontSize: '1rem'
              }}
            >
              View All Matches →
            </Link>
          </div>
        </section>

        {/* ====== ABOUT SNIPPET ====== */}
        <section className="page-section">
          <div className="about-section">
            <h2>Why BowlerFocus?</h2>
            <p>
              Most cricket websites show you batter scores. We believe bowlers deserve equal attention.
              Our histogram charts show exactly how many runs each bowler conceded per over —
              making it easy to see who was economical and who took crucial wickets.
              Updated live during every match.
            </p>
          </div>
        </section>

        {/* Bottom Ad */}
        <AdBlock slot="bottom" />

      </main>

      <Footer siteInfo={siteInfo} />
    </>
  )
}

// ============================================================
// getStaticProps — Reads your JSON file at build time
// Vercel re-builds automatically when you push to GitHub
// ============================================================
export async function getStaticProps() {
  const filePath = path.join(process.cwd(), 'data', 'matches.json')
  const raw = await fs.readFile(filePath, 'utf-8')
  const data = JSON.parse(raw)

  return {
    props: { data },
    // Rebuild page every 60 seconds for near-live updates
    revalidate: 60
  }
}
