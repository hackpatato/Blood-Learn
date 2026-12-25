# Kod stili ve yaygın kalıplar

Başarılı kayıtların adlarını toplamak için önce döngüyle yazılan sürümü incele.

```blood
let names: Vec<str> = []
for entry in entries {
    if entry.ok {
        names.push(entry.name.clone())
    }
}
```

Aynı seçimi tek bir ifadeyle yapabilirsin. Yeni liste adların sahibi olduğu için `.clone()` görünür kalır.

```blood
let names = [entry.name.clone() for entry in entries if entry.ok]
```

## Günlük kullanım {#everyday-idioms}

Tür bağlamdan belliyse sade `let` kullan. Noktalı virgülü ve gereksiz tür parametrelerini çıkar. Tek durum için `if x is .Some(v)`, tüm durumlar için `match` kullan.

## Geçerli durumları modelleme {#which-states-are-possible}

İki bağımsız mantıksal alan bir kapının aynı anda açık ve kilitli olmasına izin verir.

```blood
@derive(Copy) pub struct Door { pub open: bool, pub locked: bool }
```

Aşağıdaki tür yalnızca üç geçerli durumu temsil eder.

```blood
@derive(Copy) pub enum Door { Open, Closed, Locked }
```

## Paketler, klasörler ve dosyalar {#packages-folders-files}

Birlikte değişen işlevleri aynı ad alanında topla. Test dosyasını ilgili kaynak dosyasının yanında tut. Dosya ve fonksiyon adlarında `snake_case` kullan.

## Görünürlük {#visibility}

Kullanıcıların çağıracağı işlemleri `pub` ile belirt. Uygulama ayrıntılarını `priv` tut. Alanlar arasındaki koşulları korumak için kurucu fonksiyon kullan.

## Fonksiyonlarla alana özgü dil oluşturma {#build-dsls-from-functions}

İç içe bileşenler oluştururken dış fonksiyon çerçeveyi kursun. Son parametre olarak verilen kapanış içeriği tanımlasın.

```blood
ui.kit.card_toned(mut v, "account", .Elevated, theme) { v =>
    ui.kit.section_heading(mut v, "title", "Account", theme)
    v.text("name", name, ui.StyleId.none())
}
```

## Zincirlenebilir ayarlar {#fluent-configuration}

Varsayılan ayarlardan başla. `with_*` metotlarıyla gereken seçenekleri değiştir. Böylece temel ayarları başka bir yerde yeniden kullanabilirsin.

```blood
let base = std.perf.stats.VerdictConfig.default()
let ship = base.with_confidence(990).with_min_effect(30)
```

## Özel optimizasyonlar {#tuned-kernels}

Ölçümle doğruladığın düşük seviyeli kodu dar bir alanda tut. Normal uygulama ile aynı sonuçları verdiğini test et.

```text
// Kernel: unescape_into uses SIMD to copy runs of non-quote bytes at once.
// Reference: pkg/csv/csv_tests.blood#ref_unescape
// Test: pkg/csv/csv_tests.blood#SIMD unescape_into matches scalar reference across short fields, lone quotes, and high bytes
```
