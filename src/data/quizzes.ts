import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ── I. INTRODUCTION ────────────────────────────────────────────────────────
  {
    id: 'qz-intro-1',
    chapterId: 'introduction',
    relatedQaId: 'q1',
    prompt: 'How does Shaykh Tahir al-Jazaʾiri define the Islamic creed (al-ʿAqidah al-Islamiyyah) at the opening of the treatise?',
    arabicCue: 'مَا هِيَ الْعَقِيدَةُ الْإِسْلَامِيَّةُ؟',
    options: [
      'Probable legal rulings derived through juristic analogy (qiyas)',
      'The matters believed in by the people of Islam with decisive certainty (jazm)',
      'Recommended devotional litanies recited after the five daily prayers',
      'Historical narratives transmitted exclusively from early philosophers',
    ],
    correctIndex: 1,
    explanation:
      'Al-ʿAqidah al-Islamiyyah refers to the core truths affirmed by Muslims with decisive certainty (jazm)—a firm assent corresponding to reality and rooted in proof, excluding mere conjecture (zann).',
  },
  {
    id: 'qz-intro-2',
    chapterId: 'introduction',
    relatedQaId: 'q1',
    prompt: 'Linguistically, the Arabic term ʿaqidah derives from the root ʿ-q-d (عقد), which primarily conveys the sense of:',
    arabicCue: 'الْعَقِيدَةُ — مِنَ الْعَقْدِ',
    options: [
      'Binding or tying a knot firmly',
      'Traveling across a vast distance',
      'Measuring weight with a balance',
      'Reciting poetry in rhythmic meter',
    ],
    correctIndex: 0,
    explanation:
      'ʿAqidah comes from ʿaqd, meaning to tie or bind fast—evoking a conviction anchored firmly in the heart without wavering or doubt.',
  },
  {
    id: 'qz-intro-3',
    chapterId: 'introduction',
    relatedQaId: 'q2',
    prompt: 'Which of the following is NOT one of the six pillars of Iman listed in the Hadith of Jibril?',
    arabicCue: 'أَرْكَانُ الْعَقِيدَةِ الْإِسْلَامِيَّةِ سِتَّةٌ',
    options: [
      'Belief in the Angels',
      'Belief in the Revealed Books',
      'Fasting the month of Ramadan',
      'Belief in Divine Predestination (al-Qadar)',
    ],
    correctIndex: 2,
    explanation:
      'Fasting Ramadan is one of the five outward pillars of Islam. The six pillars of Iman are belief in Allah, His angels, His books, His messengers, the Last Day, and al-Qadar (its good and apparent harm).',
  },
  {
    id: 'qz-intro-4',
    chapterId: 'introduction',
    relatedQaId: 'q3',
    prompt: 'When Iman and Islam are mentioned together in classical theology, how are they primarily distinguished?',
    arabicCue: 'الْإِيمَانُ وَالْإِسْلَامُ',
    options: [
      'Iman applies only to prophets, while Islam applies only to ordinary believers',
      'Iman denotes inward assent of the heart (tasdiq), while Islam denotes outward compliance (inqiyad)',
      'Iman refers to charity and pilgrimage, while Islam refers to belief in the unseen',
      'They are completely unrelated terms belonging to separate religions',
    ],
    correctIndex: 1,
    explanation:
      'Mentioned side by side, Iman designates the inward dimension of firm assent (tasdiq qalbi), whereas Islam designates outward submission and obedience (inqiyad) embodied in the five pillars. Together, they are inseparable in authentic religion.',
  },

  // ── II. ILAHIYYAT ──────────────────────────────────────────────────────────
  {
    id: 'qz-ilah-1',
    chapterId: 'ilahiyyat',
    relatedQaId: 'q4',
    prompt: 'Belief in Allah “in summary” (ijmalan) combines which two foundational principles?',
    arabicCue: 'الْإِيمَانُ بِاللَّهِ إِجْمَالًا',
    options: [
      'Affirming every attribute of perfection and negating every attribute of deficiency',
      'Memorizing all ninety-nine Names and every verse of legal rulings',
      'Comparing Allah’s attributes directly to the finest human qualities',
      'Accepting only rational arguments while setting aside revelation',
    ],
    correctIndex: 0,
    explanation:
      'Summary belief (al-iman al-ijmali) holds that Allah is characterized by all attributes of perfection (kamal) and completely transcendent (munazzah) above all attributes of deficiency (nuqsan).',
  },
  {
    id: 'qz-ilah-2',
    chapterId: 'ilahiyyat',
    relatedQaId: 'q5',
    prompt: 'What does the necessary attribute al-Mukhalafah li’l-hawadith signify regarding Allah?',
    arabicCue: 'الْمُخَالَفَةُ لِلْحَوَادِثِ',
    options: [
      'Allah began to exist before the heavens were shaped',
      'Allah is completely dissimilar to all created, temporally originated things',
      'Allah requires intermediaries to hear the prayers of creation',
      'Allah creates only things that resemble one another',
    ],
    correctIndex: 1,
    explanation:
      'Al-Mukhalafah li’l-hawadith is one of the five negating (salbiyyah) attributes, affirming that Allah resembles nothing in creation—reflecting Qur’an 42:11, “There is nothing whatsoever like unto Him.”',
  },
  {
    id: 'qz-ilah-3',
    chapterId: 'ilahiyyat',
    relatedQaId: 'q6',
    prompt: 'Which attribute is the rationally impossible (mustahil) opposite of Qidam (Beginningless Eternity)?',
    arabicCue: 'ضِدُّ الْقِدَمِ',
    options: [
      'Al-Fanaʾ (perishing / coming to an end)',
      'Al-ʿAjz (incapacity)',
      'Al-Huduth (temporal origination / having a beginning)',
      'Al-Taʿaddud (plurality)',
    ],
    correctIndex: 2,
    explanation:
      'Qidam means having no beginning in existence; its direct opposite is huduth—coming into existence after having been non-existent. (Al-Fanaʾ is the opposite of Baqaʾ, endless permanence.)',
  },
  {
    id: 'qz-ilah-4',
    chapterId: 'ilahiyyat',
    relatedQaId: 'q7',
    prompt: 'What is classified as rationally possible (jaʾiz) with respect to Allah the Exalted?',
    arabicCue: 'الْجَائِزُ فِي حَقِّ اللَّهِ تَعَالَى',
    options: [
      'Possessing a partner who assists in governing the universe',
      'Being compelled by external necessity to reward every act',
      'Doing any contingent (possible) thing or refraining from it',
      'Changing from non-existence into existence',
    ],
    correctIndex: 2,
    explanation:
      'The sole comprehensive jaʾiz category regarding Allah is fiʿlu kulli mumkinin aw tarkuhu—performing or omitting any contingent thing freely, according to His wisdom and grace, without external compulsion.',
  },

  // ── III. NUBUWWAT ──────────────────────────────────────────────────────────
  {
    id: 'qz-nub-1',
    chapterId: 'nubuwwat',
    relatedQaId: 'q8',
    prompt: 'According to the classical definition presented in the text, what distinguishes a Messenger (Rasul) from a Prophet (Nabi)?',
    arabicCue: 'الْفَرْقُ بَيْنَ النَّبِيِّ وَالرَّسُولِ',
    options: [
      'A Prophet is an angel, while a Messenger is a human being',
      'A Messenger is given revelation of a law and commanded to convey it, whereas a Prophet receives revelation even if not commanded to convey a new dispensation',
      'A Prophet can perform miracles, while a Messenger cannot',
      'A Messenger achieves his rank through intense philosophical study',
    ],
    correctIndex: 1,
    explanation:
      'Both are chosen human beings receiving revelation (a pure divine gift, not earned). Every Rasul is a Nabi, with the added commission of conveying a revealed law to a people.',
  },
  {
    id: 'qz-nub-2',
    chapterId: 'nubuwwat',
    relatedQaId: 'q9',
    prompt: 'Which set accurately lists the four necessary (wajib) attributes of the Messengers?',
    arabicCue: 'الصِّفَاتُ الْوَاجِبَةُ لِلرُّسُلِ',
    options: [
      'Sidq, Amanah, Tabligh, and Fatanah',
      'Wujud, Qidam, Baqaʾ, and Wahdaniyyah',
      'Sidq, Kitman, Amanah, and Baladah',
      'Wealth, Kingship, Eloquence, and Longevity',
    ],
    correctIndex: 0,
    explanation:
      'The four necessary attributes of the Messengers are Truthfulness (Sidq), Trustworthiness/protection from sin (Amanah), Conveyance (Tabligh), and Keen Intelligence (Fatanah).',
  },
  {
    id: 'qz-nub-3',
    chapterId: 'nubuwwat',
    relatedQaId: 'q9',
    prompt: 'Which of the following is permissible (jaʾiz) with respect to the Messengers?',
    arabicCue: 'الْجَائِزُ فِي حَقِّ الرُّسُلِ',
    options: [
      'Concealing part of the revealed message out of fear',
      'Committing minor treachery in worldly trusts',
      'Ordinary human traits such as eating, sleeping, and mild illness that do not diminish their rank',
      'Being outwitted in defending the truth due to dullness of mind',
    ],
    correctIndex: 2,
    explanation:
      'Ordinary human conditions (al-aʿrad al-bashariyyah) that cause no detraction from their exalted station—like eating, drinking, marriage, and mild illness—are permissible, showing they are relatable human exemplars.',
  },
  {
    id: 'qz-nub-4',
    chapterId: 'nubuwwat',
    relatedQaId: 'q10',
    prompt: 'In the definition of a prophetic miracle (muʿjizah), what specifically distinguishes it from a saintly marvel (karamah)?',
    arabicCue: 'أَمْرٌ خَارِقٌ لِلْعَادَةِ مَقْرُونٌ بِالتَّحَدِّي',
    options: [
      'It occurs only during the daytime',
      'It is coupled with a claim to prophethood and a public challenge (tahaddi) to match it',
      'It can be learned and reproduced by anyone with enough training',
      'It never involves breaking the habitual course of nature',
    ],
    correctIndex: 1,
    explanation:
      'While both a muʿjizah and a karamah break habitual natural custom, a muʿjizah is specifically paired with a claim to prophethood and a challenge (tahaddi) that opponents cannot match, confirming the messenger’s truthfulness.',
  },

  // ── IV. SAM'IYYAT ──────────────────────────────────────────────────────────
  {
    id: 'qz-sam-1',
    chapterId: 'samiyyat',
    relatedQaId: 'q11',
    prompt: 'How are the Angels (al-Malaʾikah) described in Islamic creed?',
    arabicCue: 'الْمَلَائِكَةُ عَلَيْهِمُ السَّلَامُ',
    options: [
      'Honored, subtle beings created of light who neither eat nor disobey Allah',
      'Beings created from smokeless fire who choose freely between obedience and sin',
      'Deceased righteous humans elevated to a heavenly rank',
      'Abstract metaphors for natural weather forces with no real existence',
    ],
    correctIndex: 0,
    explanation:
      'Angels are real, honored servants of Allah—subtle luminous beings (ajsam nuraniyyah), neither male nor female, who do not eat or drink and never disobey what Allah commands them.',
  },
  {
    id: 'qz-sam-2',
    chapterId: 'samiyyat',
    relatedQaId: 'q12',
    prompt: 'Which pairing of revealed Scripture and Prophet is correct?',
    arabicCue: 'الْكُتُبُ السَّمَاوِيَّةُ الْأَرْبَعَةُ',
    options: [
      'Zabur — Prophet Musa (Moses)',
      'Tawrat — Prophet Dawud (David)',
      'Injil — Prophet ʿIsa (Jesus)',
      'Tawrat — Prophet Ibrahim (Abraham)',
    ],
    correctIndex: 2,
    explanation:
      'The four major named scriptures are the Tawrat revealed to Musa, the Zabur to Dawud, the Injil to ʿIsa, and the Noble Qur’an to Muhammad ﷺ (while Ibrahim received the Suhuf / scrolls).',
  },
  {
    id: 'qz-sam-3',
    chapterId: 'samiyyat',
    relatedQaId: 'q13',
    prompt: 'Why are topics like the Angels, the Scale (Mizan), and the Bridge (Sirat) grouped under Samʿiyyat?',
    arabicCue: 'السَّمْعِيَّاتُ',
    options: [
      'Because they are known solely through empirical laboratory observation',
      'Because knowledge of these unseen realities is established through authoritative revelation (hearing/transmission)',
      'Because belief in them is optional for advanced scholars only',
      'Because they pertain exclusively to rules of Arabic recitation',
    ],
    correctIndex: 1,
    explanation:
      'Samʿiyyat literally means “matters received by hearing/transmission”—unseen realities (ghaybiyyat) that reason affirms as possible, while their actual existence and details are known through the Qur’an and authentic Sunnah.',
  },
  {
    id: 'qz-sam-4',
    chapterId: 'samiyyat',
    relatedQaId: 'q14',
    prompt: 'In the Sunni doctrine of Qadaʾ and Qadar, how are divine sovereignty and human responsibility balanced?',
    arabicCue: 'الْقَضَاءُ وَالْقَدَرُ وَالْكَسْبُ',
    options: [
      'Humans are utterly forced with no choice or moral accountability (pure jabr)',
      'Humans independently create their own acts outside Allah’s will and knowledge',
      'Everything occurs by Allah’s knowledge, will, and creation, while humans possess acquisition (kasb) and choice (ikhtiyar) grounding accountability',
      'Allah knows only universal laws and not particular human actions',
    ],
    correctIndex: 2,
    explanation:
      'The balanced middle path affirms that nothing happens outside Allah’s eternal knowledge, will, and creation, while affirming genuine human choice (ikhtiyar) and acquisition (kasb) in voluntary actions—avoiding both fatalism (jabr) and absolute independence (tafwid).',
  },
];
