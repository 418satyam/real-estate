
document.addEventListener('DOMContentLoaded', function(){
  const params = new URLSearchParams(window.location.search);
  const pid = params.get('id');
  if(pid){
    const title = document.querySelector('#prop-title');
    const price = document.querySelector('#prop-price');
    const desc = document.querySelector('#prop-desc');
    const gallery = document.querySelector('#prop-gallery');
    if(title) title.textContent = 'Sample Home — ' + pid;
    if(price) price.textContent = '₹1.5 CR (Starting)';
    if(desc) desc.textContent = 'This is a template property used as a placeholder. Replace this text with real data for property ID ' + pid + '.';
    if(gallery){
      const images = ['202.jpg', '203.jpg', '204.jpg', '205.jpg'];
      for(let i=0;i<4;i++){
        const img = document.createElement('img');
        img.src = './assets/' + images[i];
        img.style.width = '100%';
        img.style.marginBottom = '8px';
        gallery.appendChild(img);
      }
    }
  }
});
