// =========================
// Navigation بين الأقسام
// =========================
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // إزالة active من كل الأزرار
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // إظهار القسم المحدد
    const target = btn.dataset.section;
    sections.forEach(s => s.classList.remove('active'));
    document.getElementById(target).classList.add('active');
  });
});

// =========================
// Booking - ارسال واتساب
// =========================
const bookingForm = document.getElementById('booking-form');
const bookingResult = document.getElementById('booking-result');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;

  if (!name || !phone || !service) {
    showBookingResult('يرجى ملء جميع الحقول.', true);
    return;
  }

  // نص الرسالة للواتساب
  const message = `👋 مرحباً من تطبيق شفرة المستقبل!
أود حجز الخدمة التالية:
🧩 الخدمة: ${service}
👤 الاسم: ${name}
📞 رقم الهاتف: ${phone}
----------------------
أُرسلت من موقع: Future Code ⚡`;

  // فتح واتساب على الرقم
  const whatsappURL = `https://wa.me/201031878298?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");

  bookingForm.reset();
  showBookingResult(`✅ تم فتح واتساب لإرسال الحجز باسم ${name}.`, false);
});

// =========================
// اظهار نتيجة الحجز
// =========================
function showBookingResult(msg, isError) {
  bookingResult.textContent = msg;
  bookingResult.classList.remove('hidden');
  bookingResult.style.borderLeftColor = isError ? 'red' : '#00d2ff';
  setTimeout(() => bookingResult.classList.add('hidden'), 5000);
}

// =========================
// اظهار السنة الحالية في الفوتر
// =========================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================
// فتح صفحة الحجز من كروت الخدمات
// =========================
function openBooking(service) {
  document.querySelector('[data-section="booking"]').click();
  document.getElementById('service').value = service;
}

// اجعل الدالة متاحة عالمياً
window.openBooking = openBooking;

// =========================
// تحسين تجربة التنقل (سلاسة)
// =========================
navBtns.forEach(button => {
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// =========================
// Animation خفيفة للأقسام عند ظهورها
// =========================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => {
  section.style.opacity = 0;
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'all 0.8s ease';
  observer.observe(section);
});
