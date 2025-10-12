import { rest, RestRequest, ResponseComposition, RestContext } from 'msw'

type SampleBatch = {
  batch_id: string
  name: string
  status: string
  created_at: string
  scheduled_start: string
  stats: { pending: number; in_progress: number; completed: number; failed: number }
}

const sampleBatches: SampleBatch[] = [
  {
    batch_id: 'batch-1',
    name: 'Cobranza Octubre',
    status: 'scheduled',
    created_at: new Date().toISOString(),
    scheduled_start: new Date().toISOString(),
    stats: { pending: 120, in_progress: 2, completed: 30, failed: 1 }
  }
]

export const handlers = [
  rest.get('/api/batches', (req: RestRequest, res: ResponseComposition, ctx: RestContext) => {
    return res(ctx.status(200), ctx.json({ items: sampleBatches, total: sampleBatches.length }))
  }),

  rest.get('/api/batches/:batchId', (req: RestRequest, res: ResponseComposition, ctx: RestContext) => {
    const { batchId } = req.params
    const found = sampleBatches.find((b) => b.batch_id === batchId) || sampleBatches[0]
    return res(ctx.status(200), ctx.json(found))
  }),

  rest.get('/api/jobs', (req: RestRequest, res: ResponseComposition, ctx: RestContext) => {
    const jobs = [
      { _id: 'job-1', status: 'pending', attempts: 0, contact: { name: 'Juan', phones: ['+569111'] }, batch_id: 'batch-1', created_at: new Date().toISOString() }
    ]
    return res(ctx.status(200), ctx.json({ items: jobs, total: jobs.length }))
  }),

  rest.post('/api/upload/excel', async (req: RestRequest, res: ResponseComposition, ctx: RestContext) => {
    // return sampleRows and importId
    return res(ctx.status(200), ctx.json({ importId: 'imp-1', sampleRows: [{ name: 'Juan', phone: '+569111' }], detectedFormat: 'generic' }))
  }),

  rest.post('/api/batches', async (req: RestRequest, res: ResponseComposition, ctx: RestContext) => {
    const body = await req.json()
    const newBatch: SampleBatch = { batch_id: 'batch-new', name: body.name || 'Demo batch', status: 'scheduled', created_at: new Date().toISOString(), scheduled_start: body.scheduled_start || new Date().toISOString(), stats: { pending: 0, in_progress: 0, completed: 0, failed: 0 } }
    sampleBatches.push(newBatch)
    return res(ctx.status(200), ctx.json(newBatch))
  }),

  rest.post('/api/batches/:batchId/pause', (req: RestRequest, res: ResponseComposition, ctx: RestContext) => {
    return res(ctx.status(200), ctx.json({ success: true }))
  }),

  rest.post('/api/batches/:batchId/resume', (req: RestRequest, res: ResponseComposition, ctx: RestContext) => {
    return res(ctx.status(200), ctx.json({ success: true }))
  }),
]
