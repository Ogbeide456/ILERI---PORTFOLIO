'use client';
import { useEffect, useState } from 'react';

type Video = {
  id: string;
  videoId?: string;
  caption: string;
  timestamp: string;
  videoUrl: string;
  embedUrl?: string;
  thumbnailUrl?: string;
  permalink?: string;
  platform?: 'youtube' | 'file';
};

// Fallback sample videos shown when API is unavailable
const sampleVideos: Video[] = [
  {
    id: 'dQw4w9WgXcQ',
    videoId: 'dQw4w9WgXcQ',
    title: 'Featured Video 1',
    caption: 'Explore my YouTube content, tech tutorials, and project walkthroughs.',
    description: 'Explore my YouTube content, tech tutorials, and project walkthroughs.',
    timestamp: '',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnailUrl: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
    permalink: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    platform: 'youtube',
  },
];

export default function YouTubeVideos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchVideos() {
      try {
        const response = await fetch('/api/youtube-videos');
        if (!response.ok) {
          throw new Error('Failed to fetch videos from API');
        }
        const data = await response.json();
        if (data.videos && data.videos.length > 0) {
          setVideos(data.videos);
        } else {
          setVideos(sampleVideos);
          if (data.error) setError(data.error);
        }
      } catch (err: any) {
        setError(err.message || 'An error occurred fetching YouTube videos');
        setVideos(sampleVideos);
      } finally {
        setLoading(false);
      }
    }

    fetchVideos();
  }, []);

  if (loading) {
    return <p className="videos-loading">Loading YouTube videos...</p>;
  }

  return (
    <div className="youtube-videos-container">
      {error && <p className="videos-error-msg">{error}</p>}
      <div className="videos-grid">
        {videos.map((video) => (
          <div key={video.id} className="video-card">
            <div className="video-embed">
              <iframe
                src={video.embedUrl || `https://www.youtube.com/embed/${video.videoId || video.id}`}
                title={video.caption || video.title || 'YouTube Video'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <h4 className="video-title">{video.caption || video.title || 'Untitled'}</h4>
            <p className="video-desc">{video.caption || video.description || ''}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
