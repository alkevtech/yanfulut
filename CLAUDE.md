# Nokta Nokta Müzik (yanfulut) · çalışma kuralları

## Yayın: main hep güncel
- Çalışma dalı `claude/elegant-ramanujan-gfuqyl`: canlı site (GitHub Pages, https://alkevtech.github.io/yanfulut/) bu daldan yayınlanır.
- **Her değişiklikten sonra main de güncellenir** (sahibinin isteği). Dala gönderdikten hemen sonra:
  ```
  git fetch origin main
  git checkout -B main origin/main && git merge --no-ff claude/elegant-ramanujan-gfuqyl && git push origin main
  git checkout claude/elegant-ramanujan-gfuqyl && git merge --ff-only main && git push origin claude/elegant-ramanujan-gfuqyl
  ```
  Böylece iki dal hep aynı noktada kalır. Çakışma çıkarsa main'e zorla gönderme (force push yok); sahibine sor.
- Depo `alkevtech/yanfulut`; git uzak adresi eski adı (`hakanatas/yanfulut`) gösterebilir, yönlendirme çalışır.

## Göndermeden önce
- `node tools/check-course.mjs` (ders yolu ve Egzersiz Yap notaları), `node tools/check-gungun.mjs` (Gün Gün Flüt).
- İçerik değişince üretilen dosyaları yenile: `node tools/build-gungun.mjs`, `node tools/build-famous.mjs`
  (keman/piyano Ünlü Parçalar), `node tools/build-katalog.mjs` (okul sistemi ödev kataloğu).
- Commit mesajlarında model adı yazılmaz.

## İçerik
- Telifli ezgiler yalnızca sahibinin gönderdiği notadan, kaynağıyla eklenir; ezberden telifli şarkı yazılmaz, söz yazılmaz.
  Kendiliğinden eklenecek parçalar kamu malı olmalı (geleneksel ezgiler, 1900 öncesi besteciler).
- `private/` (gitignore) depoya ve siteye girmez.
- Okulun ortak sistemi (giriş, ödev, rapor) portal deposunda: `alkevtech/alkevtech.github.io` · `ortak/`. Ayrıntı: README · Okulun ortak sistemi.
