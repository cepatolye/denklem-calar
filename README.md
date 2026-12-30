# Denklem Çalar

Seçtiğin şarkıyı notalara ayırır, matematik denklemleriyle çizer ve yeniden çalar. Şarkıcının sesini müzikten ayırıp perdesini saniyede 200 ölçümle çizer; kaç oktav gezdiğini, en tiz ve en pes notasını gösterir.

- Şarkıyı istersen 4 parçaya ayırır: şarkıcı, davul, bas, diğer çalgılar
- Kaydı en güçlü sinüslerinin toplamıyla yeniden çalar (Σ A sin(2πft + φ)), denklemlerde o anki sayılar yazar
- Dikey video (MP4): tek sinüsten başlayıp şarkıya dönüşen, paylaşmaya hazır görüntü
- Hız ve ton değiştirme, bölüm tekrarı, akor tahmini
- MP3, WAV, M4A, MIDI açar; başka uygulamadan "Paylaş" ile de şarkı alır
- Her şey telefonda çalışır, şarkı hiçbir yere gönderilmez
- İlk kullanımdan sonra internetsiz çalışır

Kurulum: https://cepatolye.github.io/denklem-calar/ adresini Chrome'da aç, ⋮ menüsünden "Ana ekrana ekle".

## Kullanılan açık kaynak parçalar

- Spotify Basic Pitch (Apache 2.0): nota çözücü
- Deezer Spleeter (MIT): şarkıcı, davul ve bas ayırma modelleri, 8 bite indirgenmiş ağırlıklar
- TensorFlow.js (Apache 2.0), @tonejs/midi (MIT)
- Signalsmith Stretch (MIT): hız ve ton, değiştirilmemiş dosya ger.js
- mp4-muxer (MIT): video dosyası, değiştirilmemiş dosya mp4.js
- lamejs (LGPL 3.0): MP3 kodlayıcı, değiştirilmemiş dosya lame.js
- STIX Two Text ve Albert Sans (SIL OFL)
