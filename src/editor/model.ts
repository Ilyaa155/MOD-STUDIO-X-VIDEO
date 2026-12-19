export type MediaKind = 'video' | 'audio';

export type Track = {
  id: string;
  name: string;
  kind: MediaKind;
  muted: boolean;
  locked: boolean;
  volume: number;
};

export type TimelineClip = {
  id: string;
  trackId: string;
  name: string;
  kind: MediaKind;
  url: string;
  /** Timeline position in seconds. */
  start: number;
  /** Source-media in/out points in seconds. */
  sourceIn: number;
  sourceOut: number;
  /** Playback multiplier; 1 is normal speed. */
  speed: number;
  volume: number;
  muted: boolean;
};

export type EditorProject = {
  format: 'MOD-STUDIO-X-VIDEO';
  version: 2;
  name: string;
  tracks: Track[];
  clips: TimelineClip[];
  playhead: number;
};

export const createTrack = (kind: MediaKind, index: number): Track => ({
  id: crypto.randomUUID(),
  name: `${kind === 'video' ? 'Видео' : 'Аудио'} ${index}`,
  kind,
  muted: false,
  locked: false,
  volume: 1,
});

export const clipDuration = (clip: TimelineClip): number =>
  Math.max(0, (clip.sourceOut - clip.sourceIn) / Math.max(0.01, clip.speed));

export const clipEnd = (clip: TimelineClip): number => clip.start + clipDuration(clip);

export const createTimelineClip = (input: {
  id?: string;
  trackId: string;
  name: string;
  kind: MediaKind;
  url: string;
  duration: number;
  start?: number;
}): TimelineClip => ({
  id: input.id ?? crypto.randomUUID(),
  trackId: input.trackId,
  name: input.name,
  kind: input.kind,
  url: input.url,
  start: Math.max(0, input.start ?? 0),
  sourceIn: 0,
  sourceOut: Math.max(0, input.duration),
  speed: 1,
  volume: 1,
  muted: false,
});

/** Split without losing the exact source range on either side. */
export const splitClip = (clip: TimelineClip, at: number): [TimelineClip, TimelineClip] | null => {
  const end = clipEnd(clip);
  if (at <= clip.start + 0.01 || at >= end - 0.01) return null;
  const sourceCut = clip.sourceIn + (at - clip.start) * clip.speed;
  return [
    { ...clip, id: crypto.randomUUID(), sourceOut: sourceCut },
    { ...clip, id: crypto.randomUUID(), start: at, sourceIn: sourceCut },
  ];
};

/** Trim either edge while keeping the visible source content in sync. */
export const trimClip = (
  clip: TimelineClip,
  edge: 'start' | 'end',
  timelinePosition: number,
): TimelineClip => {
  const end = clipEnd(clip);
  if (edge === 'start') {
    const nextStart = Math.max(0, Math.min(end - 0.05, timelinePosition));
    const delta = nextStart - clip.start;
    return { ...clip, start: nextStart, sourceIn: Math.min(clip.sourceOut - 0.01, clip.sourceIn + delta * clip.speed) };
  }
  const nextEnd = Math.max(clip.start + 0.05, timelinePosition);
  return { ...clip, sourceOut: clip.sourceIn + (nextEnd - clip.start) * clip.speed };
};

export const snapPosition = (
  position: number,
  clips: TimelineClip[],
  excludeId: string,
  threshold = 0.12,
): number => {
  const targets = [0, ...clips.filter(c => c.id !== excludeId).flatMap(c => [c.start, clipEnd(c)])];
  let best = position;
  let distance = threshold;
  for (const target of targets) {
    const candidate = Math.abs(target - position);
    if (candidate < distance) {
      distance = candidate;
      best = target;
    }
  }
  return best;
};

export const moveClip = (
  clip: TimelineClip,
  start: number,
  clips: TimelineClip[],
  snap = true,
): TimelineClip => ({
  ...clip,
  start: Math.max(0, snap ? snapPosition(start, clips, clip.id) : start),
});

export const rippleDelete = (clips: TimelineClip[], clipId: string): TimelineClip[] => {
  const removed = clips.find(c => c.id === clipId);
  if (!removed) return clips;
  const removedEnd = clipEnd(removed);
  const length = clipDuration(removed);
  return clips
    .filter(c => c.id !== clipId)
    .map(c => c.trackId === removed.trackId && c.start >= removedEnd - 0.001
      ? { ...c, start: Math.max(0, c.start - length) }
      : c);
};

export const validateProject = (value: unknown): value is EditorProject => {
  if (!value || typeof value !== 'object') return false;
  const project = value as Partial<EditorProject>;
  return project.format === 'MOD-STUDIO-X-VIDEO'
    && project.version === 2
    && Array.isArray(project.tracks)
    && Array.isArray(project.clips)
    && project.clips.every(c => !!c && typeof c.id === 'string'
      && typeof c.trackId === 'string' && typeof c.start === 'number'
      && typeof c.sourceIn === 'number' && typeof c.sourceOut === 'number');
};
