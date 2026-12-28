const fs = require('fs');
const https = require('https');
const path = require('path');

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function main() {
  // Read API key / playlist config from .env.local so no secret is hardcoded here.
  const envContent = fs.readFileSync('.env.local', 'utf8');
  const apiKeyMatch = envContent.match(/^YOUTUBE_API_KEY=(.+)$/m);
  const playlistMatch = envContent.match(/^YOUTUBE_UPLOADS_PLAYLIST_ID=(.+)$/m);
  if (!apiKeyMatch) throw new Error('YOUTUBE_API_KEY not found in .env.local');

  const apiKey = apiKeyMatch[1].trim();
  const playlistId = (playlistMatch && playlistMatch[1]) ? playlistMatch[1].trim() : null;

  let pageToken = '';
  const videos = [];
  let pageCount = 0;

  do {
    const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    url.searchParams.set('part', 'snippet,contentDetails');
    if (playlistId) url.searchParams.set('playlistId', playlistId);
    url.searchParams.set('maxResults', '50');
    url.searchParams.set('key', apiKey);
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    const json = await fetchJson(url.toString());
    const items = Array.isArray(json.items) ? json.items : [];

    for (const item of items) {
      const videoId = item.contentDetails.videoId || item.snippet.resourceId.videoId;
      if (!videoId) continue;

      const title = typeof item.snippet.title === 'string' ? item.snippet.title : 'YouTube video';
      const description = typeof item.snippet.description === 'string' ? item.snippet.description : '';
      const caption = description.trim() ? `${title}\n\n${description}` : title;
      const timestamp =
        item.contentDetails.videoPublishedAt || item.snippet.publishedAt || '';
      const thumbs = item.snippet.thumbnails || {};
      const thumbnailUrl =
        thumbs.maxres?.url ||
        thumbs.standard?.url ||
        thumbs.high?.url ||
        thumbs.medium?.url ||
        thumbs.default?.url ||
        undefined;

      videos.push({
        id: String(videoId),
        videoId: String(videoId),
        caption,
        timestamp: String(timestamp),
        videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
        embedUrl: `https://www.youtube.com/embed/${videoId}`,
        thumbnailUrl,
        permalink: `https://www.youtube.com/watch?v=${videoId}`,
        platform: 'youtube',
      });
    }

    pageToken = typeof json.nextPageToken === 'string' ? json.nextPageToken : '';
    pageCount++;
    console.log(`Page ${pageCount}: fetched ${items.length} items (total ${videos.length})`);
  } while (pageToken);

  videos.sort(
    (left, right) => Date.parse(right.timestamp) - Date.parse(left.timestamp)
  );

  const outPath = path.join(process.cwd(), 'public', 'youtube-videos.json');
  fs.writeFileSync(outPath, JSON.stringify({ videos }, null, 2) + '\n');
  console.log(`\nWrote ${videos.length} videos to ${outPath}`);
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
