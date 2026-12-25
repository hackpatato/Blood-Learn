# Örnek projeler

İlk denemen için [başlangıç rehberinden](../site/index.md) yararlan. Her örnek kendi paketinde çalışır. Proje sayfalarında derleme adımlarının ardından kaynak dosyalarını bulabilirsin.

## Başlangıç programları {#starter-programs}

`blood new hello` ile bir proje oluştur. Klasöre girip `blood check`, `blood test` ve `blood run` çalıştır. Daha küçük [tek dosyalı örneklerde](../skills/blood/examples/) komut satırı, giriş çıkış ve tür kullanımını inceleyebilirsin.

## Bağımsız uygulamalar {#standalone-examples-in-this-folder}

- [C kütüphanesi](c-library/README.md) ile C fonksiyonu çağır ve geri çağrı işle.
- [C içinden Blood](c-host/README.md) ile bir Blood kütüphanesini C programına bağla.
- [EasyRacer](easyracer/README.md) ile 15 eşzamanlılık senaryosunu karşılaştır.
- [LLM ağ geçidi](llm-gateway/README.md) ile 1.024 eşzamanlı akışı yerel olarak dene.

## Günlük API ölçümleri {#everyday-api-benchmark-apps}

Ana Blood deposunda [bench/everyday](../bench/everyday/README.md) klasörü bir görev uygulaması, veri dönüştürme süreci ve olay bildirim servisi içerir. Aşağıdaki denetimleri tam Blood deposunda çalıştır.

```sh
blood check bench/everyday/etl/ bench/everyday/todobackend/ bench/everyday/webhook-hub/
blood test bench/everyday/etl/ bench/everyday/todobackend/ bench/everyday/webhook-hub/
blood lint --json bench/everyday/etl/ bench/everyday/todobackend/ bench/everyday/webhook-hub/
```

Görev uygulamasını derleyip başlatmak için aşağıdaki komutları kullan. Geçerli klasörde `todos.db` oluşturulur.

```sh
blood build --dev bench.everyday.todobackend.main -o /tmp/todobackend
/tmp/todobackend
```
