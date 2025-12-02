# Quasar Mini Playground 🚀

Bu repo, **Quasar Framework**'ü ilk kez denerken hazırladığım küçük ama işlevli bir playground projesidir.  
Amaç: Hem Quasar bileşenlerini kurcalamak hem de görenlere _"bu adam Quasar'a girmeye başlamış"_ dedirtmek. 😄

## 🔧 Teknolojiler

- [Quasar Framework](https://quasar.dev) (Vue 3 tabanlı)
- Vue 3 Composition API (`<script setup>`)
- Quasar Layout (Header + Drawer)
- QCard, QInput, QSelect, QTabs, QTable, QChip, QDialog vs.

## 📂 Genel Yapı

- `src/layouts/MainLayout.vue`  
  Uygulamanın iskeleti: header + sidebar (drawer).  
  Sidebar'dan iki mini uygulama arasında geçiş yapılabiliyor.

- `src/pages/IndexPage.vue`  
  **Colorful Task Board** – renkli, filtreli basit bir görev panosu.

- `src/pages/DecisionPage.vue`  
  **Risk / Karar Değerlendirme** – üç seçeneği verimlilik/maliyet/risk üzerinden puanlayıp basit bir skor hesabı yapan mini karar destek ekranı.

- `src/css/app.scss`  
  Arka plan, kart ve animasyon gibi genel stil düzenlemeleri.

## 📝 1) Colorful Task Board

Basit ama göze hoş gelen bir ToDo uygulaması:

- Yeni görev ekleme
- Öncelik seçimi (Normal / Yüksek / Düşük)
- Filtreler:
  - Tümü
  - Aktif
  - Tamamlanan
  - Yüksek öncelik
- Renkli chip'ler, küçük animasyonlar

Bu ekran Quasar'ın:

- Form bileşenlerini (QInput, QSelect, QCheckbox)
- Küçük animasyonları
- Card + layout yapısını

nasıl rahat kullandırdığını gösteriyor.

## 📊 2) Risk / Karar Değerlendirme

Üç farklı seçeneği şu metriklerle kıyaslıyor:

- **Verimlilik** (0–10)
- **Maliyet** (0–10)
- **Risk** (0–10)

Hesaplanan skor:

```text
Skor = Verimlilik × 2 − Maliyet − Risk

```
## 🖼 Görseller

### Colorful Task Board
_Basit ama şık görev panosu_

![Colorful Task Board](src/assets/task-board.png)

### Risk / Karar Değerlendirme
_Üç seçenekli mini karar destek ekranı_

![Decision Helper](src/assets/decision-page.png)

