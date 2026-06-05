const openQ = document.getElementById('open-new-question');
const cancelQ = document.getElementById('cancel-new-question');
const formQ = document.getElementById('new-question-form');

openQ.addEventListener('click', () => {
    formQ.classList.add('active');
    formQ.scrollIntoView({ behavior: 'smooth' });
});

cancelQ.addEventListener('click', () => {
    formQ.classList.remove('active');
});