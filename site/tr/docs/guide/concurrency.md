# Eşzamanlılık ve paralellik

Görev çalıştıran fonksiyonlar `needs { std.tasks.Tasks }` bildirir. `main` veya test içinde `std.tasks.PoolTasks` sağla. Sanal makinede belirlenimci testler için `blood test --engine vm` kullan. WebAssembly üzerinde görevler sırayla çalıştığından sonraki bir görevi bekleyen `recv` kilitlenebilir.

## Kapsamlı görevler {#scoped-tasks}

`scope` çıkışta tüm alt görevleri bekler. `fork` ile başlattığın doğrusal görevi `Task.join(move t)` ile tamamla veya `Task.cancel(move t)` ile iptal et.

- `all` bir hata durumunda kardeş görevleri iptal eder ve bekler.
- `race` ilk sonucu, `race_ok` ilk başarılı sonucu seçer.
- `with_timeout(d)` süre dolunca görevleri iptal eder, bitmelerini bekler ve `Timeout` döndürür.
- [EasyRacer](../../examples/easyracer/README.md) bu kalıpları HTTP isteklerine uygular.

## Paralel işlem {#parallel-cpu-work}

`Tasks.width()` havuzun paralellik düzeyini verir. `par_map` çıktı sırasını korur. Değişken maliyetli işler için `par_map_dynamic`, birbirinden bağımsız yazılabilir dilimler için `par_for_chunks_mut` kullan. Parça uzunluğu sıfır olamaz.

## Atomik değerler ve kilitler {#atomics-mutex-shared}

`Atomic<T>` tamsayı veya mantıksal değerleri paylaşır. `load`, `store` ve `compare_exchange` bellek sıralaması alır. `Mutex<T>` ile korunan veriye `m.with { mut v => ... }` içinde eriş. `Shared<T>` doğrusal bir tutamaçtır. Her payı uygun `release` çağrısıyla tüket.

## Kanallar {#channels}

`Channel.new(cap)` ilk girenin ilk çıktığı bir kuyruk oluşturur. Sıfır kapasite sınırsız kuyruk anlamına gelir. `try_send` ve `try_recv` beklemeden sonuç döndürür. `send` ve `recv` bekleyebilir. Görevlerin bitmesini beklemeden önce girdi kanallarını kapat. `close` bekleyenleri uyandırır, `release` tutamacı tüketir.
