var slider = document.getElementById("timeSlider");
var images = [
  document.getElementById("img1"),
  document.getElementById("img2"),
  document.getElementById("img3"),
  document.getElementById("img4"),
  document.getElementById("img5")
];
var text = document.getElementById("yearText");
var indicator = document.getElementById("indicator");

slider.oninput = function(){
  var value = parseFloat(this.value);

  images.forEach(img => img.style.opacity = 0);

  var index = Math.floor(value)-1;
  var nextIndex = index + 1;
  var progress = value % 1;

  if(images[index]){
    images[index].style.opacity = 1 - progress;
  }
  if(images[nextIndex]){
    images[nextIndex].style.opacity = progress;
  }

  // Update year text
  if(value < 2){
    text.innerHTML="331 ق.م - جسر الهيبتاستاديون";
  } else if(value < 3){
    text.innerHTML="العصر الروماني - بداية الترسيبات";
  } else if(value < 4){
    text.innerHTML="العصر الإسلامي - تحول الجسر لليابسة";
  } else if(value < 5){
    text.innerHTML="العصر العثماني - نمو المنطقة";
  } else{
    text.innerHTML="2026 - الإسكندرية الحديثة";
  }

  // Update timeline indicator
  var timelineWidth = slider.offsetWidth;
  var pos = ((value-1)/4)*timelineWidth;
  indicator.style.left = pos + "px";
};
// ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ


const hamburger = document.querySelector('.hamburger');
const links = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active'); // لتغيير أيقونة Menu -> X
});

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({behavior:'smooth'});

    // إغلاق القائمة بعد اختيار العنصر + إعادة أيقونة Menu
    if(navLinks.classList.contains('active')){
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
    }
  });
});
// ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ

window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    const main = document.getElementById('main-content');

    loader.style.opacity = 0;
    loader.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
      loader.style.display = 'none';
      main.style.display = 'block';
    }, 500);

  }, 4500); // مدة Animation تقريبا 4 ثواني
});




// ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ
const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('section, .container'); // كل Sections
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // شفافية الهيدر عند Scroll
  if(scrollY > 50){
    navbar.classList.add('scrolled');
  } else{
    navbar.classList.remove('scrolled');
  }

  // Highlight للقسم الحالي
  sections.forEach((section, index) => {
    const sectionTop = section.offsetTop - navbar.offsetHeight;
    const sectionHeight = section.offsetHeight;

    if(scrollY >= sectionTop && scrollY < sectionTop + sectionHeight){
    
    }
  });
});
// ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ

const logoBtn = document.getElementById("logoBtn");
const overlay = document.getElementById("logoOverlay");

logoBtn.addEventListener("click", () => {
  overlay.classList.add("active");
});

overlay.addEventListener("click", () => {
  overlay.classList.remove("active");
});



// ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ
async function uploadBook() {
  const file = document.getElementById("bookFile").files[0]
  if (!file) { alert("اختر الكتاب أولاً"); return }

  const formData = new FormData()
  formData.append("book", file)

  const statusEl = document.getElementById("status")
  statusEl.innerText = "جاري رفع الكتاب وترجمتها..."

  try {
    const response = await fetch("http://localhost:3000/upload", {
      method: "POST",
      body: formData
    })

    const data = await response.json()

    if (response.ok) {
      statusEl.innerText = data.message

      const downloadLink = document.getElementById("downloadTranslated")
      downloadLink.href = data.download
      downloadLink.style.display = "inline-block"
    } else {
      statusEl.innerText = data.message || "حدث خطأ أثناء الترجمة"
    }

  } catch (err) {
    console.error(err)
    statusEl.innerText = "حدث خطأ، حاول مرة أخرى"
  }
}