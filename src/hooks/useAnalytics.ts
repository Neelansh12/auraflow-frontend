import useSWR from "swr";
import { get } from "@/lib/api";
import type { CampaignAnalytics, ApiResponse } from "@/lib/types";

export function useAnalytics(campaignId: string | null) {
  const { data, error, isLoading, mutate } = useSWR<ApiResponse<CampaignAnalytics>>(
    campaignId ? `/analytics/${campaignId}` : null,
    get,
    { refreshInterval: 15000 }
  );

  return {
    analytics: data?.data ?? null,
    isLoading: isLoading || (!data && !error && !!campaignId),
    error,
    mutate,
  };
}
