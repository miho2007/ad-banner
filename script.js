
//looping banner


const banner = document.querySelector('.ad-banner');
const totalDuration = 14000; 

setInterval(() => {
  // select all children with animations
  banner.querySelectorAll('*').forEach(el => {
    el.style.animation = 'none';    
    void el.offsetHeight;           
    el.style.animation = '';        
  });
}, totalDuration);