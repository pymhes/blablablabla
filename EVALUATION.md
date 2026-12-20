# Konsept Karşılaştırması — Makenai görsel yön

Üç prototip de aynı 4 ekranı (Landing, Explore, Community, Profile), aynı gerçek içerikleri (en.json + seed.sql), aynı erişilebilirlik altyapısını (skip link, focus-visible, klavyeli mobil menü, reduced-motion) ve doğrulanmış AA kontrastını paylaşır. Fark, tamamen **kompozisyon, tipografi, grafik dil ve karakter**dedir.

## Hızlı karşılaştırma

| Boyut | A — Atölye | B — Sistem | C — Mozaik |
| --- | --- | --- | --- |
| İlk izlenim | Sıcak, olgun, editoryal | Keskin, mühendis, veri-odorluk | Enerjik, cesur, pop |
| Kompozisyon | Asimetrik editoryal; kılcal kurallar, ledger satırları, tek sütun okuma akışı | Veri grid'i; terminal penceresi, hücre hücre hücre, satır satır | Sticker yığını; döndürülmüş bloklar, 4'lü renk döngüsü, statik bilgi bandı (v2.1) |
| Tipografi | Fraunces 900 serif + sistem sans (ikili kontrast) | Space Grotesk + IBM Plex Mono (tamamen mono) | Archivo Black + Archivo (tek aile, ağır display) |
| Renk stratejisi | tek vurgu (forge turuncusu), kâğıt zemin | tek fosfor + kehribar/kırmızı durum renkleri, koyu zemin | üç canlı renk (UV/lime/coral) + kemik zemin |
| Köşe dili | ~keskin (2px) | tamamen keskin (0) | yuvarlak/pill (24–999px) |
| Hareket | neredeyse yok (hover ofset) | yok (hover renk/grid) | çok az (hover shadow; ticker v2.1'de kaldırıldı) |
| Dark mode | karanlık konsept B'nin zaten karşılığı; A'da ters bandlarla doygunluk | tema zaten koyu — aydınlık varyant istemez | v2.1: tam Light + Dark token seti, header toggle, kalıcı tercih |
| Erişilebilirlik | tüm çiftler AA ✅ (en kritik çift 4.83:1) | tüm çiftler AA ✅ (en yüksek marj: 6.86:1) | tüm çiftler AA ✅ Light + Dark (güncel 55 çift; en dar normal 4.62:1 placeholder) |
| Risk | "nostaljik/kırsal" okunması; genç kitlede mesafe hissi | soğukluk; tek mono yüzünde uzun metin yorgunluğu; AI-site klişelerinden uzak durmak için disiplin şart | az renkli bir alanda gürültülü kalması; her yeni ekran aynı yüksek enerjiyi taşımalı |
| Makenai'a uygunluk | "Zanaat + sabır" anlatısına güçlü; "asla vazgeçme" temasına oturur | açık kaynak geliştirici kitlesine doğrudan hitap; teknik güvenilirlik | topluluk büyümesi ve viral görünürlük için en güçlü karakter |

## Konsept bazında güçlü/zayıf

### A — Atölye
- **Güçlü:** Zor taklit edilemeyen edebi karakter; uzun vadeli marka olgunluğu; tek vurgu disiplini kararları kolaylaştırır.
- **Zayıf:** Explore/Community gibi yoğun ekranlarda kılcal kural düzeni kalabalıklaşabilir; mobilde serif display çok büyürse kırılganlaşır.
- **Seçilirse dikkat:** Dark mode için ayrı bir palet gerekir (forge-bright hazırım); damga/sticker motifleri azaltılırsa kimlik sönümlenir.

### B — Sistem
- **Güçlü:** Hedef kitle (geliştirici) için en doğal dil; terminal metaforu ürünü anlatır ("sistem inşa ediyoruz"); tek tema kararı dark-mode tartışmasını bitirir.
- **Zayıf:** Mono-only tipografi pazarlama sayfasında yorucu olabilir; grid disiplini bozulursa "hackathonic" değil "bakımsız" görünür.
- **Seçilirse dikkat:** Landing'de mono yoğunluğu bilinçli azaltılabilir (display boyutla konuşur); amber/danger yalnızca durum rengi olarak kalmalı.

### C — Mozaik
- **Güçlü:** En yüksek duygusal enerji; topluluk üyeliği hissi ve paylaşılabilirlik en güçlü burada; renk blokları kategori haritasını sezgisel yapar (her kategori kendi rengini alır).
- **Zayıf:** Üç canlı rengin together'ı risklidir — her yeni ekran/özellik aynı cesareti gerektirir; sticker rotasyonları production'da ölçülü kullanılmalı.
- **Seçilirse dikkat:** coral asla küçük metin olarak kullanılmaz (coral-deep kuralı sabit); sürekli ticker v2.1'de statik bilgi bandına dönüştürüldü — tekrar animasyonlu hale getirilmemeli.

## Karar için üç soru

1. **Marka 3 yıl sonra ne hissettirmek istiyor?** Olgun otorite → A · teknik güvenilirlik → B · canlı topluluk → C
2. **Karanlık tema stratejisi:** B'yi seçmek "tema" sorusunu bitirir; A/C seçilirse aydınlık-öncelikli kalınır (A'nın ters bandı bunu dengeler).
3. **Explore ekranının yoğunluğu:** 11 kategori kartı A'da defter gibi sakin, B'de grid gibi veri, C'de blok gibi renkli — hangisi ürünün gelecekteki büyümesine daha uygun?

## Öneri (insan kararı bekler)

- Üçü de AA geçerli ve production'a taşınabilir durumda. **Aday olarak en ayırt edici eşleşme:** Makenai'ın erken aşama + topluluk odağı için C'nin enerjisi, ancak uzun ömür için A'nın disiplini.
- Hibrit senaryo da geçerlidir: örn. **A'nın tipografik disiplini + C'nin renk cesareti**. Bu, seçilen yönün prototipler arasında birleştirmesiyle mümkün — production'a yalnızca onaylanan yön taşınır.

**Sonriki adım insanda:** bir konsept (veya hibrit yön) seçilmeden `apps/web/` dokunulmadı, push yapılmadı.
---

## Mozaik v2.1 — İterasyon 3 güncellemesi

Kapsam: yalnızca `design-explorations/concept-c-mozaik/` (+ `tools/`, galeri, `DESIGN-SYSTEM.md`, bu dosya). `apps/web/` değişmedi; yeni bağımlılık eklenmedi; commit/push yok. Konsept seçimi hâlâ insanda: **C — Mozaik favori aday**, production yönü onaylanmadı; v2.1 bir yön değişikliği değil, v2'nin iyileştirme iterasyonudur.

### Değişiklikler

1. **Dil:** Tüm Mozaik HTML sayfaları İngilizce ve `lang="en"` (güncel sayfalar, güncellenmiş `*-v2.html`/`brand-v2.html`, korunan `*-v1.html` ve galeri `index.html`). Dokümanlar Türkçe. `*-v2.html` ve `brand-v2.html` v2.0 dosya adlarını koruyarak v2.1 içeriğiyle güncellendi. `*-v1.html` korunan alternatif olarak İngilizce metin, `styles.css`, `theme.js` ve tema toggle'ı ile güncellendi; `explore-v1.html` yalnız public toplulukların listelendiğini doğru anlatır. Eski CSS `styles-v2.css` referanssız arşiv kopyası olarak durur.
2. **Tema sistemi:** Açık tema + tam Dark Mode token seti (`[data-theme="dark"]`); kemik/ink/UV/lime/coral kimliği korunur. Header içinde her genişlikte görünür, ≥44×44px Light/Dark toggle'ı (`aria-label`, `data-theme-label`). `theme.js` `<head>`'de FOUC önleyici çalışır; öncelik `?theme=` önizleme > `localStorage["makenai-theme"]` > sistem teması > light. Tercih sayfalar arası korunur. 180ms yumuşak geçiş; `prefers-reduced-motion`'da tüm hareket kapanır. Tüm sayfalarda `<meta name="color-scheme" content="light dark">`.
3. **Create Account dönüşümü:** Header'da belirgin `Create account`; hero'da ana açıklamanın hemen altında `Create account` (primary) + `Discover communities` (ikincil); ürün demosu sonrası lime orta CTA; sayfa sonunda güçlü koyu final CTA. Mobil menüde de `Create account` vardır; toggle mobilde header'da kalır.
4. **Mesaj ve roadmap:** Hero başlığı `FIND YOUR PEOPLE. BUILD WHAT MATTERS.` ve kompozisyon/sembol kümesi korunur. Makenai; topluluklar (public **ve** private), sosyal etkileşim, fikirler ve projeler ekosistemi olarak anlatılır. Explore yalnız **public** toplulukları listelediğini, private toplulukların yalnız üyelere göründüğünü açıkça söyler. Roadmap `docs/DEVELOPMENT_ROADMAP.md` ile hizalandı: Phase 1 Foundation **✓ Complete**, Phase 2 Community Core **→ Up next**, Phase 3–5 **○ Planned**. Phase 1 devam ediyor gibi gösterilmez; blockchain/token ana ürün mesajlarından tamamen çıkarıldı.
5. **Marka sistemi:** 4 sembol (Projects=UV baklava, People=lime daire, Ideas=coral üçgen, Community=ink altıgen) sabit anlamlı ve tüm sayfalarda tutarlı. Landing'de 4 yetenek kartı = 4 sembol; Explore'daki tüm kategori satırları Community (altıgen) kullanır (rastgele idea/project/people dağılımı kaldırıldı). `brand.html` İngilizce; L0 mevcut logo korunur; **L2 Zigzag M önerilen aday** kalmaya devam eder ve karar öncesi 16px favicon, 24px header mark ve tek renk değerlendirme hücreleri eklenir.
6. **Sadeleştirme:** Yoğun `.cat-list` ve `.feed` listelerinde satır başına 3px kontur yerine 1px `var(--line)` ayraçları; `.feed` tek çerçeveli grup. Önemli kartlar (p-card, feat-card, cap-tile, eval-cell, roadmap-row, butonlar) kalın 3px konturu korur. Sürekli ticker kaldırıldı → animasyonsuz statik bilgi bandı (`.info-strip`).
7. **Erişilebilirlik:** Light ve Dark için ayrı kontrast grupları; primary buton hover (`white/#4A22AB` 9.96; `#191623/#B9A2FF` 8.20) ve focus halkası kontrastları korunur; `:focus-visible` görünür; ≥44×44px hedefler; durumlar renk + sembol + metin (✓ / → / ○).
8. **Galeri:** `index.html` İngilizce; A — Atelier, B — System ve C — Mozaik adlarıyla üç konsept. C bölümü v2.1 güncel sayfalarını, güncellenmiş v2 dosyalarını, korunan v1 alternatifini ve Light/Dark iframe karşılaştırmasını (`?theme=light|dark` önizleme kancası) sunar.

### Doğrulama

- **Kontrast (v2.1 iterasyonu):** `node design-explorations/tools/contrast.mjs` → o tarihte **52 çift, 0 hata, exit 0**; `CONTRAST_REPORT.md` yeniden üretildi. Gruplar: A (6), B (8), C v1 (8), C v2 (3), C v2.1 Light (9), C v2.1 Dark (18). En dar normal metin çifti placeholder `#6F6A7D`/bone 4.62:1; v2.1 Light grubunun en düşüğü coral-deep/surface 4.97:1; Dark grubunun en düşüğü coral blok 6.36:1. Explore 2.2 ile 3 çift eklendi; güncel rapor 55 çift (aşağıda).
- **Tema mantığı:** `theme.js` DOM taklidiyle test edildi: sistem dark/light, kayıtlı tercih önceliği, `?theme=` önizleme önceliği, toggle'ın `localStorage`'a yazması ve etiket/aria-label güncellemesi doğru.
- **Yapısal kontroller:** Tüm HTML sayfaları geçerli ayrıştırma ve `lang="en"`; C'nin 14 sayfasında (`*.html`, `*-v2.html`, `*-v1.html`) `theme.js`, tema toggle'ı, `meta color-scheme`, skip-link ve mobil menü var; tüm iç bağlantı ve çapalar çözülür; görünür metinlerde Türkçe karakter/kelime yok; tüm sayfalar HTTP 200.
- **CSS denetimi:** `feat-lime` hover'ında koyu tema metin kontrastı, mobil menüdeki `btn-primary` metni ve `prefers-reduced-motion` altında hover transform'ları düzeltildi; hard-coded renkler token'larla eziliyor.

### Ertelenen / kapsam dışı backlog (işlevsel hatalar)

v2.1 kapsamı görsel kimlik prototipidir; aşağıdaki işlevsel eksikler bilinçli olarak kapsam dışı bırakıldı ve ayrı backlog olarak kaydedildi (production'a taşınmadan önce ele alınmalı):

| ID | Öğe | Nerede | Not / hedef faz |
| --- | --- | --- | --- |
| B-01 | Placeholder `href="#"` bağlantılar (header Sign in/Create account; Profile Follow/View, Community üye listesi vb.) | Header (tüm sayfalar), community.html, profile.html, arşiv sayfaları | Explore 2.2 kart aksiyonları artık tanımlı: Open Source → `community.html`, diğer View → açık prototip notu, Join → açık "no request sent" notu. Header auth bağlantıları kapsam dışı; gerçek auth/membership rotaları Phase 1 auth + Phase 2 communities + Phase 3/4 içerik |
| B-02 | Çalışmayan demo butonları/formu | community.html, profile.html, landing.html, arşiv sayfaları | Explore 2.2'de arama/filtre/sıralama/Load more istemcide örnek veri üzerinde çalışır; Join/View dürüst not gösterir. Diğer sayfalardaki Follow/Join görsel durumları Phase 2–3'te bağlanacak |
| B-03 | Backend / oturum yok; sayfalar statik HTML (Explore 2.2 filtreleri istemci-taraflı örnek veri) | Tümü | Prototip sınırı; `apps/web` entegrasyonu onaylı yönle yapılacak |
| B-04 | Örnek veriler sabit: üye/proje/topluluk sayıları, feed olayları, kullanıcılar, Explore 2.2 toplulukları | landing, explore, community, profile, community-cards | "Sample" / "Sample data" etiketleriyle işaretli; gerçek veriler Phase 2–4 |
| B-05 | L2 Zigzag M için sadeleştirilmiş 16px favicon varyantı üretilmedi | brand.html | Logo kararı öncesi tasarım backlog'u; L2 hâlâ aday |
| B-06 | `?theme=light|dark` yalnızca galeri önizleme kancası; tercihi kaydetmez | theme.js, index.html | Prototip yardımcıdır; normal kullanımda `localStorage` + sistem tercihi çalışır |
| B-07 | GitHub bağlantısı (`github.com/pymhes/makenai`) ve örnek dış linkler (`example.com`) | header, profile.html | Production öncesi gerçek URL'ler doğrulanmalı |
| B-08 | Item sayfaları tek örnek (`Open Source`, `@ayse`); gerçek dinamik rota yok | community.html, profile.html | Phase 2 (community pages) / P1-06 profile rotaları |
| B-09 | Tema tercihi yalnız cihazda (`localStorage`); hesaplar arası senkron yok | theme.js | Bilinçli prototip davranışı; hesap tercihi production'da ayrı karar |
| B-10 | Gerçek ekran görüntüsü üretilemedi (ortamda headless browser yok) | Doğrulama süreci | Galeri iframe'leri + kontrast script'i + manuel tarayıcı incelemesiyle doğrulanacak |
| B-11 | Klasördeki kullanıcı arşivleri (`brand.zip`, `brand (2).zip`, `brand (3).zip`, `profile-v1.zip`) dokunulmadan bırakıldı | concept-c-mozaik/ | Kullanıcı dosyaları; silinmedi/değiştirilmedi |
| B-12 | Explore 2.2 arama/filtre/sıralama/Load more yalnız istemci-taraflı örnek veri üzerinde; gerçek API/arama indeksi yok | explore.html, explore.js | Phase 2/4 backend + Explore & search entegrasyonu |
| B-13 | Yalnız `Open Source` için örnek detay sayfası var; diğer View community aksiyonları açık prototip notu gösterir | explore.html, community.html | Full Community Detail Phase 2 (header + Overview/Projects/Discussions/Members sekmeleri) |
| B-14 | "Popular" sıralaması örnek üye sayısına göre; gerçek popülerlik/aktivite metriği ve güvenilir zaman damgası yok | explore.js | Gerçek metrikler Phase 2–4; veri yoksa etkinlik özeti gösterilmez |
| B-15 | Compact kart canlı Explore gridinde kullanılmaz; yalnız `community-cards.html` referansındadır (secondary alan kuralı) | community-cards.html | Yan panel/öneri alanları geldiğinde (Phase 2 onboarding / Phase 3) kullanılacak |
| B-16 | Explore `Joined`/`Pending` durumları yalnız statik referans; canlı Join başarı/üyelik taklidi yapmaz | community-cards.html, explore.html | Gerçek üyelik akışı Phase 2 |
| B-17 | `explore.js` DOM mock ile doğrulandı; gerçek tarayıcı/ekran okuyucu testi yapılmadı | Doğrulama süreci | B-10 ile birlikte manuel tarayıcı + ekran okuyucu kontrolü |

---

## Explore 2.2 — Communities keşfi (v2.1 üzerine iterasyon)

Kapsam: yalnızca `design-explorations/concept-c-mozaik/` (+ `tools/`, galeri, `DESIGN-SYSTEM.md`, `EVALUATION.md`). `apps/web/**`, production kodu, Supabase/backend, auth/üyelik işlemleri, navigation redesign, full Community Detail, onboarding ve Phase 3/4 özellikleri değiştirilmedi; yeni bağımlılık eklenmedi; commit/push/deploy yapılmadı. Mozaik v2.1 token'ları, tipografisi, sembolleri, L0–L3 logo arşivi ve Light/Dark sistemi korundu.

### Tasarım kararları

1. **Keşif akışı:** Page head (public-only açıklaması + entity nav) → toolbar (Search, Topic, Sort by, Search, Clear filters, canlı sonuç sayacı, sample notu) → Featured communities → All public communities (3/2/1 grid) → Load more → boş durum. Entity nav'da yalnız Communities aktif; Projects/People `aria-disabled` + "Soon" ile dürüstçe hazırlanmıştır.
2. **Dürüst prototip etkileşimi:** 12 toplulukluk örnek veri kümesi üzerinde arama (ad/handle/açıklama), konu filtresi (32 konu), sıralama (Popular / Newest / Recently active), Load more (6 + 6) ve temizleme gerçekten tarayıcıda çalışır. Tüm veriler "Sample" çipi ve sayfa notuyla işaretlidir; backend yoktur. Join tıklanınca üyelik oluşmaz, kart içinde "no membership request was sent" notu çıkar. View community yalnız Open Source için `community.html`'e gider; diğerlerinde açık "detail not part of Explore 2.2" notu gösterir. `Joined`/`Pending` yalnız statik referans sayfasındadır.
3. **Kart sistemi:** Standard (`ccard`, ana grid), Featured (`fcard`, seyrek editoryal, "not a ranking"), Compact (`compact-card`, secondary alanlar için referans; gridde kullanılmaz). Kartın tamamı bağlantı değildir; aksiyonlar ayrıdır, iç içe etkileşim yoktur. Community altıgeni birincil semboldür; Public rozeti altıgen + metindir; rastgele sembol dağıtımı yoktur.
4. **İçerik ve eksik metadata:** Standard kartta kapak (opsiyonel/custom/fallback), ikon, ad, handle, Public + Sample, 3 satır açıklama, en fazla 3 konu + `+N`, örnek üye sayısı, etkinlik (güvenilir zaman damgası varsa), View community + Join. Eksik açıklama/topic/üye/etkinlik satırları zarifçe atlanır; açıklama yoksa "No description yet." + yeni topluluk notu; kapak yoksa aynı yükseklikte geometrik fallback.
5. **Görsel dil:** Yeni token/font yok. Kapaklar CSS geometrik kompozisyon (Community altıgeni + mozaik/kare); fallback varyantı sabit, rastgele değil. Toolbar `--surface` panel + 3px kontur; kartlar 28–32px radius, 3px kontur, hover'da 2px lift + UV ofset gölge. Yeni durumlar: default, hover, focus-visible, pressed (1px), joined/pending (statik), loading skeleton (shimmersız), eksik kapak, eksik metadata, boş/error/permission panelleri.
6. **Responsive:** Standard grid desktop 3 → tablet (≤1100px) 2 → mobil (≤700px) 1 sütun; toolbar 4 → 2 → 1 kolon; Featured `auto-fit minmax(380px,1fr)`; aksiyonlar mobilde tam genişlik alt alta; `overflow-wrap:anywhere`, `minmax(0,1fr)`, tam genişlik select/input; 390px için yatay taşma önleyici kurallar. `prefers-reduced-motion` tüm hareketi kapatır.
7. **Erişilebilirlik:** Semantik `search` formu, `aria-label`'lı select/input, `aria-current="page"`, `aria-disabled` + "Soon", `article`/`aria-labelledby`, `role="img"` + `aria-label` kapaklar, dekoratif SVG `aria-hidden`, benzersiz aksiyon adları ("View Open Source community", "Join … — prototype note"), `role="status" aria-live="polite"` sonuç sayacı ve kart notları, görünür `:focus-visible`, 44–48px hedefler, Load more sonrası yeni karta odak, submit'te sonuca odak. Renk tek başına anlam taşımaz.
8. **Referans ilkeler (şablon değil):** Linear'dan net kapsam/klavye önceliği, GitHub'dan sahiplik/aktivite sinyalleri, Discord'dan topluluk kimliği ve davet/erişim netliği, Figma'dan görsel keşif/vitrin düzeni, Atlassian'dan ölçeklenebilir etiket/filtre dili. Bunlar kopyalanmadı; Mozaik kimliği içinde ilke olarak uygulandı.

### Uygulanan vs. gelecek önerileri

**Bu iterasyonda uygulanan:** Explore Communities sayfası; arama/filtre/sıralama/load more/boş durum; Featured + Standard kartlar; Compact kart referansı; kart durumları referans sayfası (`community-cards.html`); `COMMUNITY-CARD-SPEC.md`; `DESIGN-SYSTEM.md` güncellemesi; kontrast çiftleri (55 çift); galeri bağlantıları; `explore-v2.1.html` arşivi.

**Yalnızca dokümante edilen / gelecek (uygulanmadı):**
- Explore'un Projects/People keşfine genişlemesi (Figma-benzeri görsel keşif ilkeleri; ayrı veri türleri ve filtreler).
- Phase 2 Community Detail IA: başlık, Overview / Projects / Discussions / Members sekmeleri, public/private erişim davranışı.
- Phase 2 ilk kullanım onboarding'i: hedefler → ilgi alanları → önerilen topluluklar (Compact/Standard kartlarla).
- Phase 3 Social Experience: gönderi türleri, akış filtreleri, bildirim merkezi, gelişmiş profiller.
- Phase 4 Project Ecosystem: proje detayı, kilometre taşları, gelişmiş görünümler.
- Daha geniş uygulama kabuğu navigasyon yönü (kalıcı global navigasyon/arama); bu prototipte header değiştirilmedi.

### Doğrulama

- **Kontrast:** `node design-explorations/tools/contrast.mjs` → **55 çift, 0 hata, exit 0**; `CONTRAST_REPORT.md` yeniden üretildi. Yeni çiftler: Light `#191623/#EFE8D8` 14.58:1, Light odak `#5B2EC8/#F6F1E7` 6.99:1, Dark lime blok `#191623/#C9F03B` 13.56:1. En dar çift hâlâ placeholder 4.62:1 (AA).
- **JS mantığı:** `node --check explore.js` geçti. Bağımlılıksız Node DOM mock ile 52/52 kontrol: ilk render (8/12; 2 featured + 6 standard), ad/handle/açıklama araması, 32 konu seçeneği ve alfabetik sıra, üç sıralama, Featured-only sonuçta grid notu, boş durum ve temizleme, Load more (12/12, 10 standard), eksik metadata kartı, Join/View dürüst notları, submit odağı.
- **Yapısal:** `explore.html` ve `community-cards.html` HTML ayrıştırma hatasız, 0 kapanmamış etiket, 0 yinelenen ID, 0 Türkçe karakter, `lang="en"`; `explore.js` 0 Türkçe karakter. Yeni dosyalarda ölü `href="#"` yok (header auth bağlantıları hariç, B-01). Tüm `design-explorations/` (25 HTML) ayrıştırma, bağlantı/çapa ve ID taramasından geçti; tek not, kapsam dışı A/B sayfalarında `meta color-scheme` bulunmaması. Tüm HTML/JS/CSS dosyaları yerel sunucuda HTTP 200.
- **CSS:** Süslü parantez dengesi 613/613; `[hidden]` güvenlik kuralı, `.visually-hidden`, tüm yeni `var(--*)` referansları tanımlı token'lara çözülüyor; 390px `minmax(0,1fr)`/tam genişlik kuralları; reduced-motion kapsamı genişletildi.
- **Galeri:** `index.html` C bölümü Explore 2.2 ve card reference bağlantılarını, Light/Dark desktop + 390px iframe'lerini gösterir; `explore-v2.1.html` arşiv bağlantısı korunur.
- **Sınırlama:** Headless browser/ekran görüntüsü aracı yok (B-10); gerçek görsel ve ekran okuyucu testi yapılmadı; responsive/overflow kuralları kod incelemesiyle doğrulandı, gerçek viewport render'ı ile değil. Manuel görsel kontrol `community-cards.html` (tüm varyant/durumlar) ve `explore.html` (canlı akış) üzerinden Light/Dark desktop + 390px'te yapılmalıdır.
