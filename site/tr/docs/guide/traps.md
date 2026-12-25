# Sık yapılan hatalar

Önce hatanın komut satırında, derleme sırasında veya program çalışırken oluştuğunu belirle.

## Komut satırı {#cli-and-refusals}

`blood --json check` yapılandırılmış tanılama verir. Paket veya çalışma alanı dışında `check`, `test` ve `build` komutları `no_project` hatasıyla 2 döndürür. `--frozen` kabul edilmiş bir sürüm istiyorsa önce `blood check` çalıştır.

## Çalışma zamanı hataları {#runtime-traps}

Yerel testler `blood trap: <code>` yazıp 1 döndürür. Derlenmiş programlar bu durumda 101, yakalanmamış hatada 1 döndürür. Tamsayı taşmasını, geçersiz kaydırma miktarını ve sıfıra bölmeyi kontrol et. `@overflow(wrap)` sıfıra bölmeye izin vermez.

## Kopyalama ve sahiplik {#clone-and-ownership-traps}

`Vec.get` kopya oluşturur. Ödünç almak için `get_view` kullan. Bir görünüm hâlâ kullanılacaksa asıl tamponu değiştirme. Gerekirse bağımsız veri oluştur veya son okumayı değişiklikten önce tamamla.

## Mevcut sınırlamalar {#not-here-yet}

İçe aktarma bildirimi yoktur. Hazır adların dışındaki öğeler için tam yolu yaz. `dyn`, ilişkili türler ve genel tür parametreli özellik metotları desteklenmez. Duruma göre `enum`, `<T: Trait>` veya hizmet katmanlarını kullan.
