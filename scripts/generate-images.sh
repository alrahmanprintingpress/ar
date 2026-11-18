#!/bin/bash
# Al-Rahman Printing Press — brand asset generation
set -u
mkdir -p public/images/products public/images/portfolio

STYLE="professional studio product photography on dark charcoal background, dramatic rim lighting, subtle warm orange accent lighting, ecommerce product shot, photorealistic, high quality, detailed"

gen() {
  local prompt="$1"; local out="$2"; local size="$3"
  if [ -s "$out" ]; then echo "SKIP $out"; return 0; fi
  for i in 1 2 3; do
    z-ai image -p "$prompt" -o "$out" -s "$size" && [ -s "$out" ] && { echo "OK $out"; return 0; }
    echo "RETRY($i) $out"; sleep 2
  done
  echo "FAIL $out"
}

# ---- HERO (wide) ----
gen "wide industrial garment printing factory interior at night, large automatic screen printing carousel machine printing bold orange graphics on black t-shirts, moody cinematic lighting with vibrant orange glow, dramatic atmosphere, photorealistic, high quality, detailed" \
  "public/images/hero.png" "1440x720"

# ---- PORTFOLIO (masonry variety) ----
gen "close-up of screen printing squeegee pulling vibrant orange ink across a silkscreen on black fabric, ink texture detail, industrial workshop, moody dark lighting, photorealistic, high quality" \
  "public/images/portfolio/screen-print.png" "1024x1024"

gen "stack of freshly printed vibrant full-color sublimated sports jerseys on a dark table, fluorescent colors popping under studio light, sports apparel, photorealistic, high quality, detailed" \
  "public/images/portfolio/sublimation.png" "768x1344"

gen "neatly folded stack of corporate polo shirts with embroidered chest logos on dark wooden table, moody office lighting, warm orange rim light, photorealistic, high quality" \
  "public/images/portfolio/corporate-polo.png" "1152x864"

gen "flat lay of oversized streetwear t-shirts with bold graphic prints on dark concrete surface, urban fashion editorial style, dramatic shadows, photorealistic, high quality, detailed" \
  "public/images/portfolio/streetwear.png" "1344x768"

gen "clamshell heat transfer press machine pressing a full-color DTF transfer onto a black t-shirt, steam visible, dark workshop with warm orange lighting, photorealistic, high quality" \
  "public/images/portfolio/heat-transfer.png" "720x1440"

gen "row of custom embroidered baseball caps in black and orange on a dark shelf, spotlight from above, premium merch photography, photorealistic, high quality, detailed" \
  "public/images/portfolio/caps.png" "864x1152"

# ---- PRODUCTS ----
gen "black oversized streetwear t-shirt with vibrant orange abstract graphic print on chest, ghost mannequin style product shot, $STYLE" \
  "public/images/products/tee-oversized.png" "1024x1024"

gen "black heavyweight graphic t-shirt with bold white high-density print design, folded neatly, $STYLE" \
  "public/images/products/tee-ink-series.png" "1024x1024"

gen "charcoal grey heavyweight fleece hoodie with small orange puff print logo on chest, ghost mannequin product shot, $STYLE" \
  "public/images/products/hoodie-fleece.png" "1024x1024"

gen "black full zip-up hoodie with subtle embroidered side branding, laid flat, $STYLE" \
  "public/images/products/hoodie-zipup.png" "1024x1024"

gen "deep forest green pique polo shirt with tonal embroidered chest mark, ghost mannequin product shot, $STYLE" \
  "public/images/products/polo-pique.png" "1024x1024"

gen "jet black corporate polo shirt with precise embroidered logo on chest, folded professional uniform presentation, $STYLE" \
  "public/images/products/polo-corporate.png" "1024x1024"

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

echo "IMAGE GENERATION COMPLETE"
