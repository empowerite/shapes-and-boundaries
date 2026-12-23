-- The book's own block types, written as fenced divs in the Markdown.
--   ::: {.demo card="world" title="…"}     a live demonstration; the text inside is what stands there until it is opened
--   ::: {.lean show="stokes voltage_law"}  definitions and theorems copied from lean/ShapesAndBoundaries.lean
local function esc(s) return (s:gsub('&', '&amp;'):gsub('"', '&quot;')) end
function Div(d)
  if d.classes[1] == 'demo' then
    local a = d.attributes
    local live = a.start and (' data-start="' .. esc(a.start) .. '"') or ''
    local out = { pandoc.RawBlock('html', '<div class="nle-card" data-card="' .. esc(a.card) .. '"' .. live ..
      ' data-title="' .. esc(a.title) .. '"><div class="nc-prose">') }
    for _, b in ipairs(d.content) do out[#out + 1] = b end
    out[#out + 1] = pandoc.RawBlock('html', '</div></div>')
    return out
  end
  if d.classes[1] == 'lean' then
    return pandoc.RawBlock('html', '<pre class="ln" data-lean="' .. esc(d.attributes.show) .. '"></pre>')
  end
end

-- ``` {.lean-says}: what Lean answered, set like the code around it
function CodeBlock(c)
  if c.classes[1] == 'lean-says' then
    return pandoc.RawBlock('html', '<pre class="ln">' .. esc(c.text):gsub('<', '&lt;') .. '</pre>')
  end
end
