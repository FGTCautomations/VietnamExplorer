import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { API_ENDPOINTS } from '@/constants/app';
import type { Attraction, CreateAttractionForm } from '@/types';

export function useAttractions() {
  return useQuery<Attraction[]>({
    queryKey: [API_ENDPOINTS.attractions.list],
    staleTime: 5 * 60 * 1000,
  });
}

export function useAttractionsByDestination(destinationId: number) {
  return useQuery<Attraction[]>({
    queryKey: [API_ENDPOINTS.attractions.byDestination(destinationId)],
    enabled: !!destinationId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAttraction(id: number) {
  return useQuery<Attraction>({
    queryKey: [API_ENDPOINTS.attractions.byId(id)],
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateAttraction() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: CreateAttractionForm) => {
      return apiRequest(API_ENDPOINTS.attractions.list, 'POST', data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.attractions.list] });
      if (variables.destinationId) {
        queryClient.invalidateQueries({ 
          queryKey: [API_ENDPOINTS.attractions.byDestination(variables.destinationId)] 
        });
      }
    },
  });
}

export function useUpdateAttraction() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<CreateAttractionForm> }) => {
      return apiRequest(API_ENDPOINTS.attractions.byId(id), 'PATCH', data);
    },
    onSuccess: (result, { id, data }) => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.attractions.list] });
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.attractions.byId(id)] });
      if (data.destinationId) {
        queryClient.invalidateQueries({ 
          queryKey: [API_ENDPOINTS.attractions.byDestination(data.destinationId)] 
        });
      }
    },
  });
}

export function useDeleteAttraction() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      return apiRequest(API_ENDPOINTS.attractions.byId(id), 'DELETE');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.attractions.list] });
      // Invalidate all destination-specific attraction queries
      queryClient.invalidateQueries({ 
        predicate: (query) => 
          query.queryKey[0] === API_ENDPOINTS.attractions.list ||
          (typeof query.queryKey[0] === 'string' && 
           query.queryKey[0].includes('/attractions/destination/'))
      });
    },
  });
}