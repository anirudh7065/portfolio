// lib/fetchdata.ts
import { unstable_cache } from "next/cache";
import { supabaseServer } from "@/lib/supabase";

export const PORTFOLIO_TABLES = [
  "certificates",
  "projects",
  "languages",
  "navigations",
  "socials",
  "semesters",
] as const;

export type PortfolioTable = (typeof PORTFOLIO_TABLES)[number];

function resolveTable(endpointOrTable: string): PortfolioTable {
  const normalized = endpointOrTable.replace(/^\/?api\//, "") as PortfolioTable;
  if (!PORTFOLIO_TABLES.includes(normalized)) {
    throw new Error(`Invalid portfolio data source: ${endpointOrTable}`);
  }
  return normalized;
}

const getCachedTableData = unstable_cache(
  async (table: PortfolioTable) => {
    const { data, error } = await supabaseServer.from(table).select("*");
    if (error) {
      throw new Error(error.message);
    }
    return data ?? [];
  },
  ["portfolio-table-data"],
  { revalidate: 86400 }
);

export async function fetchData<T>(endpoint: string): Promise<T> {
  const table = resolveTable(endpoint);
  const data = await getCachedTableData(table);
  return data as T;
}
