# Masaüstü ve terminal arayüzleri

Masaüstü pencereleri için `pkg/ui`, terminal uygulamaları için `pkg/tui` kullan. Durumu, çizimi ve mesajların işlenmesini ayrı tut.

## Uygulama {#the-app}

`ui.app.run` başlangıç durumunu ve iki geri çağrıyı alır. `draw` güncel durumu okuyarak görünümü oluşturur. `on` mesajı tüketir, durumu değiştirir ve komut üretebilir. Kendi olay döngünde `ui.dispatch` kullan. Mesaj işleyicisinin dışındaki değişikliklerde `w.invalidate()` çağır.

```blood
@derive(Copy, Eq) pub enum Msg { Flip }
@derive(Copy) pub struct Prefs { checked: bool = false }
fn draw(s: Prefs, mut v: ui.View<Msg>) {
    v.col("s", ui.Box { gap: 8.0 }) { mut v => ui.kit.switch(mut v, "s", "On", s.checked, Msg.Flip, .Dark) }
}
fn on(mut s: Prefs, move msg: Msg, mut _cmds: ui.Cmds<Msg>) { match move msg { Msg.Flip => s.checked = !s.checked } }
pub fn main() -> u8 { provide { ui.WindowHost } { ui.app.run("Prefs", 320.0, 200.0, Prefs {}, draw, on) } }
```

## Metin alanları {#text-fields}

Basit girişlerde `v.field(key, label, value, spec, send)` yeterlidir. Her alana kararlı bir `ui.Id` ver. Düzenlemeyi kendin yönetmek için `ui.TextField`, `v.text_field` ve `f.apply_change(change)` kullan.

## Pencere döngüsü ve testler {#window-loop-and-tests}

`ui.app.run` düzgün kapanışta 0, pencere açılamadığında 2 döndürür. Birden fazla pencere için `ui.app.Runner.open` ile başlayıp `defer r.close()` ekle. `ui` ve `ui.app` bağımlılıklarına gerekli FFI izinlerini tanımla.

## Terminal arayüzleri {#terminal-uis}

`pkg/tui` hücre tabanlı yerleşim, odak, bileşenler ve `View<Msg>` sunar. Masaüstü veya GPU bağımlılığı gerektirmez. Etkileşimleri `TestApp` ile dene.
