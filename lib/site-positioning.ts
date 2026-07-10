/**
 * Canonical positioning — single source for hero copy, metadata, JSON-LD, and llms.txt.
 */

import { BOOK_CALENDAR_HREF, SOCIAL } from "@/lib/content";

export const POSITIONING_EYEBROW =
  "Semiconductor Executive | Two Decades in Silicon Engineering | Open-Source Builder";

export const POSITIONING_HERO_LINE =
  "Building infrastructure that reduces risk, accelerates development, and lowers cost.";

export const POSITIONING_JOB_TITLE = "Semiconductor Engineering Executive";

export const SITE_ENTITY_SHORT_TAGLINE =
  "Semiconductor Engineering Executive — open silicon infrastructure, Verilator, and Pavona.";

export const SITE_ENTITY_PERSON_DESCRIPTION =
  "Semiconductor engineering executive with more than twenty years in silicon engineering, EDA, and secure silicon systems. Open-source contributor to Verilator and Pavona.";

export const SITE_ENTITY_DISAMBIGUATING_DESCRIPTION =
  "Semiconductor engineering executive and open-source silicon infrastructure contributor (Verilator, Pavona). MBA from the University of Chicago Booth School of Business.";

export const SITE_ENTITY_KNOWS_ABOUT = [
  "Semiconductor engineering",
  "Design verification",
  "Open-source EDA",
  "Verilator",
  "Coverage instrumentation",
  "Secure silicon",
  "RISC-V",
  "pyUVM",
] as const;

export const LEGAL_LAST_UPDATED = "July 2026";

export const CONTACT_CHANNELS = {
  scheduleCall: BOOK_CALENDAR_HREF,
  linkedin: SOCIAL.linkedin,
} as const;
