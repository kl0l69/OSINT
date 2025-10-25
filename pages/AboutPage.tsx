
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-secondary-800 rounded-lg shadow p-8 border border-secondary-200 dark:border-secondary-700">
      <h1 className="text-3xl font-bold mb-4 text-primary-600 dark:text-primary-400">حول ARSIENK (アルシンク)</h1>
      <div className="space-y-4 text-secondary-700 dark:text-secondary-300">
        <p>
          ARSIENK هو تطبيق ويب متقدم ومخصص لجمع المعلومات من المصادر المفتوحة (OSINT)، تم بناؤه ليكون أداة تعمل بالكامل من جانب العميل (client-only) دون الحاجة إلى خادم خلفي. يهدف المشروع إلى توفير واجهة آمنة وفعالة للمحللين والباحثين لتجميع المعلومات المتاحة للجمهور من مختلف المنصات الرقمية.
        </p>
        <h2 className="text-2xl font-semibold pt-4">الميزات الرئيسية</h2>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>توليد استعلامات ديناميكية:</strong> إنشاء Google Dorks متقدمة ومخصصة لكل منصة بناءً على اسم المستخدم أو أي معرّف آخر.</li>
          <li><strong>يعمل بالكامل في المتصفح:</strong> لا يتم إرسال أي بيانات بحث إلى خوادم خارجية، مما يضمن أقصى درجات الخصوصية والأمان.</li>
          <li><strong>مكتبة أدوات:</strong> قسم مخصص يضم أوامر لينكس شائعة الاستخدام في مجال OSINT والأمن السيبراني مع أمثلة عملية.</li>
          <li><strong>لا حدود:</strong> تصميم قابل للتوسيع يسمح بإضافة منصات وقوالب بحث جديدة بسهولة عبر ملفات JSON.</li>
        </ul>
        <h2 className="text-2xl font-semibold pt-4">إشعار قانوني وأخلاقي</h2>
        <p className="border-r-4 border-yellow-500 pr-4">
          تم تصميم هذه الأداة للأغراض التعليمية والبحثية المشروعة فقط. يقع على عاتق المستخدم النهائي مسؤولية الامتثال لجميع القوانين المعمول بها وشروط الخدمة الخاصة بالمنصات التي يتم البحث فيها. يُمنع استخدام ARSIENK في أي أنشطة تنتهك الخصوصية أو تشكل مضايقة أو تخالف القانون.
        </p>
        <h2 className="text-2xl font-semibold pt-4">التواصل مع المطور</h2>
        <p>
          تم تطوير هذا المشروع بواسطة محمد (Arsinek). إذا كان لديك أي أسئلة أو اقتراحات، يمكنك التواصل عبر القنوات التالية:
        </p>
        <div className="mt-4 p-4 bg-secondary-100 dark:bg-secondary-700 rounded-md">
            <p><strong>الهاتف / واتساب:</strong> <a href="tel:+201141345223" className="text-primary-600 dark:text-primary-400 hover:underline" dir="ltr">+201141345223</a></p>
            <p><strong>البريد الإلكتروني:</strong> <a href="mailto:ayrn194@gmail.com" className="text-primary-600 dark:text-primary-400 hover:underline">ayrn194@gmail.com</a></p>
            <p><strong>GitHub:</strong> <a href="https://github.com/kl0l69" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline">@kl0l69</a></p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
