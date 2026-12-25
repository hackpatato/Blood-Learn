# Blood dili

Her `.blood` dosyası bir pakete aittir. `namespace a.b` bildirimi bir sonraki ad alanına veya dosyanın sonuna kadar geçerlidir. İçe aktarma bildirimi yazmadan `p.thing` biçimini kullan. `Vec`, `Option`, `Result` ve `Map` gibi önceden tanımlanmış adları doğrudan kullanabilirsin.

## Tanımlar ve görünürlük {#definitions--visibility}

`pub` bir öğeyi veya alanı dışarı açar. `priv` öğelere aynı dosyadan, sınırlı durumlarda aynı paket ve ad alanından erişilir. Özel metotlara yalnızca tanımlandıkları dosyadan erişilebilir.

```blood
namespace shop.cart
pub struct Line { sku: str, qty: u64 = 1 }
@derive(Copy, Eq, Show) pub enum Status { Open, Paid { at: u64 } }
pub fn Line.total(l: Line) -> u64 { l.qty * 3 }
```

İlk parametresi `Line` olan `Line.total` bir metottur. Kurucular için `new`, `from_*` ve `open` adlarını kullan.

## Türler ve sahiplik {#types--ownership}

Tamsayılar için `u8`–`u64` ve `i8`–`i64`, ondalıklı sayılar için `f32` ve `f64` kullan. `[T]` bir dilim, `[T; N]` sabit uzunlukta bir dizi, `Vec<T>` büyüyebilen bir koleksiyondur.

Metin içinde `"$name"` veya `"${user.name}"` yaz. Metne ekleme için `s.push(t)` kullan. `let` ile tanımlanan değişkenlere yeniden değer atanabilir. Fonksiyon parametreleri varsayılan olarak okuma amaçlı ödünç alınır. Değiştirmek için `mut`, sahipliği devretmek için `move` belirt.

`Row { n: 6, ..old }` kalan alanları eski yapıdan alır. `Copy` olmayan alanlar taşınır. `type Percent = u64 where self <= 100` bir aralık kısıtı tanımlar. Güvenli dönüşüm için `Percent.check(n)` kullan.

## Desen eşleme {#pattern-matching}

Tek durumu `if x is .Some(v)` ile denetle. Eşleşme yoksa çıkmak için `let .Some(v) = x else { return }` yaz. `match` tüm olasılıkları kapsamalıdır. Örneğin `match x { .Some(v) => v, .None => 0 }` eksik değeri sıfıra dönüştürür. Yapılarda gereksiz alanları `..` ile atla.

## Döngüler {#loops}

`for` aralıkları, dizileri, dilimleri ve vektörleri gezebilir. Her elemanı okumak, değiştirmek veya tüketmek için aşağıdaki biçimlerden birini seç.

```blood
for i in 0..n { }     // or 1..=n
for x in xs { }       // borrow
for x in mut xs { }   // edit in place
for x in move xs { }  // consume Vec
loop (i: u64 = 0, acc: u64 = 0) {
    if i > n { break acc }
    continue(i + 1, acc + i)
}
```

`loop` içinde `continue` bir sonraki adımın değerlerini verir. `break acc` biriken değeri döndürür. `0..n` üst sınırı dışarıda bırakır, `0..=n` ise içerir.

## Genel türler ve özellikler {#generics--traits}

`fn twice<T>(x: T, f: T -> T from { f }) -> T { f(f(x)) }` aynı işlemi iki kez uygular. Derleyici genellikle türü argümanlardan çıkarır. Fonksiyonlardaki `<T>` varsayılan olarak `Discard` ister. Doğrusal türler için `?Discard` kullan.

`@derive(Eq)` eşitlik karşılaştırması üretir. Sayı dönüşümlerinde `x.to_u64()` gibi açık metotları seç.

## Fonksiyonlar, hatalar ve kapanışlar {#functions-failures-closures}

`fn f(x: T) -> U needs { S } fails { E }` imzasında dönüş türü hizmet ve hata listelerinden önce gelir. `?` hatayı iletir, `??` varsayılan değer sağlar. `xs.filter { x => x.ok }` çağrıya doğrudan bir kapanış verir. Saklanan `fn(T) -> R` türündeki kapanış dış değişkenleri yakalayamaz.
