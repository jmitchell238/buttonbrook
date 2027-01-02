/** The songs (credits in tracks.json, written by games-refresh/tools/get_music.py) and which of them play when. */
import type { Place } from './jukebox';
import tracks from '../audio/tracks.json';

export interface Song { id: string; file: string; title: string; author: string; source: string; license: string; licenseUrl: string; changes: string }
export const SONGS: readonly Song[] = tracks;

export const PLACES: Record<'day' | 'night', Place> = {
  day: { ids: ['porch-swing-days-slower', 'pepper-s-theme', 'cattails', 'on-my-way', 'autumn-day', 'sunshine-version-2', 'clear-air'], gap: [20, 60] },
  night: { ids: ['windswept', 'clear-air', 'porch-swing-days-slower', 'pepper-s-theme'], gap: [20, 60] },
};

export const songFiles = (base: string): Record<string, string> => Object.fromEntries(SONGS.map((s) => [s.id, base + s.file]));
