const openBtn = document.getElementById('open-new-ticket');
const openBtn2 = document.getElementById('open-new-ticket-2');
const cancelBtn = document.getElementById('cancel-new-ticket');
const ticketForm = document.getElementById('new-ticket-form');
const ticketRows = document.querySelectorAll(".tickets-table__row");
const ticketView = document.getElementById("ticket-view");

openBtn.addEventListener('click', () => {
    ticketForm.classList.add('ticket-form--active');
    ticketForm.scrollIntoView({ behavior: 'smooth' });
});

openBtn2?.addEventListener('click', () => {
    ticketForm.classList.add('active');
    ticketForm.scrollIntoView({ behavior: 'smooth' });
});

cancelBtn?.addEventListener('click', () => {
    ticketForm.classList.remove('ticket-form--active');
});


ticketRows.forEach(row => {

    row.addEventListener("click", function(e){

        e.preventDefault();

        // نمایش باکس گفتگو
        ticketView.style.display = "block";

        // اسکرول به بخش گفتگو
        ticketView.scrollIntoView({
            behavior: "smooth"
        });

    });

});
