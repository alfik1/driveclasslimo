import type { IconName } from "@/components/common/Icon";

export type TripTypeId = "airport" | "city" | "gcc" | "corporate" | "vip";

// Labels are in constants/content
export const TRIP_TYPES: { id: TripTypeId; icon: IconName }[] = [
  { id: "airport", icon: "plane" },
  { id: "city", icon: "car" },
  { id: "gcc", icon: "route" },
  { id: "corporate", icon: "briefcase" },
];

export const PASSENGER_OPTIONS = [1, 2, 3, 4, 5, 6, 7];