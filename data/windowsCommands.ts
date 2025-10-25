import { Command } from '../types';

// A categorized list of Windows commands (CMD & PowerShell) useful for OSINT and as equivalents to Linux commands.
export const windowsCommands: Command[] = [
  // --- File & Directory Management ---
  {
    name: 'dir',
    description: 'عرض محتويات المجلدات والملفات (يعادل ls).',
    usage: 'dir [path]',
    example: 'dir C:\\Users',
    category: 'File & Directory Management'
  },
  {
    name: 'cd',
    description: 'تغيير المجلد الحالي أو عرض المسار الحالي.',
    usage: 'cd [directory]',
    example: 'cd "Program Files"',
    category: 'File & Directory Management'
  },
  {
    name: 'type',
    description: 'عرض محتوى ملف نصي (يعادل cat).',
    usage: 'type [file]',
    example: 'type hosts.txt',
    category: 'File & Directory Management'
  },
  {
    name: 'copy',
    description: 'نسخ الملفات (يعادل cp).',
    usage: 'copy [source] [destination]',
    example: 'copy report.docx D:\\Backup\\',
    category: 'File & Directory Management'
  },
  {
    name: 'move',
    description: 'نقل أو إعادة تسمية الملفات (يعادل mv).',
    usage: 'move [source] [destination]',
    example: 'move old.txt new.txt',
    category: 'File & Directory Management'
  },
  {
    name: 'del',
    description: 'حذف الملفات (يعادل rm).',
    usage: 'del [file]',
    example: 'del *.tmp',
    category: 'File & Directory Management'
  },
  {
    name: 'mkdir',
    description: 'إنشاء مجلد جديد (يعادل mkdir).',
    usage: 'mkdir [directory_name]',
    example: 'mkdir MyProject',
    category: 'File & Directory Management'
  },
  {
    name: 'rmdir',
    description: 'حذف مجلد (يعادل rmdir).',
    usage: 'rmdir /s /q [directory_name]',
    example: 'rmdir /s /q OldProject',
    category: 'File & Directory Management'
  },
  {
    name: 'findstr',
    description: 'البحث عن نص داخل ملفات (يعادل grep).',
    usage: 'findstr "text" [file]',
    example: 'findstr /i "error" *.log',
    category: 'File & Directory Management'
  },
  // --- Network Information ---
  {
    name: 'ipconfig',
    description: 'عرض إعدادات الشبكة الخاصة بالجهاز (يعادل ifconfig/ip).',
    usage: 'ipconfig /all',
    example: 'ipconfig /displaydns',
    category: 'Network Information'
  },
  {
    name: 'ping',
    description: 'اختبار الاتصال بجهاز آخر على الشبكة.',
    usage: 'ping [hostname/IP]',
    example: 'ping google.com',
    category: 'Network Information'
  },
  {
    name: 'tracert',
    description: 'تتبع المسار الذي تسلكه حزم البيانات للوصول إلى وجهة معينة.',
    usage: 'tracert [hostname/IP]',
    example: 'tracert 8.8.8.8',
    category: 'Network Information'
  },
  {
    name: 'netstat',
    description: 'عرض الاتصالات الشبكية النشطة، جداول التوجيه، وإحصائيات الشبكة.',
    usage: 'netstat -an',
    example: 'netstat -ano | findstr "ESTABLISHED"',
    category: 'Network Information'
  },
  {
    name: 'nslookup',
    description: 'للاستعلام عن خوادم أسماء النطاقات (DNS).',
    usage: 'nslookup [domain]',
    example: 'nslookup example.com',
    category: 'Network Information'
  },
  // --- System & Process Management ---
  {
    name: 'systeminfo',
    description: 'عرض معلومات تفصيلية عن تكوين النظام.',
    usage: 'systeminfo',
    example: 'systeminfo | findstr /B /C:"OS Name"',
    category: 'System & Process Management'
  },
  {
    name: 'tasklist',
    description: 'عرض قائمة بالعمليات الجارية (يعادل ps).',
    usage: 'tasklist',
    example: 'tasklist /svc',
    category: 'System & Process Management'
  },
  {
    name: 'taskkill',
    description: 'إنهاء عملية عبر اسمها أو رقمها (PID) (يعادل kill).',
    usage: 'taskkill /PID [process_id] /F',
    example: 'taskkill /IM notepad.exe /F',
    category: 'System & Process Management'
  },
  {
    name: 'schtasks',
    description: 'جدولة المهام لتشغيلها في وقت محدد (يعادل cron).',
    usage: 'schtasks /create /sc daily /tn "My Task" /tr "C:\\mytask.bat"',
    example: 'schtasks /query',
    category: 'System & Process Management'
  },
  {
    name: 'cls',
    description: 'مسح الشاشة (يعادل clear).',
    usage: 'cls',
    example: 'cls',
    category: 'System & Process Management'
  },
  {
    name: 'date',
    description: 'عرض أو تعديل التاريخ.',
    usage: 'date /t',
    example: 'date',
    category: 'System & Process Management',
  },
  {
    name: 'time',
    description: 'عرض أو تعديل الوقت.',
    usage: 'time /t',
    example: 'time',
    category: 'System & Process Management',
  },
  // --- PowerShell ---
  {
    name: 'Get-ChildItem',
    description: 'الحصول على العناصر في مسار معين (بديل قوي لـ dir/ls).',
    usage: 'Get-ChildItem -Path [path] -Recurse',
    example: 'Get-ChildItem -Path C:\\ -Include *.pdf -Recurse -ErrorAction SilentlyContinue',
    category: 'PowerShell'
  },
  {
    name: 'Select-String',
    description: 'البحث عن نص أو نمط في النصوص والملفات (بديل grep).',
    usage: 'Select-String -Path [file] -Pattern "[pattern]"',
    example: 'Get-ChildItem -Path *.log | Select-String -Pattern "Error"',
    category: 'PowerShell'
  },
  {
    name: 'Invoke-WebRequest',
    description: 'إرسال طلبات HTTP وجلب المحتوى من الويب (بديل curl/wget).',
    usage: 'Invoke-WebRequest -Uri [URL]',
    example: 'Invoke-WebRequest -Uri https://api.github.com/users/kl0l69',
    category: 'PowerShell'
  },
  {
    name: 'Resolve-DnsName',
    description: 'إجراء استعلامات DNS (بديل nslookup/dig).',
    usage: 'Resolve-DnsName -Name [domain]',
    example: 'Resolve-DnsName -Name example.com -Type MX',
    category: 'PowerShell'
  },
  {
    name: 'Test-NetConnection',
    description: 'أداة شاملة لاختبار الاتصال وفحص المنافذ وتتبع المسار.',
    usage: 'Test-NetConnection [hostname] -Port [port]',
    example: 'Test-NetConnection -ComputerName example.com -Port 443',
    category: 'PowerShell'
  }
];