import type { SimpleIcon } from "simple-icons";
import {
  siGithub,
  siGooglecalendar,
  siMedium,
  siRss,
  siYoutube,
} from "simple-icons/icons";

export const simpleSocialIcons = {
  github: siGithub,
  medium: siMedium,
  youtube: siYoutube,
  calendar: siGooglecalendar,
  rss: siRss,
} as const satisfies Record<string, SimpleIcon>;

export type SimpleSocialIconKey = keyof typeof simpleSocialIcons;

export function getSimpleSocialIcon(key: SimpleSocialIconKey): SimpleIcon {
  return simpleSocialIcons[key];
}
