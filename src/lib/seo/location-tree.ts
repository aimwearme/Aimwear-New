import locationsData from "@/data/locations.json";

export interface TownLocation {
  name: string;
  slug: string;
  batch: number;
  note: string;
}

export interface DistrictLocation {
  name: string;
  slug: string;
  batch: number;
  regionNote: string;
  sceneFocus: string;
  towns: readonly TownLocation[];
}

export interface StateLocation {
  name: string;
  slug: string;
  batch: number;
  regionNote: string;
  districts: readonly DistrictLocation[];
}

const DATA = locationsData as { states: readonly StateLocation[] };

export function getAllStates(batchLimit = 1): readonly StateLocation[] {
  return DATA.states.filter((s) => s.batch <= batchLimit);
}

export function getStateBySlug(stateSlug: string): StateLocation | undefined {
  return DATA.states.find((s) => s.slug === stateSlug.toLowerCase());
}

export function getDistrictBySlugs(
  stateSlug: string,
  districtSlug: string
): { state: StateLocation; district: DistrictLocation } | undefined {
  const state = getStateBySlug(stateSlug);
  if (!state) return undefined;
  const district = state.districts.find((d) => d.slug === districtSlug.toLowerCase());
  if (!district) return undefined;
  return { state, district };
}

export function getTownBySlugs(
  stateSlug: string,
  districtSlug: string,
  townSlug: string
): { state: StateLocation; district: DistrictLocation; town: TownLocation } | undefined {
  const found = getDistrictBySlugs(stateSlug, districtSlug);
  if (!found) return undefined;
  const town = found.district.towns.find((t) => t.slug === townSlug.toLowerCase());
  if (!town) return undefined;
  return { state: found.state, district: found.district, town };
}

export function getAllDistrictParams(batchLimit = 1): { state: string; district: string }[] {
  const out: { state: string; district: string }[] = [];
  for (const state of getAllStates(batchLimit)) {
    for (const district of state.districts) {
      if (district.batch <= batchLimit) {
        out.push({ state: state.slug, district: district.slug });
      }
    }
  }
  return out;
}

export function getAllTownParams(
  batchLimit = 1
): { state: string; district: string; town: string }[] {
  const out: { state: string; district: string; town: string }[] = [];
  for (const state of getAllStates(batchLimit)) {
    for (const district of state.districts) {
      if (district.batch > batchLimit) continue;
      for (const town of district.towns) {
        if (town.batch <= batchLimit) {
          out.push({ state: state.slug, district: district.slug, town: town.slug });
        }
      }
    }
  }
  return out;
}
