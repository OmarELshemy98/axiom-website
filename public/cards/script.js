// script.js

// --- Profiles data ---
const profiles = {
  45269715: {
    name: "Ahmed Elkady",
    title: "CEO",
    phone1: "+20 105 600 7500",
    phone2: "+20 105 500 7600",
    email: "ak@axiomais.com",
    instagram: "https://www.instagram.com/axiomais/",
    facebook: "https://www.facebook.com/Axiomais",
    linkedin: "https://www.linkedin.com/company/axiomais",
    twitter: "https://x.com/Axiomais",
    youtube: "https://www.youtube.com/@Axiomais",
    tiktok: "https://www.tiktok.com/@axiomais",
    website: "https://www.axiomais.com",
    description:
      "Axiom is dedicated to delivering innovative solutions that boost productivity and support growth across various fields. We create tools that inspire creativity and empower individuals and organizations. Believing in the transformative power of education, our mission is to connect technology with learning, enabling everyone to reach their full potential.",
  },
  87228987: {
    name: "Nader Roshdy",
    title: "COO",
    phone1: "+20 105 600 7500",
    phone2: "+20 105 500 7600",
    email: "nr@axiomais.com",
    instagram: "https://www.instagram.com/axiomais/",
    facebook: "https://www.facebook.com/Axiomais",
    linkedin: "https://www.linkedin.com/company/axiomais",
    twitter: "https://x.com/Axiomais",
    youtube: "https://www.youtube.com/@Axiomais",
    tiktok: "https://www.tiktok.com/@axiomais",
    website: "https://www.axiomais.com",
    description:
      "Axiom is dedicated to delivering innovative solutions that boost productivity and support growth across various fields. We create tools that inspire creativity and empower individuals and organizations. Believing in the transformative power of education, our mission is to connect technology with learning, enabling everyone to reach their full potential.",
  },
  56341654: {
    name: "Dr. Ahmed Elsaadany",
    title: "Managing Director",
    phone1: "+20 105 600 7500",
    phone2: "+20 105 500 7600",
    email: "as@axiomais.com",
    instagram: "https://www.instagram.com/axiomais/",
    facebook: "https://www.facebook.com/Axiomais",
    linkedin: "https://www.linkedin.com/company/axiomais",
    twitter: "https://x.com/Axiomais",
    youtube: "https://www.youtube.com/@Axiomais",
    tiktok: "https://www.tiktok.com/@axiomais",
    website: "https://www.axiomais.com",
    description:
      "Axiom is dedicated to delivering innovative solutions that boost productivity and support growth across various fields. We create tools that inspire creativity and empower individuals and organizations. Believing in the transformative power of education, our mission is to connect technology with learning, enabling everyone to reach their full potential.",
  },
  10928987: {
    name: "Eng. Ibrahim Hamdy",
    title: "Operations Manager",
    phone1: "+20 105 600 7500",
    phone2: "+20 105 500 7600",
    email: "ihs@axiomais.com",
    instagram: "https://www.instagram.com/axiomais/",
    facebook: "https://www.facebook.com/Axiomais",
    linkedin: "https://www.linkedin.com/company/axiomais",
    twitter: "https://x.com/Axiomais",
    youtube: "https://www.youtube.com/@Axiomais",
    tiktok: "https://www.tiktok.com/@axiomais",
    website: "https://www.axiomais.com",
    description:
      "Axiom is dedicated to delivering innovative solutions that boost productivity and support growth across various fields. We create tools that inspire creativity and empower individuals and organizations. Believing in the transformative power of education, our mission is to connect technology with learning, enabling everyone to reach their full potential.",
  },
  78185469: {
    name: "Mohamed Ibrahim",
    title: "Technical Manager",
    phone1: "+20 105 600 7500",
    phone2: "+20 105 500 7600",
    email: "mia@axiomais.com",
    instagram: "https://www.instagram.com/axiomais/",
    facebook: "https://www.facebook.com/Axiomais",
    linkedin: "https://www.linkedin.com/company/axiomais",
    twitter: "https://x.com/Axiomais",
    youtube: "https://www.youtube.com/@Axiomais",
    tiktok: "https://www.tiktok.com/@axiomais",
    website: "https://www.axiomais.com",
    description:
      "Axiom is dedicated to delivering innovative solutions that boost productivity and support growth across various fields. We create tools that inspire creativity and empower individuals and organizations. Believing in the transformative power of education, our mission is to connect technology with learning, enabling everyone to reach their full potential.",
  },
  48124465: {
    name: "Mohamed Elkady",
    title: "CSO",
    phone1: "+20 105 600 7500",
    phone2: "+20 105 500 7600",
    email: "mK@axiomais.com",
    instagram: "https://www.instagram.com/axiomais/",
    facebook: "https://www.facebook.com/Axiomais",
    linkedin: "https://www.linkedin.com/company/axiomais",
    twitter: "https://x.com/Axiomais",
    youtube: "https://www.youtube.com/@Axiomais",
    tiktok: "https://www.tiktok.com/@axiomais",
    website: "https://www.axiomais.com",
    description:
      "Axiom is dedicated to delivering innovative solutions that boost productivity and support growth across various fields. We create tools that inspire creativity and empower individuals and organizations. Believing in the transformative power of education, our mission is to connect technology with learning, enabling everyone to reach their full potential.",
  },
  9874552971: {
    name: "Dr. Eng. Osama Monir",
    title: "Deputy CEO for Technology & Digital Transformation",
    phone1: "+20 105 600 7500",
    phone2: "+20 105 500 7600",
    email: "om@axiomais.com",
    instagram: "https://www.instagram.com/axiomais/",
    facebook: "https://www.facebook.com/Axiomais",
    linkedin: "https://www.linkedin.com/company/axiomais",
    twitter: "https://x.com/Axiomais",
    youtube: "https://www.youtube.com/@Axiomais",
    tiktok: "https://www.tiktok.com/@axiomais",
    website: "https://www.axiomais.com",
    description:
      "Axiom is dedicated to delivering innovative solutions that boost productivity and support growth across various fields. We create tools that inspire creativity and empower individuals and organizations. Believing in the transformative power of education, our mission is to connect technology with learning, enabling everyone to reach their full potential.",
  },
};

// --- Contact VCF mapping ---
const vcfFiles = {
  45269715: "AhmedElkady.vcf",
  87228987: "naderroushdy.vcf",
  56341654: "ahmedelsaadany.vcf",
  10928987: "ibrahimhamdy.vcf",
  78185469: "mohamedibrahim.vcf",
  48124465: "mohamedelkady.vcf",
  9874552971: "osamamonir.vcf",
};

// --- QR Code mapping ---
const qrCodes = {
  45269715: "ceo-ahmed-elkady.png",
  87228987: "coo-nader-roshdy.png",
  56341654: "md-ahmed-elsaadany.png",
  10928987: "om-ibrahim-hamdy.png",
  78185469: "tm-mohamed-ibrahim.png",
  48124465: "cso-mohamed-elkady.png",
  9874552971: "deputyceo-osama-monir.png",
};

// --- Global helper to get profile ID ---
function getIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  // تأكد من أن الـ ID يتم إرجاعه كـ String ليطابق المفاتيح في objects
  return params.get("id");
}

/**
 * الوظيفة الرئيسية لتحديث واجهة المستخدم بناءً على الملف الشخصي.
 * @param {string} id - معرف الملف الشخصي المراد عرضه.
 */
function updateProfile(id) {
  const profile = profiles[id];
  const nameEl = document.getElementById("profile-name");
  const titleEl = document.getElementById("profile-title");
  const contactLink = document.getElementById("contact-link");
  const mailIcon = document.getElementById("mail-icon");
  const websiteCard = document.querySelector(
    ".bg-white.rounded-xl.shadow.flex.flex-col.items-center",
  );
  const contactCard = document.querySelector(
    "section.bg-white.rounded-xl.shadow",
  );
  const qrBtn = document.getElementById("download-qr-btn");
  const profileDescriptionEl = document.getElementById("profile-description");
  const cardContentEl = document.getElementById("card-content"); // العنصر الذي يحتوي على كل محتوى البطاقة
  const loadingMessage = document.getElementById("loading-message"); // رسالة التحميل

  // 1. تحقق من وجود الملف الشخصي
  if (!profile) {
    if (nameEl) nameEl.textContent = "الملف الشخصي غير موجود";
    if (titleEl) titleEl.textContent = "يرجى التحقق من الرابط.";
    // إخفاء المحتوى إذا لم يتم العثور على الملف الشخصي
    if (cardContentEl) cardContentEl.classList.add("hidden");
    if (loadingMessage) loadingMessage.style.display = "none";
    return;
  }

  // 2. إظهار المحتوى وإخفاء رسالة التحميل
  if (cardContentEl) {
    cardContentEl.classList.remove("hidden");
  }
  if (loadingMessage) {
    loadingMessage.style.display = "none";
  }

  // 3. تحديث النصوص الأساسية
  if (nameEl) nameEl.textContent = profile.name;
  if (titleEl) titleEl.textContent = profile.title;
  if (profileDescriptionEl)
    profileDescriptionEl.textContent = profile.description;
  document.title = `${profile.name} | ${profile.title}`;

  // 4. تحديث زر إضافة إلى جهات الاتصال (VCF)
  if (contactLink && vcfFiles[id]) {
    contactLink.href = vcfFiles[id];
  } else if (contactLink) {
    contactLink.href = "#";
  }

  // 5. تحديث زر تنزيل رمز QR (تحويله إلى رابط مباشر وليس زر معالج حدث)
  if (qrBtn) {
    const qrFile = qrCodes[id];
    if (qrFile) {
      qrBtn.href = `image/qr-codes/${qrFile}`;
      qrBtn.download = qrFile;
      qrBtn.style.display = "flex";
    } else {
      qrBtn.href = "#";
      qrBtn.style.display = "none";
    }
  }

  // 6. تحديث بطاقة معلومات الاتصال
  if (contactCard) {
    let addressHtml = "";
    if (profile.address) {
      const encodedAddress = encodeURIComponent(profile.address);
      addressHtml = `<a href="https://www.google.com/maps/search/?api=1&query=$${encodedAddress}" target="_blank" class="text-xs sm:text-sm"><span class="text-base sm:text-lg font-normal">العنوان</span><br>${profile.address.replace(/,/g, "<br>")}</a>`;
    }

    // هنا يتم تحديث الـ innerHTML بالكامل
    contactCard.innerHTML = `
      <div class="flex items-center gap-2 mb-2">
        <span class="bg-black text-white rounded-full p-2"><svg xmlns='http://www.w3.org/2000/svg' class='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21 11.05 11.05 0 003.89.74 1 1 0 011 1v3.61a1 1 0 01-1 1A17 17 0 013 5a1 1 0 011-1h3.61a1 1 0 011 1c0 1.33.26 2.61.74 3.89a1 1 0 01-.21 1.11l-2.2 2.2z'></path></svg></span>
        <span class="font-semibold text-sm sm:text-base">Contact Me</span>
      </div>
      <hr class="mb-2">
      ${profile.phone1 ? `<a href="tel:${profile.phone1}" target="_blank" class="text-xs sm:text-sm mb-1"><span class="text-base sm:text-lg font-normal">Call </span><br>${profile.phone1}</a>` : ""}
      ${profile.phone2 ? `<a href="tel:${profile.phone2}" target="_blank" class="text-xs sm:text-sm mb-1"><span class="text-base sm:text-lg font-normal">Call </span><br>${profile.phone2}</a>` : ""}
      <a href="mailto:${profile.email}" target="_blank" class="text-xs sm:text-sm mb-1"><span class="text-base sm:text-lg font-normal">Email</span><br>${profile.email}</a>
      ${addressHtml}
    `;
  }

  // 7. تحديث روابط التواصل الاجتماعي (يفترض أن HTML يحتوي على الروابط بالترتيب)
  const socialLinks = document.querySelectorAll(
    "section.w-full.max-w-md.mx-auto.py-2 a",
  );
  if (socialLinks.length >= 6) {
    socialLinks[0].href = profile.instagram;
    socialLinks[1].href = profile.facebook;
    socialLinks[2].href = profile.linkedin;
    socialLinks[3].href = profile.twitter;
    socialLinks[4].href = profile.youtube;
    socialLinks[5].href = profile.tiktok;
  }

  // 8. تحديث بطاقة الموقع الإلكتروني
  if (websiteCard) {
    const websiteLink = websiteCard.querySelector("a");
    const websiteP = websiteCard.querySelector("p");

    if (websiteLink) {
      websiteLink.href = profile.website;
      websiteLink.textContent = profile.website.replace(/https?:\/\//, "");
    }
    if (websiteP) {
      websiteP.textContent = profile.description;
    }
  }

  // 9. تحديث أيقونة الإيميل العلوية
  if (mailIcon && profile.email) {
    mailIcon.href = `mailto:${profile.email}`;
  } else if (mailIcon) {
    mailIcon.href = "mailto:ak@axiomais.com";
  }
}

// --- DOM Content Loaded Handler ---
window.addEventListener("DOMContentLoaded", function () {
  // إخفاء تراكب الهبوط بعد 2 ثانية
  setTimeout(function () {
    const overlay = document.getElementById("landing-overlay");
    if (overlay) {
      overlay.style.opacity = "0";
      overlay.style.pointerEvents = "none";
      setTimeout(() => (overlay.style.display = "none"), 200);
    }
  }, 2000);

  // تعيين الملف الشخصي بناءً على ID من URL
  const urlId = getIdFromUrl();
  const defaultProfileId = "45269715"; // CEO Ahmed Elkady

  if (urlId && profiles.hasOwnProperty(urlId)) {
    updateProfile(urlId); // تحميل الملف الشخصي المطلوب
  } else {
    updateProfile(defaultProfileId); // تحميل الملف الشخصي الافتراضي
  }
});
