/**
 * Description: Re-export API types for hook usage.
 * Notes: Prevents duplication and ensures consistency across layers.
 */

export type {
  Location,
  CreateLocationRequest,
  UpdateLocationRequest,
  FetchLocationsParams,
  FetchLocationsResponse,
  DeleteLocationResponse,
} from "@/api/locations/_types";