import "server-only";
import type { DashboardData } from "../domain/types";
import { demoDashboard } from "./demo-data";

/** Dashboard view model for the signed-in user. Demo data until auth + attempts exist. */
export async function getDashboard(): Promise<DashboardData> {
  return demoDashboard;
}
