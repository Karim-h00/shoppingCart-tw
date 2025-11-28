import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: api.getAllProducts,
  })
}

export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => api.getProduct(id),
    enabled: !!id,
  })
}