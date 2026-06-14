// Path: src/hooks/useCustomers.ts
"use client";
import useSWR from "swr";
import { get } from "@/lib/api";
import type { PaginatedResponse, Customer, DashboardStats } from "@/lib/types";

export function useCustomers(page = 1, limit = 15) {
  const { data, error, isLoading, mutate } = useSWR<PaginatedResponse<Customer>>(
    `/customers?page=${page}&limit=${limit}`,
    get
  );
  return {
    customers: data?.data ?? [],
    total: data?.total ?? 0,
    isLoading,
    isError: !!error,
    mutate,
  };
}

export function useCustomerStats() {
  const { data, error, isLoading, mutate } = useSWR<{
    success: boolean;
    data: DashboardStats;
  }>("/customers/stats", get);
  return {
    stats: data?.data ?? null,
    isLoading,
    isError: !!error,
    mutate,
  };
}