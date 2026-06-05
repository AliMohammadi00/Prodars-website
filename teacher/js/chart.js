const ctx = document.getElementById('salesChart');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'],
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
