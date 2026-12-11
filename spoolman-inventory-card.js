// Spoolman Inventory Card — no external libraries or direct API credentials.
// Uses the Disane87 Spoolman integration and a boolean spool extra field.
export function readBoolean(value) {
  if (typeof value === 'string') {
    try { value = JSON.parse(value); } catch { value = value.toLowerCase(); }
  }
  if ([true, 'true', 'True', 'on', 1].includes(value)) return true;
  if ([false, 'false', 'False', 'off', 0].includes(value)) return false;
  return null;
}

function number(value) {
  return value !== null && value !== undefined && value !== '' &&
    Number.isFinite(Number(value)) ? Number(value) : null;
}

export function colors(value) {
  return String(value || '').split(',').map(s => s.trim().replace(/^#/, ''))
    .filter(s => /^[\da-f]{6}([\da-f]{2})?$/i.test(s)).map(s => '#' + s.toLowerCase());
}

export const FAMILIES = {
  black: ['Black', 'שחור'], white: ['White', 'לבן'], grey: ['Grey', 'אפור'], brown: ['Brown', 'חום'],
  red: ['Red', 'אדום'], orange: ['Orange', 'כתום'], yellow: ['Yellow', 'צהוב'], green: ['Green', 'ירוק'],
  cyan: ['Cyan', 'טורקיז'], blue: ['Blue', 'כחול'], purple: ['Purple', 'סגול'], pink: ['Pink', 'ורוד'],
};

/** Approximate colour family key (e.g. "blue") for a #rrggbb colour. */
export function colorFamily(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
  if (max < 0.18) return 'black';
  if (delta < 0.12) return max > 0.86 ? 'white' : 'grey';
  let hue = max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  hue = (hue * 60 + 360) % 360;
  if (hue < 45 && hue > 12 && max < 0.66) return 'brown';
  if (hue < 15 || hue >= 345) return 'red';
  if (hue < 45) return 'orange';
  if (hue < 70) return 'yellow';
  if (hue < 165) return 'green';
  if (hue < 195) return 'cyan';
  if (hue < 260) return 'blue';
  if (hue < 290) return 'purple';
  return 'pink';
}

const STRINGS = {
  en: {
    title: 'Filament inventory', subtitle: 'Your filament shelf', search: 'Search color, material, name…',
    search_label: 'Search color, material, name or location', all_colors: 'All colors',
    sort_label: 'Sort inventory', asc: 'Least first', desc: 'Most first', name: 'Name A → Z', id: 'Spool ID',
    opened_label: 'Opened filter', all_status: 'All statuses', open_only: 'Opened only', sealed_only: 'Sealed only',
    unset: 'Not set', filament: 'Filament', remaining: 'Remaining', opened: 'Opened', sealed: 'Sealed',
    saving: 'Saving…', roll: 'roll', rolls: 'rolls', unknown_weight: 'unknown', unknown: 'Unknown',
    no_match: 'No matching rolls. Empty, archived and unavailable rolls are hidden.',
    no_sensors: 'No spool sensors found. Check the Spoolman integration.',
    no_service: 'Spoolman update action is unavailable. Check the integration.',
    duplicate: 'Duplicate spool ID: use one Spoolman server.', save_hint: 'Save opened status to Spoolman',
    saved: 'Spool #{id}: saved to Spoolman.',
    unconfirmed: 'Spool #{id}: save was accepted, but refreshed status has not arrived. Check Spoolman before retrying.',
    failed: 'Could not confirm the save for #{id}: {error}. Check Spoolman before retrying.',
    exact_color: 'Filter by exact color', color_filter: 'Filter by color',
    edit_weight: 'Edit remaining weight', weight_remaining: 'Filament left', weight_scale: 'On scale (with spool)',
    empty_spool: 'empty spool {grams} g', save: 'Save', cancel: 'Cancel', grams: 'Grams',
    weight_invalid: 'Enter a weight in grams.', weight_below_spool: 'That is less than the empty spool ({grams} g).',
    weight_saved: 'Spool #{id}: weight set to {grams} g.',
  },
  he: {
    title: 'מלאי פילמנט', subtitle: 'מדף הפילמנטים שלך', search: 'חיפוש צבע, חומר, שם…',
    search_label: 'חיפוש לפי צבע, חומר, שם או מיקום', all_colors: 'כל הצבעים',
    sort_label: 'מיון המלאי', asc: 'מהמעט להרבה', desc: 'מהרבה למעט', name: 'שם א → ת', id: 'מספר ספול',
    opened_label: 'סינון פתוח/סגור', all_status: 'כל המצבים', open_only: 'פתוחים בלבד', sealed_only: 'סגורים בלבד',
    unset: 'לא הוגדר', filament: 'פילמנט', remaining: 'נשאר', opened: 'פתוח', sealed: 'סגור',
    saving: 'שומר…', roll: 'גליל', rolls: 'גלילים', unknown_weight: 'לא ידוע', unknown: 'לא ידוע',
    no_match: 'אין גלילים מתאימים. גלילים ריקים, בארכיון או לא זמינים מוסתרים.',
    no_sensors: 'לא נמצאו חיישני ספולים. בדוק את אינטגרציית Spoolman.',
    no_service: 'פעולת העדכון של Spoolman לא זמינה. בדוק את האינטגרציה.',
    duplicate: 'מספר ספול כפול: השתמש בשרת Spoolman אחד.', save_hint: 'שמירת מצב פתוח ב-Spoolman',
    saved: 'ספול #{id}: נשמר ב-Spoolman.',
    unconfirmed: 'ספול #{id}: השמירה התקבלה אבל המצב המעודכן לא הגיע. בדוק ב-Spoolman לפני ניסיון נוסף.',
    failed: 'לא ניתן לאשר את השמירה של #{id}: {error}. בדוק ב-Spoolman לפני ניסיון נוסף.',
    exact_color: 'סינון לפי צבע מדויק', color_filter: 'סינון לפי צבע',
    edit_weight: 'עריכת המשקל שנשאר', weight_remaining: 'פילמנט שנשאר', weight_scale: 'על המשקל (עם הגליל)',
    empty_spool: 'גליל ריק {grams} g', save: 'שמירה', cancel: 'ביטול', grams: 'גרמים',
    weight_invalid: 'יש להזין משקל בגרמים.', weight_below_spool: 'זה פחות ממשקל הגליל הריק ({grams} g).',
    weight_saved: 'ספול #{id}: המשקל עודכן ל-{grams} g.',
  },
};

/** UI language: explicit option, else Home Assistant's, else English. */
export function cardLanguage(config = {}, hass) {
  const pick = [config.language, hass?.locale?.language, hass?.language]
    .find(l => l && l !== 'auto');
  return String(pick || 'en').split('-')[0] === 'he' ? 'he' : 'en';
}

export function translate(lang, key, vars = {}) {
  const text = STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

export function familyName(key, lang) {
  return FAMILIES[key]?.[lang === 'he' ? 1 : 0] ?? key;
}

export const DEFAULTS = {
  opened_field: 'opened', max_height: 330, low_weight: 100, default_sort: 'asc',
  show_search: true, show_colors: true, show_filters: true, show_opened: true, edit_weight: true,
  language: 'auto',
};

/** Defaults plus validated user options; bad values fall back instead of breaking the card. */
export function normalizeConfig(config = {}) {
  if (!config || typeof config !== 'object') throw new Error('Invalid configuration');
  const c = {...DEFAULTS, ...config};
  const num = (v, min, max, fallback) => Number.isFinite(Number(v)) ? Math.max(min, Math.min(max, Number(v))) : fallback;
  c.max_height = num(c.max_height, 150, 1200, DEFAULTS.max_height);
  c.low_weight = num(c.low_weight, 0, 100000, DEFAULTS.low_weight);
  if (!['asc', 'desc', 'name', 'id'].includes(c.default_sort)) c.default_sort = 'asc';
  if (!['auto', 'en', 'he'].includes(c.language)) c.language = 'auto';
  if (typeof c.opened_field !== 'string' || !/^[A-Za-z0-9_]+$/.test(c.opened_field)) c.opened_field = 'opened';
  for (const k of ['show_search', 'show_colors', 'show_filters', 'show_opened', 'edit_weight']) c[k] = c[k] !== false;
  return c;
}

/** ha-form schema for the visual editor. */
export function editorSchema(lang = 'en') {
  const he = lang === 'he';
  const sort = ['asc', 'desc', 'name', 'id'].map(value => ({value, label: translate(lang, value)}));
  return [
    {name: 'title', selector: {text: {}}},
    {name: 'subtitle', selector: {text: {}}},
    {type: 'grid', name: '', schema: [
      {name: 'show_search', selector: {boolean: {}}},
      {name: 'show_colors', selector: {boolean: {}}},
      {name: 'show_filters', selector: {boolean: {}}},
      {name: 'show_opened', selector: {boolean: {}}},
      {name: 'edit_weight', selector: {boolean: {}}},
    ]},
    {name: 'default_sort', selector: {select: {mode: 'dropdown', options: sort}}},
    {type: 'grid', name: '', schema: [
      {name: 'max_height', selector: {number: {min: 150, max: 1200, step: 10, mode: 'box', unit_of_measurement: 'px'}}},
      {name: 'low_weight', selector: {number: {min: 0, max: 5000, step: 10, mode: 'box', unit_of_measurement: 'g'}}},
    ]},
    {name: 'opened_field', selector: {text: {}}},
    {name: 'language', selector: {select: {mode: 'dropdown', options: [
      {value: 'auto', label: he ? 'לפי Home Assistant' : 'Home Assistant language'},
      {value: 'en', label: 'English'}, {value: 'he', label: 'עברית'}]}}},
  ];
}

const EDITOR_LABELS = {
  en: {title: 'Title', subtitle: 'Subtitle', show_search: 'Search box', show_colors: 'Color dots',
    show_filters: 'Filter and sort menus', show_opened: 'Opened / sealed switch',
    edit_weight: 'Edit weight by tapping it', default_sort: 'Default sort',
    max_height: 'List height', low_weight: 'Low stock below', opened_field: 'Spoolman extra field for "opened"',
    language: 'Language'},
  he: {title: 'כותרת', subtitle: 'כותרת משנה', show_search: 'תיבת חיפוש', show_colors: 'עיגולי צבע',
    show_filters: 'תפריטי סינון ומיון', show_opened: 'מתג פתוח / סגור',
    edit_weight: 'עריכת משקל בהקשה עליו', default_sort: 'מיון ברירת מחדל',
    max_height: 'גובה הרשימה', low_weight: 'מלאי נמוך מתחת ל-', opened_field: 'שדה ה-extra ב-Spoolman עבור "פתוח"',
    language: 'שפה'},
};
const EDITOR_HELP = {
  en: {opened_field: 'A Boolean spool extra field in Spoolman. Turn the switch off if you do not use one.',
    subtitle: 'Leave empty to hide it.'},
  he: {opened_field: 'שדה extra מסוג Boolean לספולים ב-Spoolman. כבה את המתג אם אין לך שדה כזה.',
    subtitle: 'השאר ריק כדי להסתיר.'},
};

export function collectSpools(states, config = {}) {
  const key = config.opened_field || 'opened';
  const extras = new Map();
  for (const s of Object.values(states)) {
    if (s.attributes?.field_key === key && !['unavailable', 'unknown'].includes(s.state)) {
      extras.set(String(s.attributes.spool_id), s.state);
    }
  }
  const rows = [];
  for (const [entity, s] of Object.entries(states)) {
    const a = s.attributes || {};
    const match = entity.match(/^sensor\.spoolman_spool_(\d+)$/);
    if (!match && !(entity.startsWith('sensor.') && a.id != null &&
      a.filament_id != null && Object.hasOwn(a, 'remaining_weight'))) continue;
    const id = String(a.id ?? match?.[1] ?? '');
    if (!/^\d+$/.test(id)) continue;
    let weight = number(a.remaining_weight);
    if (weight === null && number(s.state) !== null) {
      const scale = {g: 1, kg: 1000, mg: 0.001, oz: 28.349523125, lb: 453.59237}[a.unit_of_measurement];
      if (scale) weight = Number(s.state) * scale;
    }
    const spoolWeight = number(a.spool_weight ?? a.filament_spool_weight);
    const swatches = colors(a.filament_multi_color_hexes || a.filament_color_hex);
    const name = a.filament_name || a.friendly_name || `Spool #${id}`;
    const vendor = a.filament_vendor_name || '';
    const material = a.filament_material || '';
    const location = a.location || '';
    const rawOpened = a[`extra_${key}`] ?? a.extra?.[key] ?? extras.get(id);
    rows.push({entity, id, name, vendor, material, location, weight, spoolWeight, colors: swatches,
      opened: readBoolean(rawOpened), archived: readBoolean(a.archived) === true,
      available: !['unknown', 'unavailable'].includes(s.state),
      search: [name, vendor, material, location, id, ...swatches,
        ...swatches.flatMap(c => FAMILIES[colorFamily(c)])].join(' ').toLowerCase()});
  }
  return rows;
}

export function filterSpools(rows, {query = '', color = '', family = '', opened = '', sort = 'asc'} = {}) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const selected = rows.filter(r => r.available && !r.archived && (r.weight === null || r.weight > 0) &&
    terms.every(t => r.search.includes(t)) && (!color || r.colors.includes(color)) &&
    (!family || r.colors.some(c => colorFamily(c) === family)) &&
    (!opened || (opened === 'open' ? r.opened === true : opened === 'sealed' ? r.opened === false : r.opened === null)));
  return selected.sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name) || Number(a.id) - Number(b.id);
    if (sort === 'id') return Number(a.id) - Number(b.id);
    if (a.weight === null || b.weight === null) return (a.weight === null) - (b.weight === null);
    return (a.weight - b.weight) * (sort === 'desc' ? -1 : 1) || Number(a.id) - Number(b.id);
  });
}

export function formatWeight(weight, lang = 'en') {
  if (weight === null) return translate(lang, 'unknown');
  if (weight > 0 && weight < 1) return '<1 g';
  return `${Math.round(weight).toLocaleString()} g`;
}

export async function saveOpened(hass, id, key, opened) {
  if (!/^\d+$/.test(String(id))) throw new Error('Invalid spool ID');
  if (!key || typeof opened !== 'boolean') throw new Error('Invalid opened field');
  // The HA integration JSON-encodes extra values; pass native booleans to its service.
  await hass.callService('spoolman', 'patch_spool', {
    id: String(id), extra: {[key]: opened},
  });
}

/**
 * Remaining filament in grams from what the user typed. In 'scale' mode the
 * number is the scale reading with the empty spool, which is subtracted.
 */
export function remainingFromInput(value, mode = 'remaining', spoolWeight = null) {
  const text = String(value ?? '').trim().replace(',', '.');
  const grams = text === '' ? NaN : Number(text);
  if (!Number.isFinite(grams) || grams < 0 || grams > 100000) return {error: 'weight_invalid'};
  if (mode !== 'scale') return {grams: Math.round(grams * 10) / 10};
  if (typeof spoolWeight !== 'number' || !(spoolWeight >= 0)) return {error: 'weight_invalid'};
  if (grams < spoolWeight) return {error: 'weight_below_spool'};
  return {grams: Math.round((grams - spoolWeight) * 10) / 10};
}

export async function saveRemaining(hass, id, grams) {
  if (!/^\d+$/.test(String(id))) throw new Error('Invalid spool ID');
  if (typeof grams !== 'number' || !Number.isFinite(grams) || grams < 0) throw new Error('Invalid weight');
  await hass.callService('spoolman', 'patch_spool', {id: String(id), remaining_weight: grams});
}

const CSS = `
  :host{display:block;--si-surface:var(--ha-card-background,var(--card-background-color,#fff));--si-soft:var(--secondary-background-color,#f5f6f8);--si-text:var(--primary-text-color,#212121);--si-muted:var(--secondary-text-color,#727782);--si-accent:var(--primary-color,#3f9c8c)}
  *{box-sizing:border-box}ha-card{display:block;padding:18px;color:var(--si-text);background:var(--si-surface);border-radius:var(--ha-card-border-radius,22px);border:1px solid var(--divider-color,#e8eaed);box-shadow:var(--ha-card-box-shadow,none);overflow:hidden;font-family:var(--primary-font-family,inherit)}
  header{display:flex;align-items:center;gap:12px;margin-bottom:17px}.heading{min-width:0;flex:1}h2{font-size:18px;font-weight:600;letter-spacing:-.3px;margin:0 0 4px}.subtitle{font-size:12px;color:var(--si-muted)}
  .hero-icon{display:grid;place-items:center;width:45px;height:45px;border-radius:50%;background:color-mix(in srgb,var(--si-accent) 13%,transparent);color:var(--si-accent);flex:none}.hero-icon::before{content:'';height:25px;width:25px;border:6px double currentColor;border-radius:50%}
  .summary{font-size:11px;line-height:1.5;background:var(--si-soft);border-radius:14px;padding:7px 11px;text-align:center;white-space:nowrap;color:var(--si-muted)}
  .controls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.search-wrap{grid-column:1/-1;position:relative}.search-wrap::before{content:'';position:absolute;left:15px;top:14px;width:12px;height:12px;border:1.8px solid var(--si-muted);border-radius:50%;pointer-events:none}.search-wrap::after{content:'';position:absolute;left:27px;top:26px;width:6px;height:2px;background:var(--si-muted);transform:rotate(45deg);pointer-events:none}
  input[type=search],select{font:inherit;font-size:12px;min-width:0;width:100%;height:42px;border:0;border-radius:14px;background:var(--si-soft);color:var(--si-text);padding:0 10px;cursor:pointer}input[type=search]{padding:0 14px 0 42px;font-size:14px;cursor:text}input::placeholder{color:var(--si-muted);opacity:.8}
  button{font:inherit;cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--si-accent);outline-offset:3px}
  .palette{display:flex;gap:10px;overflow-x:auto;padding:14px 4px 13px;align-items:center;scrollbar-width:thin}.palette button{flex:none;width:27px;height:27px;border-radius:50%;border:2px solid var(--si-surface);box-shadow:0 0 0 1px var(--divider-color,#dedede);transition:transform .15s}.palette button:hover{transform:scale(1.08)}.palette button[aria-pressed=true]{outline:2px solid var(--si-accent);outline-offset:2px}.palette .all{width:auto;padding:0 10px;border:0;height:28px;border-radius:14px;background:var(--si-soft);color:var(--si-muted);font-size:11px;box-shadow:none}
  .scroll{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--divider-color,#ddd) transparent}table{width:100%;border-collapse:separate;border-spacing:0 6px;font-size:13px;table-layout:fixed}th{position:sticky;top:0;background:var(--si-surface);z-index:1;text-align:left;color:var(--si-muted);font-size:10px;font-weight:500;letter-spacing:.6px;text-transform:uppercase;padding:3px 10px 8px}th:nth-child(2){width:86px;text-align:center}th:nth-child(3){width:65px;text-align:center}td{padding:9px 10px;background:var(--si-soft)}td:first-child{border-radius:16px 0 0 16px}td:last-child{border-radius:0 16px 16px 0}tbody tr:hover td{background:color-mix(in srgb,var(--si-accent) 5%,var(--si-soft))}
  .name{display:flex;gap:10px;align-items:center;min-width:0}.details{min-width:0}.dot{position:relative;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;flex:none;background:color-mix(in srgb,var(--spool-color,#888) 15%,var(--si-surface))}.spool-ring{width:24px;height:24px;border-radius:50%;position:relative;box-shadow:inset 0 0 0 1px #00000012}.spool-ring::before{content:'';position:absolute;inset:3px;border:1.5px solid #ffffff70;border-radius:50%}.spool-ring::after{content:'';position:absolute;inset:9px;background:var(--si-surface);border-radius:50%;box-shadow:0 0 0 1px #00000012}
  .detail{border:0;padding:0;background:none;color:inherit;text-align:left;font-size:13px;font-weight:600;line-height:1.3;display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.muted{color:var(--si-muted);font-size:10px;line-height:1.6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.weight{text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums;font-size:12px;font-weight:600}.weight-pill{display:inline-block;padding:5px 8px;border-radius:10px;background:var(--si-surface)}.low .weight-pill{background:color-mix(in srgb,var(--warning-color,#d79926) 15%,var(--si-surface));color:var(--warning-color,#b47816)}
  .toggle{display:flex;flex-direction:column;align-items:center;gap:4px;white-space:nowrap;font-size:9px;color:var(--si-muted);cursor:pointer}.toggle input{appearance:none;-webkit-appearance:none;position:relative;width:34px;height:20px;margin:0;border:0;border-radius:12px;background:color-mix(in srgb,var(--si-muted) 24%,transparent);cursor:pointer;transition:background .16s}.toggle input::before{content:'';position:absolute;left:3px;top:3px;width:14px;height:14px;background:var(--si-surface);border-radius:50%;box-shadow:0 1px 3px #0002;transition:transform .16s}.toggle input:checked{background:var(--si-accent)}.toggle input:checked::before{transform:translateX(14px)}.toggle input:indeterminate::before{transform:translateX(7px)}.toggle input:disabled{opacity:.45;cursor:wait}
  .notice{font-size:12px;margin:10px 0 0;line-height:1.4;color:var(--si-muted)}.notice:empty{display:none}.error{color:var(--error-color,#c62828)}.empty{text-align:center;padding:24px;color:var(--si-muted);white-space:normal}
  @media(max-width:450px){ha-card{padding:14px}header{gap:9px}h2{font-size:16px}.hero-icon{width:39px;height:39px}.summary{font-size:10px;padding:6px 8px}.controls{grid-template-columns:repeat(2,minmax(0,1fr))}.color-select{grid-column:1/-1}.palette{gap:11px}select{height:44px;font-size:13px}th,td{padding-left:7px;padding-right:7px}th:nth-child(2){width:74px}th:nth-child(3){width:56px}.name{gap:7px}.dot{width:32px;height:32px}.detail{font-size:12px}.weight-pill{padding:5px 6px}.subtitle{font-size:11px}}
  .controls[data-count='0'] .search-wrap{grid-column:1/-1}.controls[data-count='2']{grid-template-columns:repeat(2,minmax(0,1fr))}
  table.no-opened th:nth-child(2){width:96px}
  ha-card[dir=rtl] th,ha-card[dir=rtl] .detail{text-align:right}ha-card[dir=rtl] input[type=search]{padding:0 42px 0 14px}ha-card[dir=rtl] .search-wrap::before{left:auto;right:15px}ha-card[dir=rtl] .search-wrap::after{left:auto;right:27px;transform:rotate(-45deg)}ha-card[dir=rtl] td:first-child{border-radius:0 16px 16px 0}ha-card[dir=rtl] td:last-child{border-radius:16px 0 0 16px}
  button.weight-pill{border:0;font:inherit;font-weight:600;color:inherit;cursor:pointer}button.weight-pill:hover{box-shadow:0 0 0 1px var(--si-accent)}.low button.weight-pill{color:var(--warning-color,#b47816)}
  td.editor{padding:10px}.weight-editor{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.weight-editor input{font:inherit;font-size:14px;width:96px;height:38px;border:1px solid var(--divider-color,#ddd);border-radius:12px;background:var(--si-surface);color:var(--si-text);padding:0 10px}.weight-editor select{width:auto;height:38px;background:var(--si-surface)}.weight-editor button{height:38px;border:0;border-radius:12px;padding:0 14px;font-size:13px}.weight-editor .save{background:var(--si-accent);color:var(--text-primary-color,#fff)}.weight-editor .cancel{background:var(--si-surface);color:var(--si-text)}.weight-editor .hint{flex-basis:100%;font-size:11px;color:var(--si-muted)}.weight-editor .hint.error{color:var(--error-color,#c62828)}
  @media(prefers-reduced-motion:reduce){*{transition:none!important}}
`;

// Guard allows the parsing and write contract to be tested without a browser.
if (globalThis.customElements && !customElements.get('spoolman-inventory-card')) {
  class SpoolmanInventoryCard extends HTMLElement {
    constructor() {
      super(); this.attachShadow({mode: 'open'});
      this.filters = {query: '', color: '', family: '', opened: '', sort: 'asc'};
      this.pending = new Map(); this.weightPending = new Map(); this.message = ''; this.error = '';
      this.editing = null; this.weightMode = 'remaining';
    }
    static getConfigElement() { return document.createElement('spoolman-inventory-card-editor'); }
    static getStubConfig() { return {}; }
    setConfig(config) {
      const previous = this.config;
      this.config = normalizeConfig(config);
      if (!previous || previous.default_sort !== this.config.default_sort) this.filters.sort = this.config.default_sort;
      this._lang = cardLanguage(this.config, this._hass);
      this._build(); if (this._hass) this._update();
    }
    set hass(hass) {
      this._hass = hass;
      if (!this.config) return;
      const lang = cardLanguage(this.config, hass);
      if (lang !== this._lang) {this._lang = lang; this._build();}
      this._update();
    }
    _t(key, vars) { return translate(this._lang, key, vars); }
    getCardSize() { return 7; }
    getGridOptions() { return {columns: 12, rows: 7, min_columns: 6, min_rows: 4}; }
    _node(tag, text, className) {
      const n = document.createElement(tag); if (text != null) n.textContent = text;
      if (className) n.className = className; return n;
    }
    _build() {
      const c = this.config;
      this.paletteSignature = undefined;
      if (!c.show_colors) this.filters.color = '';
      if (!c.show_filters) {this.filters.family = ''; this.filters.opened = ''; this.filters.sort = c.default_sort;}
      if (!c.show_search) this.filters.query = '';
      if (!c.show_opened) this.filters.opened = '';
      this.shadowRoot.replaceChildren();
      const style = this._node('style', CSS); this.shadowRoot.append(style);
      const card = this._node('ha-card'); this.shadowRoot.append(card);
      card.lang = this._lang; card.dir = this._lang === 'he' ? 'rtl' : 'ltr';
      const header = this._node('header');
      const hero = this._node('span', null, 'hero-icon'); hero.setAttribute('aria-hidden','true');
      const heading = this._node('div', null, 'heading');
      heading.append(this._node('h2', c.title || this._t('title')));
      const subtitle = c.subtitle ?? this._t('subtitle');
      if (subtitle) heading.append(this._node('div', subtitle, 'subtitle'));
      header.append(hero, heading);
      this.summary = this._node('span', '', 'summary'); header.append(this.summary); card.append(header);
      const controls = this._node('div', null, 'controls');
      if (c.show_search) {
        const search = this._node('input'); search.type = 'search'; search.placeholder = this._t('search');
        search.setAttribute('aria-label', this._t('search_label')); search.value = this.filters.query;
        search.addEventListener('input', () => {this.filters.query = search.value; this._renderRows();});
        const searchWrap = this._node('div', null, 'search-wrap'); searchWrap.append(search); controls.append(searchWrap);
      }
      const select = (label, key, values) => {
        const el = this._node('select'); el.setAttribute('aria-label', label);
        for (const [value, text] of values) {const o = this._node('option', text); o.value = value; el.append(o);}
        el.value = this.filters[key]; el.addEventListener('change', () => {
          this.filters[key] = el.value;
          if (key === 'family') {this.filters.color = ''; this._renderPalette();}
          this._renderRows();
        }); controls.append(el); return el;
      };
      this.colorSelect = null;
      if (c.show_filters) {
        this.colorSelect = select(this._t('color_filter'), 'family', [['', this._t('all_colors')]]);
        this.colorSelect.className = 'color-select';
        select(this._t('sort_label'), 'sort', ['asc', 'desc', 'name', 'id'].map(k => [k, this._t(k)]));
        if (c.show_opened) {
          select(this._t('opened_label'), 'opened', [['', this._t('all_status')], ['open', this._t('open_only')],
            ['sealed', this._t('sealed_only')]]);
        }
      }
      controls.dataset.count = String(controls.children.length - (c.show_search ? 1 : 0));
      if (controls.children.length) card.append(controls);
      this.palette = this._node('div', null, 'palette'); this.palette.setAttribute('aria-label', this._t('exact_color'));
      if (c.show_colors) card.append(this.palette);
      const scroll = this._node('div', null, 'scroll'); scroll.style.maxHeight = `${c.max_height}px`;
      card.append(scroll); const table = this._node('table'); scroll.append(table);
      if (!c.show_opened) table.classList.add('no-opened');
      const head = this._node('thead'), tr = this._node('tr');
      for (const title of ['filament', 'remaining', ...(c.show_opened ? ['opened'] : [])]) {
        const th = this._node('th', this._t(title)); th.scope = 'col'; tr.append(th);
      }
      head.append(tr); table.append(head); this.body = this._node('tbody'); table.append(this.body);
      this.status = this._node('div', '', 'notice'); this.status.setAttribute('role','status'); card.append(this.status);
      this.alert = this._node('div', '', 'notice error'); this.alert.setAttribute('role','alert'); card.append(this.alert);
    }
    _update() {
      this.rows = collectSpools(this._hass.states, this.config);
      for (const [id, p] of this.pending) {
        if (p.saved && this.rows.some(r => r.id === id && r.opened === p.value)) {
          clearTimeout(p.timer); this.pending.delete(id);
        }
      }
      for (const [id, p] of this.weightPending) {
        if (p.saved && this.rows.some(r => r.id === id && r.weight !== null && Math.abs(r.weight - p.value) < 0.6)) {
          clearTimeout(p.timer); this.weightPending.delete(id);
        }
      }
      const signature = JSON.stringify(this.rows.filter(r => r.available && !r.archived && (r.weight === null || r.weight > 0)).flatMap(r => r.colors).sort());
      if (signature !== this.paletteSignature) {this.paletteSignature = signature; this._renderPalette();}
      // Home Assistant pushes state often; rebuilding the list would wipe what is being typed.
      if (this.editing && this.body?.isConnected && this.body.querySelector('.weight-editor')) return;
      this._renderRows();
    }
    _renderPalette() {
      this.palette.replaceChildren();
      const values = [...new Set((this.rows || []).filter(r => r.available && !r.archived && (r.weight === null || r.weight > 0)).flatMap(r => r.colors))].sort();
      if (this.filters.color && !values.includes(this.filters.color)) this.filters.color = '';
      const families = Object.keys(FAMILIES).filter(f => values.some(v => colorFamily(v) === f));
      if (this.filters.family && !families.includes(this.filters.family)) this.filters.family = '';
      if (this.colorSelect) {
        this.colorSelect.replaceChildren();
        for (const family of ['', ...families]) {
          const option = this._node('option', family ? familyName(family, this._lang) : this._t('all_colors'));
          option.value = family; this.colorSelect.append(option);
        }
        this.colorSelect.value = this.filters.family;
      }
      for (const hex of ['', ...values]) {
        const b = this._node('button', hex ? '' : this._t('all_colors'), hex ? '' : 'all'); b.type = 'button';
        b.title = hex ? `${familyName(colorFamily(hex), this._lang)} ${hex}` : this._t('all_colors'); b.setAttribute('aria-label', b.title);
        b.setAttribute('aria-pressed', String(this.filters.color === hex && !this.filters.family)); if (hex) b.style.backgroundColor = hex;
        b.addEventListener('click', () => {this.filters.color = hex; this.filters.family = ''; this._renderPalette(); this._renderRows();}); this.palette.append(b);
      }
    }
    _renderRows() {
      if (!this._hass || !this.body) return;
      const c = this.config, columns = c.show_opened ? 3 : 2;
      const rows = filterSpools(this.rows || [], this.filters); this.body.replaceChildren();
      const total = rows.reduce((n, r) => n + (r.weight || 0), 0);
      // Units stay left-to-right inside Hebrew text.
      const kg = this._node('bdi', `${(total / 1000).toFixed(2)} kg`); kg.dir = 'ltr';
      this.summary.replaceChildren(`${rows.length} ${this._t(rows.length === 1 ? 'roll' : 'rolls')} · `, kg,
        rows.some(r => r.weight === null) ? ` + ${this._t('unknown_weight')}` : '');
      if (!rows.length) {
        const tr = this._node('tr'), td = this._node('td', this._t(this.rows?.length ? 'no_match' : 'no_sensors'), 'empty'); td.colSpan = columns; tr.append(td); this.body.append(tr);
      }
      const canSave = !!this._hass.services?.spoolman?.patch_spool;
      for (const r of rows) {
        const tr = this._node('tr'), nameCell = this._node('td'), name = this._node('div', null, 'name');
        const dot = this._node('span', null, 'dot'); dot.style.setProperty('--spool-color',r.colors[0] || '#888');
        const ring = this._node('span', null, 'spool-ring'); ring.style.background = r.colors.length > 1 ? `linear-gradient(135deg,${r.colors.join(',')})` : r.colors[0] || '#888'; dot.append(ring);
        dot.title = r.colors.join(', '); name.append(dot);
        const details = this._node('div', null, 'details'), button = this._node('button', r.name, 'detail'); button.type = 'button'; button.title = r.name;
        button.addEventListener('click', () => this.dispatchEvent(new CustomEvent('hass-more-info', {detail: {entityId: r.entity}, bubbles: true, composed: true})));
        details.append(button, this._node('div', [r.vendor, r.material, r.location, `#${r.id}`].filter(Boolean).join(' · '), 'muted'));
        name.append(details); nameCell.append(name); tr.append(nameCell);
        const weightCell = this._node('td', null, `weight${r.weight !== null && r.weight < c.low_weight ? ' low' : ''}`);
        const wp = this.weightPending.get(r.id);
        const duplicate = this.rows.filter(x => x.id === r.id).length > 1;
        const editable = c.edit_weight && canSave && !duplicate && !wp;
        const pill = this._node(editable ? 'button' : 'span', wp ? this._t('saving') : formatWeight(r.weight, this._lang), 'weight-pill');
        pill.dir = 'auto';
        if (editable) {
          pill.type = 'button'; pill.title = this._t('edit_weight');
          pill.setAttribute('aria-label', `${this._t('edit_weight')}: ${r.name}, #${r.id}`);
          pill.setAttribute('aria-expanded', String(this.editing?.id === r.id));
          pill.addEventListener('click', () => this._toggleEditor(r));
        }
        weightCell.append(pill); tr.append(weightCell);
        if (c.show_opened) {
          const td = this._node('td'), label = this._node('label', null, 'toggle'), input = this._node('input');
          input.type = 'checkbox'; const p = this.pending.get(r.id); const value = p ? p.value : r.opened;
          input.checked = value === true; input.indeterminate = value === null;
          input.setAttribute('aria-label', `${this._t('opened')}: ${r.name}, #${r.id}`);
          input.disabled = !!p || duplicate || !canSave;
          input.title = duplicate ? this._t('duplicate') : this._t('save_hint');
          input.addEventListener('change', () => this._save(r, input.checked));
          label.append(input, this._node('span', this._t(p ? 'saving' : value === null ? 'unset' : value ? 'opened' : 'sealed')));
          td.append(label); tr.append(td);
        }
        this.body.append(tr);
        if (this.editing?.id === r.id && editable) this.body.append(this._editorRow(r, columns));
      }
      if (this.editing && !rows.some(r => r.id === this.editing.id)) this.editing = null;
      this.status.textContent = this.message;
      this.alert.textContent = this.error || (c.show_opened && !canSave ? this._t('no_service') : '');
    }
    async _save(row, value) {
      if (this.pending.has(row.id)) return;
      const pending = {value, saved: false}; this.pending.set(row.id, pending); this.error = ''; this.message = ''; this._renderRows();
      try {
        await saveOpened(this._hass, row.id, this.config.opened_field, value);
        pending.saved = true; this.message = this._t('saved', {id: row.id}); this._update();
        if (this.pending.has(row.id)) {
          pending.timer = setTimeout(() => {
            if (this.pending.get(row.id) !== pending) return;
            this.pending.delete(row.id); this.message = '';
            this.error = this._t('unconfirmed', {id: row.id}); this._renderRows();
          }, 20000);
        }
      } catch (e) {
        this.pending.delete(row.id); this.error = this._t('failed', {id: row.id, error: e.message || e}); this._renderRows();
      }
    }
    _toggleEditor(row) {
      this.editing = this.editing?.id === row.id ? null : {id: row.id, value: '', note: '', focus: true};
      this._renderRows();
    }
    _editorRow(row, columns) {
      const ed = this.editing, tr = this._node('tr'), td = this._node('td', null, 'editor'); td.colSpan = columns;
      const form = this._node('form', null, 'weight-editor'); form.noValidate = true;
      const input = this._node('input'); input.type = 'number'; input.inputMode = 'decimal'; input.min = '0'; input.step = 'any';
      input.placeholder = row.weight !== null ? String(Math.round(row.weight)) : this._t('grams');
      input.setAttribute('aria-label', `${this._t('grams')}: ${row.name}, #${row.id}`); input.value = ed.value;
      input.addEventListener('input', () => {ed.value = input.value;});
      form.append(input);
      const hasSpool = row.spoolWeight !== null && row.spoolWeight >= 0;
      let mode = hasSpool ? this.weightMode : 'remaining';
      if (hasSpool) {
        const select = this._node('select'); select.setAttribute('aria-label', this._t('edit_weight'));
        for (const m of ['remaining', 'scale']) {
          const o = this._node('option', this._t(m === 'scale' ? 'weight_scale' : 'weight_remaining')); o.value = m; select.append(o);
        }
        select.value = mode;
        select.addEventListener('change', () => {mode = this.weightMode = select.value; input.focus();});
        form.append(select);
      }
      const save = this._node('button', this._t('save'), 'save'); save.type = 'submit';
      const cancel = this._node('button', this._t('cancel'), 'cancel'); cancel.type = 'button';
      cancel.addEventListener('click', () => {this.editing = null; this._update();});
      form.append(save, cancel);
      const hint = this._node('div', ed.note, `hint${ed.note ? ' error' : ''}`);
      if (!ed.note && hasSpool) hint.textContent = this._t('empty_spool', {grams: Math.round(row.spoolWeight)});
      form.append(hint);
      form.addEventListener('keydown', (e) => { if (e.key === 'Escape') {this.editing = null; this._update();} });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const result = remainingFromInput(input.value, mode, row.spoolWeight);
        if (result.error) {
          ed.note = this._t(result.error, {grams: Math.round(row.spoolWeight ?? 0)});
          hint.textContent = ed.note; hint.className = 'hint error'; input.focus(); return;
        }
        this._saveWeight(row, result.grams);
      });
      td.append(form); tr.append(td);
      if (ed.focus) {ed.focus = false; requestAnimationFrame(() => input.focus());}
      return tr;
    }
    async _saveWeight(row, grams) {
      if (this.weightPending.has(row.id)) return;
      const pending = {value: grams, saved: false}; this.weightPending.set(row.id, pending);
      this.editing = null; this.error = ''; this.message = ''; this._renderRows();
      try {
        await saveRemaining(this._hass, row.id, grams);
        pending.saved = true; this.message = this._t('weight_saved', {id: row.id, grams}); this._update();
        if (this.weightPending.has(row.id)) {
          pending.timer = setTimeout(() => {
            if (this.weightPending.get(row.id) !== pending) return;
            this.weightPending.delete(row.id); this.message = '';
            this.error = this._t('unconfirmed', {id: row.id}); this._renderRows();
          }, 20000);
        }
      } catch (e) {
        this.weightPending.delete(row.id); this.error = this._t('failed', {id: row.id, error: e.message || e}); this._renderRows();
      }
    }
    disconnectedCallback() {
      for (const p of [...this.pending.values(), ...this.weightPending.values()]) clearTimeout(p.timer);
      this.pending.clear(); this.weightPending.clear();
    }
  }

  /** Visual editor built on Home Assistant's own ha-form. */
  class SpoolmanInventoryCardEditor extends HTMLElement {
    setConfig(config) { this._config = {...config}; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }
    _render() {
      if (!this._config) return;
      const lang = cardLanguage({}, this._hass);
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (event) => {
          event.stopPropagation();
          const config = {...this._config, ...event.detail.value};
          // Keep the YAML short: drop options left at their default or emptied.
          for (const [key, value] of Object.entries(config)) {
            // An emptied subtitle is kept as "" so it stays hidden.
            if ((value === '' && key !== 'subtitle') || value === undefined || (key in DEFAULTS && value === DEFAULTS[key])) delete config[key];
          }
          this._config = config;
          this.dispatchEvent(new CustomEvent('config-changed', {detail: {config}, bubbles: true, composed: true}));
        });
        this.append(this._form);
      }
      this._form.computeLabel = (item) => EDITOR_LABELS[lang][item.name] ?? EDITOR_LABELS.en[item.name] ?? item.name;
      this._form.computeHelper = (item) => EDITOR_HELP[lang][item.name];
      this._form.schema = editorSchema(lang);
      this._form.data = {...DEFAULTS, ...this._config};
      if (this._hass) this._form.hass = this._hass;
    }
  }
  if (!customElements.get('spoolman-inventory-card-editor')) {
    customElements.define('spoolman-inventory-card-editor', SpoolmanInventoryCardEditor);
  }
  customElements.define('spoolman-inventory-card', SpoolmanInventoryCard);
  window.customCards = window.customCards || [];
  window.customCards.push({type:'spoolman-inventory-card', name:'Spoolman Inventory',
    description:'Spoolman filament inventory with color search, weight sorting, weight editing and opened status.',
    preview: true, documentationURL: 'https://github.com/raziel6453/spoolman-inventory-card'});
}
