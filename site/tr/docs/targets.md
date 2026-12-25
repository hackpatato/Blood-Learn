# Derleme hedefleri

`blood build` komutunda `--target` platformu, `--emit` çıktı türünü seçer. Kısa ad veya LLVM hedef tanımını kullanabilirsin.

## Desteklenen hedefler {#supported-targets}

Kısa ad | LLVM hedefi | Çıktılar
---|---|---
 `macos-arm64` | `aarch64-apple-darwin` | `exe`, `cdylib`, `staticlib`, `dylib`, `ir` 
 `macos-x64` | `x86_64-apple-darwin` | `exe`, `cdylib`, `dylib`, `ir` 
 `linux-x64` | `x86_64-unknown-linux-gnu` | `exe`, `cdylib`, `staticlib`, `dylib`, `ir` 
 `linux-arm64` | `aarch64-unknown-linux-gnu` | `exe`, `cdylib`, `staticlib`, `dylib`, `ir` 
 Tam ad gerekli | `x86_64-unknown-linux-musl` | `exe`, `staticlib`, `ir` 
 Tam ad gerekli | `aarch64-unknown-linux-musl` | `exe`, `staticlib`, `ir` 
 `windows-x64` | `x86_64-pc-windows-msvc` | `exe`, `cdylib`, `dylib`, `ir` 
 `windows-arm64` | `aarch64-pc-windows-msvc` | `exe`, `cdylib`, `dylib`, `ir` 
 `wasm32-unknown` | `wasm32-unknown-unknown` | `exe`, `cdylib`, `ir` 
 `wasm32-wasi` | `wasm32-wasip1` | `exe`, `cdylib`, `ir` 
 `ios-arm64` | `arm64-apple-ios17.4` | `staticlib`, `ir` 
 `ios-sim-arm64` | `arm64-apple-ios17.4-simulator` | `staticlib`, `ir` 
 `maccatalyst-arm64` | `arm64-apple-ios17.4-macabi` | `staticlib`, `ir` 
 `tvos-arm64` | `arm64-apple-tvos17.4` | `staticlib`, `ir` 
 `tvos-sim-arm64` | `arm64-apple-tvos17.4-simulator` | `staticlib`, `ir` 
 `visionos-arm64` | `arm64-apple-xros1.1` | `staticlib`, `ir` 
 `visionos-sim-arm64` | `arm64-apple-xros1.1-simulator` | `staticlib`, `ir` 
 `watchos-arm64` | `arm64-apple-watchos26.0` | `staticlib`, `ir` 
 `watchos-sim-arm64` | `arm64-apple-watchos10.4-simulator` | `staticlib`, `ir` 
 `android-arm64` | `aarch64-unknown-linux-android28` | `exe`, `cdylib`, `dylib`, `ir` 

## Alternatif adlar {#other-accepted-spellings}

`wasm32` hedefi `wasm32-unknown-unknown` olarak yorumlanır. `wasi` ve `wasip1` için `wasm32-wasip1` kullanılır. Linux üzerinde `amd64`, `arm64` ve dağıtıma özel adlar kabul edilir. Android varsayılan API düzeyi 28'dir.

## Notlar {#notes}

WebAssembly için `wasm-ld`, Apple uygulama hedefleri için macOS ve Xcode SDK gerekir. Android bağlama aşamasında `ANDROID_NDK_HOME`, `ANDROID_HOME` veya `BLOOD_CC` ayarla. Windows hedefleri deneyseldir. macOS sürümü için [varsayılanları](blood-defaults.md#macos-version) incele.
