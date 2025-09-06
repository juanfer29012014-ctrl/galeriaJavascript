const slides =document.querySelector('.slides');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let index = 0;
let resizetimeout;
// mover a la diapositiva anterior
prev.addEventListener('click', () => {
   index = (index > 0) ? index - 1 : slides.children.length - 1;
   updateSlider();
})

// mover a la diapositiva siguiente
next.addEventListener('click', () => {
   index = (index < slides.children.length - 1) ? index + 1 :  0;
   updateSlider();
})

// Actualizar el desplazamiento del slider
function updateSlider() {
   const slidewidth = slides.children[0].clientWidth;
   slides.style.transform = `translatex(-${index * slidewidth}px)`;
}

 //ajustar el tamaño al cambiar el tamaño de la ventana
 window.addEventListener('resize',()=>{
 clearTimeout(resizetimeout);
 resizetimeout = setTimeout(updateSlider, 100);
})
updateSlider();
