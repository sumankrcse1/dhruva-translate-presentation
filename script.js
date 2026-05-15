// Scroll Reveal Logic
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', reveal);
reveal(); // Initial run

// World Map Data (Full 200+ Languages from User File)
const LANGS = [
  {code:"ace-Arab",nllb:"ace_Arab",name:"Acehnese (Arabic)",region:"Southeast Asia",script:"Arabic",lat:4.5,lon:96},
  {code:"ace-Latn",nllb:"ace_Latn",name:"Acehnese",region:"Southeast Asia",script:"Latin",lat:4.8,lon:97.2},
  {code:"acm",nllb:"acm_Arab",name:"Mesopotamian Arabic",region:"Middle East",script:"Arabic",lat:33,lon:44},
  {code:"acq",nllb:"acq_Arab",name:"Ta'izzi-Adeni Arabic",region:"Middle East",script:"Arabic",lat:13.5,lon:44},
  {code:"aeb",nllb:"aeb_Arab",name:"Tunisian Arabic",region:"Africa",script:"Arabic",lat:34,lon:9},
  {code:"af",nllb:"afr_Latn",name:"Afrikaans",region:"Africa",script:"Latin",lat:-30,lon:25},
  {code:"ajp",nllb:"ajp_Arab",name:"South Levantine Arabic",region:"Middle East",script:"Arabic",lat:32,lon:36},
  {code:"ak",nllb:"aka_Latn",name:"Akan",region:"Africa",script:"Latin",lat:7,lon:-1.5},
  {code:"am",nllb:"amh_Ethi",name:"Amharic",region:"Africa",script:"Other",lat:9,lon:39},
  {code:"apc",nllb:"apc_Arab",name:"North Levantine Arabic",region:"Middle East",script:"Arabic",lat:34,lon:37},
  {code:"ar",nllb:"arb_Arab",name:"Modern Standard Arabic",region:"Middle East",script:"Arabic",lat:24,lon:45},
  {code:"ars",nllb:"ars_Arab",name:"Najdi Arabic",region:"Middle East",script:"Arabic",lat:24,lon:44.5},
  {code:"ary",nllb:"ary_Arab",name:"Moroccan Arabic",region:"Africa",script:"Arabic",lat:32,lon:-6},
  {code:"arz",nllb:"arz_Arab",name:"Egyptian Arabic",region:"Africa",script:"Arabic",lat:27,lon:30},
  {code:"as",nllb:"asm_Beng",name:"Assamese",region:"South Asia",script:"Other",lat:26,lon:92},
  {code:"ast",nllb:"ast_Latn",name:"Asturian",region:"Europe",script:"Latin",lat:43,lon:-6},
  {code:"awa",nllb:"awa_Deva",name:"Awadhi",region:"South Asia",script:"Devanagari",lat:26.5,lon:81},
  {code:"ayr",nllb:"ayr_Latn",name:"Central Aymara",region:"Americas",script:"Latin",lat:-17,lon:-68},
  {code:"azb",nllb:"azb_Arab",name:"South Azerbaijani",region:"Middle East",script:"Arabic",lat:37,lon:46},
  {code:"az",nllb:"azj_Latn",name:"North Azerbaijani",region:"Central Asia",script:"Latin",lat:40.5,lon:47},
  {code:"ba",nllb:"bak_Cyrl",name:"Bashkir",region:"Europe",script:"Cyrillic",lat:54,lon:56},
  {code:"bm",nllb:"bam_Latn",name:"Bambara",region:"Africa",script:"Latin",lat:12.5,lon:-7},
  {code:"ban",nllb:"ban_Latn",name:"Balinese",region:"Southeast Asia",script:"Latin",lat:-8.4,lon:115},
  {code:"be",nllb:"bel_Cyrl",name:"Belarusian",region:"Europe",script:"Cyrillic",lat:53.5,lon:28},
  {code:"bem",nllb:"bem_Latn",name:"Bemba",region:"Africa",script:"Latin",lat:-11,lon:29},
  {code:"bn",nllb:"ben_Beng",name:"Bengali",region:"South Asia",script:"Other",lat:23.5,lon:90},
  {code:"bho",nllb:"bho_Deva",name:"Bhojpuri",region:"South Asia",script:"Devanagari",lat:25.5,lon:84},
  {code:"bjn-Arab",nllb:"bjn_Arab",name:"Banjar (Arabic)",region:"Southeast Asia",script:"Arabic",lat:-3,lon:115},
  {code:"bjn-Latn",nllb:"bjn_Latn",name:"Banjar",region:"Southeast Asia",script:"Latin",lat:-3,lon:116},
  {code:"bo",nllb:"bod_Tibt",name:"Tibetan",region:"East Asia",script:"Other",lat:31,lon:88},
  {code:"bs",nllb:"bos_Latn",name:"Bosnian",region:"Europe",script:"Latin",lat:44,lon:17.5},
  {code:"bug",nllb:"bug_Latn",name:"Buginese",region:"Southeast Asia",script:"Latin",lat:-4,lon:120},
  {code:"bg",nllb:"bul_Cyrl",name:"Bulgarian",region:"Europe",script:"Cyrillic",lat:43,lon:25},
  {code:"ca",nllb:"cat_Latn",name:"Catalan",region:"Europe",script:"Latin",lat:41.5,lon:2},
  {code:"ceb",nllb:"ceb_Latn",name:"Cebuano",region:"Southeast Asia",script:"Latin",lat:10,lon:124},
  {code:"cs",nllb:"ces_Latn",name:"Czech",region:"Europe",script:"Latin",lat:50,lon:15.5},
  {code:"cjk",nllb:"cjk_Latn",name:"Chokwe",region:"Africa",script:"Latin",lat:-9,lon:21},
  {code:"ckb",nllb:"ckb_Arab",name:"Central Kurdish",region:"Middle East",script:"Arabic",lat:36,lon:44},
  {code:"crh",nllb:"crh_Latn",name:"Crimean Tatar",region:"Europe",script:"Latin",lat:45,lon:34},
  {code:"cy",nllb:"cym_Latn",name:"Welsh",region:"Europe",script:"Latin",lat:52,lon:-3.5},
  {code:"da",nllb:"dan_Latn",name:"Danish",region:"Europe",script:"Latin",lat:56,lon:10},
  {code:"de",nllb:"deu_Latn",name:"German",region:"Europe",script:"Latin",lat:51,lon:10},
  {code:"dik",nllb:"dik_Latn",name:"Southwestern Dinka",region:"Africa",script:"Latin",lat:7,lon:28},
  {code:"dyu",nllb:"dyu_Latn",name:"Dyula",region:"Africa",script:"Latin",lat:8,lon:-5},
  {code:"dz",nllb:"dzo_Tibt",name:"Dzongkha",region:"South Asia",script:"Other",lat:27.5,lon:90.5},
  {code:"el",nllb:"ell_Grek",name:"Greek",region:"Europe",script:"Other",lat:39,lon:22},
  {code:"en",nllb:"eng_Latn",name:"English",region:"Europe",script:"Latin",lat:52,lon:-1},
  {code:"eo",nllb:"epo_Latn",name:"Esperanto",region:"Europe",script:"Latin",lat:48,lon:16},
  {code:"et",nllb:"est_Latn",name:"Estonian",region:"Europe",script:"Latin",lat:58.5,lon:25},
  {code:"eu",nllb:"eus_Latn",name:"Basque",region:"Europe",script:"Latin",lat:43,lon:-2},
  {code:"ee",nllb:"ewe_Latn",name:"Ewe",region:"Africa",script:"Latin",lat:6.5,lon:0.5},
  {code:"fo",nllb:"fao_Latn",name:"Faroese",region:"Europe",script:"Latin",lat:62,lon:-7},
  {code:"fa",nllb:"pes_Arab",name:"Persian",region:"Middle East",script:"Arabic",lat:33,lon:54},
  {code:"fj",nllb:"fij_Latn",name:"Fijian",region:"Pacific",script:"Latin",lat:-17.5,lon:178},
  {code:"fi",nllb:"fin_Latn",name:"Finnish",region:"Europe",script:"Latin",lat:64,lon:26},
  {code:"fon",nllb:"fon_Latn",name:"Fon",region:"Africa",script:"Latin",lat:9,lon:2.3},
  {code:"fr",nllb:"fra_Latn",name:"French",region:"Europe",script:"Latin",lat:46,lon:2},
  {code:"fur",nllb:"fur_Latn",name:"Friulian",region:"Europe",script:"Latin",lat:46,lon:13},
  {code:"fuv",nllb:"fuv_Latn",name:"Nigerian Fulfulde",region:"Africa",script:"Latin",lat:11,lon:12},
  {code:"gd",nllb:"gla_Latn",name:"Scottish Gaelic",region:"Europe",script:"Latin",lat:57,lon:-4},
  {code:"ga",nllb:"gle_Latn",name:"Irish",region:"Europe",script:"Latin",lat:53,lon:-8},
  {code:"gl",nllb:"glg_Latn",name:"Galician",region:"Europe",script:"Latin",lat:42.5,lon:-8},
  {code:"gn",nllb:"grn_Latn",name:"Guaraní",region:"Americas",script:"Latin",lat:-23,lon:-58},
  {code:"gu",nllb:"guj_Gujr",name:"Gujarati",region:"South Asia",script:"Other",lat:22,lon:71},
  {code:"ht",nllb:"hat_Latn",name:"Haitian Creole",region:"Americas",script:"Latin",lat:19,lon:-72},
  {code:"ha",nllb:"hau_Latn",name:"Hausa",region:"Africa",script:"Latin",lat:12,lon:8},
  {code:"he",nllb:"heb_Hebr",name:"Hebrew",region:"Middle East",script:"Other",lat:31.5,lon:35},
  {code:"hi",nllb:"hin_Deva",name:"Hindi",region:"South Asia",script:"Devanagari",lat:23,lon:78},
  {code:"hne",nllb:"hne_Deva",name:"Chhattisgarhi",region:"South Asia",script:"Devanagari",lat:21,lon:82},
  {code:"hr",nllb:"hrv_Latn",name:"Croatian",region:"Europe",script:"Latin",lat:45.5,lon:16},
  {code:"hu",nllb:"hun_Latn",name:"Hungarian",region:"Europe",script:"Latin",lat:47,lon:19},
  {code:"hy",nllb:"hye_Armn",name:"Armenian",region:"Middle East",script:"Other",lat:40,lon:45},
  {code:"ig",nllb:"ibo_Latn",name:"Igbo",region:"Africa",script:"Latin",lat:6,lon:7},
  {code:"ilo",nllb:"ilo_Latn",name:"Ilocano",region:"Southeast Asia",script:"Latin",lat:17,lon:120.5},
  {code:"id",nllb:"ind_Latn",name:"Indonesian",region:"Southeast Asia",script:"Latin",lat:-2,lon:118},
  {code:"is",nllb:"isl_Latn",name:"Icelandic",region:"Europe",script:"Latin",lat:65,lon:-18},
  {code:"it",nllb:"ita_Latn",name:"Italian",region:"Europe",script:"Latin",lat:43,lon:12},
  {code:"jv",nllb:"jav_Latn",name:"Javanese",region:"Southeast Asia",script:"Latin",lat:-7.5,lon:110},
  {code:"ja",nllb:"jpn_Jpan",name:"Japanese",region:"East Asia",script:"Other",lat:35,lon:136},
  {code:"kab",nllb:"kab_Latn",name:"Kabyle",region:"Africa",script:"Latin",lat:36,lon:4},
  {code:"kac",nllb:"kac_Latn",name:"Jingpho",region:"Southeast Asia",script:"Latin",lat:25,lon:97},
  {code:"kam",nllb:"kam_Latn",name:"Kamba",region:"Africa",script:"Latin",lat:-1.5,lon:37},
  {code:"kn",nllb:"kan_Knda",name:"Kannada",region:"South Asia",script:"Other",lat:13,lon:76},
  {code:"kas-Arab",nllb:"kas_Arab",name:"Kashmiri (Arabic)",region:"South Asia",script:"Arabic",lat:34,lon:74},
  {code:"kas-Deva",nllb:"kas_Deva",name:"Kashmiri (Devanagari)",region:"South Asia",script:"Devanagari",lat:34.2,lon:74.5},
  {code:"ka",nllb:"kat_Geor",name:"Georgian",region:"Central Asia",script:"Other",lat:42,lon:43.5},
  {code:"knc-Arab",nllb:"knc_Arab",name:"Central Kanuri (Arabic)",region:"Africa",script:"Arabic",lat:14,lon:13},
  {code:"knc-Latn",nllb:"knc_Latn",name:"Central Kanuri",region:"Africa",script:"Latin",lat:13.5,lon:13.5},
  {code:"kk",nllb:"kaz_Cyrl",name:"Kazakh",region:"Central Asia",script:"Cyrillic",lat:48,lon:68},
  {code:"kbp",nllb:"kbp_Latn",name:"Kabiyè",region:"Africa",script:"Latin",lat:9.5,lon:1.2},
  {code:"kea",nllb:"kea_Latn",name:"Kabuverdianu",region:"Africa",script:"Latin",lat:16,lon:-24},
  {code:"km",nllb:"khm_Khmr",name:"Khmer",region:"Southeast Asia",script:"Other",lat:12,lon:105},
  {code:"ki",nllb:"kik_Latn",name:"Kikuyu",region:"Africa",script:"Latin",lat:-0.5,lon:37},
  {code:"rw",nllb:"kin_Latn",name:"Kinyarwanda",region:"Africa",script:"Latin",lat:-2,lon:30},
  {code:"ky",nllb:"kir_Cyrl",name:"Kyrgyz",region:"Central Asia",script:"Cyrillic",lat:41.5,lon:75},
  {code:"kmb",nllb:"kmb_Latn",name:"Kimbundu",region:"Africa",script:"Latin",lat:-9,lon:15},
  {code:"kg",nllb:"kon_Latn",name:"Kikongo",region:"Africa",script:"Latin",lat:-4,lon:15},
  {code:"ko",nllb:"kor_Hang",name:"Korean",region:"East Asia",script:"Other",lat:37,lon:127.5},
  {code:"kmr",nllb:"kmr_Latn",name:"Northern Kurdish",region:"Middle East",script:"Latin",lat:37,lon:42},
  {code:"lo",nllb:"lao_Laoo",name:"Lao",region:"Southeast Asia",script:"Other",lat:18,lon:103},
  {code:"lv",nllb:"lvs_Latn",name:"Latvian",region:"Europe",script:"Latin",lat:57,lon:25},
  {code:"lij",nllb:"lij_Latn",name:"Ligurian",region:"Europe",script:"Latin",lat:44.5,lon:8.5},
  {code:"li",nllb:"lim_Latn",name:"Limburgish",region:"Europe",script:"Latin",lat:51,lon:5.8},
  {code:"ln",nllb:"lin_Latn",name:"Lingala",region:"Africa",script:"Latin",lat:1,lon:19},
  {code:"lt",nllb:"lit_Latn",name:"Lithuanian",region:"Europe",script:"Latin",lat:55.5,lon:24},
  {code:"lmo",nllb:"lmo_Latn",name:"Lombard",region:"Europe",script:"Latin",lat:45.5,lon:9.5},
  {code:"ltg",nllb:"ltg_Latn",name:"Latgalian",region:"Europe",script:"Latin",lat:56.5,lon:27},
  {code:"lb",nllb:"ltz_Latn",name:"Luxembourgish",region:"Europe",script:"Latin",lat:49.8,lon:6.1},
  {code:"lua",nllb:"lua_Latn",name:"Luba-Kasai",region:"Africa",script:"Latin",lat:-6,lon:22},
  {code:"lg",nllb:"lug_Latn",name:"Ganda",region:"Africa",script:"Latin",lat:0.5,lon:32},
  {code:"luo",nllb:"luo_Latn",name:"Luo",region:"Africa",script:"Latin",lat:-1,lon:34.5},
  {code:"lus",nllb:"lus_Latn",name:"Mizo",region:"South Asia",script:"Latin",lat:23.5,lon:92.7},
  {code:"mag",nllb:"mag_Deva",name:"Magahi",region:"South Asia",script:"Devanagari",lat:25,lon:85.5},
  {code:"mai",nllb:"mai_Deva",name:"Maithili",region:"South Asia",script:"Devanagari",lat:26,lon:86},
  {code:"ml",nllb:"mal_Mlym",name:"Malayalam",region:"South Asia",script:"Other",lat:10,lon:76.5},
  {code:"mr",nllb:"mar_Deva",name:"Marathi",region:"South Asia",script:"Devanagari",lat:19,lon:75},
  {code:"min",nllb:"min_Latn",name:"Minangkabau",region:"Southeast Asia",script:"Latin",lat:-0.5,lon:100.5},
  {code:"mk",nllb:"mkd_Cyrl",name:"Macedonian",region:"Europe",script:"Cyrillic",lat:41.6,lon:21.8},
  {code:"mg",nllb:"plt_Latn",name:"Malagasy",region:"Africa",script:"Latin",lat:-20,lon:47},
  {code:"mt",nllb:"mlt_Latn",name:"Maltese",region:"Europe",script:"Latin",lat:35.9,lon:14.4},
  {code:"mni",nllb:"mni_Beng",name:"Meitei",region:"South Asia",script:"Other",lat:24.5,lon:93.8},
  {code:"mn",nllb:"khk_Cyrl",name:"Mongolian",region:"East Asia",script:"Cyrillic",lat:47,lon:105},
  {code:"mos",nllb:"mos_Latn",name:"Mossi",region:"Africa",script:"Latin",lat:12,lon:-1.5},
  {code:"mi",nllb:"mri_Latn",name:"Maori",region:"Pacific",script:"Latin",lat:-38,lon:176},
  {code:"ms",nllb:"zsm_Latn",name:"Malay",region:"Southeast Asia",script:"Latin",lat:3.5,lon:109},
  {code:"my",nllb:"mya_Mymr",name:"Burmese",region:"Southeast Asia",script:"Other",lat:19.5,lon:96},
  {code:"nl",nllb:"nld_Latn",name:"Dutch",region:"Europe",script:"Latin",lat:52.5,lon:5.2},
  {code:"nn",nllb:"nno_Latn",name:"Norwegian Nynorsk",region:"Europe",script:"Latin",lat:61,lon:8},
  {code:"nb",nllb:"nob_Latn",name:"Norwegian Bokmål",region:"Europe",script:"Latin",lat:62,lon:11},
  {code:"ne",nllb:"npi_Deva",name:"Nepali",region:"South Asia",script:"Devanagari",lat:28,lon:84},
  {code:"nso",nllb:"nso_Latn",name:"Northern Sotho",region:"Africa",script:"Latin",lat:-24,lon:29},
  {code:"nus",nllb:"nus_Latn",name:"Nuer",region:"Africa",script:"Latin",lat:8,lon:31},
  {code:"ny",nllb:"nya_Latn",name:"Chichewa",region:"Africa",script:"Latin",lat:-14,lon:33},
  {code:"oc",nllb:"oci_Latn",name:"Occitan",region:"Europe",script:"Latin",lat:44,lon:3},
  {code:"om",nllb:"gaz_Latn",name:"West Central Oromo",region:"Africa",script:"Latin",lat:8,lon:38},
  {code:"or",nllb:"ory_Orya",name:"Odia",region:"South Asia",script:"Other",lat:20.5,lon:85},
  {code:"pag",nllb:"pag_Latn",name:"Pangasinan",region:"Southeast Asia",script:"Latin",lat:15.8,lon:120},
  {code:"pa",nllb:"pan_Guru",name:"Punjabi",region:"South Asia",script:"Other",lat:31,lon:75},
  {code:"pap",nllb:"pap_Latn",name:"Papiamento",region:"Americas",script:"Latin",lat:12.2,lon:-69},
  {code:"pl",nllb:"pol_Latn",name:"Polish",region:"Europe",script:"Latin",lat:52,lon:20},
  {code:"pt",nllb:"por_Latn",name:"Portuguese",region:"Europe",script:"Latin",lat:39.5,lon:-8},
  {code:"prs",nllb:"prs_Arab",name:"Dari",region:"Middle East",script:"Arabic",lat:34,lon:66},
  {code:"ps",nllb:"pbt_Arab",name:"Southern Pashto",region:"South Asia",script:"Arabic",lat:32,lon:66},
  {code:"qu",nllb:"quy_Latn",name:"Ayacucho Quechua",region:"Americas",script:"Latin",lat:-13.5,lon:-74},
  {code:"ro",nllb:"ron_Latn",name:"Romanian",region:"Europe",script:"Latin",lat:46,lon:25},
  {code:"rn",nllb:"run_Latn",name:"Rundi",region:"Africa",script:"Latin",lat:-3.5,lon:30},
  {code:"ru",nllb:"rus_Cyrl",name:"Russian",region:"Europe",script:"Cyrillic",lat:56,lon:37},
  {code:"sg",nllb:"sag_Latn",name:"Sango",region:"Africa",script:"Latin",lat:6,lon:20},
  {code:"sa",nllb:"san_Deva",name:"Sanskrit",region:"South Asia",script:"Devanagari",lat:25,lon:80},
  {code:"sat",nllb:"sat_Beng",name:"Santali",region:"South Asia",script:"Other",lat:22.5,lon:86},
  {code:"scn",nllb:"scn_Latn",name:"Sicilian",region:"Europe",script:"Latin",lat:37.5,lon:14},
  {code:"shn",nllb:"shn_Mymr",name:"Shan",region:"Southeast Asia",script:"Other",lat:21.5,lon:98},
  {code:"si",nllb:"sin_Sinh",name:"Sinhala",region:"South Asia",script:"Other",lat:7.9,lon:80.7},
  {code:"sk",nllb:"slk_Latn",name:"Slovak",region:"Europe",script:"Latin",lat:48.7,lon:19},
  {code:"sl",nllb:"slv_Latn",name:"Slovenian",region:"Europe",script:"Latin",lat:46,lon:14.8},
  {code:"sm",nllb:"smo_Latn",name:"Samoan",region:"Pacific",script:"Latin",lat:-13.5,lon:-172},
  {code:"sn",nllb:"sna_Latn",name:"Shona",region:"Africa",script:"Latin",lat:-18,lon:31},
  {code:"sd",nllb:"snd_Arab",name:"Sindhi",region:"South Asia",script:"Arabic",lat:26,lon:68.5},
  {code:"so",nllb:"som_Latn",name:"Somali",region:"Africa",script:"Latin",lat:6,lon:46},
  {code:"st",nllb:"sot_Latn",name:"Southern Sotho",region:"Africa",script:"Latin",lat:-29,lon:27},
  {code:"es",nllb:"spa_Latn",name:"Spanish",region:"Europe",script:"Latin",lat:40,lon:-3.7},
  {code:"sq",nllb:"als_Latn",name:"Albanian",region:"Europe",script:"Latin",lat:41,lon:20},
  {code:"sc",nllb:"srd_Latn",name:"Sardinian",region:"Europe",script:"Latin",lat:40,lon:9},
  {code:"sr",nllb:"srp_Cyrl",name:"Serbian",region:"Europe",script:"Cyrillic",lat:44,lon:21},
  {code:"ss",nllb:"ssw_Latn",name:"Swati",region:"Africa",script:"Latin",lat:-26.5,lon:31.5},
  {code:"su",nllb:"sun_Latn",name:"Sundanese",region:"Southeast Asia",script:"Latin",lat:-7,lon:107},
  {code:"sv",nllb:"swe_Latn",name:"Swedish",region:"Europe",script:"Latin",lat:62,lon:15},
  {code:"sw",nllb:"swh_Latn",name:"Swahili",region:"Africa",script:"Latin",lat:-6,lon:36},
  {code:"szl",nllb:"szl_Latn",name:"Silesian",region:"Europe",script:"Latin",lat:50.5,lon:18.5},
  {code:"ta",nllb:"tam_Taml",name:"Tamil",region:"South Asia",script:"Other",lat:11,lon:79},
  {code:"tt",nllb:"tat_Cyrl",name:"Tatar",region:"Europe",script:"Cyrillic",lat:55.5,lon:51},
  {code:"te",nllb:"tel_Telu",name:"Telugu",region:"South Asia",script:"Other",lat:16,lon:79},
  {code:"tg",nllb:"tgk_Cyrl",name:"Tajik",region:"Central Asia",script:"Cyrillic",lat:38.5,lon:71},
  {code:"tl",nllb:"tgl_Latn",name:"Filipino",region:"Southeast Asia",script:"Latin",lat:14.5,lon:121},
  {code:"th",nllb:"tha_Thai",name:"Thai",region:"Southeast Asia",script:"Other",lat:13.5,lon:101},
  {code:"ti",nllb:"tir_Ethi",name:"Tigrinya",region:"Africa",script:"Other",lat:15,lon:39},
  {code:"taq-Latn",nllb:"taq_Latn",name:"Tamasheq (Latin)",region:"Africa",script:"Latin",lat:17,lon:1},
  {code:"taq-Tfng",nllb:"taq_Tfng",name:"Tamasheq (Tifinagh)",region:"Africa",script:"Other",lat:17.5,lon:1.5},
  {code:"tpi",nllb:"tpi_Latn",name:"Tok Pisin",region:"Pacific",script:"Latin",lat:-6,lon:147},
  {code:"tn",nllb:"tsn_Latn",name:"Tswana",region:"Africa",script:"Latin",lat:-24.5,lon:25},
  {code:"ts",nllb:"tso_Latn",name:"Tsonga",region:"Africa",script:"Latin",lat:-25,lon:32},
  {code:"tk",nllb:"tuk_Latn",name:"Turkmen",region:"Central Asia",script:"Latin",lat:39,lon:58},
  {code:"tum",nllb:"tum_Latn",name:"Tumbuka",region:"Africa",script:"Latin",lat:-12,lon:33.5},
  {code:"tr",nllb:"tur_Latn",name:"Turkish",region:"Middle East",script:"Latin",lat:39,lon:35},
  {code:"tw",nllb:"twi_Latn",name:"Twi",region:"Africa",script:"Latin",lat:7.5,lon:-1},
  {code:"tzm",nllb:"tzm_Tfng",name:"Central Atlas Tamazight",region:"Africa",script:"Other",lat:32.5,lon:-5},
  {code:"ug",nllb:"uig_Arab",name:"Uyghur",region:"Central Asia",script:"Arabic",lat:42,lon:86},
  {code:"uk",nllb:"ukr_Cyrl",name:"Ukrainian",region:"Europe",script:"Cyrillic",lat:49,lon:31},
  {code:"umb",nllb:"umb_Latn",name:"Umbundu",region:"Africa",script:"Latin",lat:-12,lon:14},
  {code:"ur",nllb:"urd_Arab",name:"Urdu",region:"South Asia",script:"Arabic",lat:30,lon:70},
  {code:"uz",nllb:"uzn_Latn",name:"Uzbek",region:"Central Asia",script:"Latin",lat:41.5,lon:64},
  {code:"vec",nllb:"vec_Latn",name:"Venetian",region:"Europe",script:"Latin",lat:45.5,lon:12},
  {code:"vi",nllb:"vie_Latn",name:"Vietnamese",region:"Southeast Asia",script:"Latin",lat:16,lon:108},
  {code:"war",nllb:"war_Latn",name:"Waray",region:"Southeast Asia",script:"Latin",lat:11.5,lon:125},
  {code:"wo",nllb:"wol_Latn",name:"Wolof",region:"Africa",script:"Latin",lat:14,lon:-15},
  {code:"xh",nllb:"xho_Latn",name:"Xhosa",region:"Africa",script:"Latin",lat:-32,lon:26},
  {code:"ydd",nllb:"ydd_Hebr",name:"Eastern Yiddish",region:"Europe",script:"Other",lat:50,lon:23},
  {code:"yo",nllb:"yor_Latn",name:"Yoruba",region:"Africa",script:"Latin",lat:7.5,lon:3.9},
  {code:"yue",nllb:"yue_Hant",name:"Cantonese",region:"East Asia",script:"Other",lat:23.1,lon:113.3},
  {code:"zh-Hans",nllb:"zho_Hans",name:"Chinese (Simplified)",region:"East Asia",script:"Other",lat:34,lon:108},
  {code:"zh-Hant",nllb:"zho_Hant",name:"Chinese (Traditional)",region:"East Asia",script:"Other",lat:25,lon:121},
  {code:"zu",nllb:"zul_Latn",name:"Zulu",region:"Africa",script:"Latin",lat:-29,lon:30}
];

const RC={
  "Europe":  {fill:"#3b82f6",stroke:"#2563eb"},
  "Africa":  {fill:"#10b981",stroke:"#059669"},
  "South Asia":{fill:"#ef4444",stroke:"#dc2626"},
  "East Asia":{fill:"#8b5cf6",stroke:"#7c3aed"},
  "Southeast Asia":{fill:"#14b8a6",stroke:"#0d9488"},
  "Middle East":{fill:"#f59e0b",stroke:"#d97706"},
  "Central Asia":{fill:"#ec4899",stroke:"#db2777"},
  "Americas": {fill:"#84cc16",stroke:"#65a30d"},
  "Pacific":  {fill:"#06b6d4",stroke:"#0891b2"}
};

// Map Logic (from User File)
const W=960,H=480;
const projection=d3.geoNaturalEarth1().scale(153).translate([W/2,H/2]);
const path=d3.geoPath().projection(projection);
const svg=d3.select("#map");
const g=svg.append("g");

svg.append("defs").append("clipPath").attr("id","earth-clip")
  .append("path").datum({type:"Sphere"}).attr("d",path);
g.attr("clip-path","url(#earth-clip)");

g.append("path").datum({type:"Sphere"}).attr("fill","#0d111d").attr("d",path);
g.append("path").datum(d3.geoGraticule()()).attr("fill","none").attr("stroke","#334155").attr("opacity",0.3).attr("d",path);

const tip=document.getElementById("tip");
const outer=document.getElementById("map-outer");

let currentZoom=d3.zoomIdentity;
const zoom=d3.zoom().scaleExtent([1,12]).on("zoom",(e)=>{
  currentZoom=e.transform;
  g.attr("transform",e.transform);
  svg.selectAll(".lang-dot").attr("r",d=>Math.max(2.5,5/Math.sqrt(e.transform.k)));
});
svg.call(zoom);

let filtered=LANGS;

function applyFilters(){
  const q=document.getElementById("search").value.toLowerCase().trim();
  const reg=document.getElementById("region-filter").value;
  const scr=document.getElementById("script-filter").value;
  filtered=LANGS.filter(d=>{
    const mq=!q||d.name.toLowerCase().includes(q)||d.code.toLowerCase().includes(q)||d.nllb.toLowerCase().includes(q);
    const mr=reg==="all"||d.region===reg;
    const ms=scr==="all"||d.script===scr;
    return mq&&mr&&ms;
  });
  document.getElementById("badge").textContent=filtered.length+" language"+(filtered.length!==1?"s":"");
  const filteredSet=new Set(filtered.map(d=>d.code));
  svg.selectAll(".lang-dot")
    .classed("dimmed",d=>!filteredSet.has(d.code))
    .classed("highlighted",d=>filteredSet.has(d.code));
}

function renderDots(all){
  const dots=g.selectAll(".lang-dot").data(all,d=>d.code);
  dots.enter().append("circle")
    .attr("class","lang-dot")
    .attr("cx",d=>{const p=projection([d.lon,d.lat]);return p?p[0]:null})
    .attr("cy",d=>{const p=projection([d.lon,d.lat]);return p?p[1]:null})
    .attr("r",5)
    .attr("fill",d=>RC[d.region]?.fill||"#ccc")
    .attr("stroke",d=>RC[d.region]?.stroke||"#888")
    .attr("stroke-width",1.2)
    .attr("opacity",0.88)
    .on("mousemove",(e,d)=>{
      const rect=outer.getBoundingClientRect();
      const x=e.clientX-rect.left, y=e.clientY-rect.top;
      const c=RC[d.region];
      tip.style.display="block";
      tip.style.left=(x + 20)+"px";
      tip.style.top=(y - 20)+"px";
      tip.innerHTML=`
        <div style="font-weight:800; font-size:1.1rem; margin-bottom:4px;">${d.name}</div>
        <div style="font-size:0.85rem; opacity:0.7; font-family:'JetBrains Mono', monospace;">${d.region} · ${d.script}</div>
        <div style="margin-top:10px; display:inline-block; padding:4px 10px; background:${c.fill}22; color:${c.fill}; border:1px solid ${c.fill}44; border-radius:6px; font-size:0.8rem; font-weight:800;">${d.code}</div>
      `;
    })
    .on("mouseleave",()=>tip.style.display="none");
}

document.getElementById("search").addEventListener("input",applyFilters);
document.getElementById("region-filter").addEventListener("change",applyFilters);
document.getElementById("script-filter").addEventListener("change",applyFilters);

document.getElementById("zi").addEventListener("click",()=>svg.transition().duration(300).call(zoom.scaleBy,1.6));
document.getElementById("zo").addEventListener("click",()=>svg.transition().duration(300).call(zoom.scaleBy,0.6));
document.getElementById("reset-btn").addEventListener("click",()=>{
  svg.transition().duration(500).call(zoom.transform,d3.zoomIdentity);
  document.getElementById("search").value="";
  document.getElementById("region-filter").value="all";
  document.getElementById("script-filter").value="all";
  applyFilters();
});

fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
  .then(r=>r.json())
  .then(world=>{
    g.append("path")
      .datum(topojson.feature(world,world.objects.land))
      .attr("fill","#1e293b").attr("stroke","#334155").attr("d",path);
    renderDots(LANGS);
    applyFilters();
  });
