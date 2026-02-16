const email = document.getElementById('email');

email.addEventListener('focusout', function () {
  if (email.value === '' || email.value.includes('@') === false || email.value.includes('.') === false) {
    document.querySelector('.error-msg').style.display = 'block';
    email.style.borderColor = 'hsl(4, 100%, 67%)';
    email.style.backgroundColor = 'hsla(4, 100%, 67%, 0.1)';
    email.style.color = 'hsl(4, 100%, 67%)';
  } else {
    document.querySelector('.error-msg').style.display = 'none';
    email.style.borderColor = 'hsl(231, 7%, 60%)';
    email.style.backgroundColor = 'white';
    email.style.color = 'black';
  }
});

const subscribeButton = document.getElementById('subscribe-button');

subscribeButton.addEventListener('click', function (event) {
  event.preventDefault();
  if (email.value === '' || email.value.includes('@') === false || email.value.includes('.') === false) {
    document.querySelector('.error-msg').style.display = 'block';
    email.style.borderColor = 'hsl(4, 100%, 67%)';
    email.style.backgroundColor = 'hsla(4, 100%, 67%, 0.1)';
    email.style.color = 'hsl(4, 100%, 67%)';
  } else {
    document.querySelector('.error-msg').style.display = 'none';
    email.style.borderColor = 'hsl(231, 7%, 60%)';
    email.style.backgroundColor = 'white';
    email.style.color = 'black';
    document.getElementById('email-address').textContent = email.value;
    document.querySelector('.success-message').style.display = 'flex';
    document.querySelector('.container').style.display = 'none';
  }
});

const dismissButton = document.getElementById('dismiss-button');

dismissButton.addEventListener('click', function () {
  document.querySelector('.success-message').style.display = 'none';
  document.querySelector('.container').style.display = 'flex';
});