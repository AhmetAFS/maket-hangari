# Maket Hangarı (M WAR)

Uçak, helikopter, uzay roketi ve savaş gemilerini 3B inceleyebileceğiniz, A4 kâğıttan maketini yapabileceğiniz ve oyunda uçurabileceğiniz bir web uygulaması. Tek sayfadır, sunucu gerektirmez ve ilk açılıştan sonra internetsiz de çalışır.

**Aç:** https://ahmetafs.github.io/maket-hangari/

## Neler var

- **3B hangar:** modelleri döndürme, teknik çizim görünümü, gerçek oranlarla karşılaştırma
- **Helikopterler:** T129 ATAK, T625 Gökbey, Black Hawk, Apache, Ka-52, Mi-24, Chinook, H145, UH-1H
- **Kâğıt maket:** ölçekli A4 sayfalar, kesim ve montaj kılavuzu, PDF; uçaklar için origami
- **Tasarım atölyesi:** kendi uçağını tasarlama ve test pistinde ölçme
- **Oyun:** uçak, helikopter, dron, roket ve gemi görevleri; klavye, dokunmatik ve oyun kolu desteği

## Telefonda

Altta beş sekme vardır: Modeller, 3B, Bilgi, Maket, Uç. Tarayıcının "Ana ekrana ekle" seçeneğiyle uygulama gibi açılır. Oyunu telefonu yatay tutarak oynamak daha rahattır.

Helikopterde soldaki kol ileri götürür ve döndürür, sağdaki dikey kol yükseltip alçaltır; bırakınca helikopter irtifasını korur.

## Yerelde çalıştırma

```bash
python3 -m http.server 8765
```

Sonra http://localhost:8765 adresini açın.

## Dosyalar

| Dosya | İçerik |
| --- | --- |
| `index.html` | Uygulamanın tamamı (kütüphaneler gömülü) |
| `sw.js` | Çevrimdışı önbellek. Her sürümde `mwar-v…` adını artırın |
| `manifest.webmanifest`, `icons/` | Ana ekrana ekleme bilgileri |

## Notlar

Ölçüler açık kaynaklardan alınmıştır, gövde biçimleri yaklaşıktır. Modeller silahsız gösterilir; oyundaki görevler, silahlar ve performans değerleri kurgusaldır. Kayıtlar yalnızca kendi tarayıcınızda tutulur.

Gömülü kütüphaneler: three.js, jsPDF, svg2pdf.js, html2canvas, polygon-clipping (MIT); Liberation Sans alt kümesi (SIL OFL 1.1).
