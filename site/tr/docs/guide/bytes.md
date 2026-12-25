# Baytlar, dilimler ve metin

Girdiyi `[u8]` olarak ödünç al, çıktıyı `std.bytes.Bytes` içinde oluştur ve `into_vec()` ile kopyalamadan döndür. `str` UTF-8 metin tutar.

## Görünümler ve dilimler {#views-and-slices}

`b"..."` sabit uzunlukta bayt dizisidir. `xs[..2]` ilk iki elemanı, `xs[1..]` ilkinden sonraki elemanları gösterir. Yazılabilir bir aralık için `b.slice_mut(from, to)` kullan.

## Sahiplik ve kopyalar {#ownership-and-copies}

`Bytes.from_vec(move v)` ve `b.into_vec()` belleğin sahipliğini aktarır. `b.to_str()` UTF-8 doğrulaması yapıp sahipli metin döndürür. `Bytes.into_str(move b)` doğrulama sonrasında aynı belleği kullanır.

## UTF-8 doğrulama {#bytes-and-utf-8}

`Bytes.with_capacity(n)` boş tampon ayırır. `Bytes.zeroed(n)` uzunluğu n olan sıfırlarla dolu tampon oluşturur. `validate_utf8(d)` bellek ayırmadan doğrular. Geçersiz dizileri U+FFFD ile değiştirmek için `from_utf8_lossy` kullan.

## Arama ve karşılaştırma {#scan-and-compare}

`find_byte` ve `find` başlangıç dahil, bitiş hariç arar. Eşleşme yoksa bitiş konumunu döndürür. `next_line(src, mut at)` satır sonunu ayıklar ve boş satırları korur. Ortak önek uzunluğu için `common_prefix_len` kullan.

## Ham giriş ve çıkış {#raw-io}

`Fs.read_into(path, mut data)?` tamponun sonuna ekler. Öncekini silmek için önce `data.clear()` çağır. `Stdio.write_out` otomatik satır sonu eklemez.

## Okuyucu ve yazıcı {#reader-writer-bindpack}

`Reader.new(src)` girdiyi ödünç alır. `take(n)` ve `skip(n)` başarısız olunca konumu değiştirmez. `Writer` ile `push_u32_le` veya `push_u32_be` kullanarak bayt sırasını açıkça seç. `bind.Pack` işaretli sayılar için ZigZag kullanır.

## Çerçeveleme {#framing}

Önce `let at = out.len()` ile konumu sakla ve `out.push_u32_be(0)` ile yer ayır. Veriyi ekledikten sonra `out.put_u32_be(at, length)` ile uzunluğu yaz. `consume(count)` sonrasında kayıtlı konumları güncelle.
