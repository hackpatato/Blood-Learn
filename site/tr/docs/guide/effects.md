# Etkiler, hatalar ve tanılama

Bir fonksiyonun dış dünyayla nasıl etkileştiğini ve hangi hataları döndürebildiğini imzasından okuyabilirsin.

## İmzalar {#signatures}

`fn f(x: T) -> U needs { S } fails { E }` biçiminde önce dönüş türü, ardından hizmetler ve hata türleri gelir. `needs` hizmet veya hizmet grubu bekler. `fails` içinde `Discard` koşulunu sağlayan yapı ve numaralandırma türleri yer alır.

## Hizmet sağlama {#services-and-provide}

`main` ve testler bir hizmetin hangi uygulamasını kullanacağını `provide` ile belirler. `main` kendi sağladığı hizmeti dışarıdan istemez. Yardımcı fonksiyonlar kullandıkları hizmetleri bildirir.

```blood
test "clock" {
    provide { std.sys.Clock.Fixed } { assert std.sys.Clock.now() == 0 }
}
```

## Hataları işleme {#failures---trycatch}

`fail` ile hata üret. `?` hatayı çağırana aktarır. `??` varsayılan değer sağlar. `try` ve `catch` ile hata türüne göre farklı işlemler yap. Kalan hataları `_ => ?` ile iletebilirsin.

```blood
@derive(Copy, Show) struct TooBig { n: u64 }

fn checked(n: u64) -> u64 fails { TooBig } {
    if n > 100 { fail TooBig { n } } else { n }
}

fn use(x: u64) -> u64 {
    let a = try { checked(x)? } catch { TooBig { .. } => 100 }
    a + (checked(x) ?? 100)
}

pub fn main() -> u8 needs { std.sys.Stdio } {
    try { let _ = checked(200)?; 0 } catch { e => { std.sys.Stdio.eprintln("app: $e"); 1 } }
}
```

## Kaynakları temizleme {#defer-and-errdefer}

`defer` normal çıkışta ve hata dönüşünde çalışır. `errdefer` yalnızca hata dönüşünde çalışır. Aynı kapsamda işlemler son kaydedilenden başlayarak yürütülür.

```blood
fn write_line(path: str, line: str) -> () needs { std.sys.Fs } fails { std.sys.IoError } {
    let fd: std.os.Fd = std.sys.Fs.open(path, std.sys.OpenHow.Truncate)?
    defer std.sys.Fs.close_quiet(move fd)
    std.sys.Fs.write_all(fd, line)?
}
```

## Tanılama kodları {#diagnostic-codes}

`effect_kind_mismatch` aldığında hizmet ve uygulama katmanını ayır. `unhandled_failure` için hatayı yerinde işle veya `fails` listesine ekle. `service_wiring` için hizmetin kök çağrıda sağlandığını kontrol et.
