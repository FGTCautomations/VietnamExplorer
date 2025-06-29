import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { API_ENDPOINTS } from '@/constants/app';
import type { ItineraryEntry, CreateItineraryEntryForm } from '@/types';

export function useItineraryEntries() {
  return useQuery<ItineraryEntry[]>({
    queryKey: [API_ENDPOINTS.itinerary.list],
    staleTime: 2 * 60 * 1000, // 2 minutes for frequently updated data
  });
}

export function useItineraryEntry(id: number) {
  return useQuery<ItineraryEntry>({
    queryKey: [API_ENDPOINTS.itinerary.byId(id)],
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateItineraryEntry() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: CreateItineraryEntryForm) => {
      return apiRequest(API_ENDPOINTS.itinerary.list, 'POST', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.itinerary.list] });
    },
  });
}

export function useUpdateItineraryEntry() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<CreateItineraryEntryForm> }) => {
      return apiRequest(API_ENDPOINTS.itinerary.byId(id), 'PATCH', data);
    },
    onSuccess: (result, { id }) => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.itinerary.list] });
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.itinerary.byId(id)] });
    },
  });
}

export function useDeleteItineraryEntry() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      return apiRequest(API_ENDPOINTS.itinerary.byId(id), 'DELETE');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.itinerary.list] });
    },
  });
}