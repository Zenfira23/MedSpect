// ═══ MedSpect Quiz & Video Data ═══
const CATEGORIES = {
  anatomy: { az: 'Anatomiya', color: '#00e5c7' },
  technique: { az: 'Cərrahi Texnika', color: '#7c3aed' },
  complications: { az: 'Ağırlaşmalar', color: '#ef4444' },
  pharmacology: { az: 'Farmakologiya', color: '#f59e0b' },
  diagnosis: { az: 'Diaqnostika', color: '#3b82f6' }
};

const VIDEOS = [
  {
    id: 'appendectomy',
    title: 'Laparoskopik Appendektomiya',
    description: 'Kəskin appendisitin laparoskopik yolla cərrahi müalicəsi. Trokar yerləşdirilməsi, appendiksin mobilizasiyası və çıxarılması.',
    duration: '12:30',
    thumbnail: '',
    category: 'Ümumi Cərrahiyyə',
    difficulty: 'Orta',
    quizCount: 6,
    // Demo: using a free surgical video placeholder
    videoSrc: '',
    quizzes: [
      {
        id: 'app-q1', timestamp: 15, category: 'anatomy',
        question: 'Appendiks hansı anatomik strukturun hissəsidir?',
        options: ['Çeкum (kor bağırsaq)', 'Siqmoid bağırsaq', 'İleum', 'Ascending kolon'],
        correct: 0,
        explanation: 'Appendiks vermiformis çekumun (kor bağırsağın) medial divarından, teniya kolinin birləşdiyi nöqtədən çıxır. Uzunluğu 2-20 sm arasında dəyişir.'
      },
      {
        id: 'app-q2', timestamp: 35, category: 'technique',
        question: 'Laparoskopik appendektomiyada ilk trokar adətən haradan yerləşdirilir?',
        options: ['Sol qalça nahiyəsi', 'Sağ qalça nahiyəsi', 'Göbək (umbilikal)', 'Epiqastrik nahiyə'],
        correct: 2,
        explanation: 'İlk trokar (10mm) göbək nahiyəsindən Hasson və ya Veress iynəsi texnikası ilə yerləşdirilir. Bu, kamera portu kimi istifadə olunur və pnevmoperitoneum yaradılır.'
      },
      {
        id: 'app-q3', timestamp: 55, category: 'anatomy',
        question: 'Appendiksin qan təchizatı hansı arteriya vasitəsilə olur?',
        options: ['A. ileocolica', 'A. appendicularis', 'A. colica dextra', 'A. mesenterica inferior'],
        correct: 1,
        explanation: 'A. appendicularis a. ileocolicanın şaxəsidir və mezoappendiks daxilində yerləşir. Əməliyyat zamanı bu arteriyanın etibarlı liqasiyası vacibdir.'
      },
      {
        id: 'app-q4', timestamp: 80, category: 'complications',
        question: 'Appendektomiyadan sonra ən çox rast gəlinən ağırlaşma hansıdır?',
        options: ['Bağırsaq keçməzliyi', 'Yara infeksiyası', 'Qanaxma', 'Peritonit'],
        correct: 1,
        explanation: 'Yara infeksiyası (surgical site infection) appendektomiyadan sonra ən çox rast gəlinən ağırlaşmadır (5-10%). Risk faktorlarına perforasiya, qanqrenoz appendisit və uzun əməliyyat müddəti daxildir.'
      },
      {
        id: 'app-q5', timestamp: 105, category: 'pharmacology',
        question: 'Kəskin appendisitdə əməliyyatönü hansı antibiotik rejimi daha çox tövsiyə olunur?',
        options: ['Sadəcə Metronidazol', 'Sefazolin + Metronidazol', 'Vankomisin', 'Amoksisilin'],
        correct: 1,
        explanation: 'Sefazolin (1-ci nəsil sefalosporin) + Metronidazol kombinasiyası gram-mənfi və anaerob bakteriyalara qarşı geniş spektrli örtük təmin edir. Perforasiya olmayan hallarda tək doza kifayət edir.'
      },
      {
        id: 'app-q6', timestamp: 130, category: 'diagnosis',
        question: 'Alvarado skorunda neçə bal appendektomiya üçün göstəriş sayılır?',
        options: ['3-4 bal', '5-6 bal', '7 və daha çox', '10 bal'],
        correct: 2,
        explanation: 'Alvarado (MANTRELS) skoru 10 bal üzərindən qiymətləndirilir. 7-10 bal yüksək ehtimalla appendisitə işarə edir və cərrahi müdaxilə tövsiyə olunur. 5-6 bal müşahidə və görüntüləmə tələb edir.'
      }
    ]
  },
  {
    id: 'cholecystectomy',
    title: 'Laparoskopik Xolesistektomiya',
    description: 'Öd kisəsinin laparoskopik yolla çıxarılması. Calot üçbucağının disseksiyası, sistik arteriya və kanalın bağlanması.',
    duration: '15:45',
    thumbnail: '',
    category: 'Hepatobiliar Cərrahiyyə',
    difficulty: 'Orta',
    quizCount: 6,
    videoSrc: '',
    quizzes: [
      {
        id: 'chol-q1', timestamp: 15, category: 'anatomy',
        question: 'Calot üçbucağının sərhədləri hansılardır?',
        options: [
          'Sistik kanal, ümumi qaraciyər kanalı, qaraciyərin alt səthi',
          'Sistik arteriya, ümumi öd kanalı, qaraciyər',
          'Sistik kanal, ümumi öd kanalı, 12-barmaq bağırsaq',
          'Portal vena, qaraciyər arteriyası, öd kisəsi'
        ],
        correct: 0,
        explanation: 'Calot (hepatosistik) üçbucağının sərhədləri: medial — ümumi qaraciyər kanalı (ductus hepaticus communis), lateral — sistik kanal (ductus cysticus), superior — qaraciyərin alt səthi. Bu üçbucaqda sistik arteriya yerləşir.'
      },
      {
        id: 'chol-q2', timestamp: 35, category: 'technique',
        question: '"Critical View of Safety" (CVS) nədir?',
        options: [
          'Öd kisəsinin tam çıxarılması',
          'Calot üçbucağında yalnız 2 strukturun öd kisəsinə daxil olduğunun təsdiqi',
          'İntraoperativ xolanqioqrafiya',
          'Öd kanalının stentlənməsi'
        ],
        correct: 1,
        explanation: 'CVS Strasberg tərəfindən təklif edilib. 3 kriteriyası var: 1) Calot üçbucağı yağ və fibroz toxumadan təmizlənir, 2) Öd kisəsinin aşağı 1/3 qaraciyər yatağından ayrılır, 3) Öd kisəsinə yalnız 2 struktur (sistik kanal və arteriya) daxil olduğu görünür.'
      },
      {
        id: 'chol-q3', timestamp: 55, category: 'complications',
        question: 'Laparoskopik xolesistektomiyada öd kanalı zədələnməsinin tezliyi nə qədərdir?',
        options: ['0.01-0.05%', '0.1-0.5%', '1-2%', '5-10%'],
        correct: 1,
        explanation: 'Öd kanalı zədələnməsi laparoskopik xolesistektomiyada 0.1-0.5% hallarda baş verir. Açıq cərrahiyyədə bu rəqəm 0.1-0.2%-dir. CVS-nin düzgün əldə edilməsi bu riski minimuma endirir.'
      },
      {
        id: 'chol-q4', timestamp: 80, category: 'anatomy',
        question: 'Sistik arteriyanın ən çox mənşəyi hansı damardan olur?',
        options: ['Sol qaraciyər arteriyası', 'Sağ qaraciyər arteriyası', 'Ümumi qaraciyər arteriyası', 'Gastroduodenal arteriya'],
        correct: 1,
        explanation: 'Sistik arteriya halların ~75%-ində sağ qaraciyər arteriyasından (a. hepatica dextra) ayrılır. Lakin anatomik variasiyalar çox tez-tez rast gəlinir — ikiləşmiş sistik arteriya, aberrant mənşə və s.'
      },
      {
        id: 'chol-q5', timestamp: 105, category: 'pharmacology',
        question: 'Öd kolikasında ağrı kəsici kimi hansı qrup dərmanlar birinci seçimdir?',
        options: ['Opioidlər', 'NSAİİ (qeyri-steroid iltihabəleyhinə)', 'Paracetamol', 'Spazmolitiklər'],
        correct: 1,
        explanation: 'NSAİİ (xüsusilə Diklofenak 75mg IM) öd kolikasında birinci seçim ağrıkəsicidir. Prostaglandin sintezini inhibə edərək öd kisəsi kontraktiliyasını azaldır. Opioidlər Oddi sfinkterinin spazmına səbəb ola bilər.'
      },
      {
        id: 'chol-q6', timestamp: 130, category: 'diagnosis',
        question: 'Kəskin xolesistitdə Murphy əlaməti nədir?',
        options: [
          'Sağ qalça ağrısı',
          'İnspirasiya zamanı sağ qabırğaaltı nahiyədə palpasiyada ağrıdan nəfəsin kəsilməsi',
          'Sol çiyin ağrısı',
          'Göbəkətrafı ağrı'
        ],
        correct: 1,
        explanation: 'Murphy əlaməti: xəstə dərin nəfəs alarkən sağ qabırğaaltı nahiyəyə palpasiya edilir. İltihablaşmış öd kisəsi diafraqmanın hərəkəti ilə aşağı enərək ələ toxunur və ağrıdan nəfəs kəsilir. USQ-da sonografik Murphy əlaməti də qiymətləndirilir.'
      }
    ]
  },
  {
    id: 'hernia',
    title: 'İnquinal Herniya Təmiri (TEP)',
    description: 'Total ekstraperitoneal (TEP) üsulu ilə qasıq yırtığının mesh ilə plastikası. Preperitoneal məkanın yaradılması və mesh yerləşdirilməsi.',
    duration: '18:20',
    thumbnail: '',
    category: 'Ümumi Cərrahiyyə',
    difficulty: 'Çətin',
    quizCount: 6,
    videoSrc: '',
    quizzes: [
      {
        id: 'her-q1', timestamp: 15, category: 'anatomy',
        question: 'İnquinal kanalın ön divarını hansı struktur əmələ gətirir?',
        options: ['Fascia transversalis', 'M. obliquus externus aponerozu', 'M. obliquus internus', 'Conjoint tendon'],
        correct: 1,
        explanation: 'İnquinal kanalın ön divarını m. obliquus externus abdominis-in aponerozu əmələ gətirir. Arxa divarı fascia transversalis, tavanı m. obliquus internus və m. transversus, döşəməsi isə inquinal ligament (Poupart) təşkil edir.'
      },
      {
        id: 'her-q2', timestamp: 35, category: 'anatomy',
        question: 'Hesselbach üçbucağı hansı tip yırtıqla əlaqədardır?',
        options: ['Dolayı (indirekt) inquinal', 'Birbaşa (direkt) inquinal', 'Femoral', 'Umbilikal'],
        correct: 1,
        explanation: 'Hesselbach üçbucağı birbaşa inquinal yırtığın çıxış yeridir. Sərhədləri: medial — m. rectus abdominis, lateral — a. epigastrica inferior, inferior — inquinal ligament. Dolayı yırtıq isə daxili inquinal halqadan (a. epigastrica inferior-un lateralından) çıxır.'
      },
      {
        id: 'her-q3', timestamp: 55, category: 'technique',
        question: 'TEP əməliyyatında preperitoneal məkan hansı anatomik təbəqələr arasındadır?',
        options: [
          'Dəri və dərialtı toxuma',
          'Periton və fascia transversalis arasında',
          'M. rectus və aponerozu arasında',
          'Periton və omentum arasında'
        ],
        correct: 1,
        explanation: 'TEP (Total Ekstraperitoneal) texnikasında cərrah periton boşluğuna daxil olmadan, periton ilə fascia transversalis (arxa rektus qını) arasındakı preperitoneal məkanda işləyir. Bu məkan balon disseksiya ilə yaradılır.'
      },
      {
        id: 'her-q4', timestamp: 80, category: 'complications',
        question: 'İnquinal herniya təmirindən sonra ən çox zədələnən sinir hansıdır?',
        options: ['N. femoralis', 'N. ilioinguinalis', 'N. obturatorius', 'N. genitofemoralis'],
        correct: 1,
        explanation: 'N. ilioinguinalis inquinal kanalda ən səthi yerləşən sinirdir və cərrahi müdaxilə zamanı ən çox zədələnmə riski daşıyır. Zədələnmə qasıq nahiyəsi və skrotum/labia majus dərisində hissiyyat itkisinə səbəb olur.'
      },
      {
        id: 'her-q5', timestamp: 105, category: 'pharmacology',
        question: 'Herniya təmirində mesh infeksiyasının profilaktikası üçün nə tövsiyə olunur?',
        options: [
          'Postoperativ 7 gün antibiotik',
          'Əməliyyatönü tək doza I nəsil sefalosporin',
          'Antibiotik lazım deyil',
          'Topikal antibiotik məlhəm'
        ],
        correct: 1,
        explanation: 'Mesh istifadə olunan təmiz (clean) herniya əməliyyatlarında əməliyyatönü tək doza profilaktik antibiotik (Sefazolin 1-2g IV) tövsiyə olunur. Bu, yara infeksiyası riskini ~50% azaldır.'
      },
      {
        id: 'her-q6', timestamp: 130, category: 'diagnosis',
        question: 'Hernianın boğulma (strangulasiya) əlamətlərinə hansı daxil deyil?',
        options: [
          'Şişliyin geri qaytarılmaması (irreductible)',
          'Üzərində dəri rənginin dəyişməsi',
          'Ağrısız, yumşaq şişlik',
          'Ürəkbulanma və qusma'
        ],
        correct: 2,
        explanation: 'Ağrısız, yumşaq və asanlıqla geri qaytarılan (reducible) şişlik sadə (uncomplicated) herniyanın əlamətidir. Strangulasiya zamanı herniya ağrılı, gərgin, irreductible olur, dəri rəngi dəyişir, bağırsaq keçməzliyi əlamətləri (qusma, qəbizlik) ortaya çıxır.'
      }
    ]
  }
];
