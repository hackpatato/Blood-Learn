# İsimlendirme

Standart kütüphanenin sözcüklerini kullan. `remove` sırayı korur.

```blood
let gone = names.remove(i)?
```

`swap_remove` silinen öğenin yerine son öğeyi getirir. Adı, sıranın değişebileceğini bildirir.

```blood
let gone = names.swap_remove(i)?
```

## İsim seçimi {#what-goes-in-a-name}

`csv.parse_row` yeterlidir. Paket adını fonksiyonda tekrarlama. Dosyalar, alanlar ve fonksiyonlarda `snake_case`, tür ve varyantlarda `UpperCamelCase`, uygulama klasörlerinde `kebab-case` kullan.

## Sahiplik ve dönüşüm {#ownership-and-conversion}

`as_*` ödünç alır, `to_*` kopyalar, `into_*` alıcıyı tüketir ve `from_*` yeni bir değer oluşturur.

## Değişiklik ve yaşam döngüsü {#mutation-removal-and-lifecycle}

Koleksiyon işlemlerinin sırayı koruyup korumadığını belirt. Kaynak açan ve kapatan fonksiyonları `open` ve `close` gibi uyumlu çiftlerle adlandır.

## Arama ve koşullar {#lookup-failure-and-predicates}

`get_view` sonucunun ödünç alındığını belirtir. Mantıksal sonuç veren adları `is_*` veya `has_*` ile okunur bir koşula dönüştür. Hata bildirimini `fails` içinde tut.

## Türler ve hizmetler {#nouns-companions-and-services}

`Options` çağrıya özgü seçenekleri, `Config` kalıcı ayarları, `Context` isteğe özgü bilgiyi taşır. İlişkili türleri `Client.Request` gibi tanımla. Hizmet için `Fs`, katman için `std.sys.Net.Live` biçimini kullan.

## Eklerin sırası {#modifiers-and-order}

`load_u32_le` sırasıyla işlem, gösterim ve bayt sırasını belirtir. `into_*` alıcıyı tüketir. `_into` son eki ise çağıranın verdiği hedefe yazıldığını gösterir.
