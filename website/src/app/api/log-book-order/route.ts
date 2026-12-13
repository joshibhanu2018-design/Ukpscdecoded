// Server-side relay: website -> this route -> Google Apps Script -> Orders Sheet
// Running on the server avoids all browser CORS problems with script.google.com.
//
// Security (Dec 2026 audit): anyone can call this route, so a "paid" row is
// only written as PAYMENT_RECEIVED after Razorpay itself confirms that the
// payment is a captured ₹499 book payment. Anything else is labelled
// UNVERIFIED_PAYMENT_CLAIM so a fake row can never look like a real order.

import { NextRequest } from 'next/server';
import { getRazorpayClient } from '@/lib/razorpay';
import { getClientIp } from '@/lib/otp';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const ORDERS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzBqI-RudL7s4H1oDedmLzgAeBsimEm0gt6WJyOPVzivTCjYxjtLAFgMsp-W3pmPaKTkA/exec';

const BOOK_AMOUNT_PAISE = 49900; // same as BOOK_CONFIG in /api/create-book-order
const ALLOWED_STATUSES = new Set(['FORM_SUBMITTED', 'PENDING_PAYMENT', 'PAYMENT_FAILED', 'PAYMENT_RECEIVED']);

// Soft per-IP limit (per warm function instance) against sheet spam.
const MAX_PER_IP_PER_HOUR = 20;
const hits = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_IP_PER_HOUR;
}

/** True only if Razorpay says this payment is a captured book payment of the right amount. */
async function isRealBookPayment(paymentId: string): Promise<boolean> {
  if (!/^pay_[A-Za-z0-9]{6,40}$/.test(paymentId)) return false;
  try {
    const rzp = getRazorpayClient();
    const payment = await rzp.payments.fetch(paymentId);
    if (!['captured', 'authorized'].includes(String(payment.status))) return false;
    if (Number(payment.amount) !== BOOK_AMOUNT_PAISE || !payment.order_id) return false;
    const order = await rzp.orders.fetch(payment.order_id);
    // Book orders carry notes.bookEdition and a UKPSC_BOOK_ receipt (see /api/create-book-order).
    return Boolean(order.notes?.bookEdition) && String(order.receipt ?? '').startsWith('UKPSC_BOOK_');
  } catch (err) {
    console.error('[log-book-order] could not check payment with Razorpay:', err);
    return false;
  }
}

async function sendToSheet(payload: Record<string, unknown>) {
  const res = await fetch(ORDERS_SCRIPT_URL, {
    method: 'POST',
    // text/plain keeps Apps Script happy; body is still JSON and is read via e.postData.contents
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow',
    cache: 'no-store',
  });
  const text = await res.text();
  return { httpStatus: res.status, text };
}

function str(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export async function POST(request: NextRequest) {
  if (tooMany(getClientIp(request.headers))) {
    return Response.json({ ok: false, error: 'Too many requests' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  // Only known fields, with length limits, go to the sheet.
  const claimed = str(body.status, 40);
  const paymentId = str(body.paymentId, 60);
  let status = ALLOWED_STATUSES.has(claimed) ? claimed : 'UNKNOWN';
  if (status === 'PAYMENT_RECEIVED' && !(await isRealBookPayment(paymentId))) {
    status = 'UNVERIFIED_PAYMENT_CLAIM';
  }
  const payload: Record<string, unknown> = {
    name: str(body.name, 100),
    email: str(body.email, 254),
    phone: str(body.phone, 20),
    address: str(body.address, 300),
    city: str(body.city, 80),
    pincode: str(body.pincode, 12),
    state: str(body.state, 80),
    landmark: str(body.landmark, 150),
    language: str(body.language, 40),
    timestamp: new Date().toISOString(),
    orderId: str(body.orderId, 80),
    paymentId,
    status,
  };

  let lastError = '';
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const { httpStatus, text } = await sendToSheet(payload);
      if (httpStatus === 200 && text.includes('success')) {
        return Response.json({ ok: true, attempt });
      }
      lastError = `HTTP ${httpStatus}: ${text.slice(0, 300)}`;
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
    console.error(`[log-book-order] attempt ${attempt} failed:`, lastError);
    await new Promise((r) => setTimeout(r, 800 * attempt));
  }

  // Full order details in Vercel logs as a last-resort backup
  console.error('[log-book-order] FAILED TO RECORD ORDER:', JSON.stringify(payload));
  return Response.json({ ok: false, error: lastError }, { status: 502 });
}
