#!/bin/bash
# Assembles index.html with the JS modules INLINED in order.
# Why: Babel Standalone executes external `src` text/babel scripts asynchronously,
# so load order isn't guaranteed. Inline blocks run deterministically in document order.
set -e
cd "$(dirname "$0")"
OUT="index.html"

cat > "$OUT" <<'HEAD'
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pitch of Passion — Where small businesses pitch with heart</title>
  <script src="https://unpkg.com/react@18/umd/react.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: { extend: {
        colors: {
          ink:  { DEFAULT: '#2e4636', soft: '#3f5d49' },
          teal: { DEFAULT: '#6a9a5b', deep: '#4f7a45' },
          gold: '#caa35e', mist: '#f4ecdb',
        },
        fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      } },
    };
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', system-ui, sans-serif; }
    .fade-in { animation: fade .35s ease; }
    @keyframes fade { from { opacity: 0; transform: translateY(6px);} to { opacity: 1; transform: none; } }
    ::-webkit-scrollbar { width: 10px; height: 10px; }
    ::-webkit-scrollbar-thumb { background: #c7d2e0; border-radius: 6px; }
  </style>
</head>
<body class="bg-mist text-ink">
  <div id="root"></div>
HEAD

# Each block is wrapped in an IIFE: Babel runs inline blocks in a shared global
# scope, so top-level `const { useState } = React` would collide across files.
# IIFE scoping prevents that; cross-file access goes through window.PX.
for f in data.js store.js ui.js pages.js app.js; do
  echo "  <script type=\"text/babel\" data-presets=\"react\">" >> "$OUT"
  echo ";(function(){" >> "$OUT"
  cat "$f" >> "$OUT"
  echo "" >> "$OUT"
  echo "})();" >> "$OUT"
  echo "  </script>" >> "$OUT"
done

cat >> "$OUT" <<'FOOT'
</body>
</html>
FOOT

echo "Built $OUT ($(wc -l < "$OUT") lines)"
