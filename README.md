# Spoolman Inventory Card

A compact Home Assistant card with Mushroom-inspired rounded rows, tinted spool
icons, soft filter chips and switches. Includes a scrollable table, color search
(English and Hebrew), a mobile-friendly color dropdown, clickable color swatches,
remaining-weight sorting, weight editing and an Opened switch that write to Spoolman.
No Mushroom or Auto Entities dependency.

## Preview

Mobile layout in light, dark and Hebrew. Screenshots use sample inventory.

<p>
  <img src="images/mushroom-mobile.jpg" alt="Spoolman inventory card in light mode with color filters and opened switches" width="260">
  <img src="images/mushroom-mobile-dark.jpg" alt="Spoolman inventory card in dark mode" width="260">
  <img src="images/hebrew-dark.jpg" alt="Spoolman inventory card in Hebrew, right to left" width="260">
</p>

## Requirements

- The [Spoolman integration by Disane87](https://github.com/Disane87/spoolman-homeassistant)
  (installed from HACS), connected to one Spoolman server.
- Optional, for the **Opened** switch: a Boolean extra field `opened` on spools
  in Spoolman (see below). Without it, turn the switch off in the card editor.

## The "Opened" field (Spoolman extra field)

Spoolman has no built-in "opened" status. This card adds one by using a custom
**Boolean extra field** that you create once in Spoolman. It records whether a
roll has been opened (exposed to humidity) or is still sealed.

### Create it in Spoolman

1. Open Spoolman → **Settings** → **Extra Fields** → **Spools**.
2. **Add field**:
   - **Key:** `opened` (lowercase; this is what the card reads and writes)
   - **Name:** `Opened` (any display name)
   - **Type:** `Boolean`
   - **Default value:** optional. `false` makes new rolls start as Sealed.
3. Save.
4. In Home Assistant, reload the Spoolman integration (**Settings → Devices &
   services → Spoolman → ⋮ → Reload**) so the new attribute appears.

### How the card uses it

| Value in Spoolman | Shown as | Filter |
|---|---|---|
| `true` | Opened (switch on) | Opened only |
| `false` | Sealed (switch off) | Sealed only |
| no value | Not set (switch in the middle) | All statuses only |

- Rolls that existed before you created the field have no value, so they show
  **Not set**. Flip the switch once to give them a value.
- Flipping the switch calls the integration's `spoolman.patch_spool` action and
  updates only that field. The switch waits until the new value comes back from
  Spoolman; if it does not, an error is shown instead of a false success.
- Using a different key? Set it in the editor (**Spoolman extra field for
  "opened"**) or with `opened_field: your_key`.
- Not interested in this feature? Turn off **Opened / sealed switch** in the
  editor (`show_opened: false`). The rest of the card works without the field.

## Editing the remaining weight

Tap a spool's weight to open a small editor under the row:

- **Filament left:** type the grams of filament that remain.
- **On scale (with spool):** put the spool on a kitchen scale and type what it
  shows. The card subtracts the empty spool weight that Spoolman has for the
  spool (or its filament) and saves the rest. This mode appears only when that
  weight is known.

Press **Save** (or Enter) to call `spoolman.patch_spool` with `remaining_weight`.
The weight shows *Saving…* until the new value comes back from Spoolman. Escape
or **Cancel** closes the editor. Setting 0 hides the spool, like any empty roll.
Turn the feature off with `edit_weight: false`.

## Install with HACS (recommended)

1. Open **HACS → ⋮ → Custom repositories**.
2. Add `https://github.com/raziel6453/spoolman-inventory-card` and choose **Dashboard**.
3. Find **Spoolman Inventory Card**, download it, and refresh your browser.
4. Edit your dashboard → **Add card** → search for **Spoolman Inventory**. Adjust
   it in the visual editor; no YAML is needed.

HACS normally registers the resource. If it is missing from Dashboard Resources,
add `/hacsfiles/spoolman-inventory-card/spoolman-inventory-card.js` as a
**JavaScript Module**.

If migrating from manual installation, remove the old `/local/spoolman-inventory-card.js`
entry from Dashboard Resources after HACS installation, then refresh the browser.
Keep the card configuration unchanged. Do not load both copies of the card.

## Options

All options are available in the visual editor. In YAML:

| Option | Default | Meaning |
|---|---|---|
| `title` | Filament inventory | Card title |
| `subtitle` | Your filament shelf | Empty (`""`) hides it |
| `show_search` | `true` | Search box |
| `show_colors` | `true` | Row of color dots |
| `show_filters` | `true` | Color, sort and opened menus |
| `show_opened` | `true` | Opened / sealed switch column |
| `edit_weight` | `true` | Tap a weight to edit it |
| `default_sort` | `asc` | `asc` least first, `desc` most first, `name`, `id` |
| `max_height` | `330` | List height in pixels (150–1200) |
| `low_weight` | `100` | Weights below this many grams are highlighted |
| `opened_field` | `opened` | Key of the Spoolman Boolean extra field |
| `language` | `auto` | `auto` (Home Assistant's), `en` or `he` |

```yaml
type: custom:spoolman-inventory-card
title: My spools
show_opened: false
default_sort: id
```

## Updates

Install new versions from HACS when they are offered, then refresh the browser.
This does not enable unattended installation.

For the repository owner: edit the card, update `RELEASE_NOTES.md` and `CHANGELOG.md`,
and increase `VERSION` (for example, `1.1.0` to `1.1.1`). Commit these changes to
`main`. The included GitHub Actions workflow runs tests and publishes a tagged
release with the JavaScript file attached. If the version already exists, it leaves
that release unchanged. Existing release files are never overwritten.

See [HACS dashboard repository requirements](https://www.hacs.xyz/docs/publish/plugin/).

## Update an existing manual installation

Replace the existing file in `/config/www/`, change the existing resource URL to
`/local/spoolman-inventory-card.js?v=2` (do not add a second resource), and refresh.
The dashboard card configuration stays the same.

## Manual installation

1. Copy `spoolman-inventory-card.js` into Home Assistant's `/config/www/` folder
   using your usual File editor, Studio Code Server, or file share.
2. In Home Assistant, enable Advanced mode in your profile if needed. Go to
   **Settings → Dashboards → ⋮ → Resources → Add resource**. Enter
   `/local/spoolman-inventory-card.js?v=2` and select **JavaScript Module**.
3. Refresh the browser. Edit your dashboard, choose **Add card → Manual**, and paste:

   ```yaml
   type: custom:spoolman-inventory-card
   title: Filament inventory
   opened_field: opened
   max_height: 330
   ```

Prerequisites: one configured Disane87 Spoolman integration with its main spool
sensors and the `spoolman.patch_spool` action; a **spool** extra field whose key is
`opened` and whose type is Boolean. The card does not create fields or install the
integration. It is designed for a single Spoolman server because the integration's
patch action identifies a spool by ID without a server selector.

## Use

- Search by color name (e.g. `blue` or `כחול`), filament, material, manufacturer,
  location, spool ID, or hex. Multiple words must all match. Basic color names are
  approximate classifications of the saved hex colors, not manufacturer labels.
- Click a color dot for an exact color filter, or **All colors** to clear it.
- On a phone, use the **All colors** dropdown to choose an approximate
  color family. Choosing a family clears an exact swatch filter, and vice versa.
  Search and opened-status filters continue to apply.
- Choose low-to-high (default), high-to-low, or name sorting.
- Filter Opened or Sealed. A missing boolean is **Not set**, never silently
  classified as sealed. Set an explicit value if old spools did not inherit the default.
- Check/uncheck Opened to save `extra.opened` to Spoolman. The checkbox is disabled
  while saving and waits for the refreshed value. Failed or unconfirmed saves show
  an error instead of claiming success. Click the filament name for entity details.
- Archived, unavailable and zero/negative-weight rolls are hidden. Unknown weights
  remain visible and sort last. Amounts below 1 g display as `<1 g`.
- Hiding a roll does not archive or delete it. The card does not change usage,
  printer/AMS assignments, first-used dates, or other extra fields.

If no rows appear, check that the integration exposes `sensor.spoolman_spool_N`,
or a renamed main sensor with `id`, `filament_id`, and `remaining_weight` attributes.
Opened is read from `extra_opened`, a nested extra map, or the dedicated extra-field
sensor. Reload the Spoolman integration if the new field has not appeared yet.

## Validation and references

Run `node --test card.test.mjs` from this card's directory (or the new standalone
repository root). Tests use simulated entities and service calls; they do not write
to a live server. Live installation and write-back must still be verified in the
user's Home Assistant.

- [Home Assistant custom cards](https://developers.home-assistant.io/docs/frontend/custom-ui/custom-card/)
- [Spoolman integration service schema](https://github.com/Disane87/spoolman-homeassistant/blob/main/custom_components/spoolman/schema_helper.py)
- [Spool sensor attributes](https://github.com/Disane87/spoolman-homeassistant/blob/main/custom_components/spoolman/sensors/spool.py)
- [Spoolman extra-field encoding and patch semantics](https://github.com/Donkie/Spoolman/blob/master/spoolman/api/v1/models.py)

## License

MIT, see [LICENSE](LICENSE).
