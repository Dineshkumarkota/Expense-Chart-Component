document.addEventListener('DOMContentLoaded', () => {
  const chart = document.getElementById('spending-chart');

  fetch('data.json')
    .then(response => response.json())
    .then(data => {
      const today = new Date().toLocaleDateString('en-US', { weekday: 'short' }).toLowerCase();
      
      data.forEach(item => {
        const bar = document.createElement('div');
        bar.classList.add('spending-chart__bar');
        bar.style.height = item.amount * 2 + 'px'; // scale height
        bar.setAttribute('data-label', item.day);
        bar.setAttribute('data-amount', `$${item.amount}`);

        if (item.day === today.slice(0,3)) {
          bar.classList.add('active');
        }

        const tooltip = document.createElement('div');
        tooltip.classList.add('tooltip');
        tooltip.textContent = `$${item.amount}`;
        bar.appendChild(tooltip);

        chart.appendChild(bar);
      });
    });
});
