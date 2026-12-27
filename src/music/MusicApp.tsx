import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { COLLECTIONS, TRACKS, type CollectionId, type Track } from './tracks';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function MusicApp() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeCollection, setActiveCollection] = useState<CollectionId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.9);

  const visibleTracks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return TRACKS.filter((track) => {
      if (activeCollection !== 'all' && track.collection !== activeCollection) return false;
      if (!query) return true;
      return `${track.title} ${track.collectionLabel}`.toLowerCase().includes(query);
    });
  }, [activeCollection, searchQuery]);

  const playTrack = useCallback((track: Track) => {
    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(0);
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = track.url;
    audio.volume = volume;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [volume]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack) {
      const first = visibleTracks[0] ?? TRACKS[0];
      if (first) playTrack(first);
      return;
    }

    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [currentTrack, playTrack, visibleTracks]);

  const stepTrack = useCallback(
    (direction: 1 | -1) => {
      const pool = visibleTracks.length > 0 ? visibleTracks : TRACKS;
      if (pool.length === 0) return;

      if (isShuffle && pool.length > 1) {
        const candidates = pool.filter((t) => t.id !== currentTrack?.id);
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        if (pick) playTrack(pick);
        return;
      }

      const idx = currentTrack ? pool.findIndex((t) => t.id === currentTrack.id) : -1;
      const nextIdx =
        idx === -1 ? 0 : (idx + direction + pool.length) % pool.length;
      const nextTrack = pool[nextIdx];
      if (nextTrack) playTrack(nextTrack);
    },
    [currentTrack, isShuffle, playTrack, visibleTracks]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  const isFiltered = activeCollection !== 'all' || searchQuery.trim().length > 0;
  const countLabel = `${visibleTracks.length} ${visibleTracks.length === 1 ? 'track' : 'tracks'}`;

  return (
    <>
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => stepTrack(1)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <header className="shell topbar">
        <a className="wordmark" href="../" aria-label="Back to Nick Salve home">
          <span className="mark" aria-hidden="true">
            N
          </span>
          <span className="wordmark-text">
            <span>Nick Salve</span>
            <span className="wordmark-tagline">Software Engineer | Filmmaker | Sustainability</span>
          </span>
        </a>
        <nav className="topnav" aria-label="Main navigation">
          <a href="../">← All projects</a>
          <span className="availability">Music archive</span>
        </nav>
      </header>

      <main className="music-main">
        <section className="shell hero music-hero" aria-labelledby="music-title">
          <div>
            <p className="eyebrow">Audio archive / originals &amp; mashups</p>
            <h1 id="music-title">
              Turn it up.
              <br />
              <em>Press play.</em>
            </h1>
            <p className="hero-copy">
              Years of originals, mashups, live sets, and late-night experiments pulled straight from
              the archive.
            </p>
          </div>
          <div className="hero-aside" aria-hidden="true">
            <div className="slate-clapper" />
            <div className="slate-content">
              <div className="slate-meta">
                <span>NS / MUSIC</span>
                <span>{COLLECTIONS.length - 1} SETS</span>
              </div>
              <span className="hero-number">
                <span>{TRACKS.length}</span>
                <small>tracks in the vault</small>
              </span>
              <div className="slate-footer">
                <span>SIDE A</span>
                <span>STEREO</span>
              </div>
            </div>
          </div>
        </section>

        <section className="shell music-list-section" aria-labelledby="library-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">The tracklist</p>
              <h2 id="library-title">Pick a song.</h2>
            </div>
            <p className="project-total">
              <strong>{countLabel}</strong> {isFiltered ? 'matching your filters' : 'ready to stream'}
            </p>
          </div>

          <div className="toolbar">
            <div className="filters" role="group" aria-label="Filter collections">
              {COLLECTIONS.map((col) => (
                <button
                  key={col.value}
                  className="filter"
                  type="button"
                  aria-pressed={activeCollection === col.value}
                  onClick={() => setActiveCollection(col.value)}
                >
                  {col.label}
                </button>
              ))}
            </div>
            <label className="search">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.2 4.2" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Find a track..."
                autoComplete="off"
                aria-label="Search tracks"
              />
            </label>
          </div>

          {visibleTracks.length > 0 ? (
            <div className="track-list">
              {visibleTracks.map((track, idx) => {
                const isActive = currentTrack?.id === track.id;
                return (
                  <div
                    key={track.id}
                    className={`track-row${isActive ? ' is-active' : ''}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      if (isActive) {
                        togglePlay();
                      } else {
                        playTrack(track);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (isActive) {
                          togglePlay();
                        } else {
                          playTrack(track);
                        }
                      }
                    }}
                  >
                    <span className="track-index" aria-hidden="true">
                      {isActive && isPlaying ? '❚❚' : isActive ? '▶' : String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="track-meta">
                      <span className="track-title">{track.title}</span>
                      <span className="track-collection">{track.collectionLabel}</span>
                    </span>
                    <span className="track-format">{track.format}</span>
                    <a
                      className="track-download"
                      href={track.url}
                      download
                      title={`Download ${track.title}`}
                      aria-label={`Download ${track.title}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      ↓
                    </a>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="empty-state" role="status">
              No tracks match that search.
            </p>
          )}
        </section>
      </main>

      <div className="player-bar" role="region" aria-label="Audio player">
        <div className="shell player-inner">
          <div className="now-playing">
            <div className="now-playing-label">
              {currentTrack ? (isPlaying ? 'Now playing' : 'Paused') : 'Ready'}
            </div>
            <div className="now-playing-title">
              {currentTrack ? currentTrack.title : 'Pick any track to start'}
            </div>
          </div>

          <div className="player-controls">
            <div className="control-buttons">
              <button
                type="button"
                className={`ctrl-btn${isShuffle ? ' is-active' : ''}`}
                aria-label="Toggle shuffle"
                aria-pressed={isShuffle}
                onClick={() => setIsShuffle((prev) => !prev)}
                title="Shuffle"
              >
                ⇄
              </button>
              <button
                type="button"
                className="ctrl-btn"
                aria-label="Previous track"
                onClick={() => stepTrack(-1)}
                title="Previous"
              >
                ⏮
              </button>
              <button
                type="button"
                className="ctrl-btn is-primary"
                aria-label={isPlaying ? 'Pause' : 'Play'}
                onClick={togglePlay}
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? '❚❚' : '▶'}
              </button>
              <button
                type="button"
                className="ctrl-btn"
                aria-label="Next track"
                onClick={() => stepTrack(1)}
                title="Next"
              >
                ⏭
              </button>
            </div>
            <div className="scrub-row">
              <span>{formatTime(currentTime)}</span>
              <input
                className="scrub-input"
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={Math.min(currentTime, duration || 0)}
                aria-label="Seek"
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setCurrentTime(next);
                  if (audioRef.current) {
                    audioRef.current.currentTime = next;
                  }
                }}
              />
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="player-extra">
            <span aria-hidden="true" style={{ color: 'var(--muted)', fontSize: 12 }}>
              Vol
            </span>
            <input
              className="volume-input"
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={volume}
              aria-label="Volume"
              onChange={(e) => setVolume(Number(e.target.value))}
            />
          </div>
        </div>
      </div>
    </>
  );
}
