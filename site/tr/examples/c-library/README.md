# Blood içinden C çağırma

Bu örnek C ile ortalama hesaplar. C kodu her sayı için Blood tarafındaki fonksiyonu çağırır. Ortalamanın üzerindeki sayıların adedi ortak bağlamda tutulur.

```sh
cd examples/c-library
blood test
blood run
```

Beklenen çıktı `mean 5.0, with 1 of 3 above it` olur.

- `package.blood` içindeki `symbols` çağrılabilecek C fonksiyonlarını listeler. `c_sources` derlenecek dosyaları seçer.
- `main.blood` bir `extern service` tanımlar ve dilimi adres ile uzunluk olarak geçirir.
- `stats.c` iki C fonksiyonunu içerir.

Kurulu kütüphaneyi kullanmak için `c_sources` yerine örneğin `libs: ["z"]` yaz. Yerel klasörleri `lib_dirs` içine ekle. Paylaşılan kütüphane çalıştırma sırasında da bulunabilmelidir.
