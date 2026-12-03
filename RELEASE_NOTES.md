Compact Home Assistant filament inventory with a Mushroom-inspired design.

- Mobile-friendly color dropdown with English and Hebrew color names.
- Search, clickable color swatches, and remaining-weight sorting.
- Opened/Sealed switch that saves the boolean `opened` extra field to Spoolman.
- Empty, archived, and unavailable rolls are hidden; unknown weights stay visible.
- No Mushroom or Auto Entities installation required.

Install this repository through HACS as a Dashboard custom repository.
If migrating from manual installation, remove the old `/local/spoolman-inventory-card.js`
Dashboard Resource after installing through HACS, then refresh your browser.
Keep the existing card YAML: `type: custom:spoolman-inventory-card`.

Requires the Disane87 Spoolman integration and a boolean spool extra field with key `opened`.
