/**
 * Legal texts for a non-profit youth organization in Azerbaijan, written to match what
 * this site actually does (forms only, no analytics or advertising cookies).
 * If analytics, ads or embeds are added later, update the cookie policy first.
 * Format: "## " = heading, lines starting with "- " = list, blank line = new paragraph.
 */
import type { LegalPage } from "@/lib/types";

const UPDATED_AZ = "Son yenilənmə: 28 noyabr 2026";
const UPDATED_EN = "Last updated: 28 November 2026";

export const cookiePolicy: LegalPage = {
  slug: "kuki-siyaseti",
  title: { az: "Kuki Siyasəti", en: "Cookie Policy" },
  body: {
    az: `${UPDATED_AZ}

Be Brave (BeeBrave Gənclər Təşkilatı) qeyri-kommersiya gənclər təşkilatıdır. Bu siyasət beebrave.org saytında kukilərdən (cookies) və oxşar texnologiyalardan necə istifadə etdiyimizi izah edir.

## Kuki nədir?
Kuki sayta daxil olduğunuz zaman brauzerinizdə saxlanılan kiçik mətn faylıdır. Kukilər saytın düzgün işləməsinə, sizin seçimlərinizin yadda saxlanmasına və ya saytdan necə istifadə olunduğunu ölçməyə kömək edə bilər.

## Hansı kukilərdən istifadə edirik?
Saytımız ziyarətçiləri izləmək üçün kukilərdən istifadə etmir. Reklam, marketinq və ya analitika (statistika) kukiləri yerləşdirmirik və məlumatlarınızı reklam şirkətləri ilə paylaşmırıq.

Yalnız bir zəruri kuki növündən istifadə olunur:
- Sessiya kukisi — yalnız Be Brave komandasının idarəetmə panelinə (/admin) daxil olan əməkdaşlar üçün, onların hesabını qorumaq məqsədilə. Adi ziyarətçilərə təyin edilmir.

Müraciət və əlaqə formaları kuki olmadan işləyir. Zəruri kukilər saytın işləməsi üçün vacibdir və onlar üçün razılıq tələb olunmur.

## Üçüncü tərəf xidmətləri
Saytda sosial media hesablarımıza (LinkedIn, Instagram, Facebook, WhatsApp) keçidlər var. Bu keçidlərə klikləyənə qədər həmin platformalar sizin brauzerinizdə kuki yerləşdirmir. Keçid etdikdən sonra həmin saytların öz kuki siyasətləri tətbiq olunur.

Üzv portalı (dashboard.beebrave.org) ayrıca xidmətdir və öz şərtləri ilə işləyir.

## Kukiləri necə idarə edə bilərsiniz?
Brauzerinizin ayarlarından kukiləri istənilən vaxt silə və ya bloklaya bilərsiniz. Zəruri kukiləri bloklasanız, idarəetmə panelinə giriş kimi bəzi funksiyalar işləməyə bilər; saytın ictimai səhifələri isə kukisiz də tam işləyir.

## Dəyişikliklər
Gələcəkdə analitika və ya başqa kukilərdən istifadə etmək qərarına gəlsək, bu səhifəni yeniləyəcək və lazım olduqda sizdən əvvəlcədən razılıq istəyəcəyik.

## Əlaqə
Suallarınız üçün: info@beebrave.org`,
    en: `${UPDATED_EN}

Be Brave (BeeBrave Youth Organization) is a non-profit youth organization. This policy explains how beebrave.org uses cookies and similar technologies.

## What is a cookie?
A cookie is a small text file stored in your browser when you visit a website. Cookies can help a site work properly, remember your choices or measure how the site is used.

## Which cookies do we use?
Our site does not use cookies to track visitors. We do not set advertising, marketing or analytics cookies, and we do not share your data with advertising companies.

Only one type of strictly necessary cookie is used:
- Session cookie — only for Be Brave team members who log in to the admin panel (/admin), to keep their account secure. It is not set for regular visitors.

The application and contact forms work without cookies. Strictly necessary cookies are required for the site to work and do not need consent.

## Third-party services
The site links to our social media accounts (LinkedIn, Instagram, Facebook, WhatsApp). These platforms do not set cookies in your browser until you click a link. Once you visit them, their own cookie policies apply.

The member portal (dashboard.beebrave.org) is a separate service with its own terms.

## How to manage cookies
You can delete or block cookies at any time in your browser settings. If you block necessary cookies, some functions such as logging in to the admin panel may not work; the public pages work fully without cookies.

## Changes
If we decide to use analytics or other cookies in the future, we will update this page and, where required, ask for your consent first.

## Contact
Questions: info@beebrave.org`,
  },
};

export const privacyPolicy: LegalPage = {
  slug: "mexfilik-siyaseti",
  title: { az: "Məxfilik Siyasəti", en: "Privacy Policy" },
  body: {
    az: `${UPDATED_AZ}

Be Brave (BeeBrave Gənclər Təşkilatı, Bakı, Azərbaycan) gənclərin inkişafı üzrə fəaliyyət göstərən qeyri-kommersiya təşkilatıdır. Biz fərdi məlumatlarınızı Azərbaycan Respublikasının "Fərdi məlumatlar haqqında" Qanununa uyğun olaraq, ehtiyatla və yalnız aşağıda göstərilən məqsədlər üçün emal edirik.

## Hansı məlumatları toplayırıq?
Müraciət formu vasitəsilə:
- ad və soyad, e-poçt ünvanı, telefon nömrəsi;
- maraqlandığınız proqram və müraciətçi kateqoriyası;
- CV (PDF) və motivasiya məktubu.

Əlaqə formu vasitəsilə: ad, e-poçt ünvanı və mesajınız.

Saytı sadəcə ziyarət etdikdə adınızı və ya əlaqə məlumatlarınızı toplamırıq. Hostinq provayderimiz təhlükəsizlik məqsədilə standart texniki qeydlər (IP ünvanı, brauzer növü, sorğu vaxtı) saxlaya bilər.

## Məlumatlardan necə istifadə edirik?
- müraciətinizə baxmaq və sizə uyğun proqram, layihə və ya mentorluq imkanını müəyyənləşdirmək;
- müraciət və ya sualınızla bağlı sizinlə əlaqə saxlamaq;
- proqramlarımızın təşkili və təkmilləşdirilməsi.

Məlumatlarınızı satmırıq, icarəyə vermirik və reklam məqsədilə istifadə etmirik.

## Hüquqi əsas
Məlumatlarınızı formu doldurub göndərməklə verdiyiniz razılıq əsasında və müraciətinizə cavab vermək üçün emal edirik.

## Məlumatlara kim baxa bilər?
Məlumatlarınıza yalnız müraciətləri qiymətləndirən Be Brave komanda üzvləri baxa bilər. Konkret proqram üçün tərəfdaş təşkilatla (məsələn, beynəlxalq layihənin təşkilatçısı ilə) məlumat paylaşmaq lazım gələrsə, bunu yalnız sizin razılığınızla edəcəyik. Məlumatlar Hostinger serverlərində saxlanılır.

## Nə qədər saxlayırıq?
Müraciətlər və CV-lər müraciət üzrə qərar verildikdən sonra 2 il ərzində saxlanılır və sonra silinir. Əlaqə mesajları 1 il ərzində saxlanılır. Daha tez silinməsini istəyə bilərsiniz.

## Təhlükəsizlik
CV-lər ictimai giriş olmayan qovluqda saxlanılır və birbaşa linklə açıla bilməz. İdarəetmə panelinə giriş yalnız şifrə ilə qorunan hesablar vasitəsilə mümkündür. Sayt HTTPS ilə işləyir.

## Hüquqlarınız
İstənilən vaxt aşağıdakıları tələb edə bilərsiniz:
- haqqınızda saxlanılan məlumatlarla tanış olmaq;
- səhv məlumatların düzəldilməsi;
- məlumatlarınızın silinməsi;
- razılığınızın geri götürülməsi.

Bunun üçün info@beebrave.org ünvanına yazın. Müraciətinizə 30 gün ərzində cavab veririk.

## Yaş
Proqramlarımız əsasən 18–30 yaşlı gənclər üçündür. 18 yaşından kiçiksinizsə, müraciət etməzdən əvvəl valideyninizin və ya qanuni nümayəndənizin razılığını alın.

## Dəyişikliklər
Bu siyasət yenilənə bilər. Son versiya həmişə bu səhifədə yerləşdirilir.

## Əlaqə
Be Brave (BeeBrave Gənclər Təşkilatı), Bakı, Azərbaycan — info@beebrave.org`,
    en: `${UPDATED_EN}

Be Brave (BeeBrave Youth Organization, Baku, Azerbaijan) is a non-profit organization working on youth development. We process your personal data carefully, in line with the Law of the Republic of Azerbaijan "On Personal Data", and only for the purposes described below.

## What data do we collect?
Through the application form:
- full name, email address, phone number;
- the program you are interested in and your applicant category;
- your CV (PDF) and motivation letter.

Through the contact form: your name, email address and message.

We do not collect your name or contact details when you simply browse the site. Our hosting provider may keep standard technical logs (IP address, browser type, time of request) for security purposes.

## How do we use it?
- to review your application and find a suitable program, project or mentorship opportunity;
- to contact you about your application or question;
- to organize and improve our programs.

We do not sell or rent your data or use it for advertising.

## Legal basis
We process your data on the basis of the consent you give by submitting a form, and in order to respond to your request.

## Who can see your data?
Only Be Brave team members who review applications can access your data. If a specific program requires sharing it with a partner organization (for example, the organizer of an international project), we will only do so with your consent. Data is stored on Hostinger servers.

## How long do we keep it?
Applications and CVs are kept for 2 years after a decision is made and then deleted. Contact messages are kept for 1 year. You can ask us to delete them sooner.

## Security
CVs are stored in a non-public folder and cannot be opened by a direct link. The admin panel can only be accessed with password-protected accounts. The site runs over HTTPS.

## Your rights
At any time you can ask to:
- see the data we hold about you;
- correct inaccurate data;
- delete your data;
- withdraw your consent.

Write to info@beebrave.org. We reply within 30 days.

## Age
Our programs are mainly for young people aged 18–30. If you are under 18, please get permission from a parent or legal guardian before applying.

## Changes
We may update this policy. The latest version is always published on this page.

## Contact
Be Brave (BeeBrave Youth Organization), Baku, Azerbaijan — info@beebrave.org`,
  },
};

export const termsOfUse: LegalPage = {
  slug: "istifade-sertleri",
  title: { az: "İstifadə Şərtləri", en: "Terms of Use" },
  body: {
    az: `${UPDATED_AZ}

Bu şərtlər beebrave.org saytından istifadəni tənzimləyir. Saytdan istifadə etməklə bu şərtlərlə razılaşırsınız.

## Sayt haqqında
beebrave.org Be Brave (BeeBrave Gənclər Təşkilatı) tərəfindən idarə olunur və təşkilatımızın proqramları, layihələri, ekspertləri və tədbirləri haqqında məlumat vermək məqsədi daşıyır.

## Məlumatların düzgünlüyü
Saytdakı məlumatları aktual saxlamağa çalışırıq, lakin proqram tarixləri, şərtlər və digər detallar dəyişə bilər. Hər hansı proqrama qoşulmazdan əvvəl dəqiq məlumatı bizdən dəqiqləşdirin. Müraciət etmək proqrama qəbul olunmağa zəmanət vermir.

## Müraciətlər və formalar
Formalar vasitəsilə göndərdiyiniz məlumatların doğru olduğuna və CV-nin sizə aid olduğuna cavabdehsiniz. Başqasının adından müraciət etmək, yanlış məlumat və ya zərərli fayl göndərmək qadağandır.

## Ekspert profilləri və sertifikatlar
/experts/ bölməsindəki səhifələr Be Brave tərəfindən sertifikatlaşdırılmış ekspertləri təsdiqləmək üçündür və sertifikatlardakı QR kodlar bu səhifələrə yönəlir. Sertifikatların saxtalaşdırılması və ya bu səhifələrin yanıltıcı məqsədlə istifadəsi qadağandır.

## Əqli mülkiyyət
Saytdakı mətnlər, loqo, fotoşəkillər və dizayn Be Brave-ə və ya müvafiq müəlliflərə məxsusdur. Qeyri-kommersiya məqsədilə mənbə göstərməklə paylaşa bilərsiniz; başqa istifadə üçün icazə alın.

## Qadağan olunan istifadə
Saytın işinə müdaxilə etmək, icazəsiz giriş cəhdləri, spam göndərmək və ya saytdan qanunsuz məqsədlərlə istifadə etmək qadağandır.

## Xarici keçidlər
Sayt üçüncü tərəf saytlarına (sosial media, tərəfdaşlar, üzv portalı) keçidlər ehtiva edir. Həmin saytların məzmunu və qaydaları üçün məsuliyyət daşımırıq.

## Məsuliyyətin məhdudlaşdırılması
Sayt "olduğu kimi" təqdim olunur. Qanunla icazə verilən həddə, saytdan istifadə nəticəsində yarana biləcək dolayı zərərlərə görə məsuliyyət daşımırıq.

## Tətbiq olunan qanun
Bu şərtlər Azərbaycan Respublikasının qanunvericiliyi ilə tənzimlənir.

## Dəyişikliklər və əlaqə
Şərtlər yenilənə bilər; son versiya bu səhifədədir. Suallar üçün: info@beebrave.org`,
    en: `${UPDATED_EN}

These terms govern the use of beebrave.org. By using the site, you agree to them.

## About the site
beebrave.org is run by Be Brave (BeeBrave Youth Organization) to share information about our programs, projects, experts and events.

## Accuracy of information
We try to keep the site up to date, but program dates, conditions and other details may change. Please confirm details with us before joining a program. Applying does not guarantee acceptance.

## Applications and forms
You are responsible for making sure the information you submit is true and that the CV belongs to you. Applying on someone else's behalf, submitting false information or uploading harmful files is not allowed.

## Expert profiles and certificates
Pages under /experts/ verify experts certified by Be Brave, and the QR codes on certificates point to them. Forging certificates or using these pages in a misleading way is prohibited.

## Intellectual property
Texts, the logo, photos and design on this site belong to Be Brave or their respective authors. You may share them for non-commercial purposes with attribution; ask us for any other use.

## Prohibited use
Interfering with the site, attempting unauthorized access, sending spam or using the site for unlawful purposes is prohibited.

## External links
The site links to third-party sites (social media, partners, the member portal). We are not responsible for their content or rules.

## Limitation of liability
The site is provided "as is". To the extent permitted by law, we are not liable for indirect damages arising from its use.

## Governing law
These terms are governed by the laws of the Republic of Azerbaijan.

## Changes and contact
These terms may be updated; the latest version is on this page. Questions: info@beebrave.org`,
  },
};

export const legalPages = [privacyPolicy, termsOfUse, cookiePolicy];
