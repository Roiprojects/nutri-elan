import type { NextApiRequest, NextApiResponse } from 'next';
import { readDatabase } from '../../../lib/db';

export interface ShiprocketRateResponse {
  serviceable: boolean;
  pincode: string;
  charge: number;
  courierName: string;
  etd: string;
  zoneLabel: string;
  weightKg: number;
  cod: boolean;
  source: 'shiprocket_live' | 'shiprocket_zone_estimate';
  error?: string;
}

interface CachedToken {
  token: string;
  expiresAt: number;
}

let cachedShiprocketToken: CachedToken | null = null;

async function getShiprocketToken(): Promise<string | null> {
  const email = process.env.SHIPROCKET_EMAIL;
  const password = process.env.SHIPROCKET_PASSWORD;
  if (!email || !password) return null;

  if (cachedShiprocketToken && cachedShiprocketToken.expiresAt > Date.now()) {
    return cachedShiprocketToken.token;
  }

  try {
    const res = await fetch('https://apiv2.shiprocket.in/v1/external/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { token?: string };
    if (!data.token) return null;

    // Shiprocket tokens remain valid for 10 days; cache for 9 days in memory
    cachedShiprocketToken = {
      token: data.token,
      expiresAt: Date.now() + 9 * 24 * 60 * 60 * 1000,
    };
    return data.token;
  } catch {
    return null;
  }
}

function estimateByIndianPinZone(
  pincode: string,
  weightKg: number,
  cod: boolean,
  codExtraFee = 25,
  dispatchTimeline = '3–4 days'
): ShiprocketRateResponse {
  const prefix3 = parseInt(pincode.slice(0, 3), 10);
  const firstDigit = parseInt(pincode[0], 10);
  const extraHalfKgSlabs = Math.max(0, Math.ceil((weightKg - 0.5) / 0.5));
  const codSurcharge = cod ? codExtraFee : 0;

  // Zone A: Bengaluru Metro & Rural (Dispatch Hub: 560050)
  if (prefix3 >= 560 && prefix3 <= 562) {
    return {
      serviceable: true,
      pincode,
      charge: 38 + extraHalfKgSlabs * 18 + codSurcharge,
      courierName: 'Shiprocket Surface · Bengaluru Local',
      etd: `Dispatched in ${dispatchTimeline} · 1–2 days transit`,
      zoneLabel: 'Bengaluru Local',
      weightKg,
      cod,
      source: 'shiprocket_zone_estimate',
    };
  }

  // Zone B: Karnataka & South India (500–699)
  if (firstDigit === 5 || firstDigit === 6) {
    return {
      serviceable: true,
      pincode,
      charge: 52 + extraHalfKgSlabs * 24 + codSurcharge,
      courierName: 'Shiprocket Express · South India',
      etd: `Dispatched in ${dispatchTimeline} · 2–3 days transit`,
      zoneLabel: 'South India Zone',
      weightKg,
      cod,
      source: 'shiprocket_zone_estimate',
    };
  }

  // Zone C: West & Central India (300–499)
  if (firstDigit === 3 || firstDigit === 4) {
    return {
      serviceable: true,
      pincode,
      charge: 64 + extraHalfKgSlabs * 28 + codSurcharge,
      courierName: 'Shiprocket Surface · West & Central',
      etd: `Dispatched in ${dispatchTimeline} · 3–4 days transit`,
      zoneLabel: 'West & Central Zone',
      weightKg,
      cod,
      source: 'shiprocket_zone_estimate',
    };
  }

  // Zone E: Special Zones (J&K, Ladakh, Northeast, Islands)
  if (
    (prefix3 >= 180 && prefix3 <= 194) ||
    (prefix3 >= 780 && prefix3 <= 799) ||
    prefix3 === 744 ||
    prefix3 === 682
  ) {
    return {
      serviceable: true,
      pincode,
      charge: 92 + extraHalfKgSlabs * 38 + codSurcharge,
      courierName: 'Shiprocket Priority · Special Zone',
      etd: `Dispatched in ${dispatchTimeline} · 5–7 days transit`,
      zoneLabel: 'Special Courier Zone',
      weightKg,
      cod,
      source: 'shiprocket_zone_estimate',
    };
  }

  // Zone D: North & East India (110–299, 700–855)
  return {
    serviceable: true,
    pincode,
    charge: 74 + extraHalfKgSlabs * 32 + codSurcharge,
    courierName: 'Shiprocket Pan-India Courier',
    etd: `Dispatched in ${dispatchTimeline} · 4–5 days transit`,
    zoneLabel: 'North & East Zone',
    weightKg,
    cod,
    source: 'shiprocket_zone_estimate',
  };
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ShiprocketRateResponse | { error: string; serviceable: false }>
) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ serviceable: false, error: 'Method not allowed' });
  }

  const rawPin = String(req.method === 'POST' ? req.body?.pincode ?? '' : req.query.pincode ?? '')
    .replace(/\D/g, '')
    .slice(0, 6);

  if (!/^[1-9][0-9]{5}$/.test(rawPin)) {
    return res.status(400).json({
      serviceable: false,
      error: 'Enter a valid 6-digit Indian PIN code (e.g. 560050).',
    });
  }

  const rawWeight = Number(
    req.method === 'POST' ? req.body?.weightKg ?? 0.5 : req.query.weightKg ?? 0.5
  );
  const weightKg = Number.isFinite(rawWeight) ? Math.max(0.25, Math.min(20, rawWeight)) : 0.5;
  const cod = Boolean(
    req.method === 'POST' ? req.body?.cod : req.query.cod === 'true' || req.query.cod === '1'
  );
  let codExtraFee = 25;
  let dispatchTimeline = '3–4 days';
  let pickupPostcode = process.env.SHIPROCKET_PICKUP_PINCODE || '560050';
  try {
    const db = await readDatabase();
    if (typeof db.settings.codExtraFee === 'number') {
      codExtraFee = db.settings.codExtraFee;
    }
    if (db.settings.dispatchTimeline) {
      dispatchTimeline = db.settings.dispatchTimeline;
    }
    if (!process.env.SHIPROCKET_PICKUP_PINCODE && db.settings.pickupPincode) {
      pickupPostcode = db.settings.pickupPincode;
    }
  } catch {
    // Use defaults
  }

  const token = await getShiprocketToken();
  if (token) {
    try {
      const qs = new URLSearchParams({
        pickup_postcode: pickupPostcode,
        delivery_postcode: rawPin,
        weight: weightKg.toFixed(2),
        cod: cod ? '1' : '0',
      });

      const srRes = await fetch(
        `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?${qs.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (srRes.ok) {
        const srData = (await srRes.json()) as {
          data?: {
            recommended_courier_company_id?: number;
            available_courier_companies?: Array<{
              courier_company_id: number;
              courier_name: string;
              rate?: number;
              freight_charge?: number;
              cod_charges?: number;
              estimated_delivery_days?: string | number;
              etd?: string;
            }>;
          };
        };

        const couriers = srData?.data?.available_courier_companies || [];
        if (couriers.length > 0) {
          const recommendedId = srData?.data?.recommended_courier_company_id;
          const sorted = [...couriers].sort((a, b) => {
            const rateA = Number(a.rate ?? a.freight_charge ?? 9999);
            const rateB = Number(b.rate ?? b.freight_charge ?? 9999);
            return rateA - rateB;
          });
          const best =
            couriers.find((c) => c.courier_company_id === recommendedId) || sorted[0];

          const baseRate = Number(best.rate ?? best.freight_charge ?? 60);
          const codFee = cod ? Number(best.cod_charges ?? 0) : 0;
          const totalCharge = Math.max(1, Math.round(baseRate + codFee));
          const days = best.estimated_delivery_days
            ? `${best.estimated_delivery_days} days transit`
            : best.etd || '3–5 days transit';

          return res.status(200).json({
            serviceable: true,
            pincode: rawPin,
            charge: totalCharge,
            courierName: best.courier_name || 'Shiprocket Courier',
            etd: `Dispatched in 3–4 days · ${days}`,
            zoneLabel: 'Live Shiprocket Rate',
            weightKg,
            cod,
            source: 'shiprocket_live',
          });
        }

        return res.status(200).json({
          serviceable: false,
          error: `PIN code ${rawPin} is currently unserviceable via Shiprocket. Please check the PIN or contact +91 99723 87879.`,
        });
      }
    } catch {
      // Gracefully fall through to zone estimator if Shiprocket API temporarily unreachable
    }
  }

  return res
    .status(200)
    .json(estimateByIndianPinZone(rawPin, weightKg, cod, codExtraFee, dispatchTimeline));
}
