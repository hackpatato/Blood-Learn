# Mimari kurallar ve inceleme ölçütleri

Derleyicide bir kural değiştiğinde bu kuralın tek yetkili tanımını güncelle. Birden fazla yerde aynı hesabı yeniden üretmek tutarsız sonuçlara yol açabilir.

## Kuralların kaynakları {#where-each-rule-lives}

Kod adları ve görünürlük için [stil kılavuzuna](style.md), geliştirme komutları için [derleyici iş akışına](compiler-workflow.md), bellek modeli için [sahiplik kurallarına](features/ownership-spec.md) başvur.

## Temel kurallar {#core-invariants}

Bir ayrıştırıcı, çözümleyici veya analiz hatasını kaynağında düzelt. Test yardımcılarını üretim kodundan ayır. Sorgu üreticileri `R: Reads` üzerinde `Stage<R>` kullanır. Dosyanın bulunamaması dahil tüm okumaları sıralanmış `blood_core.CacheKey` içine kaydet. Ortamdan izlenmeyen girdi alma.

## Yetkili tanımları bulma {#canonical-owners}

Yeni yardımcı eklemeden önce `blood map` ve `blood show` ile mevcut tanımları bul. Sorgu sözleşmesi için `pkg/core/query.blood`, denetim kuralları için `compiler/lint/types.blood`, kod biçimlendirme için `compiler/print/` dizinini incele.

## Değişiklik incelemesi {#pr-review-checklist}

1. Yeni önbellek yerine mevcut sorgu altyapısı kullanılabiliyor mu?
2. Tüm girdiler, eksik dosyalar dahil, izleniyor mu?
3. Test değişen davranışı doğrudan kapsıyor mu?
4. Yeni dışa açık öğeler gerekli mi?
5. `blood check` ve `blood lint` geçti mi?
