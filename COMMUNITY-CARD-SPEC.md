# Community Card Spec — Explore 2.2

Kapsam: `design-explorations/concept-c-mozaik/` içindeki **Explore 2.2 — Communities** keşif yüzeyi. Bu doküman `explore.html`, `explore.js`, `styles.css` ve statik referans sayfası `community-cards.html` için bağlayıcı bileşen spesifikasyonudur. Production kodu (`apps/web/**`), backend, auth, üyelik işlemleri ve yeni bağımlılıklar kapsam dışıdır.

> **Dürüstlük ilkesi:** Bu bir statik prototiptir. Tüm topluluk adları, üye sayıları, etkinlik tarihleri ve "Sample" etiketleri örnek veridir. Arama, konu filtresi, sıralama ve "Load more" tarayıcıda çalışır; hiçbir istek sunucuya gitmez. Join/üyelik başarısı taklit edilmez.

## 1. Sembol ve görsel dil

- **Community = ink altıgen (⬡)**: kartın birincil sembolü. Public/private rozetlerinde, fallback kapaklarda ve boş durum ikonunda kullanılır.
- Projects (UV baklava), People (lime daire), Ideas (coral üçgen) yalnızca kendi sabit anlamlarıyla kullanılır; **Community kartında rastgele sembol dağıtılmaz**, anlamları yeniden atanmaz.
- Sembol her zaman metinle birlikte gelir (ör. altıgen + "Public"); renk tek başına anlam taşımaz.
- Mozaik v2.1 kimliği korunur: bone/ink/UV/lime/coral token'ları, Archivo Black + Archivo, kalın 3px konturlar, büyük radius'lar, geometric kapaklar, Light + Dark tema. Yeni renk veya font eklenmedi.
- **İkon/logo:** Topluluk kimliği için harf işaretli 48px kare ikon (`.ccard-icon`) kullanılır. Alternatifler `icon-lime`, `icon-uv`, `icon-coral`, `icon-ink`; metin `--on-bright`/`--white` ile AA kontrastını korur. İkon dekoratiftir (`aria-hidden="true"`); erişilebilir ad başlıktan gelir.

## 2. Varyantlar

| Varyant | Sınıf | Kullanım | Yoğunluk / düzen |
| --- | --- | --- | --- |
| **Standard** | `.ccard` | Explore ana gridi (birincil) | Kapak 120px; ikon + ad + handle; rozetler; 3 satır açıklama; en fazla 3 konu + `+N`; meta; View community + Join |
| **Featured** | `.fcard` | Explore'da seyrek, editoryal öne çıkarma | Kapak 190px (mobil 160px), daha büyük display başlık, 4 satır açıklama; aynı içerik alanları ve iki aksiyon |
| **Compact** | `.compact-card` | İkincil alanlar, yan paneller, öneriler | Kapak yok; 40px ikon; ad + handle; 2 satır açıklama; en fazla 2 konu; tek "View community →" bağlantısı |

Kurallar:
- Compact **varsayılan grid kartı değildir**; canlı Explore gridinde kullanılmaz, yalnızca `community-cards.html` referansında gösterilir.
- Featured kartlar "Featured" metin rozeti taşır; popülerlik sıralaması olduğu ima edilmez. Explore'da "Editorial placement in this sample set — not a ranking" notu vardır.
- Aynı topluluk hem Featured hem Standard gridde tekrar gösterilmez; Explore'da Featured topluluklar gridden çıkarılır.
- Kartın tamamı bağlantı **değildir**; iç içe etkileşimli öğe yoktur. Aksiyonlar ayrı `a`/`button` öğeleridir.

## 3. İçerik hiyerarşisi (Standard)

1. **Kapak (opsiyonel):** özel geometrik kapak veya fallback. `role="img"` + `aria-label="Geometric cover for {name}"` / `"Geometric fallback cover for {name}"`. Dekoratif alt öğeler `aria-hidden`.
2. **Kimlik satırı:** 48px ikon + topluluk adı (`h3`) + `@handle` (mono, muted).
3. **Rozetler:** Community altıgeni + **Public**; örnek veri olduğunu belirten **Sample** çipi; Featured kartlarda ayrıca **Featured**.
4. **Kısa açıklama:** en fazla 3 satır (`-webkit-line-clamp: 3`); Featured'da 4. Boşsa "No description yet." (muted, italic).
5. **Konu etiketleri:** en fazla 3 etiket + `+N` (ör. `+2`, `aria-label="2 more topics"`). `+N` etkileşimli değildir. Etiketler `aria-label="Topics"` taşıyan `ul` içindedir.
6. **Meta:** üye sayısı yalnızca gerçek değilse açıkça örnek veri olarak işaretlenir (kartta **Sample** çipi + sayfa notu). Etkinlik özeti yalnızca güvenilir zaman damgası varsa gösterilir ("Active Dec 18" gibi); yoksa satır tamamen atlanır.
7. **Aksiyonlar:** **View community** (birincil, UV) + **Join** (ikincil, outline). Sıra sabittir; mobilde tam genişlik, alt alta.
8. **Kart notu:** Join/View için prototip açıklaması; `role="status" aria-live="polite"`, başlangıçta `hidden`.

### Eksik opsiyonel metadata davranışı
- Açıklama yoksa: "No description yet." + yeni topluluk notu ("New community — details are still being added.").
- Konu yoksa: etiket satırı hiç render edilmez.
- Üye sayısı yoksa: üye meta öğesi hiç render edilmez.
- Etkinlik yoksa: etkinlik meta öğesi hiç render edilmez.
- Kapak yoksa: fallback kapak aynı yüksekliği korur; kart yüksekliği ve aksiyon hizası bozulmaz.
- Kart `height: 100%` ve `.ccard-actions { margin-top: auto; }` ile gridde aksiyonlar alta hizalanır.

## 4. Kapak sistemi (görsel yok, bağımlılık yok)

- **Özel kapaklar:** `.cover-open-source`, `.cover-ai`, `.cover-design`, `.cover-devops`, `.cover-game` — UV/lime/coral/ink zemin + mozaik çizgi + Community altıgen motifi + döndürülmüş kare. Hepsi CSS ile üretilir; fotoğraf/harici görsel yoktur.
- **Fallback:** `.cover-fallback-1..4` — `--surface` zemin + `--mosaic-line` mozaik; aksan rengi (lime/UV/coral/ink) ve altıgen konumu bilinçli olarak değişir. Rastgele her render'da değişmez; veri kaydındaki varyant sabittir.
- Fallback'te diğer üç anlamsal sembol (baklava/daire/üçgen) kullanılmaz; yalnızca Community altıgeni ve nötr geometri vardır.
- Kapakların içinde metin yoktur; bu yüzden kapak üzeri metin kontrastı sorunu oluşmaz. Erişilebilir ad `role="img"` + `aria-label` ile verilir.

## 5. Etkileşim durumları

| Durum | Tasarım | Uygulama notu |
| --- | --- | --- |
| **Default** | 3px ink kontur, `--bone` zemin, düzenli iç boşluk | Standart grid |
| **Hover** | 2px yukarı kalkma + 6px UV ofset gölge (Featured 8px) | `.ccard:hover`, `.fcard:hover`; abartılı scale/animasyon yok |
| **Focus-visible** | 3px UV halka, 3px offset (footer/final CTA'da lime) | Klavye odağı; buton/link/select/input için global kural |
| **Pressed** | 1px aşağı ofset, gölge yok; primary UV-hover | `.btn:active`; basılı geri bildirim |
| **Joined** | Lime `✓ Joined` çipi (etkileşimli değil) | Yalnızca statik referans; canlı prototipte üyelik oluşturulmaz |
| **Pending** | `--surface` zemin, kesikli ink kontur "Pending" çipi | Yalnızca statik referans; başarı olarak sunulmaz |
| **Loading** | Kart geometrisini koruyan skeleton (kapak, ikon, başlık, etiket, meta, aksiyon) | `aria-busy="true"`, `aria-label="Loading community card"`; shimmer yok; statik referans |
| **Missing cover** | Aynı yükseklikte geometrik fallback | Düzen kaymaz |
| **Missing metadata** | Boş alanlar atlanır; açıklama yerine açık fallback metni | Kart yüksekliği gridde dengelenir |

### Prototip aksiyon dürüstlüğü
- **View community:**
  - `Open Source` örneği `community.html`'e gerçek bağlantı verir (prototipteki tek örnek detay sayfası).
  - Diğer kartlarda `View community` bir `button`'dır; tıklanınca kart içinde açık not gösterir: "Community detail is not part of Explore 2.2. Open Source is the only sample detail page." Sayfa değişmez, sahte detay açılmaz.
- **Join:**
  - Canlı Explore'da `Join` tıklanınca **durum değişmez**; kart içinde "Prototype only — no membership request was sent. Phase 2 will connect Join." notu çıkar. Böylece başarı/üyelik taklidi yapılmaz.
  - `Joined` ve `Pending` yalnızca `community-cards.html`'de "static reference" etiketiyle gösterilir.
- **Entity navigasyonu:** `Communities` aktif bağlantıdır (`aria-current="page"`). `Projects` ve `People` etkileşimsiz `span`'dir (`aria-disabled="true"`), "Soon" rozeti ve açıklama notu taşır; çalışıyormuş gibi görünmez.
- **Load more:** Gerçek istemci-taraflı davranıştır; örnek veri setinden sonraki 6 standard kartı gösterir. Kalan yoksa buton gizlenir; kalan sayısı not olarak yazılır.
- **Clear filters:** Arama, konu ve sıralamayı varsayılana döndürür; filtre yokken `disabled`'dır.
- **Search formu:** `role="search"`; canlı filtreleme input olayında (120ms debounce) çalışır; submit sonuç sayacına odaklanır ve sayacı duyurur.

## 6. Responsive davranış

| Genişlik | Standard grid | Featured grid | Toolbar | Aksiyonlar |
| --- | --- | --- | --- | --- |
| Desktop (>1100px) | 3 sütun | `auto-fit minmax(380px, 1fr)` (2 kart yan yana) | 4 kolon: arama + konu + sıralama + butonlar | Yatay, eşit esneyen |
| Tablet (701–1100px) | 2 sütun | Tek/iki sütun (kart sayısına göre) | 2 kolon; arama tam satır | Yatay |
| Mobil (≤700px, 390px hedef) | 1 sütun | 1 sütun; kapak 160px | 1 kolon; butonlar tam genişlik | Alt alta, tam genişlik |

- Tüm uzun adlar/handle'lar `overflow-wrap: anywhere` ile sarılır; grid kolonları `minmax(0, 1fr)` ile taşma yapmaz.
- Toolbar `min-width: 0` alanlar ve `flex-wrap` ile daralır; select'ler `width: 100%`.
- Dokunma hedefleri: butonlar ≥44px (toolbar butonları 48px), select/input ≥48px, entity tab ≥44px, bağlantılar ≥44px.
- `prefers-reduced-motion: reduce`: tüm geçişler kapanır, hover lift ve `:active` transform devre dışı kalır.

## 7. Erişilebilirlik (WCAG 2.2 AA hedefi)

- **Semantik yapı:** `main#main-content`, `header/nav`, `form[role="search"]`, `section[aria-labelledby]`, `article[aria-labelledby]`, `h1 → h2 → h3` hiyerarşisi. Kart başlığı `h3`, bağlantı adı `aria-label="View {name} community"` / `"Join {name} — prototype note"` ile benzersizdir.
- **Klavye:** Tüm etkileşimli öğeler doğal odak sırasında; görünür `:focus-visible`; Escape gerektiren modal yok. Load more sonrası ilk yeni kart başlığına odak taşınır; filtre submit'inde sonuç sayacına odaklanır.
- **Canlı bölgeler:** Sonuç sayacı `role="status" aria-live="polite"`; kart notları `role="status" aria-live="polite"`. Gizli içerik `[hidden]` ile tamamen kaldırılır.
- **İç içe etkileşim yok:** Kart `article`'dır; bağlantı/butonlar ayrı aksiyon satırındadır. Etiketler statiktir.
- **Renk dışı anlam:** Public rozeti altıgen + metin; durumlar metin + gerekiyorsa ✓ işareti; hata ! ikonu + metin; renk tek başına anlam taşımaz.
- **Kontrast:** Yeni yüzeyler için `tools/pairs.json`'a Light "Kart metni ink/surface" ve "Odak halkası UV/bone" çiftleri eklenir; tümü AA doğrulanır (bkz. `CONTRAST_REPORT.md`). Kırmızı/coral yalnızca büyük blok/ikon/çerçevede; küçük metin için `--muted`, `--ink`, `--white` kullanılır.
- **Dil:** Tüm arayüz metni İngilizce, `lang="en"`. `aria-label`'lar da İngilizcedir.
- **Hareket:** Skeleton animasyonu yok; hover lift 2px; `prefers-reduced-motion` tüm hareketi kapatır.
- **Duyuru sınırı:** Ekran okuyucu ile gerçek test yapılmadı; yukarıdakiler uygulanan kurallar ve statik/mantık doğrulamasıdır.

## 8. Explore 2.2 sayfa yapısı

1. **Page head:** kicker "Explore 2.2 · Communities · Sample data", H1 "Explore communities.", private topluluk açıklaması, entity nav (Communities / Projects Soon / People Soon).
2. **Toolbar:** Search (ad/handle/açıklama), Topic select (All topics + 32 örnek konu), Sort by (Popular / Newest / Recently active), Search butonu, Clear filters; altında canlı sonuç sayacı ve örnek veri notu.
3. **Featured communities:** en fazla 2 öne çıkan kart; filtreyle eşleşen yoksa bölüm gizlenir; "not a ranking" notu.
4. **All public communities:** Standard grid; filtre yalnızca Featured sonucu bırakırsa grid notu; hiç sonuç yoksa birinci sınıf boş durum; Load more + kalan sayısı; kart durumları referans bağlantısı.
5. **Footer** ve mevcut tema/mobil menü davranışı korunur.

**Public-only kural:** Explore yalnızca public toplulukları listeler. Private toplulukların yok olduğu ima edilmez; page head, "All public communities" açıklaması, boş durum ve erişim paneli private toplulukların üyelik/davetle görünür kaldığını açıkça söyler.

## 9. Doğrulama kontrol listesi ve sonuçları

- [x] HTML ayrıştırma, benzersiz ID, `lang="en"`, Türkçe karakter taraması (`explore.html`, `community-cards.html`, `explore.js`).
- [x] `explore.js` sözdizimi + bağımlılıksız Node DOM mock ile 52 mantık kontrolü (arama, handle/açıklama, konu, sıralama, Load more, boş durum, Join/View notları, odak).
- [x] `styles.css` yeni sınıf/kapsam denetimi; `[hidden]`, `visually-hidden`, dark token kullanımı.
- [x] Kontrast script'i (`node tools/contrast.mjs`) — yeni çiftlerle birlikte tüm çiftler AA.
- [ ] Gerçek tarayıcı ekran görüntüsü / görsel regresyon — ortamda headless browser yok (bkz. `EVALUATION.md` B-10). Light/Dark desktop ve 390px mobil görünüm `community-cards.html` ve `index.html` iframe'leriyle manuel incelenmelidir.

Manuel görsel inceleme için: `community-cards.html` (Standard tüm durumlar, Featured, Compact, empty/error/permission panelleri) ve `explore.html` (canlı arama/filtre/sıralama/load more/boş durum). Galeri `index.html` Light/Dark masaüstü + 390px iframe sağlar.

## 10. Bilinen sınırlar

- Tüm veriler örnek veridir; gerçek API/backend yoktur. "Popular" sıralaması örnek üye sayısına göre istemcide çalışır; gerçek popülerlik metriği değildir.
- Yalnızca `Open Source` için örnek detay sayfası (`community.html`) vardır; diğer View community aksiyonları açıkça prototip notu gösterir.
- Üyelik/Join gerçek değildir; `Joined`/`Pending` yalnızca statik referanstır.
- Projects/People keşfi, Community Detail, onboarding, Phase 3/4 özellikleri ve uygulama kabuğu navigasyonu bu iterasyonda uygulanmadı; yalnızca dokümante edildi.
- Gerçek ekran görüntüsü/otomatik erişilebilirlik tarayıcı testi yapılmadı.

## 11. Gelecek önerileri (uygulanmadı)

- **Explore genişlemesi:** Projects/People sekmeleri için aynı arama/filtre/sıralama çerçevesi; Figma-benzeri keşif ilkeleri (net kapsam, görsel önizleme, sahiplik/aktivite sinyalleri) referans alınabilir.
- **Community Detail (Phase 2):** başlık, Overview/Projects/Discussions/Members sekmeleri, public/private erişim davranışı; View community bağlantıları gerçek detaya gider.
- **Onboarding (Phase 2):** hedefler → ilgi alanları → önerilen topluluklar; öneriler bu kartlarla sunulabilir.
- **Social Experience (Phase 3):** gönderi türleri, akış filtreleri, bildirim merkezi, gelişmiş profiller.
- **Project Ecosystem (Phase 4):** proje detayı, kilometre taşları, gelişmiş görünümler; Explore proje keşfi.
- **Uygulama kabuğu:** kalıcı sol navigasyon/global arama yönü; bu prototipte header navigasyonu değiştirilmedi.

Referans ilkeler (şablon değil, ilham): Linear (net kapsam, klavye önceliği), GitHub (keşif + sahiplik sinyalleri), Discord (topluluk kimliği + davet/erişim netliği), Figma (görsel keşif + topluluk vitrini), Atlassian (ölçeklenebilir filtre/etiket dili).
