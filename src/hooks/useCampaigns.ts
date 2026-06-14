import useSWR from "swr";
import { get } from "@/lib/api";
import type { Campaign, ApiResponse } from "@/lib/types";

export function useCampaigns() {
  const { data, error, isLoading, mutate } = useSWR<ApiResponse<Campaign[]>>(
    "/campaigns",
    get
  );

  return {
    campaigns: data?.data ?? [],
    isLoading: isLoading || (!data && !error),
    error,
    mutate,
  };
}
