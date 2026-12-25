# Windows üzerinde Blood

Bu adımlar x86-64 Windows üzerinde kaynak koddan ilk derleyiciyi oluşturma ve kurma sürecini açıklar.

## Gereksinimler {#what-you-need}

64 bit Windows 10 veya 11, Clang 16 veya üzeri, `lld-link.exe`, C++ masaüstü bileşenleriyle Visual Studio Build Tools, Windows SDK ve PowerShell 7 kullan. AVX2 olmayan işlemcilerde `BLOOD_CPU=x86-64` seç. Depoyu LF satır sonlarıyla al.

```powershell
git clone -c core.autocrlf=false -c core.eol=lf -c core.symlinks=false https://github.com/anomalyco/blood.git
```

## Kaynaktan derleme {#build-it-from-source}

Önce Blood çalışan macOS, Linux veya WSL2 sisteminde LLVM ara gösterimini üret.

```sh
blood load --stage-only .
blood build blood.drive.main --emit-ir --target x86_64-pc-windows-msvc -o ir-win
```

`ir-win` klasörünü Windows'a taşı. Visual Studio x64 Native Tools komut isteminde PowerShell açıp ilk derleyiciyi oluştur.

```powershell
powershell -File ir-win\bootstrap.ps1
$seed = (Resolve-Path .\ir-win\blood0.exe).Path
```

Windows'taki depoda derleyiciyi, standart kütüphaneyi ve geliştirme aracını oluştur.

```powershell
& $seed load --stage-only .
& $seed build blood.drive.main -o .\blood.exe
.\blood.exe build --std-store .\std-store
$env:BLOOD_STD_STORE = (Resolve-Path .\std-store).Path
.\blood.exe build bdev.main -o .\bdev.exe
$env:PATH = (Get-Location).Path + ';' + $env:PATH
```

Aynı derleyicinin yeniden üretilebildiğini doğrulamak için son iki aşamanın çıktılarını karşılaştır.

```powershell
.\bdev.exe bootstrap --seed .\blood.exe --out-dir .\target\bootstrap
```

## Kurulum {#install-it}

Bir sürümü kurmak için resmî `tools/install/install.ps1` dosyasını indirip incele ve `pwsh -File install.ps1 -Version latest` çalıştır. Yerel derlemede ise aşağıdaki komutlarla arşiv oluşturup kur.

```powershell
$version = ((& .\blood.exe --version) -split '\s+')[1]
pwsh -File tools/install/package-windows.ps1 -Version $version -BloodExe .\blood.exe `
    -BdevExe .\bdev.exe -StdStoreDir .\std-store -OutDir .\dist
pwsh -File tools/install/install.ps1 -ArchivePath "dist\blood-$version-windows-x86_64.zip" `
    -ChecksumsPath dist\SHA256SUMS.txt
```

Kurulum arşivi doğrular ve kullanıcı yoluna `bin` klasörünü ekler. Yeni terminal aç ve önceki `BLOOD_STD_STORE` ayarını kaldır.

## Program yazma {#write-a-program}

Yeni bir proje oluşturup örneği çalıştır. Aşağıdaki komutlar Windows terminalinde kullanılabilir.

```powershell
blood new hello
cd hello
blood test
blood build hello.main -o hello.exe
.\hello.exe
```

```powershell
blood build my_lib --emit cdylib --emit-header my_lib.h -o my_lib.dll
```

## Değişikliği doğrulama {#check-a-change}

`std/os/sys_abi_tests.blood` yapı düzenlerini ve sabitleri Windows SDK başlıklarıyla karşılaştırır. Değişiklikten sonra ilgili testleri çalıştır.

```powershell
pwsh -File tools/verify/windows-abi/run_proof_windows.ps1 -BloodExe C:\path\to\blood.exe
```

## Kaynak konumları {#where-the-code-is}

İşletim sistemi tanımlarını `std/os/`, dağıtım betiklerini `tools/install/`, Windows derleme denetimlerini `.github/workflows/windows.yml` içinde incele.
