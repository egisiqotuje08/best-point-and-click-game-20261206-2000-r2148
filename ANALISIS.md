# ANALISIS — best-point-and-click-game-20261206-2000 (lane pc-r16, run 20261207-2148)

Kompetisi: juara 1 $20, total paid $100, paid 50 (20/11/7/5/3/2×9/1×36). Deadline 8 Des 03:00 WIB. Field 17.617 subs (boards-2148.json, 22:28 WIB). Papan blind: rank 1 live tidak tampil; target terukur = mengalahkan incumbent final Museum 01a24e78-ac99-7052-ac19-900ca7df239c (gate r0748: prejudge 9,9, BT 0,80) + refs papan atas asli adnyana/loanena/tukiman. Kandidat r16 hanya menggantikan Museum bila gate lolos terukur. Gate wajib tuntas sebelum 01:30 WIB 8 Des.

## 17.1 Brief juri persis (competition.yaml + RULES.txt kit)

Juri: z-ai/glm-5.3-flash (superbot, reasoning effort high). Juri melihat dossier-view ≤1.536 token: (1) sheet screenshot JPEG (cover ≤768×480 besar di atas, sisanya kecil di bawah), (2) outline source (path+size+deklarasi pertama tiap file). Pairwise A/B dua order, margin 1–5. Final: top-200 dev seats + entry unrated masuk tanpa seat; 3 Swiss rounds + playoff top-40; Bradley-Terry win rate; exact tie → playoff H2H → receipt lebih awal. Deliverables: repo publik, main.ts Node, vendor/makefun-game.ts utuh, game/ statis offline, 3–4 screenshot render asli 1280×720 ≤262144 byte, LICENSE OSI.

Kriteria berurutan, terpenting dulu (persis kit):
1. A complete point and click game, shown in screenshots of the game itself: a painted scene with a character, three hotspots that look usable, a dialogue line, and an inventory strip with two objects in it. An entry that is not a playable game loses to one that is.
2. Fun and depth: puzzles solved from the story rather than by combining everything with everything, an NPC who remembers what you did, and a scene worth re-reading.
3. Feel and polish: walking and using that answer at once, a cursor that says what answers back, and pacing that never leaves you waiting.
4. Look and originality: backgrounds drawn with a clear focal point, characters who read by silhouette, and an art voice of its own. An entry copying an existing commercial game's names, characters, art, music or levels loses to an original one.
5. Structure: the outline shows the game's own source split into files with one clear job each, named for what they do.
"The first criterion on which the two entries differ decides, unless a later one differs by much more."

## 17.2 Requirement mapping (kriteria → perilaku entry → bukti)

- c1: cover = painted harbor + Nori besar + tepat 3 verb pill terbaca + dialog Bram ber-badge + inventory 2 objek berlabel. Bukti: legibility 768px + 320px, render asli Chromium.
- c2: dua deduction chain dari cerita; RUTE fish vs button MENGUBAH scene tengah secara terlihat (objek+puzzle lamp room berbeda per rute, dialog Bram berbeda, callback lingkungan ending per rute); 2 deduksi opsional visual (tide-sparkle channel, constellation-paw reef X); Bram bereaksi ke aksi antara (logbook, bucket, telescope). Bukti: test-chain kedua rute + sheet menunjukkan perbedaan rute.
- c3: click walk-to + verb firing di arrival frame, cursor chip verb, ripple + paw trail + dotted path, typewriter cepat, switch scene instan. Bukti: shot arrival live.
- c4: focal tunggal konstelasi kucing sentral + beam siluet kucing; painterly depth (gradien berlapis, wood-grain, stone speckle, light pools, moon-glitter); karakter +18% di cover; notes panel ringkas 3 baris. Bukti: prejudge vision sheet asli.
- c5: file source satu job per file, nama fungsi sesuai tugas. Bukti: outline dossier.

## 17.3 Skills & tools

Skill: makefun-win-brief, standar_submit_kompetisi. Tools: kit CLI makefun.mjs (init/check), Node main.ts dossier, headless Chromium (playwright chromium-1255) screenshot render asli, PIL sheet/cover768/thumb, VPS 9Router :20127 (GPT vision prejudge, GLM duel teks) via ssh. Data: ANALISIS + dossier r15 (spesifikasi desain, dibaca teks), GATE r14, boards-2148.json. Kode r16 ditulis fresh di sesi ini; file r15 tidak dieksekusi/disalin (execution-risk check).

## 17.4 Kandidat (8, skor 1–5 per kriteria juri) + saring

| # | Kandidat | c1 | c2 | c3 | c4 | c5 | Total | Catatan |
|---|---|---|---|---|---|---|---|---|
| K1 | Lighthouse Cat r16: rute fish/button bercabang terlihat di lamp room + 2 deduksi opsional visual + painterly penuh + karakter besar | 5 | 5 | 5 | 5 | 5 | 25 | Menutup gap c2+c4 r15 verbatim |
| K2 | r15 iter7 persis | 5 | 4 | 5 | 4 | 5 | 23 | Gate r15 gagal 9,6 — rute konvergen, flat vector |
| K3 | r16 tanpa deduksi opsional (hanya cabang rute) | 5 | 5 | 5 | 5 | 5 | 25 | Kuat, tapi c2 "scene worth re-reading" lebih tipis dari K1 |
| K4 | r16 + minigame chart drag manual | 5 | 5 | 4 | 5 | 4 | 23 | Feel berisiko di frame diam |
| K5 | Museum varian baru | 5 | 5 | 4 | 4 | 5 | 23 | Harus mengalahkan incumbent dirinya sendiri |
| K6 | Night train courier | 4 | 4 | 4 | 4 | 4 | 20 | Focal lemah di 768px |
| K7 | Sunken observatory | 4 | 4 | 3 | 5 | 4 | 20 | Walking di air sulit dibuktikan |
| K8 | r16 painterly saja, rute tetap konvergen | 5 | 4 | 5 | 5 | 5 | 24 | Mengulang kelemahan c2 r15 |

Saring 3: K1 (25), K3 (25), K8 (24). Poles: K1 menang — satu-satunya yang menutup c2 (cabang rute terlihat + deduksi opsional + reaksi Bram antara) DAN c4 (painterly + karakter besar + notes ringkas) sekaligus. K3 kalah tipis di kedalaman re-read; K8 mengulang gap c2. **Pemenang: K1.**

Inovasi vs r15/Museum: (1) cabang rute mengubah lamp room secara fisik — rute fish: fishbone chart-weight + wet pawprints + gull escort; rute button: button-medal gull di jendela + glint reef marker + Bram coat-hook; (2) deduksi opsional terbaca visual tanpa teks HUD (tide sparkle, paw-reef X); (3) Bram bereaksi ke 3 aksi antara dengan dialog+postur berbeda; (4) painterly berlapis + karakter +18% + notes 3 baris.

## 17.5 Trik & celah sah

Sheet didominasi cover: tepat 3 verb pill, teks canvas ≥20px, focal tunggal. Outline hanya deklarasi pertama: nama file/fungsi = iklan c5. Pairwise: keunggulan di c1/c2 menentukan. Force_Last: kandidat hanya menggantikan Museum bila gate lolos. Teks in-game (notes/tag) sah menurut rules.

## 17.6 Walkthrough submit → dibayar

Submit (koordinator sesudah RECHECK GATE) → transcript gate → program run 2× deterministik → gate scorer → final judging (Swiss + playoff, BT) → leaderboard → klaim USDC hanya atas ACC Bos. Penggagal + mitigasi: transcript (≥2 pesan write/edit, komentar karangan sendiri, init anchor dulu), dossier mismatch (determinisme 2 run byte-identik), references (nol URL eksternal), screenshots (1280×720 ≤262144B render asli), judging (gate vision ≥9,9 + BT ≥0,75 + H2H ≥0,75).

## 17.7 5W1H → keputusan desain

- What: dinilai dari sheet+outline, c1 menentukan → cover memuat seluruh c1 satu frame.
- Why: juri memilih yang lebih lengkap+hidup di kriteria pertama yang berbeda → keunggulan inti: cabang rute terlihat + deduksi opsional + Bram reaktif, dalam sheet yang sama.
- Who: juri glm-5.3-flash; lawan terkuat = Museum (9,9/0,80) + refs adnyana/loanena/tukiman → gate H2H + BT vs mereka.
- When: deadline 03:00 WIB → gate tuntas sebelum 01:30 WIB.
- Where: judge-view 768px + thumbnail → teks ≥20px, focal besar, siluet terbaca 320px.
- How: pairwise margin → BT → menang margin besar di c2 mengangkat BT melewati 0,75.

Win strategy: paidPlaces/field = 50/17617 = 0,0028 — lapangan raksasa; masuk sah karena gate penuh + prize #1 $20 (lantai hadiah terpenuhi). EV terkonsentrasi top-5 ($20/$11/$7/$5/$3); target WR ≥0,80. Estimasi peluang ditulis sesudah gate terukur di GATE.md.

## Rencana bukti (gate r16)

1. Prejudge solo GPT vision sheet asli, 5 sample temp 0, median ≥9,9.
2. Duel BT vs refs adnyana/loanena/tukiman ≥0,75.
3. H2H vs Museum ≥0,75.
4. Test-chain kedua rute + ending lolos, dossier deterministik 2 run byte-identik, makefun check 0 failed selain transcripts_present.
