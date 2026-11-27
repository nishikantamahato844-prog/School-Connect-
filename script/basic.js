let ClassChange = document.getElementById('class_selector');
let classV = document.getElementById('classV');
let classVI = document.getElementById('classVI')
let classVII = document.getElementById('classVII')
let classVIII = document.getElementById('classVIII')
let classIX = document.getElementById('classIX')
let classX = document.getElementById('classX')
let classXI = document.getElementById('classXI')
let classXII = document.getElementById('classXII')

function handleClassChange(value) {
  if (value == 'V') {
    classV.classList.remove('img_none')
    classVI.classList.add('img_none')
    classVII.classList.add('img_none')
    classVIII.classList.add('img_none')
    classIX.classList.add('img_none')
    classX.classList.add('img_none')
    classXI.classList.add('img_none')
    classXII.classList.add('img_none')
  }
  else if (value == 'VI') {
    classVI.classList.remove('img_none')
    classV.classList.add('img_none')
    classVII.classList.add('img_none')
    classVIII.classList.add('img_none')
    classIX.classList.add('img_none')
    classX.classList.add('img_none')
    classXI.classList.add('img_none')
    classXII.classList.add('img_none')
  }
  else if (value == 'VII') {
    classVII.classList.remove('img_none')
    classVI.classList.add('img_none')
    classV.classList.add('img_none')
    classVIII.classList.add('img_none')
    classIX.classList.add('img_none')
    classX.classList.add('img_none')
    classXI.classList.add('img_none')
    classXII.classList.add('img_none')
  }
  else if (value == 'VIII') {
    classVIII.classList.remove('img_none')
    classVI.classList.add('img_none')
    classVII.classList.add('img_none')
    classV.classList.add('img_none')
    classIX.classList.add('img_none')
    classX.classList.add('img_none')
    classXI.classList.add('img_none')
    classXII.classList.add('img_none')
  }
  else if (value == 'IX') {
    classIX.classList.remove('img_none')
    classVI.classList.add('img_none')
    classVII.classList.add('img_none')
    classVIII.classList.add('img_none')
    classV.classList.add('img_none')
    classX.classList.add('img_none')
    classXI.classList.add('img_none')
    classXII.classList.add('img_none')
  }
  else if (value == 'X') {
    classX.classList.remove('img_none')
    classVI.classList.add('img_none')
    classVII.classList.add('img_none')
    classVIII.classList.add('img_none')
    classIX.classList.add('img_none')
    classV.classList.add('img_none')
    classXI.classList.add('img_none')
    classXII.classList.add('img_none')
    
  }
  else if (value == 'XI') {
    classXI.classList.remove('img_none')
    classVI.classList.add('img_none')
    classVII.classList.add('img_none')
    classVIII.classList.add('img_none')
    classIX.classList.add('img_none')
    classX.classList.add('img_none')
    classVI.classList.add('img_none')
    classXII.classList.add('img_none')
  }
  else if (value == 'XII') {
    classXII.classList.remove('img_none')
    classVI.classList.add('img_none')
    classVII.classList.add('img_none')
    classVIII.classList.add('img_none')
    classIX.classList.add('img_none')
    classX.classList.add('img_none')
    classXI.classList.add('img_none')
    classV.classList.add('img_none')
  }
  else {
    console.log("kuch to garbar hai daya")
  }
};

ClassChange.addEventListener('change', (event) => {
  handleClassChange(event.target.value);
});