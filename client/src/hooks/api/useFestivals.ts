import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { API_ENDPOINTS } from '@/constants/app';
import type { Festival, CreateFestivalForm } from '@/types';

export function useFestivals() {
  return useQuery<Festival[]>({
    queryKey: [API_ENDPOINTS.festivals.list],
    staleTime: 5 * 60 * 1000,
  });
}

export function useFestivalsByDestination(destinationId: number, startMonth?: number, endMonth?: number) {
  const endpoint = startMonth && endMonth 
    ? `${API_ENDPOINTS.festivals.byDestination(destinationId)}?startMonth=${startMonth}&endMonth=${endMonth}`
    : API_ENDPOINTS.festivals.byDestination(destinationId);
    
  return useQuery<Festival[]>({
    queryKey: [endpoint],
    enabled: !!destinationId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useFestival(id: number) {
  return useQuery<Festival>({
    queryKey: [API_ENDPOINTS.festivals.byId(id)],
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateFestival() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: CreateFestivalForm) => {
      return apiRequest(API_ENDPOINTS.festivals.list, 'POST', data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.festivals.list] });
      if (variables.destinationId) {
        queryClient.invalidateQueries({ 
          predicate: (query) => 
            typeof query.queryKey[0] === 'string' && 
            query.queryKey[0].includes(`/festivals/destination/${variables.destinationId}`)
        });
      }
    },
  });
}

export function useUpdateFestival() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<CreateFestivalForm> }) => {
      return apiRequest(API_ENDPOINTS.festivals.byId(id), 'PATCH', data);
    },
    onSuccess: (result, { id, data }) => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.festivals.list] });
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.festivals.byId(id)] });
      if (data.destinationId) {
        queryClient.invalidateQueries({ 
          predicate: (query) => 
            typeof query.queryKey[0] === 'string' && 
            query.queryKey[0].includes(`/festivals/destination/${data.destinationId}`)
        });
      }
    },
  });
}

export function useDeleteFestival() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      return apiRequest(API_ENDPOINTS.festivals.byId(id), 'DELETE');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.festivals.list] });
      // Invalidate all destination-specific festival queries
      queryClient.invalidateQueries({ 
        predicate: (query) => 
          query.queryKey[0] === API_ENDPOINTS.festivals.list ||
          (typeof query.queryKey[0] === 'string' && 
           query.queryKey[0].includes('/festivals/destination/'))
      });
    },
  });
}