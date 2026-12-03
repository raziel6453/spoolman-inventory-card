import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source = await readFile(new URL('./spoolman-inventory-card.js', import.meta.url), 'utf8');
const {readBoolean, colors, collectSpools, filterSpools, formatWeight, saveOpened} =
  await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);

function spool(id, weight, attrs = {}, state = String(weight)) {
  return {entity_id: `sensor.spoolman_spool_${id}`, state, attributes: {
    id, filament_id: 4, filament_name: 'Ocean Blue', filament_material: 'PLA',
    filament_color_hex: '0000ff', remaining_weight: weight,
    unit_of_measurement: 'g', archived: false, ...attrs,
  }};
}
const states = (...items) => Object.fromEntries(items.map(s => [s.entity_id, s]));

test('boolean string decoding does not treat false as truthy', () => {
  assert.equal(readBoolean('false'), false);
  assert.equal(readBoolean('true'), true);
  assert.equal(readBoolean('False'), false);
  assert.equal(readBoolean(undefined), null);
  assert.equal(readBoolean('unknown'), null);
});

test('only spool main entities are listed; renamed entities and dedicated extra sensors work', () => {
  const renamed = spool(7, 420); renamed.entity_id = 'sensor.my_blue_roll';
  const rows = collectSpools(states(renamed,
    {entity_id:'sensor.spoolman_spool_7_extra_opened',state:'true',attributes:{spool_id:7,field_key:'opened'}},
    {entity_id:'sensor.spoolman_spool_7_used_weight',state:'580',attributes:{}},
    {entity_id:'sensor.spoolman_filament_4',state:'420',attributes:{}}));
  assert.equal(rows.length, 1); assert.equal(rows[0].opened, true);
});

test('archive, empty and offline filtering; unknown and sub-gram weights are retained', () => {
  const rows = collectSpools(states(spool(1,0), spool(2,20,{archived:'true'}),
    spool(3,50,{},'unavailable'), spool(4,0.4), spool(5,null,{},'unknown'),
    spool(6,null,{unit_of_measurement:'invalid'},'not-a-number')));
  assert.deepEqual(filterSpools(rows).map(r => r.id), ['4','6']);
  assert.equal(formatWeight(rows.find(r=>r.id==='4').weight), '<1 g');
  assert.equal(formatWeight(null), 'Unknown');
});

test('weight sorting is numeric and unknown weights stay last in both directions', () => {
  const rows = collectSpools(states(spool(1,100),spool(2,9),spool(3,1000),
    spool(4,null,{unit_of_measurement:'bad'},'nonnumeric')));
  assert.deepEqual(filterSpools(rows).map(r=>r.id),['2','1','3','4']);
  assert.deepEqual(filterSpools(rows,{sort:'desc'}).map(r=>r.id),['3','1','2','4']);
});

test('raw gram attributes take precedence over converted sensor state', () => {
  const rows = collectSpools(states(spool(1,350,{unit_of_measurement:'kg'},'0.35'),
    spool(2,null,{unit_of_measurement:'kg'},'0.7')));
  assert.equal(rows[0].weight,350); assert.equal(rows[1].weight,700);
});

test('color search, multicolor swatches and opened filters combine', () => {
  const rows = collectSpools(states(spool(1,300,{extra_opened:'true'}),
    spool(2,400,{extra_opened:'false',filament_name:'Red',filament_color_hex:'ff0000'}),
    spool(3,500,{filament_multi_color_hexes:'ff0000,0000ff'})));
  assert.deepEqual(filterSpools(rows,{query:'כחול PLA',opened:'open'}).map(r=>r.id),['1']);
  assert.deepEqual(filterSpools(rows,{color:'#ff0000'}).map(r=>r.id),['2','3']);
  assert.deepEqual(filterSpools(rows,{family:'Blue כחול'}).map(r=>r.id),['1','3']);
  assert.deepEqual(filterSpools(rows,{family:'Red אדום',opened:'sealed'}).map(r=>r.id),['2']);
  assert.deepEqual(filterSpools(rows,{opened:'sealed'}).map(r=>r.id),['2']);
  assert.deepEqual(filterSpools(rows,{opened:'unset'}).map(r=>r.id),['3']);
  assert.deepEqual(colors('bad;url(x),#FF0000'),['#ff0000']);
});

test('opened updates use native booleans so the integration encodes exactly once', async () => {
  const calls = []; const hass = {callService: async (...args)=>calls.push(args)};
  await saveOpened(hass, 42, 'opened', true);
  await saveOpened(hass, 42, 'opened', false);
  assert.deepEqual(calls,[['spoolman','patch_spool',{id:'42',extra:{opened:true}}],
    ['spoolman','patch_spool',{id:'42',extra:{opened:false}}]]);
  await assert.rejects(saveOpened(hass, 'bad', 'opened', true));
  await assert.rejects(saveOpened(hass, 42, 'opened', 'false'));
  assert.equal(calls.length,2);
});

test('server failure is propagated instead of a false successful save', async () => {
  await assert.rejects(saveOpened({callService:async()=>{throw new Error('Disconnected');}},42,'opened',true), /Disconnected/);
});

test('integration serializes opened only once before Spoolman validates it', async () => {
  const hass = {callService: async (_domain, _service, data) => {
    assert.equal(typeof JSON.parse(JSON.stringify(data.extra.opened)), 'boolean');
  }};
  await saveOpened(hass, 30, 'opened', true);
  await saveOpened(hass, 30, 'opened', false);
});
