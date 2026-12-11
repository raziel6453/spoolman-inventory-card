# Changes

## 1.3.0

- Tap a spool's weight to edit the remaining filament; saved to Spoolman with
  `spoolman.patch_spool` (`remaining_weight`).
- Optional scale mode: enter the weight with the spool on it and the card
  subtracts the empty spool weight (`spool_weight`, or the filament's).
- New option `edit_weight` (default `true`).

## 1.2.1

- Removed the "Not set" option from the opened filter.

## 1.2.0

- Visual editor (Home Assistant's own form), no YAML needed.
- Options: `subtitle`, `show_search`, `show_colors`, `show_filters`,
  `show_opened`, `default_sort` (`asc`, `desc`, `name`, `id`), `low_weight`,
  `language` (`auto`, `en`, `he`). Invalid values fall back to defaults.
- Interface text follows the Home Assistant language; right-to-left in Hebrew.
- Colour family filter values are language-neutral; search still matches
  English and Hebrew colour names.

## 1.1.1

- Fixed Opened/Sealed updates failing with HTTP 400: pass native booleans to the Home Assistant integration, which handles JSON encoding.

## 1.1.0

- Mushroom-inspired rounded layout, tinted spool icons and compact switches.
- Mobile-friendly color-family dropdown with English and Hebrew color names.
- Kept text search, exact color swatches, numeric weight sorting and Spoolman
  write-back for the boolean `opened` field.
- Added HACS metadata and instructions for a standalone GitHub repository.

## 1.0.0

- Initial compact inventory card with filtering, sorting and opened status.
