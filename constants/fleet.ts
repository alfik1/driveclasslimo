export type VehicleId =
  | "standard-sedan"
  | "business-sedan"
  | "luxury-sedan"
  | "luxury-suv"
  | "gmc"
  | "minivan"
  | "luxury-minivan";

export type Vehicle = {
  id: VehicleId;
  /** Folder inside public/cars. Every photo in it is shown on the card. */
  folder: string;
  passengers: number;
  bags: number;
};

/**
 * The fleet, in the order it is shown. The folder names must match public/cars exactly.
 * CHANGE: confirm passenger and bag numbers with the client.
 * Names and descriptions are in constants/content.
 */
export const FLEET: Vehicle[] = [
  { id: "standard-sedan", folder: "standerdsedan", passengers: 3, bags: 2 },
  { id: "business-sedan", folder: "bussinesssedan", passengers: 3, bags: 2 },
  { id: "luxury-sedan", folder: "luxurysedan", passengers: 3, bags: 3 },
  { id: "luxury-suv", folder: "luxurysuv", passengers: 6, bags: 4 },
  { id: "gmc", folder: "gmc", passengers: 6, bags: 5 },
  { id: "minivan", folder: "minivan", passengers: 7, bags: 5 },
  { id: "luxury-minivan", folder: "luxuryminivan", passengers: 7, bags: 7 },
];
