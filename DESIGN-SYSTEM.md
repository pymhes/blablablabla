# Mozaik v2 — Tasarım Sistemi Dokümantasyonu (İterasyon 2)

Yalnızca `design-explorations/concept-c-mozaik/` alanını etkiler. Production'a dokunulmadı.

## 1. Geometrik sembol sistemi

Dört sembol, sabit ve değiştirilemez anlam taşır. Arayüzde dekorasyon değildir; bir şeyin **ne olduğunu** söyler:

| Sembol | Form | Renk | Arayüzde rolü |
| --- | --- | --- | --- |
| Projects | Baklava dilimi (döndürülmüş kare) | UV moru `#5B2EC8` | Proje kartı, proje satırı, "published a project" update'i |
| People | Daire | Lime `#C9F03B` | Üye kimliği, avatar halkası, "joined" update'i, kategori (insan odaklı: education, hardware) |
| Ideas | Üçgen | Coral `#FF5747` | Discussion satırı, fikir etiketi, AI/design kategorileri |
| Community | Altıgen (kovan hücresi) | Ink `#191623` | Topluluk rozeti, join etkileşimi, topluluk başlıkları |

Kurallar:
- Her sembol inline SVG `currentColor` ile çizilir; boyut `font-size:1em` tie-out'lu, konturlar ink'tir.
- Sembol + metin birlikte kullanılır (renk-only durum yok; sembol geometrisi tek başına da ayırt edicidir).
- Sembolün kendi rolü hiçbir sayfada değişmez. Anlamsız yerde sembol konmaz.

## 2. Logo alternatifleri (brand.html)

- **L0 — Mevcut:** Lime kutu + Archivo Black "M". Korundu; header'da kullanılıyor.
- **L1 — Form sırası:** ◆ ● ▲ ⬡ dizilimi + wordmark. Sistem en açık görünür.
- **L2 — Zigzag M (önerilen aday):** Coral üçgen + UV baklava + ink altıgen M'nin /\/\ ritmini kurar; lime nokta kıvılcım. Ölçeklenebilir.
- **L3 — Kovan rozet:** Ink altıgen içinde üç form. Avatar/rozet olarak güçlü.

Seim kullanıcıya bırakıldı; hepsi karşılaştırılabilir durumda.

## 3. Hero v2

- Başlık: **FIND YOUR PEOPLE. / BUILD WHAT MATTERS.** — iki satır, ikinci satır sağa kayık (asimetri). "people" lime blok, "matters" UV blok highlight.
- v1 başlığı ("Build the future. Never give up.") `landing-v1.html`'de korunuyor; footer tagline'da yaşıyor.
- Sembol kümesi: masaüstünde serpip birleşme animasyonuyla toplanan asimetrik küme; **mobilde bilinçli yeniden yerleşim** — küme, yatay pill şeridine dönüşür (scale/reposition, küçültme değil).
- CTA'lar: "Discover communities" (UV primary) + "Start a community" (lime).

## 4. Gerçek ürün hissi

- Landing'de "Product" bandı: community card (hex rozet + avatar stack), project card (diamond), update feed (sembole göre işaretli), Join/Follow.
- Explore: sıradan kart grid'i yerine asimetrik düzen — 2 featured blok + 11 kategorilik ledger listesi (satır = sembol + ad + demo sayaç + Open çipi).
- Community: member identity satırları (@handle + rol + View), proje update feed'i, sidebar'da discussions (üçgen).
- Profile: rol çipleri, proje listesi (diamond), aktivite feed'i.
- **Demo içerik kuralı:** tüm sayaç/aktivite verileri örnek; sayfalar `örnek içerik` rozetiyle işaretli. Gerçekmiş gibi sunulan istatistik yok.

## 5. Tipografi & ölçek (değişmedi, korundu)

Archivo Black (display) / Archivo (gövde 400-500-700) / sistem mono (meta). Hero `clamp(44px, 6.5vw, 92px)`. 8'lik boşluk tabanı: 8/16/24/40/64/96.

## 6. Motion

- Giriş: dört sembol tek tek "assemble" olur (600ms, kademeli). **Yalnızca sayfa yükleyişte bir kez**; sürekli dekoratif animasyon yok (ticker hariç, o da v1'den ve reduced-motion'da durur).
- Hover: kartlarda 3px lift + UV hard-shadow; sembol kümesinde formlar birbirine yaklaşır.
- `prefers-reduced-motion`: tüm assemble/hover geçişleri kapanır.

## 7. Erişilebilirlik

- WCAG 2.2 AA: `tools/pairs.json` + `contrast.mjs` v2 çiftlerini de doğruluyor (tümü ✅; en dar çift placeholder 4.62:1).
- Skip link, `:focus-visible` (3px UV), semantik nav/header/main/footer, aria-expanded menü, Escape ile kapanma.
- Etkileşim hedefleri ≥44px (`.join-btn`, `.id-chip`, `.cat-name a`, butonlar).
- Renk-only durum yok: durumlar sembol geometrisi + metin etiketi taşır (● / ○ / ▲).

## 8. Karşılaştırma (v1 → v2)

| | v1 | v2 |
| --- | --- | --- |
| Hero | "Build the future. Never give up." + döner damga | "Find your people. Build what matters." + 4-sembole küme, birleşme animasyonu |
| Sembol sistemi | yok (geometrik karakterler dağınık) | 4 sembol, sabit anlam, tüm sayfalarda tutarlı |
| Ürün hissi | abstract artwork ağırlıklı | community/project card, feed, member identity, join/follow |
| Explore | 11 kart grid (dashboard'a yakın) | featured asimetrisi + ledger liste (sistem dili) |
| Demo veri | rozetsiz | `örnek içerik` rozeti her demo blokta |
| Karşılaştırma | — | `*-v1.html` dosyaları korunur, galeride yan yana |

## 9. Bilinen eksikler / riskler

1. **Ekran görüntüsü üretilemedi:** ortamda headless browser (playwright/chromium) yok; görsel karşılaştırma galerideki iframe'lerle (desktop + 390px) yapılır.
2. **Sembol kontrastı dekoratif:** mor sembol koyu zeminlerde (ink pill) düşük kontrastlı kalabilir; semboller `aria-hidden` + metin etiketiyle eşlik ettiği için WCAG gereği değil, ama production'da `sym-on-*` varyantları gözden geçirilmeli.
3. **L2 logo:** SVG olarak prototipte; favicon/SVG optimizasyonu ve küçük boyut testi (16px) seçilden sonra yapılmalı.
4. **Ticker:** v1'den kalan tek sürekli animasyon; C v2'de korunuyor ama karar verilmezse kaldırılması önerilir (reduced-motion'da zaten durur).
5. **Archivo Black Türkçe karakter desteği:** başlıklar şu an İngilizce; TR içerikte glyph testi gerekir.
6. **Join/Follow** görseldur (href="#"); production'da auth durumuna bağlanacak.