# Blood rehber dizini

`blood guide` kısa başlangıç bilgisini, `blood guide std` standart kütüphane imzalarını gösterir. Çevrimdışı bir başlık açmak için örneğin `blood guide ownership` çalıştır.

- [Dil temelleri](language.md), [sahiplik](ownership.md), [etkiler](effects.md) ve [baytlar](bytes.md)
- [Paketler](packages.md), [eşzamanlılık](concurrency.md) ve [testler](testing.md)
- [Arayüzler](ui.md), [performans](perf.md) ve [C ile etkileşim](ffi.md)
- [Kod stili](style.md), [isimlendirme](naming.md) ve [sık yapılan hatalar](traps.md)

## Rehber güncelleme {#changing-a-card}

Ana Blood deposunda Markdown dosyasını düzenle. [Konu dizinindeki](topics.tsv) başlık, özet ve bayt sınırını kontrol et. Kod örneklerini [examples.blood](examples.blood) içinde de güncelle. Arayüz kodlarını `pkg/ui/app/guide_tests.blood` dosyasına koy. Ardından `bdev gen-guide --out compiler/drive/guide_data.blood` çalıştır.
