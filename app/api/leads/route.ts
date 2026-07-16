import crypto from 'crypto'
import { NextResponse } from 'next/server'
import { PutCommand } from '@aws-sdk/lib-dynamodb'
import { ddb } from '@/lib/ddb'
import { validateLead } from '@/lib/validate'

export const runtime = 'nodejs'

type Bucket = { count: number; resetAt: number }
const buckets: Map<string, Bucket> = (globalThis as { __BN_BUCKETS__?: Map<string, Bucket> }).__BN_BUCKETS__ ?? new Map()
;(globalThis as { __BN_BUCKETS__?: Map<string, Bucket> }).__BN_BUCKETS__ = buckets

function clientIP(request: Request) {
  return (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()
}

function allowRequest(key: string) {
  const now = Date.now()
  const bucket = buckets.get(key)
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + 60_000 })
    return true
  }
  if (bucket.count >= 8) return false
  bucket.count += 1
  return true
}

function response(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status })
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > 25_000) return response('PAYLOAD_TOO_LARGE', 413)

  const ip = clientIP(request)
  if (!allowRequest(ip)) return response('RATE_LIMITED', 429)

  let body: unknown
  try { body = await request.json() } catch { return response('INVALID_JSON', 400) }
  const result = validateLead(body)
  if (!result.ok) return response(result.error, 400)

  // Honeypot: bots receive a neutral success response and nothing is persisted.
  if (result.data.honeypot) return NextResponse.json({ ok: true })

  const table = process.env.LEADS_TABLE
  if (!table) {
    if (process.env.NODE_ENV === 'development') {
      console.info('[BoatNet] Local lead form test accepted; LEADS_TABLE is not configured.')
      return NextResponse.json({ ok: true, demo: true })
    }
    return response('SERVICE_NOT_CONFIGURED', 503)
  }

  const id = crypto.createHash('sha256').update(result.data.leadId).digest('hex')
  const receivedAt = new Date().toISOString()
  const secret = process.env.IP_HASH_SECRET
  const ipHash = secret ? crypto.createHmac('sha256', secret).update(ip).digest('hex') : undefined

  try {
    await ddb.send(new PutCommand({
      TableName: table,
      Item: {
        pk: `LEAD#${id}`,
        sk: 'PROFILE',
        id,
        receivedAt,
        ipHash,
        ...result.data,
        honeypot: undefined,
        status: 'new',
        source: `site-${result.data.locale}`,
        gsi1pk: `TYPE#${result.data.type}`,
        gsi1sk: `${receivedAt}#${id}`
      },
      ConditionExpression: 'attribute_not_exists(pk)'
    }))
    return NextResponse.json({ ok: true })
  } catch (error) {
    if ((error as { name?: string })?.name === 'ConditionalCheckFailedException') return NextResponse.json({ ok: true, idempotent: true })
    console.error('[BoatNet] Failed to save partner lead', { name: (error as { name?: string })?.name })
    return response('PERSISTENCE_FAILED', 500)
  }
}
