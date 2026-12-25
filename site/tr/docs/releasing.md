# Blood sürümü yayımlama

Ana Blood deposunda araçlar ve derleyici için ayrı GitHub Actions iş akışları vardır. Daha önce yayımlanmış bir dosya değiştirilmez.

## Araç sürümü {#release-a-tool}

Araçları ve hedeflerini `.github/release/tools.json` içinde bul. Uygulamanın `VERSION_TRIPLE` veya `VERSION` sabitini güncelle. `--version` çıktısını denetle. Önce `dev` dalında geliştirme kanalını, doğrulama sonrasında `production` dalında kararlı kanalı çalıştır.

## Derleyici sürümü {#release-the-compiler}

Sürüm `compiler/ir/version.blood` içinde tanımlanır. Etiket biçimi `v<version>` olur. Önce yayınlama kapalıyken arşivleri derleyip denetle. Her arşiv `tools/check-release-tarball.sh --strict` denetiminden geçmelidir. `std-store` belirli bir derleyiciye bağlı olduğu için imzalamayı önce tamamla.

```sh
gh workflow run compiler-release.yml --ref dev -f publish=true -f tag=v<version>
```

## Güvenlik {#security}

Derleme işleri salt okuma yetkisiyle çalışır. Yayınlama işleri ayrı `release` ortamını kullanır. Araçların yayımlanmasında kısa ömürlü OIDC kimlik bilgileri kullanılır.

## Başka bir depoda kullanma {#use-a-release-in-another-repository}

Kök `workspace.blood` veya `package.blood` dosyasında `toolchain: "X.Y.Z"` ile sürüm seç. `blood toolchain install`, `list`, `default` ve `use` komutlarıyla kurulu sürümleri yönet.

```powershell
pwsh -File tools/install/install.ps1 -Version X.Y.Z `
    -InstallRoot "$env:LOCALAPPDATA\Blood\toolchains\vX.Y.Z" -NoPathUpdate
```

```yaml
- uses: anomalyco/blood/.github/actions/setup-blood@v<version>
```
