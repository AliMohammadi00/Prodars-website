const ctx = document.getElementById('salesChart');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30',],
        datasets: [{
            label: 'فروش',
            data: [1200000, 2400000, 1800000, 3200000, 2800000, 4000000],
            borderColor: '#6c63ff',
            backgroundColor: 'rgba(108,99,255,0.2)',
            tension: 0.4
        }]
    },
    options: {
        responsive: true
    }
});
