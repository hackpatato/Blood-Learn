# LLM ağ geçidi

Bu ters vekil sunucu, `pkg/http` ile yanıtları geldikçe istemciye aktarır. Yerel test 1.024 akışı 65 saniye açık tutarak tüm parçaları denetler.

## Çalışma biçimi {#how-it-works}

Tek bir olay döngüsü tüm soketleri yönetir. Dört çalışan istekleri hazırlayıp `Outcome.Pipe` döndürür. Aktarım sürerken yeni istekleri alabilirler. `ClientTimeout.streaming()` toplam süreyi sınırlamaz, 60 saniye hareketsizlik sınırı koyar.

- `POST /v1/chat/completions` JSON gövdesini ve yetkilendirme başlığını iletir.
- `GET /v1/stream` sorgu parametrelerini ve yetkilendirme başlığını iletir.
- `GET /healthz` doğrudan `200 ok` döndürür.

## Derleme ve test {#build-and-test}

Yerel test dış ağ veya API anahtarı gerektirmez. Kısa denemenin ardından tam testi çalıştır.

```sh
cd examples/llm-gateway
./build.sh
./run.sh --streams 64 --duration-ms 3000 --interval-ms 500   # smoke test, about 3 seconds
./run.sh                                                     # full test, about 65 seconds
```

Başarılı bir çalıştırmanın son satırı şöyledir.

```
PASS streams=1024 peak=1024 workers=4 elapsed_ms=65120 chunks_each=13
```

`peak` aynı anda açık olan başarılı akış sayısının en yüksek değeridir. Testin geçmesi için tüm akışların 200 alması, parçaların doğru sırayla gelmesi ve bağlantıların düzgün kapanması gerekir. Çıkış kodu 0 başarı, 1 test hatası, 2 başlatma hatasıdır.

## Seçenekler {#options}

`--streams` akış sayısını, `--duration-ms` test süresini, `--interval-ms` parça aralığını belirler. Yerel test her akış için dört soket açar. İkili dosyayı doğrudan başlatırken açık dosya sınırını kontrol et.

## Gerçek bir sunucuya bağlanma {#proxy-to-a-real-upstream}

Aşağıdaki örnek 8080 portundan 9000 portuna yönlendirir. Bu yerel örnek kendi kimlik doğrulamasını veya TLS sonlandırmasını sağlamaz. Yalnızca yerel arabirimi dinler. HTTPS bağlantılarında kullanılan `pkg/tls` henüz bağımsız denetimden geçmemiştir.

```sh
./run.sh --serve --upstream http://127.0.0.1:9000 --port 8080
curl -N http://127.0.0.1:8080/v1/chat/completions -d '{"stream":true}'
```
