import { NextResponse } from 'next/server';

const BASE = 'https://es.punjab-zameen.gov.pk/eStampCitizenPortal/api/Proxy/Locations';

async function fetchPunjabApi(pathWithQuery, jsonBody = null) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const opts = {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; GetLegalSolution/2.0)',
      },
      signal: controller.signal,
      cache: 'no-store',
    };
    if (jsonBody !== null) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(jsonBody);
    }
    const res = await fetch(`${BASE}${pathWithQuery}`, opts);
    if (!res.ok) {
      return { ok: false, status: res.status, error: `Upstream returned HTTP ${res.status}` };
    }
    const data = await res.json();
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      status: 502,
      error: err?.name === 'AbortError' ? 'Punjab e-Stamping portal timed out' : (err?.message || 'Upstream request failed'),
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
