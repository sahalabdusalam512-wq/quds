import { Chapter, QAItem } from '../types';

export const AUTHOR_INFO = {
  titleAr: 'الجَوَاهِرُ الكَلَامِيَّةُ فِي إِيضَاحِ العَقِيدَةِ الإِسْلَامِيَّةِ',
  titleEn: 'Al-Jawahir al-Kalamiyya',
  subtitleEn: 'The Theological Jewels in Clarifying the Islamic Creed',
  authorAr: 'الشَّيْخُ طَاهِرُ بْنُ صَالِحٍ الجَزَائِرِيُّ الدِّمَشْقِيُّ',
  authorEn: "Shaykh Tahir al-Jaza'iri",
  dates: '1268–1338 AH / 1852–1920 CE',
  bio: "Composed by the renowned Damascene scholar, educator, and bibliographer Shaykh Tahir ibn Salih al-Jaza'iri, Al-Jawahir al-Kalamiyya presents the core tenets of Sunni Islamic theology (ʿAqidah) in a lucid question-and-answer format. Rooted in the six pillars of faith from the Hadith of Jibril and guided by classical rational and scriptural proofs, it was crafted specifically so students can grasp essential doctrine with clarity, precision, and freedom from needless sectarian polemics.",
};

export const CHAPTERS: Chapter[] = [
  {
    id: 'introduction',
    numeral: 'I',
    arabicTitle: 'المُقَدِّمَةُ',
    englishTitle: 'Introduction',
    transliteration: 'Al-Muqaddimah',
    subtitle: 'Definition of ʿAqidah, Iman, and Islam',
    description:
      'Foundational definitions establishing what Islamic creed signifies, its six core pillars, and the harmonious relationship between inward faith (Iman) and outward submission (Islam).',
  },
  {
    id: 'ilahiyyat',
    numeral: 'II',
    arabicTitle: 'الإِلَهِيَّاتُ',
    englishTitle: 'Ilahiyyat',
    transliteration: 'Divine Theology',
    subtitle: "Attributes of Allah: Wajib, Mustahil, and Ja'iz",
    description:
      'Belief in Allah in summary and in detail—examining the rationally necessary attributes of perfection, the impossible attributes of deficiency, and what is contingently possible regarding His actions.',
  },
  {
    id: 'nubuwwat',
    numeral: 'III',
    arabicTitle: 'النُّبُوَّاتُ',
    englishTitle: 'Nubuwwat',
    transliteration: 'Prophethood',
    subtitle: 'Messengers, Prophets, and Miracles',
    description:
      'The reality of divine revelation through chosen human beings, the distinction between Prophet and Messenger, the attributes proper to them, and the evidentiary role of miracles (muʿjizat).',
  },
  {
    id: 'samiyyat',
    numeral: 'IV',
    arabicTitle: 'السَّمْعِيَّاتُ',
    englishTitle: "Sam'iyyat",
    transliteration: 'Revealed Matters',
    subtitle: 'Angels, Books, the Last Day, and Qada & Qadr',
    description:
      'Unseen realities established through authoritative revelation—the noble angels, revealed scriptures, resurrection and reckoning, and the divine decree alongside human moral responsibility.',
  },
];

export const QA_ITEMS: QAItem[] = [
  // ── I. INTRODUCTION (المقدمة) ──────────────────────────────────────────────
  {
    id: 'q1',
    number: 1,
    chapterId: 'introduction',
    topic: 'Definition of ʿAqidah',
    questionAr: 'مَا هِيَ الْعَقِيدَةُ الْإِسْلَامِيَّةُ؟',
    questionEn: 'What is the Islamic creed (al-ʿAqidah al-Islamiyyah)?',
    answerAr:
      'هِيَ الْأُمُورُ الَّتِي يَعْتَقِدُهَا أَهْلُ الْإِسْلَامِ، أَيْ يَجْزِمُونَ بِصِحَّتِهَا وَيُصَدِّقُونَ بِهَا تَصْدِيقًا جَازِمًا مُطَابِقًا لِلْوَاقِعِ عَنْ دَلِيلٍ.',
    answerEn:
      'It consists of the matters believed in by the people of Islam—that is, the truths of which they are firmly certain, affirming them with decisive assent corresponding to reality and grounded in proof.',
    commentary:
      'Linguistically, ʿaqidah derives from ʿaqd (binding a knot firmly), signifying a conviction tied fast in the heart without hesitation or doubt. Shaykh Tahir opens the treatise with this concise definition to distinguish genuine creedal certainty (jazm) from mere conjecture (zann) or unexamined assumption.',
    proofRef: 'Qur’an 49:15 — “The believers are only those who have believed in Allah and His Messenger and then do not doubt.”',
    keyTerms: [
      { arabic: 'الْعَقِيدَةُ', transliteration: 'ʿAqidah', meaning: 'Firmly bound creed' },
      { arabic: 'الْجَزْمُ', transliteration: 'Jazm', meaning: 'Decisive certainty' },
      { arabic: 'التَّصْدِيقُ', transliteration: 'Tasdiq', meaning: 'Inward assent' },
    ],
  },
  {
    id: 'q2',
    number: 2,
    chapterId: 'introduction',
    topic: 'Pillars of Iman',
    questionAr: 'مَا هِيَ أَرْكَانُ الْعَقِيدَةِ الْإِسْلَامِيَّةِ؟',
    questionEn: 'What are the foundational pillars of the Islamic creed (Iman)?',
    answerAr:
      'أَرْكَانُ الْعَقِيدَةِ الْإِسْلَامِيَّةِ سِتَّةُ أَشْيَاءَ، وَهِيَ: الْإِيمَانُ بِاللَّهِ تَعَالَى، وَالْإِيمَانُ بِمَلَائِكَتِهِ، وَالْإِيمَانُ بِكُتُبِهِ، وَالْإِيمَانُ بِرُسُلِهِ، وَالْإِيمَانُ بِالْيَوْمِ الْآخِرِ، وَالْإِيمَانُ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ.',
    answerEn:
      'The pillars of the Islamic creed are six: belief in Allah the Exalted, belief in His angels, belief in His revealed books, belief in His messengers, belief in the Last Day, and belief in divine predestination (al-qadar), both its good and its apparent harm.',
    commentary:
      'These six pillars mirror the Prophet’s ﷺ reply to the Angel Jibril when asked about Iman. The entirety of Al-Jawahir al-Kalamiyya is organized around unpacking these six articles systematically—moving from the Creator to the channels of revelation, and finally to the hereafter and divine decree.',
    proofRef: 'Sahih Muslim (Hadith of Jibril); Qur’an 2:285 & 4:136.',
    keyTerms: [
      { arabic: 'أَرْكَانُ الْإِيمَانِ', transliteration: 'Arkan al-Iman', meaning: 'Pillars of faith' },
      { arabic: 'الْقَدَرُ', transliteration: 'al-Qadar', meaning: 'Divine measure/decree' },
    ],
  },
  {
    id: 'q3',
    number: 3,
    chapterId: 'introduction',
    topic: 'Iman and Islam',
    questionAr: 'مَا الْفَرْقُ بَيْنَ الْإِيمَانِ وَالْإِسْلَامِ، وَمَا الْعَلَاقَةُ بَيْنَهُمَا؟',
    questionEn: 'What is the difference between Iman and Islam, and how are they related?',
    answerAr:
      'الْإِيمَانُ هُوَ التَّصْدِيقُ الْقَلْبِيُّ بِكُلِّ مَا جَاءَ بِهِ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ مِمَّا عُلِمَ مِنَ الدِّينِ بِالضَّرُورَةِ. وَالْإِسْلَامُ هُوَ الِانْقِيَادُ وَالْخُضُوعُ الظَّاهِرُ لِأَوَامِرِ اللَّهِ تَعَالَى وَنَوَاهِيهِ، وَأَرْكَانُهُ خَمْسَةٌ: الشَّهَادَتَانِ، وَإِقَامُ الصَّلَاةِ، وَإِيتَاءُ الزَّكَاةِ، وَصَوْمُ رَمَضَانَ، وَحَجُّ الْبَيْتِ لِمَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا. وَهُمَا مُتَلَازِمَانِ فِي الدِّينِ الْحَقِّ.',
    answerEn:
      'Iman (faith) is the heart’s firm assent to everything the Prophet ﷺ brought that is necessarily known to be part of the religion. Islam (submission) is outward compliance and yielding to the commands and prohibitions of Allah the Exalted, resting on five pillars: the two testimonies of faith, establishing prayer, giving zakah, fasting Ramadan, and pilgrimage to the Sacred House for one able to make the journey. In authentic religion, the two are inseparably intertwined.',
    commentary:
      'Classical scholars note that when Iman and Islam are mentioned together, Iman designates the inward dimension (beliefs of the heart) while Islam designates the outward dimension (acts of the limbs and tongue). When mentioned singly, each encompasses the whole of the religion. Inward conviction gives life to outward deeds, and outward obedience safeguards and bears witness to inward conviction.',
    proofRef: 'Qur’an 49:14; Hadith of Jibril (Bukhari & Muslim).',
    keyTerms: [
      { arabic: 'الْإِيمَانُ', transliteration: 'Iman', meaning: 'Inward faith/assent' },
      { arabic: 'الْإِسْلَامُ', transliteration: 'Islam', meaning: 'Outward submission' },
      { arabic: 'الِانْقِيَادُ', transliteration: 'Inqiyad', meaning: 'Compliance & yielding' },
    ],
  },

  // ── II. ILAHIYYAT (الإلهيات) ───────────────────────────────────────────────
  {
    id: 'q4',
    number: 4,
    chapterId: 'ilahiyyat',
    topic: 'Belief in Allah (Summary)',
    questionAr: 'كَيْفَ الْإِيمَانُ بِاللَّهِ سُبْحَانَهُ وَتَعَالَى إِجْمَالًا؟',
    questionEn: 'How is belief in Allah, Glorified and Exalted is He, in summary (ijmalan)?',
    answerAr:
      'هُوَ أَنْ نَعْتَقِدَ أَنَّ اللَّهَ سُبْحَانَهُ وَتَعَالَى مُتَّصِفٌ بِجَمِيعِ صِفَاتِ الْكَمَالِ، وَمُنَزَّهٌ عَنْ جَمِيعِ صِفَاتِ النُّقْصَانِ.',
    answerEn:
      'It is to believe firmly that Allah, Glorified and Exalted is He, is characterized by every attribute of absolute perfection, and is wholly transcendent above every attribute of deficiency or imperfection.',
    commentary:
      'This summary formula (al-iman al-ijmali) expresses the two poles of Islamic theology: affirmation (ithbat) of all perfection befitting Divine Majesty, and negation/transcendence (tanzih) of every limitation, flaw, or likeness to created beings. It is obligatory upon every morally responsible person (mukallaf) as the overarching principle governing all specific attributes.',
    proofRef: 'Qur’an 42:11 — “There is nothing whatsoever like unto Him, and He is the All-Hearing, the All-Seeing.”',
    keyTerms: [
      { arabic: 'إِجْمَالًا', transliteration: 'Ijmalan', meaning: 'In summary / generally' },
      { arabic: 'الْكَمَالُ', transliteration: 'Kamal', meaning: 'Perfection' },
      { arabic: 'التَّنْزِيهُ', transliteration: 'Tanzih', meaning: 'Transcendence' },
    ],
  },
  {
    id: 'q5',
    number: 5,
    chapterId: 'ilahiyyat',
    topic: 'Necessary Attributes (Wajib)',
    questionAr: 'كَيْفَ الْإِيمَانُ بِاللَّهِ سُبْحَانَهُ وَتَعَالَى تَفْصِيلًا؟ (الصِّفَاتُ الْوَاجِبَةُ)',
    questionEn: 'How is belief in Allah in detail (tafsilan) — what are the Necessary (Wajib) attributes?',
    answerAr:
      'هُوَ أَنْ نَعْتَقِدَ أَنَّ اللَّهَ سُبْحَانَهُ وَتَعَالَى مَوْصُوفٌ بِالْوُجُودِ، وَالْقِدَمِ، وَالْبَقَاءِ، وَالْمُخَالَفَةِ لِلْحَوَادِثِ، وَالْقِيَامِ بِنَفْسِهِ، وَالْوَحْدَانِيَّةِ، وَالْحَيَاةِ، وَالْعِلْمِ، وَالْقُدْرَةِ، وَالْإِرَادَةِ، وَالسَّمْعِ، وَالْبَصَرِ، وَالْكَلَامِ؛ وَأَنَّهُ حَيٌّ، عَلِيمٌ، قَادِرٌ، مُرِيدٌ، سَمِيعٌ، بَصِيرٌ، مُتَكَلِّمٌ.',
    answerEn:
      'It is to believe that Allah, Glorified and Exalted is He, is described with Existence (Wujud), Beginningless Eternity (Qidam), Endless Permanence (Baqaʾ), Dissimilarity to created things (Mukhalafah li’l-hawadith), Self-Subsistence (Qiyam bi-nafsihi), Oneness (Wahdaniyyah), Life (Hayat), Knowledge (ʿIlm), Power (Qudrah), Will (Iradah), Hearing (Samʿ), Sight (Basar), and Speech (Kalam)—and that He is Living, All-Knowing, All-Powerful, Willing, All-Hearing, All-Seeing, and Speaking.',
    commentary:
      'In classical kalam, “rationally necessary” (wajib ʿaqli) means that whose non-existence the intellect cannot conceive. These twenty attributes are traditionally grouped into four categories: (1) Nafsiyyah (Essential: Existence), (2) Salbiyyah (Five negating attributes: Qidam, Baqaʾ, Mukhalafah, Qiyam bi-nafsihi, Wahdaniyyah), (3) Maʿani (Seven entitative attributes: Life, Knowledge, Power, Will, Hearing, Sight, Speech), and (4) Maʿnawiyyah (the seven corresponding states of being Living, Knowing, etc.). Note that Allah’s perfections are infinite; these twenty are the foundational ones highlighted by rational and scriptural proof.',
    proofRef: 'Qur’an 57:3, 112:1–4, 2:255, 4:164.',
    keyTerms: [
      { arabic: 'الْوَاجِبُ', transliteration: 'Wajib', meaning: 'Rationally necessary' },
      { arabic: 'الْقِدَمُ', transliteration: 'Qidam', meaning: 'Beginningless eternity' },
      { arabic: 'الْوَحْدَانِيَّةُ', transliteration: 'Wahdaniyyah', meaning: 'Absolute oneness' },
      { arabic: 'الْمُخَالَفَةُ لِلْحَوَادِثِ', transliteration: 'Mukhalafah', meaning: 'Dissimilarity to creation' },
    ],
  },
  {
    id: 'q6',
    number: 6,
    chapterId: 'ilahiyyat',
    topic: 'Impossible Attributes (Mustahil)',
    questionAr: 'مَا الَّذِي يَسْتَحِيلُ فِي حَقِّ اللَّهِ تَعَالَى؟',
    questionEn: 'What is rationally impossible (Mustahil) with respect to Allah the Exalted?',
    answerAr:
      'يَسْتَحِيلُ فِي حَقِّهِ تَعَالَى أَضْدَادُ الصِّفَاتِ الْوَاجِبَةِ، كَالْعَدَمِ، وَالْحُدُوثِ، وَالْفَنَاءِ، وَمُمَاثَلَةِ الْحَوَادِثِ، وَالِاحْتِيَاجِ إِلَى الْغَيْرِ، وَالتَّعَدُّدِ، وَالْمَوْتِ، وَالْجَهْلِ، وَالْعَجْزِ، وَالْإِكْرَاهِ، وَالصَّمَمِ، وَالْعَمَى، وَالْبَكَمِ، وَكُلِّ نَقْصٍ لَا يَلِيقُ بِجَلَالِهِ.',
    answerEn:
      'Impossible with respect to Him, Exalted is He, are the opposites of the necessary attributes—such as non-existence, coming into being in time, perishing, resembling created things, needing another, plurality or having a partner, death, ignorance, incapacity, compulsion, deafness, blindness, muteness, and every deficiency unbefitting His Majesty.',
    commentary:
      '“Rationally impossible” (mustahil ʿaqli) means that whose existence the intellect cannot conceive in relation to the Necessary Being. Because the universe exists, is ordered, and changes, its Creator cannot share its contingency or limitation; for instance, were He in need of a cause, an infinite regress (tasalsul) or circularity (dawr) would ensue, both of which are rationally untenable.',
    proofRef: 'Qur’an 21:22 — “Had there been within the heavens and earth gods besides Allah, both would have been ruined.”',
    keyTerms: [
      { arabic: 'الْمُسْتَحِيلُ', transliteration: 'Mustahil', meaning: 'Rationally impossible' },
      { arabic: 'الْحُدُوثُ', transliteration: 'Huduth', meaning: 'Temporal origination' },
      { arabic: 'التَّعَدُّدُ', transliteration: 'Taʿaddud', meaning: 'Plurality / multiplicity' },
    ],
  },
  {
    id: 'q7',
    number: 7,
    chapterId: 'ilahiyyat',
    topic: 'Possible Attribute (Jaʾiz)',
    questionAr: 'مَا الَّذِي يَجُوزُ فِي حَقِّ اللَّهِ تَعَالَى؟',
    questionEn: 'What is rationally possible (Jaʾiz) with respect to Allah the Exalted?',
    answerAr:
      'يَجُوزُ فِي حَقِّهِ تَعَالَى فِعْلُ كُلِّ مُمْكِنٍ أَوْ تَرْكُهُ؛ فَلَا يَجِبُ عَلَيْهِ سُبْحَانَهُ فِعْلُ شَيْءٍ مِنَ الْمُمْكِنَاتِ وَلَا تَرْكُهُ، بَلْ يَفْعَلُ مَا يَشَاءُ وَيَحْكُمُ مَا يُرِيدُ بِحِكْمَتِهِ وَفَضْلِهِ.',
    answerEn:
      'Possible with respect to Him, Exalted is He, is the doing of any contingent (possible) thing or refraining from it. Nothing among contingent acts is incumbent upon Him to do or omit; rather, He creates and decrees whatever He wills out of His wisdom and pure grace.',
    commentary:
      'The category of jaʾiz (also called mumkin) covers all created realities—bringing a world into existence, enriching or testing, sending rain, or rewarding out of grace. Affirming this single comprehensive principle preserves Allah’s absolute sovereignty and freedom (ikhtiyar), distinguishing the Islamic understanding of God from deterministic natural causation or external obligation.',
    proofRef: 'Qur’an 28:68 — “Your Lord creates what He wills and chooses.”',
    keyTerms: [
      { arabic: 'الْجَائِزُ', transliteration: 'Jaʾiz', meaning: 'Rationally possible' },
      { arabic: 'الْمُمْكِنُ', transliteration: 'Mumkin', meaning: 'Contingent thing' },
      { arabic: 'الْفَضْلُ', transliteration: 'Fadl', meaning: 'Divine grace/bounty' },
    ],
  },

  // ── III. NUBUWWAT (النبوات) ───────────────────────────────────────────────
  {
    id: 'q8',
    number: 8,
    chapterId: 'nubuwwat',
    topic: 'Prophets and Messengers',
    questionAr: 'كَيْفَ الْإِيمَانُ بِرُسُلِ اللَّهِ عَلَيْهِمُ الصَّلَاةُ وَالسَّلَامُ، وَمَا الْفَرْقُ بَيْنَ النَّبِيِّ وَالرَّسُولِ؟',
    questionEn: 'How is belief in the Messengers of Allah, and what is the difference between a Prophet (Nabi) and a Messenger (Rasul)?',
    answerAr:
      'هُوَ أَنْ نَعْتَقِدَ أَنَّ اللَّهَ تَعَالَى اصْطَفَى مِنْ بَنِي آدَمَ رِجَالًا أَبْرَارًا أَرْسَلَهُمْ إِلَى خَلْقِهِ لِهِدَايَتِهِمْ إِلَى الْحَقِّ وَإِرْشَادِهِمْ إِلَى مَا فِيهِ سَعَادَتُهُمْ فِي الدُّنْيَا وَالْآخِرَةِ، أَوَّلُهُمْ آدَمُ وَخَاتَمُهُمْ سَيِّدُنَا مُحَمَّدٌ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ. وَالنَّبِيُّ إِنْسَانٌ أُوحِيَ إِلَيْهِ بِشَرْعٍ وَإِنْ لَمْ يُؤْمَرْ بِتَبْلِيغِهِ، وَالرَّسُولُ مَنْ أُوحِيَ إِلَيْهِ بِشَرْعٍ وَأُمِرَ بِتَبْلِيغِهِ.',
    answerEn:
      'It is to believe that Allah the Exalted chose righteous men from the children of Adam and sent them to His creation to guide them to truth and direct them to their felicity in this life and the next—the first of them being Adam and the seal and final of them our master Muhammad ﷺ. A Prophet (nabi) is a human given revelation of a divine law even if not commanded to convey a new dispensation, whereas a Messenger (rasul) is one given revelation and commanded to convey it to a people.',
    commentary:
      'Every Messenger is a Prophet, though not every Prophet is a Messenger. Muslims believe in all prophets generally, and specifically in the twenty-five mentioned by name in the Qur’an. Prophethood is strictly a divine gift (wahbi), not an office earned through spiritual striving or philosophical study. With the Prophet Muhammad ﷺ, the chain of prophethood is sealed permanently.',
    proofRef: 'Qur’an 16:36, 33:40, 4:165.',
    keyTerms: [
      { arabic: 'النَّبِيُّ', transliteration: 'Nabi', meaning: 'Prophet' },
      { arabic: 'الرَّسُولُ', transliteration: 'Rasul', meaning: 'Messenger' },
      { arabic: 'خَاتَمُ النَّبِيِّينَ', transliteration: 'Khatam al-Nabiyyin', meaning: 'Seal of the Prophets' },
    ],
  },
  {
    id: 'q9',
    number: 9,
    chapterId: 'nubuwwat',
    topic: 'Attributes of the Messengers',
    questionAr: 'مَا الَّذِي يَجِبُ وَيَسْتَحِيلُ وَيَجُوزُ فِي حَقِّ الرُّسُلِ عَلَيْهِمُ السَّلَامُ؟',
    questionEn: 'What is necessary, impossible, and permissible with respect to the Messengers, peace be upon them?',
    answerAr:
      'يَجِبُ فِي حَقِّهِمْ أَرْبَعُ صِفَاتٍ: الصِّدْقُ، وَالْأَمَانَةُ، وَالتَّبْلِيغُ، وَالْفَطَانَةُ. وَيَسْتَحِيلُ فِي حَقِّهِمْ أَضْدَادُهَا: الْكَذِبُ، وَالْخِيَانَةُ، وَالْكِتْمَانُ، وَالْبَلَادَةُ. وَيَجُوزُ فِي حَقِّهِمْ مَا هُوَ مِنَ الْأَعْرَاضِ الْبَشَرِيَّةِ الَّتِي لَا تُؤَدِّي إِلَى نَقْصٍ فِي مَرَاتِبِهِمُ الْعَلِيَّةِ، كَالْأَكْلِ وَالشُّرْبِ وَالنَّوْمِ وَالْمَرَضِ الْخَفِيفِ.',
    answerEn:
      'Four attributes are necessary for them: Truthfulness (Sidq), Trustworthiness and moral protection (Amanah), Conveyance of the message (Tabligh), and Keen Intelligence (Fatanah). Impossible for them are their opposites: lying, treachery or sin, concealment of what they were commanded to deliver, and dullness of mind. Permissible for them are ordinary human conditions that do not diminish their lofty rank, such as eating, drinking, sleeping, marriage, and mild illness.',
    commentary:
      'The four necessary attributes safeguard the reliability of revelation: if a messenger could lie, betray, hide the message, or be outwitted by specious arguments, humanity’s trust in divine guidance would collapse. Amanah encompasses ʿismah (divine protection from committing sin). Their ordinary human experiences show that they are relatable exemplars rather than divine beings.',
    proofRef: 'Qur’an 5:67, 19:41, 25:20, 6:83.',
    keyTerms: [
      { arabic: 'الصِّدْقُ', transliteration: 'Sidq', meaning: 'Truthfulness' },
      { arabic: 'الْأَمَانَةُ', transliteration: 'Amanah', meaning: 'Trustworthiness / ʿIsmah' },
      { arabic: 'التَّبْلِيغُ', transliteration: 'Tabligh', meaning: 'Conveyance' },
      { arabic: 'الْفَطَانَةُ', transliteration: 'Fatanah', meaning: 'Keen intelligence' },
    ],
  },
  {
    id: 'q10',
    number: 10,
    chapterId: 'nubuwwat',
    topic: 'Prophetic Miracles (Muʿjizah)',
    questionAr: 'مَا هِيَ الْمُعْجِزَةُ، وَمَا الْحِكْمَةُ مِنْ إِظْهَارِهَا عَلَى أَيْدِي الرُّسُلِ؟',
    questionEn: 'What is a prophetic miracle (al-Muʿjizah), and what is the wisdom behind manifesting it?',
    answerAr:
      'الْمُعْجِزَةُ هِيَ أَمْرٌ خَارِقٌ لِلْعَادَةِ، مَقْرُونٌ بِالتَّحَدِّي، سَالِمٌ عَنِ الْمُعَارَضَةِ، يُظْهِرُهُ اللَّهُ تَعَالَى عَلَى يَدِ مَنِ ادَّعَى النُّبُوَّةَ تَصْدِيقًا لَهُ فِي دَعْوَاهُ. وَأَعْظَمُ مُعْجِزَاتِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ الْقُرْآنُ الْكَرِيمُ، وَهُوَ مُعْجِزَةٌ بَاقِيَةٌ إِلَى يَوْمِ الْقِيَامَةِ.',
    answerEn:
      'A miracle (muʿjizah) is an extraordinary event breaking the habitual course of nature, coupled with a challenge to opponents, and free from any successful replication—which Allah manifests at the hand of one claiming prophethood in confirmation of his truthfulness. The greatest miracle of our Prophet Muhammad ﷺ is the Noble Qur’an, an enduring miracle remaining until the Day of Resurrection.',
    commentary:
      'Theologians explain that a miracle functions like a sovereign publicly confirming an envoy’s claim: it is tantamount to Allah declaring, “My servant has spoken the truth in all that he conveys from Me.” Notice the precision of the definition: “coupled with a challenge” (tahaddi) distinguishes a muʿjizah from a saintly marvel (karamah), while “unmatched” distinguishes it from illusion, skill, or sorcery.',
    proofRef: 'Qur’an 17:88, 2:23–24.',
    keyTerms: [
      { arabic: 'الْمُعْجِزَةُ', transliteration: 'Muʿjizah', meaning: 'Prophetic miracle' },
      { arabic: 'خَارِقٌ لِلْعَادَةِ', transliteration: 'Khariq li’l-ʿadah', meaning: 'Breaking natural custom' },
      { arabic: 'التَّحَدِّي', transliteration: 'Tahaddi', meaning: 'Public challenge' },
    ],
  },

  // ── IV. SAM'IYYAT (السمعيات) ──────────────────────────────────────────────
  {
    id: 'q11',
    number: 11,
    chapterId: 'samiyyat',
    topic: 'Belief in the Angels',
    questionAr: 'كَيْفَ الْإِيمَانُ بِالْمَلَائِكَةِ عَلَيْهِمُ السَّلَامُ؟',
    questionEn: 'How is belief in the Angels, peace be upon them?',
    answerAr:
      'هُوَ أَنْ نَعْتَقِدَ أَنَّ لِلَّهِ تَعَالَى مَلَائِكَةً، هُمْ عِبَادٌ مُكْرَمُونَ، أَجْسَامٌ نُورَانِيَّةٌ لَطِيفَةٌ، لَا يُوصَفُونَ بِذُكُورَةٍ وَلَا أُنُوثَةٍ، لَا يَأْكُلُونَ وَلَا يَشْرَبُونَ، وَلَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ. وَمِنْ أَشْهَرِهِمْ: جِبْرِيلُ، وَمِيكَائِيلُ، وَإِسْرَافِيلُ، وَمَلَكُ الْمَوْتِ عَلَيْهِمُ السَّلَامُ.',
    answerEn:
      'It is to believe that Allah the Exalted has angels who are honored servants—subtle beings created of light, described as neither male nor female, who neither eat nor drink, and who never disobey Allah in what He commands them, executing all that they are bidden. Among the most renowned of them are Jibril (entrusted with revelation), Mikaʾil (provision and rain), Israfil (blowing the Trumpet), and the Angel of Death, peace be upon them.',
    commentary:
      'Because angels belong to the realm of the unseen (ʿalam al-ghayb), knowledge of their nature and tasks comes exclusively through revelation (samʿ)—hence their inclusion in the Samʿiyyat. Belief in the angels fosters moral vigilance, as the believer knows noble recording angels (kiraman katibin) witness and record human deeds.',
    proofRef: 'Qur’an 21:26–27, 66:6, 82:10–12.',
    keyTerms: [
      { arabic: 'الْمَلَائِكَةُ', transliteration: 'Malaʾikah', meaning: 'Angels' },
      { arabic: 'أَجْسَامٌ نُورَانِيَّةٌ', transliteration: 'Ajsam nuraniyyah', meaning: 'Luminous beings' },
      { arabic: 'عَالَمُ الْغَيْبِ', transliteration: 'ʿAlam al-Ghayb', meaning: 'Realm of the unseen' },
    ],
  },
  {
    id: 'q12',
    number: 12,
    chapterId: 'samiyyat',
    topic: 'Revealed Books',
    questionAr: 'كَيْفَ الْإِيمَانُ بِكُتُبِ اللَّهِ تَعَالَى السَّمَاوِيَّةِ؟',
    questionEn: 'How is belief in the divinely revealed Books of Allah the Exalted?',
    answerAr:
      'هُوَ أَنْ نَعْتَقِدَ أَنَّ اللَّهَ تَعَالَى أَنْزَلَ عَلَى بَعْضِ رُسُلِهِ كُتُبًا مُشْتَمِلَةً عَلَى هِدَايَةِ الْخَلْقِ وَبَيَانِ أَحْكَامِهِ، وَأَشْهَرُهَا أَرْبَعَةٌ: التَّوْرَاةُ عَلَى مُوسَى، وَالزَّبُورُ عَلَى دَاوُدَ، وَالْإِنْجِيلُ عَلَى عِيسَى، وَالْقُرْآنُ الْكَرِيمُ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَهُوَ خَاتَمُهَا وَالْمُهَيْمِنُ عَلَيْهَا وَالْمَحْفُوظُ مِنَ التَّحْرِيفِ وَالتَّبْدِيلِ.',
    answerEn:
      'It is to believe that Allah the Exalted revealed scriptures to certain of His messengers containing guidance for humankind and clarification of His rulings. The most renowned of them are four: the Tawrat (Torah) revealed to Musa, the Zabur (Psalms) to Dawud, the Injil (Gospel) to ʿIsa, and the Noble Qur’an to our master Muhammad ﷺ—which is the final scripture, the criterion over the earlier books, and divinely preserved from distortion and alteration.',
    commentary:
      'Shaykh Tahir emphasizes believing in the original revealed truth of all prior scriptures, including the scrolls (suhuf) of Ibrahim and Musa, while recognizing that the Qur’an serves as the final, universal, and miraculously preserved revelation whose sacred law supersedes earlier dispensations.',
    proofRef: 'Qur’an 5:48, 15:9, 87:18–19.',
    keyTerms: [
      { arabic: 'الْكُتُبُ السَّمَاوِيَّةُ', transliteration: 'al-Kutub', meaning: 'Revealed scriptures' },
      { arabic: 'الْمُهَيْمِنُ', transliteration: 'Muhaymin', meaning: 'Guardian / criterion' },
      { arabic: 'التَّحْرِيفُ', transliteration: 'Tahrif', meaning: 'Textual distortion' },
    ],
  },
  {
    id: 'q13',
    number: 13,
    chapterId: 'samiyyat',
    topic: 'The Last Day',
    questionAr: 'مَا هُوَ الْيَوْمُ الْآخِرُ، وَكَيْفَ الْإِيمَانُ بِهِ؟',
    questionEn: 'What is the Last Day (al-Yawm al-Akhir), and how do we believe in it?',
    answerAr:
      'الْيَوْمُ الْآخِرُ هُوَ يَوْمُ الْقِيَامَةِ الَّذِي يَبْعَثُ اللَّهُ فِيهِ النَّاسَ لِلْحِسَابِ وَالْجَزَاءِ. وَالْإِيمَانُ بِهِ هُوَ التَّصْدِيقُ الْجَازِمُ بِالْبَعْثِ بَعْدَ الْمَوْتِ، وَحَشْرِ الْأَجْسَادِ وَالْأَرْوَاحِ، وَالْحِسَابِ، وَالْمِيزَانِ، وَالصِّرَاطِ، وَالْجَنَّةِ دَارِ النَّعِيمِ، وَالنَّارِ دَارِ الْعَذَابِ، وَكُلِّ مَا ثَبَتَ فِي الْكِتَابِ وَالسُّنَّةِ مِنْ أَحْوَالِ الْآخِرَةِ.',
    answerEn:
      'The Last Day is the Day of Resurrection on which Allah raises humankind for reckoning and recompense. Belief in it is firm assent to resurrection after death, the gathering of bodies and souls, the Reckoning (Hisab), the Scale of deeds (Mizan), the Bridge (Sirat), Paradise as the abode of abiding bliss, Hellfire as the abode of punishment, and all states of the hereafter authentically established in the Qur’an and Sunnah.',
    commentary:
      'It is called “the Last Day” because no night or new worldly day follows it. Against those who doubt bodily resurrection, the Qur’an offers a lucid rational proof: the One who originated creation from nothing is even more clearly able to restore it (Qur’an 36:78–79). Belief in the Last Day anchors ultimate moral justice beyond the inequalities of earthly life.',
    proofRef: 'Qur’an 36:78–79, 21:47, 99:6–8.',
    keyTerms: [
      { arabic: 'الْبَعْثُ', transliteration: 'al-Baʿth', meaning: 'Resurrection' },
      { arabic: 'الْحَشْرُ', transliteration: 'al-Hashr', meaning: 'Gathering' },
      { arabic: 'الْمِيزَانُ', transliteration: 'al-Mizan', meaning: 'Scale of deeds' },
      { arabic: 'الصِّرَاطُ', transliteration: 'al-Sirat', meaning: 'The Bridge' },
    ],
  },
  {
    id: 'q14',
    number: 14,
    chapterId: 'samiyyat',
    topic: 'Qadaʾ and Qadr',
    questionAr: 'كَيْفَ الْإِيمَانُ بِالْقَضَاءِ وَالْقَدَرِ؟',
    questionEn: 'How is belief in Divine Decree and Predestination (al-Qadaʾ wa’l-Qadar)?',
    answerAr:
      'هُوَ أَنْ نَعْتَقِدَ أَنَّ كُلَّ مَا يَقَعُ فِي الْكَوْنِ مِنْ خَيْرٍ وَشَرٍّ إِنَّمَا هُوَ بِعِلْمِ اللَّهِ تَعَالَى الْأَزَلِيِّ وَإِرَادَتِهِ وَتَقْدِيرِهِ وَخَلْقِهِ، وَأَنَّ لِلْعَبْدِ كَسْبًا وَاخْتِيَارًا فِي أَفْعَالِهِ الِاخْتِيَارِيَّةِ، يُثَابُ بِهِ عَلَى الطَّاعَةِ وَيُعَاقَبُ عَلَى الْمَعْصِيَةِ، مِنْ غَيْرِ جَبْرٍ وَلَا تَفْوِيضٍ مُطْلَقٍ.',
    answerEn:
      'It is to believe that everything occurring in the cosmos—whether good or evil—takes place through Allah’s eternal knowledge, will, measure, and creation; and yet the human servant possesses genuine acquisition (kasb) and choice (ikhtiyar) in voluntary acts, by which one is rewarded for obedience and held accountable for disobedience—steering clear of both pure fatalism (jabr) and absolute human independence from God (tafwid).',
    commentary:
      'This balanced Sunni middle path harmonizes two truths: Allah’s all-encompassing sovereignty (nothing escapes His knowledge, will, or creative power) and real human moral agency (a person unmistakably feels the difference between raising a hand intentionally and trembling involuntarily). Thus, belief in qadar produces serenity in hardship and humility in success—never an excuse for neglecting duty.',
    proofRef: 'Qur’an 54:49, 37:96, 2:286.',
    keyTerms: [
      { arabic: 'الْقَضَاءُ وَالْقَدَرُ', transliteration: 'Qadaʾ & Qadar', meaning: 'Decree & measure' },
      { arabic: 'الْكَسْبُ', transliteration: 'Kasb', meaning: 'Human acquisition' },
      { arabic: 'الِاخْتِيَارُ', transliteration: 'Ikhtiyar', meaning: 'Voluntary choice' },
    ],
  },
];

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c])
);
