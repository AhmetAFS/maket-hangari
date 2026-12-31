# Maket Hangarı (M WAR)

Uçak, helikopter, uzay roketi ve savaş gemilerini 3B inceleyebileceğiniz, A4 kâğıttan maketini yapabileceğiniz ve oyunda uçurabileceğiniz bir web uygulaması. Sunucu gerektirmez ve ilk açılıştan sonra internetsiz de çalışır.

**Aç:** https://ahmetafs.github.io/maket-hangari/

## Neler var

- **3B hangar:** modelleri döndürme, teknik çizim görünümü, gerçek oranlarla karşılaştırma
- **Tarihî uçaklar:** Birinci ve İkinci Dünya Savaşı'ndan pervaneli tek, çift ve üç kanatlı 16 uçak; makineli tüfek, top, roket ve bombalarıyla
- **Helikopterler:** T129 ATAK, T625 Gökbey, Black Hawk, Apache, Ka-52, Mi-24, Chinook, H145, UH-1H
- **Liste:** küçük resimler, favoriler, ülke süzgeci, sıralama ve bilgi yarışması
- **Kâğıt maket:** ölçekli A4 sayfalar, kesim ve montaj kılavuzu, PDF; uçaklar için origami
- **Hacimli maket (deneme):** altı İkinci Dünya Savaşı uçağı için katlanıp yapıştırılan dolu gövde, numaralı paylar ve deneme halkası
- **Odanda gör:** modeli kamerayla masaya yerleştirme (iPhone/iPad'de Apple'ın görüntüleyicisi, Android'de WebXR)
- **Maket masam:** kesilen parçaları işaretleme, bitmiş maketlerin fotoğraf galerisi (yalnızca cihazda durur)
- **Tasarım atölyesi:** kendi uçağını ve helikopterini tasarlama, geri al / yinele, bağlantı ya da QR kodla paylaşma
- **Oyun:** uçak, helikopter, dron, roket ve gemi görevleri; klavye, dokunmatik ve oyun kolu desteği; helikopter öğreticisi ve her gün değişen helikopter görevi; on görevlik dünya savaşı seferi; arkadaşa meydan okuma bağlantısı

## Telefonda

Altta beş sekme vardır: Modeller, 3B, Bilgi, Maket, Uç. Üstteki "Ana ekrana ekle" düğmesiyle uygulama gibi kurulur. Dokunmatik düğmelerin yeri oyunun ayarlarından değiştirilebilir. Oyunu telefonu yatay tutarak oynamak daha rahattır.

Helikopterde soldaki kol ileri götürür ve döndürür, sağdaki dikey kol yükseltip alçaltır; bırakınca helikopter irtifasını korur.

## Yerelde çalıştırma

```bash
python3 -m http.server 8765
```

Sonra http://localhost:8765 adresini açın.

## Dosyalar

| Dosya | İçerik |
| --- | --- |
| `index.html` | Uygulamanın kendisi |
| `lib/` | Kütüphaneler; baskı araçları gerektiğinde yüklenir |
| `sw.js` | Çevrimdışı önbellek. Her sürümde buradaki `V` ile `index.html` içindeki `MWV` birlikte artırılır; `index.html` içindeki `NEWS` listesinin başına yeni sürümün değişiklikleri yazılır (ilk açılışta kullanıcıya gösterilir); `lib/` değişirse `L` de artırılır |
| `manifest.webmanifest`, `icons/` | Ana ekrana ekleme bilgileri |

## Notlar

Ölçüler açık kaynaklardan alınmıştır, gövde biçimleri yaklaşıktır. Günümüz modelleri silahsız gösterilir; dünya savaşı uçaklarının tarihî silahları istenirse gizlenebilir; oyundaki görevler, silahlar ve performans değerleri kurgusaldır. Kayıtlar yalnızca kendi tarayıcınızda tutulur. Paylaşım bağlantısı tasarımı ve adını kendi içinde taşır; bağlantıyı alan herkes görür.

Kullanılan kütüphaneler: three.js, jsPDF, svg2pdf.js, html2canvas, polygon-clipping (MIT); Liberation Sans alt kümesi ve Barlow (SIL OFL 1.1).
