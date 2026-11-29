* ============================================================.
* 1108308 ANKET METODOLOJISI - ORNEK RAPOR ANALIZLERI.
* Veri: SM_Sample_Data.csv (egitim amacli kurgusal veri).
* Surum: IBM SPSS Statistics 27.
* Kullanim: Bu dosyayi SPSS'te acin, Run > All ile hepsini calistirin.
* ============================================================.

* ADIM 0. VERIYI ACMA.
* SM_Sample_Data.csv dosyasini SPSS'te menuden acin:
* File > Open > Data > Files of type: CSV (*.csv) > dosyayi secin > Open.
* Text Import Wizard acilir. Ayirici (delimiter) olarak YALNIZCA Comma isaretli olmalidir;
* Space (bosluk) isaretliyse kaldirin.
* Ondalik isareti (decimal symbol) olarak Period (nokta) secilmelidir; Comma secilirse ondalikli sayilar bos okunur.
* Veri dosyasinda bosluk iceren cevaplar alt cizgiyle yazilmistir (ornek: 3._sinif_ve_ustu).
* Degisken adlarinin ilk satirdan okundugundan ve uyku_saati degiskeninin sayi olarak geldiginden emin olun.
* Veri acildiktan sonra bu dosyanin tamamini Run > All ile calistirin.

* ADIM 1. METIN DEGISKENLERINI SAYIYA CEVIRME (gruplama testleri icin).
* Alfabetik sira: Erkek=1 Kadin=2 / 1._sinif=1 2._sinif=2 3._sinif_ve_ustu=3 / Ev_veya_aile_yani=1 Yurt=2.
AUTORECODE VARIABLES=cinsiyet sinif barinma
  /INTO cins_k sinif_k barinma_k
  /PRINT.

* ADIM 2. TERS MADDELERI CEVIRME (yeni puan = 6 - eski puan).
COMPUTE M2_t = 6 - M2.
COMPUTE M4_t = 6 - M4.
COMPUTE M6_t = 6 - M6.
EXECUTE.

* ADIM 3. OLCEK PUANI (alti maddenin ortalamasi).
COMPUTE sag = MEAN(M1, M2_t, M3, M4_t, M5, M6_t).
VARIABLE LABELS sag 'Psikolojik saglamlik puani'.
EXECUTE.

* ADIM 4. ORNEKLEM PROFILI (Tablo 2).
FREQUENCIES VARIABLES=cinsiyet sinif barinma
  /ORDER=ANALYSIS.

* ADIM 5. GUVENIRLIK VE MADDE ANALIZI (Tablo 3 ve Tablo 4).
RELIABILITY
  /VARIABLES=M1 M2_t M3 M4_t M5 M6_t
  /SCALE('Kisa Psikolojik Saglamlik Olcegi') ALL
  /MODEL=ALPHA
  /SUMMARY=TOTAL.

* ADIM 6. BETIMSEL ISTATISTIKLER (Tablo 5).
DESCRIPTIVES VARIABLES=sag uyku_saati
  /STATISTICS=MEAN STDDEV MIN MAX SKEWNESS KURTOSIS.

* ADIM 7. NORMALLIK (Tablo 6, Shapiro-Wilk satirlari).
EXAMINE VARIABLES=sag BY cins_k
  /PLOT NPPLOT
  /STATISTICS NONE
  /NOTOTAL.
EXAMINE VARIABLES=sag BY sinif_k
  /PLOT NPPLOT
  /STATISTICS NONE
  /NOTOTAL.
EXAMINE VARIABLES=uyku_saati
  /PLOT NPPLOT
  /STATISTICS NONE.

* ADIM 8. HIPOTEZ 1: BAGIMSIZ ORNEKLEM T TESTI (Tablo 7; Levene de bu ciktida).
* GROUPS=cins_k(2 1): once Kadin (2), sonra Erkek (1).
T-TEST GROUPS=cins_k(2 1)
  /VARIABLES=sag
  /ES DISPLAY(TRUE)
  /CRITERIA=CI(.95).

* ADIM 9. HIPOTEZ 2: TEK YONLU ANOVA + TUKEY (Tablo 8 ve Tablo 9; Levene de bu ciktida).
ONEWAY sag BY sinif_k
  /ES=OVERALL
  /STATISTICS DESCRIPTIVES HOMOGENEITY
  /POSTHOC=TUKEY ALPHA(0.05).

* ADIM 10. HIPOTEZ 3: KI-KARE BAGIMSIZLIK TESTI (Tablo 10).
* PHI secenegi Cramer V degerini verir; EXPECTED beklenen frekanslari gosterir.
CROSSTABS
  /TABLES=sinif BY barinma
  /FORMAT=AVALUE TABLES
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT EXPECTED ROW
  /COUNT ROUND CELL.
