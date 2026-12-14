'use client';

import { useEffect, useMemo, useState } from 'react';

type VideoItem = {
  id: string;
  videoId?: string;
  caption: string;
  timestamp: string;
  videoUrl: string;
  embedUrl?: string;
  thumbnailUrl?: string;
  permalink?: string;
};

type ApiResponse = {
  videos: VideoItem[];
  error?: string;
};

const VIDEOS_PER_PAGE = 6;

function getTitle(video: VideoItem) {
  return video.caption.split('\n').map((line) => line.trim()).find(Boolean) || 'YouTube video';
}

function getDescription(video: VideoItem) {
  return video.caption.split('\n').map((line) => line.trim()).filter(Boolean).slice(1).join(' ');
}

function getYouTubeId(video: VideoItem) {
  if (video.videoId) return video.videoId;
  const source = video.embedUrl || video.videoUrl || '';
  return source.match(/(?:embed\/|v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/)?.[1] || null;
}

function formatDate(value: string) {
  if (!value) return 'Date unavailable';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function YouTubeVideos() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    async function loadVideos() {
      try {
        const response = await fetch('/api/youtube-videos', { signal: controller.signal });
        if (!response.ok) throw new Error(`Could not load videos (${response.status}).`);

        const data: ApiResponse = await response.json();
        setVideos(Array.isArray(data.videos) ? data.videos : []);
        setError(data.error || null);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : 'Failed to load videos.');
          setVideos([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadVideos();
    return () => controller.abort();
  }, []);

  const totalPages = Math.max(1, Math.ceil(videos.length / VIDEOS_PER_PAGE));
  const currentVideo = videos[currentIndex];
  const currentYouTubeId = currentVideo ? getYouTubeId(currentVideo) : null;
  const pageStart = (page - 1) * VIDEOS_PER_PAGE;
  const pageVideos = videos.slice(pageStart, pageStart + VIDEOS_PER_PAGE);
  const pageNumbers = useMemo(() => Array.from({ length: totalPages }, (_, index) => index + 1), [totalPages]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const selectVideo = (index: number) => {
    setCurrentIndex(index);
    setPage(Math.floor(index / VIDEOS_PER_PAGE) + 1);
  };

  if (loading) return <div className="videos-status">Loading YouTube videos...</div>;

  if (!currentVideo || !currentYouTubeId) {
    return (
      <div className="videos-status videos-status-error">
        <p>No YouTube videos are available to display right now.</p>
        {error ? <p className="videos-status-detail">{error}</p> : null}
      </div>
    );
  }

  const currentTitle = getTitle(currentVideo);
  const currentDescription = getDescription(currentVideo);

  return (
    <div className="youtube-videos">
      <div className="video-player-shell video-watch-shell">
        <div className="youtube-player-frame">
          {/* YouTube supplies its own controls; the surrounding UI only selects videos. */}
          <iframe
            key={currentYouTubeId}
            src={`https://www.youtube.com/embed/${currentYouTubeId}?controls=1&rel=0&playsinline=1`}
            title={currentTitle}
            className="youtube-video-el"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        <div className="video-watch-meta">
          <h3 className="video-watch-title">{currentTitle}</h3>
          <div className="video-watch-submeta">
            <span className="timeline-date">{formatDate(currentVideo.timestamp)}</span>
            <span className="video-watch-sep" aria-hidden="true">•</span>
            <span className="video-count">{currentIndex + 1} of {videos.length}</span>
            {currentVideo.permalink ? (
              <>
                <span className="video-watch-sep" aria-hidden="true">•</span>
                <a href={currentVideo.permalink} target="_blank" rel="noopener noreferrer" className="video-permalink">
                  View on YouTube
                </a>
              </>
            ) : null}
          </div>
          {currentDescription ? <p className="video-watch-description">{currentDescription}</p> : null}
        </div>
      </div>

      <div className="video-grid-header">
        <div>
          <h4 className="video-playlist-heading">Latest Videos</h4>
          <p className="videos-status-detail">Browse all videos from latest to oldest.</p>
        </div>
        <span className="video-count">Page {page} of {totalPages}</span>
      </div>

      <div className="portfolio-grid video-cards-grid" aria-label="YouTube videos">
        {pageVideos.map((video, indexOnPage) => {
          const index = pageStart + indexOnPage;
          const title = getTitle(video);
          const description = getDescription(video);
          const active = index === currentIndex;

          return (
            <article key={video.id || `${video.timestamp}-${index}`} className={`portfolio-card video-card ${active ? 'active' : ''}`}>
              <button
                type="button"
                className="video-card-media-btn"
                onClick={() => selectVideo(index)}
                aria-label={`Watch ${title}`}
                aria-pressed={active}
              >
                <div className="portfolio-media video-card-media">
                  {video.thumbnailUrl ? (
                    <img src={video.thumbnailUrl} alt="" loading="lazy" />
                  ) : (
                    <div className="video-card-thumb-fallback" aria-hidden="true">▶</div>
                  )}
                  <span className="video-card-play-overlay" aria-hidden="true">▶</span>
                </div>
              </button>
              <div className="portfolio-card-body video-card-body">
                <div className="video-card-meta-row">
                  <span className="timeline-date">{formatDate(video.timestamp)}</span>
                  {active ? <span className="timeline-pill">NOW PLAYING</span> : null}
                </div>
                <h3 className="portfolio-card-title video-card-title">{title}</h3>
                {description ? <p className="portfolio-card-description video-card-description">{description}</p> : null}
                <button type="button" className="portfolio-view-more video-watch-more" onClick={() => selectVideo(index)}>
                  Watch <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {totalPages > 1 ? (
        <div className="video-pagination" aria-label="Video pagination">
          <button type="button" className="video-control-btn video-page-btn" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page <= 1} aria-label="Previous page">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </button>
          <div className="video-page-numbers">
            {pageNumbers.map((number) => (
              <button
                key={number}
                type="button"
                className={`video-page-number ${number === page ? 'active' : ''}`}
                onClick={() => setPage(number)}
                aria-label={`Go to page ${number}`}
                aria-current={number === page ? 'page' : undefined}
              >
                {number}
              </button>
            ))}
          </div>
          <button type="button" className="video-control-btn video-page-btn" onClick={() => setPage((value) => Math.min(totalPages, value + 1))} disabled={page >= totalPages} aria-label="Next page">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      ) : null}

      {error ? <p className="videos-status-detail videos-inline-error">{error}</p> : null}
    </div>
  );
}
