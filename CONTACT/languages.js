// Local translations run before reading.js builds its plain-text labels.
(() => {
  const translations = {
    kk: {
      heading: 'Халықаралық байланыс', language: 'Тіл',
      intro: 'Қай жерде болсаңыз да, кез келген тілде сәлем жолдаңыз.',
      actions: ['Телефон', 'Электрондық пошта', 'Қоңырау шалу', 'Хабарлама жазу'],
      notices: ['Жақында телефон және электрондық пошта арқылы хабарласа аласыз.', 'Электрондық пошта жақында қолжетімді болады.', 'Телефон жақында қолжетімді болады.'],
      skip: 'Мазмұнға өту', menu: 'Басты мәзір',
      links: ['Басты бет', 'Студия', 'Музыка', 'Өнер', 'Құпиялық', 'Шарттар'],
      contact: 'Байланыс', publications: 'Жарияланымдар',
      help: 'GitHub көмегі', github: 'GitHub-тағы PennyFoot', plain: 'Қарапайым мәтін'
    },
    ar: {
      heading: 'التواصل الدولي', language: 'اللغة',
      intro: 'أرسل تحية من أي مكان وبأي لغة.',
      actions: ['الهاتف', 'البريد الإلكتروني', 'اتصال', 'رسالة نصية'],
      notices: ['سيتاح التواصل عبر الهاتف والبريد الإلكتروني قريبًا.', 'سيتاح البريد الإلكتروني قريبًا.', 'سيتاح الهاتف قريبًا.'],
      skip: 'تخطّ إلى المحتوى', menu: 'القائمة الرئيسية',
      links: ['الرئيسية', 'الاستوديو', 'الموسيقى', 'الفن', 'الخصوصية', 'الشروط'],
      contact: 'تواصل', publications: 'المنشورات',
      help: 'مساعدة GitHub', github: 'PennyFoot على GitHub', plain: 'نص عادي'
    },
    mi: {
      heading: 'Whakapā mai i te ao whānui', language: 'Reo',
      intro: 'Tukuna mai he mihi, ahakoa kei hea koe, ahakoa tō reo.',
      actions: ['Waea', 'Īmēra', 'Waea mai', 'Tuku karere'],
      notices: ['Ā kō ake nei ka taea te whakapā mai mā te waea me te īmēra.', 'Ā kō ake nei ka wātea te īmēra.', 'Ā kō ake nei ka wātea te waea.'],
      skip: 'Haere ki ngā kōrero', menu: 'Tahua matua',
      links: ['Kāinga', 'Taiwhanga', 'Puoro', 'Toi', 'Tūmataitinga', 'Ngā tikanga'],
      contact: 'Whakapā', publications: 'Ngā tānga',
      help: 'Āwhina GitHub', github: 'PennyFoot i GitHub', plain: 'Kuputuhi māmā'
    }
  };
  const lang = new URLSearchParams(location.search).get('lang');
  if (!Object.hasOwn(translations, lang)) return;
  const t = translations[lang];
  const find = selector => document.querySelector(selector);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.heading + ' | PennyFoot Industries';
  find('.welcome [aria-current]').removeAttribute('aria-current');
  find('.welcome [lang="' + lang + '"]').setAttribute('aria-current', 'page');
  find('.welcome').setAttribute('aria-label', t.language);
  find('.welcome + p').textContent = t.intro;
  find('.skip').textContent = t.skip;
  find('#reading').textContent = t.plain;
  ['#phone','#email','#call','#sms'].forEach((id,i) => find(id).textContent = t.actions[i]);
  find('#notice').textContent = number && address ? '' : t.notices[number ? 1 : address ? 2 : 0];
  function label(el, text) {
    el.textContent = text;
    el.setAttribute('aria-label', text);
    if (el.title) el.title = text;
  }
  label(find('h2'), t.heading);
  find('nav').setAttribute('aria-label', t.menu);
  document.querySelectorAll('nav a').forEach((a,i) => {
    label(a, t.links[i]);
    if (i === 2 || i >= 4) a.title = t.links[i] + ' — ' + (i === 2 ? 'SoundCloud' : 'GitHub');
  });
  const [left, middle, right] = document.querySelectorAll('.infinity a');
  label(middle, t.publications);
  left.querySelector('sup').textContent = t.contact;
  right.firstChild.textContent = t.contact;
  for (const a of [left,right]) {
    a.setAttribute('aria-label', t.contact);
    a.title = t.heading;
    a.href = '?lang=' + lang;
    a.dir = 'ltr';
  }
  find('.github-links a').setAttribute('aria-label', t.github);
  label(find('.github-links a:last-child'), t.help);
})();
