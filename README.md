# Enerji Atlası — 10. Sınıf Biyoloji, Tema 1: Enerji

Tema 1'deki 10 etkinliğin her biri için **adım adım ilerleyen, animasyonlu ve etkileşimli şemalar** içeren, tarayıcıda çalışan bir öğrenme sitesi.

## Konular

| Kod | Konu | İçerik |
|---|---|---|
| BİY.10.1.1 | Canlılar İçin Enerjinin Gerekliliği | Enerji akışı, ATP'nin yapısı, ATP ⇄ ADP döngüsü, ATP üretim yolları |
| BİY.10.1.2 | Fotosentez Reaksiyonları | Kloroplast, ışığa bağlı tepkimeler, Calvin döngüsü |
| BİY.10.1.3 | Kontrollü Deney | Deney basamakları, **sanal Elodea deneyi**, iyot testi, bromtimol mavisi |
| BİY.10.1.4 | Işık Olmadan Yaşam | Hidrotermal bacalar, kemosentez, nitrifikasyon |
| BİY.10.1.5 | Sindirim Sistemlerini Karşılaştırma | Hücre içi/dışı sindirim, hidra, solucan, kuş, geviş getiren |
| BİY.10.1.6 | İnsanda Sindirim, Emilim ve Taşıma | Sindirim kanalı, enzimler, villus, taşıma |
| BİY.10.1.7 | Hücresel Solunum | Glikoliz, pirüvat oksidasyonu, Krebs, ETS, ATP hesabı |
| BİY.10.1.8 | Besin Gruplarından Enerji | Ortak yol, kullanım sırası, kcal/g, protein yıkımı |
| BİY.10.1.9 | Fermantasyon | O₂ var/yok, laktik asit, etil alkol, karşılaştırma |
| BİY.10.1.10 | Besinlerin Enerji Değerleri | Kalori, **sanal kalorimetre**, besin grafiği, **tabak hesaplayıcı** |

Her konuda: kısa sahneler (her sahne tek fikir) · adım adım açıklama · yapıların üzerine gelince açıklama · mini test.

## Nasıl açılır?

- **Bilgisayarda:** Repoyu indir (Code → Download ZIP), klasörü aç ve `index.html` dosyasına çift tıkla. İnternet gerekmez.
- **İnternetten (GitHub Pages):** Repo → *Settings* → *Pages* → *Deploy from a branch* → dalı ve `/ (root)` klasörünü seç → *Save*. Birkaç dakika sonra verilen bağlantıyla her yerden açılır.

## Kullanım ipuçları

- **← / →** tuşları sahneler arasında geçiş yapar, **Boşluk** animasyonu yeniden oynatır.
- **Tam ekran** düğmesi ile sınıfta tahtaya yansıtmak kolaylaşır.
- Kendi adını sitenin altına eklemek için `js/engine.js` dosyasının başındaki `const HAZIRLAYAN = '...';` satırını düzenle.

## Dosya yapısı

```
index.html            Sayfa iskeleti ve menü
css/site.css          Tasarım
js/engine.js          Sahne motoru, menü, test sistemi
js/konular/k01…k10    Her konunun sahneleri ve test soruları
```
