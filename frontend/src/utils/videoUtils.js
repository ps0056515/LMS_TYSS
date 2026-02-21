/**
 * Video embed utilities — YouTube, Vimeo, timestamps, playlist index.
 * Ensures lesson-specific videos load (timestamp or playlist index), not generic content.
 */

/**
 * Build embed URL for a lesson's video.
 * @param {string} url - videoUrl from lesson (watch, embed, playlist, vimeo)
 * @param {object} opts - { startSeconds, playlistIndex }
 * @returns {{ type: 'iframe'|'video', src: string } | null}
 */
export function getVideoEmbed(url, opts = {}) {
  if (!url) return null;
  const u = String(url).trim();
  const { startSeconds, playlistIndex } = opts;

  // YouTube watch: https://youtube.com/watch?v=ID&t=85 or youtu.be/ID?t=85
  const ytWatch = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
  if (ytWatch) {
    const vidId = ytWatch[1];
    const tMatch = u.match(/[?&]t=(\d+)/);
    const start = startSeconds ?? (tMatch ? parseInt(tMatch[1], 10) : null);
    let src = `https://www.youtube.com/embed/${vidId}?rel=0`;
    if (start != null) src += `&start=${start}`;
    return { type: 'iframe', src };
  }

  // YouTube playlist: use index to start at specific video
  const ytPlaylist = u.match(/[?&]list=([a-zA-Z0-9_-]+)/);
  if (ytPlaylist) {
    let src = `https://www.youtube.com/embed/videoseries?list=${ytPlaylist[1]}`;
    if (playlistIndex != null) src += `&index=${playlistIndex}`;
    return { type: 'iframe', src };
  }

  const vimeo = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { type: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}` };
  return { type: 'video', src: u };
}
