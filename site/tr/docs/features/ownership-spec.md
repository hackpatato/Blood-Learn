# Sahiplik kuralları

Derleyici bir fonksiyonun sonucunun nereden veri ödünç aldığını ve hangi alanları değiştirebildiğini hesaplar. Fonksiyon gövdesindeki bir değişiklik çağıranın da yeniden denetlenmesini gerektirebilir. Aşağıdaki 16 kuraldan 15. kuralın kapsamlı desteği henüz tasarım aşamasındadır.

## Terimler {#words}

**Konum** bir yerel değişken veya onun içindeki bir yoldur. Örneğin `g.name` ve `v[0]` birer konumdur. **Görünüm** veriye ödünç erişir. **Kaynak** görünümün dayandığı veridir.

## On altı kural {#the-rules}

1. İmza argümanın okunacağını, değiştirileceğini veya taşınacağını belirtir. [Okuma örneği](examples/ownership-spec/r1_no.blood)
2. [Taşınmış değer](examples/ownership-spec/r2.blood) tekrar kullanılamaz.
3. [Ödünç alma](examples/ownership-spec/r3.blood) son kullanımda biter.
4. Canlı görünüm yalnızca kendi konumunu kilitler. [Kardeş alan](examples/ownership-spec/r4.blood) değişebilir. [Aynı alan](examples/ownership-spec/r4_refused.blood) değişemez.
5. [Değiştirilebilir çağrı](examples/ownership-spec/r5.blood) yalnızca etkileyebildiği konumlarla çakışır.
6. [Koleksiyon elemanı](examples/ownership-spec/r6.blood) da bir konumdur.
7. [Argümanlar](examples/ownership-spec/r7.blood) özel erişim başlamadan değerlendirilir.
8. [Değiştirilebilir alan](examples/ownership-spec/r8.blood) geçici olarak boş kalabilir. Her çıkıştan önce doldurulmalıdır.
9. [Taşınan yapı](examples/ownership-spec/r9.blood) bütünüyle kullanılamaz hâle gelir.
10. Elemanı [kopyalayabilirsin](examples/ownership-spec/r10.blood). [Doğrudan taşımak](examples/ownership-spec/r10_no.blood) koleksiyonda boşluk bırakır.
11. [Dönen görünüm](examples/ownership-spec/r11.blood) kaynağına bağlı kalır.
12. Arena dilimi [kendi bloğunda](examples/ownership-spec/r12_ok.blood) kullanılır. [Dışarı çıkarılamaz](examples/ownership-spec/r12_no.blood).
13. `view T` alanı görünüm saklar. Yapı taşınsa bile kaynak korunur.
14. Görünüm koleksiyonu `Vec<view str>` olarak yazılır. `Vec<str>` sahipli metin tutar.
15. Dış değişken yakalayan kapanışı doğrudan çağrıya geçir.
16. [Görünüm](examples/ownership-spec/r13_no.blood) kaynak değişkenin bloğundan uzun yaşayamaz.

```blood
let w = v[0]
let n = w.len()
v.push("x")     // fine: w is never used again
```

```blood
fn pick(a: view str, b: view str, first: bool) -> view str {
    if first { a } else { b }
}
```

## Görünümün kullanım yerleri {#where-a-view-can-go}

Bir görünümü [çağrıya](examples/ownership-spec/k_call.blood), [alana](examples/ownership-spec/k_field_view.blood) veya [kapanışa](examples/ownership-spec/k_closure.blood) geçirirken kaynağın son kullanıma kadar yaşaması gerekir. Bağımsız sonuç gerekiyorsa [dönüşte](examples/ownership-spec/k_return.blood) kopyala.

```blood
pub fn Names.first_or_add(mut n: Names) -> view str {
    if n.first() is Option.Some(v) { return v }
    n.vals.push("none")
    n.vals[0]
}
```
