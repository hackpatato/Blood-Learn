# Performans ve profilleme

Önce ölç. Aynı makinede bir seferde tek değişiklik yap. Önceki ve yeni sürümü dönüşümlü çalıştır.

## Araç seçimi {#which-tool}

- Derleyici aşamalarını ölçmek için `--self-profile` ekle.
- Satır maliyetlerini görmek için `blood profile ENTRY --lines` çalıştır.
- Makine kodu için `--fn SUBSTR --asm`, bellek tahsisleri için `--alloc` kullan.
- `--save TAG` ile başlangıç ölçümünü kaydet ve `--compare TAG` ile karşılaştır.

## Karşılaştırmalı ölçümler {#benchmarks}

`blood bench` dışarı açık `bench_*` fonksiyonlarını bulur. Bu fonksiyonlar `mut b: std.perf.Bencher` alıp `u64` döndürür. Hizmet, hata, önkoşul veya tür parametresi bildiremez. `-k` ad filtresi, `--samples` örnek sayısıdır.

```blood
pub fn bench_sum(mut b: std.perf.Bencher) -> u64 {
    let acc: u64 = 0u64
    while b.step() {
        acc = acc.wrapping_add(1u64)
    }
    acc
}
```

## Bütçeler ve taşma {#budgets-and-overflow}

`@budget` ile adım, bellek tahsisi ve tampon kopyası sayısına sınır koy. Sınır aşılırsa sabit ifadelerde derleme hatası oluşur, fonksiyonlarda yürütme durur. Bütçe satır içine almayı engellediği için ölçümü ayrı bir test fonksiyonuna koy.

## SIMD ve bellek düzeni {#hints-simd-layout}

`@inline` bir öneridir. `@inline(always)` ve `@inline(never)` kesin seçim yapar. Sık çalışan kısa yolu, seyrek çalışan `@cold` fonksiyonundan ayır. SIMD değişikliklerini hedef işlemcide ölç.

## Gizli kopyalar {#avoiding-hidden-clones-and-copies}

`Vec.get` ve `std.json.Value.get` eşleşme bulduğunda kopyalar. Yalnızca okumak için `v[i]` veya `v.get_view(i)` kullan. Tamponları `clear()` ile boşaltarak kapasitelerini yeniden kullan.

## Dosyalar ve soketler {#files-and-sockets}

`std.sys.Poll` Linux üzerinde epoll, macOS üzerinde kqueue, Windows üzerinde WSAPoll kullanır. Linux'ta `Uring.open` sonucu `.None` ise Poll kullan. Beklemeden bağlantı başlatmak için `Net.connect_start` çağır.
