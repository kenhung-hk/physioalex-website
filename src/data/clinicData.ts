export type Lang = 'en' | 'zh'

export interface BilingualText {
  en: string
  zh: string
}

export const CLINIC_INFO = {
  shortName: {
    en: 'Dr Cure Physiotherapy Centre',
    zh: '醫理博士物理治療中心',
  },
  fullName: {
    en: 'Dr Cure Musculoskeletal Pain & Sports Injury Physiotherapy Centre',
    zh: '醫理博士肌骼痛症及運動創傷物理治療中心',
  },
  tagline: {
    en: 'We Care, We Cure',
    zh: '醫理醫您 · 全心為您',
  },
  precisionMotto: {
    en: 'Accurate Diagnosis · Targeted Treatment · Optimal Outcomes',
    zh: '精準診斷 · 精心治療 · 精華效果',
  },
  phonePrimary: '+852 9639 5826',
  phoneSecondary: '+852 3690 2900',
  phoneDisplay: '(+852) 9639 5826 / 3690 2900',
  whatsappNumber: '85296395826',
  whatsappUrl: 'https://wa.me/85296395826',
  email: 'drcure.physio@gmail.com',
  instagramUrl: 'https://instagram.com/dr.alexchan_hk',
  instagramHandle: '@dr.alexchan_hk',
  aadumUrl: 'https://aadum.co/',
  addressShort: {
    en: 'Rm 509, China Insurance Group Bldg, 141 Des Voeux Rd Central, HK',
    zh: '中環德輔道中141號中保集團大廈509室',
  },
  addressFull: {
    en: 'Rm 509, 5/F, China Insurance Group Building, 141 Des Voeux Road Central, Central, Hong Kong',
    zh: '香港中環德輔道中141號中保集團大廈5樓509室',
  },
  mtrNote: {
    en: '2-min walk from Sheung Wan MTR Exit E3',
    zh: '港鐵上環站 E3 出口步行約 2 分鐘',
  },
  hours: {
    en: 'Mon – Sat: 9:00 am – 7:30 pm',
    zh: '星期一至六：上午 9:00 – 晚上 7:30',
  },
  hoursNote: {
    en: 'Closed on Sundays & Public Holidays · By Appointment Only',
    zh: '星期日及公眾假期休息 · 敬請預約',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=China+Insurance+Group+Building+141+Des+Voeux+Road+Central+Hong+Kong',
}

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: {
      en: 'Treat the Root Cause',
      zh: '針對病因 · 根治痛症',
    },
    subtitle: {
      en: 'Farewell to guesswork',
      zh: '告別盲目治療',
    },
    description: {
      en: 'We combine real-time diagnostic musculoskeletal ultrasound with biomechanical reasoning to locate the exact injured tendon, nerve, or joint structure—delivering targeted recovery rather than temporary relief.',
      zh: '結合即時肌骼超聲波造影與生物力學分析，精準找出受損肌腱、神經或關節根源，對焦治療而非只作短暫舒緩。',
    },
  },
  {
    number: '02',
    title: {
      en: 'Detailed Examination',
      zh: '詳盡精密檢查',
    },
    subtitle: {
      en: 'Movement, orthopaedic & ultrasound',
      zh: '動作、骨科及即時超聲波造影',
    },
    description: {
      en: 'Every consultation begins with movement screening, orthopaedic testing, and high-resolution GE LOGIQ ultrasound imaging, followed by a clear visual explanation of your diagnosis.',
      zh: '每次診症均包含動作檢查、骨科測試及高解像度肌骼超聲波檢查，並向您清晰分析及解釋病因。',
    },
  },
  {
    number: '03',
    title: {
      en: '1-to-1 Dedicated Physio Session',
      zh: '一對一專屬物理治療',
    },
    subtitle: {
      en: 'Doctor & Master qualified care',
      zh: '博士及碩士專科物理治療師主理',
    },
    description: {
      en: 'Unrushed, private 1-on-1 clinical sessions led by Doctor and Master qualified physiotherapists using one-stop advanced equipment in our calm Central clinic.',
      zh: '由擁有博士及碩士專科學位的物理治療師一對一全程跟進，配以一站式先進儀器，於舒適私密的中環診所接受治療。',
    },
  },
]

export const CARE_PATHWAY = [
  {
    step: '01',
    title: { en: 'Assessment', zh: '全面檢查' },
    tag: { en: 'Precision Diagnostics', zh: '精準診斷' },
    points: [
      { en: 'Movement Assessment', zh: '動作功能檢查' },
      { en: 'Orthopaedic & Neurological Assessment', zh: '骨科及神經系統檢查' },
      { en: 'Real-Time Diagnostic Ultrasound', zh: '即時肌肉骨骼超聲波造影檢查' },
    ],
    image: 'images/physio/dr-alex-2.jpeg',
    caption: {
      en: 'Live musculoskeletal ultrasound scanning in clinic',
      zh: '診所內進行即時肌骼超聲波造影檢查',
    },
  },
  {
    step: '02',
    title: { en: 'Explanation', zh: '分析及解釋病因' },
    tag: { en: 'Visual Clarity', zh: '清晰透明' },
    points: [
      { en: 'Live ultrasound & X-ray imaging walkthrough', zh: '即時超聲波及影像報告解說' },
      { en: '3D anatomical model breakdown of root causes', zh: '3D 解剖模型講解痛症成因' },
      { en: 'Personalized recovery roadmap & timeline', zh: '度身訂造個人化康復方案' },
    ],
    image: 'images/physio/dr-alex-1.jpeg',
    caption: {
      en: 'Dr. Alex Chan walking through ultrasound findings with a patient',
      zh: '陳博士即場透過超聲波螢幕為患者講解病因',
    },
  },
  {
    step: '03',
    title: { en: 'Targeted Treatment', zh: '對焦一站式治療' },
    tag: { en: 'Optimal Outcomes', zh: '精華效果' },
    points: [
      { en: 'Ultrasound-Guided Dry Needling & Manual Therapy', zh: '超聲波引導乾針及手法整脊舒整治療' },
      { en: 'Focused Shockwave, 1064nm Laser & RF Fascia', zh: '聚焦式衝擊波、高能量激光及射頻筋膜鬆解' },
      { en: 'Exercise Rehabilitation & Posture Correction', zh: '針對性運動治療及姿勢矯正' },
    ],
    image: 'images/clinic/treatment-room.jpeg',
    caption: {
      en: 'Well-equipped private treatment suite in Central',
      zh: '配備齊全先進儀器的中環專屬治療室',
    },
  },
]

export const PHILOSOPHY_CARDS = [
  { src: 'images/philosophy/card-1.jpeg', title: { en: 'Treatment Philosophy Overview', zh: '處理肌骼痛症及運動創傷治療理念' } },
  { src: 'images/philosophy/card-2.jpeg', title: { en: 'Precision Care Vision', zh: '精準診斷 · 精心治療 · 精華效果' } },
  { src: 'images/philosophy/card-3.jpeg', title: { en: 'What to Expect in Our Session', zh: '物理治療診症及治療過程' } },
  { src: 'images/philosophy/card-4.jpeg', title: { en: 'Step 1: Assessment', zh: '檢查：動作、骨科及即時超聲波' } },
  { src: 'images/philosophy/card-5.jpeg', title: { en: 'Step 2: Explanation', zh: '分析及解釋病因' } },
  { src: 'images/philosophy/card-6.jpeg', title: { en: 'Step 3: Ultrasound Dry Needling, Shockwave & Laser', zh: '治療：超聲波乾針、衝擊波及高能量激光' } },
  { src: 'images/philosophy/card-7.jpeg', title: { en: 'Step 3: Manipulation, Exercise & Fascial Therapy', zh: '治療：整脊舒整、運動及筋膜鬆解治療' } },
  { src: 'images/philosophy/card-8.jpeg', title: { en: 'Step 3: IFT, Ultrasound & Spinal Traction', zh: '治療：干擾波、超聲波及脊椎牽引治療' } },
]

export const DR_ALEX_PROFILE = {
  name: {
    en: 'Dr. Alex Chan',
    zh: '陳博士 (Dr. Alex Chan)',
  },
  honorific: {
    en: 'Doctor of Physical Therapy · Consultant Physiotherapist',
    zh: '物理治療博士 · 顧問物理治療師',
  },
  bio: {
    en: 'Registered in both Hong Kong and Australia with international clinical and teaching experience, Dr. Alex Chan specializes in musculoskeletal ultrasound diagnostics, ultrasound-guided interventional dry needling, and complex spine and sports injury rehabilitation. He regularly serves as an international faculty member and invited speaker for universities, orthopaedic surgeons, and physiotherapy associations across Asia.',
    zh: '陳博士為香港及澳洲註冊物理治療師，具備澳洲臨床執業經驗，專精於肌肉骨骼超聲波造影診斷、超聲波引導乾針治療，以及複雜脊椎與運動創傷康復。他經常獲邀擔任大學、骨科醫學院及物理治療學會之國際導師及講者，致力推動精準物理治療的專業發展。',
  },
  quotableQualifications: [
    {
      en: 'Hong Kong Registered Physiotherapist',
      zh: '香港註冊物理治療師',
    },
    {
      en: 'Australia Registered Physiotherapist (with Australia working experience)',
      zh: '澳洲註冊物理治療師（具澳洲執業經驗）',
    },
    {
      en: 'Doctor of Physical Therapy (Arcadia University, USA)',
      zh: '物理治療博士（美國阿卡迪亞大學）',
    },
    {
      en: 'MSc of Manipulative Physiotherapy (Hong Kong Polytechnic University)',
      zh: '手法物理治療碩士（香港理工大學）',
    },
    {
      en: 'Bachelor of Science in Physiotherapy (Curtin University, Australia)',
      zh: '物理治療學士（澳洲科廷大學）',
    },
    {
      en: 'Diploma in Interventional Pain Medicine (Korea University, Korea)',
      zh: '介入性鎮痛醫學文憑（韓國高麗大學）',
    },
  ],
  certificates: [
    {
      en: 'Elbow / Wrist / Hand — Martinolli Ultrasound (Italy)',
      zh: '手肘 / 手腕 / 手部超聲波 — Martinolli Ultrasound（意大利）',
    },
    {
      en: 'Upper Limb Peripheral Nerve — Martinolli Ultrasound (Amsterdam)',
      zh: '上肢周邊神經超聲波 — Martinolli Ultrasound（荷蘭阿姆斯特丹）',
    },
    {
      en: 'Hip / Knee / Ankle / Foot — Martinolli Ultrasound (Taiwan)',
      zh: '髖 / 膝 / 踝 / 足部超聲波 — Martinolli Ultrasound（台灣）',
    },
    {
      en: 'Shoulder / Hip — Martinolli Ultrasound (Hong Kong)',
      zh: '肩膊 / 髖關節超聲波 — Martinolli Ultrasound（香港）',
    },
    {
      en: 'Distal Upper Limb — Martinolli Ultrasound (Hong Kong)',
      zh: '遠端上肢超聲波 — Martinolli Ultrasound（香港）',
    },
    {
      en: 'Diagnostic & Interventional Ultrasound of the Spine (Sonoskill, Amsterdam)',
      zh: '脊椎超聲檢查及介入（荷蘭 Sonoskill）',
    },
    {
      en: 'Ultrasound Guided Dry Needling (MSKM)',
      zh: '超聲波引導乾針治療證書（MSKM）',
    },
    {
      en: 'Musculoskeletal Ultrasound RMSK Review Course (MSKM)',
      zh: '肌肉骨骼超聲波造影證書（RMSK 專業進修）',
    },
    {
      en: 'Dry Needling Certification (APPE, Australia)',
      zh: '澳洲乾針治療法證書（APPE）',
    },
  ],
}

export const SERVICE_PILLARS = [
  {
    id: 'sports',
    badge: { en: 'Specialty 01', zh: '專科服務 01' },
    title: {
      en: 'Sports & Accident Injuries',
      zh: '運動創傷及意外受傷',
    },
    summary: {
      en: 'Rapid, imaging-guided diagnosis and performance rehabilitation for runners, athletes, weekend warriors, and acute trauma recovery.',
      zh: '為運動員、跑步愛好者及意外受傷人士提供即時超聲波診斷及針對性康復方案，縮短復原時間並減低復發風險。',
    },
    conditions: [
      { en: 'Sports Injuries (ligament sprains, muscle tears, tendinopathy)', zh: '各類運動創傷（韌帶扭傷、肌肉撕裂、肌腱炎）' },
      { en: 'Accident & Acute Trauma Rehabilitation', zh: '意外受傷及急性創傷康復' },
      { en: 'Post-Operative Orthopaedic Recovery', zh: '骨科手術後功能復健' },
      { en: 'Return-to-Sport Biomechanical Screening', zh: '重返運動生物力學評估' },
    ],
  },
  {
    id: 'msk',
    badge: { en: 'Specialty 02', zh: '專科服務 02' },
    title: {
      en: 'Musculoskeletal & Nerve Pain',
      zh: '肌腱系統及神經系統檢查及治療',
    },
    summary: {
      en: 'Comprehensive root-cause assessment and multi-modal treatment for acute, chronic, and degenerative spine, joint, and nerve conditions.',
      zh: '全面評估並處理急慢性脊椎、關節、肌肉及周邊神經痛症，針對退化與結構性失衡制定長遠方案。',
    },
    conditions: [
      { en: 'Scoliosis & Postural Alignment', zh: '脊椎側彎及姿勢矯正' },
      { en: 'Muscle Imbalance & Myofascial Pain', zh: '肌肉失衡及肌筋膜痛症' },
      { en: 'Spinal Pain, Herniated Disc & Degeneration (Neck / Back / Sciatica)', zh: '脊椎痛症、椎間盤突出、坐骨神經痛及退化' },
      { en: 'Shoulder / Elbow / Wrist / Hip / Knee / Ankle Pain', zh: '肩膊、手肘、手腕、髖關節、膝頭、踝關節痛症（如五十肩、媽媽手、滑鼠手）' },
    ],
  },
  {
    id: 'education',
    badge: { en: 'Specialty 03', zh: '專科服務 03' },
    title: {
      en: 'Public Talks & Clinical Education',
      zh: '專業講座及臨床培訓',
    },
    summary: {
      en: 'Evidence-based public health seminars, corporate ergonomic workshops, and accredited musculoskeletal ultrasound training for clinicians.',
      zh: '為公眾、企業、大專院校及醫療專業人員舉辦實證健康講座、人體工學工作坊及肌骼超聲波認證培訓課程。',
    },
    conditions: [
      { en: 'University Guest Lectures (CUHK, PolyU, HKU, Korea Univ.)', zh: '大學客席教學（中大、理大、港大、韓國高麗大學）' },
      { en: 'Medical & Physiotherapy Ultrasound Workshops (HKCOS, HKIMM, HKPA)', zh: '醫學會及物理治療肌骼超聲波工作坊（HKCOS、HKIMM）' },
      { en: 'TV Health Education (RTHK 31/32, TVB)', zh: '電視健康節目分享（港台《凝聚香港》、TVB《流行都市》）' },
      { en: 'Corporate Ergonomics & Injury Prevention Seminars', zh: '企業痛症預防及職業健康講座' },
    ],
  },
]

export type TreatmentCategory = 'all' | 'diagnostics' | 'manual' | 'modalities' | 'rehab'

export interface TreatmentItem {
  id: string
  category: Exclude<TreatmentCategory, 'all'>
  name: BilingualText
  description: BilingualText
  highlight: BilingualText
  image: string
  imageFit?: 'cover' | 'contain'
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'msk-ultrasound',
    category: 'diagnostics',
    name: {
      en: 'Musculoskeletal Ultrasound',
      zh: '肌肉骨骼超聲波造影',
    },
    highlight: { en: 'Real-Time Imaging', zh: '即時動態影像' },
    description: {
      en: 'Musculoskeletal ultrasound produces high-resolution images of tendons, ligaments, muscles, joints, and nerves in real time—providing valuable diagnostic clarity for safe, accurate treatment.',
      zh: '肌骼超聲波可即時呈現肌腱、韌帶、肌肉、關節及神經的高解像度影像，提供珍貴臨床資訊，讓治療更安全精準。',
    },
    image: 'images/treatments/msk-ultrasound.png',
    imageFit: 'cover',
  },
  {
    id: 'manipulative-therapy',
    category: 'manual',
    name: {
      en: 'Manipulative Therapy',
      zh: '手法治療及整脊舒整',
    },
    highlight: { en: 'Hands-On Precision', zh: '專科手法矯正' },
    description: {
      en: 'Well-trained and skilled hand movements are core to manual therapy—improving tissue extensibility, restoring range of motion, mobilizing soft tissue and joints, modulating pain, and reducing swelling or restriction.',
      zh: '透過專業熟練的手法鬆動或舒整關節與軟組織，有效提升組織延展性、增加關節活動度、緩解疼痛及減少發炎與緊繃。',
    },
    image: 'images/treatments/manipulative-therapy.png',
    imageFit: 'cover',
  },
  {
    id: 'acupuncture',
    category: 'manual',
    name: {
      en: 'Modern Acupuncture & Dry Needling',
      zh: '現代針灸及超聲波引導乾針',
    },
    highlight: { en: 'Targeted Neuromuscular Relief', zh: '精準針刺修復' },
    description: {
      en: 'Modern acupuncture in physiotherapy is guided by physical assessment (and ultrasound imaging when indicated) to select optimal target points—using fewer needles to deliver faster, measurable functional improvement.',
      zh: '建基於詳細體格檢查（並可配合超聲波引導）精選關鍵穴位或受損組織位置，以精簡針數迅速改善身體功能及促進修復。',
    },
    image: 'images/treatments/acupuncture.png',
    imageFit: 'cover',
  },
  {
    id: 'shockwave',
    category: 'modalities',
    name: {
      en: 'Piezowave Focused Shockwave',
      zh: 'Piezowave 聚焦式衝擊波',
    },
    highlight: { en: 'Non-Invasive Deep Repair', zh: '非入侵性深層修復' },
    description: {
      en: 'A proven non-invasive solution for stubborn musculoskeletal pain used widely in physiotherapy, orthopaedics, and sports medicine—especially effective for chronic tendon disorders, calcifications, back, and neck pain.',
      zh: '廣泛應用於骨科、運動醫學及物理治療的非入侵性療法，專治慢性肌腱勞損、筋膜炎、鈣化及頑固頸背痛症。',
    },
    image: 'images/treatments/shockwave.jpeg',
    imageFit: 'contain',
  },
  {
    id: 'rf-fascia',
    category: 'modalities',
    name: {
      en: 'Radiofrequency Fascia Mobilization',
      zh: '射頻筋膜鬆解治療',
    },
    highlight: { en: 'East-Meets-West Deep Heat', zh: '中西合璧深層鬆解' },
    description: {
      en: 'Combines Western radiofrequency deep thermal energy with traditional scraping principles to release tight muscle and fascia and break down scar tissue—often delivering immediate pain relief and greater mobility.',
      zh: '融合西方射頻深層熱能與傳統刮痧概念，有效鬆解緊繃肌肉與筋膜、分解沾黏疤痕組織，不少患者即時感到痛楚減輕及活動度提升。',
    },
    image: 'images/treatments/rf-fascia.jpeg',
    imageFit: 'contain',
  },
  {
    id: 'btl-laser',
    category: 'modalities',
    name: {
      en: 'BTL 1064nm High-Intensity Laser',
      zh: 'BTL 高能量生物刺激激光',
    },
    highlight: { en: 'Up to 10cm Tissue Depth', zh: '穿透深達 10 厘米' },
    description: {
      en: 'Produces a unique 1064 nm wavelength with penetration depth up to 10 cm into tissue—exceptionally effective for accelerating cellular healing and managing acute or chronic sports and orthopaedic pain.',
      zh: '採用獨特 1064nm 波長，穿透深度可達 10 厘米，顯著加速深層組織癒合及消炎鎮痛，專為運動創傷與骨科復健設計。',
    },
    image: 'images/treatments/btl-laser.jpg',
    imageFit: 'contain',
  },
  {
    id: 'ultrasound-therapy',
    category: 'modalities',
    name: {
      en: 'HandsFree Sono® Ultrasound Therapy',
      zh: '多頻超聲波治療儀',
    },
    highlight: { en: 'Rotary Field Technology', zh: '旋轉聲場技術' },
    description: {
      en: 'BTL ergonomic multi-frequency ultrasound heads with visual and acoustic contact control, featuring HandsFree Sono® Rotary Field Technology for fast, even, and comfortable deep tissue therapy.',
      zh: '配備視聽接觸監控之 BTL 多頻超聲波治療頭及獨特 HandsFree Sono® 旋轉聲場技術，提供快速、均勻且舒適的深層組織修復。',
    },
    image: 'images/treatments/ultrasound-therapy.jpg',
    imageFit: 'contain',
  },
  {
    id: 'ift',
    category: 'modalities',
    name: {
      en: 'Interferential Therapy (IFT)',
      zh: '干擾波電療 (IFT)',
    },
    highlight: { en: 'Pain Relief & Circulation', zh: '止痛消腫促進循環' },
    description: {
      en: 'Transmits targeted electrical impulses through the skin into deep injured tissues—clinically proven for pain modulation, muscle stimulation, enhanced local blood flow, and reduction of edema.',
      zh: '將特定頻率電流傳遞至深層受傷組織，經臨床證實有助舒緩疼痛、刺激肌肉收縮、增加局部血液循環及消除水腫。',
    },
    image: 'images/treatments/ift.jpg',
    imageFit: 'contain',
  },
  {
    id: 'spinal-traction',
    category: 'rehab',
    name: {
      en: 'Spinal Traction Bed',
      zh: '電腦脊椎牽引治療床',
    },
    highlight: { en: 'Decompression Therapy', zh: '脊椎減壓治療' },
    description: {
      en: 'Engineered to gently decompress the cervical and lumbar spine—ideal for treating herniated discs, sciatica, degenerative disc disease, pinched nerves, and chronic lower back conditions.',
      zh: '專為頸椎及腰椎減壓而設，針對治療椎間盤突出、坐骨神經痛、椎間盤退化、神經受壓及各類腰背痛問題。',
    },
    image: 'images/treatments/spinal-traction.jpeg',
    imageFit: 'cover',
  },
  {
    id: 'cupping',
    category: 'manual',
    name: {
      en: 'Cupping Therapy',
      zh: '拔罐治療',
    },
    highlight: { en: 'Myofascial Decompression', zh: '筋膜負壓舒緩' },
    description: {
      en: 'Creates gentle negative pressure to lift tight myofascial layers and draw fresh circulation to stressed tissues—helping relieve back pain, neck stiffness, tension headaches, and muscle fatigue.',
      zh: '透過負壓吸力鬆解表層及深層筋膜張力並促進血液循環，有效舒緩腰背痛、頸部僵硬、緊張性頭痛及肌肉疲勞。',
    },
    image: 'images/treatments/cupping.png',
    imageFit: 'cover',
  },
  {
    id: 'insole',
    category: 'rehab',
    name: {
      en: 'Tailor-Made Insoles',
      zh: '度身訂造矯正鞋墊',
    },
    highlight: { en: 'Biomechanical Foot Support', zh: '個人化足部力學支撐' },
    description: {
      en: 'Custom-molded following thorough subjective and objective foot biomechanics assessment to match your exact foot structure—correcting undesirable posture and reducing lower-limb strain.',
      zh: '經詳細主觀及客觀足部力學檢查後度身訂造，完美貼合個人足弓結構，改善不良步態與姿勢並減輕下肢痛楚。',
    },
    image: 'images/treatments/insole.png',
    imageFit: 'cover',
  },
]

export interface TvAppearance {
  id: string
  program: BilingualText
  date: string
  topic: BilingualText
  vimeoId: string
  channel: string
}

export const TV_APPEARANCES: TvAppearance[] = [
  {
    id: 'rthk-2024-12',
    channel: 'RTHK 31',
    program: { en: 'RTHK 31 — Cohesion HK', zh: '港台 31《凝聚香港》' },
    date: '2024.12',
    topic: { en: 'Neck Pain: Why You Should Not Massage Blindly', zh: '頸痛咪亂按' },
    vimeoId: '1039613553',
  },
  {
    id: 'rthk-2023-11',
    channel: 'RTHK 32',
    program: { en: 'RTHK 32 — Cohesion HK', zh: '港台 32《凝聚香港》' },
    date: '2023.11',
    topic: { en: 'Spinal Manipulation: Is It Right for Everyone?', zh: '正骨係咪人人都做得？' },
    vimeoId: '886411661',
  },
  {
    id: 'tvb-2023-08',
    channel: 'TVB',
    program: { en: 'TVB — Pleasure & Leisure', zh: 'TVB《流行都市》' },
    date: '2023.08',
    topic: { en: "De Quervain's Tenosynovitis (Mother's Thumb)", zh: '媽媽手' },
    vimeoId: '857796306',
  },
  {
    id: 'tvb-2023-04',
    channel: 'TVB',
    program: { en: 'TVB — Pleasure & Leisure', zh: 'TVB《流行都市》' },
    date: '2023.04',
    topic: { en: 'Carpal Tunnel Syndrome (Mouse Hand)', zh: '腕管綜合症（滑鼠手）' },
    vimeoId: '818018580',
  },
  {
    id: 'tvb-2023-02',
    channel: 'TVB',
    program: { en: 'TVB — Pleasure & Leisure', zh: 'TVB《流行都市》' },
    date: '2023.02',
    topic: { en: 'Manual Spinal Adjustment & Mobilization', zh: '舒整治療' },
    vimeoId: '797313926',
  },
  {
    id: 'tvb-2022-12',
    channel: 'TVB',
    program: { en: 'TVB — Pleasure & Leisure', zh: 'TVB《流行都市》' },
    date: '2022.12',
    topic: { en: 'Tech Neck & Smartphone Posture Strain', zh: '手機頸 Tech Neck' },
    vimeoId: '781430735',
  },
  {
    id: 'tvb-2022-11',
    channel: 'TVB',
    program: { en: 'TVB — Pleasure & Leisure', zh: 'TVB《流行都市》' },
    date: '2022.11',
    topic: { en: 'Sciatica: Root Causes & Physiotherapy Relief', zh: '坐骨神經痛' },
    vimeoId: '772914633',
  },
  {
    id: 'tvb-2022-04',
    channel: 'TVB',
    program: { en: 'TVB — Pleasure & Leisure', zh: 'TVB《流行都市》' },
    date: '2022.04',
    topic: { en: "Physiotherapy Rehabilitation for Parkinson's Disease", zh: '柏金遜症復健' },
    vimeoId: '726950832',
  },
  {
    id: 'tvb-2020-05',
    channel: 'TVB',
    program: { en: 'TVB — Vital Lifeline', zh: 'TVB《最強生命線》' },
    date: '2020.05',
    topic: { en: 'Anterior Pelvic Tilt vs. Belly Fat', zh: '真假大肚腩（骨盆前傾解析）' },
    vimeoId: '726953809',
  },
]

export const LECTURE_HIGHLIGHTS = [
  {
    org: 'Korea University',
    tag: { en: 'International Faculty', zh: '國際導師' },
    title: {
      en: "International Faculty — Korea University's 2027 Fellowship in Interventional Pain Medicine",
      zh: '韓國高麗大學 2027 介入性鎮痛醫學專科培訓國際導師',
    },
  },
  {
    org: 'HKCOS',
    tag: { en: 'Orthopaedic Surgeons', zh: '骨科醫學院' },
    title: {
      en: 'Ultrasound Workshop organised by the Hong Kong College of Orthopaedic Surgeons',
      zh: '香港骨科醫學院 (HKCOS) 肌肉骨骼超聲波工作坊',
    },
  },
  {
    org: 'CUHK',
    tag: { en: 'University Module', zh: '中大課程' },
    title: {
      en: 'Speaker for Module MRGO6301: MSK Ultrasound in Musculoskeletal Medicine & Geriatric Orthopaedics (CUHK)',
      zh: '香港中文大學 MRGO6301 肌肉骨骼醫學、康復及老年骨科超聲波客席講者',
    },
  },
  {
    org: 'HKIMM',
    tag: { en: 'Medical Webinar', zh: '醫學研討會' },
    title: {
      en: 'MSK Ultrasound Hip Sonoanatomy & Pathologies — Hong Kong Institute of Musculoskeletal Medicine',
      zh: '香港肌骼醫學會 (HKIMM) 髖關節超聲解剖與病變專題講座',
    },
  },
  {
    org: 'MEGA Conference 2026',
    tag: { en: 'Keynote Speaker', zh: '大會講者' },
    title: {
      en: 'Speaker at Multi-Specialty Medical MEGA Conference 2026',
      zh: '2026 跨專科大型醫學會議 (Multi-Specialty Medical MEGA Conference) 講者',
    },
  },
  {
    org: 'AADUM / Asia Series',
    tag: { en: '19+ Cohorts Taught', zh: '逾 19 屆專業課程' },
    title: {
      en: 'Upper Limb (19 Groups), Lower Limb (12 Groups), Spine MSK Ultrasound & Ultrasound-Guided Dry Needling Series',
      zh: '上肢（19屆）、下肢（12屆）、脊椎肌骼超聲波及超聲波引導乾針臨床培訓系列',
    },
  },
  {
    org: 'International Symposium',
    tag: { en: 'Cross-Border Teaching', zh: '國際臨床課程' },
    title: {
      en: 'International Course on Ultrasound-Guided Physiotherapy & High-Intensity Laser + Chongqing Cadaveric Anatomy Workshops',
      zh: '超音波引導物理治療 × 高能量雷射臨床應用國際課程及重慶醫科大學解剖學工作坊',
    },
  },
  {
    org: 'Malaysia / Asia-Pacific',
    tag: { en: 'Regional Outreach', zh: '亞太區學術交流' },
    title: {
      en: 'Anatomy of Lateral Ankle Sprain (Malaysia Physiotherapy Student Association) & Frozen Shoulder / Elbow Webinars',
      zh: '馬來西亞物理治療學會腳踝扭傷解剖講座及五十肩、手肘超聲波臨床研討會',
    },
  },
]

export const GALLERY_PHOTOS = [
  { src: 'images/gallery/event-1.jpeg', label: { en: 'Clinical Ultrasound Training', zh: '肌骼超聲波臨床培訓' } },
  { src: 'images/gallery/event-2.jpeg', label: { en: 'Hands-On MSK Workshop', zh: '實務解剖與超聲波工作坊' } },
  { src: 'images/gallery/event-3.jpg', label: { en: 'Dr. Alex Chan Clinical Practice', zh: '臨床診症與專業交流' } },
  { src: 'images/gallery/event-4.jpeg', label: { en: 'Ultrasound Masterclass', zh: '超聲波進階大師班' } },
  { src: 'images/gallery/event-5.jpeg', label: { en: 'International Faculty Session', zh: '國際專科培訓分享' } },
  { src: 'images/gallery/event-6.jpeg', label: { en: 'Applied Anatomy Seminar', zh: '臨床應用解剖學研討會' } },
  { src: 'images/gallery/event-7.jpeg', label: { en: 'Physiotherapy Education', zh: '物理治療師專業培訓' } },
  { src: 'images/gallery/event-8.jpeg', label: { en: 'Sports & MSK Symposium', zh: '運動創傷與肌骼痛症講座' } },
  { src: 'images/gallery/event-9.jpg', label: { en: 'Academic Lecture Series', zh: '專題醫學講座' } },
  { src: 'images/gallery/event-10.jpeg', label: { en: 'Live Demonstration', zh: '現場超聲波示範' } },
  { src: 'images/gallery/event-11.jpg', label: { en: 'Clinical Certification Cohort', zh: '超聲波認證班學員合照' } },
  { src: 'images/gallery/event-12.jpeg', label: { en: 'Regional Teaching Exchange', zh: '亞太區臨床教學交流' } },
]
