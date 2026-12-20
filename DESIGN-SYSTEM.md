# Mozaik v2.1 — Tasarım Sistemi Dokümantasyonu (İterasyon 3)

Kapsam: yalnızca `design-explorations/concept-c-mozaik/` (+ `tools/`, galeri, `DESIGN-SYSTEM.md`, `EVALUATION.md`). `apps/web/` değişmedi; yeni bağımlılık eklenmedi; commit/push yapılmadı.

## 0. Dil kararı

- **Arayüz:** Tüm Mozaik HTML sayfaları (güncel `*.html`, güncellenmiş `*-v2.html`/`brand-v2.html` ve korunan `*-v1.html`) İngilizce görünür metin ve `<html lang="en">` taşır. Galeri `design-explorations/index.html` da İngilizcedir.
- **Dokümanlar:** Bu dosya, `EVALUATION.md`, `README.md` ve `CONTRAST_REPORT.md` Türkçe kalır; tasarım kararlarını ve denetim izini Türkçe anlatır.
- **Arşiv:** `*-v2.html` ve `brand-v2.html` v2.0 dosya adlarını korur, ancak içerikleri v2.1'e güncellendi (güncel `landing.html` vb. ile aynı). `*-v1.html` korunan v1 alternatifidir; İngilizce metin, `styles.css`, `theme.js` ve tema toggle'ı ile çalışır. `styles-v2.css` hiçbir sayfanın bağlanmadığı, dondurulmuş eski v2 CSS kopyasıdır.

## 1. Renk token mimarisi (Light + Dark)

Tüm bileşenler semantik token kullanır; hard-coded hex yalnızca token tanımlarında bulunur. `:root` açık temadır, `:root[data-theme="dark"]` koyu temayı ezer.

| Token | Light | Dark | Kullanım |
| --- | --- | --- | --- |
| `--bone` | `#F6F1E7` | `#12101A` | Sayfa zemini, kart zemini |
| `--ink` | `#191623` | `#F6F1E7` | Ana metin, konturlar |
| `--surface` | `#EFE8D8` | `#1C1928` | Demo bandı, hover satırı, odd roadmap |
| `--surface-2` | `#E6DFCF` | `#262234` | İkincil yüzey |
| `--uv` | `#5B2EC8` | `#A98BFF` | Marka vurgusu, birincil buton, link |
| `--uv-hover` | `#4A22AB` | `#B9A2FF` | Birincil buton hover |
| `--lime` | `#C9F03B` | `#C9F03B` | Sticker/blok vurgusu |
| `--lime-hover` | `#D7F75E` | `#D7F75E` | Lime buton hover |
| `--coral` | `#FF5747` | `#FF6B5A` | Coral blok |
| `--coral-hover` | `#FF6D5D` | `#FF8877` | Coral buton hover |
| `--coral-deep` | `#B3352A` | `#FF9E8F` | Coral **metin** (link hover) |
| `--muted` | `#55506A` | `#BDB6CF` | İkincil/meta metin |
| `--placeholder` | `#6F6A7D` | `#A9A2BC` | Input placeholder |
| `--on-bright` | `#191623` | `#191623` | Lime/coral zemin üstü sabit koyu metin |
| `--on-uv` | `#FFFFFF` | `#191623` | UV zemin üstü metin (light beyaz, dark koyu) |
| `--white` | `#FFFFFF` | `#191623` | UV blokları üzerindeki içerik (dark'ta ink'e döner) |
| `--line` | `rgba(25,22,35,.45)` | `rgba(246,241,231,.42)` | İnce liste ayraçları, feed çerçevesi |
| `--mosaic-line` | `rgba(25,22,35,.9)` | `rgba(246,241,231,.28)` | Hero mozaik çizgileri |
| `--footer-bg` | `#191623` | `#07060D` | Footer, info strip, final CTA |
| `--footer-fg` | `#F6F1E7` | `#F6F1E7` | Footer/final CTA metni |
| `--outline` | `3px solid var(--ink)` | `3px solid var(--ink)` | Kalın kontur (ink flip olur) |

**Dark'ta token flip kuralı:** `--ink` açık renge döndüğü için lime/coral/UV gibi parlak bloklardaki metinler `--ink` yerine `--on-bright` / `--on-uv` / `--white` kullanır; `--ink` zeminli bloklar (final CTA) `--footer-bg`/`--footer-fg` ile her iki temada koyu kalır. `color-scheme: light` / `dark` eşleşen temada tanımlanır.

### Tema mekanizması (`theme.js`)

- `<head>` içinde senkron çalışır; ilk boyamadan önce `data-theme` yazılır (FOUC yok).
- Öncelik: `?theme=light|dark` (sadece galeri önizlemesi; kaydedilmez) → `localStorage["makenai-theme"]` → `prefers-color-scheme` → `light`.
- Sistem teması değişikliği yalnızca manuel seçim yoksa ve önizleme parametresi yoksa izlenir.
- Toggle `.site-header-inner` içindedir (header-actions dışında), her genişlikte görünür; `min-height/min-width: 44px`; `data-theme-toggle`, `aria-label="Switch to dark/light mode"`, `[data-theme-label]` metni `Dark`/`Light`.
- Tercih sayfalar arası `localStorage` ile korunur; manuel seçim sistem tercihine üstündür.
- Geçiş: 180ms `background-color`/`color`/`border-color`. `prefers-reduced-motion` altında tüm geçiş ve animasyonlar kapanır.
- Sayfalar `<meta name="color-scheme" content="light dark">` içerir.

## 2. Geometrik sembol sistemi (sabit anlamlar)

Dört sembol dekorasyon değildir; bir şeyin **ne olduğunu** söyler. Anlamı bağlama göre değişmez, rastgele dağıtılmaz.

| Sembol | Form | Renk | Arayüzde rolü |
| --- | --- | --- | --- |
| Projects | Baklava dilimi (döndürülmüş kare) | UV `#5B2EC8` / `#A98BFF` | Proje kartı/satırı, proje sayfası, milestone, "published a project" update'i |
| People | Daire | Lime `#C9F03B` | Profil, üye kimliği, üye listeleri, "joined" update'i |
| Ideas | Üçgen | Coral `#FF5747` / `#FF6B5A` | Tartışma, gönderi, yanıt, "started a discussion" |
| Community | Altıgen (kovan hücresi) | Ink (`currentColor`/`var(--ink)`) | Topluluk rozeti/başlığı, katılım aksiyonu, **Explore'daki tüm kategori satırları** (kategoriler topluluk türleridir) |

Kurallar:
- Her sembol inline SVG; `currentColor` + `stroke="var(--ink)"` (light'ta koyu, dark'ta açık kontur). Parlak zeminlerde sembol rengi `--on-bright`/`--white`'a çekilir.
- Sembol her zaman metinle birlikte kullanılır; SVG'ler `aria-hidden="true"`, ebeveyn `role="img"` + `aria-label` taşır. Renk tek başına anlam taşımaz.
- v2.1'de sembol tutarlılığı: landing "Four ways to take part" bölümü 4 ürün yeteneğini 4 sembole 1:1 eşler; Explore'da tüm kategoriler Community (altıgen) kullanır (rastgele idea/project/people dağılımı kaldırıldı); AI featured bloğu artık idea değil community altıgenidir.

## 3. Logo alternatifleri (brand.html)

- **L0 — Mevcut:** Lime kutu + Archivo Black "M". Korundu; header'daki mevcut logo değişmedi.
- **L1 — Form sırası:** ◆ ● ▲ ⬡ + wordmark.
- **L2 — Zigzag M (önerilen aday, henüz kesinleşmedi):** Coral üçgen + UV baklava + ink altıgen M ritmi; lime nokta kıvılcım.
- **L3 — Kovan rozet:** Ink altıgen içinde üç form.

**L2 değerlendirme hücreleri (brand.html → "Small size, favicon, one colour"):**
1. **Favicon · 16px:** kıvılcım üçgene karışır, altıgen boşluğu kapanır; büyük olasılıkla sadeleştirilmiş favicon varyantı (örn. yalnız üçgen + altıgen) gerekir.
2. **Header mark · 24px:** M ritmi okunmaya başlar ama tek başına harf değil; wordmark yanında kullanılabilir.
3. **Single colour:** Tek renkte üç kütle + nokta hâlâ zigzag okunur; küçük boyutta kıvılcım boşluğu korunmalı.

Kesin logo kararı insan incelemesinde verilecek; production logosu değişmedi.

## 4. Landing v2.1 bilgi mimarisi ve CTA stratejisi

- **Header:** Brand + nav (Vision, Ecosystem, Product, Explore, Brand) + GitHub / Sign in / **Create account (primary)** + Light/Dark toggle. ≤1180px'de nav/actions mobil menüye iner; toggle ve Menu butonu header'da kalır; mobil menüde Create account vardır.
- **Hero:** Başlık korunur — `FIND YOUR PEOPLE. / BUILD WHAT MATTERS.` + hl-lime/hl-uv highlight'ları + 4 sembollü asimetrik küme (mobilde yatay pill şeridi). Açıklama Makenai'yi topluluklar (public & private), fikirler, insanlar ve projeler ekosistemi olarak anlatır. CTA'lar: **Create account** (UV primary) + **Discover communities →** (ikincil outline).
- **Statik info strip:** Sürekli kayan ticker kaldırıldı; animasyonsuz bilgi bandı: "Communities — public & private ✦ Projects & updates ✦ Ideas & discussions ✦ People & profiles".
- **Vision:** "A tech ecosystem built around people." — topluluk kurma (public/private), fikir paylaşma, insanlarla tanışma, proje geliştirme.
- **Ecosystem (Four ways to take part):** 4 yetenek kartı = 4 sembol (Projects, People, Ideas, Communities).
- **Product demo bandı:** Community + project kartları, update feed, Join/View butonları; `Sample content — demo data` rozeti.
- **Mid-page CTA:** Lime blok — "Join the community." + **Create account** + "Already have an account? Sign in".
- **Roadmap (`docs/DEVELOPMENT_ROADMAP.md` ile hizalı):**
  - P1 Foundation — **✓ Complete** (lime done pill)
  - P2 Community Core — **→ Up next** (UV next pill): public & private communities, memberships, roles, invitations
  - P3 Social Experience — ○ Planned: posts, discussions, comments, reactions, notifications, reporting, moderation
  - P4 Project Ecosystem — ○ Planned: project pages, contributors, milestones, updates, Explore & search
  - P5 Closed Beta — ○ Planned: accessibility, performance, security review
- **Status bandı:** UV blok — "Phase 1 is done. Phase 2 is next." + "● Early development" rozeti. Phase 1 tamamlanmış gösterilir, devam ediyor gibi sunulmaz; blockchain/token ana ürün mesajlarından tamamen çıkarıldı.
- **Final CTA:** Koyu ters blok (her iki temada footer token'ları) — "Find your people. Build what matters." + **Create account** + Discover communities.
- **Footer:** "Build. Contribute. Never Give Up." + "© 2026 Makenai. Early development."

## 5. Diğer sayfalar (v2.1)

- **Explore:** Başlık "Explore communities."; açıklama yalnız **public** toplulukların listelendiğini, private toplulukların yalnız üyelerine göründüğünü söyler. "Phase 2 preview · Sample content" ve "counts are sample data" notları. Tüm kategori satırları altıgen (Community). Search input + Search butonu demo.
- **Community:** Public topluluk örneği (Open Source); About bloğu public/private farkını anlatır; üye/proje sayıları "(demo)" etiketli; sidebar About / Discussions / Rules.
- **Profile:** @ayse örneği; rol çipleri, ilgi etiketleri, proje listesi, activity feed, link listesi; demo flag.
- **Brand:** Tamamen İngilizce; sembol lejantı, L0–L3 logo alternatifleri, L2 küçük boyut/favicon/tek renk değerlendirmesi ve demo içerik kuralı.

## 6. Bileşenler ve yoğun liste sadeleştirmesi

- **Yeni v2.1 bileşenleri:** `.info-strip`, `.cap-grid`/`.cap-tile` (cap-sym + cap renk çizgisi), `.cta-mid`/`.link-on-bright`, `.final-cta`, `.eval-grid`/`.eval-cell`/`.mono-chip`, `.theme-toggle`.
- **Sadeleştirme:** `.cat-list` ve `.feed` gibi yoğun listelerde satır başına 3px kalın kontur yerine 1px `var(--line)` ayraçları kullanılır; `.feed` tek çerçeveli grup olur. Önemli kartlar (`.p-card`, `.feat-card`, `.cap-tile`, `.eval-cell`, `.roadmap-row`, butonlar) kalın 3px konturu korur; çipler 2px.
- **Butonlar:** `.btn:hover` rengi varyant bazında düzeltildi; primary hover `--uv-hover` + `--white`, lime `--lime-hover` + `--on-bright`, coral `--coral-hover` + `--on-bright`. Hover/focus çiftleri `pairs.json`'da ayrı doğrulanır.
- **Durum pill'leri:** `done` lime, `next` UV, `active` lime, `research` coral, planned nötr bone; hepsi metin + sembol (✓ / → / ○) taşır.
- **Final CTA / footer:** `--footer-bg` + `--footer-fg` ile iki temada da koyu zemin; odak halkası `--lime`.

## 7. Motion

- Hero küme girişi sayfa yükleyişte bir kez (600ms, kademeli); hover'da 3px lift + hard shadow; tema değişiminde 180ms yumuşak geçiş.
- Ticker animasyonu kaldırıldı (statik bilgi bandı).
- `prefers-reduced-motion: reduce` tüm transition/animation/scroll-behavior'ı kapatır.

## 8. Erişilebilirlik

- **Kontrast:** Light ve Dark ayrı gruplar olarak `tools/pairs.json`'da; toplam **52 çift**, tümü WCAG 2.2 AA (normal ≥4.5:1, büyük/UI ≥3:1) — `node design-explorations/tools/contrast.mjs` exit 0, rapor `CONTRAST_REPORT.md`.
- **En dar çiftler:** Light placeholder `#6F6A7D`/bone 4.62:1; v2.1 Light grubunun en düşüğü coral-deep/surface 4.97:1; Dark grubunun en düşüğü coral blok `#191623`/`#FF6B5A` 6.36:1. Tüm hover/focus durumları dahil.
- **Focus-visible:** 3px UV halka; `.cta-mid` içinde `--on-bright`, `.final-cta`/footer'da `--lime` (zeminle ≥3:1).
- **Hedefler:** Butonlar ≥48px, küçük butonlar/çipler/linkler ≥44px; `.theme-toggle` ≥44×44; `.brand`, nav linkleri, `.cat-name a`, `.link-list a`, `.id-chip` ≥44px.
- **Renk tek başına anlam taşımaz:** Durumlar sembol + metin; semboller `aria-hidden` + görünür etiket; skip link; `aria-expanded`/`aria-controls` mobil menü; Escape ile kapanma; `lang="en"`.

## 9. Karşılaştırma (v2 → v2.1)

| Alan | v2 | v2.1 |
| --- | --- | --- |
| Dil | Türkçe arayüz | Tamamen İngilizce arayüz, `lang="en"` |
| Tema | Yalnız açık | Light + Dark tam token seti, header toggle, kalıcı tercih, sistem fallback |
| CTA | "Start a community" / Join | Create account: header, hero, mid-page, final CTA; mobil menüde de var |
| Bilgi bandı | Animasyonlu ticker | Statik, animasyonsuz info strip |
| Roadmap | Genel/iyimser | Gerçek Phase 1–5; P1 complete, P2 next; blockchain/token yok |
| Topluluk mesajı | "public" ağırlıklı | Public **ve** private net anlatılır; Explore yalnız public listeler |
| Sembol kullanımı | Kategorilerde rastgele dağılım | 4 yetenek = 4 sembol; tüm Explore kategorileri altıgen |
| Yoğun listeler | Satır başına 3px kontur | 1px ayraç; önemli kartlarda kalın kontur |
| Brand sayfası | Türkçe, L2 değerlendirmesi yok | İngilizce + L2 favicon/24px/tek renk hücreleri |
| Kontrast raporu | Tek tema | Light + Dark ayrı gruplar (52 çift) |
| Arşiv | v1 dosyaları | v2.0 adlı dosyalar (`*-v2.html`, `brand-v2.html`) v2.1 içeriğiyle güncellendi; `*-v1.html` korunan alternatif (İngilizce + tema destekli); `styles-v2.css` referanssız arşiv kopyası |

## 10. Bilinen eksikler / riskler

1. **Gerçek ekran görüntüsü yok:** Ortamda headless browser bulunmuyor; doğrulama HTML/CSS incelemesi, kontrast script'i, `theme.js` birim mock'u ve galerideki iframe'lerle (desktop + 390px, `?theme=light|dark`) yapılır.
2. **Prototip sınırları:** `href="#"` bağlantılar, çalışmayan demo butonları/formu ve backend yokluğu kapsam dışı bırakıldı; ayrı backlog listesi `EVALUATION.md`'de.
3. **L2 logo:** Önerilen aday; 16px favicon için sadeleştirilmiş varyant henüz üretilmedi, nihai karar insan onayında.
4. **Arşivler:** `*-v2.html` ve `brand-v2.html` v2.0 dosya adlarıyla v2.1 içeriğini taşır; `*-v1.html` korunan v1 alternatifidir (explore/community/profile özgün düzenini korur; landing güncel v2.1 ile hizalıdır; tümü dil/tema/erişilebilirlik düzeltmelerini alır); `styles-v2.css` yalnızca tarihsel kopyadır ve hiçbir sayfa tarafından bağlanmaz.
5. **Google Fonts:** Ağ yoksa sistem fallback fontları kullanılır; düzen korunacak şekilde tanımlandı.
