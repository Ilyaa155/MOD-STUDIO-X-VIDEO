import type { TimelineClip, Track } from './model';
import { clipEnd, clipDuration } from './model';

export type TimelineLayoutItem = {
  clip: TimelineClip;
  left: number;
  width: number;
};

/** Converts seconds to pixels and clips to render-ready timeline geometry. */
export const layoutTrack = (
  track: Track,
  clips: TimelineClip[],
  pixelsPerSecond: number,
): TimelineLayoutItem[] => clips
  .filter(clip => clip.trackId === track.id)
  .sort((a, b) => a.start - b.start)
  .map(clip => ({
    clip,
    left: clip.start * pixelsPerSecond,
    width: Math.max(8, clipDuration(clip) * pixelsPerSecond),
  }));

export const projectEnd = (clips: TimelineClip[]): number =>
  clips.reduce((end, clip) => Math.max(end, clipEnd(clip)), 0);
