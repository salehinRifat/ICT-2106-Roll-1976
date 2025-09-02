let container = document.getElementById('image-container');

let img1 = document.querySelector('.img1');
let img2 = document.querySelector('.img2');
let img3 = document.querySelector('.img3');
let img4 = document.querySelector('.img4');

img1.addEventListener('mouseover',()=>{
    img1.style.border = '2px solid green';
})
img1.addEventListener('mouseout',()=>{
    img1.style.border = '';
})

img2.addEventListener('mouseover',()=>{
    img2.style.border = '2px solid green';
})
img2.addEventListener('mouseout',()=>{
    img2.style.border = '';
})

img3.addEventListener('mouseover',()=>{
    img3.style.border = '2px solid green';
})
img3.addEventListener('mouseout',()=>{
    img3.style.border = '';
})

img4.addEventListener('mouseover',()=>{
    img4.style.border = '2px solid green';
})
img4.addEventListener('mouseout',()=>{
    img4.style.border = '';
})


img1.addEventListener('click', ()=>{
    img1.style.width = '800px';
    img1.style.height = '500px';
    img2.style.display = 'none';
    img3.style.display = 'none';
    img4.style.display = 'none';
})

img2.addEventListener('click', ()=>{
    img2.style.width = '800px';
    img2.style.height = '500px';
    img1.style.display = 'none';
    img3.style.display = 'none';
    img4.style.display = 'none';
})

img3.addEventListener('click', ()=>{
    img3.style.width = '800px';
    img3.style.height = '500px';
    img1.style.display = 'none';
    img2.style.display = 'none';
    img4.style.display = 'none';
})

img4.addEventListener('click', ()=>{
    img4.style.width = '800px';
    img4.style.height = '500px';
    img2.style.display = 'none';
    img3.style.display = 'none';
    img1.style.display = 'none';
})