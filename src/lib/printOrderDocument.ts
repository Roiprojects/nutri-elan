import { StoreOrder, StoreSettings } from '../types/admin';

function escapeHtml(val: string): string {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getHsnForItem(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('mix') || lower.includes('malt') || lower.includes('drink') || lower.includes('powder')) {
    return '2106';
  }
  return '1904';
}

function openPrintPopup(title: string, htmlBody: string) {
  const win = window.open('', '_blank', 'width=900,height=780');
  if (!win) {
    window.alert('Please allow pop-ups in your browser to print invoices and packing slips.');
    return;
  }

  const docHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0E2A47;
      margin: 0;
      padding: 24px;
      background: #F4FAFF;
      font-size: 12px;
      line-height: 1.45;
    }
    .sheet {
      max-width: 780px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid #CBE4FC;
      border-radius: 16px;
      padding: 28px 32px;
      box-shadow: 0 10px 30px rgba(14, 42, 71, 0.08);
    }
    .toolbar {
      max-width: 780px;
      margin: 0 auto 14px auto;
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }
    .btn {
      border: none;
      border-radius: 999px;
      padding: 9px 18px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .btn-primary { background: #1565C0; color: #FFFFFF; }
    .btn-secondary { background: #FFFFFF; color: #1565C0; border: 1px solid #CBE4FC; }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 20px;
      border-bottom: 2px solid #1565C0;
      padding-bottom: 16px;
      margin-bottom: 18px;
    }
    .logo { height: 38px; width: auto; object-fit: contain; display: block; margin-bottom: 6px; }
    .badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 999px;
      background: #EBF5FE;
      color: #1565C0;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
    .grid2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 18px;
    }
    .box {
      background: #F7FBFF;
      border: 1px solid #DCEEFB;
      border-radius: 10px;
      padding: 12px 14px;
    }
    .box-title {
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #557494;
      margin-bottom: 6px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 18px;
    }
    th {
      background: #F4FAFF;
      color: #2B4C6F;
      font-size: 11px;
      font-weight: 700;
      text-align: left;
      padding: 9px 10px;
      border-top: 1px solid #CBE4FC;
      border-bottom: 1px solid #CBE4FC;
    }
    td {
      padding: 9px 10px;
      border-bottom: 1px solid #EFF6FC;
      vertical-align: top;
    }
    .num { text-align: right; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .totals-wrap {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
    }
    .totals-table {
      width: 300px;
      margin-bottom: 0;
    }
    .totals-table td { padding: 5px 8px; border-bottom: 1px solid #EFF6FC; }
    .grand-row td {
      font-weight: 800;
      font-size: 14px;
      color: #1565C0;
      border-top: 2px solid #1565C0;
      border-bottom: none;
      padding-top: 8px;
    }
    .note-box {
      background: #FFFDF2;
      border: 1px solid #FDE68A;
      border-radius: 10px;
      padding: 10px 14px;
      color: #92400E;
      margin-bottom: 16px;
      font-weight: 600;
    }
    .checkbox {
      display: inline-block;
      width: 16px;
      height: 16px;
      border: 2px solid #1565C0;
      border-radius: 4px;
    }
    .footer {
      margin-top: 24px;
      padding-top: 12px;
      border-top: 1px dashed #CBE4FC;
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #557494;
    }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .toolbar { display: none !important; }
      .sheet { box-shadow: none; border: none; padding: 0; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button class="btn btn-secondary" onclick="window.close()">Close</button>
    <button class="btn btn-primary" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="sheet">
    ${htmlBody}
  </div>
  <script>
    window.addEventListener('load', function() {
      setTimeout(function() { window.print(); }, 250);
    });
  </script>
</body>
</html>`;

  win.document.open();
  win.document.write(docHtml);
  win.document.close();
}

export function printGstInvoice(order: StoreOrder, settings?: Partial<StoreSettings> | null) {
  const companyName = settings?.companyName || 'Nutri Elan Foods';
  const streetAddress =
    settings?.streetAddress ||
    'No. 142, 4th Main Road, Hanumagiri, Banashankari 3rd Stage, Bengaluru, Karnataka 560050';
  const supportPhone = settings?.supportPhone || '+91 99723 87879';
  const supportEmail = settings?.supportEmail || 'info@nutrielan.com';
  const fssaiMkt = settings?.fssaiMarketing || '21226188000511';
  const fssaiMfg = settings?.fssaiManufacturing || '11224334000836';
  const gstNumber = settings?.gstNumber || '';
  const logoUrl = `${window.location.origin}/logo/nutri-elan-logo.png`;

  const isKarnataka =
    (order.state || '').toLowerCase().includes('karnataka') ||
    (order.pincode || '').startsWith('56') ||
    (order.pincode || '').startsWith('57') ||
    (order.pincode || '').startsWith('58') ||
    (order.pincode || '').startsWith('59');

  const netGoodsAmount = Math.max(0, order.subtotal - order.discountAmount);
  const goodsTaxable = Number((netGoodsAmount / 1.05).toFixed(2));
  const totalGst = Number((netGoodsAmount - goodsTaxable).toFixed(2));
  const halfGst = Number((totalGst / 2).toFixed(2));

  const rowsHtml = order.items
    .map((item, idx) => {
      const taxable = Number((item.lineTotal / 1.05).toFixed(2));
      const gst = Number((item.lineTotal - taxable).toFixed(2));
      return `<tr>
        <td>${idx + 1}</td>
        <td>
          <strong>${escapeHtml(item.name)}</strong><br/>
          <span style="color:#557494;font-size:11px;">Net Wt: ${escapeHtml(item.netQty)}</span>
        </td>
        <td style="font-family:monospace;">${getHsnForItem(item.name)}</td>
        <td class="num">${item.quantity}</td>
        <td class="num">₹${item.unitPrice.toFixed(2)}</td>
        <td class="num">₹${taxable.toFixed(2)}</td>
        <td class="num">₹${gst.toFixed(2)}</td>
        <td class="num"><strong>₹${item.lineTotal.toFixed(2)}</strong></td>
      </tr>`;
    })
    .join('');

  const invoiceDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const body = `
    <div class="header">
      <div>
        <img src="${logoUrl}" alt="${escapeHtml(companyName)}" class="logo" />
        <div style="font-weight:800;font-size:14px;">${escapeHtml(companyName)}</div>
        <div style="color:#4A647E;max-width:340px;margin-top:2px;">${escapeHtml(streetAddress)}</div>
        <div style="color:#4A647E;margin-top:4px;">
          Phone: <strong>${escapeHtml(supportPhone)}</strong> · Email: ${escapeHtml(supportEmail)}
        </div>
        <div style="color:#2B4C6F;font-size:11px;margin-top:4px;font-family:monospace;">
          FSSAI Mktg: ${escapeHtml(fssaiMkt)} · FSSAI Mfg: ${escapeHtml(fssaiMfg)}
          ${gstNumber ? `<br/><strong>GSTIN: ${escapeHtml(gstNumber)}</strong>` : ''}
        </div>
      </div>
      <div style="text-align:right;">
        <span class="badge">${gstNumber ? 'Tax Invoice (5% GST)' : 'Retail Tax Invoice'}</span>
        <div style="font-family:monospace;font-size:16px;font-weight:800;margin-top:8px;">
          INV-${escapeHtml(order.id)}
        </div>
        <div style="color:#557494;margin-top:4px;">Order ID: <strong>${escapeHtml(order.id)}</strong></div>
        <div style="color:#557494;">Date: <strong>${invoiceDate}</strong></div>
        <div style="color:#557494;">Payment: <strong>${escapeHtml(order.paymentMethod)}</strong></div>
        ${
          order.shiprocketAwb
            ? `<div style="color:#1E6B47;font-family:monospace;font-weight:700;margin-top:3px;">AWB: ${escapeHtml(
                order.shiprocketAwb
              )}</div>`
            : ''
        }
      </div>
    </div>

    <div class="grid2">
      <div class="box">
        <div class="box-title">Bill To &amp; Ship To</div>
        <div style="font-weight:800;font-size:13px;">${escapeHtml(order.customerName)}</div>
        <div style="margin-top:3px;">${escapeHtml(order.address)}</div>
        <div>${escapeHtml(order.city)}, ${escapeHtml(order.state)} – <strong style="font-family:monospace;">${escapeHtml(
          order.pincode
        )}</strong></div>
        <div style="color:#557494;margin-top:4px;font-family:monospace;">
          ${escapeHtml(order.customerPhone)} · ${escapeHtml(order.customerEmail)}
        </div>
      </div>
      <div class="box">
        <div class="box-title">Dispatch &amp; Tax Details</div>
        <div>Place of Supply: <strong>${escapeHtml(order.state || 'Karnataka')}</strong></div>
        <div>Tax Mode: <strong>${isKarnataka ? 'Intra-State (CGST 2.5% + SGST 2.5%)' : 'Inter-State (IGST 5%)'}</strong></div>
        <div>Courier: <strong>${escapeHtml(order.shippingCourier)}</strong></div>
        <div>Parcel Weight: <strong>${order.parcelWeightKg.toFixed(2)} kg</strong> · Status: <strong>${escapeHtml(
          order.status.toUpperCase()
        )}</strong></div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width:28px;">#</th>
          <th>Product Description</th>
          <th style="width:58px;">HSN</th>
          <th class="num" style="width:44px;">Qty</th>
          <th class="num" style="width:74px;">MRP</th>
          <th class="num" style="width:82px;">Taxable</th>
          <th class="num" style="width:72px;">GST 5%</th>
          <th class="num" style="width:84px;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="totals-wrap">
      <div style="max-width:340px;color:#557494;font-size:11px;">
        <strong>Declaration:</strong> All prices shown on products are inclusive of 5% GST on packaged millet &amp; nutrition foods. Small-batch handcrafted in Bengaluru with 0% maida &amp; zero artificial preservatives.
      </div>
      <table class="totals-table">
        <tbody>
          <tr>
            <td>Items Subtotal (Incl. GST)</td>
            <td class="num">₹${order.subtotal.toFixed(2)}</td>
          </tr>
          ${
            order.discountAmount > 0
              ? `<tr>
                  <td style="color:#1E6B47;">Coupon (${escapeHtml(order.couponCode || 'PROMO')})</td>
                  <td class="num" style="color:#1E6B47;">−₹${order.discountAmount.toFixed(2)}</td>
                </tr>`
              : ''
          }
          <tr>
            <td>Taxable Value</td>
            <td class="num">₹${goodsTaxable.toFixed(2)}</td>
          </tr>
          ${
            isKarnataka
              ? `<tr><td>CGST (2.5%)</td><td class="num">₹${halfGst.toFixed(2)}</td></tr>
                 <tr><td>SGST (2.5%)</td><td class="num">₹${(totalGst - halfGst).toFixed(2)}</td></tr>`
              : `<tr><td>IGST (5.0%)</td><td class="num">₹${totalGst.toFixed(2)}</td></tr>`
          }
          <tr>
            <td>Shiprocket Shipping</td>
            <td class="num">₹${order.shippingCharge.toFixed(2)}</td>
          </tr>
          <tr class="grand-row">
            <td>Grand Total</td>
            <td class="num">₹${order.grandTotal.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="footer">
      <div>Thank you for choosing <strong>${escapeHtml(companyName)}</strong>!</div>
      <div style="text-align:right;">
        <strong>For ${escapeHtml(companyName)}</strong><br/>
        Computer-generated tax invoice · No signature required
      </div>
    </div>
  `;

  openPrintPopup(`GST Invoice ${order.id} - ${companyName}`, body);
}

export function printPackingSlip(order: StoreOrder, settings?: Partial<StoreSettings> | null) {
  const companyName = settings?.companyName || 'Nutri Elan Foods';
  const supportPhone = settings?.supportPhone || '+91 99723 87879';
  const logoUrl = `${window.location.origin}/logo/nutri-elan-logo.png`;
  const totalPacks = order.items.reduce((acc, i) => acc + i.quantity, 0);

  const itemsHtml = order.items
    .map(
      (item) => `<tr>
        <td style="width:36px;text-align:center;"><span class="checkbox"></span></td>
        <td><strong style="font-size:14px;">${escapeHtml(item.name)}</strong></td>
        <td style="font-family:monospace;">${escapeHtml(item.netQty)}</td>
        <td class="num" style="font-size:16px;font-weight:800;color:#1565C0;">× ${item.quantity}</td>
      </tr>`
    )
    .join('');

  const body = `
    <div class="header">
      <div>
        <img src="${logoUrl}" alt="${escapeHtml(companyName)}" class="logo" />
        <span class="badge">Kitchen Packing Slip</span>
      </div>
      <div style="text-align:right;">
        <div style="font-family:monospace;font-size:22px;font-weight:900;color:#1565C0;">
          ${escapeHtml(order.id)}
        </div>
        <div style="color:#557494;">
          Ordered: <strong>${new Date(order.createdAt).toLocaleString('en-IN')}</strong>
        </div>
        <div style="margin-top:4px;font-weight:800;color:${
          order.paymentStatus === 'cod_pending' ? '#B42318' : '#1E6B47'
        };">
          ${
            order.paymentStatus === 'cod_pending'
              ? `COLLECT COD: ₹${order.grandTotal}`
              : 'PREPAID ORDER (DO NOT COLLECT CASH)'
          }
        </div>
      </div>
    </div>

    <div class="grid2">
      <div class="box">
        <div class="box-title">Ship To (${escapeHtml(order.addressType)})</div>
        <div style="font-size:16px;font-weight:800;">${escapeHtml(order.customerName)}</div>
        <div style="font-size:13px;margin-top:4px;">${escapeHtml(order.address)}</div>
        <div style="font-size:13px;">${escapeHtml(order.city)}, ${escapeHtml(order.state)}</div>
        <div style="font-family:monospace;font-size:20px;font-weight:900;color:#1565C0;margin-top:6px;">
          PIN: ${escapeHtml(order.pincode)}
        </div>
        <div style="font-family:monospace;font-weight:700;margin-top:4px;">
          Mob: ${escapeHtml(order.customerPhone)}
        </div>
      </div>

      <div class="box">
        <div class="box-title">Courier &amp; Parcel Summary</div>
        <div>Courier: <strong>${escapeHtml(order.shippingCourier)}</strong></div>
        <div style="margin-top:4px;">
          AWB: <strong style="font-family:monospace;font-size:14px;">${escapeHtml(
            order.shiprocketAwb || 'PENDING GENERATION'
          )}</strong>
        </div>
        <div style="margin-top:4px;">Total Packs: <strong>${totalPacks} units</strong></div>
        <div>Est. Weight: <strong>${order.parcelWeightKg.toFixed(2)} kg</strong></div>
        <div>Occasion: <strong>${escapeHtml(order.occasion || 'Daily Family Snacking')}</strong></div>
      </div>
    </div>

    ${
      order.kitchenNote
        ? `<div class="note-box">📝 CUSTOMER KITCHEN NOTE: "${escapeHtml(order.kitchenNote)}"</div>`
        : ''
    }

    <table>
      <thead>
        <tr>
          <th style="width:40px;text-align:center;">Done</th>
          <th>Pack Name</th>
          <th style="width:110px;">Net Weight</th>
          <th class="num" style="width:90px;">Qty to Pack</th>
        </tr>
      </thead>
      <tbody>
        ${itemsHtml}
      </tbody>
    </table>

    <div class="footer">
      <div>Packed By: ____________________ &nbsp;&nbsp; QC Checked: ____________________</div>
      <div>${escapeHtml(companyName)} · ${escapeHtml(supportPhone)}</div>
    </div>
  `;

  openPrintPopup(`Packing Slip ${order.id} - ${companyName}`, body);
}
