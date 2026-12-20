# WCAG 2.2 Kontrast Raporu — design-explorations

Eşikler (WCAG 2.2 AA): normal metin ≥ 4.5:1 · büyük metin/UI bileşeni ≥ 3:1.
Bu rapor `node design-explorations/tools/contrast.mjs` ile üretildi.

## Konsept A — Atölye (paper/ink/forge)

| Çift | Oran | AA normal (4.5) | AA büyük/UI (3.0) | Not |
| --- | --- | --- | --- | --- |
| Gövde metni: ink/paper (#1C1814/#F5EFE3) | 15.41:1 | ✅ | ✅ | Ana okuma kontrastı |
| Vurgu/link: forge/paper (#A83A16/#F5EFE3) | 5.59:1 | ✅ | ✅ | Linkler, etiketler, damga |
| Soluk metin: muted/paper (#5E564B/#F5EFE3) | 6.30:1 | ✅ | ✅ | İkincil metin |
| Ters blok: paper/ink (#F5EFE3/#1C1814) | 15.41:1 | ✅ | ✅ | Footer, ters bölümler |
| Koyu blok vurgusu: forge-bright/ink (#E8825A/#1C1814) | 6.53:1 | ✅ | ✅ | Ters bölümlerde vurgu (6.53:1) |
| Odak halkası: forge/paper (UI) (#A83A16/#F5EFE3) | 5.59:1 | ✅ | ✅ | focus-visible 3:1 |

## Konsept B — Sistem (ink-green/phosphor)

| Çift | Oran | AA normal (4.5) | AA büyük/UI (3.0) | Not |
| --- | --- | --- | --- | --- |
| Gövde metni: text/bg (#E7EDE8/#0C100E) | 16.13:1 | ✅ | ✅ | Ana okuma kontrastı |
| Fosfor etiket/link: phosphor/bg (#63E6A2/#0C100E) | 12.20:1 | ✅ | ✅ | Etiketler, linkler |
| Fosfor/surface (#63E6A2/#131916) | 11.35:1 | ✅ | ✅ | Kart/blok içi |
| Kehribar uyarı: amber/bg (#E9B949/#0C100E) | 10.49:1 | ✅ | ✅ | Uyarı durumları |
| Hata: danger/bg (#FF6B5E/#0C100E) | 6.86:1 | ✅ | ✅ | Hata mesajları |
| Soluk metin: muted/bg (#8FA098/#0C100E) | 6.98:1 | ✅ | ✅ | İkincil metin |
| Buton: bg-on-phosphor (#0C100E/#63E6A2) | 12.20:1 | ✅ | ✅ | Birincil buton metni |
| Odak halkası: phosphor/bg (UI) (#63E6A2/#0C100E) | 12.20:1 | ✅ | ✅ | focus-visible 3:1 |

## Konsept C — Mozaik (bone/UV/lime/coral)

| Çift | Oran | AA normal (4.5) | AA büyük/UI (3.0) | Not |
| --- | --- | --- | --- | --- |
| Gövde metni: ink/bone (#191623/#F6F1E7) | 15.80:1 | ✅ | ✅ | Ana okuma kontrastı |
| UV buton: white/UV (#FFFFFF/#5B2EC8) | 7.87:1 | ✅ | ✅ | Birincil buton |
| Lime blok: ink/lime (#191623/#C9F03B) | 13.56:1 | ✅ | ✅ | Rozet/sticker |
| Coral blok: ink/coral (#191623/#FF5747) | 5.68:1 | ✅ | ✅ | Rozet/vurgu |
| UV link: UV/bone (#5B2EC8/#F6F1E7) | 6.99:1 | ✅ | ✅ | Linkler |
| Ters footer: bone/ink (#F6F1E7/#191623) | 15.80:1 | ✅ | ✅ | Footer |
| Coral metin: coral-deep/bone (#C0392B/#F6F1E7) | 4.83:1 | ✅ | ✅ | Coral vurgu metni koyulaştırılarak AA'ya çekildi |
| Odak halkası: ink/bone (UI) (#191623/#F6F1E7) | 15.80:1 | ✅ | ✅ | focus-visible 3:1 |

## Konsept C v2 — Mozaik iterasyon 2

| Çift | Oran | AA normal (4.5) | AA büyük/UI (3.0) | Not |
| --- | --- | --- | --- | --- |
| Demo/meta metni: #55506a/bone (#55506a/#F6F1E7) | 6.80:1 | ✅ | ✅ | cat-count, demo-note, feed time |
| Demo/meta metni: #55506a/#EFE8D8 (#55506a/#EFE8D8) | 6.27:1 | ✅ | ✅ | _odd satır zemini |
| Placeholder: #6f6a7d/bone (#6f6a7d/#F6F1E7) | 4.62:1 | ✅ | ✅ | search input placeholder |

## Konsept C v2.1 — Light (yeni + hover/focus)

| Çift | Oran | AA normal (4.5) | AA büyük/UI (3.0) | Not |
| --- | --- | --- | --- | --- |
| Meta metin/surface: #55506a/#EFE8D8 (#55506a/#EFE8D8) | 6.27:1 | ✅ | ✅ | Light surface üzeri meta |
| Birincil buton hover: white/#4A22AB (#FFFFFF/#4A22AB) | 9.96:1 | ✅ | ✅ | btn-primary:hover |
| Lime buton hover: ink/#D7F75E (#191623/#D7F75E) | 14.70:1 | ✅ | ✅ | btn-lime:hover |
| Coral buton hover: ink/#FF6D5D (#191623/#FF6D5D) | 6.44:1 | ✅ | ✅ | btn-coral:hover |
| Link hover: #B3352A/bone (#B3352A/#F6F1E7) | 5.39:1 | ✅ | ✅ | a:hover, koyulaştırılmış coral-deep |
| Link hover/surface: #B3352A/#EFE8D8 (#B3352A/#EFE8D8) | 4.97:1 | ✅ | ✅ | surface üstü hover |
| Focus ring/surface: UV/#EFE8D8 (#5B2EC8/#EFE8D8) | 6.44:1 | ✅ | ✅ | surface üzeri focus (3:1) |
| Kart metni: ink/surface (#191623/#EFE8D8) | 14.58:1 | ✅ | ✅ | Explore 2.2 kart notu, etiket, boş durum, state panel |
| Focus ring/bone: UV/#F6F1E7 (#5B2EC8/#F6F1E7) | 6.99:1 | ✅ | ✅ | kart/buton odak halkası (3:1) |
| Footer focus ring: lime/#191623 (#C9F03B/#191623) | 13.56:1 | ✅ | ✅ | footer :focus-visible (3:1) |
| Mid CTA bağlantı: ink/lime (#191623/#C9F03B) | 13.56:1 | ✅ | ✅ | link-on-bright |

## Konsept C v2.1 — Dark

| Çift | Oran | AA normal (4.5) | AA büyük/UI (3.0) | Not |
| --- | --- | --- | --- | --- |
| Gövde metni: bone/#12101A (#F6F1E7/#12101A) | 16.73:1 | ✅ | ✅ | dark ana okuma |
| Surface metni: bone/#1C1928 (#F6F1E7/#1C1928) | 15.30:1 | ✅ | ✅ | dark kart/surface |
| Muted metin/bg: #BDB6CF/#12101A (#BDB6CF/#12101A) | 9.65:1 | ✅ | ✅ | ikincil metin |
| Muted metin/surface: #BDB6CF/#1C1928 (#BDB6CF/#1C1928) | 8.82:1 | ✅ | ✅ | surface üzeri meta |
| Link: #A98BFF/#12101A (#A98BFF/#12101A) | 7.02:1 | ✅ | ✅ | dark linkler |
| Link/surface: #A98BFF/#1C1928 (#A98BFF/#1C1928) | 6.42:1 | ✅ | ✅ | surface üstü link/etiket |
| Link hover: #FF9E8F/#12101A (#FF9E8F/#12101A) | 9.45:1 | ✅ | ✅ | coral-deep dark |
| Link hover/surface: #FF9E8F/#1C1928 (#FF9E8F/#1C1928) | 8.65:1 | ✅ | ✅ | surface üstü hover |
| Birincil buton: #191623/#A98BFF (#191623/#A98BFF) | 6.63:1 | ✅ | ✅ | UV blok üzeri içerik |
| Birincil buton hover: #191623/#B9A2FF (#191623/#B9A2FF) | 8.20:1 | ✅ | ✅ | btn-primary:hover |
| Lime buton hover: #191623/#D7F75E (#191623/#D7F75E) | 14.70:1 | ✅ | ✅ | btn-lime:hover |
| Coral blok: #191623/#FF6B5A (#191623/#FF6B5A) | 6.36:1 | ✅ | ✅ | coral zemin + ink |
| Lime blok: #191623/#C9F03B (#191623/#C9F03B) | 13.56:1 | ✅ | ✅ | Explore 2.2 Featured/Joined/btn-lime |
| Coral hover: #191623/#FF8877 (#191623/#FF8877) | 7.66:1 | ✅ | ✅ | btn-coral:hover |
| Placeholder: #A9A2BC/#12101A (#A9A2BC/#12101A) | 7.70:1 | ✅ | ✅ | search placeholder |
| Footer: #F6F1E7/#07060D (#F6F1E7/#07060D) | 17.92:1 | ✅ | ✅ | footer + info strip |
| Footer focus ring: lime/#07060D (#C9F03B/#07060D) | 15.38:1 | ✅ | ✅ | footer :focus-visible (3:1) |
| Focus ring/bg: #A98BFF/#12101A (#A98BFF/#12101A) | 7.02:1 | ✅ | ✅ | focus-visible (3:1) |
| Focus ring/surface: #A98BFF/#1C1928 (#A98BFF/#1C1928) | 6.42:1 | ✅ | ✅ | surface üstü focus (3:1) |

**Sonuç: Tüm çiftler kullanımlarının gerektirdiği AA eşiğini karşılıyor.**
