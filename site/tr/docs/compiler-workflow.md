# Blood derleyicisi üzerinde çalışma

Bu adımlar tam Blood deposunda derleyici, standart kütüphane ve paket değişikliklerini doğrulamak içindir.

## Çalışma dizini hazırlama {#set-up-a-checkout}

Kendi deposuna sahip ayrı bir Git çalışma ağacı oluştur. Dosyaları ilk aşamada kaydet.

```sh
blood load --stage-only .
```

## Geliştirme döngüsü {#the-loop}

Değişikliğin etkilediği en küçük testi seç.

```sh
blood test --list std.bytes.next_line            # the tests that reach a definition
blood test -k 'name' path/to/file_tests.blood
```

Değiştirilen yollar için `blood check PATH` ve `blood lint PATH` çalıştır. Önerilen düzeltmeleri `blood lint --fix --dry-run` ile incele. Gerekirse derleyiciyi yeniden oluştur.

```sh
blood build --dev blood.drive.main -o /tmp/blood-dev
```

## Dikkat edilmesi gerekenler {#rules-that-catch-people-out}

Yeni dosyayı `compiler/package.blood` içindeki ilgili yükleme grubuna aynı değişiklikte ekle. `std/` ve `compiler/` önceki sabitlenmiş derleyiciyle derlenebilmelidir. Yeni sözdizimini kullanmadan önce onu destekleyen sürümün yayımlanmasını bekle.

## Testlerde hata ayıklama {#debug-a-test}

`blood test --trace NAME` son 256 olayı gösterir. Başlangıç değerini `--seed 5` ile belirle. Bir dizi girdi için `--seeds 0:64` kullan. Hata veren bir çalıştırmayı `--replay` ile tekrarla.

## Derleme seçenekleri {#build-options}

Hızlı denemelerde `--dev`, iyileştirilmiş çıktıda `--release` seç. `--target` hedefi ve `-o` çıktı yolunu belirler. [Desteklenen hedefler](targets.md) platforma göre değişir.

## Tanımları bulma {#look-things-up}

`blood map compiler/own --docs` klasörü listeler. `blood show NAME` tanımı, `--callers` çağıranları, `--expanded` üretilen kodu gösterir.

## Ölçüm {#measure}

`blood profile ENTRY` ile programı, `blood bench` ile ölçüm fonksiyonlarını incele. Derleyicinin sürelerini ölçmek için `check`, `test` veya `build` komutuna `--self-profile` ekle.

## Önbellek {#the-cache}

Linux üzerinde varsayılan konum `~/.cache/blood`, Windows üzerinde `%LOCALAPPDATA%\blood\cache` olur. `BLOOD_CACHE_DIR` için çalışma ağacının dışında, `..` içermeyen mutlak bir yol seç.

```sh
grep -oH '"physical_path":"[^"]*"' ~/.cache/blood/v1/ws/*/origin
```
