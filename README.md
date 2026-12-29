# Denklem Çalar

Seçtiğin şarkıyı notalara ayırır, matematik denklemleriyle çizer ve yeniden çalar. Şarkıcının sesini müzikten ayırıp perdesini saniyede 100 ölçümle çizer; kaç oktav gezdiğini, en tiz ve en pes notasını gösterir.

- MP3, WAV, M4A, MIDI açar; başka uygulamadan "Paylaş" ile de şarkı alır
- Her şey telefonda çalışır, şarkı hiçbir yere gönderilmez
- İlk kullanımdan sonra internetsiz çalışır

Kurulum: https://cepatolye.github.io/denklem-calar/ adresini Chrome'da aç, ⋮ menüsünden "Ana ekrana ekle".

## Kullanılan açık kaynak parçalar

- Spotify Basic Pitch (Apache 2.0): nota çözücü
- Deezer Spleeter (MIT): vokal ayırma modeli, 8 bite indirgenmiş ağırlıklar
- TensorFlow.js (Apache 2.0), @tonejs/midi (MIT)
- lamejs (LGPL 3.0): MP3 kodlayıcı, değiştirilmemiş dosya lame.js
- STIX Two Text ve Albert Sans (SIL OFL)
