# EasyRacer ile 15 eşzamanlılık senaryosu

Bu [EasyRacer](https://github.com/jamesward/easyracer) uygulaması `std.tasks.PoolTasks` ve `pkg/http` kullanır. Her senaryonun kodu ayrı bir dosyadadır.

## Senaryoların işleyişi {#how-each-scenario-runs}

- **1–2** İki GET isteğini yarıştır. İkincisinde bağlantı hatasını işle.
- **3** Tek iş parçacığında 10.000 isteği `http.ClientReactorCore` ile yürüt. Yerel sunucu için `http://` kullan.
- **4–6** Bir saniyelik zaman sınırını ve başarısız HTTP durum kodlarını dene.
- **7–8** Yedek isteği üç saniye geciktir ve kaynakların kapanmasını `defer` ile yönet.
- **9** On yanıtı tamamlanma sırasıyla işle.
- **10** İşlemci yükünü Linux üzerinde `/proc/self/stat` ile ölç ve işleri iptal et.
- **11–12** İç içe yarışları ve yeniden deneme beklerken iptali dene.
- **13–14** Eşzamanlı görev sayısını onla sınırla. Zaman aşımından sonra yeniden dene.
- **15** İlk hatada diğer dört isteği en geç 500 milisaniye içinde iptal et.

## Derleme ve doğrulama {#build-and-verify}

`blood` komutunun erişilebilir olduğundan emin ol. Yerel testler 10. senaryo dışındaki senaryoları kapsar. Aşağıdaki betik Docker ile sunucuyu başlatıp tüm senaryoları sırayla doğrular.

```sh
examples/easyracer/build.sh /tmp/easyracer
docker run --rm -d --name easyracer-srv --ulimit nofile=65536:65536 -p 8080:8080 -e EASYRACER_SEED=demo ghcr.io/jamesward/easyracer
ready=0
for _ in $(seq 1 100); do
    if docker logs easyracer-srv 2>&1 | grep -q "Started server"; then ready=1; break; fi
    if [ "$(docker inspect -f '{{.State.Running}}' easyracer-srv 2>/dev/null || echo false)" != "true" ]; then break; fi
    sleep 0.2
done
[ "$ready" = 1 ] || { echo "server failed to start" >&2; exit 1; }
ulimit -n 65536
failed=0
for n in $(seq 1 15); do
    printf '%2d: ' "$n"
    /tmp/easyracer "$n" http://127.0.0.1:8080 || failed=1
    if [ "$n" = 3 ]; then sleep 5; fi
done
docker stop easyracer-srv
exit "$failed"
```
