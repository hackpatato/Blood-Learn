# Çalışma zamanı ve standart kütüphane

Bu sayfa Blood tarafından seçilen varsayılanları ve hangi ayarlarla değiştirilebildiklerini açıklar.

## Haritalar {#maps}

`std.Map`, `std.Set` ve `std.OrderedMap` rastgele başlangıç değeri kullanmaz. Bu seçim yineleme sırasını tekrarlanabilir kılar ve derleme sırasında kullanıma izin verir. Dışarıdan gelen anahtarlarda çakışmalar performansı etkileyebilir.

## Bellek {#memory}

Çöp toplayıcı veya gizli referans sayacı yoktur. `Shared`, `Channel` ve `Sink` gibi paylaşılan türler referansları sayar. En fazla 23 baytlık metinler ayrıca bellek ayırmadan saklanabilir.

## İşlemci {#cpu}

x86-64 varsayılanı AVX2 içeren `x86-64-v3` düzeyidir. Daha eski işlemciler için `BLOOD_CPU=x86-64` seç. Linux ARM64 üzerinde `armv8.2-a`, Apple silicon üzerinde `apple-m1` hedeflenir.

## macOS sürümü {#macos-version}

Varsayılan alt sınır macOS 15.0'dır. `MACOSX_DEPLOYMENT_TARGET` ile 14.4 veya daha yeni bir sürüm seçebilirsin. Daha düşük veya okunamayan değerlerde varsayılan korunur.

## Kaynak bütçeleri {#budgets}

`@budget` ile bir fonksiyon veya sabit için `max_steps`, `max_heap_allocs` ve `max_buffer_copies` sınırlarını ayarla. Testte kullanmak için denetlenen işlemi bir yardımcı fonksiyona taşı.

## Paket izinleri {#what-a-package-may-do}

Çalışma alanında sınırlandırılacak her paketin `package.blood` dosyasında `caps` tanımla. Bu alan paketin sağlayabileceği ve devredebileceği yetkileri ve `main` gereksinimlerini sınırlar. Çağıranın sağladığı hizmetleri ayrıca değerlendir.

## TLS {#tls}

Depodaki belgelere göre `pkg/tls` ve `pkg/tls/io` TLS 1.3 ve X.509 doğrulaması uygular. TLS 1.2 ve sertifika iptal denetimi desteklenmez. Uygulama bağımsız güvenlik denetiminden geçmemiştir.

## Önceden derlenmiş standart kütüphane {#the-prebuilt-standard-library}

`blood` yanında `std-store` diziniyle gelir. Blood deposu içinde yerel `std/` kaynakları kullanılır. Başka bir kopya seçmek için `BLOOD_STD_STORE=DIR` tanımla.
