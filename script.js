const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

const login = document.querySelector('#logina');
const register = document.querySelector('#registerd');
const mainContainer = document.querySelector('.container');
const container2 = document.getElementById('container');
const body = document.body;

login.addEventListener('click', () => {
    mainContainer.style.display = 'none';
    container2.style.display = 'flex';
    container2.classList.remove('active'); 
    body.style.background = 'linear-gradient(to right, #e2e2e2, #c9d6ff)';
});

register.addEventListener('click', () => {
    mainContainer.style.display = 'none';
    container2.style.display = 'flex';
    container2.classList.add('active');
    body.style.background = 'linear-gradient(to right, #e2e2e2, #c9d6ff)';

});
const backButtons = document.querySelectorAll('#back');

backButtons.forEach(button => {
    button.addEventListener('click', () => {
        mainContainer.style.display = 'flex';
        container2.style.display = 'none';
        body.style.background = '#040404';
    });
});