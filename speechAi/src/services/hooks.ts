import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from './api'
import type { BatchModel, JobModel } from '../types'

export function useBatches(page = 1, limit = 20) {
  return useQuery({
    queryKey: ['batches', page, limit],
    queryFn: async () => {
      const { data } = await api.get('/api/batches', { params: { page, limit } })
      return data
    },
  })
}

export function useBatch(batchId: string) {
  return useQuery({
    queryKey: ['batch', batchId],
    queryFn: async () => {
      const { data } = await api.get(`/api/batches/${batchId}`)
      return data
    },
    enabled: !!batchId,
  })
}

export function useJobs(filters = {}) {
  return useQuery({
    queryKey: ['jobs', filters],
    queryFn: async () => {
      const { data } = await api.get('/api/jobs', { params: filters })
      return data
    },
  })
}

export function useCreateBatch() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: any) => {
      const { data } = await api.post('/api/batches', payload)
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['batches'] }),
  })
}

export function usePauseBatch() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (batchId: string) => {
      const { data } = await api.post(`/api/batches/${batchId}/pause`)
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['batches'] }),
  })
}

export function useResumeBatch() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (batchId: string) => {
      const { data } = await api.post(`/api/batches/${batchId}/resume`)
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['batches'] }),
  })
}
