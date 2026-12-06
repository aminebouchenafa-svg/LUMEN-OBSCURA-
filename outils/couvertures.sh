#!/usr/bin/env bash
# Fabrique les vignettes de couverture (couvertures/*.jpg) à partir de la
# première page de chaque PDF rangé dans livres/. Nécessite poppler-utils.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p couvertures
for f in livres/*/*.pdf; do
  n=$(basename "$f" .pdf)
  [ -f "couvertures/$n.jpg" ] && continue
  pdftoppm -f 1 -l 1 -r 60 -jpeg -jpegopt quality=82 -singlefile "$f" "couvertures/$n"
  echo "+ couvertures/$n.jpg"
done
