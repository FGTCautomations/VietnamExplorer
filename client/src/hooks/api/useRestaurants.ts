import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { API_ENDPOINTS } from '@/constants/app';
import type { Restaurant, CreateRestaurantForm } from '@/types';

export function useRestaurants() {
  return useQuery<Restaurant[]>({
    queryKey: [API_ENDPOINTS.restaurants.list],
    staleTime: 5 * 60 * 1000,
  });
}

export function useRestaurantsByDestination(destinationId: number) {
  return useQuery<Restaurant[]>({
    queryKey: [API_ENDPOINTS.restaurants.byDestination(destinationId)],
    enabled: !!destinationId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useRestaurant(id: number) {
  return useQuery<Restaurant>({
    queryKey: [API_ENDPOINTS.restaurants.byId(id)],
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateRestaurant() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: CreateRestaurantForm) => {
      return apiRequest(API_ENDPOINTS.restaurants.list, 'POST', data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.restaurants.list] });
      if (variables.destinationId) {
        queryClient.invalidateQueries({ 
          queryKey: [API_ENDPOINTS.restaurants.byDestination(variables.destinationId)] 
        });
      }
    },
  });
}

export function useUpdateRestaurant() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<CreateRestaurantForm> }) => {
      return apiRequest(API_ENDPOINTS.restaurants.byId(id), 'PATCH', data);
    },
    onSuccess: (result, { id, data }) => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.restaurants.list] });
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.restaurants.byId(id)] });
      if (data.destinationId) {
        queryClient.invalidateQueries({ 
          queryKey: [API_ENDPOINTS.restaurants.byDestination(data.destinationId)] 
        });
      }
    },
  });
}

export function useDeleteRestaurant() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      return apiRequest(API_ENDPOINTS.restaurants.byId(id), 'DELETE');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_ENDPOINTS.restaurants.list] });
      // Invalidate all destination-specific restaurant queries
      queryClient.invalidateQueries({ 
        predicate: (query) => 
          query.queryKey[0] === API_ENDPOINTS.restaurants.list ||
          (typeof query.queryKey[0] === 'string' && 
           query.queryKey[0].includes('/restaurants/destination/'))
      });
    },
  });
}