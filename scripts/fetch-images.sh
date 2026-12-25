#!/usr/bin/env bash
# Copies the site's images from the live WordPress site into assets/images/site.
# Run it BEFORE pointing the domain at GitHub Pages:  bash scripts/fetch-images.sh
set -u
base="https://carolinamagro.pt/wp-content/uploads"
dest="$(cd "$(dirname "$0")/.." && pwd)/assets/images/site"
mkdir -p "$dest"

files="
2023/10/Logo-CarolinaMagro-01.png
2023/10/Logo-CarolinaMagro-02.png
2024/06/cropped-cm-favicon1.png
2024/06/gecko-banner-web.jpg
2024/06/bird-banner-web.jpg
2024/06/micro-web.jpg
2023/10/SobreMim.jpg
2023/10/SobreMim-1-e1698884906620.jpg
2023/10/alexander-sinn-unsplash-scaled.jpg
2023/11/Mapa-Desktop1.png
2023/11/Mapa-Phone.png
2023/10/VetOeiras.png
2023/10/Zooniverso.png
2023/10/Azevet.png
2023/10/BlueVet.png
2023/11/8365BA32-D7C3-42B0-91EC-2BA4847B1BD2_1_105_c.jpeg
2023/10/Consultoria.jpg
2023/10/Cirurgia.jpg
2023/10/Analises.jpg
2023/10/ServicoImagem.jpg
2023/10/Foto-1.jpeg
2023/10/Foto-1-1.jpg
2023/10/Foto-2.jpeg
2023/10/Foto-3.jpg
2023/10/Foto-2-1.jpg
2023/10/Foto-1.jpg
2023/10/Foto-2.jpg
2023/10/Formacao.jpeg
2023/10/Formacao-1.jpeg
2023/10/Formacao-2.jpeg
2023/11/Tese-CarolinaMagro.png
2023/10/Copy-of-ICARE_CM_2019.jpg
2023/10/Magro-et-al-2020-1-scaled.jpg
"

failed=0
for f in $files; do
  out="$dest/$(basename "$f")"
  type=$(curl -fsSL --retry 2 -o "$out.part" -w '%{content_type}' "$base/$f")
  case "$type" in
    image/*) mv "$out.part" "$out"; echo "ok      $(basename "$f")" ;;
    *) rm -f "$out.part"; echo "FAILED  $base/$f"; failed=$((failed + 1)) ;;
  esac
done

[ "$failed" -eq 0 ] && echo "All images copied." || { echo "$failed image(s) failed. Save those from the browser instead."; exit 1; }
