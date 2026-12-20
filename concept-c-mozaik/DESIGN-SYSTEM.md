# Mozaik v2.1 — Tasarım Sistemi Dokümantasyonu (İterasyon 3)

Kapsam: yalnızca `design-explorations/concept-c-mozaik/` (+ `tools/`, galeri, `DESIGN-SYSTEM.md`, `EVALUATION.md`). `apps/web/` değişmedi; yeni bağımlılık eklenmedi; commit/push yapılmadı.

> **Güncel iterasyon:** v2.1 tasarım sistemi korunarak **Explore 2.2 — Communities keşfi** eklendi (`explore.html`, `explore.js`, `community-cards.html`, `COMMUNITY-CARD-SPEC.md`). Önceki Explore v2.1 sayfası `explore-v2.1.html` olarak arşivlendi. Yeni token/font/bağımlılık yoktur; yeni desenler mevcut token ve buton/rozet diliyle kuruludur.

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

- **Explore (2.2 — Communities):** Başlık "Explore communities."; açıklama yalnız **public** toplulukların listelendiğini, private toplulukların üyelik/davetle görünür kaldığını söyler. Entity navigasyonu: Communities aktif; Projects/People `aria-disabled` + "Soon" (etkileşimsiz). Toolbar: Search (ad/handle/açıklama), Topic select (All topics + 32 örnek konu), Sort by (Popular / Newest / Recently active), Search + Clear filters; canlı sonuç sayacı ve "Sample data only" notu. Featured communities (2 örnek, "not a ranking"), All public communities 3/2/1 sütun Standard grid, Load more (6 + 6), birinci sınıf boş durum, kart durumları referans bağlantısı. Tüm arama/filtre/sıralama/load more istemcide örnek veri üzerinde çalışır; backend yoktur. Join gerçek üyelik oluşturmaz, kart içi açık not gösterir; yalnız Open Source `community.html`'e bağlanır. Ayrıntılı bileşen spec'i: `COMMUNITY-CARD-SPEC.md`; statik durum referansı: `community-cards.html`.
- **Community:** Public topluluk örneği (Open Source); About bloğu public/private farkını anlatır; üye/proje sayıları "(demo)" etiketli; sidebar About / Discussions / Rules.
- **Profile:** @ayse örneği; rol çipleri, ilgi etiketleri, proje listesi, activity feed, link listesi; demo flag.
- **Brand:** Tamamen İngilizce; sembol lejantı, L0–L3 logo alternatifleri, L2 küçük boyut/favicon/tek renk değerlendirmesi ve demo içerik kuralı.

## 6. Bileşenler ve yoğun liste sadeleştirmesi

- **Yeni v2.1 bileşenleri:** `.info-strip`, `.cap-grid`/`.cap-tile` (cap-sym + cap renk çizgisi), `.cta-mid`/`.link-on-bright`, `.final-cta`, `.eval-grid`/`.eval-cell`/`.mono-chip`, `.theme-toggle`.
- **Yeni Explore 2.2 bileşenleri:** `.explore-tools`/`.explore-toolbar`/`.search-field`/`.filter-select`/`.toolbar-actions`/`.explore-status`/`.result-count`; `.entity-nav`/`.entity-tab`/`.entity-soon`; `.featured-grid`/`.fcard`/`.fcard-cover`; `.community-grid`/`.ccard`/`.ccard-cover`/`.ccard-icon`/`.ccard-badges`/`.vis-badge`/`.sample-chip`/`.featured-badge`/`.topic-tags`/`.topic-more`/`.ccard-meta`/`.ccard-actions`/`.ccard-note`; `.empty-state`/`.grid-note`/`.load-more-wrap`; `.compact-card`/`.compact-stack`; `.join-state` (static joined/pending); `.skeleton-*`; `.state-panel`/`.state-error`/`.state-permission`; `.ref-wrap`/`.ref-grid`/`.ref-label`; `.visually-hidden`; `[hidden]` güvenlik kuralı.
- **Kapak deseni:** Görsel dosyası yok. `.cover-open-source`, `.cover-ai`, `.cover-design`, `.cover-devops`, `.cover-game` ve `.cover-fallback-1..4` CSS ile üretilen geometrik kompozisyonlardır; yalnız Community altıgeni + mozaik/nötr kare kullanır. Fallback varyantı veri kaydında sabittir, her render'da rastgele değişmez.
- **Kart durumları:** Standard / Featured / Compact varyantları; default, hover (2px lift + UV ofset gölge), focus-visible, pressed (1px), joined/pending (yalnız statik referans), loading skeleton, eksik kapak, eksik opsiyonel metadata. Ayrıntılar `COMMUNITY-CARD-SPEC.md`'de.
- **Sadeleştirme:** `.cat-list` ve `.feed` gibi yoğun listelerde satır başına 3px kalın kontur yerine 1px `var(--line)` ayraçları kullanılır; `.feed` tek çerçeveli grup olur. Önemli kartlar (`.p-card`, `.feat-card`, `.cap-tile`, `.eval-cell`, `.roadmap-row`, butonlar) kalın 3px konturu korur; çipler 2px.
- **Butonlar:** `.btn:hover` rengi varyant bazında düzeltildi; primary hover `--uv-hover` + `--white`, lime `--lime-hover` + `--on-bright`, coral `--coral-hover` + `--on-bright`. Hover/focus çiftleri `pairs.json`'da ayrı doğrulanır.
- **Durum pill'leri:** `done` lime, `next` UV, `active` lime, `research` coral, planned nötr bone; hepsi metin + sembol (✓ / → / ○) taşır.
- **Final CTA / footer:** `--footer-bg` + `--footer-fg` ile iki temada da koyu zemin; odak halkası `--lime`.

## 7. Motion

- Hero küme girişi sayfa yükleyişte bir kez (600ms, kademeli); hover'da 3px lift + hard shadow; tema değişiminde 180ms yumuşak geçiş.
- Explore 2.2: kart hover'ında 2px yukarı kalkma + 6px UV gölge (Featured 8px); buton `:active` 1px ofset; skeleton'da shimmer/animasyon yok; Load more'da animasyon yok.
- Ticker animasyonu kaldırıldı (statik bilgi bandı).
- `prefers-reduced-motion: reduce` tüm transition/animation/scroll-behavior'ı kapatır; Explore kart hover lift'i ve `:active` transform'ları da kapanır.

## 8. Erişilebilirlik

- **Kontrast:** Light ve Dark ayrı gruplar olarak `tools/pairs.json`'da; toplam **55 çift**, tümü WCAG 2.2 AA (normal ≥4.5:1, büyük/UI ≥3:1) — `node design-explorations/tools/contrast.mjs` exit 0, rapor `CONTRAST_REPORT.md`. Explore 2.2 için eklenen çiftler: Light kart metni ink/surface 14.58:1, Light odak halkası UV/bone 6.99:1, Dark lime blok ink/lime 13.56:1.
- **En dar çiftler:** Light placeholder `#6F6A7D`/bone 4.62:1; v2.1 Light grubunun en düşüğü coral-deep/surface 4.97:1; Dark grubunun en düşüğü coral blok `#191623`/`#FF6B5A` 6.36:1. Tüm hover/focus durumları dahil.
- **Focus-visible:** 3px UV halka; `.cta-mid` içinde `--on-bright`, `.final-cta`/footer'da `--lime` (zeminle ≥3:1). Kart aksiyonları, toolbar alanları ve Load more aynı halkayı kullanır.
- **Hedefler:** Butonlar ≥48px, küçük butonlar/çipler/linkler ≥44px; `.theme-toggle` ≥44×44; `.brand`, nav linkleri, `.cat-name a`, `.link-list a`, `.id-chip` ≥44px. Explore 2.2: toolbar input/select/butonlar ≥48px; entity tab, Load more, Clear filters ve kart aksiyonları ≥44px.
- **Renk tek başına anlam taşımaz:** Durumlar sembol + metin; semboller `aria-hidden` + görünür etiket; skip link; `aria-expanded`/`aria-controls` mobil menü; Escape ile kapanma; `lang="en"`.
- **Explore 2.2:** Kartlar `article` + `aria-labelledby`; kapaklar `role="img"` + `aria-label`; dekoratif SVG'ler `aria-hidden`; use-case'e özel `aria-label` (ör. "View Open Source community"); sonuç sayacı ve kart notları `role="status" aria-live="polite"`; yalnızca public rozeti altıgen + "Public"; iç içe etkileşimli öğe yok; Projects/People `aria-disabled="true"` + "Soon". Klavye testi: Load more sonrası ilk yeni kart başlığına, submit'te sonuç sayacına odak. Gerçek ekran okuyucu/tarayıcı testi yapılmadı (bkz. bölüm 11).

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
| Kontrast raporu | Tek tema | Light + Dark ayrı gruplar (v2.1'de 52; Explore 2.2 ile güncel 55 çift) |
| Arşiv | v1 dosyaları | v2.0 adlı dosyalar (`*-v2.html`, `brand-v2.html`) v2.1 içeriğiyle güncellendi; `*-v1.html` korunan alternatif (İngilizce + tema destekli); `styles-v2.css` referanssız arşiv kopyası |

## 10. Bilinen eksikler / riskler

1. **Gerçek ekran görüntüsü yok:** Ortamda headless browser bulunmuyor; doğrulama HTML/CSS incelemesi, kontrast script'i, `theme.js` + `explore.js` birim mock'ları ve galerideki iframe'lerle (desktop + 390px, `?theme=light|dark`) yapılır. Explore 2.2 Light/Dark desktop + 390px mobil manuel görsel incelemesi `community-cards.html` ve `explore.html` üzerinden yapılmalıdır.
2. **Prototip sınırları:** Header'daki Sign in/Create account `href="#"` bağlantıları ve diğer sayfalardaki demo butonları korunur (kapsam dışı). Explore 2.2'de arama/filtre/sıralama/Load more istemcide örnek veri üzerinde çalışır; backend yoktur. `View community` yalnız Open Source için `community.html`'e gider, diğerlerinde açık prototip notu gösterir; `Join` üyelik oluşturmaz. `Joined`/`Pending` yalnızca `community-cards.html`'de statik referanstır. Ayrı backlog listesi `EVALUATION.md`'de.
3. **L2 logo:** Önerilen aday; 16px favicon için sadeleştirilmiş varyant henüz üretilmedi, nihai karar insan onayında.
4. **Arşivler:** `*-v2.html` ve `brand-v2.html` v2.0 dosya adlarıyla v2.1 içeriğini taşır; `*-v1.html` korunan v1 alternatifidir (explore/community/profile özgün düzenini korur; landing güncel v2.1 ile hizalıdır; tümü dil/tema/erişilebilirlik düzeltmelerini alır); `explore-v2.1.html` Explore'un önceki v2.1 sürümünün arşividir; `styles-v2.css` yalnızca tarihsel kopyadır ve hiçbir sayfa tarafından bağlanmaz.
5. **Google Fonts:** Ağ yoksa sistem fallback fontları kullanılır; düzen korunacak şekilde tanımlandı.
6. **Explore 2.2 kapsamı:** Projects/People keşfi, Community Detail, onboarding, Phase 3/4 özellikleri ve uygulama kabuğu navigasyonu uygulanmadı; yalnızca dokümante edildi. Compact kart canlı Explore gridinde değil, referans sayfasında kullanılır. Galeri `explore.html` ve `community-cards.html` için Light/Dark + 390px kapsamını günceller.

## 11. Explore 2.2 — Communities keşfi (v2.1 üzerine)

### 11.1 Ne değişti, ne korundu

| Alan | Önce (Explore v2.1) | Sonra (Explore 2.2) |
| --- | --- | --- |
| Keşif yapısı | Statik featured kartlar + 11 kategori satırı | Entity nav + toolbar (arama/konu/sıralama) + Featured + Standard grid + Load more + boş durum |
| Arama/filtre | Görsel input + Search butonu (çalışmıyor) | İstemcide gerçek filtre: ad/handle/açıklama, konu, Popular/Newest/Recently active, canlı sonuç sayacı |
| Kartlar | Tek `feat-card` + kategori satırı | `ccard` (Standard), `fcard` (Featured), `compact-card` (Compact, referans) |
| Join/View | `href="#"` yer tutucular | Open Source → gerçek `community.html`; diğer View → açık prototip notu; Join → açık "no request sent" notu; Joined/Pending yalnız statik referans |
| Boş durum | Yok | Birinci sınıf boş durum + temizleme; private topluluk açıklaması |
| Kamu/özel mesaj | Kısa not | Page head + bölüm aside + boş durum + erişim paneli: private topluluklar üyelik/davetle görünür kalır |
| Token/tipografi | v2.1 | Değişmedi; yeni bileşenler mevcut token'ları kullanır |
| Bağımlılık | Yok | Yok (`explore.js` vanilla, `theme.js`/`menu.js` korunur) |

### 11.2 Yeni desenler ve gerekçe

- **Entity nav:** Gelecekteki Projects/People keşfi için hazır ama yalnız Communities aktif; diğerleri `aria-disabled` + "Soon" ile dürüstçe pasif. Navigasyon yeniden tasarlanmadı; başlık altında pill sekme dili kullanıldı.
- **Toolbar paneli:** `--surface` zemin + 3px kontur + 28px radius ile Mozaik kart dili; input/select `--bone` zemin, 48px yükseklik, pill form. Grid 4 kolon → 2 → 1.
- **Standard kart:** Kartın tamamı link değil (`article`), aksiyonlar ayrı; iç içe etkileşim yok. 120px kapak, 48px harf ikonu, 3 satır açıklama, 3 etiket + `+N`, örnek meta, iki aksiyon. Yoğunluk dengeli; boş metadata'da satırlar atlanır.
- **Featured kart:** 190px kapak (mobil 160px), daha büyük display başlık, `Featured` metin rozeti; "not a ranking" notu. Gridde tekrar edilmez.
- **Compact kart:** Yatay, kapaksız, 2 satır açıklama, tek View bağlantısı; yalnız `community-cards.html` referansında (secondary alan kuralı).
- **Kapaklar:** CSS geometrik kompozisyonlar; yalnız Community altıgeni ve nötr mozaik/kare. Görsel dosyası ve rastgelelik yok.
- **Durumlar:** Hover 2px lift, `:active` 1px, `:focus-visible` UV halka; loading skeleton düzeni korur; joined/pending statik çipler; hata/erişim panelleri metin + ikon.
- **Prototip dürüstlüğü:** Tüm veriler "Sample" çipi + sayfa notuyla işaretli; "Popular" gerçek popülerlik metriği değil, örnek üye sayısı sıralaması; Join/View başarısı taklit edilmez.

### 11.3 Doğrulama özeti

- `node design-explorations/tools/contrast.mjs`: **55 çift, 0 hata, exit 0** (Light + Dark grupları dahil).
- `explore.js`: `node --check` + bağımsız DOM mock ile **52/52** kontrol (arama ad/handle/açıklama, konu filtresi, üç sıralama, Load more, boş durum, temizleme, Join/View notları, odak).
- HTML ayrıştırma/ID/link/Türkçe karakter taramaları `EVALUATION.md` doğrulama bölümünde.
- Görsel ekran görüntüsü/tarayıcı otomasyonu yok (B-10); `community-cards.html` tüm varyant/durumları, `explore.html` canlı akışı Light/Dark + 390px galeri iframe'lerinde sunar.
- Bileşen sözleşmesi: `COMMUNITY-CARD-SPEC.md`.
