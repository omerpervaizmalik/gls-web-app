import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const preferredRegion = ['dxb1', 'bom1', 'sin1'];
export const dynamic = 'force-dynamic';

const BASE = 'https://es.punjab-zameen.gov.pk/eStampCitizenPortal/api/Proxy/Locations';

async function fetchPunjabApi(pathWithQuery, jsonBody = null) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    const bodyStr = jsonBody !== null ? JSON.stringify(jsonBody) : '';
    const opts = {
      method: 'POST',
      headers: {
        Accept: 'application/json, text/plain, */*',
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': String(Buffer.byteLength(bodyStr)),
        'X-Requested-With': 'XMLHttpRequest',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Referer: 'https://es.punjab-zameen.gov.pk/eStampCitizenPortal/ChallanFormView/RateOfChallanView?name=PropertyDCValuation&vCount=62',
        Origin: 'https://es.punjab-zameen.gov.pk',
      },
      body: bodyStr,
      signal: controller.signal,
      cache: 'no-store',
    };
    const res = await fetch(`${BASE}${pathWithQuery}`, opts);
    if (!res.ok) {
      return { ok: false, status: res.status, error: `Upstream returned HTTP ${res.status}` };
    }
    const data = await res.json();
    return { ok: true, data };
  } catch (err) {
    const causeCode = err?.cause?.code || err?.code || '';
    const causeMsg = err?.cause?.message || '';
    return {
      ok: false,
      status: 502,
      error:
        err?.name === 'AbortError'
          ? 'Punjab e-Stamping portal timed out'
          : [err?.message || 'Upstream request failed', causeCode, causeMsg].filter(Boolean).join(' | '),
    };
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action') || '';

  let target = null;
  if (action === 'districts') {
    target = '/AllDistricts';
  } else if (action === 'tehsils') {
    const id = encodeURIComponent(searchParams.get('districtId') || '');
    target = `/TehsilsByDistrictId?Id=${id}`;
  } else if (action === 'towns') {
    const id = encodeURIComponent(searchParams.get('tehsilId') || '');
    target = `/TownByTehsilId?Id=${id}`;
  } else if (action === 'circles') {
    const id = encodeURIComponent(searchParams.get('tehsilId') || '');
    const town = encodeURIComponent(searchParams.get('town') || '');
    target = `/RevenueCircleByTehsilId?id=${id}&town=${town}`;
  } else if (action === 'floors') {
    const rc = encodeURIComponent(searchParams.get('revenueCircleId') || '');
    target = `/GetFloors?RevenueCircleId=${rc}`;
  } else if (action === 'areas') {
    const id = encodeURIComponent(searchParams.get('tehsilId') || '');
    const town = encodeURIComponent(searchParams.get('town') || '');
    const rc = encodeURIComponent(searchParams.get('revenueCircleId') || '');
    target = `/PropertyAreaByLandInfo?TehsilId=${id}&town=${town}&RevenueCircleId=${rc}`;
  } else if (action === 'classifications') {
    const id = encodeURIComponent(searchParams.get('tehsilId') || '');
    const town = encodeURIComponent(searchParams.get('town') || '');
    const rc = encodeURIComponent(searchParams.get('revenueCircleId') || '');
    const areaName = encodeURIComponent(searchParams.get('propertyAreaName') || '');
    target = `/AllLandClassificationsByPropertyArea?PropertyAreaName=${areaName}&revenueCircleId=${rc}&tehsilId=${id}&town=${town}`;
  } else if (action === 'locations') {
    const id = encodeURIComponent(searchParams.get('tehsilId') || '');
    const town = encodeURIComponent(searchParams.get('town') || '');
    const rc = encodeURIComponent(searchParams.get('revenueCircleId') || '');
    const areaId = encodeURIComponent(searchParams.get('propertyAreaId') || '');
    const classId = encodeURIComponent(searchParams.get('landClassificationId') || '');
    target = `/AllLocationsByPropertyAreaId?tehsilId=${id}&town=${town}&PropertyAreaID=${areaId}&revenueCircleId=${rc}&landClassificationId=${classId}`;
  } else {
    return NextResponse.json({ error: 'Unsupported action' }, { status: 400 });
  }

  const result = await fetchPunjabApi(target);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const list = Array.isArray(result.data)
    ? result.data
        .filter((item) => item && item.Name && item.Name !== 'No Data Exist')
        .map((item) => ({
          id: item.Id ?? item.IdString ?? item.Name,
          name: String(item.Name).trim(),
        }))
    : [];

  return NextResponse.json({ items: list });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = {
      Tehsilid: Number(body.tehsilId) || 0,
      Town: String(body.town || ''),
      MarlaQuantity: String(body.marlaQuantity || '1'),
      Floorid: Number(body.floorId) || 2,
      Location: String(body.location || ''),
      PropertyAreaId: Number(body.propertyAreaId) || 0,
      RevenueCircleId: Number(body.revenueCircleId) || 0,
      LandClassificationId: Number(body.landClassificationId) || 11,
      PropertyAreaName: String(body.propertyAreaName || ''),
    };

    const result = await fetchPunjabApi('/PropertyAreaRateByLandInfo', payload);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    const d = result.data || {};
    const dcRate = Number(d.DCRate || d.DCRateString || 0);
    const sqFtRate = Number(d.SqFtRateString || d.SqFtRate || 0);
    const marlaQty = Math.max(0, Number(payload.MarlaQuantity) || 1);

    return NextResponse.json({
      dcRate,
      sqFtRate,
      unit: d.DCRateUnit || 'Marla',
      propertyAreaName: d.PropertyAreaName || payload.PropertyAreaName,
      isCantonment: Boolean(d.isContonment),
      marlaQuantity: marlaQty,
      totalLandValue: Math.round(dcRate * marlaQty),
    });
  } catch (err) {
    return NextResponse.json({ error: err?.message || 'Invalid request' }, { status: 400 });
  }
}
