# C içinden Blood çağırma

Bu C programı bir Blood kütüphanesini birden fazla iş parçacığından çağırır. Önce statik kütüphaneyi ve başlık dosyasını üret, sonra C programını bağla.

```sh
cd examples/c-host
blood build words --release --emit staticlib --emit-header words.h -o libwords.a
cc host.c libwords.a -pthread -ldl -o host
./host
```

Örnek çıktı aşağıdaki gibidir.

```text
tidy: the quick brown fox
letters: 16
average: 0, trap: division_by_zero in words:words.average at words.blood:31
words counted on 4 threads: 12
```

## Çağıran programın sorumlulukları {#rules-for-the-host}

- Çıktı tamponunu çağıran program ayırsın. Blood tarafında geçici olarak ayrılan belleğin adresini döndürme.
- Geri çağrı fonksiyonunun yanında bağlam işaretçisini ilet. Birden fazla iş parçacığı aynı anda kütüphaneyi çağırabilir. `blood_thread_leave()` yalnızca iki çağrı arasında kullanılabilir.
- Her çağrıdan hemen sonra aynı iş parçacığında `blood_last_trap_code()` değerini denetle. Yeni çağrı bu bilgiyi değiştirir.
- Birden fazla Blood kütüphanesini bağlarken her birine farklı `--rt-prefix` ver.
- Linux üzerinde kayan nokta işlemleri için `-lm` gerekebilir. Kullanılabilir çıktı biçimlerini [derleme hedeflerinden](../../docs/targets.md) kontrol et.

Ters yöndeki çağrı için [C kütüphanesi örneğine](../c-library/README.md) bak.
