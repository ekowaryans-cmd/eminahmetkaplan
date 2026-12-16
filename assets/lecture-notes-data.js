/* ===========================================================
   LECTURE NOTES DATA
   You do not need to edit this file during the semester.

   A week appears on the website automatically as soon as its
   notes PDF is uploaded with the correct file name, e.g.
     notes/data-analytics/DA_Week01_Notes.pdf
     notes/survey-methodology/SM_Week01_Notes.pdf
   Other files of that week (code, data) appear next to it if
   they are uploaded with the names listed under "files" below.
   =========================================================== */
window.LECTURE_NOTES = {

  "data-analytics": {
    title: "Data Analytics",
    term: "Fall 2026",
    code: "1108303",
    schedule: "Mondays, 09:30-12:15",
    facts: [
      ["Course code", "1108303"],
      ["Credits", "3+0+0 · 3 credits · 5 ECTS"],
      ["Type", "Compulsory"],
      ["Class", "Mondays, 09:30-12:15 · Room D-02"],
      ["Office hours", "Mondays and Tuesdays, 13:30-14:30"]
    ],
    summary: "The path from raw data to a model-ready analytical base table: data quality checks, missing values and outliers, numerical and categorical transformations, joining tables, features from dates and text, leakage prevention and the audit of relationships between variables.",
    page: "data-analytics.html",
    folder: "notes/data-analytics/",
    prefix: "DA",
    files: [
      { suffix: "Notes", ext: "pdf", label: "Study notes" },
      { suffix: "Code",  ext: "py",  label: "Python script" },
      { suffix: "Data",  ext: "csv", label: "Dataset" },
      { suffix: "Data",  ext: "zip", label: "Data files" }
    ],
    documents: [],
    protectedNote: "Study notes (PDF) are password-protected. The password is announced in class.",
    /* Free editions published online by the authors themselves. */
    resources: [
      { title: "Feature Engineering and Selection: A Practical Approach for Predictive Models",
        authors: "Max Kuhn & Kjell Johnson",
        note: "Free online edition by the authors",
        url: "https://feat.engineering/" },
      { title: "Python for Data Analysis (3rd ed.)",
        authors: "Wes McKinney",
        note: "Free online edition by the author",
        url: "https://wesmckinney.com/book/" }
    ],
    weeks: [
      { week: 1, date: "28 September 2026",
        title: "From business problem to analytical table",
        detail: "Prediction, description and effect questions; the analytical base table (ABT); prediction subject; observation, feature and target; induction; the prediction moment (t₀) and data leakage.",
        reading: "KMD 2.1-2.4 (especially 2.4.3)" },
      { week: 2, date: "5 October 2026",
        title: "Where data come from",
        detail: "Data dictionary; unit of observation; tidy data; cross-sectional, time-series and panel structures; selection bias; databases and open data sources.",
        reading: "KMD 2.4.1-2.4.2; McKinney 6" },
      { week: 3, date: "12 October 2026",
        title: "The data quality report",
        detail: "Missing rate; cardinality; central tendency and dispersion; quartiles and IQR; Tukey outlier fences and box plots; hidden missing codes; standard error of a proportion.",
        reading: "KMD 3.1-3.4; FES 4; McKinney 5.3",
        assignment: {
          label: "Assignment 1",
          title: "Data quality report and analytical base table draft",
          due: "26 October 2026, start of class",
          dueISO: "2026-10-26T23:59:59+03:00",
          note: "Instructions, submission rules and grading criteria are in the assignment PDF.",
          files: [
            { file: "DA_Assignment01.pdf", label: "Assignment 1", ext: "pdf" },
            { file: "DA_Assignment01_Data.csv", label: "Assignment data", ext: "csv", download: "odev1_veri.csv" }
          ]
        } },
      { week: 4, date: "19 October 2026",
        title: "Process and leakage",
        detail: "Train-test split; k-fold cross-validation; random, subject-based and time-based splitting; two types of leakage; class imbalance and the base rate.",
        reading: "KMD 9.3, 9.4.1; PF Ch. 5; FES 3.3, 3.4, 3.8, 9.2" },
      { week: 5, date: "26 October 2026",
        title: "Missing data",
        detail: "Missingness mechanisms; complete-case analysis; mean and median imputation; the effect of imputation on variance (algebraic derivation); missingness indicator; structural missingness.",
        reading: "KMD 3.4.1; FES 8",
        assignment: {
          label: "Assignment 2",
          title: "Splitting, missing data and numerical transformations",
          due: "9 November 2026, start of class",
          dueISO: "2026-11-09T09:30:00+03:00",
          note: "Instructions, submission rules and grading criteria are in the assignment PDF.",
          files: [
            { file: "DA_Assignment02.pdf", label: "Assignment 2", ext: "pdf" },
            { file: "DA_Assignment02_Data.csv", label: "Assignment data", ext: "csv", download: "odev2_veri.csv" }
          ]
        } },
      { week: 6, date: "2 November 2026",
        title: "Numerical transformations",
        detail: "Min-max scaling; z-score standardisation; clipping; the Box-Cox family and the log transformation; Euclidean distance and the effect of scale on distance.",
        reading: "KMD 3.6.1, 3.4.2, 5.4.3, 5.5; FES 6, 6.1; APM 3.2-3.3; McKinney 7.2" },
      { week: 7, date: "9 November 2026",
        title: "Review and problem solving",
        detail: "Thirteen questions on one shared table covering Weeks 1-6 (calculation, choice, fault-finding and code reading), each with the formula given and a short concept reminder; formula card; midterm rehearsal.",
        reading: "Notes for Weeks 1-6" },
      { week: 9, date: "30 November 2026",
        title: "Categorical variables",
        detail: "Nominal, ordinal and binary variables; why label encoding creates a false order and false distances; indicator (dummy) variables and the k-1 rule with a reference category; ordinal encoding and the alphabetical order trap; frequency ratio and merging rare categories into \"Other\" using training data only; unseen categories and column alignment.",
        reading: "KMD 2.4.1, 7.4.3; FES 5, 5.1-5.3, 5.5; APM 3.5, 3.6, 3.8" },
      { week: 10, date: "7 December 2026",
        title: "Joining tables",
        detail: "Unit of observation and one row per prediction subject; summarising transactions per customer (count, sum, mean) and why a mean over zero transactions is undefined; inner, left and outer joins and how many rows each returns; key mismatch and orphan records; row explosion and one-to-one or many-to-one join checks; three checks after every join.",
        reading: "McKinney 8.2, 10.1-10.2; KMD 2.3, 2.4.2, 2.4.3, 2.4.5" },
      { week: 11, date: "14 December 2026",
        title: "Dates and text",
        detail: "Conversion to date type and format strings; date parts and day of the week; duration between two dates; time window checks; text cleaning; keyword indicators.",
        reading: "McKinney 11.1-11.3, 7.4; KMD 2.4.1-2.4.3; FES 5.6" },
      { week: 12, date: "21 December 2026",
        title: "Relationships between variables",
        detail: "Pearson correlation and the correlation matrix; what correlation cannot see (non-linear relationships, causation); twin columns and multicollinearity; VIF (variance inflation factor); columns that are suspiciously strong predictors of the target: retroactively updated fields, the target in disguise, and columns that record the company's past decisions (endogeneity); filter methods, chance findings and the Bonferroni correction; a seven-question relationship audit for the semester.",
        reading: "KMD 2.4, 3.5.1-3.5.2; APM 3.5, 19.4; McKinney 5.3",
        notice: "Assignment 3 is now available (see the box below). It is a rehearsal for the final exam: the final exam will be held in the computer lab in Spyder in exactly the same format. You copy each code from the code list into the matching blank of the script, run the cell, and write the code number, the number you read from the output and a one-sentence comment on the answer sheet. The command card may be brought to the final exam. Fill in the answer sheet on your computer (handwritten sheets are not accepted) and e-mail it as Word or PDF to eminahmet@kmu.edu.tr by 28 December 2026, 09:30; we will solve the assignment together in that class.",
        assignment: {
          label: "Assignment 3",
          title: "End-to-end data preparation in Spyder (final exam rehearsal)",
          due: "28 December 2026, 09:30, by e-mail",
          dueISO: "2026-12-28T09:30:00+03:00",
          note: "Download the assignment PDF and the data package (zip). Unzip the package and open odev3_betik.py in Spyder from the Odev3_Veri folder; the data files must be in the same folder. Run the solved example cell first. Each of the eight sections (Weeks 2-12) reads its own file, so a mistake in one section does not affect the others. The code list has 21 lines: 16 are correct and 5 run without error but give a wrong result. The command card summarises the commands from the weekly demo scripts and may be used in the final exam. Instructions, the answer sheet and grading criteria are in the assignment PDF; the Word version is the same document, so you can fill in the answer sheet on your computer. Submission: e-mail the completed file (Word or PDF) to eminahmet@kmu.edu.tr by 09:30 on 28 December 2026; file name Odev3_StudentNo_NameSurname.docx (or .pdf); subject line 1108303 Ödev 3, Student No. Handwritten sheets are not accepted; e-mails arriving after 09:30 are not graded. This assignment adds at most 10 points to the final exam grade.",
          files: [
            { file: "DA_Assignment03.pdf", label: "Assignment 3", ext: "pdf" },
            { file: "DA_Assignment03.docx", label: "Assignment 3 (Word, editable)", ext: "docx", download: "Odev3.docx" },
            { file: "DA_Assignment03_Data.zip", label: "Data package and script", ext: "zip", download: "Odev3_Veri.zip" },
            { file: "DA_Command_Card.pdf", label: "Command card", ext: "pdf", download: "Komut_Karti.pdf" }
          ]
        } },
      { week: 13, date: "28 December 2026",
        title: "Assignment solution session",
        detail: "Solving Assignment 3 together step by step; preparation for the final exam in the computer lab (same format as Assignment 3).",
        reading: "" }
    ]
  },

  "survey-methodology": {
    title: "Survey Methodology",
    term: "Fall 2026",
    code: "1108308",
    schedule: "Tuesdays, 10:30",
    facts: [
      ["Course code", "1108308"],
      ["Credits", "2+0+0 · 2 credits · 3 ECTS"],
      ["Type", "Elective"],
      ["Class", "Tuesdays, 10:30"],
      ["Office hours", "Mondays and Tuesdays, 13:30-14:30"]
    ],
    summary: "The full cycle of a survey study: questionnaire design, levels of measurement, sampling, reliability and validity, parametric and nonparametric tests, and the analysis and reporting of findings in SPSS.",
    page: "survey-methodology.html",
    folder: "notes/survey-methodology/",
    prefix: "SM",
    files: [
      { suffix: "Notes", ext: "pdf",  label: "Study notes" },
      { suffix: "Data",  ext: "csv",  label: "Dataset" },
      { suffix: "Data",  ext: "omv",  label: "jamovi file" },
      { suffix: "Data",  ext: "xlsx", label: "Excel file" },
      { suffix: "Code",  ext: "py",   label: "Python script" }
    ],
    protectedNote: "Study notes (PDF) are password-protected. The password is announced in class.",
    /* Course-wide documents: shown only after they are uploaded. */
    documents: [
      { file: "SM_Report_Template.docx", label: "Research report template" },
      { file: "SM_Sample_Report.pdf",    label: "Sample report" },
      { file: "SM_Survey_Forms.pdf",     label: "Survey forms" },
      { file: "SM_Analysis_Script.py",   label: "Analysis script (Python)" }
    ],
    weeks: [
      { week: 1, date: "29 September 2026",
        title: "The logic of survey research",
        detail: "Population, sample and measurement instrument; total survey error: coverage, sampling, nonresponse and measurement error." },
      { week: 2, date: "6 October 2026",
        title: "Writing questions",
        detail: "Leading wording, double-barrelled questions, recall problems, social desirability; Likert-type and other scale types." },
      { week: 3, date: "13 October 2026",
        title: "Levels of measurement and data preparation",
        detail: "Nominal, ordinal, interval and ratio levels; preparing data for analysis: coding, reverse-scoring items, computing dimension scores." },
      { week: 4, date: "20 October 2026",
        title: "Sampling methods",
        detail: "Probability and non-probability approaches; determining sample size; nonresponse and the calculation of the response rate." },
      { week: 5, date: "27 October 2026",
        title: "Reliability and validity",
        detail: "Cronbach's alpha, item-total correlation, item analysis; scale structure and a conceptual introduction to exploratory factor analysis." },
      { week: 6, date: "3 November 2026",
        title: "Parametric and nonparametric tests",
        detail: "Hypotheses and the p-value decision rule; assumptions (normality, homogeneity of variance); t tests, analysis of variance, Pearson correlation; Mann-Whitney U, Wilcoxon, Kruskal-Wallis H, Spearman; chi-square test of independence; reading SPSS output and choosing a test." },
      { week: 7, date: "10 November 2026",
        title: "Review before the midterm",
        detail: "Questions and answers on the topics of weeks 1-6 in preparation for the midterm exam." },
      { week: 9, date: "1 December 2026",
        title: "Final project: team files, sample report and report template",
        detail: "Each team reports its own survey dataset by filling in the report template; the sample report shows the expected content and format.",
        materials: {
          note: "The sample report is fully worked on a fictional dataset; every table in it can be reproduced in SPSS with the sample dataset and the SPSS syntax. Each team downloads its own zip file, which contains the team's survey form (Word) and dataset (CSV). When opening a CSV file in SPSS, select only Comma as the delimiter and Period as the decimal symbol in the Text Import Wizard; answers that contain spaces are written with underscores in the data files. Each team's dataset is also available as an SPSS data file (Team1_Data.sav to Team5_Data.sav, next to the team's zip file); it holds the same data as the CSV file, opens directly in SPSS without the Text Import Wizard, and already contains the variable labels and value labels.",
          files: [
            { file: "SM_Sample_Report.pdf", label: "Sample report", ext: "pdf" },
            { file: "SM_Report_Template.docx", label: "Report template", ext: "docx" },
            { file: "SM_Sample_Data.csv", label: "Sample dataset", ext: "csv" },
            { file: "SM_Sample_Syntax.sps", label: "SPSS syntax", ext: "sps" }
          ],
          alert: "Find your team by your own student number: each team is listed by its members' entry year and the last three digits of their student numbers (e.g. 25\u2026019). If your number is missing or appears under the wrong team, contact the instructor before working on the data.",
          teams: [
            { file: "SM_Team1_Exercise.zip", label: "Team 1 (Exercise): 25…006, 25…019, 25…025", ext: "zip", download: "SM_Team1_Exercise.zip",
              extra: [{ file: "SM_Team1_Data.sav", label: "Team1_Data.sav (SPSS data file)", ext: "sav", download: "Team1_Data.sav" }] },
            { file: "SM_Team2_Nutrition.zip", label: "Team 2 (Nutrition): 25…013, 25…021, 25…032", ext: "zip", download: "SM_Team2_Nutrition.zip",
              extra: [{ file: "SM_Team2_Data.sav", label: "Team2_Data.sav (SPSS data file)", ext: "sav", download: "Team2_Data.sav" }] },
            { file: "SM_Team3_Education.zip", label: "Team 3 (Education): 25…014, 25…016, 25…018", ext: "zip", download: "SM_Team3_Education.zip",
              extra: [{ file: "SM_Team3_Data.sav", label: "Team3_Data.sav (SPSS data file)", ext: "sav", download: "Team3_Data.sav" }] },
            { file: "SM_Team4_Social_Media.zip", label: "Team 4 (Social media): 25…017, 25…023, 26…016", ext: "zip", download: "SM_Team4_Social_Media.zip",
              extra: [{ file: "SM_Team4_Data.sav", label: "Team4_Data.sav (SPSS data file)", ext: "sav", download: "Team4_Data.sav" }] },
            { file: "SM_Team5_Life_Satisfaction.zip", label: "Team 5 (Life satisfaction): 25…005, 25…009, 25…022, 25…029", ext: "zip", download: "SM_Team5_Life_Satisfaction.zip",
              extra: [{ file: "SM_Team5_Data.sav", label: "Team5_Data.sav (SPSS data file)", ext: "sav", download: "Team5_Data.sav" }] }
          ]
        } },
      { week: 10, date: "8 December 2026",
        title: "Introduction to SPSS: data screening, reverse coding and reliability analysis",
        detail: "Opening a survey dataset in SPSS, reverse-scoring negatively worded items, computing a scale score, and running Cronbach's alpha with item analysis." },
      { week: 11, date: "15 December 2026",
          notice: "Important note (updated 15 December 2026): Your team's SPSS data file has been added to Week 9. Find it in Week 9, next to your team's zip file (Team1_Data.sav to Team5_Data.sav). It holds the same data as the CSV file in your zip, opens directly in SPSS, and already contains the variable labels and value labels.",
        title: "Descriptive statistics, normality, t test and analysis of variance in SPSS",
        detail: "Sample profile and descriptive statistics, the Shapiro-Wilk normality test, the independent-samples t test with Cohen's d, one-way analysis of variance with eta squared and the Tukey test, and transferring the results to the report tables." },
      { week: 12, date: "22 December 2026",
        title: "Chi-square and nonparametric tests in SPSS",
        detail: "The chi-square test of independence, the Mann-Whitney U and Kruskal-Wallis H tests, and writing up the findings." },
      { week: 13, date: "22 December 2026",
        title: "Interpretation and discussion",
        detail: "Interpreting findings and writing the discussion section; peer review of draft reports." },
      { week: 14, date: "29 December 2026",
        title: "Presentation of findings",
        detail: "Presenting research findings and overall evaluation." }
    ]
    },

  "academic-writing": {
    title: "Academic Writing Workshop",
    term: "Fall 2026",
    schedule: "Four weekly online sessions",
    facts: [
      ["Format", "Online workshop · four weekly sessions of about 90 minutes"],
      ["Language", "Turkish"],
      ["Level", "Undergraduate, introductory"],
      ["Citation style", "APA 7"]
    ],
    summary: "An introductory workshop on academic writing in Turkish: reading as preparation for writing, the question-claim-evidence structure of academic texts, quotation and paraphrase in APA 7, academic integrity and the responsible use of AI, and the stages of drafting, feedback and revision.",
    page: "academic-writing.html",
    folder: "notes/academic-writing/",
    prefix: "AW",
    files: [
      { suffix: "Notes", ext: "pdf", label: "Ders notu" }
    ],
    documents: [],
    weeks: [
      { week: 1, date: "21 October 2026",
        title: "1. Hafta Notu",
        detail: "Tanışalım: Akademik yazı bir sohbettir. Soru, iddia ve kanıt; akademik makalenin anatomisi; kavram kartı; alıntı ve parafraz (APA 7); akademik dürüstlük ve yapay zekâ; gündelik dilden akademik dile; yazma sürecinin haritası." },
      { week: 2, date: "28 October 2026",
        title: "2. Hafta Notu",
        detail: "Bir iddia kurmak: Konudan soruya, sorudan iddiaya; iyi bir iddianın dört özelliği; üç katlı iddia; çalışma iddiası; karşı görüşü hesaba katmak; dört adımlı paragraf iskeleti; giriş, sonuç ve geçiş sözcükleri; APA 7 ile metin içinde kaynak gösterme ve kaynakça; denemenin konusu ve planı." },
      { week: 3, date: "11 November 2026",
        title: "3. Hafta Notu",
        detail: "Okuyucunun gözüyle: Yazar kendi metnini neden göremez; geri bildirimin dört katmanı; iyi geri bildirim vermek ve almak; tersine taslak; birincil ve ikincil kaynak; kaynakların dört basamağı; dipnotun peşinden gitmek ve nerede aranır; kaynağa güven ve kaynak kontrol listesi; APA 7 ile ikinci elden atıf." },
      { week: 4, date: "27 November 2026",
        title: "4. Hafta Notu",
        detail: "Sözü pişirmek: Revizyon ve son okuma; geri bildirimden revizyon planına; revizyonun dört hamlesi; cümleyi netleştirmek; bir giriş paragrafının revizyonu; kesme işareti ve kaynakçanın son kontrolü (APA 7); internetteki bilgiyi doğrulamak ve yanal okuma; yapay zekâ ve uydurma kaynak sorunu; teslim öncesi kontrol listesi; dört haftanın haritası." }
    ]
  }

};
