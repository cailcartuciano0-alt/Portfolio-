/*================ HOME SPLIT TEXT =============*/
const {animate, text, stagger} = anime;

const { chars: chars1 } = text.split('.homeProfession1', { chars: true});
const { chars: chars2 } = text.split('.homeProfession2', { chars: true});

animate(chars1,{
    y: [
        {to: ['100%', '0%']},
        {to: '-100%', delay: 4000, ease: 'in(3)'}
    ],
    duration: 900,
    ease: 'out(3)',
    delay: stagger(80),
    loop: true,

});

animate(chars1,{
    y: [
        {to: ['100%', '0%']},
        {to: '-100%', delay: 4000, ease: 'in(3)'}
    ],
    duration: 900,
    ease: 'out(3)',
    delay: stagger(80),
    loop: true,

});

animate(chars2,{
    y: [
        {to: ['100%', '0%']},
        {to: '-100%', delay: 4000, ease: 'in(3)'}
    ],
    duration: 900,
    ease: 'out(3)',
    delay: stagger(80),
    loop: true,

});

/*================ IMPORTED SWIPER =============*/
const swiperProjects = new Swiper('.projectSwiper', {
  loop: true,
  spaceBetween: 24,
  slidesPerView: 'auto',
  grabCursor: true,
  speed: 600,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  autoplay:{
    delay: 3000,
    disableOnInteraction: false,
  }

});

/*=============== COPY CONTACT EMAIL =============*/
document.addEventListener("DOMContentLoaded", () => {

    const copyBtn = document.getElementById('contactBtn');
    const copyEmail = document.getElementById('contactemail').textContent;

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(copyEmail).then(() => {
            copyBtn.innerHTML = 'Email Copied <i class="ri-check-fill"></i>';

            setTimeout(() => {
                copyBtn.innerHTML = 'Copy Email <i class="ri-file-copy-line"></i>';
            }, 2000);
        });
    });

    /*================ CURRENT YEAR FOOTER =============*/
    const textYear = document.getElementById('footerYears');
    const currentYear = new Date().getFullYear();

    textYear.textContent = currentYear;

});

