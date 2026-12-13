/* =========================================================
   PUBLICATIONS DATA
   ---------------------------------------------------------
   Sources: PubMed (as Powell-Roach K, Roach K and Powell KL), her ORCID record
   (0000-0001-8117-3445), Google Scholar and Crossref. Peer-reviewed journal
   articles only (conference abstracts and errata are left out).
   The list is sorted automatically, newest first, by `date`.

   Fields:
     date    – "YYYY-MM-DD" or "YYYY-MM" (issue date as cited on PubMed; used for sorting)
     title   – string
     authors – string (Dr. Powell-Roach's name is bolded automatically)
     journal – string (journal, date, volume, pages as cited on PubMed)
     topics  – array of strings (used by the topic filter)
     doi     – optional DOI, e.g. "10.1000/xyz123"
     pmid    – optional PubMed ID (builds the PubMed link)
     type    – optional label, e.g. "Review", "Editorial"
     note    – optional short note shown under the citation
     pdf     – optional link to a PDF (e.g. "assets/papers/file.pdf")

   To add a paper: copy one entry, paste it at the top and edit it.
   ========================================================= */
window.PUBLICATIONS = [
  {
    date: "2026-11",
    title: "Cost-Related Medication Underuse and Coping Behaviors in Breast Cancer Survivors Taking Cardiovascular Risk Reduction Medication Enrolled in the National Institutes of Health All of Us Research Program.",
    authors: "Sutton AL, He J, Perera RA, Cousin L, Powell-Roach K, Hill MJ, Guha A, Stabellini N, Omeaku P, Salgado TM, Sheppard VB, Bottinor W",
    journal: "Cancer Med. 2026 Nov;15(11):e72462.",
    doi: "10.1002/cam4.72462", pmid: "42984344",
    topics: ["All of Us", "Cancer & palliative care"]
  },
  {
    date: "2026-10-01",
    title: "Demographic factors and rural residence history associated with smoking history.",
    authors: "Reed T, Gordon D, Dyal BW, Powell-Roach K, Ezenwa MO, Johnson-Mallard V, Krieger JL, Odedina FT, Yao Y, Wilkie DJ",
    journal: "J Am Assoc Nurse Pract. 2026 Oct 1;38(10):769-776.",
    doi: "10.1097/JXX.0000000000001257", pmid: "41733483",
    topics: ["Health equity"]
  },
  {
    date: "2026-09-22",
    title: "Chronic pain in the aging adult with sickle cell disease.",
    authors: "Powell-Roach K, Ogu UO",
    journal: "Front Pain Res (Lausanne). 2026 Sep 22;7:1907108.",
    doi: "10.3389/fpain.2026.1907108", pmid: "42840785", type: "Review",
    topics: ["Sickle cell disease", "Chronic pain"]
  },
  {
    date: "2026-08-26",
    title: "Beyond Pain: A Pilot Study of Neurodegenerative and Mitochondrial Pathway Alterations in Sickle Cell Disease Using Platelet Proteomics.",
    authors: "Powell-Roach K, Ogu UO, Culp E, Gupta K, Lance EI, Cao X, Leo MD, Johnson D, Kakhniashvili D, Cruz-Almeida Y, Wallace MR, Wilkie DJ, Goodman SR",
    journal: "Med Sci (Basel). 2026 Aug 26;14(5):517.",
    doi: "10.3390/medsci14050517", pmid: "42783390",
    topics: ["Sickle cell disease", "Genetics & omics"]
  },
  {
    date: "2026-06",
    title: "Sociodemographic patterns and associations between perceived healthcare discrimination and pain severity in the All of Us Research Program.",
    authors: "Saravanan A, Liu Y, Mooney G, Fabusiwa O, Booker SQ, Xueyuan C, Merriwether EN, Zhao BR, Kushnick M, Starkweather A, Powell-Roach K",
    journal: "J Pain. 2026 Jun;43:106261.",
    doi: "10.1016/j.jpain.2026.106261", pmid: "41833853",
    topics: ["All of Us", "Health equity", "Pain science"]
  },
  {
    date: "2026-02",
    title: "Cannabis Use for Chronic Pain in Sickle Cell Disease: A Scoping Review.",
    authors: "Jackson SB, Payton I, Powell-Roach K, Starkweather A, Cook RL, Varma DS, Terry EL, Booker SQ",
    journal: "Pain Manag Nurs. 2026 Feb;27(1):e17-e25.",
    doi: "10.1016/j.pmn.2025.06.010", pmid: "40713408", type: "Review",
    topics: ["Sickle cell disease", "Chronic pain"]
  },
  {
    date: "2025-10",
    title: "Methods to modernize a multimedia, web-based reproductive health education intervention for individuals with sickle cell disease or trait using virtual human narration and user-centered design.",
    authors: "Gomes de Siqueira A, Gehling GM, Subramanian A, Le A, Garg R, Islam AR, Gordon D, Reed T, Greenlee A, Telisnor G, Rangel A, Adams-Mitchell CJ, Dyal BW, Powell-Roach K, Black LV, Ezenwa M, Yao Y, Gallo AM, Kalyanaraman S, Wilkie DJ",
    journal: "Health Informatics J. 2025 Oct-Dec;31(4):14604582251397311.",
    doi: "10.1177/14604582251397311", pmid: "41270235",
    topics: ["Sickle cell disease", "Reproductive health", "Digital health"]
  },
  {
    date: "2025-06-10",
    title: "Editorial: Current treatment strategies and integrative medicine for management of pain in sickle cell disease.",
    authors: "Richardson KA, McLemore GL, Powell-Roach K, Gupta K",
    journal: "Front Pain Res (Lausanne). 2025 Jun 10;6:1621147.",
    doi: "10.3389/fpain.2025.1621147", pmid: "40557279", type: "Editorial",
    topics: ["Sickle cell disease", "Pain science"]
  },
  {
    date: "2025-06",
    title: "Association of COMT rs4680 Genotype With Chronic Neuropathic Pain Experience in Patients With Sickle Cell Disease.",
    authors: "Islam AR, Kiros GE, Ajiboye RO, Powell-Roach K, Ezenwa MO, Reams RR, Molokie RE, Wang ZJ, Yao Y, Wilkie DJ",
    journal: "Pain Manag Nurs. 2025 Jun;26(3):e287-e292.",
    doi: "10.1016/j.pmn.2024.11.010", pmid: "39734110",
    topics: ["Sickle cell disease", "Genetics & omics", "Chronic pain"]
  },
  {
    date: "2024-09",
    title: "How Masculinity Impedes African American Men From Seeking Mental Health Treatment.",
    authors: "Johnson A, Amonoo L, Lofton S, Powell-Roach KL",
    journal: "Am J Mens Health. 2024 Sep-Oct;18(5):15579883241278846.",
    doi: "10.1177/15579883241278846", pmid: "39287198",
    topics: ["Mental health", "Health equity"]
  },
  {
    date: "2024-04",
    title: "Perceptions of Palliative Care: Demographics and Health Status Among the General Population in Florida and the United States.",
    authors: "Dyal BW, Yoon SL, Powell-Roach KL, Li DM, Kittelson S, Weaver M, Krieger JL, Wilkie DJ",
    journal: "Am J Hosp Palliat Care. 2024 Apr;41(4):363-372.",
    doi: "10.1177/10499091231186819", pmid: "37379569",
    topics: ["Cancer & palliative care"]
  },
  {
    date: "2024-01",
    title: "From stepping stones to scaling mountains: overcoming racialized disparities in pain management.",
    authors: "Booker SQ, Merriwether EN, Powell-Roach K, Jackson S",
    journal: "Pain Manag. 2024 Jan;14(1):5-12.",
    doi: "10.2217/pmt-2023-0098", pmid: "38193345",
    topics: ["Health equity", "Pain science"]
  },
  {
    date: "2023-12-07",
    title: "CHOICES for sickle cell reproductive health: A protocol of a randomized preconception intervention model for a single gene disorder.",
    authors: "Wilkie DJ, Telisnor G, Powell-Roach K, Rangel AP, Greenlee AL, Ezenwa MO, Gallo AM, Black LV, Gomes de Siqueira A, Dyal BW, Kalyanaraman S, Yao Y",
    journal: "PLoS One. 2023 Dec 7;18(12):e0294907.",
    doi: "10.1371/journal.pone.0294907", pmid: "38060589",
    topics: ["Sickle cell disease", "Reproductive health"]
  },
  {
    date: "2023-09-14",
    title: "Single nucleotide polymorphisms and sickle cell disease-related pain: a systematic review.",
    authors: "Gehling GM, Powell-Roach K, Wilkie DJ, Dungan JR",
    journal: "Front Pain Res (Lausanne). 2023 Sep 14;4:1223309.",
    doi: "10.3389/fpain.2023.1223309", pmid: "37781219", type: "Systematic review",
    topics: ["Sickle cell disease", "Genetics & omics"]
  },
  {
    date: "2023-01-04",
    title: "Analysis of AVPR1A, thermal and pressure pain thresholds, and stress in sickle cell disease.",
    authors: "Powell-Roach KL, Yao Y, Cao X, Chamala S, Wallace MR, Cruz-Almeida Y, Molokie RE, Wang ZJ, Wilkie DJ",
    journal: "Front Pain Res (Lausanne). 2023 Jan 4;3:1060245.",
    doi: "10.3389/fpain.2022.1060245", pmid: "36688082",
    topics: ["Sickle cell disease", "Genetics & omics", "Pain science"]
  },
  {
    date: "2022-11",
    title: "Intentional and unintentional benefits of minority writing accountability groups.",
    authors: "Spencer EC, Neikirk K, Campbell SL, Powell-Roach KL, Morton D, Shuler H, Murray SA, Hinton A Jr",
    journal: "Trends Microbiol. 2022 Nov;30(11):1015-1018.",
    doi: "10.1016/j.tim.2022.08.005", pmid: "36030147",
    note: "A correction was published in Trends Microbiol. 2023 Sep;31(9):988 (PMID 36639258).",
    topics: ["Mentoring & DEI"]
  },
  {
    date: "2022-09",
    title: "COMT and DRD3 haplotype-associated pain intensity and acute care utilization in adult sickle cell disease.",
    authors: "Powell-Roach KL, Yao Y, Wallace MR, Chamala S, Cruz-Almeida Y, Jhun E, Molokie RE, Wang ZJ, Wilkie DJ",
    journal: "Exp Biol Med (Maywood). 2022 Sep;247(17):1601-1608.",
    doi: "10.1177/15353702221080716", pmid: "35285297",
    note: "Featured article in Experimental Biology and Medicine.",
    topics: ["Sickle cell disease", "Genetics & omics", "Acute pain"]
  },
  {
    date: "2022-08-13",
    title: "Using champion-oriented mindset to overcome the challenges of graduate school: impact of workshop for graduate school skills on underrepresented minority retention.",
    authors: "Marshall AG, Palavicino-Maggio CB, Neikirk K, Vue Z, Beasley HK, Garza-Lopez E, Murray SA, Martinez D, Crabtree A, Conley ZC, Vang L, Davis JS, Powell-Roach KL, Campbell S, Dal AB, Shao B, Alexander S, Vang N, Vue N, Vue M, Shuler HD, Spencer EC, Morton DJ, Hinton A",
    journal: "Pathog Dis. 2022 Aug 13;80(1):ftac024.",
    doi: "10.1093/femspd/ftac024", pmid: "35749569",
    topics: ["Mentoring & DEI"]
  },
  {
    date: "2022-07-21",
    title: "The role of mentoring in promoting diversity equity and inclusion in STEM Education and Research.",
    authors: "Marshall AG, Vue Z, Palavicino-Maggio CB, Neikirk K, Beasley HK, Garza-Lopez E, Murray SA, Martinez D, Crabtree A, Conley ZC, Vang L, Davis JS, Powell-Roach KL, Campbell S, Brady LJ, Dal AB, Shao B, Alexander S, Vang N, Vue N, Vue M, Shuler HD, Spencer EC, Morton DJ, Hinton A",
    journal: "Pathog Dis. 2022 Jul 21;80(1):ftac019.",
    doi: "10.1093/femspd/ftac019", pmid: "35713493",
    topics: ["Mentoring & DEI"]
  },
  {
    date: "2022-07-06",
    title: "An effective workshop on \"How to be an Effective Mentor for Underrepresented STEM Trainees\".",
    authors: "Marshall AG, Vue Z, Palavicino-Maggio CB, Neikirk K, Beasley HK, Garza-Lopez E, Murray SA, Martinez D, Crabtree A, Conley ZC, Vang L, Davis JS, Powell-Roach KL, Campbell S, Brady LJ, Dal AB, Shao B, Alexander S, Vang N, Vue N, Vue M, Shuler HD, Spencer EC, Morton DJ, Hinton A",
    journal: "Pathog Dis. 2022 Jul 6;80(1):ftac022.",
    doi: "10.1093/femspd/ftac022", pmid: "35709418",
    topics: ["Mentoring & DEI"]
  },
  {
    date: "2022-04-01",
    title: "Pain catastrophizing: A patient-centered approach to assessment.",
    authors: "Thompson OJ, Powell-Roach K, Taylor JL, Terry EL, Booker SQ",
    journal: "Nursing. 2022 Apr 1;52(4):26-30.",
    doi: "10.1097/01.NURSE.0000823252.50782.45", pmid: "35358988",
    topics: ["Pain science"]
  },
  {
    date: "2022-01",
    title: "Developing the Florida Academic Cancer Center Alliance Health Disparities Common Measure: The Florida Health and Ancestry Survey.",
    authors: "Dyal BW, Uscanga ZL, Bailey Z, Schmit S, Hoehn A, Garcia J, Gwede CK, Brownstein N, Powell-Roach K, Johnson-Mallard V, Krieger JL, Kobetz E, Vadaparampil S, Odedina FT, Wilkie DJ",
    journal: "Cancer Control. 2022 Jan-Dec;29:10732748221110897.",
    doi: "10.1177/10732748221110897", pmid: "35758601",
    topics: ["Cancer & palliative care", "Health equity"]
  },
  {
    date: "2022-01",
    title: "Applying the NIA Health Disparities Research Framework to Identify Needs and Opportunities in Chronic Musculoskeletal Pain Research.",
    authors: "Patel M, Johnson AJ, Booker SQ, Bartley EJ, Palit S, Powell-Roach K, Terry EL, Fullwood D, DeMonte L, Mickle AM, Sibille KT",
    journal: "J Pain. 2022 Jan;23(1):25-44.",
    doi: "10.1016/j.jpain.2021.06.015", pmid: "34280570", type: "Review",
    topics: ["Health equity", "Chronic pain"]
  },
  {
    date: "2021-12",
    title: "The Imperative for Racial Equality in Pain Science: A Way Forward.",
    authors: "Booker SQ, Bartley EJ, Powell-Roach K, Palit S, Morais C, Thompson OJ, Cruz-Almeida Y, Fillingim RB",
    journal: "J Pain. 2021 Dec;22(12):1578-1585.",
    doi: "10.1016/j.jpain.2021.06.008", pmid: "34214701",
    topics: ["Health equity", "Pain science"]
  },
  {
    date: "2021-11",
    title: "A Mediation Appraisal of Catastrophizing, Pain-Related Outcomes, and Race in Adults With Knee Osteoarthritis.",
    authors: "Fullwood D, Gomez RN, Huo Z, Cardoso JS, Bartley EJ, Booker SQ, Powell-Roach KL, Johnson AJ, Sibille KT, Addison AS, Goodin BR, Staud R, Redden DT, Fillingim RB, Terry EL",
    journal: "J Pain. 2021 Nov;22(11):1452-1466.",
    doi: "10.1016/j.jpain.2021.04.018", pmid: "34033964",
    topics: ["Osteoarthritis", "Health equity"]
  },
  {
    date: "2021-11",
    title: "Patterns and Correlates of Self-Management Strategies for Osteoarthritis-Related Pain Among Older Non-Hispanic Black and Non-Hispanic White Adults.",
    authors: "Johnson AJ, Sibille KT, Cardoso J, Terry EL, Powell-Roach KL, Goodin B, Staud R, Redden D, Fillingim RB, Booker SQ",
    journal: "Arthritis Care Res (Hoboken). 2021 Nov;73(11):1648-1658.",
    doi: "10.1002/acr.24396", pmid: "32741127",
    topics: ["Osteoarthritis", "Health equity"]
  },
  {
    date: "2021-05-05",
    title: "Knee pain trajectories over 18 months in non-Hispanic Black and non-Hispanic White adults with or at risk for knee osteoarthritis.",
    authors: "Johnson AJ, Vasilopoulos T, Booker SQ, Cardoso J, Terry EL, Powell-Roach K, Staud R, Kusko DA, Addison AS, Redden DT, Goodin BR, Fillingim RB, Sibille KT",
    journal: "BMC Musculoskelet Disord. 2021 May 5;22(1):415.",
    doi: "10.1186/s12891-021-04284-8", pmid: "33952243",
    topics: ["Osteoarthritis", "Chronic pain"]
  },
  {
    date: "2021-03-16",
    title: "Managing osteoarthritis pain with smart technology: a narrative review.",
    authors: "Johnson AJ, Palit S, Terry EL, Thompson OJ, Powell-Roach K, Dyal BW, Ansell M, Booker SQ",
    journal: "Rheumatol Adv Pract. 2021 Mar 16;5(1):rkab021.",
    doi: "10.1093/rap/rkab021", pmid: "33928214", type: "Review",
    topics: ["Osteoarthritis", "Digital health"]
  },
  {
    date: "2021-02",
    title: "A Scoping Review of Nursing's Contribution to the Management of Patients with Pain and Opioid Misuse.",
    authors: "Van Cleave JH, Booker SQ, Powell-Roach K, Liang E, Kawi J",
    journal: "Pain Manag Nurs. 2021 Feb;22(1):58-68.",
    doi: "10.1016/j.pmn.2020.11.007", pmid: "33414010", type: "Review",
    topics: ["Pain science"]
  },
  {
    date: "2021-01",
    title: "Sublingual Versus Swallowed Morphine: A Comparison.",
    authors: "Dyal BW, Powell-Roach KL, Robison J, Campbell B, Yoon SL, Wilkie DJ",
    journal: "Cancer Nurs. 2021 Jan/Feb;44(1):E13-E22.",
    doi: "10.1097/NCC.0000000000000784", pmid: "31895174", type: "Clinical trial",
    topics: ["Cancer & palliative care", "Pain science"]
  },
  {
    date: "2020-10",
    title: "The Metabolomics of Chronic Pain Conditions: A Systematic Review.",
    authors: "Aroke EN, Powell-Roach KL",
    journal: "Biol Res Nurs. 2020 Oct;22(4):458-471.",
    doi: "10.1177/1099800420941105", pmid: "32666804", type: "Systematic review",
    topics: ["Genetics & omics", "Chronic pain"]
  },
  {
    date: "2020-09",
    title: "Sensitivities to Thermal and Mechanical Stimuli: Adults With Sickle Cell Disease Compared to Healthy, Pain-Free African American Controls.",
    authors: "Molokie RE, Wang ZJ, Yao Y, Powell-Roach KL, Schlaeger JM, Suarez ML, Shuey DA, Angulo V, Carrasco J, Ezenwa MO, Fillingim RB, Wilkie DJ",
    journal: "J Pain. 2020 Sep-Oct;21(9-10):957-967.",
    doi: "10.1016/j.jpain.2019.11.002", pmid: "31733363",
    topics: ["Sickle cell disease", "Pain science"]
  },
  {
    date: "2020-08-18",
    title: "Taste the Pain: The Role of TRP Channels in Pain and Taste Perception.",
    authors: "Aroke EN, Powell-Roach KL, Jaime-Lara RB, Tesfaye M, Roy A, Jackson P, Joseph PV",
    journal: "Int J Mol Sci. 2020 Aug 18;21(16):5929.",
    doi: "10.3390/ijms21165929", pmid: "32824721", type: "Review",
    topics: ["Pain science", "Genetics & omics"]
  },
  {
    date: "2020-02",
    title: "Hospitalized patients quantify verbal pain intensity descriptors: methodological issues and values for 26 descriptors.",
    authors: "Schlaeger JM, Cain KC, Myklebust EK, Powell-Roach KL, Dyal BW, Wilkie DJ",
    journal: "Pain. 2020 Feb;161(2):281-287.",
    doi: "10.1097/j.pain.0000000000001716", pmid: "31599851",
    topics: ["Pain science"]
  },
  {
    date: "2020-02",
    title: "Neuropathic Pain Screening: Construct Validity in Patients With Sickle Cell Disease.",
    authors: "Powell-Roach K, Yao Y, Ezenwa MO, Schlaeger JM, Suarez ML, Molokie RE, Wang ZJ, Wilkie DJ",
    journal: "West J Nurs Res. 2020 Feb;42(2):125-130.",
    doi: "10.1177/0193945919836446", pmid: "30900520",
    topics: ["Sickle cell disease", "Chronic pain"]
  },
  {
    date: "2019-11-11",
    title: "Vasopressin SNP pain factors and stress in sickle cell disease.",
    authors: "Powell-Roach KL, Yao Y, Jhun EH, He Y, Suarez ML, Ezenwa MO, Molokie RE, Wang ZJ, Wilkie DJ",
    journal: "PLoS One. 2019 Nov 11;14(11):e0224886.",
    doi: "10.1371/journal.pone.0224886", pmid: "31710639",
    topics: ["Sickle cell disease", "Genetics & omics"]
  },
  {
    date: "2019-09",
    title: "Movement-evoked pain, physical function, and perceived stress: An observational study of ethnic/racial differences in aging non-Hispanic Blacks and non-Hispanic Whites with knee osteoarthritis.",
    authors: "Booker S, Cardoso J, Cruz-Almeida Y, Sibille KT, Terry EL, Powell-Roach KL, Riley JL 3rd, Goodin BR, Bartley EJ, Addison AS, Staud R, Redden D, Bradley L, Fillingim RB",
    journal: "Exp Gerontol. 2019 Sep;124:110622.",
    doi: "10.1016/j.exger.2019.05.011", pmid: "31154005",
    topics: ["Osteoarthritis", "Health equity"]
  },
  {
    date: "2019-08-09",
    title: "Thermal and mechanical quantitative sensory testing values among healthy African American adults.",
    authors: "Powell-Roach KL, Yao Y, Rutherford JN, Schlaeger JM, Patil CL, Suarez ML, Shuey D, Angulo V, Carrasco J, Ezenwa MO, Fillingim RB, Wang ZJ, Molokie RE, Wilkie DJ",
    journal: "J Pain Res. 2019 Aug 9;12:2511-2527.",
    doi: "10.2147/JPR.S211855", pmid: "31496792",
    topics: ["Pain science"]
  },
  {
    date: "2019-08",
    title: "Vulvodynia, \"A Really Great Torturer\": A Mixed Methods Pilot Study Examining Pain Experiences and Drug/Non-drug Pain Relief Strategies.",
    authors: "Schlaeger JM, Pauls HA, Powell-Roach KL, Thornton PD, Hartmann D, Suarez ML, Kobak WH, Hughes TL, Steffen AD, Patil CL",
    journal: "J Sex Med. 2019 Aug;16(8):1255-1263.",
    doi: "10.1016/j.jsxm.2019.05.004", pmid: "31204266",
    topics: ["Chronic pain"]
  },
  {
    date: "2025-06",
    title: "Link Your Large Health Data Sets to the Area Deprivation Index, the ezADI Way.",
    authors: "Reagan S, Prescott D, Cao X, Girdwood T, Roach K, Stanfill AG",
    journal: "Res Nurs Health. 2025 Jun;48(3):406-412.",
    doi: "10.1002/nur.22461", pmid: "40105002",
    topics: ["Health equity"]
  },
  {
    date: "2020-02",
    title: "Keys to Recruiting and Retaining Seriously Ill African Americans With Sickle Cell Disease in Longitudinal Studies: Respectful Engagement and Persistence.",
    authors: "Suarez ML, Schlaeger JM, Angulo V, Shuey DA, Carrasco J, Roach KL, Ezenwa MO, Yao Y, Wang ZJ, Molokie RE, Wilkie DJ",
    journal: "Am J Hosp Palliat Care. 2020 Feb;37(2):123-128.",
    doi: "10.1177/1049909119868657", pmid: "31394904",
    topics: ["Sickle cell disease","Cancer & palliative care"]
  },
  {
    date: "2019-02-22",
    title: "Sensory pain characteristics of vulvodynia and their association with nociceptive and neuropathic pain: an online survey pilot study.",
    authors: "Schlaeger JM, Patil CL, Steffen AD, Pauls HA, Roach KL, Thornton PD, Hartmann D, Kobak WH, Yao Y, Suarez ML, Hughes TL, Wilkie DJ",
    journal: "Pain Rep. 2019 Mar-Apr;4(2):e713.",
    doi: "10.1097/PR9.0000000000000713", pmid: "31041417",
    topics: ["Chronic pain"]
  },
  {
    date: "2018-08",
    title: "The AVPR1A Gene and Its Single Nucleotide Polymorphism rs10877969: A Literature Review of Associations with Health Conditions and Pain.",
    authors: "Roach KL, Hershberger PE, Rutherford JN, Molokie RE, Wang ZJ, Wilkie DJ",
    journal: "Pain Manag Nurs. 2018 Aug;19(4):430-444.",
    doi: "10.1016/j.pmn.2018.01.003", pmid: "29503216",
    type: "Review",
    topics: ["Sickle cell disease","Genetics & omics","Pain science"]
  },
  {
    date: "2018-06",
    title: "Treatment-Seeking Behaviors of Persons With Rheumatoid Arthritis.",
    authors: "Schlaeger JM, Roach K, Golas M, Takayama M, Wilkie DJ",
    journal: "J Holist Nurs. 2018 Jun;36(2):179-191.",
    doi: "10.1177/0898010117693539", pmid: "28506103",
    topics: ["Chronic pain"]
  },
  {
    date: "1998-06",
    title: "Genetic studies of polymorphisms in ten non-insulin-dependent diabetes mellitus candidate genes in Tamil Indians from Pondichery.",
    authors: "Leprêtre F, Vionnet N, Budhan S, Dina C, Powell KL, Génin E, Das AK, Nallam V, Passa P, Froguel P",
    journal: "Diabetes Metab. 1998 Jun;24(3):244-50.",
    pmid: "9690058",
    note: "Published as Keesha L. Powell.",
    topics: ["Genetics & omics"]
  },
  {
    date: "1994-05-01",
    title: "Human G-protein-coupled inwardly rectifying potassium channel (GIRK1) gene (KCNJ3): localization to chromosome 2 and identification of a simple tandem repeat polymorphism.",
    authors: "Stoffel M, Espinosa R 3rd, Powell KL, Philipson LH, Le Beau MM, Bell GI",
    journal: "Genomics. 1994 May 1;21(1):254-6.",
    doi: "10.1006/geno.1994.1253", pmid: "8088798",
    note: "Published as Keesha L. Powell.",
    topics: ["Genetics & omics"]
  },
  {
    date: "1993-06",
    title: "Identification of glucokinase mutations in subjects with gestational diabetes mellitus.",
    authors: "Stoffel M, Bell KL, Blackburn CL, Powell KL, Seo TS, Takeda J, Vionnet N, Xiang KS, Gidh-Jain M, Pilkis SJ",
    journal: "Diabetes. 1993 Jun;42(6):937-40.",
    doi: "10.2337/diab.42.6.937", pmid: "8495817",
    note: "Published as Keesha L. Powell.",
    topics: ["Genetics & omics"]
  },
  {
    date: "2026-01-15",
    title: "Haloperidol or amitriptyline for chronic neuropathic pain in adults with SCD: a systematic review.",
    authors: "Wilkie DJ, Jenerette C, Matthie N, Ansell M, Abbas M, Fanfan D, Powell Roach K, Dyal BW, Ezenwa MO, Schlaeger JM, Ablordeppey SY, Molokie RE, Wang J",
    journal: "Journal of Sickle Cell Disease. 2026;3(1):yoag044.",
    doi: "10.1093/jscdis/yoag044",
    type: "Systematic review",
    topics: ["Sickle cell disease","Chronic pain"]
  },
  {
    date: "2026-01-15",
    title: "Nursing without borders: culturally tailoring a US SCD nursing excellence train-the-trainer bootcamp model for nurses in Nigeria and across Africa.",
    authors: "Ibemere SO, Carroll Y, Kenny A, Corley P, Day SW, Odesina V, Okonkwo P, Powell-Roach K, Sylvestre C, Jaja C",
    journal: "Journal of Sickle Cell Disease. 2026;3(1):yoag010.",
    doi: "10.1093/jscdis/yoag010",
    topics: ["Sickle cell disease","Nursing education"]
  },
  {
    date: "2025-01-17",
    title: "SCD Nursing Education: A Scoping Review.",
    authors: "Clemons B, Graff C, Vick LL, Powell-Roach K, Ibemere S, Day SW",
    journal: "Journal of Sickle Cell Disease. 2025;2(1):yoaf022.",
    doi: "10.1093/jscdis/yoaf022",
    type: "Scoping review",
    topics: ["Sickle cell disease","Nursing education"]
  }
];
