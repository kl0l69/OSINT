import { Command } from '../types';

// A comprehensive and categorized list of Linux commands for OSINT, security, and general use.
export const linuxCommands: Command[] = [
  // --- File & Directory Management ---
  {
    name: 'ls',
    description: 'عرض محتويات المجلدات والملفات.',
    usage: 'ls [options] [path]',
    example: 'ls -lath',
    category: 'File & Directory Management'
  },
  {
    name: 'cd',
    description: 'الانتقال بين المجلدات.',
    usage: 'cd [directory]',
    example: 'cd /var/www',
    category: 'File & Directory Management'
  },
  {
    name: 'pwd',
    description: 'عرض مسار العمل الحالي.',
    usage: 'pwd',
    example: 'pwd',
    category: 'File & Directory Management'
  },
  {
    name: 'mkdir',
    description: 'إنشاء مجلد جديد.',
    usage: 'mkdir [options] [directory_name]',
    example: 'mkdir -p reports/2024',
    category: 'File & Directory Management'
  },
  {
    name: 'rmdir',
    description: 'حذف مجلد فارغ.',
    usage: 'rmdir [directory_name]',
    example: 'rmdir old_project',
    category: 'File & Directory Management'
  },
  {
    name: 'cp',
    description: 'نسخ الملفات والمجلدات.',
    usage: 'cp [options] [source] [destination]',
    example: 'cp -r ./source_dir /backup/',
    category: 'File & Directory Management'
  },
  {
    name: 'mv',
    description: 'نقل أو إعادة تسمية الملفات والمجلدات.',
    usage: 'mv [source] [destination]',
    example: 'mv report.txt report_final.txt',
    category: 'File & Directory Management'
  },
  {
    name: 'rm',
    description: 'حذف الملفات أو المجلدات.',
    usage: 'rm [options] [file/directory]',
    example: 'rm -rf ./temp_files',
    category: 'File & Directory Management'
  },
  {
    name: 'touch',
    description: 'إنشاء ملف فارغ أو تحديث تاريخه.',
    usage: 'touch [file_name]',
    example: 'touch notes.txt',
    category: 'File & Directory Management'
  },
  {
    name: 'cat',
    description: 'عرض محتوى ملف على الشاشة.',
    usage: 'cat [file]',
    example: 'cat /etc/passwd',
    category: 'File & Directory Management'
  },
  {
    name: 'less',
    description: 'عرض محتوى ملف صفحة بصفحة.',
    usage: 'less [file]',
    example: 'less /var/log/syslog',
    category: 'File & Directory Management'
  },
  {
    name: 'head',
    description: 'عرض أول سطور من ملف.',
    usage: 'head -n [number] [file]',
    example: 'head -n 20 access.log',
    category: 'File & Directory Management'
  },
  {
    name: 'tail',
    description: 'عرض آخر سطور من ملف، ومراقبة التحديثات.',
    usage: 'tail -n [number] [file]',
    example: 'tail -f /var/log/auth.log',
    category: 'File & Directory Management'
  },
  {
    name: 'find',
    description: 'البحث عن ملفات داخل النظام بناءً على معايير مختلفة.',
    usage: 'find [path] -name [pattern]',
    example: 'find . -type f -name "*.pdf"',
    category: 'File & Directory Management'
  },
  {
    name: 'file',
    description: 'معرفة نوع الملف.',
    usage: 'file [file_name]',
    example: 'file unknown_document',
    category: 'File & Directory Management'
  },
  // --- Text Processing ---
  {
    name: 'grep',
    description: 'البحث عن نص أو نمط معين داخل ملف.',
    usage: 'grep [options] [pattern] [file]',
    example: 'grep -ri "password" /etc/',
    category: 'Text Processing'
  },
  {
    name: 'sed',
    description: 'أداة لتعديل النصوص أثناء مرورها (stream editor).',
    usage: 'sed \'s/old/new/g\' [file]',
    example: 'sed \'s/127.0.0.1/localhost/g\' hosts',
    category: 'Text Processing'
  },
  {
    name: 'awk',
    description: 'أداة قوية لمعالجة النصوص وتحليل الأعمدة.',
    usage: 'awk \'{print $1}\' [file]',
    example: 'cat /etc/passwd | awk -F: \'{print $1}\'',
    category: 'Text Processing'
  },
  {
    name: 'sort',
    description: 'ترتيب أسطر الملف.',
    usage: 'sort [options] [file]',
    example: 'sort -u usernames.txt',
    category: 'Text Processing'
  },
  {
    name: 'uniq',
    description: 'إزالة الأسطر المكررة المتتالية.',
    usage: 'uniq [options] [file]',
    example: 'sort domains.txt | uniq -c',
    category: 'Text Processing'
  },
  {
    name: 'wc',
    description: 'عد الأسطر والكلمات والحروف في ملف.',
    usage: 'wc [options] [file]',
    example: 'wc -l users.list',
    category: 'Text Processing'
  },
  {
    name: 'cut',
    description: 'اقتطاع أجزاء أو أعمدة من الأسطر.',
    usage: 'cut -d [delimiter] -f [field_number]',
    example: 'cat data.csv | cut -d, -f2',
    category: 'Text Processing'
  },
  {
    name: 'xargs',
    description: 'تمرير مخرجات أمر كمدخلات لأمر آخر.',
    usage: '[command] | xargs [another_command]',
    example: 'cat urls.txt | xargs -n 1 wget',
    category: 'Text Processing'
  },
  // --- Networking ---
  {
    name: 'ping',
    description: 'اختبار الاتصال بمضيف على الشبكة.',
    usage: 'ping [hostname/IP]',
    example: 'ping 8.8.8.8',
    category: 'Networking'
  },
  {
    name: 'ifconfig',
    description: 'عرض أو تعديل إعدادات واجهات الشبكة (قديم).',
    usage: 'ifconfig',
    example: 'ifconfig eth0',
    category: 'Networking'
  },
  {
    name: 'ip',
    description: 'عرض أو تعديل إعدادات الشبكة والتوجيه (حديث).',
    usage: 'ip [object] [command]',
    example: 'ip addr show',
    category: 'Networking'
  },
  {
    name: 'netstat',
    description: 'عرض الاتصالات الشبكية والمنافذ المفتوحة (قديم).',
    usage: 'netstat -tuln',
    example: 'netstat -anp',
    category: 'Networking'
  },
  {
    name: 'ss',
    description: 'عرض اتصالات النظام (sockets) بشكل أسرع (بديل netstat).',
    usage: 'ss -tuln',
    example: 'ss -t -a',
    category: 'Networking'
  },
  {
    name: 'curl',
    description: 'جلب بيانات من سيرفر باستخدام بروتوكولات مختلفة (HTTP, FTP, etc.).',
    usage: 'curl [options] [URL]',
    example: 'curl -s -L https://api.github.com/users/kl0l69',
    category: 'Networking'
  },
  {
    name: 'wget',
    description: 'تحميل الملفات من الإنترنت.',
    usage: 'wget [URL]',
    example: 'wget https://example.com/file.zip',
    category: 'Networking'
  },
  // --- OSINT & Security ---
  {
    name: 'whois',
    description: 'للحصول على معلومات تسجيل النطاقات (domains) وعناوين IP.',
    usage: 'whois [domain]',
    example: 'whois example.com',
    category: 'OSINT & Security'
  },
  {
    name: 'dig',
    description: 'للاستعلام عن سجلات DNS الخاصة بنطاق معين.',
    usage: 'dig [domain] [record_type]',
    example: 'dig example.com MX',
    category: 'OSINT & Security'
  },
  {
    name: 'nmap',
    description: 'أداة قوية لفحص الشبكات واكتشاف الأجهزة والمنافذ المفتوحة.',
    usage: 'nmap [Scan Type] [Options] {target}',
    example: 'nmap -A -T4 scanme.nmap.org',
    category: 'OSINT & Security'
  },
  {
    name: 'theHarvester',
    description: 'لجمع الإيميلات، النطاقات الفرعية، الموظفين، والمنافذ المفتوحة.',
    usage: 'theHarvester -d [domain] -b [source]',
    example: 'theHarvester -d example.com -b google',
    category: 'OSINT & Security'
  },
  {
    name: 'metagoofil',
    description: 'لاستخراج البيانات الوصفية (metadata) من المستندات العامة.',
    usage: 'metagoofil -d [domain] -t [filetype]',
    example: 'metagoofil -d example.com -t pdf',
    category: 'OSINT & Security'
  },
  {
    name: 'exiftool',
    description: 'لقراءة وكتابة البيانات الوصفية في الملفات، خاصة الصور.',
    usage: 'exiftool [file]',
    example: 'exiftool image.jpg | grep GPS',
    category: 'OSINT & Security'
  },
  {
    name: 'recon-ng',
    description: 'إطار عمل قوي وشامل للاستطلاع وجمع المعلومات.',
    usage: 'recon-ng',
    example: '> recon-ng',
    category: 'OSINT & Security'
  },
  {
    name: 'maltego',
    description: 'أداة تحليل بصري للروابط، تقوم بتحويل البيانات إلى رسوم بيانية.',
    usage: 'maltego (GUI Application)',
    example: 'يتم استخدامه عبر واجهة رسومية.',
    category: 'OSINT & Security'
  },
  {
    name: 'tesseract',
    description: 'أداة OCR للتعرف على النصوص من الصور.',
    usage: 'tesseract [image_name] [output_file]',
    example: 'tesseract screenshot.png out.txt',
    category: 'OSINT & Security'
  },
  // --- System Management ---
  {
    name: 'ps',
    description: 'عرض العمليات (processes) الجارية.',
    usage: 'ps [options]',
    example: 'ps aux | grep nginx',
    category: 'System Management'
  },
  {
    name: 'kill',
    description: 'إنهاء عملية عبر رقمها (PID).',
    usage: 'kill [PID]',
    example: 'kill 12345',
    category: 'System Management'
  },
  {
    name: 'top',
    description: 'عرض العمليات الجارية واستهلاكها للموارد بشكل تفاعلي.',
    usage: 'top',
    example: 'top',
    category: 'System Management'
  },
  {
    name: 'history',
    description: 'طباعة كافة الأوامر التي تم تنفيذها.',
    usage: 'history',
    example: 'history | grep ssh',
    category: 'System Management'
  },
  {
    name: 'clear',
    description: 'مسح الشاشة.',
    usage: 'clear',
    example: 'clear',
    category: 'System Management'
  },
  {
    name: 'date',
    description: 'عرض التاريخ والوقت.',
    usage: 'date',
    example: 'date',
    category: 'System Management',
  },
  {
    name: 'cal',
    description: 'عرض التقويم.',
    usage: 'cal [options]',
    example: 'cal 2024',
    category: 'System Management',
  },
  // --- User & Permission Management ---
  {
    name: 'whoami',
    description: 'طباعة اسم المستخدم الحالي.',
    usage: 'whoami',
    example: 'whoami',
    category: 'User & Permission Management'
  },
  {
    name: 'who',
    description: 'عرض المستخدمين المتصلين.',
    usage: 'who',
    example: 'who -a',
    category: 'User & Permission Management',
  },
  {
    name: 'chmod',
    description: 'تعديل الصلاحيات على الملفات والمجلدات.',
    usage: 'chmod [permissions] [file]',
    example: 'chmod +x script.sh',
    category: 'User & Permission Management'
  },
  {
    name: 'chown',
    description: 'تغيير مالك الملف أو المجلد.',
    usage: 'chown [user:group] [file]',
    example: 'chown www-data:www-data /var/www/html',
    category: 'User & Permission Management'
  },
  {
    name: 'useradd',
    description: 'إضافة مستخدم جديد.',
    usage: 'sudo useradd -m [username]',
    example: 'sudo useradd -m newuser',
    category: 'User & Permission Management'
  },
  {
    name: 'passwd',
    description: 'تغيير كلمة سر حساب مستخدم.',
    usage: 'sudo passwd [username]',
    example: 'sudo passwd newuser',
    category: 'User & Permission Management'
  },
  {
    name: 'su',
    description: 'التبديل بين المستخدمين.',
    usage: 'su [username]',
    example: 'su - admin',
    category: 'User & Permission Management',
  },
];