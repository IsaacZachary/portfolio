/* Academy track: Arabic from zero, with a Swahili head start.
   Every Arabic word is a .say button: tap it to hear it (device Arabic voice). */
(function(){
const S = ar => `<button class="say" data-ar="${ar}" lang="ar" dir="rtl" title="Tap to hear">${ar}<i aria-hidden="true">🔊</i></button>`;
const T = (head, rows) => `<div class="artab"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td>${i===0?S(c):c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const TIP = t => `<p class="artip"><b>Swahili bridge:</b> ${t}</p>`;
const H = ['Arabic','Say it','Meaning','Swahili'];

const units = [
{ t:'Why Arabic? The Swahili head start', d:'30 min',
  obj:['Know where Arabic is spoken and its three main forms','Understand why Swahili speakers already know hundreds of Arabic words','Set up your phone so you can hear Arabic pronunciation','Know how this course works'],
  body:`<p>Arabic is spoken by over 400 million people across more than 20 countries, from Morocco to Oman and here in Qatar. It is one of the six official languages of the United Nations and the language of the Qur’an.</p>
<p>Let’s be precise about Swahili first. Swahili is a <b>Bantu</b> language, so its grammar comes from Africa. But for more than a thousand years, traders from Oman, Yemen and the Gulf sailed the monsoon winds to Mombasa, Lamu, Zanzibar and Kilwa. Over time Swahili borrowed a large share of its vocabulary from Arabic. That means you already know many Arabic words without realising it:</p>
${T(H,[['كِتَاب','kitāb','book','kitabu'],['سَاعَة','sāʿa','hour, clock','saa'],['خَبَر','khabar','news','habari'],['عِلْم','ʿilm','knowledge','elimu'],['وَقْت','waqt','time','wakati'],['سَفَر','safar','journey','safari'],['مُعَلِّم','muʿallim','teacher','mwalimu'],['شُكْر','shukr','thanks','shukrani'],['دُنْيَا','dunyā','world','dunia'],['حِسَاب','ḥisāb','calculation, account','hesabu']])}
<p>Your pronunciation also starts ahead. Swahili already has sounds that English speakers struggle with in Arabic: <b>th</b> as in <i>thelathini</i>, <b>dh</b> as in <i>dhahabu</i>, <b>gh</b> as in <i>ghali</i> and <b>kh</b> as in <i>kheri</i>. Each of these is a separate Arabic letter.</p>
<h2>Three kinds of Arabic</h2>
<ul><li><b>Classical Arabic</b>: the language of the Qur’an and early literature.</li><li><b>Modern Standard Arabic (MSA, al-fuṣḥā)</b>: used in news, books, signs, schools and formal speeches everywhere. <b>This course teaches MSA</b>, because it works in every Arab country.</li><li><b>Dialects</b>: what people speak at home and in the street, such as Gulf (Qatari), Egyptian, Levantine and Moroccan. Unit 17 covers the Gulf dialect you hear in Doha.</li></ul>
<h2>How to hear the words</h2>
<p>Every Arabic word in this course is a button. <b>Tap it to hear it.</b> Your phone or computer reads it aloud using its own Arabic voice. If you hear nothing, or hear English-sounding letters, install an Arabic voice:</p>
<ul><li><b>Android:</b> Settings → System → Languages → Text-to-speech → Google speech engine → Install voice data → Arabic.</li><li><b>iPhone:</b> Settings → Accessibility → Spoken Content → Voices → Arabic (Majed is a male voice).</li><li><b>Windows:</b> Settings → Time &amp; language → Speech → Add voices → Arabic. Microsoft Edge also has excellent natural Arabic voices.</li></ul>
<p>Arabic is written and read <b>from right to left</b>. Each unit gives you a lesson, a short lab and a quick check. Mark the unit complete and your progress is saved in this browser.</p>`,
  lab:'Install an Arabic voice on your phone. Then tap every word in the Swahili table above and say each one back out loud three times. Write down five more Swahili words you suspect come from Arabic and look them up.',
  q:[['Which language family does Swahili belong to?',['Semitic, like Arabic','Bantu','Indo-European'],1],['Which form of Arabic does this course teach first?',['Egyptian dialect','Modern Standard Arabic','Classical poetry only'],1],['Which way is Arabic read?',['Left to right','Right to left','Top to bottom'],1]] },

{ t:'The alphabet, part 1: ا to خ', d:'45 min',
  obj:['Recognise and pronounce the first seven letters','Hear the difference between ح and خ','Know that letters are grouped by shape and told apart by dots','Read example words with these letters'],
  body:`<p>Arabic has <b>28 letters</b>. They are all consonants, plus three letters that double as long vowels (ا و ي). Many letters share the same basic shape and are told apart only by their <b>dots</b>, so learn the shapes in families.</p>
${T(['Letter','Name & sound','Example','Meaning'],[['ا','alif: carries a vowel; also long “aa”','<span class="arx">أَب</span> ab','father'],['ب','bāʾ: b as in “baba”','<span class="arx">بَاب</span> bāb','door'],['ت','tāʾ: t','<span class="arx">تَمْر</span> tamr','dates (fruit)'],['ث','thāʾ: th as in “thelathini”','<span class="arx">ثَلَاثَة</span> thalātha','three'],['ج','jīm: j as in “jambo”','<span class="arx">جَمَل</span> jamal','camel'],['ح','ḥāʾ: a strong breathy h from the throat','<span class="arx">حُبّ</span> ḥubb','love'],['خ','khāʾ: kh as in “kheri”, like clearing your throat','<span class="arx">خُبْز</span> khubz','bread']])}
<p>Tap each letter, then each example word:</p>
<p class="arrow">${S('أَب')} ${S('بَاب')} ${S('تَمْر')} ${S('ثَلَاثَة')} ${S('جَمَل')} ${S('حُبّ')} ${S('خُبْز')}</p>
<h2>Shape families</h2>
<p><b>ب ت ث</b> are the same “boat” shape with one dot below, two dots above and three dots above. <b>ج ح خ</b> are the same hook shape with a dot below, no dot, and a dot above. Learn the shape once and the dots tell you which letter it is.</p>
<h2>The hard one: ح</h2>
<p>ح has no English or Swahili equivalent. Breathe out hard as if fogging up a mirror, but tighten your throat. It is <b>not</b> the scratchy خ. Practise this pair: ${S('حَال')} (ḥāl, condition) and ${S('خَال')} (khāl, maternal uncle).</p>
${TIP('Swahili already has <b>th</b> (thelathini, from ثلاثون) and <b>kh</b> (kheri, from خير), so ث and خ should feel natural.')}`,
  lab:'Write each of the seven letters ten times on paper, right to left. Then cover the “Name & sound” column and say each letter’s sound aloud from memory.',
  q:[['How many dots does ث have?',['One below','Two above','Three above'],2],['Which letter sounds like the “kh” in kheri?',['ح','خ','ج'],1],['ب, ت and ث are told apart by…',['Their size','Their dots','Their colour'],1]] },

{ t:'The alphabet, part 2: د to ض', d:'45 min',
  obj:['Recognise and pronounce eight more letters','Meet your first “emphatic” letters ص and ض','Practise r as a rolled r','Read example words, several of them Swahili cognates'],
  body:`${T(['Letter','Name & sound','Example','Meaning'],[['د','dāl: d','<span class="arx">دَرْس</span> dars','lesson (Sw. darasa)'],['ذ','dhāl: dh as in “dhahabu”','<span class="arx">ذَهَب</span> dhahab','gold (Sw. dhahabu)'],['ر','rāʾ: rolled r, as in Swahili','<span class="arx">رَفِيق</span> rafīq','companion (Sw. rafiki)'],['ز','zāy: z','<span class="arx">زَيْت</span> zayt','oil'],['س','sīn: s','<span class="arx">سَلَام</span> salām','peace (Sw. salamu)'],['ش','shīn: sh','<span class="arx">شَمْس</span> shams','sun'],['ص','ṣād: a heavy, deep s','<span class="arx">صَبْر</span> ṣabr','patience (Sw. subira)'],['ض','ḍād: a heavy, deep d','<span class="arx">ضَعِيف</span> ḍaʿīf','weak (Sw. dhaifu)']])}
<p class="arrow">${S('دَرْس')} ${S('ذَهَب')} ${S('رَفِيق')} ${S('زَيْت')} ${S('سَلَام')} ${S('شَمْس')} ${S('صَبْر')} ${S('ضَعِيف')}</p>
<h2>Emphatic letters</h2>
<p>Arabic has four “heavy” (emphatic) letters: ص ض ط ظ. Say them with the back of your tongue pulled down and back, as if your mouth were full. They also darken the vowel next to them, so “a” sounds closer to “o”. Compare: ${S('سَيْف')} (sayf, sword) with ${S('صَيْف')} (ṣayf, summer).</p>
<p>Arabic is often called <i>lughat aḍ-ḍād</i>, “the language of ḍād”, because ض is a sound few other languages have.</p>
<h2>Shape families</h2>
<p><b>د ذ</b> (no dot / dot), <b>ر ز</b> (no dot / dot), <b>س ش</b> (no dots / three dots), and <b>ص ض</b> (no dot / dot).</p>
${TIP('Swahili turned ض into “dh” (dhaifu) and ص into “s” (subira). Hearing those borrowings will help you remember the heavy letters.')}`,
  lab:'Record yourself on your phone saying سيف and صيف, then compare with the audio buttons. Repeat until you can hear the difference in your own voice.',
  q:[['Which letter is the heavy (emphatic) s?',['س','ص','ش'],1],['ذَهَب (gold) gives Swahili…',['dhahabu','zahabu','sahabu'],0],['ر is pronounced…',['Silent','As a rolled r','Like English w'],1]] },

{ t:'The alphabet, part 3: ط to ي, hamza and tāʾ marbūṭa', d:'60 min',
  obj:['Complete all 28 letters','Pronounce ع and ق, the two signature Arabic sounds','Recognise hamza ء and tāʾ marbūṭa ة','Read the full alphabet aloud'],
  body:`${T(['Letter','Name & sound','Example','Meaning'],[['ط','ṭāʾ: heavy t','<span class="arx">طَبِيب</span> ṭabīb','doctor (Sw. tabibu)'],['ظ','ẓāʾ: heavy dh','<span class="arx">ظُلْم</span> ẓulm','injustice (Sw. dhuluma)'],['ع','ʿayn: squeeze from deep in the throat','<span class="arx">عِلْم</span> ʿilm','knowledge (Sw. elimu)'],['غ','ghayn: gh as in “ghali”','<span class="arx">غَالِي</span> ghālī','expensive (Sw. ghali)'],['ف','fāʾ: f','<span class="arx">فِكْر</span> fikr','thought (Sw. fikra)'],['ق','qāf: a k made further back in the throat','<span class="arx">قَلَم</span> qalam','pen (Sw. kalamu)'],['ك','kāf: k','<span class="arx">كِتَاب</span> kitāb','book (Sw. kitabu)'],['ل','lām: l','<span class="arx">لَازِم</span> lāzim','necessary (Sw. lazima)'],['م','mīm: m','<span class="arx">مُعَلِّم</span> muʿallim','teacher (Sw. mwalimu)'],['ن','nūn: n','<span class="arx">نُور</span> nūr','light (Sw. nuru)'],['ه','hāʾ: a soft h','<span class="arx">هِلَال</span> hilāl','crescent moon (Sw. hilali)'],['و','wāw: w, or long “oo”','<span class="arx">وَقْت</span> waqt','time (Sw. wakati)'],['ي','yāʾ: y, or long “ee”','<span class="arx">يَوْم</span> yawm','day']])}
<p class="arrow">${S('طَبِيب')} ${S('ظُلْم')} ${S('عِلْم')} ${S('غَالِي')} ${S('فِكْر')} ${S('قَلَم')} ${S('كِتَاب')} ${S('لَازِم')} ${S('مُعَلِّم')} ${S('نُور')} ${S('هِلَال')} ${S('وَقْت')} ${S('يَوْم')}</p>
<h2>ع: the famous one</h2>
<p>ع is a tight squeeze in the middle of your throat, a bit like the start of a gag. It is a real consonant, not a pause. Swahili usually dropped it: ʿilm became <i>elimu</i>, and <i>ijumaa</i> comes from <span class="arx">الجُمُعَة</span> al-jumuʿa. Listen and repeat: ${S('عَيْن')} (ʿayn, eye) and ${S('عَرَبِيّ')} (ʿarabī, Arabic).</p>
<h2>ق vs ك</h2>
<p>ك is a normal k. ق is made right at the back, where you swallow. Compare ${S('كَلْب')} (kalb, dog) with ${S('قَلْب')} (qalb, heart). Getting this wrong changes the meaning.</p>
<h2>Two extra symbols</h2>
<ul><li><b>Hamza ء</b>: a glottal stop, the catch in “uh-oh”. It often sits on a carrier letter: أ إ ؤ ئ. Example: ${S('سُؤَال')} (suʾāl, question), Swahili <i>swali</i>.</li><li><b>Tāʾ marbūṭa ة</b>: a feminine ending. It sounds like “a” at the end of a word, and “t” when another word is attached. Example: ${S('سَاعَة')} (sāʿa, hour), Swahili <i>saa</i>.</li></ul>
<h2>The whole alphabet</h2>
<p class="arrow">${'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ').map(S).join(' ')}</p>`,
  lab:'Tap through the whole alphabet row twice. Then write all 28 letters from memory in order, right to left, and check yourself. Practise قلب / كلب five times.',
  q:[['قَلْب means…',['dog','heart','pen'],1],['ة at the end of a word usually shows…',['A plural','A feminine word','A question'],1],['Swahili “swali” (question) comes from…',['سُؤَال','سَلَام','سَاعَة'],0]] },

{ t:'Joining letters and the vowel marks', d:'60 min',
  obj:['Know that letters change shape when joined','Identify the six letters that never join forward','Read short vowels, sukūn, shadda and tanwīn','Read long vowels'],
  body:`<p>Arabic is always joined up, like handwriting. Most letters have up to four forms: alone, at the start, in the middle and at the end of a word. Look at ب:</p>
${T(['Form','Where','Shape'],[['ب','alone','isolated'],['بـ','start of word','initial: a short “tooth”'],['ـبـ','middle','medial'],['ـب','end','final']])}
<p>Six letters <b>never join to the letter after them</b>: <b>ا د ذ ر ز و</b>. After one of these, the next letter starts fresh. That is why ${S('دَرْس')} looks “broken” into pieces.</p>
<h2>Short vowels (ḥarakāt)</h2>
<p>Short vowels are small marks above or below a letter. Adult texts usually leave them out, but learners’ books, children’s books and the Qur’an include them.</p>
${T(['Mark','Name','Sound'],[['بَ','fatḥa: a dash above','ba'],['بِ','kasra: a dash below','bi'],['بُ','ḍamma: a small wāw above','bu'],['بْ','sukūn: a small circle','b with no vowel'],['بّ','shadda: a small “w” above','double the letter: bb'],['بً','tanwīn fatḥ','ban'],['بٍ','tanwīn kasr','bin'],['بٌ','tanwīn ḍamm','bun']])}
<h2>Long vowels</h2>
<p>The three long vowels use letters: <b>ا</b> = long ā, <b>ي</b> = long ī, <b>و</b> = long ū. Listen: ${S('بَا')} ${S('بِي')} ${S('بُو')}</p>
<p>Shadda matters. ${S('دَرَسَ')} (darasa) means “he studied”, while ${S('دَرَّسَ')} (darrasa) means “he taught”. One small mark changes the meaning.</p>
${TIP('Swahili spellings keep traces of shadda and long vowels: <i>mwalimu</i> keeps the doubled l of مُعَلِّم (muʿallim) as a single l, and <i>saa</i> keeps the long ā of سَاعَة.')}`,
  lab:'Write your name in Arabic letters with vowels (Isaac is إِسْحَاق, Isḥāq). Then write كتاب joined up, and mark which letters do not join forward in درس and وزير.',
  q:[['Which of these letters never joins to the next letter?',['ب','د','م'],1],['A shadda (ّ) means…',['No vowel','Double the consonant','A question'],1],['بِ is read…',['ba','bi','bu'],1]] },

{ t:'Reading your first words: “the” and sun letters', d:'45 min',
  obj:['Use the definite article al- (the)','Know the sun and moon letters','Read and pronounce 15 everyday words','Read simple two-word phrases'],
  body:`<p>Arabic has one word for “the”: <b>ال (al-)</b>, attached to the front of a word. There is no word for “a”. ${S('كِتَاب')} = a book, ${S('الكِتَاب')} = the book.</p>
<h2>Sun and moon letters</h2>
<p>Before 14 “sun letters” the <b>l of al- disappears</b> and the next letter doubles: ${S('الشَّمْس')} is pronounced <b>ash-shams</b> (the sun), not al-shams. Before the other 14 “moon letters”, the l is pronounced: ${S('القَمَر')} <b>al-qamar</b> (the moon).</p>
<p><b>Sun letters:</b> ت ث د ذ ر ز س ش ص ض ط ظ ل ن. A trick: these are the letters made with the tip of the tongue, the same place as l.</p>
${T(['Arabic','Say it','Meaning'],[['البَيْت','al-bayt','the house'],['الوَلَد','al-walad','the boy'],['البِنْت','al-bint','the girl'],['الرَّجُل','ar-rajul','the man (sun letter)'],['المَرْأَة','al-marʾa','the woman'],['السَّيَّارَة','as-sayyāra','the car (sun letter)'],['المَاء','al-māʾ','the water'],['الطَّعَام','aṭ-ṭaʿām','the food (sun letter)'],['المَسْجِد','al-masjid','the mosque (Sw. msikiti)'],['السُّوق','as-sūq','the market (Sw. soko)'],['المَدْرَسَة','al-madrasa','the school'],['البَحْر','al-baḥr','the sea (Sw. bahari)'],['الدَّوَاء','ad-dawāʾ','the medicine (Sw. dawa)'],['العَمَل','al-ʿamal','the work'],['النَّاس','an-nās','the people']])}
${TIP('سُوق gave Swahili <i>soko</i>, بَحْر gave <i>bahari</i> and دَوَاء gave <i>dawa</i>. You are reading Arabic and Swahili at the same time.')}`,
  lab:'Sort these into sun and moon letter words and say each one with “al-” correctly: باب، نور، ذهب، قلم، شمس، كتاب، رفيق، عِلم. Check with the audio buttons above where you can.',
  q:[['الشَّمْس is pronounced…',['al-shams','ash-shams','ul-shams'],1],['How do you say “a book” in Arabic?',['الكتاب','كتاب','ال كتاب'],1],['Which of these is a sun letter?',['ق','ر','ب'],1]] },

{ t:'Greetings and introducing yourself', d:'45 min',
  obj:['Greet and answer greetings politely','Ask and answer “How are you?”','Introduce your name, country and job','Use please, thank you and goodbye'],
  body:`${T(['Arabic','Say it','Meaning'],[['السَّلَامُ عَلَيْكُم','as-salāmu ʿalaykum','peace be upon you (hello)'],['وَعَلَيْكُمُ السَّلَام','wa ʿalaykumu s-salām','and upon you peace (reply)'],['مَرْحَبًا','marḥaban','hello'],['أَهْلًا وَسَهْلًا','ahlan wa sahlan','welcome'],['صَبَاحُ الخَيْر','ṣabāḥ al-khayr','good morning'],['صَبَاحُ النُّور','ṣabāḥ an-nūr','good morning (reply: morning of light)'],['مَسَاءُ الخَيْر','masāʾ al-khayr','good evening'],['كَيْفَ حَالُكَ؟','kayfa ḥāluka?','how are you? (to a man)'],['كَيْفَ حَالُكِ؟','kayfa ḥāluki?','how are you? (to a woman)'],['بِخَيْر، الحَمْدُ لِلّٰه','bi-khayr, al-ḥamdu lillāh','fine, praise be to God'],['مَا اسْمُكَ؟','mā smuka?','what is your name? (m)'],['اِسْمِي إِسْحَاق','ismī Isḥāq','my name is Isaac'],['أَنَا مِنْ كِينِيَا','anā min Kīnyā','I am from Kenya'],['أَنَا مُهَنْدِسُ بَرْمَجِيَّات','anā muhandisu barmajiyyāt','I am a software engineer'],['تَشَرَّفْنَا','tasharrafnā','pleased to meet you'],['مِنْ فَضْلِكَ','min faḍlik','please'],['شُكْرًا','shukran','thank you (Sw. shukrani)'],['عَفْوًا','ʿafwan','you’re welcome'],['مَعَ السَّلَامَة','maʿa s-salāma','goodbye (Sw. salama)']])}
<p>Arabic changes some words depending on whether you speak to a man or a woman. In MSA the ending <b>-ka</b> is for a man and <b>-ki</b> for a woman. You will see this all through the language.</p>
<p>A fun fact: <b>Isaac</b> in Arabic is ${S('إِسْحَاق')} <b>Isḥāq</b>, and <b>Zachary</b> (Zechariah) is ${S('زَكَرِيَّا')} <b>Zakariyyā</b>. Both are prophets in the Qur’an as well as the Bible.</p>
<h2>A full dialogue</h2>
<p>${S('السَّلَامُ عَلَيْكُم')} → ${S('وَعَلَيْكُمُ السَّلَام')} → ${S('كَيْفَ حَالُكَ؟')} → ${S('بِخَيْر، الحَمْدُ لِلّٰه')} → ${S('مَا اسْمُكَ؟')} → ${S('اِسْمِي إِسْحَاق')} → ${S('تَشَرَّفْنَا')}</p>
${TIP('<i>Salamu</i>, <i>shukrani</i>, <i>kheri</i> (from خَيْر, good) and <i>alhamdulillahi</i> are all used every day in Swahili already.')}`,
  lab:'Greet one Arabic-speaking colleague or neighbour tomorrow with as-salāmu ʿalaykum and kayfa ḥālak, and introduce yourself with ismī Isḥāq, anā min Kīnyā. Note how they reply.',
  q:[['The reply to “ṣabāḥ al-khayr” is…',['ṣabāḥ an-nūr','maʿa s-salāma','ʿafwan'],0],['To ask a woman how she is, you say…',['kayfa ḥāluka','kayfa ḥāluki','kayfa ḥāluhu'],1],['Isaac in Arabic is…',['Isḥāq','Ismāʿīl','Yūsuf'],0]] },

{ t:'Numbers: a Swahili goldmine', d:'45 min',
  obj:['Count from 0 to 10','Count in tens to 100 and say 1,000','Read the numerals used in the Gulf','Spot the Swahili numbers that come from Arabic'],
  body:`<p>Swahili kept Bantu words for one to five and eight, but borrowed <b>six, seven, nine</b> and all the tens from Arabic.</p>
${T(['Arabic','Say it','Meaning','Swahili'],[['وَاحِد','wāḥid','1 ١','moja'],['اِثْنَان','ithnān','2 ٢','mbili'],['ثَلَاثَة','thalātha','3 ٣','tatu'],['أَرْبَعَة','arbaʿa','4 ٤','nne'],['خَمْسَة','khamsa','5 ٥','tano'],['سِتَّة','sitta','6 ٦','<b>sita</b>'],['سَبْعَة','sabʿa','7 ٧','<b>saba</b>'],['ثَمَانِيَة','thamāniya','8 ٨','nane'],['تِسْعَة','tisʿa','9 ٩','<b>tisa</b>'],['عَشَرَة','ʿashara','10 ١٠','kumi']])}
${T(['Arabic','Say it','Meaning','Swahili'],[['عِشْرُون','ʿishrūn','20','ishirini'],['ثَلَاثُون','thalāthūn','30','thelathini'],['أَرْبَعُون','arbaʿūn','40','arobaini'],['خَمْسُون','khamsūn','50','hamsini'],['سِتُّون','sittūn','60','sitini'],['سَبْعُون','sabʿūn','70','sabini'],['ثَمَانُون','thamānūn','80','themanini'],['تِسْعُون','tisʿūn','90','tisini'],['مِئَة','miʾa','100','mia'],['أَلْف','alf','1,000','elfu']])}
<h2>The numerals</h2>
<p>In Qatar you will see two sets of digits. The “Arabic numerals” of the West (0–9) actually came from India through the Arabs. In the Gulf you will also see the Eastern Arabic digits: <b>٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩</b>. Unlike words, <b>numbers are written left to right</b>, so 2026 is ٢٠٢٦.</p>
<p>Compound numbers put the unit first, joined by wa (and): 25 = ${S('خَمْسَة وَعِشْرُون')} khamsa wa ʿishrūn, “five and twenty”. Swahili says <i>ishirini na tano</i>, the other way round.</p>
${TIP('If you can count in Swahili tens, you can already count in Arabic tens. Just add the Arabic ending -ūn.')}`,
  lab:'Read every price, bus number and room number you see in Doha today using the Eastern digits. Write your phone number in Eastern Arabic digits.',
  q:[['Which Swahili number comes from Arabic?',['tano','saba','nane'],1],['٤٥ means…',['54','45','405'],1],['أَلْف (alf) gives Swahili…',['elfu','mia','kumi'],0]] },

{ t:'Pronouns and sentences without “is”', d:'45 min',
  obj:['Use the personal pronouns','Build sentences with no verb “to be”','Make words feminine with ة','Describe people and things'],
  body:`${T(['Arabic','Say it','Meaning'],[['أَنَا','anā','I'],['أَنْتَ','anta','you (man)'],['أَنْتِ','anti','you (woman)'],['هُوَ','huwa','he'],['هِيَ','hiya','she'],['نَحْنُ','naḥnu','we'],['أَنْتُمْ','antum','you (plural)'],['هُمْ','hum','they']])}
<h2>No “is” in the present</h2>
<p>Arabic does not use a verb “to be” in present-tense descriptions. You just put the two parts side by side:</p>
${T(['Arabic','Say it','Meaning'],[['أَنَا مُهَنْدِس','anā muhandis','I (am) an engineer'],['هُوَ طَالِب','huwa ṭālib','he (is) a student'],['هِيَ طَالِبَة','hiya ṭāliba','she (is) a student'],['البَيْتُ كَبِير','al-baytu kabīr','the house (is) big'],['السَّيَّارَةُ جَدِيدَة','as-sayyāratu jadīda','the car (is) new'],['نَحْنُ مِنْ كِينِيَا','naḥnu min Kīnyā','we (are) from Kenya']])}
<h2>Masculine and feminine</h2>
<p>Most feminine nouns and adjectives end in ة. Add it to make a word feminine: ${S('مُعَلِّم')} → ${S('مُعَلِّمَة')}, ${S('كَبِير')} → ${S('كَبِيرَة')}. Adjectives come <b>after</b> the noun and match its gender, as in Swahili <i>kitabu kikubwa</i>.</p>
${T(['Arabic','Say it','Meaning'],[['كَبِير','kabīr','big'],['صَغِير','ṣaghīr','small'],['جَدِيد','jadīd','new'],['قَدِيم','qadīm','old (things)'],['جَمِيل','jamīl','beautiful'],['سَهْل','sahl','easy (Sw. rahisi comes from رخيص, cheap)'],['صَعْب','ṣaʿb','difficult']])}`,
  lab:'Write five true sentences about yourself and your family using this pattern, for example أنا من كينيا and أنا مهندس. Read them aloud, then make each one feminine or masculine.',
  q:[['How do you say “I am a student” (male)?',['أنا طالب','أنا هو طالب','طالب أنا هو'],0],['“She” in Arabic is…',['هُوَ','هِيَ','أَنْتِ'],1],['The feminine of كبير is…',['كبيرة','كبيرون','الكبير'],0]] },

{ t:'Possession: my, your, his, and the iḍāfa', d:'45 min',
  obj:['Attach possessive endings to nouns','Say “the door of the house” with the iḍāfa','Use ة becoming t before endings','Talk about your family and things'],
  body:`<p>Instead of separate words for my, your and his, Arabic attaches an ending to the noun:</p>
${T(['Arabic','Say it','Meaning'],[['كِتَابِي','kitābī','my book'],['كِتَابُكَ','kitābuka','your book (m)'],['كِتَابُكِ','kitābuki','your book (f)'],['كِتَابُهُ','kitābuhu','his book'],['كِتَابُهَا','kitābuhā','her book'],['كِتَابُنَا','kitābunā','our book'],['كِتَابُهُمْ','kitābuhum','their book']])}
<p>When a word ends in ة, it turns into a pronounced t before an ending: ${S('سَيَّارَة')} sayyāra (car) → ${S('سَيَّارَتِي')} sayyāratī (my car).</p>
<h2>The iḍāfa: “X of Y”</h2>
<p>Put two nouns side by side. The first has no al-, and the second carries the meaning “of the”:</p>
${T(['Arabic','Say it','Meaning'],[['بَابُ البَيْت','bābu l-bayt','the door of the house'],['كِتَابُ الطَّالِب','kitābu ṭ-ṭālib','the student’s book'],['مَدِينَةُ الدَّوْحَة','madīnatu d-dawḥa','the city of Doha'],['جَامِعَةُ قَطَر','jāmiʿatu Qaṭar','Qatar University'],['كَلِمَةُ السِّرّ','kalimatu s-sirr','password (word of the secret)']])}
${TIP('Swahili <i>siri</i> (secret) comes from سِرّ (sirr), so a password in Arabic is literally “the word of the siri”.')}
<h2>Family</h2>
${T(['Arabic','Say it','Meaning'],[['أَبِي','abī','my father'],['أُمِّي','ummī','my mother'],['أَخِي','akhī','my brother'],['أُخْتِي','ukhtī','my sister'],['اِبْنِي','ibnī','my son'],['بِنْتِي','bintī','my daughter'],['زَوْجَتِي','zawjatī','my wife']])}`,
  lab:'Write five sentences about your family with possessives, for example أختي معلمة (my sister is a teacher). Then make three iḍāfa phrases about Doha or Nairobi.',
  q:[['كتابها means…',['her book','his book','our book'],0],['How do you say “the door of the house”?',['الباب البيت','باب البيت','باب بيت ال'],1],['سيارتي means…',['your car','my car','their car'],1]] },

{ t:'The root system: one root, a family of words', d:'60 min',
  obj:['Understand three-letter roots','Recognise common word patterns','Guess the meaning of new words from their root','See how Swahili borrowed whole word families'],
  body:`<p>This is the secret that makes Arabic vocabulary grow fast. Most words come from a <b>root of three consonants</b> that carries a core idea. Patterns of vowels and extra letters around the root make related words.</p>
<h2>Root ك-ت-ب (k-t-b): writing</h2>
${T(['Arabic','Say it','Meaning','Swahili'],[['كَتَبَ','kataba','he wrote','–'],['كِتَاب','kitāb','book','kitabu'],['كَاتِب','kātib','writer, clerk','katibu (secretary)'],['مَكْتَب','maktab','office, desk','–'],['مَكْتَبَة','maktaba','library, bookshop','maktaba'],['مَكْتُوب','maktūb','written; fated','–']])}
<h2>Root ع-ل-م (ʿ-l-m): knowing</h2>
${T(['Arabic','Say it','Meaning','Swahili'],[['عِلْم','ʿilm','knowledge','elimu'],['عَالِم','ʿālim','scholar','–'],['مُعَلِّم','muʿallim','teacher','mwalimu'],['تَعْلِيم','taʿlīm','education','taaluma (profession)'],['مَعْلُومَات','maʿlūmāt','information','–']])}
<h2>Root د-ر-س (d-r-s): studying</h2>
${T(['Arabic','Say it','Meaning','Swahili'],[['دَرْس','dars','lesson','darasa (class)'],['مَدْرَسَة','madrasa','school','madrasa'],['مُدَرِّس','mudarris','teacher','–']])}
<h2>Root ح-س-ب (ḥ-s-b): counting</h2>
${T(['Arabic','Say it','Meaning','Swahili'],[['حِسَاب','ḥisāb','arithmetic, account','hesabu'],['حَاسُوب','ḥāsūb','computer','–'],['مُحَاسِب','muḥāsib','accountant','mhasibu']])}
<h2>Patterns to spot</h2>
<ul><li><b>ma-ROOT-a</b> = a place: maktab (place of writing), madrasa (place of study), masjid (place of prostration).</li><li><b>fāʿil pattern</b> (X-ā-X-i-X) = the person doing it: kātib (writer), ṭālib (seeker, student), ḥākim (ruler, Sw. hakimu).</li><li><b>mu-…</b> = a person in a profession: muʿallim, mudarris, muhandis, muḥāsib.</li></ul>
${TIP('Swahili often borrowed several members of one family: kitabu, katibu and maktaba all come from k-t-b. When you meet a new Arabic word, look for its three root letters and ask what Swahili word shares them.')}`,
  lab:'Find the root letters of: مكتب، معلم، مدرسة، محاسب، حاسوب. Then use a dictionary or app to find one more word from each root.',
  q:[['What is the root of مدرسة?',['م-د-ر','د-ر-س','ر-س-ة'],1],['Swahili “katibu” (secretary) comes from…',['كاتب','كتاب','مكتب'],0],['The pattern ma-…-a often means…',['A place','A plural','The past tense'],0]] },

{ t:'Verbs: the present and the future', d:'60 min',
  obj:['Conjugate a regular verb in the present tense','Use the prefixes and endings for each person','Make the future with sa-','Use 10 everyday verbs'],
  body:`<p>Arabic verbs change with prefixes and endings to show who is doing the action. Here is ${S('يَكْتُبُ')} (yaktubu, he writes):</p>
${T(['Arabic','Say it','Meaning'],[['أَكْتُبُ','aktubu','I write'],['تَكْتُبُ','taktubu','you write (m) / she writes'],['تَكْتُبِينَ','taktubīna','you write (f)'],['يَكْتُبُ','yaktubu','he writes'],['نَكْتُبُ','naktubu','we write'],['تَكْتُبُونَ','taktubūna','you write (pl)'],['يَكْتُبُونَ','yaktubūna','they write']])}
<p>Notice the pattern: <b>a-</b> I, <b>ta-</b> you and she, <b>ya-</b> he, <b>na-</b> we. Swahili also marks the person on the front of the verb (ni-, u-, a-, tu-), so this idea will feel familiar.</p>
<h2>The future</h2>
<p>Add <b>sa-</b> to the front: ${S('سَأَكْتُبُ')} sa-aktubu (I will write), ${S('سَنَعْمَلُ')} sa-naʿmalu (we will work).</p>
<h2>Everyday verbs (he form)</h2>
${T(['Arabic','Say it','Meaning'],[['يَعْمَلُ','yaʿmalu','works'],['يَدْرُسُ','yadrusu','studies'],['يَذْهَبُ','yadhhabu','goes'],['يَأْكُلُ','yaʾkulu','eats'],['يَشْرَبُ','yashrabu','drinks (Sw. sharubati, a drink)'],['يَفْهَمُ','yafhamu','understands (Sw. fahamu)'],['يَسْكُنُ','yaskunu','lives (resides)'],['يُحِبُّ','yuḥibbu','loves (Sw. mahaba, love, from مَحَبَّة)'],['يُرِيدُ','yurīdu','wants'],['يَتَكَلَّمُ','yatakallamu','speaks']])}
<p>Sentences: ${S('أَعْمَلُ فِي الدَّوْحَة')} (I work in Doha). ${S('أَدْرُسُ العَرَبِيَّة')} (I study Arabic). ${S('أُحِبُّ القَهْوَة')} (I love coffee; Sw. kahawa!).</p>
${TIP('Swahili <i>kufahamu</i> (to understand) comes from فَهِمَ (fahima), and <i>kahawa</i> comes from قَهْوَة (qahwa), which went on to give English “coffee”.')}`,
  lab:'Conjugate يعمل (to work) and يدرس (to study) for all seven persons on paper. Then say three true sentences about your week in the present and three about next week with sa-.',
  q:[['نكتب means…',['I write','we write','they write'],1],['How do you make the future?',['Add sa- to the front','Add -ūn to the end','Use the word kāna'],0],['Swahili “fahamu” comes from the verb meaning…',['to understand','to eat','to go'],0]] },

{ t:'Verbs: the past, and saying no', d:'60 min',
  obj:['Conjugate a regular verb in the past tense','Negate present, past, future and “is” sentences','Use kāna for “was”','Tell a short story about your day'],
  body:`<p>The past tense uses <b>endings</b> instead of prefixes. The basic form, kataba, “he wrote”, is also how dictionaries list verbs.</p>
${T(['Arabic','Say it','Meaning'],[['كَتَبْتُ','katabtu','I wrote'],['كَتَبْتَ','katabta','you wrote (m)'],['كَتَبْتِ','katabti','you wrote (f)'],['كَتَبَ','kataba','he wrote'],['كَتَبَتْ','katabat','she wrote'],['كَتَبْنَا','katabnā','we wrote'],['كَتَبْتُمْ','katabtum','you wrote (pl)'],['كَتَبُوا','katabū','they wrote']])}
<h2>Four ways to say no</h2>
${T(['Arabic','Say it','Meaning'],[['لَا أَفْهَمُ','lā afhamu','I don’t understand (present: lā)'],['لَمْ أَكْتُبْ','lam aktub','I didn’t write (past: lam + present form)'],['لَنْ أَذْهَبَ','lan adhhaba','I won’t go (future: lan)'],['لَسْتُ مُتْعَبًا','lastu mutʿaban','I am not tired (laysa for “is not”)']])}
<h2>“Was”: kāna</h2>
<p>In the past, Arabic does use a “to be” verb: ${S('كَانَ الجَوُّ حَارًّا')} kāna l-jawwu ḥārran (the weather was hot). ${S('كُنْتُ فِي كِينِيَا')} kuntu fī Kīnyā (I was in Kenya).</p>
<h2>A short story</h2>
<p>${S('ذَهَبْتُ إِلَى العَمَلِ فِي المَسَاء')} I went to work in the evening. ${S('عَمِلْتُ طُولَ اللَّيْل')} I worked all night. ${S('ثُمَّ كَتَبْتُ بَرْنَامَجًا')} Then I wrote a program.</p>`,
  lab:'Write five sentences about yesterday in the past tense and three things you did NOT do (with lam). Read them aloud, tapping any word you are unsure how to say.',
  q:[['كتبنا means…',['we write','we wrote','we will write'],1],['Which word negates the past?',['lā','lam','lan'],1],['كنت في كينيا means…',['I was in Kenya','I am in Kenya','I will be in Kenya'],0]] },

{ t:'Questions and survival Arabic', d:'60 min',
  obj:['Ask the eight key question words','Shop and ask prices','Say the days of the week','Ask for directions and help'],
  body:`${T(['Arabic','Say it','Meaning'],[['مَا / مَاذَا','mā / mādhā','what'],['مَنْ','man','who'],['أَيْنَ','ayna','where'],['مَتَى','matā','when'],['لِمَاذَا','li-mādhā','why'],['كَيْفَ','kayfa','how'],['كَمْ','kam','how many / how much'],['هَلْ','hal','yes/no question marker']])}
<h2>At the market</h2>
${T(['Arabic','Say it','Meaning'],[['بِكَمْ هَذَا؟','bikam hādhā?','how much is this?'],['غَالِي جِدًّا','ghālī jiddan','very expensive'],['أُرِيدُ هَذَا','urīdu hādhā','I want this'],['هَلْ عِنْدَكَ…؟','hal ʿindaka…?','do you have…?'],['نَعَم / لَا','naʿam / lā','yes / no']])}
<h2>Getting around</h2>
${T(['Arabic','Say it','Meaning'],[['أَيْنَ المَحَطَّة؟','ayna l-maḥaṭṭa?','where is the station?'],['يَمِين / يَسَار','yamīn / yasār','right / left'],['عَلَى طُول','ʿalā ṭūl','straight ahead'],['لَا أَفْهَمُ','lā afhamu','I don’t understand'],['تَكَلَّمْ بِبُطْء مِنْ فَضْلِكَ','takallam bi-buṭʾ min faḍlik','speak slowly, please'],['أَنَا أَتَعَلَّمُ العَرَبِيَّة','anā ataʿallamu l-ʿarabiyya','I am learning Arabic'],['سَاعِدْنِي','sāʿidnī','help me (Sw. saidia!)']])}
<h2>Days of the week</h2>
${T(['Arabic','Say it','Meaning','Swahili'],[['الأَحَد','al-aḥad','Sunday','Jumapili'],['الاِثْنَيْن','al-ithnayn','Monday','Jumatatu'],['الثُّلَاثَاء','ath-thulāthāʾ','Tuesday','Jumanne'],['الأَرْبِعَاء','al-arbiʿāʾ','Wednesday','Jumatano'],['الخَمِيس','al-khamīs','Thursday','Alhamisi'],['الجُمُعَة','al-jumuʿa','Friday','Ijumaa'],['السَّبْت','as-sabt','Saturday','Jumamosi']])}
${TIP('<i>Alhamisi</i> and <i>Ijumaa</i> come straight from Arabic, and <i>juma</i> (week) comes from jumʿa. <i>Kusaidia</i> (to help) comes from the same root as ساعد (sāʿada).')}`,
  lab:'Next time you buy something in Doha, ask bikam hādhā? and say shukran. Write down the answer in Arabic numerals if you can.',
  q:[['أين means…',['when','where','why'],1],['Thursday is…',['الخميس','الجمعة','السبت'],0],['Swahili “kusaidia” comes from…',['ساعد','سعيد','ساعة'],0]] },

{ t:'Plurals, the dual and agreement', d:'60 min',
  obj:['Form sound masculine and feminine plurals','Recognise broken plurals','Use the dual for exactly two','Apply the non-human plural rule'],
  body:`<h2>Sound plurals (regular)</h2>
${T(['Arabic','Say it','Meaning'],[['مُعَلِّمُون','muʿallimūn','teachers (men): add -ūn'],['مُعَلِّمَات','muʿallimāt','teachers (women): ة → -āt'],['مُهَنْدِسُون','muhandisūn','engineers'],['سَيَّارَات','sayyārāt','cars']])}
<h2>Broken plurals (irregular)</h2>
<p>Many nouns change their inside vowels, like English man → men. Learn each plural with its singular.</p>
${T(['Arabic','Say it','Meaning'],[['كُتُب','kutub','books (kitāb)'],['بُيُوت','buyūt','houses (bayt)'],['أَوْلَاد','awlād','boys, children (walad)'],['رِجَال','rijāl','men (rajul)'],['دُرُوس','durūs','lessons (dars)'],['مَدَارِس','madāris','schools (madrasa)']])}
<h2>The dual: exactly two</h2>
<p>Arabic has a special form for two of something: add <b>-ān</b>. ${S('كِتَابَان')} kitābān (two books), ${S('سَيَّارَتَان')} sayyāratān (two cars).</p>
<h2>The non-human plural rule</h2>
<p>Plurals of things and animals take <b>feminine singular</b> adjectives and verbs: ${S('البُيُوتُ كَبِيرَة')} al-buyūtu kabīra (the houses are big), literally “the houses is big (f)”. Plurals of people take plural adjectives: ${S('المُعَلِّمُونَ جُدُد')} (the teachers are new).</p>`,
  lab:'Make the plurals of: طالب، مدرسة، كتاب، مهندسة، بيت. Then write two sentences using the dual about things you own two of.',
  q:[['كتابان means…',['books','two books','the book'],1],['The plural of بيت is…',['بيتون','بيوت','بيتات'],1],['“The cars are new” uses…',['a feminine singular adjective','a masculine plural adjective','no adjective'],0]] },

{ t:'Advanced: the verb forms', d:'75 min',
  obj:['Understand the system of derived verb forms','Recognise forms II, III, IV, V, VI, VIII and X','Derive meanings from patterns','Read technology vocabulary built from forms'],
  body:`<p>From one root Arabic builds up to ten (and more) verb “forms”, each with a typical change in meaning. Western grammars number them with Roman numerals.</p>
${T(['Arabic','Say it','Meaning'],[['عَلِمَ','ʿalima','I: he knew'],['عَلَّمَ','ʿallama','II: he taught (made someone know)'],['تَعَلَّمَ','taʿallama','V: he learned (taught himself)'],['اِسْتَعْلَمَ','istaʿlama','X: he inquired (sought knowledge)']])}
${T(['Form','Pattern','Typical meaning','Example'],[['فَعَّلَ','II faʿʿala','make someone do; intensify','<span class="arx">دَرَّسَ</span> darrasa, taught'],['فَاعَلَ','III fāʿala','do with someone','<span class="arx">سَاعَدَ</span> sāʿada, helped (Sw. saidia)'],['أَفْعَلَ','IV afʿala','cause','<span class="arx">أَرْسَلَ</span> arsala, sent'],['تَفَعَّلَ','V tafaʿʿala','do to oneself (of II)','<span class="arx">تَكَلَّمَ</span> takallama, spoke'],['تَفَاعَلَ','VI tafāʿala','do to each other','<span class="arx">تَعَاوَنَ</span> taʿāwana, cooperated'],['اِفْتَعَلَ','VIII iftaʿala','reflexive or effortful','<span class="arx">اِجْتَمَعَ</span> ijtamaʿa, met (Sw. jumuiya shares the root)'],['اِسْتَفْعَلَ','X istafʿala','seek or consider','<span class="arx">اِسْتَخْدَمَ</span> istakhdama, used']])}
<h2>Technology Arabic</h2>
<p>Form X of خ-د-م (serving, Sw. <i>huduma</i>) gives ${S('اِسْتَخْدَمَ')} (to use), and its participle ${S('مُسْتَخْدِم')} mustakhdim means <b>a user</b>. The same system builds modern words:</p>
${T(['Arabic','Say it','Meaning'],[['حَاسُوب','ḥāsūb','computer'],['بَرْنَامَج','barnāmaj','program, software'],['شَبَكَة','shabaka','network'],['مَوْقِع إِلِكْتُرُونِيّ','mawqiʿ iliktrūnī','website'],['بَرِيد إِلِكْتُرُونِيّ','barīd iliktrūnī','email'],['تَطْبِيق','taṭbīq','app, application'],['خَادِم','khādim','server (literally “one who serves”)'],['ذَكَاء اِصْطِنَاعِيّ','dhakāʾ iṣṭināʿī','artificial intelligence']])}
<p>Note that ${S('خَادِم')} khādim, a server, is the active participle of the serving root, which is exactly what a server does. In Swahili, <i>mhudumu</i> (waiter, attendant) comes from the same root.</p>`,
  lab:'Take the root ع-م-ل (work). Look up its form II, form III and form X verbs and their meanings. Then write your job title and three things you do at work in Arabic.',
  q:[['Form X (istafʿala) often means…',['to seek or use','to do with someone','to do to oneself'],0],['مستخدم means…',['server','user','network'],1],['تعلّم (taʿallama) means…',['he taught','he learned','he knew'],1]] },

{ t:'From Fuṣḥā to the street: Gulf Arabic in Doha', d:'45 min',
  obj:['Know how Gulf dialect differs from MSA','Use 15 everyday Gulf expressions','Understand inshallah, mashallah and yalla','Know when to use MSA and when to use dialect'],
  body:`<p>In Doha you will hear Gulf Arabic (khalījī) and many other dialects, because so many nationalities live there. Gulf speech often changes some sounds: <b>ق</b> is often pronounced like a hard <b>g</b>, and <b>ك</b> sometimes like <b>ch</b>. The MSA you have learned is understood everywhere, especially in writing and formal settings.</p>
${T(['Arabic','Say it','Meaning'],[['شْلُونَك؟','shlōnak?','how are you? (Gulf, to a man)'],['زَيْن','zēn','good, fine'],['الحَمْدُ لِلّٰه','al-ḥamdu lillāh','praise be to God (reply to everything!)'],['وَايِد','wāyid','very, a lot'],['يَلَّا','yalla','come on, let’s go'],['إِنْ شَاءَ اللّٰه','in shāʾa llāh','God willing (Sw. inshallah)'],['مَا شَاءَ اللّٰه','mā shāʾa llāh','God has willed it (praise, protection)'],['وَيْن؟','wēn?','where? (MSA ayna)'],['شِنُو؟','shinū?','what? (Qatari / Kuwaiti)'],['أَبِي','abī','I want (Gulf; in MSA this means “my father”!)'],['مُو','mū','not (Gulf)'],['خَلَاص','khalāṣ','enough, done, finished'],['تَفَضَّل','tafaḍḍal','please, go ahead, help yourself'],['مَشْكُور','mashkūr','thank you (Gulf)'],['عَلَى رَاسِي','ʿalā rāsī','with pleasure (on my head)']])}
<h2>When to use what</h2>
<ul><li><b>Writing, signs, news, forms, emails:</b> MSA.</li><li><b>With colleagues and in shops:</b> mix. Greet in MSA and use Gulf words like zēn, wāyid, yalla and khalāṣ. People appreciate the effort.</li><li><b>Religious expressions</b> are the same everywhere, and Swahili already shares many of them: inshallah, mashallah, alhamdulillah, bismillah.</li></ul>
${TIP('Swahili <i>tafadhali</i> (please) comes from تَفَضَّلْ (tafaḍḍal), one of the most useful words you will hear in Doha.')}`,
  lab:'Use three Gulf expressions at work this week (zēn, wāyid, yalla or khalāṣ) and listen for ق pronounced as g in conversations around you. Note five new words you hear.',
  q:[['In Gulf Arabic, شلونك means…',['how are you?','where are you?','what is your name?'],0],['Swahili “tafadhali” comes from…',['تفضل','فضة','أفضل'],0],['Which form should you use for writing an email?',['Gulf dialect','Modern Standard Arabic','Swahili spelling'],1]] },

{ t:'Reading real Arabic and your road to fluency', d:'45 min',
  obj:['Read a famous classical verse with vowels','Read unvowelled text using roots and context','Build a daily practice plan','Know the best next resources'],
  body:`<h2>Your first classical reading</h2>
<p>The opening of the Qur’an begins with the phrase that also starts many letters, speeches and meals across the Muslim world, and that Swahili speakers say as <i>bismillahi</i>:</p>
<p class="arrow">${S('بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ')}</p>
<p>bismi llāhi r-raḥmāni r-raḥīm: “In the name of God, the Most Gracious, the Most Merciful.” Notice three things you now know. <b>bi-</b> means “in” or “with”. <b>ar-raḥmān</b> uses a sun letter. And raḥmān and raḥīm share the root ر-ح-م (mercy), which gives Swahili <i>rehema</i>.</p>
<h2>Reading without vowels</h2>
<p>Newspapers and signs leave out the short vowels. Try this: ${S('أنا أتعلم العربية في الدوحة')}. You can read it: anā ataʿallamu l-ʿarabiyya fī d-dawḥa, “I am learning Arabic in Doha.” With practice, roots and patterns fill in the vowels for you.</p>
<h2>A 30-minute daily plan</h2>
<ul><li><b>10 minutes:</b> review vocabulary with flashcards, tapping each word to hear it.</li><li><b>10 minutes:</b> read one short text aloud: a news headline, a sign or a children’s story.</li><li><b>5 minutes:</b> write three sentences about your day.</li><li><b>5 minutes:</b> listen to Arabic news or a podcast, even if you understand little at first.</li><li><b>Every day in Doha:</b> use one new phrase with a real person.</li></ul>
<h2>Where to go next</h2>
<ul><li><b>The Madinah Arabic books</b>: a free, classic grammar course used around the world.</li><li><b>Al-Kitaab fii Taʿallum al-ʿArabiyya</b>: the standard university textbook series.</li><li><b>Forvo</b>: native-speaker recordings of almost any word.</li><li><b>Al Jazeera Arabic</b>: headquartered in Doha, ideal for listening to MSA.</li><li><b>Your colleagues and neighbours</b>: the best teachers you will ever have.</li></ul>
<p>Rumi, whose stories you can read elsewhere on this site, wrote mostly in Persian, but he read the Qur’an in Arabic and wove Arabic verses into his poetry. Every language you learn opens another door into stories like his.</p>`,
  lab:'Read بسم الله الرحمن الرحيم aloud until you can say it smoothly, then read three street signs or shop names in Doha without vowels. Plan your next 30 days of practice and write it down.',
  q:[['Swahili “rehema” (mercy) shares a root with…',['الرحمن','الحمد','رحلة'],0],['Newspapers usually write…',['Every short vowel','Without short vowels','Only in Latin letters'],1],['Which TV network is headquartered in Doha?',['BBC Arabic','Al Jazeera','Sky News Arabia'],1]] }
];

window.COURSES = window.COURSES || [];
if (!window.COURSES.some(c => c.id === 'arabic')) window.COURSES.push({
  id:'arabic', tag:'New track · with audio', level:'Beginner → Advanced', hours:'14',
  title:'Arabic from Zero: with a Swahili Head Start',
  blurb:'The alphabet, pronunciation, grammar and real conversations, from the very first letter to the advanced verb forms and Gulf Arabic. Every word has a 🔊 button so you can hear it, and every lesson shows the hundreds of Arabic words Swahili speakers already know.',
  book:null, units
});
})();
