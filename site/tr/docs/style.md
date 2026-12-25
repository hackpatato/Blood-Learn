# Blood stil ve isimlendirme kılavuzu

Bu kılavuz, standart kütüphane ve paketlerde aynı davranış için aynı adların kullanılmasını amaçlar. Kısa örnekler için [kod stiline](guide/style.md) bak.

## 1. Temel ilkeler {#1-core-principles-and-surface}

Paket yolunu adın ilk parçası say. `csv.parse_row` ve `sql.Error` gibi adlar kullan. İşlem adını standart kütüphaneden seç, alan modelindeki terimleri uygulamaya göre belirle. Anlamlı türleri koru, gereksiz ekleri çıkar.

```text
// Kernel: unescape_into uses SIMD to copy runs of non-quote bytes at once.
// Reference: pkg/csv/csv_tests.blood#ref_unescape
// Test: pkg/csv/csv_tests.blood#SIMD unescape_into matches scalar reference across short fields, lone quotes, and high bytes
```

## 2. Paketler ve görünürlük {#2-packages-folders-and-visibility}

Kütüphane klasörlerini `snake_case`, uygulama klasörlerini `kebab-case` ile adlandır. Her alt paketin kendi `package.blood` dosyası bulunur. Özel yardımcıları aynı ad alanında tut. Testlere özgü yardımcıları `*_tests.blood` içine koy.

## 3. Türler ve hatalar {#3-types-errors-companions-and-derives}

Paketin ana hata türü `Error`, belirli bir türün hatası `Owner.Error` olur. Durumları `.Closed`, `.Timeout` gibi adlandır. Ortak veri olmadığında `enum Error`, hata konumu veya ileti gibi ortak alanlar gerektiğinde `kind: Error.Kind` ile başlayan yapı kullan. Kurtarılabilir hataları `fails` ile bildir.

## 4. İşlem adları {#4-operation-vocabulary}

Ödünç erişimi `as_*`, kopyayı `to_*`, tüketimi `into_*` ile belirt. `from_*` bir kaynak değerden nesne oluşturur. Sırayı koruyan silme işlemi `remove`, son elemanla boşluğu dolduran işlem `swap_remove` adını alır. Kaynak ömrünü `open` ve `close` gibi eşleşen adlarla ifade et.

## 5. İsimler ve ekler {#5-nouns-and-suffixes}

`Options` tek çağrıya, `Config` uzun ömürlü yapılandırmaya, `Context` isteğe özgüdür. Hizmetleri `needs` ile bildir. Veri gösterimini kodlamadan önce yaz. Örneğin `load_u32_le` küçük sonlu 32 bit değer okur.

## 6. API ve komut satırı {#6-api-dsl-and-cli-conventions}

`*_into` ve `drain` fonksiyonlarında `mut out` son parametredir. Yerinde ekleme yapan `push_*` ve `write_*` fonksiyonlarında ilk parametredir. Yarı açık aralıklarda `from, to`, iki ucu dahil aralıklarda `lo, hi` kullan. Devre dışı bir süreyi `Option<std.time.Duration>` ile ifade et.

## 7. Kod denetimi {#7-linting-and-enforcement}

Kural kodları ve önem düzeyleri `compiler/lint/types.blood` içindeki `RULE_META` tanımından gelir. `blood lint` ile uyarıları denetle. Paket kökündeki `blood-lint.json` dosyasında `lexicon`, `cache_keys` ve `allow` alanlarıyla denetimleri yapılandırabilirsin.
