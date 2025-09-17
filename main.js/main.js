document.addEventListener("DOMContentLoaded", function() {
  new Typed("#typed-text", {
    strings: [" Designer.", "Simone Olivia.", " Freelancer."," Photographer."],
    // الكلمات اللي تتغير
    typeSpeed: 80,   // سرعة الكتابة
    backSpeed: 50,   // سرعة المسح
    backDelay: 50, // وقت الانتظار قبل المسح
    loop: true       // يعيد نفسه
  });
});
console.log(typeof Typed);
