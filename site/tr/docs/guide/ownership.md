# Sahiplik ve bellek

Bir değeri aynı anda tek bir yazıcı veya birden çok okuyucu kullanabilir. Derleyici her görünümün hangi veriye bağlı olduğunu izler. Yaşam süresi yazman gerekmez.

## Temel kavramlar {#words}

- **Sahip** değerin belleğini yönetir. `.clone()` bağımsız bir kopya üretir.
- **Görünüm** veriye salt okunur erişir. `s[a..b]` de bir görünümdür.
- **Tutucu** görünümü saklayan değişken, alan veya koleksiyondur. Ödünç alma son kullanımda biter.

## Çağrı biçimleri {#call-sites}

Parametre | Davranış
---|---
`x: T` | Okumak için ödünç alır.
`mut x: T` | Özel erişimle değiştirebilir.
`move x: T` | Sahipliği devralır.

Çağrı sırasında `mut` ve `move` sözcüklerini tekrarla. Nokta ile çağrılan metotların alıcısında `mut` otomatik uygulanır.

## Derleyicinin reddettiği durumlar {#rules-refusal}

Taşınmış değeri yeniden kullanamazsın. Bir görünümü daha sonra okuyacaksan kaynağını bu sırada değiştiremezsin. Vektör elemanını doğrudan taşımak yerine kopyala veya koleksiyondan çıkar. [Sahiplik kurallarında](../features/ownership-spec.md) kabul ve ret örneklerini karşılaştır.

## Referans sayacı olmayan tamponlar {#zero-rc-buffers}

64 bit sistemde `buf<T>` işaretçi, uzunluk ve kapasite için 24 bayt kullanır. `str` en fazla 23 baytı kendi içinde tutabilir. `v[i]` ve `get_view` ödünç alır. `Vec.get` ve `Map.get` bulunan değeri kopyalar.

## Doğrusal türler {#linear-types}

`linear` değerler tam bir kez tüketilmelidir. `Task<T,E>`, `std.os.Fd` ve `Shared<T>` buna örnektir. Çıkışta kaynakları ters sırayla serbest bırakmak için `defer` kullan. Yalnızca hata durumundaki temizliği `errdefer` ile yaz.

## Kopyalama kararı {#clone-ladder}

1. Okuma yeterliyse `get_view` veya `view_of` kullan.
2. Tek bir tüketici varsa `move` ile sahipliği aktar.
3. Bağımsız veri gerekiyorsa görünümden `.to_owned()` veya `.to_vec()` ile sahip oluştur. Mevcut sahibi çoğaltmak için `.clone()` çağır.
