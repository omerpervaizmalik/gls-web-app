import { NextResponse } from 'next/server';
import dcData from '@/data/punjab-dc-rates.json';

export const runtime = 'nodejs';

// Tuple layout: [0:district, 1:tehsil, 2:town, 3:circle, 4:area, 5:classification, 6:location, 7:dcRate, 8:sqFtRate]
const ROWS = Array.isArray(dcData?.rows) ? dcData.rows : [];

function uniqueSorted(values) {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b));
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action') || '';
  const district = searchParams.get('district') || '';
  const tehsil = searchParams.get('tehsil') || '';
  const town = searchParams.get('town') || '';
  const circle = searchParams.get('circle') || '';
  const area = searchParams.get('area') || '';
  const classification = searchParams.get('classification') || '';

  if (action === 'meta') {
    return NextResponse.json({
      updatedAt: dcData?.updatedAt || '',
      source: dcData?.source || '',
      totalRecords: ROWS.length,
      districts: uniqueSorted(ROWS.map((r) => r[0])),
    });
  }

  if (action === 'search') {
    const q = (searchParams.get('q') || '').trim().toLowerCase();
    if (!q || q.length < 2) {
      return NextResponse.json({ items: [] });
    }
    const matches = [];
    for (let i = 0; i < ROWS.length; i += 1) {
      const r = ROWS[i];
      if (district && r[0] !== district) continue;
      if (classification && r[5] !== classification) continue;
      const hay = `${r[0]} ${r[1]} ${r[2]} ${r[3]} ${r[4]} ${r[5]} ${r[6]}`.toLowerCase();
      if (hay.includes(q)) {
        matches.push({
          district: r[0],
          tehsil: r[1],
          town: r[2],
          circle: r[3],
          area: r[4],
          classification: r[5],
          location: r[6],
          dcRate: r[7],
          sqFtRate: r[8],
        });
        if (matches.length >= 40) break;
      }
    }
    return NextResponse.json({ items: matches });
  }

  if (action === 'districts') {
    return NextResponse.json({ items: uniqueSorted(ROWS.map((r) => r[0])).map((name) => ({ id: name, name })) });
  }

  if (action === 'tehsils') {
    const list = uniqueSorted(ROWS.filter((r) => !district || r[0] === district).map((r) => r[1]));
    return NextResponse.json({ items: list.map((name) => ({ id: name, name })) });
  }

  if (action === 'towns') {
    const list = uniqueSorted(
      ROWS.filter((r) => (!district || r[0] === district) && (!tehsil || r[1] === tehsil)).map((r) => r[2])
    );
    return NextResponse.json({ items: list.map((name) => ({ id: name, name })) });
  }

  if (action === 'circles') {
    const list = uniqueSorted(
      ROWS.filter(
        (r) => (!district || r[0] === district) && (!tehsil || r[1] === tehsil) && (!town || r[2] === town)
      ).map((r) => r[3])
    );
    return NextResponse.json({ items: list.map((name) => ({ id: name, name })) });
  }

  if (action === 'areas') {
    const list = uniqueSorted(
      ROWS.filter(
        (r) =>
          (!district || r[0] === district) &&
          (!tehsil || r[1] === tehsil) &&
          (!town || r[2] === town) &&
          (!circle || r[3] === circle)
      ).map((r) => r[4])
    );
    return NextResponse.json({ items: list.map((name) => ({ id: name, name })) });
  }

  if (action === 'classifications') {
    const list = uniqueSorted(
      ROWS.filter(
        (r) =>
          (!district || r[0] === district) &&
          (!tehsil || r[1] === tehsil) &&
          (!town || r[2] === town) &&
          (!circle || r[3] === circle) &&
          (!area || r[4] === area)
      ).map((r) => r[5])
    );
    return NextResponse.json({ items: list.map((name) => ({ id: name, name })) });
  }

  if (action === 'locations') {
    const list = uniqueSorted(
      ROWS.filter(
        (r) =>
          (!district || r[0] === district) &&
          (!tehsil || r[1] === tehsil) &&
          (!town || r[2] === town) &&
          (!circle || r[3] === circle) &&
          (!area || r[4] === area) &&
          (!classification || r[5] === classification)
      ).map((r) => r[6])
    );
    return NextResponse.json({ items: list.map((name) => ({ id: name, name })) });
  }

  return NextResponse.json({ error: 'Unsupported action' }, { status: 400 });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { district, tehsil, town, circle, area, classification, location, marlaQuantity } = body;
    const match = ROWS.find(
      (r) =>
        (!district || r[0] === district) &&
        (!tehsil || r[1] === tehsil) &&
        (!town || r[2] === town) &&
        (!circle || r[3] === circle) &&
        (!area || r[4] === area) &&
        (!classification || r[5] === classification) &&
        (!location || r[6] === location)
    );

    if (!match) {
      return NextResponse.json({ error: 'No matching DC valuation record found' }, { status: 404 });
    }

    const dcRate = Number(match[7] || 0);
    const sqFtRate = Number(match[8] || 0);
    const marlaQty = Math.max(0, Number(marlaQuantity) || 1);

    return NextResponse.json({
      district: match[0],
      tehsil: match[1],
      town: match[2],
      circle: match[3],
      propertyAreaName: match[4],
      classification: match[5],
      location: match[6],
      dcRate,
      sqFtRate,
      unit: 'Marla',
      marlaQuantity: marlaQty,
      totalLandValue: Math.round(dcRate * marlaQty),
    });
  } catch (err) {
    return NextResponse.json({ error: err?.message || 'Invalid request' }, { status: 400 });
  }
}
