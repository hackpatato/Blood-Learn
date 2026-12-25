# C ile etkileşim ve WebAssembly

Blood kodundan C çağırabilir veya Blood fonksiyonlarını başka bir programın çağırabileceği biçimde dışarı açabilirsin.

## C fonksiyonu çağırma {#imports-extern-service}

`extern service Name { fn op(p: T) -> R = "c_symbol" }` ile C simgesini bildir. Pakette kullanılacak simgeleri ve C kaynaklarını tanımla. [C kütüphanesi örneği](../../examples/c-library/README.md) bir dilimi adres ve uzunluk olarak geçirir.

## Blood fonksiyonu dışa aktarma {#exports-export-c-fn}

`@export("f")` C tarafının göreceği adı belirler. Dışa aktarılan fonksiyon genel tür parametresi veya `fails` kullanamaz. Ortak işlemleri sıradan bir fonksiyonda tut. [C çağırıcı örneğini](../../examples/c-host/README.md) incele.

## Veri düzeni {#abic-bindpack}

`@repr(C)` ile tanımlanmış yapı ve birleşimler C bellek düzenini izler. Birleşim alanları aynı başlangıç konumunu paylaşır. `abi.C` ile bellek düzenini, `bind.Pack` ile kodlanmış bayt gösterimini yönet.

```blood
@repr(C) @derive(abi.C, Copy)
pub struct Quad {
    rect: simd<f32, 4>
    color: u32
}
```

## Derleme {#builds}

`blood build` komutuna `--emit staticlib` ekleyerek statik kütüphane üret. Desteklenen hedeflerde `--emit cdylib` kullanabilirsin. `--emit-header words.h` C bildirimlerini üretir. [Hedef listesini](../targets.md) kontrol et.

## WebAssembly {#webassembly}

`blood build app.main --target wasm32-wasip1 -o app.wasm` ile WASI çıktısı üret. Tarayıcı için `wasm32-unknown-unknown` ve `--emit cdylib` kullanılabilir. Görev havuzu tek iş parçacığında çalışır. SIMD128 varsayılan olarak açıktır.
