/**
 * Universal Indian GST tax helper for Pacific Restroom Cubicle Admin Console
 *
 * Seller State: Delhi (State Code: '07')
 *
 * Rules:
 * 1. If Bill / Recipient state code is '07' or state name is 'Delhi' (case-insensitive):
 *    - Intra-state supply
 *    - Total GST (18%) is strictly SPLIT into:
 *      * CGST: 9%
 *      * SGST: 9%
 *      * IGST: 0%
 * 2. If Bill / Recipient state is NOT Delhi (Inter-state supply):
 *    - Total GST (18%) is applied as:
 *      * IGST: 18%
 *      * CGST: 0%
 *      * SGST: 0%
 * 3. If SEZ Exemption is active (LUT/Bond):
 *    - 0% GST (CGST 0%, SGST 0%, IGST 0%)
 */

export interface GstTaxBreakdown {
  isDelhi: boolean;
  isIntraState: boolean;
  isSez: boolean;
  taxableAmount: number;
  totalGstRate: number;
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  igstRate: number;
  igstAmount: number;
  totalTax: number;
  grandTotal: number;
}

export const GST_STATE_CODE_MAP: Record<string, string> = {
  '01': 'Jammu and Kashmir',
  '02': 'Himachal Pradesh',
  '03': 'Punjab',
  '04': 'Chandigarh',
  '05': 'Uttarakhand',
  '06': 'Haryana',
  '07': 'Delhi',
  '08': 'Rajasthan',
  '09': 'Uttar Pradesh',
  '10': 'Bihar',
  '11': 'Sikkim',
  '12': 'Arunachal Pradesh',
  '13': 'Nagaland',
  '14': 'Manipur',
  '15': 'Mizoram',
  '16': 'Tripura',
  '17': 'Meghalaya',
  '18': 'Assam',
  '19': 'West Bengal',
  '20': 'Jharkhand',
  '21': 'Odisha',
  '22': 'Chhattisgarh',
  '23': 'Madhya Pradesh',
  '24': 'Gujarat',
  '26': 'Dadra and Nagar Haveli and Daman and Diu',
  '27': 'Maharashtra',
  '29': 'Karnataka',
  '30': 'Goa',
  '31': 'Lakshadweep',
  '32': 'Kerala',
  '33': 'Tamil Nadu',
  '34': 'Puducherry',
  '35': 'Andaman and Nicobar Islands',
  '36': 'Telangana',
  '37': 'Andhra Pradesh',
  '38': 'Ladakh',
};

export function isDelhiState(
  stateCode?: string | null,
  stateName?: string | null,
  gstin?: string | null,
  address?: string | null
): boolean {
  // 1. HIGHEST PRIORITY: GSTIN Number
  // Statutory rule: If GST number is provided, the first 2 digits are the sole determinant of tax jurisdiction:
  // Starts with '07' -> Delhi Intra-State (CGST: 9% + SGST: 9%)
  // Any other state code -> Inter-State (IGST: 18%)
  const cleanGstin = (gstin || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (cleanGstin.length >= 2) {
    return cleanGstin.startsWith('07');
  }

  // 2. Unregistered / B2C buyer fallback (when no GST number is provided)
  if (stateCode) {
    const cleanCode = stateCode.trim();
    if (cleanCode === '07' || cleanCode === '7') return true;
    // If state code is explicitly another 2-digit state (e.g. '06', '27'), it is NOT Delhi
    if (/^\d{1,2}$/.test(cleanCode) && cleanCode !== '07' && cleanCode !== '7') {
      return false;
    }
  }

  if (stateName) {
    const s = stateName.trim().toLowerCase();
    if (s === 'delhi' || s.includes('delhi')) return true;
    if (s.length > 0 && !s.includes('delhi')) return false;
  }

  if (address) {
    // Only if address explicitly contains Delhi and does not name another state
    if (
      /\b(new\s+delhi|delhi)\b/i.test(address) &&
      !/\b(haryana|gurgaon|gurugram|noida|uttar\s+pradesh|up|rajasthan|punjab|maharashtra|karnataka|gujarat|bengal)\b/i.test(address)
    ) {
      return true;
    }
  }

  return false;
}

export function isIntraStateSupply(
  buyerStateCode?: string | null,
  buyerStateName?: string | null,
  buyerGstin?: string | null,
  buyerAddress?: string | null,
  sellerStateCode = '07'
): boolean {
  const cleanSellerCode = (sellerStateCode || '07').trim().padStart(2, '0');
  const cleanBuyerGstin = (buyerGstin || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');

  if (cleanBuyerGstin.length >= 2) {
    return cleanBuyerGstin.startsWith(cleanSellerCode);
  }

  if (buyerStateCode) {
    const cleanBuyerCode = buyerStateCode.trim().padStart(2, '0');
    if (cleanBuyerCode === cleanSellerCode) return true;
    if (/^\d{1,2}$/.test(cleanBuyerCode)) return false;
  }

  if (buyerStateName) {
    const sellerStateName = GST_STATE_CODE_MAP[cleanSellerCode]?.toLowerCase();
    const bName = buyerStateName.trim().toLowerCase();
    if (sellerStateName && (bName === sellerStateName || bName.includes(sellerStateName))) return true;
  }

  if (cleanSellerCode === '07') {
    return isDelhiState(buyerStateCode, buyerStateName, buyerGstin, buyerAddress);
  }

  return false;
}

export function calculateGstSplit(
  taxableAmount: number,
  stateCode?: string | null,
  stateName?: string | null,
  isSez = false,
  totalGstRate = 18,
  gstin?: string | null,
  address?: string | null,
  sellerStateCode = '07'
): GstTaxBreakdown {
  const taxable = Math.max(0, Number(taxableAmount) || 0);
  const isIntraState = isIntraStateSupply(stateCode, stateName, gstin, address, sellerStateCode);
  const isDelhi = isIntraState && ((sellerStateCode || '07').trim().padStart(2, '0') === '07');

  if (isSez) {
    return {
      isDelhi,
      isIntraState,
      isSez: true,
      taxableAmount: taxable,
      totalGstRate: 0,
      cgstRate: 0,
      cgstAmount: 0,
      sgstRate: 0,
      sgstAmount: 0,
      igstRate: 0,
      igstAmount: 0,
      totalTax: 0,
      grandTotal: Math.round(taxable),
    };
  }

  const effectiveRate = Number(totalGstRate) || 18;
  const totalTax = Math.round(taxable * (effectiveRate / 100) * 100) / 100;

  if (isIntraState) {
    const halfRate = effectiveRate / 2; // e.g. 9%
    const halfTax = Math.round(taxable * (halfRate / 100) * 100) / 100;
    return {
      isDelhi,
      isIntraState: true,
      isSez: false,
      taxableAmount: taxable,
      totalGstRate: effectiveRate,
      cgstRate: halfRate,
      cgstAmount: halfTax,
      sgstRate: halfRate,
      sgstAmount: halfTax,
      igstRate: 0,
      igstAmount: 0,
      totalTax: Math.round(halfTax * 2 * 100) / 100,
      grandTotal: Math.round(taxable + halfTax * 2),
    };
  } else {
    return {
      isDelhi: false,
      isIntraState: false,
      isSez: false,
      taxableAmount: taxable,
      totalGstRate: effectiveRate,
      cgstRate: 0,
      cgstAmount: 0,
      sgstRate: 0,
      sgstAmount: 0,
      igstRate: effectiveRate,
      igstAmount: totalTax,
      totalTax,
      grandTotal: Math.round(taxable + totalTax),
    };
  }
}

/**
 * Determines whether a line item is strictly a commercial Restroom Cubicle unit
 * (and NOT a raw compact laminate board sheet, hardware accessory, urinal partition screen, modular locker, or service charge).
 */
export function isRestroomCubicleItem(item: {
  systemCategory?: string;
  itemType?: string;
  description?: string;
  unit?: string;
  hsnSac?: string;
  modelId?: string;
}): boolean {
  if (!item) return false;

  // 1. Explicit unit check
  const unit = (item.unit || '').toUpperCase().trim();
  if (unit === 'CUBICLE') return true;
  if (['SQFT', 'SQM', 'SFT', 'SHEET', 'SHEETS', 'BOARD', 'BOARDS', 'PAIR', 'PAIRS', 'MTR', 'KG', 'BOX', 'PKT', 'BAG', 'ROLL', 'BUNDLE'].includes(unit)) {
    return false;
  }

  // 2. Explicit systemCategory or itemType check
  const category = (item.systemCategory || item.itemType || '').toLowerCase().trim();
  if (category === 'cubicle') return true;
  if (['board', 'hardware', 'ump', 'locker', 'vanity', 'freight', 'transport', 'installation', 'service'].includes(category)) {
    return false;
  }

  // 3. Explicit HSN / SAC codes check
  const hsn = (item.hsnSac || '').trim();
  if (['995469', '996511', '8302'].includes(hsn)) {
    return false;
  }

  // 4. Description inspection
  const desc = (item.description || '').toLowerCase();
  if (!desc) return false;

  // Exclude non-cubicle products
  const nonCubicleKeywords = [
    'urinal', 'ump', 'modesty', 'screen', 'divider',
    'locker', 'vanity',
    'board sheet', 'compact sheet', 'laminate sheet', 'hpl board', 'raw board',
    'hardware', 'hinge', 'gravity hinge', 'privacy lock', 'indicator lock',
    'supporting leg', 'support leg', 'coat hook', 'door pull', 'door knob',
    'clamp', 'channel', 'top rail', 'bracket', 'screw', 'fastener',
    'freight', 'transportation', 'installation charge', 'erection charge'
  ];
  if (nonCubicleKeywords.some((kw) => desc.includes(kw))) {
    return false;
  }

  // Include cubicle products
  if (desc.includes('cubicle') || desc.includes('cubical') || desc.includes('toilet partition') || desc.includes('restroom partition') || desc.includes('restroom system')) {
    return true;
  }

  // Recognized cubicle catalog model titles
  const cubicleModelNames = ['classy', 'master', 'elite', 'privo', 'titanium', 'aerolam', 'kids', 'solid plastic', 'vibrant', 'comfort'];
  if (cubicleModelNames.some((m) => desc.includes(m))) {
    return true;
  }

  return false;
}

/**
 * Format and deduplicate structured Indian address lines (prevents duplicate cities like "New Delhi, New Delhi", repeated PIN, etc.)
 */
export function formatStructuredAddress(
  addressLine?: string | null,
  city?: string | null,
  pincode?: string | null,
  state?: string | null
): string {
  const parts: string[] = [];
  const cleanAddr = (addressLine || '').trim().replace(/^,\s*|,\s*$/g, '');
  if (cleanAddr) {
    parts.push(cleanAddr);
  }

  const cleanCity = (city || '').trim();
  if (cleanCity) {
    const addrLower = cleanAddr.toLowerCase();
    const cityLower = cleanCity.toLowerCase();
    const alreadyHasCity =
      addrLower === cityLower ||
      addrLower.includes(`, ${cityLower}`) ||
      addrLower.includes(`${cityLower},`) ||
      addrLower.endsWith(` ${cityLower}`) ||
      addrLower.startsWith(`${cityLower} `);

    if (!alreadyHasCity) {
      parts.push(cleanCity);
    }
  }

  const cleanPin = (pincode || '').trim().replace(/[^0-9]/g, '');
  if (cleanPin && cleanPin.length === 6) {
    if (!cleanAddr.includes(cleanPin)) {
      parts.push(`PIN: ${cleanPin}`);
    }
  }

  const joined = parts.join(', ');
  const tokens = joined.split(',').map((t) => t.trim()).filter(Boolean);
  const deduped: string[] = [];
  const seen = new Set<string>();

  for (const t of tokens) {
    const lower = t.toLowerCase();
    if (seen.has(lower)) continue;
    if ((lower === 'delhi' || lower === 'new delhi') && (seen.has('delhi') || seen.has('new delhi'))) {
      continue;
    }
    seen.add(lower);
    deduped.push(t);
  }

  return deduped.join(', ').replace(/,\s*,/g, ',').replace(/^,\s*|,\s*$/g, '').trim();
}

const HARDWARE_HSN_PREFIXES = ['8302', '7610', '7604', '3925', '4008', '7318', '7326', '8301'];
const HARDWARE_EXACT_UNITS = [
  'SET',
  'SETS',
  'PAIR',
  'PAIRS',
  'MTR',
  'RMT',
  'KG',
  'PKT',
  'BOX',
  'ROLL',
  'BUNDLE',
];
const MATERIAL_UNITS_WITH_KEYWORDS = [...HARDWARE_EXACT_UNITS, 'NOS', 'PCS', 'LOT'];
const NON_LOCKER_UNITS = [
  ...MATERIAL_UNITS_WITH_KEYWORDS,
  'SQFT',
  'SQM',
  'SFT',
  'SHEET',
  'SHEETS',
];

const HARDWARE_KEYWORD_REGEX =
  /\b(screw|screws|bolt|bolts|nut|nuts|washer|anchor|anchors|fastener|fasteners|channel|rail|hinge|hinges|lock|locks|cam lock|clamp|clamps|tape|stopper|fitting|fittings|bracket|brackets|handle|handles|knob|knobs|hook|hooks|coat hook|leg|legs|shoe|rubber|gasket|seal|infill|extrusion|profile|section|hardware)\b/i;

export function hasHardwareScope(doc: any): boolean {
  if (!doc || typeof doc !== 'object') return false;

  const scope = String(doc.quotationScope || doc.piScope || '').toUpperCase().trim();
  const qType = String(doc.quotationType || '').toLowerCase().trim();
  if (scope === 'HARDWARE' || scope === 'CUSTOM_HARDWARE' || qType === 'custom_hardware') {
    return true;
  }

  const other = String(doc.otherTerms || '');
  const general = String(doc.generalTerms || '');
  if (
    other.includes('[QUOTATION_SCOPE:HARDWARE]') ||
    other.includes('[PI_SCOPE:HARDWARE]') ||
    general.includes('[QUOTATION_SCOPE:HARDWARE]') ||
    general.includes('[PI_SCOPE:HARDWARE]')
  ) {
    return true;
  }

  const termsArr = Array.isArray(doc.terms)
    ? doc.terms
    : Array.isArray(doc.termsJson)
      ? doc.termsJson
      : [];

  return termsArr.some((t: any) => {
    const txt = typeof t === 'string' ? t : String(t?.text || '');
    return txt.includes('[PI_SCOPE:HARDWARE]') || txt.includes('[QUOTATION_SCOPE:HARDWARE]');
  });
}

export function isHardwareItem(item: any, docOrScope?: any): boolean {
  if (!item) return false;

  const isDocHardware =
    docOrScope === true ||
    String(docOrScope || '').toUpperCase() === 'HARDWARE' ||
    hasHardwareScope(docOrScope);

  if (isDocHardware) return true;

  const customSpecs =
    (typeof item.customSpecsJson === 'object' && item.customSpecsJson !== null
      ? item.customSpecsJson
      : typeof item.specsJson === 'object' && item.specsJson !== null
        ? item.specsJson
        : {}) || {};

  const sysCat = String(item.systemCategory || customSpecs.systemCategory || '').toLowerCase().trim();
  const itemType = String(item.itemType || customSpecs.itemType || '').toLowerCase().trim();

  if (itemType === 'hardware' || sysCat === 'hardware' || customSpecs.isHardware === true) {
    return true;
  }

  if (sysCat === 'locker' || sysCat === 'cubicle' || sysCat === 'ump' || sysCat === 'board') {
    return false;
  }

  const hsn = String(item.hsnSac || item.hsnCode || customSpecs.hsnSac || '').trim();
  if (HARDWARE_HSN_PREFIXES.some((prefix) => hsn.startsWith(prefix))) {
    return true;
  }

  const descLower = String(item.description || item.itemDescription || '').toLowerCase();
  const unitUpper = String(item.unit || '').toUpperCase().trim();

  if (
    descLower.includes('cubicle') ||
    descLower.includes('toilet partition') ||
    descLower.includes('restroom partition')
  ) {
    return false;
  }

  if (HARDWARE_EXACT_UNITS.includes(unitUpper) && sysCat !== 'custom') {
    return true;
  }

  if ((MATERIAL_UNITS_WITH_KEYWORDS.includes(unitUpper) || !unitUpper) && HARDWARE_KEYWORD_REGEX.test(descLower)) {
    if (!descLower.includes('cabinet') && !descLower.includes('modular locker')) {
      return true;
    }
  }

  return false;
}

export function isLockerItem(item: any, docOrScope?: any): boolean {
  if (!item) return false;
  if (isHardwareItem(item, docOrScope)) return false;

  const customSpecs =
    (typeof item.customSpecsJson === 'object' && item.customSpecsJson !== null
      ? item.customSpecsJson
      : typeof item.specsJson === 'object' && item.specsJson !== null
        ? item.specsJson
        : {}) || {};

  const sysCat = String(item.systemCategory || customSpecs.systemCategory || '').toLowerCase().trim();
  const itemType = String(item.itemType || customSpecs.itemType || '').toLowerCase().trim();

  if (['board', 'ump', 'cubicle'].includes(sysCat)) return false;
  if (itemType === 'custom' || sysCat === 'custom' || item.isCustom === true || customSpecs.isCustom === true) {
    return sysCat === 'locker';
  }

  if (sysCat === 'locker') return true;

  const unitStr = String(item.unit || '').trim();
  const unitUpper = unitStr.toUpperCase();
  if (NON_LOCKER_UNITS.includes(unitUpper)) {
    return false;
  }

  const descLower = String(item.description || item.itemDescription || '').toLowerCase();
  const modelName = String(
    item.customModelName ||
      item.modelName ||
      customSpecs.customModelName ||
      customSpecs.modelName ||
      item.model?.title ||
      ''
  ).toLowerCase();
  const unitLower = unitStr.toLowerCase();

  return Boolean(
    descLower.includes('locker') ||
      /\btier\b/i.test(descLower) ||
      unitLower.includes('tier') ||
      (/^\d+$/.test(unitStr) && !descLower.includes('cubicle')) ||
      modelName.includes('locker')
  );
}
