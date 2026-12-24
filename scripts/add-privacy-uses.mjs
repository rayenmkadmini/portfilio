/**
 * Add privacy and uses translation namespaces for all locales.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const translationsDir = path.resolve(__dirname, '../src/lib/i18n/translations');

const locales = ['en', 'fr', 'ar', 'ar-TN'];
const allNamespaces = ['common', 'home', 'about', 'projects', 'skills', 'experience', 'services', 'contact', 'seo', 'resume', 'uses', 'privacy'];

const privacy = {
  en: {
    hero: { title: 'Privacy Policy', lastUpdated: 'Last updated' },
    intro: {
      title: '1. Introduction',
      p1: 'Welcome to the personal portfolio website of Rayen Mkadmini ("I", "me", "my"). This Privacy Policy explains how I collect, use, and protect your information when you visit this website.',
      p2: 'By using this website, you agree to the collection and use of information in accordance with this policy.',
    },
    collect: {
      title: '2. Information I Collect',
      provideTitle: '2.1 Information You Provide',
      provideItems: ['Name and email address when you submit the contact form', 'Message content you choose to send'],
      autoTitle: '2.2 Automatically Collected Information',
      autoItems: ['IP address and browser information', 'Pages visited and time spent', 'Referring website', 'Device and operating system information'],
    },
    use: {
      title: '3. How I Use Your Information',
      items: ['To respond to your inquiries and messages', 'To improve the website experience', 'To analyze website traffic and usage patterns', 'To prevent spam and abuse', 'To comply with legal obligations'],
    },
    cookies: {
      title: '4. Cookies and Tracking',
      intro: 'This website uses minimal cookies and tracking:',
      essential: 'Essential cookies: Required for the website to function (language preference, theme preference)',
      analytics: 'Analytics cookies: Privacy-friendly analytics (no personal data collected)',
      outro: 'You can disable cookies in your browser settings, though some features may not work correctly.',
    },
    thirdParty: {
      title: '5. Third-Party Services',
      intro: 'This website may use the following third-party services:',
      items: ['Vercel (hosting and analytics)', 'GitHub (social links and project references)', 'LinkedIn (social links)'],
      outro: 'These services have their own privacy policies. I encourage you to review them.',
    },
    retention: {
      title: '6. Data Retention',
      p1: 'Contact form submissions are retained for as long as necessary to respond to your inquiry, typically no longer than 12 months.',
      p2: 'Analytics data is aggregated and anonymized, retained according to the analytics provider\'s policy.',
    },
    rights: {
      title: '7. Your Rights',
      intro: 'Depending on your location, you may have the right to:',
      items: ['Access your personal data', 'Request correction of inaccurate data', 'Request deletion of your data', 'Object to processing of your data', 'Request data portability'],
      outro: 'To exercise these rights, contact me at',
    },
    security: {
      title: '8. Security',
      p1: 'I implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.',
      p2: 'However, no method of transmission over the Internet or electronic storage is 100% secure.',
    },
    changes: {
      title: '9. Changes to This Policy',
      p1: 'I may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last updated" date.',
      p2: 'I encourage you to review this policy periodically for any changes.',
    },
    contact: {
      title: '10. Contact',
      p: 'If you have questions about this Privacy Policy, please contact me at:',
    },
  },
  fr: {
    hero: { title: 'Politique de Confidentialité', lastUpdated: 'Dernière mise à jour' },
    intro: {
      title: '1. Introduction',
      p1: 'Bienvenue sur le site portfolio personnel de Rayen Mkadmini (« je », « me », « my »). Cette Politique de Confidentialité explique comment je collecte, utilise et protège vos informations lorsque vous visitez ce site.',
      p2: 'En utilisant ce site, vous acceptez la collecte et l\'utilisation des informations conformément à cette politique.',
    },
    collect: {
      title: '2. Informations que je collecte',
      provideTitle: '2.1 Informations que vous fournissez',
      provideItems: ['Nom et adresse e-mail lorsque vous soumettez le formulaire de contact', 'Le contenu du message que vous choisissez d\'envoyer'],
      autoTitle: '2.2 Informations collectées automatiquement',
      autoItems: ['Adresse IP et informations du navigateur', 'Pages visitées et temps passé', 'Site référent', 'Informations sur l\'appareil et le système d\'exploitation'],
    },
    use: {
      title: '3. Comment j\'utilise vos informations',
      items: ['Pour répondre à vos demandes et messages', 'Pour améliorer l\'expérience du site', 'Pour analyser le trafic et les habitudes d\'utilisation', 'Pour prévenir le spam et les abus', 'Pour me conformer aux obligations légales'],
    },
    cookies: {
      title: '4. Cookies et suivi',
      intro: 'Ce site utilise un minimum de cookies et de suivi :',
      essential: 'Cookies essentiels : nécessaires au fonctionnement du site (préférence de langue, préférence de thème)',
      analytics: 'Cookies analytics : analytics respectueux de la vie privée (aucune donnée personnelle collectée)',
      outro: 'Vous pouvez désactiver les cookies dans les paramètres de votre navigateur, bien que certaines fonctionnalités peuvent ne pas fonctionner correctement.',
    },
    thirdParty: {
      title: '5. Services tiers',
      intro: 'Ce site peut utiliser les services tiers suivants :',
      items: ['Vercel (hébergement et analytics)', 'GitHub (liens sociaux et références de projets)', 'LinkedIn (liens sociaux)'],
      outro: 'Ces services ont leurs propres politiques de confidentialité. Je vous encourage à les consulter.',
    },
    retention: {
      title: '6. Conservation des données',
      p1: 'Les soumissions du formulaire de contact sont conservées aussi longtemps que nécessaire pour répondre à votre demande, généralement pas plus de 12 mois.',
      p2: 'Les données analytics sont agrégées et anonymisées, conservées selon la politique du fournisseur analytics.',
    },
    rights: {
      title: '7. Vos droits',
      intro: 'Selon votre localisation, vous pouvez avoir le droit de :',
      items: ['Accéder à vos données personnelles', 'Demander la correction de données inexactes', 'Demander la suppression de vos données', 'Vous opposer au traitement de vos données', 'Demander la portabilité des données'],
      outro: 'Pour exercer ces droits, contactez-moi à',
    },
    security: {
      title: '8. Sécurité',
      p1: 'Je mets en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès, altération, divulgation ou destruction non autorisés.',
      p2: 'Cependant, aucune méthode de transmission sur Internet ou de stockage électronique n\'est sécurisée à 100 %.',
    },
    changes: {
      title: '9. Modifications de cette politique',
      p1: 'Je peux mettre à jour cette Politique de Confidentialité de temps en temps. Les modifications seront publiées sur cette page avec une date de « Dernière mise à jour » Actualisée.',
      p2: 'Je vous encourage à consulter cette politique périodiquement pour tout changement.',
    },
    contact: {
      title: '10. Contact',
      p: 'Si vous avez des questions sur cette Politique de Confidentialité, veuillez me contacter à :',
    },
  },
  ar: {
    hero: { title: 'سياسة الخصوصية', lastUpdated: 'آخر تحديث' },
    intro: {
      title: '1. مقدمة',
      p1: 'مرحبًا بك في الموقع الشخصي لرياض المقدميني ("أنا"، "لي"، "يائي"). توضح سياسة الخصوصية هذه كيف أجمع معلوماتك وأستخدمها وأحميها عندما تزور هذا الموقع.',
      p2: 'باستخدامك لهذا الموقع، فإنك توافق على جمع المعلومات واستخدامها وفقًا لهذه السياسة.',
    },
    collect: {
      title: '2. المعلومات التي أجمعها',
      provideTitle: '2.1 المعلومات التيProvidyou',
      provideItems: ['الاسم وعنوان البريد الإلكتروني عند إرسال نموذج الاتصال', 'محتوى الرسالة الذي تختار إرساله'],
      autoTitle: '2.2 المعلومات المجموعة تلقائيًا',
      autoItems: ['عنوان IP ومعلومات المتصفح', 'ال pages زيارة والوقت المستغرق', 'الموقع المحيل', 'معلومات الجهاز ونظام التشغيل'],
    },
    use: {
      title: '3. كيف أستخدم معلوماتك',
      items: ['للرد على استفساراتك ورسائلك', 'لتحسين تجربة الموقع', 'لتحليل حركة الموقع وأنماط الاستخدام', 'لمنع البريد المزعج وسوء الاستخدام', 'للالتزام بالالتزامات القانونية'],
    },
    cookies: {
      title: '4. ملفات تعريف الارتباط والتتبع',
      intro: 'يستخدم هذا الموقع الحد الأدنى من ملفات تعريف الارتباط والتتبع:',
      essential: 'ملفات ارتباط أساسية: مطلوبة لعمل الموقع (تفضيل اللغة، تفضيل السمة)',
      analytics: 'ملفات ارتباط تحليلية: تحليلات صديقة للخصوصية (لا يتم جمع أي بيانات شخصية)',
      outro: 'يمكنك تعطيل ملفات تعريف الارتباط في إعدادات متصفحك، على الرغم من أن بعض الميزات قد لا تعمل بشكل صحيح.',
    },
    thirdParty: {
      title: '5. خدمات الطرف الثالث',
      intro: 'قد يستخدم هذا الموقع خدمات الطرف الثالث التالية:',
      items: ['Vercel (الاستضافة والتحليلات)', 'GitHub (روابط اجتماعية ومراجع المشاريع)', 'LinkedIn (روابط اجتماعية)'],
      outro: 'هذه الخدمات لها سياسات الخصوصية الخاصة بها. أشجعك على مراجعتها.',
    },
    retention: {
      title: '6. الاحتفاظ بالبيانات',
      p1: 'تتم الاحتفاظ بإرسالات نموذج الاتصال طالما كان ذلك ضروريًا للرد على استفسارك، وعادةً ما لا يتجاوز 12 شهرًا.',
      p2: 'تتم تجميع البيانات التحليلية وإخفاء هويتها، والاحتفاظ بها وفقًا لسياسة مزود التحليلات.',
    },
    rights: {
      title: '7. حقوقك',
      intro: 'بحسب موقعك، قد يكون لديك الحق في:',
      items: ['الوصول إلى بياناتك الشخصية', 'طلب تصحيح البيانات غير الدقيقة', 'طلب حذف بياناتك', 'الاعتراض على معالجة بياناتك', 'طلب قابلية نقل البيانات'],
      outro: 'لممارسة هذه الحقوق، اتصل بي على',
    },
    security: {
      title: '8. الأمان',
      p1: 'أنفذ تدابير تقنية وتنظيمية المناسبة لحماية بياناتك الشخصية ضد الوصول غير المصرح به أو التغيير أو الكشف أو التدمير.',
      p2: 'ومع ذلك، لا توجد طريقة نقل عبر الإنترنت أو تخزين إلكتروني آمنة 100%.',
    },
    changes: {
      title: '9. التغييرات على هذه السياسة',
      p1: 'قد أحدث هذه السياسة من وقت لآخر. سيتم نشر التغييرات على هذه الصفحة مع تاريخ "آخر تحديث" محدث.',
      p2: 'أشجعك على مراجعة هذه السياسة دوريًا لمعرفة أي تغييرات.',
    },
    contact: {
      title: '10. الاتصال',
      p: 'إذا كانت لديك أسئلة حول سياسة الخصوصية هذه، يرجى الاتصال بي على:',
    },
  },
  'ar-TN': {
    hero: { title: 'سياسة الخصوصية', lastUpdated: 'آخر تحديث' },
    intro: {
      title: '1. مقدمة',
      p1: 'مرحبا بيك في الموقع الشخصي تاع رياض المقدميني ("أنا"، "لي"، "يائي"). توضح سياسة الخصوصية هاذا كيف نجمع معلوماتك ونستعملهم ونحميهم كي تزور هاذا الموقع.',
      p2: 'باستعمالك هاذا الموقع، أنت توافق على جمع المعلومات واستعمالهم حسب هاذا السياسة.',
    },
    collect: {
      title: '2. المعلومات اللي نجمعهم',
      provideTitle: '2.1 المعلومات اللي تعطي',
      provideItems: ['الاسم وعنوان الإيميل كي تبعت فورم الاتصال', 'محتوى الرسالة اللي تختار تبعثه'],
      autoTitle: '2.2 المعلومات المجموعة تلقائيا',
      autoItems: ['عنوان IP ومعلومات المتصفح', 'الصفحات المزارة والوقت اللي عديت', 'الموقع المحيل', 'معلومات الجهاز ونظام التشغيل'],
    },
    use: {
      title: '3. كيفاش نستعمل معلوماتك',
      items: ['للرد على استفساراتك ورسائلك', 'لتحسين تجربة الموقع', 'لتحليل حركة الموقع وطرق الاستعمال', 'للمنع من السبام وسوء الاستعمال', 'للاحترام الالتزامات القانونية'],
    },
    cookies: {
      title: '4. Cookies والتتبع',
      intro: 'هاذا الموقع يستعمل أقل قدر من cookies والتتبع:',
      essential: 'cookies أساسية: لازمة لخدمة الموقع (لغة التفضيل، سمة المظهر)',
      analytics: 'cookies تحليلية: تحليلات تحترم الخصوصية (ما نجمعش بيانات شخصية)',
      outro: 'تقدر تعطّل cookies في إعدادات المتصفح تاعك، despite بعض الميزات تنجم ما تخدمش مليح.',
    },
    thirdParty: {
      title: '5. خدمات الطرف الثالث',
      intro: 'هاذا الموقع ينجم يستعمل الخدمات تاع الطرف الثالث هاذو:',
      items: ['Vercel (الاستضافة والتحليلات)', 'GitHub (روابط اجتماعية ومراجع المشاريع)', 'LinkedIn (روابط اجتماعية)'],
      outro: 'هاذو الخدمات عندهم سياسات الخصوصية تاعهم. نشجعك تشوفهم.',
    },
    retention: {
      title: '6. الاحتفاظ بالبيانات',
      p1: 'الرسائل تاع فورم الاتصال تتحفظ قد ما يلزم للرد على استفسارك، عادة ما تتجاوزش 12 شهر.',
      p2: 'البيانات التحليلية تتجمع وتتم إخفاء هويتها، وتتحفظ حسب سياسة مزود التحليلات.',
    },
    rights: {
      title: '7. حقوقك',
      intro: 'حسب مكانك، تنجم يكون عندك الحق في:',
      items: ['الدخول لبياناتك الشخصية', 'طلب تصحيح البيانات الغلط', 'طلب حذف بياناتك', 'الاعتراض على معالجة بياناتك', 'طلب نقل البيانات'],
      outro: 'لممارسة هاذا الحقوق، اتصل بيا على',
    },
    security: {
      title: '8. الأمان',
      p1: 'نطبق تدابير تقنية وتنظيمية مناسبة لحماية بياناتك الشخصية ضد الدخول غير المصرح به أو التغيير أو الكشف أو التدمير.',
      p2: 'مع ذلك، ما كاينش طريقة نقل عبر الأنترنت أو تخزين إلكتروني آمنة 100%.',
    },
    changes: {
      title: '9. التغييرات على هاذا السياسة',
      p1: 'تنجم نحدث سياسة الخصوصية هاذا من وقت لآخر. التغييرات تت نشر على هاذا الصفحة مع تاريخ "آخر تحديث" محدث.',
      p2: 'نشجعك تشوف هاذا السياسة دوريا لمعرفة أي تغييرات.',
    },
    contact: {
      title: '10. الاتصال',
      p: 'إذا كانت عندك أسئلة على سياسة الخصوصية هاذا، عبي اتصل بيا على:',
    },
  },
};

// Fix typos I introduced
privacy.ar.collect.provideTitle = '2.1 المعلومات التي تقدمها';
privacy.ar.collect.autoItems[1] = 'الصفحات التي زرتها والوقت المستغرق';
privacy.fr.changes.p1 = 'Je peux mettre à jour cette Politique de Confidentialité de temps en temps. Les modifications seront publiées sur cette page avec une date de « Dernière mise à jour » actualisée.';
privacy['ar-TN'].cookies.outro = 'تقدر تعطّل cookies في إعدادات المتصفح تاعك، رغم أن بعض الميزات تنجم ما تخدمش مليح.';

const uses = {
  en: {
    hero: { title: 'Uses', subtitle: 'The tools, hardware, and software I use daily to build products' },
    categoryDescription: 'The {category} that power my daily workflow',
    viewDetails: 'View Details',
    dotfiles: { title: 'Dotfiles & Config', description: 'My development environment configuration, shared publicly for reference', button: 'View on GitHub' },
    categories: { hardware: 'Hardware', software: 'Software', stack: 'Development Stack', essentials: 'Daily Essentials' },
  },
  fr: {
    hero: { title: 'Outils', subtitle: 'Les outils, le matériel et les logiciels que j\'utilise quotidiennement pour construire des produits' },
    categoryDescription: 'Le {category} qui alimente mon flux de travail quotidien',
    viewDetails: 'Voir les détails',
    dotfiles: { title: 'Dotfiles & Config', description: 'Ma configuration d\'environnement de développement, partagée publiquement pour référence', button: 'Voir sur GitHub' },
    categories: { hardware: 'Matériel', software: 'Logiciel', stack: 'Stack de Développement', essentials: 'Essentiels Quotidiens' },
  },
  ar: {
    hero: { title: 'الأدوات', subtitle: 'الأدوات والأجهزة والبرامج التي أستخدمها يوميًا لبناء المنتجات' },
    categoryDescription: 'The {category} that power my daily workflow',
    viewDetails: 'عرض التفاصيل',
    dotfiles: { title: 'Dotfiles والإعدادات', description: 'إعدادات بيئة التطوير الخاصة بي، مشاركة علنًا للرجوع إليها', button: 'عرض على GitHub' },
    categories: { hardware: 'الأجهزة', software: 'البرامج', stack: 'حزمة التطوير', essentials: 'الأساسيات اليومية' },
  },
  'ar-TN': {
    hero: { title: 'الأدوات', subtitle: 'الأدوات والأجهزة والبروجرامات اللي نستعملهم كل نهار لبناء المنتجات' },
    categoryDescription: 'The {category} that power my daily workflow',
    viewDetails: 'شوف التفاصيل',
    dotfiles: { title: 'Dotfiles والإعدادات', description: 'إعدادات بيئة التطوير تاعي، مشاركة علنيا للرجوع فيها', button: 'شوف على GitHub' },
    categories: { hardware: 'الأجهزة', software: 'البروجرامات', stack: 'حزمة التطوير', essentials: 'الأساسيات اليومية' },
  },
};

// Fix uses Arabic category descriptions
uses.ar.categoryDescription = 'الأدوات التي تشغّل سير عملي اليومي';
uses['ar-TN'].categoryDescription = 'الأدوات اللي تشغّل الخدمة اليومية تاعي';

for (const locale of locales) {
  const privacyPath = path.join(translationsDir, locale, 'privacy.json');
  fs.writeFileSync(privacyPath, JSON.stringify(privacy[locale], null, 2) + '\n');
  console.log(`✓ Created ${locale}/privacy.json`);

  const usesPath = path.join(translationsDir, locale, 'uses.json');
  fs.writeFileSync(usesPath, JSON.stringify(uses[locale], null, 2) + '\n');
  console.log(`✓ Created ${locale}/uses.json`);
}

// Regenerate merged files
for (const locale of locales) {
  const merged = {};
  for (const ns of allNamespaces) {
    const nsPath = path.join(translationsDir, locale, `${ns}.json`);
    if (fs.existsSync(nsPath)) {
      merged[ns] = JSON.parse(fs.readFileSync(nsPath, 'utf-8'));
    }
  }
  const mergedPath = path.join(translationsDir, `${locale}.json`);
  fs.writeFileSync(mergedPath, JSON.stringify(merged, null, 2) + '\n');
  console.log(`✓ Regenerated ${locale}.json`);
}

console.log('\nDone.');