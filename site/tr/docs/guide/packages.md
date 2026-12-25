# Paketler ve kütüphaneler

Her paketin bir `package.blood` dosyası vardır. Birden fazla paketi `workspace.blood` ile grupla. Paketlerin içeriğini `blood show` ve `blood map` ile incele.

## Paket bildirimi {#manifest-packageblood}

`entry`, `blood run` için varsayılan programı seçer. `deps` çalışma bağımlılıklarını, `test_deps` test bağımlılıklarını tanımlar.

```blood
Package {
    name: "app"
    entry: "app.main" // `blood run` starts this
    deps: [
        Dep { name: "regex", source: .Blood }
        Dep { name: "http", source: .Blood, caps: [.Clock, .Fs, .Net, .Process, .Random, .Scheduler] }
    ]
    test_deps: [Dep { name: "verify", source: .Blood }]
    grants: [
        Grant { via: ["http", "schedule"], caps: [.Clock] }
        Grant { via: ["http", "tls"], caps: [.Fs] }
        Grant { via: ["http", "tls.io"], caps: [.Fs, .Net] }
    ]
}
```

`.Blood` kaynağı derleyicinin sürüm etiketini, `.Path` yerel bir klasörü kullanır. `caps` ile dosya, ağ ve süreç erişimini sınırla. Kendi çalışma alanında kısıtlamak istediğin her pakette bu alanı tanımla. C çağrıları için [FFI izinlerini](ffi.md) incele.

## Çalışma alanı ve testler {#workspace-and-tests}

`members` zorunludur. `pkg/*` tek düzeyi, `pkg/**` tüm alt klasörleri kapsar. Testleri ilgili dosyanın yanında `foo_tests.blood` adıyla tut. `batches` tanımlarsan test dosyalarını da ekle. Bir dosyayı ilk eşleşen grup alır.

```blood
Workspace { members: ["app", "pkg/*"] }
```

Yeni proje için `blood new hello`, kütüphane için `blood new mylib --lib` çalıştır. Proje dizininde `blood check` ve `blood test` ile doğrula.

## Bağımlılık yönetimi {#blood-pkg}

Paketleri Git deposu ve sürüm etiketiyle paylaşabilirsin. Örneğin `github:owner/mylib@v0.1.0` belirli bir sürümü seçer. Paket bir alt klasördeyse `--path` ekle.

```sh
blood pkg add csv                      # one of Blood's own packages
blood pkg add github:owner/repo@v1.0.0 # a Git tag or 40-hex SHA
blood pkg add ../local-lib             # a workspace member
blood pkg remove NAME [--test] [--dry-run]
blood pkg update [NAME] [--dry-run] [--offline]
blood pkg lock [--offline]
blood pkg fetch [--offline]
blood pkg why NAME
blood pkg info NAME
```

## Derleyici sürümü {#compiler-version}

Çalışma alanının `toolchain` alanıyla derleyici sürümünü sabitle. Tek başına çalışan paketlerde bu ayar `package.blood` dosyasına yazılır.

```sh
blood toolchain use X.Y.Z      # write the pin
blood toolchain install X.Y.Z  # download a version
blood toolchain default X.Y.Z  # point ~/.blood/bin/blood at an installed version
blood toolchain list           # * marks the version you're running
```

## Ortam değişkenleri {#environment-variables}

- `BLOOD_TOOLCHAIN_REPO` derleyici deposunu seçer. Varsayılan değer `anomalyco/blood` olur.
- `BLOOD_PKG_OFFICIAL_REPO` resmî paketlerin kaynak adresini değiştirir.
- `BLOOD_PKG_CACHE` paket önbelleğinin yerini belirler.
- `BLOOD_STD_STORE` önceden derlenmiş standart kütüphanenin konumudur.

[Paketlerin tam listesi](../../pkg/README.md)
