/* Northstowe Secondary College — content registry
 * Single source of truth for all local pages.
 * Every route has: title, category, summary, keyPoints, officialUrl, relatedRoutes.
 * Summaries are accurate but rewritten (no wholesale copy from official source).
 * External systems (Bromcom/MCAS, Microsoft, Google) stay external.
 */
const NSC_CONTENT = (function () {
  'use strict';

  const OFFICIAL = 'https://www.northstowesc.org';
  const SITEMAP = OFFICIAL + '/sitemap/';

  /* ---------- Contact + site-wide ---------- */
  const CONTACT = {
    name: 'Northstowe Secondary College',
    address: ['Stirling Road', 'Northstowe', 'Cambridge', 'CB24 1DJ'],
    phone: '01223 343800',
    phoneTel: 'tel:+441223343800',
    email: 'office@northstowesc.org',
    emailLink: 'mailto:office@northstowesc.org',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Northstowe+Secondary+College+Stirling+Road+CB24+1DJ',
    mapsEmbed: 'https://www.google.com/maps?q=Northstowe+Secondary+College,+Stirling+Road,+Northstowe,+CB24+1DJ&output=embed',
    trust: 'Cambridge Meridian Academies Trust',
    trustUrl: 'https://www.meridiantrust.co.uk/cmat-academies/northstowe-learning-community/',
    principal: 'Claire Mills',
    principalEmail: 'Head@northstowe.education'
  };

  /* ---------- Secure logins (external) ---------- */
  const EXTERNAL_LINKS = {
    parentPortal: 'https://www.mychildatschool.com/MCAS/MCSParentLogin',
    studentEmail: 'https://outlook.office.com',
    microsoft365: 'http://cmat.cloud',
    languagenut: 'https://www.languagenut.com/resources/en-gb/index.html#/LoginScreen?packages=8,34,43,54,33,66&product=languagenut&conditions=1',
    seneca: 'https://app.senecalearning.com/login',
    smartrevise: 'https://smartrevise.online/Account/Login',
    sparxMaths: 'https://sparxmaths.com/',
    oliverLibrary: 'https://northstowe.oliverasp.co.uk/library/home/news',
    trustTwitter: 'https://twitter.com/meridiantrustuk',
    sixthForm: 'https://sixthform.northstowe.education',
    primary: 'https://primary.northstowe.education',
    trustSite: 'http://www.meridiantrust.co.uk',
    facebook: 'https://www.facebook.com/NorthstoweSC/',
    ofsted: 'https://reports.ofsted.gov.uk/provider/23/148128',
    giás: 'https://get-information-schools.service.gov.uk/Establishments/Establishment/Details/148128',
    comparePerformance: 'https://www.compare-school-performance.service.gov.uk/school/148128'
  };

  /* ---------- Nav structure ---------- */
  const NAV = [
    {
      label: 'Our School',
      href: 'pages/our-school.html',
      children: [
        { label: 'About Us', href: 'pages/about-us.html' },
        { label: 'Our Staff', href: 'pages/our-staff.html' },
        { label: 'Vision & Values', href: 'pages/vision-values.html' },
        { label: 'Governance', href: 'pages/governance.html' },
        { label: 'Policies', href: 'pages/policies.html' },
        { label: 'Ofsted & Performance', href: 'pages/ofsted-performance.html' },
        { label: 'Vacancies', href: 'pages/vacancies.html' },
        { label: 'Testimonials', href: 'pages/testimonials.html' },
        { label: 'Campus & Build', href: 'pages/campus-build.html' }
      ]
    },
    {
      label: 'Curriculum',
      href: 'pages/curriculum.html',
      children: [
        { label: 'Curriculum Overview', href: 'pages/curriculum.html' },
        { label: 'Key Stage 3', href: 'pages/key-stage-3.html' },
        { label: 'Key Stage 4', href: 'pages/key-stage-4.html' },
        { label: 'Subject Areas', href: 'pages/subjects.html' },
        { label: 'Enrichment', href: 'pages/enrichment.html' },
        { label: 'Exams', href: 'pages/exams.html' },
        { label: 'Homework', href: 'pages/homework.html' },
        { label: 'Interventions', href: 'pages/interventions.html' },
        { label: 'Assessment', href: 'pages/assessment.html' },
        { label: 'Remote Learning', href: 'pages/remote-learning.html' },
        { label: 'Teaching & Learning Strategy', href: 'pages/teaching-strategy.html' },
        { label: 'Fluency', href: 'pages/fluency.html' }
      ]
    },
    {
      label: 'Admissions',
      href: 'pages/admissions.html'
    },
    {
      label: 'News',
      href: 'pages/news.html',
      children: [
        { label: 'Latest News', href: 'pages/news.html' },
        { label: 'Calendar', href: 'pages/calendar.html' },
        { label: 'Term Dates 2025-2026', href: 'pages/term-dates-2025-2026.html' },
        { label: 'Term Dates 2026-2027', href: 'pages/term-dates-2026-2027.html' },
        { label: 'Term Dates 2027-2028', href: 'pages/term-dates-2027-2028.html' }
      ]
    },
    {
      label: 'Community',
      href: 'pages/parents-carers.html',
      children: [
        { label: 'Parents & Carers', href: 'pages/parents-carers.html' },
        { label: 'Admissions', href: 'pages/admissions.html' },
        { label: 'Free School Meals', href: 'pages/free-school-meals.html' },
        { label: 'Closure Notifications', href: 'pages/closure-notifications.html' },
        { label: 'Communication', href: 'pages/communication.html' },
        { label: 'Online Safety', href: 'pages/online-safety.html' },
        { label: 'Open Evening', href: 'pages/open-evening.html' },
        { label: 'Parents Forum', href: 'pages/parents-forum.html' },
        { label: 'Pupil Premium', href: 'pages/pupil-premium.html' },
        { label: 'Supporting Learning', href: 'pages/supporting-learning.html' },
        { label: 'Transition', href: 'pages/transition.html' }
      ]
    },
    {
      label: 'Contact',
      href: 'pages/contact.html'
    }
  ];

  /* ---------- Footer ---------- */
  const FOOTER = {
    columns: [
      {
        title: 'Quick Links',
        links: [
          { label: 'Term Dates', href: 'pages/term-dates-2025-2026.html' },
          { label: 'Calendar', href: 'pages/calendar.html' },
          { label: 'Latest News', href: 'pages/news.html' },
          { label: 'Vacancies', href: 'pages/vacancies.html' }
        ]
      },
      {
        title: 'Parents & Students',
        links: [
          { label: 'Parent Portal (MCAS)', href: EXTERNAL_LINKS.parentPortal, external: true },
          { label: 'Student Email', href: EXTERNAL_LINKS.studentEmail, external: true },
          { label: 'Microsoft 365', href: EXTERNAL_LINKS.microsoft365, external: true },
          { label: 'Oliver Library', href: EXTERNAL_LINKS.oliverLibrary, external: true }
        ]
      },
      {
        title: 'About',
        links: [
          { label: 'Our Staff', href: 'pages/our-staff.html' },
          { label: 'Governance', href: 'pages/governance.html' },
          { label: 'Policies', href: 'pages/policies.html' },
          { label: 'Safeguarding', href: 'pages/safeguarding.html' }
        ]
      },
      {
        title: 'Trust & Partners',
        links: [
          { label: 'Meridian Trust', href: EXTERNAL_LINKS.trustSite, external: true },
          { label: 'Sixth Form', href: EXTERNAL_LINKS.sixthForm, external: true },
          { label: 'Primary', href: EXTERNAL_LINKS.primary, external: true },
          { label: 'Facebook', href: EXTERNAL_LINKS.facebook, external: true }
        ]
      }
    ],
    legal: [
      { label: 'Privacy Policy', href: 'pages/privacy-policy.html' },
      { label: 'Safeguarding', href: 'pages/safeguarding.html' },
      { label: 'Contact', href: 'pages/contact.html' }
    ]
  };

  /* ---------- Pages registry ---------- */
  /* Categories: about, learning, news, nsc-life, parents, contact, other */
  const PAGES = {
    /* ============ HOME ============ */
    'home': {
      title: 'Northstowe Secondary College',
      category: 'home',
      summary: 'Northstowe Secondary College is a co-educational 11-18 academy in Northstowe, Cambridgeshire, part of the Cambridge Meridian Academies Trust.',
      officialUrl: OFFICIAL + '/',
      keyPoints: [
        'Co-educational 11-18 secondary school in Northstowe, Cambridgeshire',
        'Part of the Northstowe Learning Community and Cambridge Meridian Academies Trust',
        'Established in 2019 as part of the new Northstowe Education Campus',
        'Houses: Attenborough, Dyson, and Glennie'
      ],
      relatedRoutes: ['about-us', 'curriculum', 'admissions', 'news', 'contact']
    },

    /* ============ ABOUT ============ */
    'about-us': {
      title: 'About Us',
      category: 'about',
      summary: 'Northstowe Secondary College is part of the wider Northstowe Learning Community and Cambridge Meridian Academies Trust. The College supports students through the move from primary school and into post-16 pathways.',
      officialUrl: OFFICIAL + '/about/',
      keyPoints: [
        'Opened in September 2019 on the Northstowe Education Campus',
        'Sponsored by Cambridge Meridian Academies Trust (CMAT)',
        'Co-educational, ages 11-18, with planned sixth-form expansion',
        'Three houses: Attenborough, Dyson, and Glennie'
      ],
      relatedRoutes: ['our-staff', 'vision-values', 'governance', 'campus-build']
    },
    'our-school': {
      title: 'Our School',
      category: 'about',
      summary: 'Find out more about Northstowe Secondary College, our history, identity, and place within the Northstowe Learning Community.',
      officialUrl: OFFICIAL + '/about/',
      keyPoints: [
        'A state-of-the-art secondary school on the new Northstowe campus',
        'A tailored approach where staff know every student',
        'Part of Meridian Trust, joined in 2019',
        'Co-located with Martin Bacon Academy on the same site'
      ],
      relatedRoutes: ['about-us', 'our-staff', 'vision-values', 'campus-build']
    },
    'our-staff': {
      title: 'Our Staff',
      category: 'about',
      summary: 'Meet the Senior Leadership Team, teaching staff, and wider support team at Northstowe Secondary College. Staff can be reached by first initial + surname@northstowe.education.',
      officialUrl: OFFICIAL + '/about/our-staff',
      keyPoints: [
        'Principal: Claire Mills',
        'Executive Principal (CMAT): Martin Campbell',
        'Teaching and support teams across all year groups',
        'Direct email format: first initial + surname@northstowe.education'
      ],
      relatedRoutes: ['about-us', 'governance', 'vacancies', 'contact']
    },
    'vision-values': {
      title: 'Vision & Values',
      category: 'about',
      summary: 'Meridian Trust exists to provide, support, and champion high-quality education at the heart of local communities. Our values shape how we teach, lead, and support every student.',
      officialUrl: OFFICIAL + '/about/vision-values/',
      keyPoints: [
        'Achievement for all — enabling every student to reach their potential',
        'Valuing people — an inclusive, tolerant community',
        'A high-quality learning environment',
        'The pursuit of excellence',
        'Extending boundaries — motivated, independent learners'
      ],
      relatedRoutes: ['about-us', 'our-staff', 'curriculum', 'safeguarding']
    },
    'governance': {
      title: 'Governance',
      category: 'about',
      summary: 'Northstowe Secondary College is governed through an Academy Council, operating under the Cambridge Meridian Academies Trust (CMAT) scheme of delegation.',
      officialUrl: OFFICIAL + '/about/governance/',
      keyPoints: [
        'Academy Council Chair: Linda Sinclair',
        'Operates under Meridian Trust governance framework',
        'Annual reports and accounts published on the Trust website',
        'Trust details: company number 7552498, registered in England & Wales'
      ],
      relatedRoutes: ['about-us', 'policies', 'our-staff', 'vacancies']
    },
    'policies': {
      title: 'Policies',
      category: 'about',
      summary: 'Statutory policies, including safeguarding, SEND, behaviour, anti-bullying, data protection, and admissions arrangements, are published by the school and Meridian Trust.',
      officialUrl: OFFICIAL + '/about/policies/',
      keyPoints: [
        'Statutory and non-statutory policies available',
        'Trust-wide policies hosted by Meridian Trust',
        'Key documents: safeguarding, SEND, behaviour, complaints',
        'Latest versions always available from the official source'
      ],
      relatedRoutes: ['governance', 'safeguarding', 'privacy-policy', 'about-us']
    },
    'ofsted-performance': {
      title: 'Ofsted & Performance',
      category: 'about',
      summary: 'Inspection reports, exam results, and school performance tables for Northstowe Secondary College. As a relatively new school, our first GCSE cohort graduated in summer 2024.',
      officialUrl: OFFICIAL + '/about/ofsted/',
      keyPoints: [
        'URN: 148128',
        'Latest Ofsted report available on the Ofsted website',
        'Performance tables on the Department for Education compare service',
        'First GCSE results published August 2024'
      ],
      relatedRoutes: ['about-us', 'governance', 'policies', 'vacancies']
    },
    'vacancies': {
      title: 'Vacancies',
      category: 'about',
      summary: 'Current job vacancies at Northstowe Secondary College. We welcome speculative applications and interest in joining the team at any time.',
      officialUrl: OFFICIAL + '/about/vacancies/',
      keyPoints: [
        'Vacancies advertised via Meridian Trust careers portal',
        'Speculative applications welcomed via the Contact page',
        'Equal opportunities employer',
        'Part of a multi-academy trust with development opportunities'
      ],
      relatedRoutes: ['about-us', 'governance', 'our-staff', 'contact']
    },
    'testimonials': {
      title: 'Testimonials',
      category: 'about',
      summary: 'Feedback from students, parents, and the wider community about their experience of Northstowe Secondary College.',
      officialUrl: OFFICIAL + '/about/testimonials/',
      keyPoints: [
        'Student and parent voice featured on the official site',
        'Annual community surveys',
        'Case studies of student journeys from Year 7 through Sixth Form',
        'Feedback shared with the Academy Council and Trust'
      ],
      relatedRoutes: ['about-us', 'parents-carers', 'parents-forum']
    },
    'campus-build': {
      title: 'Campus & Build',
      category: 'about',
      summary: 'Northstowe Education Campus is being developed by Cambridgeshire County Council, South Cambridgeshire District Council, and Homes England. The campus will ultimately include a primary school, special school, and sixth-form centre.',
      officialUrl: OFFICIAL + '/about/campus/',
      keyPoints: [
        'Developed by Cambridgeshire County Council, South Cambridgeshire District Council, and Homes England',
        'Co-located with Martin Bacon Academy (special school)',
        'Adjacent Northstowe Sixth Form site and primary provision',
        'State-of-the-art facilities opened with the College in 2019'
      ],
      relatedRoutes: ['about-us', 'our-school', 'campus-expansion']
    },
    'campus-expansion': {
      title: 'Campus Expansion',
      category: 'about',
      summary: 'Updates on the ongoing expansion of the Northstowe Education Campus, including the future sixth-form centre and primary school.',
      officialUrl: OFFICIAL + '/about/campus-expansion/',
      keyPoints: [
        'Multi-phase build across the Northstowe development area',
        'Sixth-form centre planned for the campus',
        'Co-location with Northstowe Primary',
        'Long-term plan for a full all-through 4-18 community'
      ],
      relatedRoutes: ['campus-build', 'about-us', 'sixth-form']
    },
    'sixth-form': {
      title: 'Sixth Form',
      category: 'about',
      summary: 'The Northstowe Sixth Form site (sixthform.northstowe.education) hosts information on post-16 programmes including A-Levels, BTECs, and a range of enrichment and careers support.',
      officialUrl: EXTERNAL_LINKS.sixthForm,
      keyPoints: [
        'A-Levels across English, Maths, Sciences, Humanities, Languages, Arts',
        'BTEC options in Sport, Health & Social Care, Performing Arts, Applied Science',
        'Dedicated careers programme (CEIAG)',
        'Independent study periods and extra-curricular opportunities'
      ],
      relatedRoutes: ['curriculum', 'careers', 'campus-expansion']
    },

    /* ============ LEARNING ============ */
    'curriculum': {
      title: 'Curriculum',
      category: 'learning',
      summary: 'Our curriculum is broad and balanced, designed to support achievement for all students across Key Stage 3 and Key Stage 4, with a planned transition into post-16 pathways.',
      officialUrl: OFFICIAL + '/curriculum/',
      keyPoints: [
        'Sequenced Key Stage 3 and Key Stage 4 pathways',
        'A range of GCSE and BTEC qualifications',
        'Focus on literacy, numeracy, and disciplinary fluency',
        'Enrichment, trips, and extra-curricular opportunities'
      ],
      relatedRoutes: ['key-stage-3', 'key-stage-4', 'subjects', 'enrichment', 'assessment']
    },
    'key-stage-3': {
      title: 'Key Stage 3',
      category: 'learning',
      summary: 'Key Stage 3 (Years 7, 8, and 9) builds strong foundations across the full range of subject disciplines, with a focus on breadth and on disciplinary literacy.',
      officialUrl: OFFICIAL + '/curriculum/key-stage-3/',
      keyPoints: [
        'Years 7-9 following the National Curriculum',
        'Foundation in English, Maths, Science, Humanities, Languages, Arts, PE',
        'Year 8 / 9 options process introduces pathway choices',
        'Assessment cycles aligned to the school assessment calendar'
      ],
      relatedRoutes: ['curriculum', 'key-stage-4', 'subjects', 'assessment']
    },
    'key-stage-4': {
      title: 'Key Stage 4',
      category: 'learning',
      summary: 'Key Stage 4 (Years 10 and 11) follows a guided options process leading to GCSE and BTEC qualifications, with strong preparation for post-16 pathways.',
      officialUrl: OFFICIAL + '/curriculum/key-stage-4/',
      keyPoints: [
        'GCSEs in core and option subjects',
        'BTEC vocational pathways where appropriate',
        'Options information evenings and pathway guidance',
        'Exams and revision support from Year 10'
      ],
      relatedRoutes: ['curriculum', 'key-stage-3', 'exams', 'options', 'subjects']
    },
    'subjects': {
      title: 'Subject Areas',
      category: 'learning',
      summary: 'Detailed overviews of the subject disciplines taught at Northstowe, including curriculum intent, sequencing, and assessment approach for each faculty.',
      officialUrl: OFFICIAL + '/curriculum/subjects/',
      keyPoints: [
        'Core: English, Maths, Science',
        'Humanities: Geography, History, Religious Studies',
        'Languages: French, Spanish',
        'Creative & Performing Arts, PE, Technology, Computing'
      ],
      relatedRoutes: ['curriculum', 'key-stage-3', 'key-stage-4']
    },
    'enrichment': {
      title: 'Enrichment',
      category: 'learning',
      summary: 'Enrichment extends the taught curriculum through clubs, trips, visits, performances, sport, and competitions.',
      officialUrl: OFFICIAL + '/curriculum/enrichment/',
      keyPoints: [
        'Lunchtime and after-school clubs',
        'Performing arts productions and showcases',
        'Sport fixtures and inter-house competition',
        'Trips linked to classroom learning and careers'
      ],
      relatedRoutes: ['curriculum', 'calendar', 'news', 'houses']
    },
    'exams': {
      title: 'Exams',
      category: 'learning',
      summary: 'Information for students and parents on exams, including key dates, access arrangements, and the exams team contact.',
      officialUrl: OFFICIAL + '/curriculum/exams/',
      keyPoints: [
        'Exams Officer: Mrs Claire Driver',
        'Public examination entry and results services',
        'Access arrangements applied for where appropriate',
        'Revision resources and timetables published on the official site'
      ],
      relatedRoutes: ['key-stage-4', 'assessment', 'remote-learning']
    },
    'homework': {
      title: 'Homework',
      category: 'learning',
      summary: 'Homework at Northstowe is purposeful, regularly set, and clearly linked to classroom learning. Expectations are shared with parents and carers.',
      officialUrl: OFFICIAL + '/curriculum/homework/',
      keyPoints: [
        'Purposeful and regularly set homework',
        'Subject-specific expectations',
        'Support available via the Homework Club and intervention sessions',
        'Parent portal (MCAS) for monitoring'
      ],
      relatedRoutes: ['curriculum', 'remote-learning', 'supporting-learning']
    },
    'interventions': {
      title: 'Interventions',
      category: 'learning',
      summary: 'Targeted academic and pastoral interventions, including small-group work, in-class support, mentoring, and catch-up programmes.',
      officialUrl: OFFICIAL + '/curriculum/interventions/',
      keyPoints: [
        'Reading and numeracy catch-up',
        'Small-group literacy and numeracy',
        'Mentoring and pastoral intervention',
        'Year 7 transition support'
      ],
      relatedRoutes: ['send', 'supporting-learning', 'remote-learning']
    },
    'assessment': {
      title: 'Assessment',
      category: 'learning',
      summary: 'Our assessment approach combines ongoing formative practice with regular data points, helping students know their next steps.',
      officialUrl: OFFICIAL + '/curriculum/assessment/',
      keyPoints: [
        'Regular reporting cycles for parents',
        'Internal data points (half-termly)',
        'Mock exams in Year 11',
        'Reports published via the parent portal'
      ],
      relatedRoutes: ['curriculum', 'key-stage-4', 'exams', 'parent-portal']
    },
    'remote-learning': {
      title: 'Remote Learning',
      category: 'learning',
      summary: 'Guidance for students and parents on remote learning, including the platforms used (Microsoft 365, Seneca, Sparx Maths) and how to access support.',
      officialUrl: OFFICIAL + '/curriculum/remote-learning/',
      keyPoints: [
        'Microsoft 365 for documents and online lessons',
        'Seneca Learning and Sparx Maths for independent study',
        'Work published via class teams in line with the school timetable',
        'Support and devices available for those who need them'
      ],
      relatedRoutes: ['curriculum', 'homework', 'supporting-learning', 'online-safety']
    },
    'teaching-strategy': {
      title: 'Teaching & Learning Strategy',
      category: 'learning',
      summary: 'Our teaching and learning strategy is built on explicit instruction, modelling, retrieval, and deliberate practice.',
      officialUrl: OFFICIAL + '/curriculum/teaching-strategy/',
      keyPoints: [
        'Explicit instruction and modelling',
        'Retrieval and spaced practice',
        'Formative assessment in every lesson',
        'High expectations and consistent routines'
      ],
      relatedRoutes: ['curriculum', 'fluency', 'assessment']
    },
    'fluency': {
      title: 'Fluency',
      category: 'learning',
      summary: 'Our fluency work focuses on reading, writing, mathematical fluency, and disciplinary language across the curriculum.',
      officialUrl: OFFICIAL + '/curriculum/fluency/',
      keyPoints: [
        'Whole-school reading and literacy approach',
        'Mathematical fluency through retrieval and spaced practice',
        'Tier 2 and tier 3 vocabulary across subjects',
        'Oracy and discussion in every classroom'
      ],
      relatedRoutes: ['curriculum', 'teaching-strategy', 'interventions']
    },
    'options': {
      title: 'Year 8 / 9 Options',
      category: 'learning',
      summary: 'Information about the options process that guides students into Key Stage 4 subject choices.',
      officialUrl: OFFICIAL + '/year-8-9-options/',
      keyPoints: [
        'Options evening for parents and students',
        'Pathway guidance interviews',
        'Curriculum maps for each option',
        'Deadlines published on the official site'
      ],
      relatedRoutes: ['key-stage-4', 'curriculum', 'subjects', 'careers']
    },

    /* ============ NEWS & EVENTS ============ */
    'news': {
      title: 'Latest News',
      category: 'news',
      summary: 'Latest updates, newsletters, and announcements from Northstowe Secondary College. For the most current archive, see the official news feed on northstowesc.org.',
      officialUrl: OFFICIAL + '/news-and-events/',
      keyPoints: [
        'Weekly newsletter archive',
        'Whole-school announcements',
        'Exam results and celebration stories',
        'Trust and community updates'
      ],
      relatedRoutes: ['calendar', 'term-dates-2025-2026', 'newsletter-15-may-2026', 'newsletter-8-may-2026', 'newsletter-1-may-2026']
    },
    'newsletter-15-may-2026': {
      title: 'Newsletter — 15 May 2026',
      category: 'news',
      summary: 'Mid-May College Newsletter. For the full content please view the official article on the school website.',
      officialUrl: OFFICIAL + '/news/',
      keyPoints: [
        'Issued 15 May 2026',
        'Whole-school updates and notices',
        'Full content available on the official site'
      ],
      relatedRoutes: ['news', 'newsletter-8-may-2026', 'calendar']
    },
    'newsletter-8-may-2026': {
      title: 'Newsletter — 8 May 2026',
      category: 'news',
      summary: 'Weekly update and student achievement round-up, 8 May 2026. Full content available on the official school website.',
      officialUrl: OFFICIAL + '/news/',
      keyPoints: [
        'Issued 8 May 2026',
        'Student achievement features',
        'Full content available on the official site'
      ],
      relatedRoutes: ['news', 'newsletter-15-may-2026', 'newsletter-1-may-2026']
    },
    'newsletter-1-may-2026': {
      title: 'Newsletter — 1 May 2026',
      category: 'news',
      summary: 'Start of month Newsletter, 1 May 2026. Full content available on the official school website.',
      officialUrl: OFFICIAL + '/news/',
      keyPoints: [
        'Issued 1 May 2026',
        'Whole-school announcements',
        'Full content available on the official site'
      ],
      relatedRoutes: ['news', 'newsletter-8-may-2026', 'calendar']
    },
    'newsletter-21-nov-25': {
      title: 'Newsletter — 21 Nov 2025',
      category: 'news',
      summary: 'College Newsletter for 21 November 2025. Full content available on the official school website.',
      officialUrl: OFFICIAL + '/news/newsletter-21-nov-25/',
      keyPoints: [
        'Issued 21 November 2025',
        'Whole-school updates and notices',
        'Full content available on the official site'
      ],
      relatedRoutes: ['news', 'calendar']
    },
    'newsletter-14-nov-25': {
      title: 'Newsletter — 14 Nov 2025',
      category: 'news',
      summary: 'College Newsletter for 14 November 2025. Full content available on the official school website.',
      officialUrl: OFFICIAL + '/news/newsletter-14-nov-25/',
      keyPoints: [
        'Issued 14 November 2025',
        'Whole-school updates and notices',
        'Full content available on the official site'
      ],
      relatedRoutes: ['news', 'calendar']
    },
    'newsletter-7-nov-25': {
      title: 'Newsletter — 7 Nov 2025',
      category: 'news',
      summary: 'College Newsletter for 7 November 2025. Full content available on the official school website.',
      officialUrl: OFFICIAL + '/news/newsletter-7-nov-25/',
      keyPoints: [
        'Issued 7 November 2025',
        'Whole-school updates and notices',
        'Full content available on the official site'
      ],
      relatedRoutes: ['news', 'calendar']
    },
    'calendar': {
      title: 'Calendar',
      category: 'news',
      summary: 'The school calendar shows key dates, training days, public events, performances, and parents’ evenings throughout the academic year.',
      officialUrl: OFFICIAL + '/news-and-events/calendar/',
      keyPoints: [
        'Key dates for the academic year',
        'Parents’ evenings and reports',
        'Performances, showcases, and trips',
        'Training days and term boundaries'
      ],
      relatedRoutes: ['term-dates-2025-2026', 'term-dates-2026-2027', 'term-dates-2027-2028', 'news']
    },
    'term-dates-2025-2026': {
      title: 'Term Dates 2025-2026',
      category: 'news',
      summary: 'Term dates, half-term breaks, training days, and holiday periods for the 2025-2026 academic year. The current published source of truth is the school website.',
      officialUrl: OFFICIAL + '/news-and-events/term-dates/',
      keyPoints: [
        'Autumn, Spring, and Summer term dates',
        'Half-term and holiday breaks',
        'Training (INSET) days',
        'Always confirm with the official school calendar'
      ],
      relatedRoutes: ['term-dates-2026-2027', 'term-dates-2027-2028', 'calendar']
    },
    'term-dates-2026-2027': {
      title: 'Term Dates 2026-2027',
      category: 'news',
      summary: 'Term dates, half-term breaks, training days, and holiday periods for the 2026-2027 academic year. The current published source of truth is the school website.',
      officialUrl: OFFICIAL + '/news-and-events/term-dates/',
      keyPoints: [
        'Autumn, Spring, and Summer term dates',
        'Half-term and holiday breaks',
        'Training (INSET) days',
        'Always confirm with the official school calendar'
      ],
      relatedRoutes: ['term-dates-2025-2026', 'term-dates-2027-2028', 'calendar']
    },
    'term-dates-2027-2028': {
      title: 'Term Dates 2027-2028',
      category: 'news',
      summary: 'Term dates, half-term breaks, training days, and holiday periods for the 2027-2028 academic year. The current published source of truth is the school website.',
      officialUrl: OFFICIAL + '/news-and-events/term-dates/',
      keyPoints: [
        'Autumn, Spring, and Summer term dates',
        'Half-term and holiday breaks',
        'Training (INSET) days',
        'Always confirm with the official school calendar'
      ],
      relatedRoutes: ['term-dates-2025-2026', 'term-dates-2026-2027', 'calendar']
    },

    /* ============ NSC LIFE ============ */
    'absence': {
      title: 'Reporting Absence',
      category: 'nsc-life',
      summary: 'How to report a student absence. The school operates clear absence reporting procedures to keep students safe and attendance accurate.',
      officialUrl: OFFICIAL + '/nsc-life/absence/',
      keyPoints: [
        'Contact the Attendance Officer: Nicky Tabb',
        'Report via the parent portal (MCAS) or by phone',
        'Daily contact expected for any absence',
        'Medical evidence may be requested for extended absence'
      ],
      relatedRoutes: ['attendance', 'communication', 'contact']
    },
    'attendance': {
      title: 'Attendance',
      category: 'nsc-life',
      summary: 'Information on attendance expectations, monitoring, and how attendance data is used to support students.',
      officialUrl: OFFICIAL + '/nsc-life/attendance/',
      keyPoints: [
        'High expectations for attendance',
        'Weekly and termly monitoring',
        'Attendance Officer available for support',
        'Refer to the Attendance Policy for full details'
      ],
      relatedRoutes: ['absence', 'policies', 'safeguarding']
    },
    'careers': {
      title: 'Careers (CEIAG)',
      category: 'nsc-life',
      summary: 'Careers Education, Information, Advice, and Guidance (CEIAG) at Northstowe. A planned programme supports students from Year 7 through to post-16 choices.',
      officialUrl: OFFICIAL + '/nsc-life/careers/',
      keyPoints: [
        'Careers and Marketing Coordinator: Mrs Hannah Grainger',
        'Careers programme from Year 7 to Year 11',
        'Encounters with employers, colleges, and universities',
        'Personalised guidance at key transition points'
      ],
      relatedRoutes: ['curriculum', 'sixth-form', 'options', 'parents-carers']
    },
    'catering': {
      title: 'Catering',
      category: 'nsc-life',
      summary: 'School catering, including daily menu, allergen information, and how the school supports free school meals.',
      officialUrl: OFFICIAL + '/nsc-life/catering/',
      keyPoints: [
        'Daily food offer on site',
        'Allergen and dietary information available',
        'Free school meals application support',
        'Cashless catering via the parent portal'
      ],
      relatedRoutes: ['free-school-meals', 'parent-portal', 'school-day']
    },
    'achievement': {
      title: 'Achievement',
      category: 'nsc-life',
      summary: 'Celebrating student achievement across the school, including academic, pastoral, and house achievements.',
      officialUrl: OFFICIAL + '/nsc-life/achievement/',
      keyPoints: [
        'Achievement points awarded house-wide',
        'Termly celebration events',
        'Recognition for effort, progress, and community contribution',
        'Shared in newsletters and the school calendar'
      ],
      relatedRoutes: ['houses', 'rewards', 'news']
    },
    'eal': {
      title: 'EAL',
      category: 'nsc-life',
      summary: 'English as an Additional Language (EAL) support for students who speak additional languages.',
      officialUrl: OFFICIAL + '/nsc-life/eal/',
      keyPoints: [
        'Identification and assessment of EAL need',
        'In-class support and small-group withdrawal where appropriate',
        'Partnership with parents and carers',
        'EAL resources shared via class teams'
      ],
      relatedRoutes: ['send', 'supporting-learning', 'interventions']
    },
    'wellbeing': {
      title: 'Wellbeing',
      category: 'nsc-life',
      summary: 'Wellbeing support for students, including the school counsellor, pastoral team, and external resources.',
      officialUrl: OFFICIAL + '/nsc-life/well-being/',
      keyPoints: [
        'School Counsellor: Mrs Emily Moore',
        'Pastoral team and Heads of Year',
        'Mental health and wellbeing resources',
        'See the “Feeling worried or anxious?” page on the official site'
      ],
      relatedRoutes: ['safeguarding', 'pastoral', 'parents-carers']
    },
    'feeling-worried': {
      title: 'Feeling Worried or Anxious?',
      category: 'nsc-life',
      summary: 'A safe and supportive starting point for students who are feeling worried or anxious, signposting to pastoral and external help.',
      officialUrl: OFFICIAL + '/nsc-life/well-being/feeling-worried-or-anxious/',
      keyPoints: [
        'Talk to a trusted adult at school',
        'Speak with your Head of Year or tutor',
        'External mental health services signposted on the official site',
        'Confidential support is available'
      ],
      relatedRoutes: ['wellbeing', 'safeguarding', 'pastoral']
    },
    'houses': {
      title: 'Houses',
      category: 'nsc-life',
      summary: 'Northstowe operates three houses named after inspirational British figures: Attenborough, Dyson, and Glennie.',
      officialUrl: OFFICIAL + '/nsc-life/houses/',
      keyPoints: [
        'Attenborough (green) — Sir David Attenborough',
        'Dyson (red) — Sir James Dyson',
        'Glennie (orange) — Dame Evelyn Glennie',
        'Inter-house competitions across sport, culture, and achievement'
      ],
      relatedRoutes: ['achievement', 'rewards', 'pastoral']
    },
    'library': {
      title: 'Library',
      category: 'nsc-life',
      summary: 'The Northstowe Library, managed by our Librarian, supports reading for pleasure and curriculum research across the school.',
      officialUrl: EXTERNAL_LINKS.oliverLibrary,
      keyPoints: [
        'Librarian: Mrs Harriet Wright',
        'Oliver Library platform for searching the catalogue',
        'Reading lists and curriculum resources',
        'Open during school hours and select after-school sessions'
      ],
      relatedRoutes: ['curriculum', 'fluency', 'subjects']
    },
    'pastoral': {
      title: 'Pastoral',
      category: 'nsc-life',
      summary: 'Pastoral care at Northstowe is built around Heads of Year, tutors, and the wider pastoral team.',
      officialUrl: OFFICIAL + '/nsc-life/pastoral/',
      keyPoints: [
        'Head of Year and tutor for every year group',
        'Pastoral support plans for identified students',
        'Close working with the safeguarding and SEND teams',
        'Regular contact with parents and carers'
      ],
      relatedRoutes: ['wellbeing', 'safeguarding', 'send', 'houses']
    },
    'safeguarding': {
      title: 'Safeguarding',
      category: 'nsc-life',
      summary: 'Safeguarding is the responsibility of every adult in our school. Concerns about a child should be reported to the Designated Safeguarding Lead without delay.',
      officialUrl: OFFICIAL + '/nsc-life/safeguarding/',
      keyPoints: [
        'Designated Safeguarding Lead: Claire Mills (Principal)',
        'Deputy DSL: Mrs Kelly Papworth',
        'Safer recruitment across the Trust',
        'Annual safeguarding training for all staff'
      ],
      relatedRoutes: ['policies', 'wellbeing', 'contact', 'pastoral']
    },
    'rewards': {
      title: 'Rewards',
      category: 'nsc-life',
      summary: 'Our rewards system recognises effort, achievement, and contribution to the school community.',
      officialUrl: OFFICIAL + '/nsc-life/rewards/',
      keyPoints: [
        'Achievement points awarded in lessons and around school',
        'Termly celebration events',
        'House competitions and inter-form events',
        'Recognition shared with parents and carers'
      ],
      relatedRoutes: ['houses', 'achievement', 'pastoral']
    },
    'school-day': {
      title: 'The School Day',
      category: 'nsc-life',
      summary: 'Structure of the school day, including lesson times, tutor time, breaks, and lunch.',
      officialUrl: OFFICIAL + '/nsc-life/school-day/',
      keyPoints: [
        'Tutor time and assembly',
        'Five-period day with breaks and lunch',
        'Extra-curricular programme after school',
        'Site open from 8:00am, register by 8:45am'
      ],
      relatedRoutes: ['timetable', 'catering', 'enrichment']
    },
    'send': {
      title: 'SEND',
      category: 'nsc-life',
      summary: 'Special Educational Needs and Disabilities (SEND) provision at Northstowe. We work in partnership with parents, carers, and external agencies.',
      officialUrl: OFFICIAL + '/nsc-life/send/',
      keyPoints: [
        'Identification of need and graduated approach',
        'In-class support and small-group interventions',
        'Working with external specialists and the Local Authority',
        'EHCP provision where applicable'
      ],
      relatedRoutes: ['safeguarding', 'pastoral', 'interventions', 'supporting-learning']
    },
    'travel': {
      title: 'Travel',
      category: 'nsc-life',
      summary: 'Information on travelling to school, including public transport, cycling, and parking in Northstowe.',
      officialUrl: OFFICIAL + '/nsc-life/travel/',
      keyPoints: [
        'Cycling and walking routes to school',
        'Local bus services to Northstowe',
        'Cycle parking and storage on site',
        'Refer to local authority for school transport eligibility'
      ],
      relatedRoutes: ['contact', 'term-dates-2025-2026']
    },
    'uniform': {
      title: 'Uniform',
      category: 'nsc-life',
      summary: 'School uniform expectations, including approved suppliers, daily wear, and PE kit.',
      officialUrl: OFFICIAL + '/nsc-life/uniform/',
      keyPoints: [
        'Uniform expectations for all year groups',
        'Approved supplier information',
        'PE kit requirements',
        'Support available for families in need of uniform'
      ],
      relatedRoutes: ['school-day', 'parents-carers', 'pupil-premium']
    },
    'timetable': {
      title: 'Timetable',
      category: 'nsc-life',
      summary: 'Daily and weekly timetables for students, parents, and staff.',
      officialUrl: OFFICIAL + '/nsc-life/timetable/',
      keyPoints: [
        'Published at the start of each academic year',
        'Lesson and tutor time structure',
        'Extra-curricular timetable updated termly',
        'Changes communicated via the parent portal'
      ],
      relatedRoutes: ['school-day', 'calendar', 'enrichment']
    },
    'hire-spaces': {
      title: 'Hire Our Spaces',
      category: 'nsc-life',
      summary: 'Information for community groups and organisations interested in hiring Northstowe facilities.',
      officialUrl: OFFICIAL + '/hire-our-spaces/',
      keyPoints: [
        'Sports hall, studios, and meeting rooms available',
        'Hiring enquiries via the Facilities team',
        'Community use prioritised outside school hours',
        'Full terms and hire rates on the official page'
      ],
      relatedRoutes: ['contact', 'about-us']
    },
    'bromcom-mcas': {
      title: 'Bromcom & MCAS',
      category: 'nsc-life',
      summary: 'Northstowe uses Bromcom and MyChildAtSchool (MCAS) as the parent portal for reporting, attendance, and communication.',
      officialUrl: OFFICIAL + '/nsc-life/bromcom-mcas/',
      keyPoints: [
        'MyChildAtSchool (MCAS) parent portal',
        'Live attendance and achievement data',
        'Reporting and consent forms',
        'Login support via the school office'
      ],
      relatedRoutes: ['parent-portal', 'communication', 'attendance']
    },
    'parent-portal': {
      title: 'Parent Portal (MCAS)',
      category: 'nsc-life',
      summary: 'The MCAS (MyChildAtSchool) parent portal provides access to attendance, reports, and school communication.',
      officialUrl: EXTERNAL_LINKS.parentPortal,
      keyPoints: [
        'Secure online portal for parents and carers',
        'Live attendance, achievement, and reports',
        'Used for consent forms and communication',
        'External system — links open on the official site'
      ],
      relatedRoutes: ['bromcom-mcas', 'communication', 'attendance']
    },
    'christmas-showcase': {
      title: 'Christmas Showcase',
      category: 'nsc-life',
      summary: 'The annual Christmas Showcase is a highlight of the school calendar, featuring performances from across the performing arts faculty.',
      officialUrl: OFFICIAL + '/christmas-showcase/',
      keyPoints: [
        'Annual whole-school production',
        'Performances from music, drama, and dance',
        'Tickets and timing released in the lead-up to the event',
        'See the calendar for the latest dates'
      ],
      relatedRoutes: ['calendar', 'enrichment', 'news']
    },
    'glossary': {
      title: 'Glossary',
      category: 'nsc-life',
      summary: 'A glossary of commonly used school terms, acronyms, and Trust vocabulary used at Northstowe.',
      officialUrl: OFFICIAL + '/glossary/',
      keyPoints: [
        'Definitions for school and Trust terminology',
        'Useful for new parents and carers',
        'Cross-references policies and key pages',
        'Updated by the school office'
      ],
      relatedRoutes: ['policies', 'about-us', 'communication']
    },

    /* ============ PARENTS & CARERS ============ */
    'admissions': {
      title: 'Admissions',
      category: 'parents',
      summary: 'Admissions information for Northstowe Secondary College. Apply via Cambridgeshire County Council, and attend our Open Evening to find out more.',
      officialUrl: OFFICIAL + '/admissions/',
      keyPoints: [
        'Apply via Cambridgeshire County Council admissions',
        'Open Evening for prospective Year 6 families',
        'Admissions criteria published on the official site',
        'In-year admissions via the school office'
      ],
      relatedRoutes: ['open-evening', 'transition', 'contact', 'tour']
    },
    'open-evening': {
      title: 'Open Evening',
      category: 'parents',
      summary: 'Our Open Evening is the main opportunity for prospective Year 6 students and their families to visit the school.',
      officialUrl: OFFICIAL + '/parents-and-carers/open-evening/',
      keyPoints: [
        'Annual open evening in the autumn term',
        'Headteacher talks and student-led tours',
        'Subject showcases across the curriculum',
        'Sign-up details on the official site'
      ],
      relatedRoutes: ['admissions', 'tour', 'transition']
    },
    'tour': {
      title: 'Virtual Tour',
      category: 'parents',
      summary: 'A virtual tour of the Northstowe site and facilities, including the main building, sports facilities, and sixth-form spaces.',
      officialUrl: OFFICIAL + '/virtual-tour/',
      keyPoints: [
        'A guided tour of the campus',
        'Introduces key facilities and learning spaces',
        'Useful for prospective families',
        'See the official site for the most current tour'
      ],
      relatedRoutes: ['admissions', 'open-evening', 'campus-build']
    },
    'parents-carers': {
      title: 'Parents & Carers',
      category: 'parents',
      summary: 'A central hub of information for parents and carers, including communication, the parent portal, and key support pages.',
      officialUrl: OFFICIAL + '/parents-and-carers/',
      keyPoints: [
        'Communication via MCAS and the school newsletter',
        'Parent Portal for live data',
        'Open Evening and parents forum',
        'Admissions, transition, and ongoing support'
      ],
      relatedRoutes: ['admissions', 'communication', 'parent-portal', 'open-evening']
    },
    'free-school-meals': {
      title: 'Free School Meals',
      category: 'parents',
      summary: 'Information on Free School Meals eligibility, application, and how the school supports families.',
      officialUrl: OFFICIAL + '/parents-and-carers/free-school-meals/',
      keyPoints: [
        'Apply via Cambridgeshire County Council',
        'Pupil Premium funding follows eligible students',
        'Confidential support from the school office',
        'Catering and uniform support available'
      ],
      relatedRoutes: ['pupil-premium', 'catering', 'uniform']
    },
    'closure-notifications': {
      title: 'Closure Notifications',
      category: 'parents',
      summary: 'How we communicate school closures, including severe weather, and where to find live updates.',
      officialUrl: OFFICIAL + '/parents-and-carers/closure-notifications/',
      keyPoints: [
        'Closure decisions communicated early',
        'Updates via parent portal and official site',
        'Severe-weather procedures in place',
        'Emergency contact via the school office'
      ],
      relatedRoutes: ['communication', 'term-dates-2025-2026', 'contact']
    },
    'communication': {
      title: 'Communication',
      category: 'parents',
      summary: 'How the school communicates with parents and carers, including the parent portal, newsletters, and email.',
      officialUrl: OFFICIAL + '/parents-and-carers/communication/',
      keyPoints: [
        'Weekly newsletter',
        'MCAS messaging and reports',
        'Email contact with staff',
        'Termly parents’ evenings'
      ],
      relatedRoutes: ['parent-portal', 'news', 'parents-forum']
    },
    'online-safety': {
      title: 'Online Safety',
      category: 'parents',
      summary: 'Online safety guidance for parents and carers, including how to support children at home and report concerns.',
      officialUrl: OFFICIAL + '/parents-and-carers/online-safety/',
      keyPoints: [
        'Guidance on social media and screen time',
        'Reporting routes for online safety concerns',
        'Curriculum coverage in PSHE and computing',
        'See the safeguarding page for urgent contact'
      ],
      relatedRoutes: ['safeguarding', 'remote-learning', 'supporting-learning']
    },
    'parents-forum': {
      title: 'Parents Forum',
      category: 'parents',
      summary: 'The Parents Forum is a regular opportunity for parents and carers to engage with school leadership.',
      officialUrl: OFFICIAL + '/parents-and-carers/parents-forum/',
      keyPoints: [
        'Termly meetings with the Principal',
        'Open agenda for parent voice',
        'Minutes shared after each meeting',
        'Representatives from each year group welcomed'
      ],
      relatedRoutes: ['parents-carers', 'communication', 'governance']
    },
    'pupil-premium': {
      title: 'Pupil Premium',
      category: 'parents',
      summary: 'How Pupil Premium funding is used at Northstowe to support eligible students.',
      officialUrl: OFFICIAL + '/parents-and-carers/pupil-premium/',
      keyPoints: [
        'Funding used to close gaps and widen opportunities',
        'Strategy published on the official site',
        'Eligibility via Free School Meals',
        'Reviewed by Governors annually'
      ],
      relatedRoutes: ['free-school-meals', 'governance', 'interventions']
    },
    'supporting-learning': {
      title: 'Supporting Learning at Home',
      category: 'parents',
      summary: 'Practical guidance for parents and carers on supporting their child’s learning at home.',
      officialUrl: OFFICIAL + '/parents-and-carers/supporting-learning/',
      keyPoints: [
        'Reading and revision routines',
        'Organisation and wellbeing',
        'Working with tutors and Heads of Year',
        'Use the parent portal to track progress'
      ],
      relatedRoutes: ['homework', 'remote-learning', 'communication']
    },
    'transition': {
      title: 'Transition',
      category: 'parents',
      summary: 'The transition from primary to secondary school, including induction days, visits, and ongoing support.',
      officialUrl: OFFICIAL + '/parents-and-carers/transition/',
      keyPoints: [
        'Year 6 to Year 7 transition programme',
        'Induction days and summer school',
        'Primary visits and tutor contact',
        'Ongoing pastoral support in Year 7'
      ],
      relatedRoutes: ['admissions', 'pastoral', 'open-evening']
    },

    /* ============ CONTACT ============ */
    'contact': {
      title: 'Contact Us',
      category: 'contact',
      summary: 'Get in touch with Northstowe Secondary College by phone, email, post, or in person.',
      officialUrl: OFFICIAL + '/contact/',
      keyPoints: [
        'Phone: 01223 343800',
        'Email: office@northstowesc.org',
        'Address: Stirling Road, Northstowe, CB24 1DJ',
        'Office hours during term time'
      ],
      relatedRoutes: ['about-us', 'our-staff', 'safeguarding']
    },

    /* ============ OTHER ============ */
    'welcome': {
      title: 'Welcome Message',
      category: 'other',
      summary: 'Welcome to Northstowe Secondary College, part of the wider Northstowe Learning Community and Meridian Trust. This is an exciting time for our students moving schools and we want to ensure that the transfer into the College is both a smooth and stimulating experience for every individual.',
      officialUrl: OFFICIAL + '/',
      keyPoints: [
        'Part of the Northstowe Learning Community and Meridian Trust',
        'A smooth and stimulating transition for every student',
        'Tailored approach where staff know every student',
        'High expectations, strong pastoral care'
      ],
      relatedRoutes: ['about-us', 'vision-values', 'curriculum', 'admissions']
    },
    'privacy-policy': {
      title: 'Privacy Policy',
      category: 'other',
      summary: 'How Northstowe Secondary College and Cambridge Meridian Academies Trust collect, store, and use personal data.',
      officialUrl: OFFICIAL + '/policies/',
      keyPoints: [
        'Data Protection Officer details on the official site',
        'Trust-wide data protection policies',
        'CCTV, biometric, and parental consent processes',
        'Subject access requests via the school office'
      ],
      relatedRoutes: ['policies', 'governance', 'contact']
    },
    'sitemap': {
      title: 'Sitemap',
      category: 'other',
      summary: 'A local sitemap of every page rebuilt from the official Northstowe Secondary College website, with official source links.',
      officialUrl: SITEMAP,
      keyPoints: [
        'Every local page rebuilt from the official sitemap',
        'Each page links back to its official source',
        'Grouped by About, Learning, News, NSC Life, Parents',
        'For the most current pages, see northstowesc.org'
      ],
      relatedRoutes: ['home', 'about-us', 'curriculum', 'news']
    }
  };

  /* ---------- News list ---------- */
  const NEWS = [
    { date: '15 May 2026', title: 'College Newsletter — Mid May Edition', route: 'newsletter-15-may-2026' },
    { date: '8 May 2026', title: 'Weekly Update & Student Achievements', route: 'newsletter-8-may-2026' },
    { date: '1 May 2026', title: 'Start of Month Newsletter', route: 'newsletter-1-may-2026' },
    { date: '21 Nov 2025', title: 'Newsletter — 21 Nov 2025', route: 'newsletter-21-nov-25' },
    { date: '14 Nov 2025', title: 'Newsletter — 14 Nov 2025', route: 'newsletter-14-nov-25' },
    { date: '7 Nov 2025', title: 'Newsletter — 7 Nov 2025', route: 'newsletter-7-nov-25' }
  ];

  /* ---------- Helpers ---------- */
  function getPage(key) { return PAGES[key] || null; }
  function getRouteHref(key) {
    if (key === 'home') return 'index.html';
    return 'pages/' + key + '.html';
  }
  function getRelated(key) {
    const page = PAGES[key];
    if (!page || !page.relatedRoutes) return [];
    return page.relatedRoutes.map(function (r) {
      return { key: r, page: PAGES[r] };
    }).filter(function (x) { return x.page; });
  }
  function getAllPages() { return Object.keys(PAGES).map(function (k) { return { key: k, page: PAGES[k] }; }); }
  function getPagesByCategory(cat) {
    return Object.keys(PAGES)
      .filter(function (k) { return PAGES[k].category === cat; })
      .map(function (k) { return { key: k, page: PAGES[k] }; });
  }

  return {
    CONTACT: CONTACT,
    EXTERNAL_LINKS: EXTERNAL_LINKS,
    NAV: NAV,
    FOOTER: FOOTER,
    PAGES: PAGES,
    NEWS: NEWS,
    getPage: getPage,
    getRouteHref: getRouteHref,
    getRelated: getRelated,
    getAllPages: getAllPages,
    getPagesByCategory: getPagesByCategory,
    OFFICIAL: OFFICIAL
  };
})();

if (typeof window !== 'undefined') {
  window.NSC_CONTENT = NSC_CONTENT;
}
