## Blood nedir?

Blood, bellek güvenliğini derleme sırasında denetleyen bir sistem programlama dilidir. Derleyici, bir değeri kimin değiştirebileceğini ve ödünç alınan verinin ne kadar süre kullanılabileceğini takip eder. Yaşam sürelerini elle belirtmen gerekmez.

## İlk programın {#ilk-programin}

Bir `hello.blood` dosyası oluştur ve aşağıdaki kodu ekle. Program, terminale kısa bir selamlama yazar.

```blood
namespace hello

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Merhaba, Blood!\n")?
}
```

`needs` programın kullandığı hizmetleri, `fails` ise döndürebileceği hataları belirtir. Satır sonundaki `?`, yazma işlemi başarısız olursa hatayı çağırana iletir.

## Programı çalıştır {#programi-calistir}

[Blood araçlarını](https://github.com/anomalyco/blood/releases/latest) ve Clang 16 veya üzerini kurduktan sonra dosyanın bulunduğu dizinde şu komutu çalıştır.

```sh
blood run hello.blood
```

Terminalde `Merhaba, Blood!` çıktısını görmelisin.

## Proje oluştur {#proje-olustur}

Birden fazla dosya ve test kullanacağında yeni bir paket oluştur. Aşağıdaki komutlar proje iskeletini oluşturur, kodu denetler ve testleri çalıştırır.

```sh
blood new hello
cd hello
blood check
blood test
blood run
```

## Sonraki adımlar {#sonraki-adimlar}

- [Dil temelleri](../docs/guide/language.md) ile türleri, fonksiyonları ve döngüleri öğren.
- [Sahiplik ve bellek](../docs/guide/ownership.md) bölümünde aynı veriyi okuma, değiştirme ve taşıma kurallarını incele.
- [Örnek projeler](../examples/README.md) arasından bir uygulama seç ve kaynak kodunu incele.
