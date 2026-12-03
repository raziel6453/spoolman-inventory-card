Fix Opened/Sealed updates failing with HTTP 400.

The card now passes native Boolean values to the Spoolman Home Assistant action instead of JSON-encoding them twice. Keep the `opened` field as Boolean; no Spoolman configuration change is needed.

Update through HACS, then refresh your browser. Existing card settings are unchanged.
