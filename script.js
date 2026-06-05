const userGreeting = document.getElementById('helloPara');
const userText = document.getElementById('userText1');
const userBtn = document.getElementById('userBtn');
const colorBtn = document.getElementsByClassName('colorBtn');

function updateGreeting() {
  const name = userText.value.trim();
  
  if (name === '') {
    userGreeting.textContent = 'Hello, Guest!';  
  } else {
    userGreeting.textContent = `Hello, ${name}!`;
  }
}

userBtn.addEventListener('click', updateGreeting);  

for (let btn of colorBtn) {
  btn.addEventListener('click', function() {
    const color = this.textContent.trim();  
    this.style.backgroundColor = color;    
  });
}