#!/bin/bash
# Al-Rahman Printing Press — light theme brand asset regeneration
# API constraint: each dimension 512-2880px, multiple of 32, max pixels <= 2^22
# Usage: bash scripts/generate-images-light.sh [hero|portfolio|products-a|products-b]
set -u
cd /home/z/my-project
mkdir -p public/images/products public/images/portfolio public/images/.done-light

STYLE="professional studio product photography on a pure clean white background, soft even studio lighting, ecommerce catalog product photo, photorealistic, high quality, detailed"
GROUP="${1:-all}"

gen() {
  local prompt="$1"; local out="$2"; local size="$3"
  local marker="public/images/.done-light/$(basename "$out").done"
  [ -f "$marker" ] && { echo "SKIP $out (done)"; return 0; }
  for i in 1 2 3; do
    z-ai image -p "$prompt" -o "$out" -s "$size" && [ -s "$out" ] && { echo "OK $out"; touch "$marker"; return 0; }
    echo "RETRY($i) $out"; sleep 2
  done
  echo "FAIL $out"
}

# ---- HERO (wide, bright & clean) — 1344x768 (CLI/API allowed wide size) ----
if [ "$GROUP" = "hero" ] || [ "$GROUP" = "all" ]; then
gen "bright modern garment printing factory interior, clean and organized factory floor with a large automatic screen printing carousel machine printing colorful custom t-shirts, workers in aprons working, bright natural daylight through windows, white walls with orange accent details, professional wide angle photo, photorealistic, high quality, detailed" \
  "public/images/hero.png" "1344x768"
fi

# ---- PORTFOLIO (masonry variety, bright) ----
if [ "$GROUP" = "portfolio" ] || [ "$GROUP" = "all" ]; then
gen "close-up of screen printing squeegee pulling vibrant orange ink across a silkscreen stretched over a white t-shirt, ink texture detail, bright clean industrial workshop, natural daylight, photorealistic, high quality" \
  "public/images/portfolio/screen-print.png" "1024x1024"

gen "stack of freshly printed vibrant full-color sublimated sports jerseys folded neatly on a bright white table, fluorescent colors popping under soft studio light, sports apparel catalog photography, photorealistic, high quality, detailed" \
  "public/images/portfolio/sublimation.png" "768x1344"

gen "neatly folded stack of corporate polo shirts with embroidered chest logos on a light wooden table, bright soft office lighting, clean minimal white background, photorealistic, high quality" \
  "public/images/portfolio/corporate-polo.png" "1152x864"

gen "flat lay of oversized streetwear t-shirts with bold graphic prints on a light concrete surface, urban fashion editorial style, bright natural light, airy composition, photorealistic, high quality, detailed" \
  "public/images/portfolio/streetwear.png" "1344x768"

gen "clamshell heat transfer press machine pressing a full-color DTF transfer onto a white t-shirt, bright clean modern workshop, soft daylight, photorealistic, high quality" \
  "public/images/portfolio/heat-transfer.png" "864x1152"

gen "row of custom embroidered baseball caps in black and orange displayed on a white shelf, bright even lighting, premium merch catalog photography, photorealistic, high quality, detailed" \
  "public/images/portfolio/caps.png" "864x1152"
fi

# ---- PRODUCTS A (white background catalog style) ----
if [ "$GROUP" = "products-a" ] || [ "$GROUP" = "all" ]; then
gen "white oversized streetwear t-shirt with vibrant orange abstract graphic print on chest, ghost mannequin style product shot, $STYLE" \
  "public/images/products/tee-oversized.png" "1024x1024"

gen "black heavyweight graphic t-shirt with bold white high-density print design, folded neatly, $STYLE" \
  "public/images/products/tee-ink-series.png" "1024x1024"

gen "heather grey heavyweight fleece hoodie with small orange puff print logo on chest, ghost mannequin product shot, $STYLE" \
  "public/images/products/hoodie-fleece.png" "1024x1024"

gen "black full zip-up hoodie with subtle embroidered side branding, laid flat, $STYLE" \
  "public/images/products/hoodie-zipup.png" "1024x1024"

gen "deep forest green pique polo shirt with tonal embroidered chest mark, ghost mannequin product shot, $STYLE" \
  "public/images/products/polo-pique.png" "1024x1024"

gen "jet black corporate polo shirt with precise embroidered logo on chest, folded professional uniform presentation, $STYLE" \
  "public/images/products/polo-corporate.png" "1024x1024"
fi

# ---- PRODUCTS B ----
if [ "$GROUP" = "products-b" ] || [ "$GROUP" = "all" ]; then
gen "black structured snapback cap with orange 3D puff embroidered front panel, $STYLE" \
  "public/images/products/cap-snapback.png" "1024x1024"

gen "faded charcoal washed cotton dad cap with tonal stitching and curved brim, $STYLE" \
  "public/images/products/cap-dad.png" "1024x1024"

gen "vibrant orange and black sublimated esports gaming jersey with dynamic abstract all-over print pattern, ghost mannequin product shot, $STYLE" \
  "public/images/products/jersey-sublimated.png" "1024x1024"

gen "retro orange basketball mesh jersey with white tackle-twill numbers, laid flat product shot, $STYLE" \
  "public/images/products/jersey-retro.png" "1024x1024"

gen "natural cotton canvas tote bag with bold black one-color screen print design, standing upright, $STYLE" \
  "public/images/products/tote-canvas.png" "1024x1024"

gen "black heavy cotton twill bucket hat with small stitched embroidered logo, $STYLE" \
  "public/images/products/bucket-hat.png" "1024x1024"
fi

echo "GROUP [$GROUP] COMPLETE"
