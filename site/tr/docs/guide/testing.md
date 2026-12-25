# Test ve doğrulama

Davranışı açıklayan kısa bir adla bir `test` bloğu yaz. `blood test` ile paketin testlerini çalıştır.

## Testler ve doğrulamalar {#tests-and-assertions}

`assert` beklenen koşulu denetler. `*_tests.blood` içindeki testler `provide` ve `?` kullanabilir.

```blood
test "greets" { assert greet("blood") == "hello, blood" }
test "rt" (seed: u64) { provide { std.sys.MemFs } { assert round_trip()? == "hi" } }
```

`(seed: u64)` varsayılan olarak 0 ile 7 arasındaki başlangıç değerleriyle çalışır. `mut t: std.Tape` eklediğinde sanal makine başarısız girdiyi küçültmeye çalışır ve tekrar için bir anahtar verir.

## Test katmanları {#test-layers}

`std.sys.MemFs` ile dosya işlemlerini bellekte tut. `Clock.Test`, `Env.Test` ve `Stdio.Capture` her `provide` bloğunda yeni durumla başlar. Gerçek geçici dizin gerektiğinde `TempDir` oluştur ve işin bittiğinde `close(move t)` çağır.

## Test seçenekleri {#blood-test-flags}

- `blood test --list` mevcut testleri listeler.
- `blood test -k greets` adında greets geçen testleri seçer.
- `--tag A,B` etiketlerden en az birini taşıyanları çalıştırır.
- `--seeds 0:100` yüz başlangıç değeri dener.
- `--replay TOKEN` kaydedilmiş hatayı yeniden üretir.
- `--engine vm` sanal makineyi, `--engine native` yerel çalıştırmayı seçer.

## Özellik tabanlı testler {#pkgverify}

`verify.property` farklı girdiler üretir. Örnekte her sayının kodlanıp geri çözüldüğünde aynı kalması beklenir.

```blood
test "zigzag" {
    verify.property(seed: 494, trials: 200) { mut t =>
        let bits = t.draw<u64>()
        zigzag_decode(zigzag_encode(bits)) == bits
    }
}
```

`verify.compare` iki uygulamanın farklı sonuç verdiği girdiyi küçültür. `try_*` ve `simulate` sonuçlarını açıkça denetle. `.Unknown` kesin sonuca ulaşılamadığını bildirir.
