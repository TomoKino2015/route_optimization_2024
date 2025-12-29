Here is the data for the current tour request:

# Properties to Visit (including Home/Start)
{{ JSON.stringify($('Webhook').item.json.body[0], null, 2) }}

# Google Maps Routes Data
{{ JSON.stringify($json.data, null, 2) }}

