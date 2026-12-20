# Makenai — Tasarım Keşif Alanı (izole)

Buradaki her şey **prototiptir**: production uygulamasında (`apps/web/`) hiçbir değişiklik uygulanmadı, yeni bağımlılık eklenmedi. Konsept seçimi insandan gelir; seçilen yön production'a taşınır.

## Nasıl görüntülenir

```bash
# depo kökünde
python3 -m http.server 8080
# → http://localhost:8080/  (galeri)
```

Veya dosyaları doğrudan tarayıcıda açın (`index.html` galerisi). Google Fonts `<link>` kullanılır (npm bağımlılığı değil); çevrimdışı incelemede sistem fallback fontları devreye girer ve düzen bozulmadan çalışmaya devam eder.

## Yapı

```
blablablabla/  (design-explorations içeriği)
├── index.html              # galeri (3 konsept; C Explore 2.2 + v2.1 Light/Dark + güncellenmiş v2 + korunan v1)
├── README.md               # bu dosya — token/typografi/motif dökümü
├── EVALUATION.md           # konsept karşılaştırması
├── CONTRAST_REPORT.md      # WCAG 2.2 AA kontrast raporu (üretilmiş)
├── shared/menu.js           # mobil menü davranışı (vanilla, bağımlılıksız)
├── tools/
│   ├── contrast.mjs         # WCAG kontrast denetleyicisi (bağımlılıksız)
│   └── pairs.json           # çift tanımı → CONTRAST_REPORT.md üretir
├── concept-a-atolye/        # A: sıcak açık editoryal
├── concept-b-sistem/        # B: koyu terminal/veri
└── concept-c-mozaik/        # C: flat renk + sticker (v2.1 + Explore 2.2)
    ├── landing.html, community.html, profile.html, brand.html  # v2.1 sayfaları
    ├── explore.html, explore.js # Explore 2.2 — Communities keşfi (istemci-taraflı örnek veri)
    ├── community-cards.html # Standard/Featured/Compact kart durumları — statik tasarım referansı
    ├── explore-v2.1.html    # önceki Explore v2.1 arşivi
    ├── theme.js             # Light/Dark denetleyici (localStorage + sistem fallback)
    ├── styles.css           # v2.1 + Explore 2.2 stilleri (Light + Dark token'ları)
    ├── styles-v2.css        # eski v2 CSS'inin referanssız arşiv kopyası
    ├── *-v2.html, brand-v2.html # v2.0 dosya adları — v2.1 içeriğiyle güncellendi
    ├── *-v1.html            # korunan v1 alternatifi (İngilizce + tema destekli)
    ├── DESIGN-SYSTEM.md     # v2.1 token/tema/sembol sistemi + Explore 2.2
    ├── COMMUNITY-CARD-SPEC.md # Explore 2.2 kart bileşen spesifikasyonu
    └── (karşılaştırma + backlog: üst dizindeki EVALUATION.md)
```

Her konsept aynı 4 ekranı içerir: `landing.html`, `explore.html`, `community.html`, `profile.html` (Mozaik'te ayrıca `brand.html` + `community-cards.html`). Tümü shared skip-link, `:focus-visible` stili, klavye erişilebilir mobil menü (Escape ile kapanır, `aria-expanded`/`aria-controls` doğru) ve `prefers-reduced-motion` desteğine sahiptir. Mozaik'in tüm HTML sayfaları (güncel, v2 ve v1) İngilizce arayüz (`lang="en"`), Light/Dark tema toggle'ı ve `theme.js` ile tema kalıcılığı taşır; ayrıntılar `concept-c-mozaik/DESIGN-SYSTEM.md`'de.

**Explore 2.2 notu:** Communities keşfi istemci-taraflı örnek veriyle çalışır (arama, konu filtresi, sıralama, Load more, boş durum); backend yoktur, Join üyelik oluşturmaz. Projects/People, Community Detail, onboarding ve Phase 3/4 kapsam dışıdır; `COMMUNITY-CARD-SPEC.md` ve `EVALUATION.md`'de belgelenmiştir.

## Kontrast denetimi

```bash
node tools/contrast.mjs   # exit 0 = tüm çiftler AA geçer
```

`tools/pairs.json` düzenlenip script yeniden çalıştırıldığında `CONTRAST_REPORT.md` yeniden üretilir. Son durum: **55 çift, tümü WCAG 2.2 AA geçiyor** (A 6, B 8, C v1 8, C v2 3, C v2.1 Light 11, C v2.1 Dark 19; normal ≥4.5:1, büyük/UI ≥3:1). Ayrıntılı token/tema tablosu `concept-c-mozaik/DESIGN-SYSTEM.md`, Explore 2.2 kart spec'i `concept-c-mozaik/COMMUNITY-CARD-SPEC.md`, değişiklikler ve ertelenen işlevsel backlog `EVALUATION.md`'dedir.

---

## Konsept A — "Atölye"

**Karakter:** Sıcak, editoryal, letterpress/matbaa hissi. "Teknoloji bir zanaattır." Sessiz özgüven; abartılı efekt yok, tipografi ve kural çizgileri konuşur.

### Renk token'ları
| Token | Hex | Kullanım |
| --- | --- | --- |
| `--paper` | `#F5EFE3` | Zemin (açı kâğıt) |
| `--paper-deep` | `#ECE4D2` | Hover/bloklar, derinlik |
| `--ink` | `#1C1814` | Ana metin, kontur, ters bölümler |
| `--ink-soft` | `#3A342C` | Gövde vurgusu |
| `--muted` | `#5E564B` | İkincil metin |
| `--forge` | `#A83A16` | Tek vurgu: linkler, damgalar, rakamlar (5.59:1) |
| `--forge-bright` | `#E8825A` | Sadece koyu (ink) zeminde vurgu (6.53:1) |

### Tipografi
- **Display:** Fraunces (variable serif, optical sizing) — 900 ağırlık, sıkı line-height, italic vurgu.
- **Gövde:** sistem sans (system-ui) — editoryal kontrast için bilinçli ikili.
- **Mono:** sistem mono — bölüm numaraları, damgalar, meta.

### Ölçek & boşluk
8'lik taban: 8/16/24/40/64/96. Hero başlık `clamp(52px, 7vw, 96px)`. Baseline grid hissi için 32px'lik zemin çizgisi.

### İkonografi & motifler
- İkon paketi yok; **tipografik işaretler** kullanılır (M markası, damga rozetleri, `↗`, `→`, `—`).
- Motifler: kılcal kural çizgileri (ledger satırları), sert ofset gölge (4px ink), rotate edilmiş yuvarlak damga, drop-cap (ilk harf), numaralı bölümler (01/02/03), stamp durum rozetleri.
- Glow/blur/gradyan yok; köşeler 2px (neredeyse keskin).
- Ters bölümler: status band ink zemin üzerine paper metin.

---

## Konsept B — "Sistem"

**Karakter:** Terminal/telemetri estetiği. "Ekosistem bir sistemdir; biz onu görünür yapıyoruz." Veri yoğun, dürüst, mühendis markası. Tek karanlık tema; dark-mode tartışmasını gereksiz kılar.

### Renk token'ları
| Token | Hex | Kullanım |
| --- | --- | --- |
| `--bg` | `#0C100E` | Zemin (isinkara-yeşili, lacivert DEĞİL) |
| `--surface` | `#131916` | Kart/blok |
| `--surface-2` | `#1A231F` | Hover |
| `--text` | `#E7EDE8` | Ana metin (16.13:1) |
| `--muted` | `#8FA098` | İkincil metin (6.98:1) |
| `--phosphor` | `#63E6A2` | Fosfor yeşili: vurgu, link, aktif (12.20:1) |
| `--amber` | `#E9B949` | "Under research" durumları |
| `--danger` | `#FF6B5E` | Hata durumları |
| `--line` / `--line-strong` | `#26302B` / `#3A4A42` | Grid çizgileri |

### Tipografi
- **Display:** Space Grotesk 700 — teknik ama sıcak.
- **Gövde VE mono aynı:** IBM Plex Mono — konseptin temel kararı; sayfa tamamen mono konuşur, boyut/hizalama hiyerarşisiyle düzenlenir.

### Ölçek & boşluk
4'lik taban: 4/8/16/24/40/64. Grid hücrelerinde 24px iç boşluk. Hero başlık `clamp(40px, 6vw, 76px)`.

### İkonografi & motifler
- İkon yok; **ID etiketleri** ikon görevi görür (`CAT-01`, `PRINCIPLE-03`, `DEC 19`).
- Motifler: terminal penceresi (bar + noktalar + `$ ` prompt), görünür 1px grid (border'lar bileşenin parçası), scanline (repeating-linear-gradient, 4px), keskin köşe (global `border-radius: 0`), kesikli ayraçlar (dashed), durum çipleri `[data-status]`.

---

## Konsept C — "Mozaik"

**Karakter:** Flat renk alanı + sticker/pop. "Ekosistem bir mozaiktir; her katkı bir parça." En yüksek enerjili konsept; topluluk hissini en güçlü taşıyan.

### Renk token'ları (v2.1 güncel — Light / Dark)

| Token | Light | Dark | Kullanım |
| --- | --- | --- | --- |
| `--bone` | `#F6F1E7` | `#12101A` | Zemin (kemik / gece) |
| `--surface` | `#EFE8D8` | `#1C1928` | Kart/demo bandı/hover satırı |
| `--ink` | `#191623` | `#F6F1E7` | Metin + 3px konturlar |
| `--uv` | `#5B2EC8` | `#A98BFF` | Ana marka rengi (birincil buton, link) |
| `--lime` | `#C9F03B` | `#C9F03B` | Rozet/sticker vurgu |
| `--coral` | `#FF5747` | `#FF6B5A` | Blok vurgusu |
| `--coral-deep` | `#B3352A` | `#FF9E8F` | Coral **metin** (link hover; AA) |
| `--on-bright` | `#191623` | `#191623` | Lime/coral blok üstü sabit koyu metin |
| `--on-uv` / `--white` | `#FFFFFF` | `#191623` | UV blok üstü içerik |
| `--muted` / `--placeholder` | `#55506A` / `#6F6A7D` | `#BDB6CF` / `#A9A2BC` | İkincil metin / placeholder |

Tam token seti, tema mekanizması (`theme.js`, `localStorage`, sistem fallback, `?theme=` galeri önizlemesi), sembol/logo kuralları, CTA hiyerarşisi ve roadmap `concept-c-mozaik/DESIGN-SYSTEM.md`'de; v2.1 değişiklik listesi, kontrast sonuçları ve ertelenen işlevsel backlog `EVALUATION.md`'dedir. v2.0 dosya adları (`*-v2.html`, `brand-v2.html`) v2.1 içeriğiyle güncellendi; v1 alternatifi (`*-v1.html`) korunur; `styles-v2.css` referanssız arşiv kopyasıdır.

### Tipografi
- **Display:** Archivo Black — ağır geometrik, büyük, uppercase.
- **Gövde:** Archivo (400/500/700) — aynı aile, tek ses.
- **Mono:** sistem mono — meta/etiketler.

### Ölçek & boşluk
8'lik taban: 8/16/24/40/64/96. Kart içleri 24–28px. Hero başlık `clamp(48px, 7.5vw, 104px)` — üç konseptin en büyük başlığı.

### İkonografi & motifler
- İkon yok; **geometrik karakterler** (◍ ▲ ✦ ●) ve döndürülmüş rozetler motif olarak kullanılır.
- Motifler: 3px solid konturlar (önemli kartlar/butonlar), büyük radius (24–28px) + pill (999px), döndürülmüş sticker başlıklar, 4'lü döngü renk blokları (lime/bone/coral/bone), halftone-grid maskeli hero, hard-shadow hover (translate + offset gölge). v2.1: sürekli ticker kaldırıldı, yerine statik `.info-strip`; yoğun listelerde (`.cat-list`, `.feed`) 3px yerine 1px `--line` ayraçları; header'da Light/Dark toggle.
- Sembol sistemi (v2.1): Projects=UV baklava, People=lime daire, Ideas=coral üçgen, Community=ink altıgen; dört sembol de sabit anlamlı, tüm sayfalarda metinle birlikte kullanılır.
- Dikkat: `coral` blok içi koyu metin kullanılır; coral asla açık zeminde küçük metin olarak kullanılmaz (AA dışı kalır) — coral metin her zaman `coral-deep`.