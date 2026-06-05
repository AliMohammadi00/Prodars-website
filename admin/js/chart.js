// نمودار فروش
const salesCtx = document.getElementById("salesChart");

new Chart(salesCtx, {
  type: "line",
  data: {
    labels: ["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور"],
    datasets: [{
      label: "فروش (تومان)",
      data: [8,12,9,15,13,18],
      borderColor: "#3b82f6",
      backgroundColor: "#3b82f650",
      tension: .4
    }]
  }
});

// نمودار ثبت‌نام
const usersCtx = document.getElementById("usersChart");

new Chart(usersCtx, {
  type: "bar",
  data: {
    labels: ["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور"],
    datasets: [{
      label: "ثبت‌نام",
      data: [20,35,30,50,45,60],
      backgroundColor: "#6366f1"
    }]
  }
});
