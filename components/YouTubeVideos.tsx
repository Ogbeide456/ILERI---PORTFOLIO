'use client';
import { useEffect, useState } from 'react';

type Video = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
};

// Fallback sample videos shown when no API key is provided
const sampleVideos: Video[] = [
  {
    id: 'dQw4w9WgXcQ',
    title: 'Featured Video 1',
    description: 'Explore my YouTube content, tech tutorials, and project walkthroughs.',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
  },
];

export default function YouTubeVideos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const channelHandle = process.env.YOUTUBE_CHANNEL_HANDLE;

    if (!apiKey || !channelHandle) {
      setVideos(sampleVideos);
      setLoading(false);
      return;
    }

    async function fetchVideos() {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&forHandle=${channelHandle.replace('@', '')}&part=snippet,id&order=date&maxResults=6&type=video`
        );
        if (!response.ok) {
          throw new Error('Failed to fetch videos from YouTube');
        }
        const data = await response.json();
        const items = data.items.map((item: any) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          description: item.snippet.description,
          thumbnail: item.snippet.thumbnails.medium.url,
        }));
        setVideos(items);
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
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <h4 className="video-title">{video.title}</h4>
            <p className="video-desc">{video.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
