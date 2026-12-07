import { ManagedProduct, StoreSettings } from '../types/admin';

/**
 * Automatically notifies the founder when a customer order pushes one or more SKUs
 * to or below their low-stock threshold (or out of stock).
 * Uses Resend HTTP API when RESEND_API_KEY is configured, or an optional webhook URL.
 * Always non-blocking so checkout is never delayed.
 */
export async function notifyLowStockItems(
  products: ManagedProduct[],
  settings: StoreSettings,
  orderId: string
): Promise<void> {
  if (!settings.lowStockAlertEnabled || products.length === 0) return;

  const recipientEmail = settings.supportEmail || 'nutrielanfoods@gmail.com';
  const companyName = settings.companyName || 'Nutri Elan Foods';
  const resendKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL || `${companyName} Alerts <onboarding@resend.dev>`;
  const webhookUrl = process.env.LOW_STOCK_WEBHOOK_URL;

  const summaryLines = products.map((p) =>
    p.stockUnits <= 0
      ? `• ${p.name} (${p.netQty}) — OUT OF STOCK (0 left, Min ${p.lowStockThreshold}) · Batch ${p.batchNo}`
      : `• ${p.name} (${p.netQty}) — Only ${p.stockUnits} packs left (Min ${p.lowStockThreshold}) · Batch ${p.batchNo}`
  );

  const subject = `[Low Stock Alert] ${products.map((p) => p.name).join(', ')} — ${companyName}`;
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#0E2A47;border:1px solid #CBE4FC;border-radius:14px;overflow:hidden;">
      <div style="background:#0A254D;color:#FFFFFF;padding:18px 22px;">
        <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#A8D4FC;font-weight:bold;">
          ${companyName} · Automatic Inventory Alert
        </div>
        <h2 style="margin:6px 0 0 0;font-size:18px;">Low-Stock Threshold Reached</h2>
      </div>
      <div style="padding:20px 22px;font-size:13px;line-height:1.55;">
        <p style="margin-top:0;">Order <strong>${orderId}</strong> reduced the following SKU(s) to or below their alert threshold:</p>
        <ul style="padding-left:18px;margin:12px 0;">
          ${products
            .map(
              (p) =>
                `<li style="margin-bottom:8px;"><strong>${p.name}</strong> (${p.netQty}) — <strong style="color:${
                  p.stockUnits <= 0 ? '#B42318' : '#C2410C'
                };">${p.stockUnits <= 0 ? 'OUT OF STOCK' : `${p.stockUnits} packs left`}</strong> (Alert min: ${
                  p.lowStockThreshold
                }, Batch: ${p.batchNo})</li>`
            )
            .join('')}
        </ul>
        <p style="margin-bottom:0;color:#557494;">
          Open your Admin Portal → <strong>Products &amp; Stock</strong> to restock with 1 click.
        </p>
      </div>
    </div>
  `;

  const tasks: Promise<unknown>[] = [];

  if (resendKey) {
    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          subject,
          html,
          text: `${subject}\n\nTriggered by order ${orderId}:\n${summaryLines.join('\n')}`,
        }),
      }).catch(() => {})
    );
  }

  if (webhookUrl) {
    tasks.push(
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'low_stock_alert',
          company: companyName,
          orderId,
          recipientEmail,
          products: products.map((p) => ({
            id: p.id,
            name: p.name,
            stockUnits: p.stockUnits,
            lowStockThreshold: p.lowStockThreshold,
            batchNo: p.batchNo,
          })),
        }),
      }).catch(() => {})
    );
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
}
