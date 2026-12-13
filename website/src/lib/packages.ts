import { cache } from "react";
import { supabaseAdmin } from "./supabase";
import { getPriceInfo } from "./pricing";

export type PackageType = "test_series" | "video_course" | "combo_bundle" | "mentorship" | string;

// Product types whose package_includes rows grant access to the included
// packages when owned (as opposed to being purely informational, like
// Premium Bundle's rows used only for the savings calculation).
const ENTITLEMENT_GRANTING_TYPES = new Set<PackageType>(["combo_bundle", "mentorship"]);

export type Package = {
  id: string;
  package_name: string;
  description: string | null;
  price: number;
  package_type: PackageType;
  total_tests: number | null;
  total_questions: number | null;
  access_valid_till: string | null;
  validity_days: number | null;
  metadata: Record<string, unknown> | null;
  sort_order: number;
  is_active: boolean;
  founding_price: number | null;
  regular_price: number | null;
  founding_ends_at: string | null;
  seats_total: number | null;
  slug: string | null;
  image_url: string | null;
  highlights: string[];
  curriculum: { title: string }[];
  faq: { question: string; answer: string }[];
};

/** Which exam page / menu a product is sold under (packages.metadata.exam_tab, schema-phase47). */
export type ExamTab = "lower" | "tri" | "uksssc" | "upper" | "individual";
export const EXAM_TABS: ExamTab[] = ["lower", "tri", "uksssc", "upper", "individual"];

export function examTab(pkg: Pick<Package, "metadata">): ExamTab | null {
  const t = pkg.metadata?.exam_tab;
  return typeof t === "string" && (EXAM_TABS as string[]).includes(t) ? (t as ExamTab) : null;
}

/** metadata.sale_ends_at: the moment a product stops being sold (null = no end). */
export function saleEndsAt(pkg: Pick<Package, "metadata">): Date | null {
  const v = pkg.metadata?.sale_ends_at;
  if (typeof v !== "string" || !v.trim()) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Still for sale now: no sale_ends_at, or it is in the future. Buyers keep access either way. */
export function isOnSale(pkg: Pick<Package, "metadata">, now = Date.now()): boolean {
  const end = saleEndsAt(pkg);
  return !end || end.getTime() > now;
}

/**
 * Shown in product lists and menus: has a slug, metadata.listed isn't false,
 * and it is still on sale. An unlisted product keeps its page and its buyers'
 * access (it stays is_active); it just isn't offered any more.
 */
export function isListed(pkg: Pick<Package, "metadata" | "slug">, now = Date.now()): boolean {
  return !!pkg.slug && pkg.metadata?.listed !== false && isOnSale(pkg, now);
}

/** metadata.card_label: a small label on the card, e.g. "Upper PCS · 29 Nov". */
export function cardLabel(pkg: Pick<Package, "metadata">): string | null {
  const v = pkg.metadata?.card_label;
  return typeof v === "string" && v.trim() ? v.trim() : null;
}

export type PackageInclude = {
  combo_package_id: string;
  included_package_id: string;
};

export type Enrollment = {
  id: string;
  user_id: string;
  package_id: string;
  status: string;
  access_valid_till: string | null;
  attempts_used: Record<string, unknown> | null;
  created_at: string;
};

const PACKAGE_COLUMNS =
  "id, package_name, description, price, package_type, total_tests, total_questions, access_valid_till, validity_days, metadata, sort_order, is_active, founding_price, regular_price, founding_ends_at, seats_total, slug, image_url, highlights, curriculum, faq";

// React cache: one database read per page render, however many components ask.
export const getActivePackages = cache(async (): Promise<Package[]> => {
  const { data, error } = await supabaseAdmin()
    .from("packages")
    .select(PACKAGE_COLUMNS)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(`Could not load packages: ${error.message}`);
  return data ?? [];
});

// React cache: one database read per page render, however many components ask.
export const getPackageBySlug = cache(async (slug: string): Promise<Package | null> => {
  const { data, error } = await supabaseAdmin()
    .from("packages")
    .select(PACKAGE_COLUMNS)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error || !data) return null;
  return data;
});

// React cache: one database read per page render, however many components ask.
export const getPackageIncludes = cache(async (): Promise<PackageInclude[]> => {
  const { data, error } = await supabaseAdmin()
    .from("package_includes")
    .select("combo_package_id, included_package_id");

  if (error) throw new Error(`Could not load package_includes: ${error.message}`);
  return data ?? [];
});

// React cache: one database read per page render, however many components ask.
export const getUserActiveEnrollments = cache(async (userId: string): Promise<Enrollment[]> => {
  const today = new Date().toISOString().slice(0, 10);

  const { data, error } = await supabaseAdmin()
    .from("enrollments")
    .select("id, user_id, package_id, status, access_valid_till, attempts_used, created_at")
    .eq("user_id", userId)
    .eq("status", "active")
    .or(`access_valid_till.is.null,access_valid_till.gte.${today}`);

  if (error) throw new Error(`Could not load enrollments: ${error.message}`);
  return data ?? [];
});

/**
 * Package IDs the user has access to — direct enrollments, plus (for a
 * combo_bundle enrollment) every package it includes, and what those include. A package_includes
 * row is only entitlement-granting when its parent is a combo_bundle;
 * for a monolithic package like Premium Bundle, rows in that table are
 * informational only (used for the savings calculation below).
 */
export function getOwnedPackageIds(
  enrollments: Enrollment[],
  includes: PackageInclude[],
  allPackages: Package[]
): Set<string> {
  const owned = new Set<string>();
  const byId = new Map(allPackages.map((p) => [p.id, p]));

  // A bundle can include another bundle (3-Exam Complete → Lower PCS Complete →
  // CSAT for Lower PCS → its classes and tests), so expand until nothing new.
  const queue = enrollments.map((e) => e.package_id);
  while (queue.length) {
    const id = queue.shift()!;
    if (owned.has(id)) continue;
    owned.add(id);
    const pkg = byId.get(id);
    if (pkg && ENTITLEMENT_GRANTING_TYPES.has(pkg.package_type)) {
      for (const inc of includes) {
        if (inc.combo_package_id === id && !owned.has(inc.included_package_id)) queue.push(inc.included_package_id);
      }
    }
  }

  // A package can be "included with" others (metadata.included_with = slugs):
  // e.g. Premium / Complete Pack owners get the Revision Test Series and
  // Mock Mahasangram as products of their own (schema-phase38).
  const ownedSlugs = new Set(allPackages.filter((p) => owned.has(p.id) && p.slug).map((p) => p.slug as string));
  for (const p of allPackages) {
    const withSlugs = p.metadata?.included_with;
    if (Array.isArray(withSlugs) && withSlugs.some((slug) => ownedSlugs.has(String(slug)))) owned.add(p.id);
  }

  return owned;
}

/**
 * The enrollment that actually grants access to `packageId` — either a
 * direct enrollment on it, or (if none) a combo enrollment that includes
 * it. Used to show the real valid-till date for content reached via a
 * combo, since the enrollment row lives on the combo's package_id.
 */
export function getPackageAccessSource(
  packageId: string,
  enrollments: Enrollment[],
  includes: PackageInclude[]
): Enrollment | null {
  const direct = enrollments.find((e) => e.package_id === packageId);
  if (direct) return direct;

  // Walk up through the bundles that include it (a bundle can sit inside another).
  const seen = new Set([packageId]);
  let level = [packageId];
  while (level.length) {
    const parents = includes.filter((i) => level.includes(i.included_package_id) && !seen.has(i.combo_package_id)).map((i) => i.combo_package_id);
    const hit = enrollments.find((e) => parents.includes(e.package_id));
    if (hit) return hit;
    parents.forEach((id) => seen.add(id));
    level = parents;
  }
  return null;
}

export type Savings = { componentTotal: number; saving: number; savingPercent: number };

/**
 * Real saving vs buying a package's components separately, computed
 * purely from package_includes + live prices — never a stored/invented
 * number.
 */
export function computeSavings(
  pkg: Package,
  includes: PackageInclude[],
  allPackages: Package[]
): Savings | null {
  // metadata.separate_total (schema-phase47): the price of the parts that are really
  // sold on their own. false/0 = no saving shown (e.g. the TRI Add-on's videos and
  // mocks are not sold separately, so adding up their prices would be misleading).
  const separate = pkg.metadata?.separate_total;
  if (separate !== undefined && separate !== null) {
    const total = Number(separate);
    const saving = total - getPriceInfo(pkg).amount;
    if (!Number.isFinite(total) || total <= 0 || saving <= 0) return null;
    return { componentTotal: total, saving, savingPercent: Math.round((saving / total) * 100) };
  }

  const includedIds = includes
    .filter((i) => i.combo_package_id === pkg.id)
    .map((i) => i.included_package_id);
  if (includedIds.length === 0) return null;

  const byId = new Map(allPackages.map((p) => [p.id, p]));
  // Uses each package's current effective price (founding or regular,
  // whichever is active right now), so the saving shown always matches
  // what the components would actually cost bought separately today —
  // never a stale/static number.
  const componentTotal = includedIds.reduce((sum, id) => {
    const component = byId.get(id);
    return sum + (component ? getPriceInfo(component).amount : 0);
  }, 0);
  const saving = componentTotal - getPriceInfo(pkg).amount;
  if (componentTotal <= 0 || saving <= 0) return null;

  return { componentTotal, saving, savingPercent: Math.round((saving / componentTotal) * 100) };
}

/** For packages with a seat cap (e.g. mentorship) — every enrollment row for this package is a paid one, since enrollments are only ever created on successful payment. */
export async function getSeatsRemaining(packageId: string, seatsTotal: number): Promise<number> {
  const { count, error } = await supabaseAdmin()
    .from("enrollments")
    .select("id", { count: "exact", head: true })
    .eq("package_id", packageId);

  if (error) throw new Error(`Could not count enrollments: ${error.message}`);
  return Math.max(0, seatsTotal - (count ?? 0));
}

// Lives in format.ts so client components can use it without pulling
// this file's Supabase client into the browser bundle.
export { formatINR } from "./format";

/**
 * Formats a date/timestamp string as "2 October 2026". Accepts both a
 * plain date ("2026-10-02", from packages.access_valid_till or
 * metadata.class_start) and a full timestamp ("2026-12-31T00:00:00",
 * from enrollments.access_valid_till) — appending a time suffix only
 * when one isn't already present avoids producing an invalid double-"T"
 * string.
 */
export function formatDateLabel(value: string | null | undefined): string | null {
  if (!value) return null;
  const d = new Date(value.includes("T") ? value : `${value}T00:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export const formatClassDate = formatDateLabel;
