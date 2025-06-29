import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { API_ENDPOINTS } from '@/constants/app';
import type { Destination, CreateDestinationForm } from '@/types';

export function useDestinations() {
  return useQuery<Destination[]>({
    queryKey: [API_ENDPOINTS.destinations.list],
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useFeaturedDestinations() {
  return useQuery<Destination[]>({
    queryKey: [API_ENDPOINTS.destinations.featured],
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useDestination(id: number) {
  return useQuery<Destination>({
    queryKey: [API_ENDPOINTS.destinations.byId(id)],
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useDestinationBySlug(slug: string) {
  return useQuery<Destination>({
    queryKey: [API_ENDPOINTS.destinations.bySlug(slug)],
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateDestination() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: CreateDestinationForm) => {
      return apiRequest(API_ENDPOINTS.destinations.list, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
          'Content-Type': 'application/json',
        },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.destinations.list] });
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.destinations.featured] });
    },
  });
}

export function useUpdateDestination() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<CreateDestinationForm> }) => {
      return apiRequest(API_ENDPOINTS.destinations.byId(id), {
        method: 'PATCH',
        body: JSON.stringify(data),
        headers: {
          'Content-Type': 'application/json',
        },
      });
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.destinations.list] });
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.destinations.featured] });
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.destinations.byId(id)] });
    },
  });
}

export function useDeleteDestination() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      return apiRequest(API_ENDPOINTS.destinations.byId(id), {
        method: 'DELETE',
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.destinations.list] });
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.destinations.featured] });
    },
  });
}