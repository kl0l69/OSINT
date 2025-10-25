import { DorkTemplate } from '../types';

export const dorkTemplates: DorkTemplate[] = [
  // --- GitHub & Development ---
  {
    platform: 'github',
    name: 'ملف شخصي و commits',
    category: 'profile',
    template: 'site:github.com "{{USERNAME}}"',
    description: 'بحث عن اسم المستخدم، بروفايل، أو مساهمات في GitHub.',
    variants: [
      'site:github.com "{{FULLNAME}}"',
      'site:github.com inurl:"{{USERNAME}}"',
      'site:github.com "{{EMAIL}}"',
      'author-date:..2024-01-01 "{{USERNAME}}"',
      'site:github.com ("{{USERNAME}}" OR "{{EMAIL}}") (filename:config OR extension:json OR extension:yml) "api_key" OR "secret"'
    ],
  },
  {
    platform: 'github',
    name: 'Issues و Pull Requests',
    category: 'comments',
    template: 'site:github.com inurl:(issues|pull) "{{USERNAME}}"',
    description: 'العثور على تفاعلات المستخدم في المشاكل وطلبات الدمج.',
    variants: [
      'site:github.com is:issue is:open author:"{{USERNAME}}"',
      'site:github.com "commented" "{{USERNAME}}"',
    ],
  },
  {
    platform: 'github-gist',
    name: 'Gists (Public Snippets)',
    category: 'files',
    template: 'site:gist.github.com "{{USERNAME}}"',
    description: 'البحث عن مقتطفات كود عامة (gists) نشرها المستخدم.',
    variants: [
      'site:gist.github.com "{{EMAIL}}"',
      'site:gist.github.com filetype:py "{{USERNAME}}"',
    ],
  },
    {
    platform: 'gitlab',
    name: 'GitLab - Repos & Snippets',
    category: 'profile',
    template: 'site:gitlab.com "{{USERNAME}}"',
    description: 'البحث عن مستودعات، مساهمات، أو مقتطفات على GitLab.',
    variants: [
      'site:gitlab.com inurl:users "{{USERNAME}}"',
      'site:gitlab.com "{{EMAIL}}"',
      'site:gitlab.com "ssh-rsa" "{{USERNAME}}"'
    ],
  },
  {
    platform: 'bitbucket',
    name: 'Bitbucket Repositories',
    category: 'profile',
    template: 'site:bitbucket.org "{{USERNAME}}" OR "{{FULLNAME}}"',
    description: 'البحث عن مستودعات ومساهمات على Bitbucket.',
    variants: ['site:bitbucket.org "{{EMAIL}}"'],
  },

  // --- Social Media ---
  {
    platform: 'facebook',
    name: 'بروفايلات ومنشورات',
    category: 'profile',
    template: 'site:facebook.com ("{{USERNAME}}" OR "{{FULLNAME}}")',
    description: 'بحث عام عن صفحات شخصية، مجموعات، أو منشورات عامة.',
    variants: [
      'site:facebook.com inurl:posts "{{USERNAME}}"',
      'site:facebook.com inurl:groups "{{FULLNAME}}"',
      'site:facebook.com "{{USERNAME}}" "commented on"',
    ],
  },
  {
    platform: 'instagram',
    name: 'منشورات و Bio',
    category: 'posts',
    template: 'site:instagram.com ("{{USERNAME}}" OR "@{{USERNAME}}")',
    description: 'البحث عن منشورات، تعليقات، أو السيرة الذاتية (Bio) في انستغرام.',
    variants: [
      'site:instagram.com inurl:/p/ "{{USERNAME}}"',
      'site:instagram.com "{{FULLNAME}}" "followers"',
    ],
  },
  {
    platform: 'tiktok',
    name: 'فيديوهات وتعليقات',
    category: 'videos',
    template: 'site:tiktok.com ("@{{USERNAME}}" OR "{{USERNAME}}")',
    description: 'البحث عن فيديوهات أو تعليقات عامة على تيك توك.',
    variants: [
      'site:tiktok.com inurl:video "{{USERNAME}}"',
      'site:tiktok.com intitle:"{{FULLNAME}}"',
    ],
  },
  {
    platform: 'twitter',
    name: 'تغريدات وردود',
    category: 'posts',
    template: 'site:twitter.com ("{{USERNAME}}" OR "@{{USERNAME}}")',
    description: 'بحث عن تغريدات، ردود، أو إشارات للمستخدم على X/Twitter.',
    variants: [
      'site:twitter.com from:"{{USERNAME}}"',
      'site:twitter.com inurl:status "{{USERNAME}}"',
      'site:twitter.com to:"{{USERNAME}}"',
      'site:twitter.com "{{FULLNAME}}" ("@{{USERNAME}}")',
    ],
  },
  {
    platform: 'youtube',
    name: 'قنوات، فيديوهات، وتعليقات',
    category: 'videos',
    template: 'site:youtube.com ("{{USERNAME}}" OR "{{FULLNAME}}")',
    description: 'البحث عن قنوات، فيديوهات، أو تعليقات مرتبطة بالمستخدم.',
    variants: [
      'site:youtube.com inurl:channel "{{USERNAME}}"',
      'site:youtube.com inurl:user "{{USERNAME}}"',
      'site:youtube.com "commented" "{{FULLNAME}}"',
    ],
  },
   {
    platform: 'vimeo',
    name: 'Vimeo - Channels & Videos',
    category: 'videos',
    template: 'site:vimeo.com "{{USERNAME}}"',
    description: 'البحث عن قنوات وفيديوهات عامة للمستخدم على Vimeo.',
    variants: [
        'site:vimeo.com inurl:channels "{{USERNAME}}"',
        'site:vimeo.com "{{FULLNAME}}"'
    ],
  },
  {
    platform: 'linkedin',
    name: 'ملفات شخصية ومقالات',
    category: 'profile',
    template: 'site:linkedin.com/in/ ("{{USERNAME}}" OR "{{FULLNAME}}")',
    description: 'البحث عن ملفات شخصية عامة على LinkedIn.',
    variants: [
      'site:linkedin.com/pub/ "{{FULLNAME}}"',
      'site:linkedin.com intitle:"{{FULLNAME}}"',
      'site:linkedin.com "{{FULLNAME}}" "experience"',
      'site:linkedin.com/in/ "{{DOMAIN}}" "Current Employee"'
    ],
  },
  {
    platform: 'reddit',
    name: 'منشورات وتعليقات',
    category: 'comments',
    template: 'site:reddit.com ("{{USERNAME}}" OR "u/{{USERNAME}}")',
    description: 'البحث عن جميع أنشطة المستخدم على Reddit.',
    variants: [
      'site:reddit.com inurl:user/{{USERNAME}}',
      'site:reddit.com intitle:"{{USERNAME}}"',
      'site:reddit.com "{{FULLNAME}}" site:reddit.com/r/*',
    ],
  },
  {
    platform: 'pinterest',
    name: 'Boards & Pins',
    category: 'image',
    template: 'site:pinterest.com "{{USERNAME}}"',
    description: 'البحث عن حسابات ولوحات على Pinterest.',
    variants: ['site:pinterest.com "{{FULLNAME}}"'],
  },
  {
    platform: 'tumblr',
    name: 'Blogs & Posts',
    category: 'posts',
    template: 'site:tumblr.com "{{USERNAME}}"',
    description: 'البحث عن مدونات ومنشورات على Tumblr.',
    variants: ['"{{FULLNAME}}" site:*.tumblr.com'],
  },

  // --- Professional & Creative ---
  {
    platform: 'stackoverflow',
    name: 'أسئلة وأجوبة',
    category: 'profile',
    template: 'site:stackoverflow.com/users/ "{{USERNAME}}"',
    description: 'البحث عن مساهمات المستخدم على Stack Overflow.',
    variants: ['site:stackoverflow.com "{{FULLNAME}}"'],
  },
  {
    platform: 'medium',
    name: 'مقالات ومنشورات',
    category: 'posts',
    template: 'site:medium.com ("@{{USERNAME}}" OR "{{FULLNAME}}")',
    description: 'العثور على مقالات كتبها أو علّق عليها المستخدم.',
    variants: ['site:medium.com inurl:"@{{USERNAME}}"'],
  },
  {
    platform: 'quora',
    name: 'أسئلة وإجابات',
    category: 'profile',
    template: 'site:quora.com/profile/ "{{USERNAME}}"',
    description: 'البحث عن بروفايلات وإجابات على Quora.',
    variants: ['site:quora.com "{{FULLNAME}}" "answered"'],
  },
  {
    platform: 'behance',
    name: 'مشاريع وبورتفوليو',
    category: 'profile',
    template: 'site:behance.net "{{USERNAME}}" OR "{{FULLNAME}}"',
    description: 'البحث عن أعمال فنية ومشاريع على Behance.',
    variants: ['site:behance.net inurl:galleries "{{FULLNAME}}"'],
  },
  {
    platform: 'dribbble',
    name: 'تصاميم و Shots',
    category: 'profile',
    template: 'site:dribbble.com "{{USERNAME}}" OR "{{FULLNAME}}"',
    description: 'البحث عن أعمال وتصاميم على Dribbble.',
    variants: ['site:dribbble.com inurl:shots "{{USERNAME}}"'],
  },
  {
    platform: 'slideshare',
    name: 'SlideShare - Presentations',
    category: 'files',
    template: 'site:slideshare.net "{{USERNAME}}" OR "{{FULLNAME}}"',
    description: 'البحث عن عروض تقديمية ومستندات عامة على SlideShare.',
    variants: [
        'site:slideshare.net/{{USERNAME}}',
        'site:slideshare.net author:"{{FULLNAME}}"'
    ],
  },

  // --- General Content & Files ---
  {
    platform: 'pastebin',
    name: 'تسريبات محتملة (Pastes)',
    category: 'files',
    template: '(site:pastebin.com OR site:justpaste.it OR site:ideone.com) ("{{USERNAME}}" OR "{{EMAIL}}")',
    description: 'البحث في مواقع pastes عن تسريبات بيانات أو معلومات حساسة.',
    variants: [
      'site:pastebin.com "password" "{{USERNAME}}"',
      'site:pastebin.com "api_key" "{{EMAIL}}"',
    ],
  },
  {
    platform: 'generic_files',
    name: 'ملفات عامة (PDF, DOC, XLS)',
    category: 'files',
    template: 'filetype:pdf OR filetype:doc OR filetype:xls ("{{USERNAME}}" OR "{{FULLNAME}}" OR "{{EMAIL}}")',
    description: 'البحث عن وثائق وسير ذاتية وتقارير عامة تذكر المستخدم.',
    variants: [
      'filetype:pdf "{{FULLNAME}}" "resume"',
      'filetype:xls "{{EMAIL}}" "contact list"',
      'site:*.gov filetype:pdf "{{FULLNAME}}"',
      'site:drive.google.com "{{USERNAME}}" OR "{{EMAIL}}"',
      'site:{{DOMAIN}} (filetype:xml inurl:sitemap OR inurl:robots.txt)'
    ],
  },
  {
    platform: 'archive.org',
    name: 'أرشيف الإنترنت (Wayback Machine)',
    category: 'general',
    template: 'site:web.archive.org intext:("{{USERNAME}}" OR "{{FULLNAME}}" OR "{{EMAIL}}")',
    description: 'البحث في النسخ المؤرشفة من المواقع عن معلومات قديمة.',
    variants: ['site:web.archive.org/web/*/*{{DOMAIN}}* "{{USERNAME}}"'],
  },
  {
    platform: 'wordpress',
    name: 'WordPress Blogs & Comments',
    category: 'posts',
    template: 'site:*.wordpress.com ("{{USERNAME}}" OR "{{FULLNAME}}")',
    description: 'البحث عن مدونات وتعليقات مرتبطة بالمستخدم على منصة ووردبريس.',
    variants: [
        'inurl:/author/{{USERNAME}}/',
        '"Comment by {{FULLNAME}}"'
    ]
  },
   {
    platform: 'cloud_storage',
    name: 'Public Cloud Storage Leaks',
    category: 'files',
    template: '(site:s3.amazonaws.com OR site:storage.googleapis.com OR site:digitaloceanspaces.com) ("{{DOMAIN}}" OR "{{USERNAME}}")',
    description: 'البحث عن ملفات مكشوفة في خدمات التخزين السحابي العامة.',
    variants: [
        'inurl:.s3.amazonaws.com "{{USERNAME}}" filetype:bak',
        'site:storage.googleapis.com intitle:"index of" "{{DOMAIN}}"'
    ],
  },
  {
    platform: 'forums',
    name: 'General Forum Search',
    category: 'comments',
    template: 'inurl:(forum|viewtopic|showthread) ("{{USERNAME}}" OR "{{FULLNAME}}")',
    description: 'البحث عن مشاركات المستخدم في المنتديات العامة.',
    variants: [
        'inurl:/memberlist.php?mode=viewprofile&u=* "{{USERNAME}}"',
        'intext:"User Profile: {{USERNAME}}"'
    ],
  },


  // --- Specialized Searches ---
   {
    platform: 'steam',
    name: 'Steam - Gaming Profile',
    category: 'gaming',
    template: 'site:steamcommunity.com/id/ "{{USERNAME}}"',
    description: 'البحث عن ملفات شخصية عامة للاعبين على منصة Steam.',
    variants: [
        'site:steamcommunity.com/groups/ "{{USERNAME}}"',
        'site:steamcommunity.com inurl:id/{{USERNAME}}'
    ],
  },
  {
    platform: 'academic',
    name: 'Google Scholar & Academic',
    category: 'academic',
    template: 'site:scholar.google.com author:"{{FULLNAME}}"',
    description: 'البحث عن أوراق بحثية ومنشورات أكاديمية.',
    variants: [
        'site:researchgate.net "{{FULLNAME}}"',
        'site:academia.edu "{{FULLNAME}}"',
        'filetype:pdf "{{FULLNAME}}" "university"'
    ],
  },
  {
    platform: 'email',
    name: 'البحث بالبريد الإلكتروني',
    category: 'email',
    template: '"{{EMAIL}}"',
    description: 'بحث شامل عن البريد الإلكتروني المحدد عبر الويب.',
    variants: [
      'intext:"{{EMAIL}}"',
      'site:*.* "{{EMAIL}}"',
      'filetype:pdf "{{EMAIL}}"',
    ],
  },
  {
    platform: 'phone',
    name: 'البحث برقم الهاتف',
    category: 'phone',
    template: '"{{PHONE}}"',
    description: 'البحث عن ذكر لرقم هاتف بصيغ مختلفة (يتطلب إدخال رقم هاتف).',
    variants: ['intext:"{{PHONE}}"', 'site:facebook.com "{{PHONE}}"'],
  },
  {
    platform: 'images',
    name: 'صور مرتبطة',
    category: 'image',
    template: 'inurl:(uploads OR media OR images) ("{{USERNAME}}" OR "{{FULLNAME}}")',
    description: 'البحث عن صور قد تكون مرتبطة بالمستخدم في مسارات رفع شائعة.',
    variants: [
      'intitle:"{{FULLNAME}}" filetype:jpg',
      'site:flickr.com "{{USERNAME}}"',
    ],
  },
  {
    platform: 'reverse_image',
    name: 'بحث عكسي بالصورة',
    category: 'image',
    template: 'https://www.google.com/searchbyimage?image_url={{IMAGE_URL}}',
    description: 'يفتح بحث جوجل العكسي. (يتطلب رابط صورة)',
    variants: [
      'https://www.bing.com/images/search?q=imgurl:{{IMAGE_URL}}',
      'https://tineye.com/search?url={{IMAGE_URL}}',
      'https://yandex.com/images/search?rpt=imageview&url={{IMAGE_URL}}',
    ],
  },
  {
    platform: 'whois_dns',
    name: 'معلومات النطاق (WHOIS)',
    category: 'domain',
    template: 'site:whois.domaintools.com ("{{FULLNAME}}" OR "{{EMAIL}}")',
    description: 'البحث في سجلات WHOIS عن أسماء أو إيميلات.',
    variants: ['site:viewdns.info "{{DOMAIN}}"'],
  },
  {
    platform: 'general',
    name: 'بحث عام في الويب',
    category: 'general',
    template: '"{{USERNAME}}" OR "{{FULLNAME}}"',
    description: 'بحث عام وشامل عبر محرك جوجل.',
    variants: [
      '"{{FULLNAME}}" "{{LOCATION}}"',
      '"{{EMAIL}}" "password"',
      'intitle:"{{USERNAME}}" "index of"',
    ],
  },
];