document.addEventListener('DOMContentLoaded', () => {
    // View Counter Logic
    const currentViewsSpan = document.getElementById('current-views');
    const ctaButton = document.querySelector('.cta-button');
    const cooldownDuration = 10 * 60 * 1000; // 10 minutes

    let currentViews = parseInt(localStorage.getItem('laziViews')) || 0;
    currentViewsSpan.textContent = currentViews.toLocaleString();

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.textContent = Math.floor(progress * (end - start) + start).toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    function checkCooldown() {
        const lastClickTime = parseInt(localStorage.getItem('laziLastClickTime')) || 0;
        const now = new Date().getTime();
        const timeRemaining = lastClickTime + cooldownDuration - now;

        if (timeRemaining > 0) {
            ctaButton.classList.add('disabled');
            ctaButton.style.pointerEvents = 'none';
            const minutes = Math.floor(timeRemaining / 60000);
            const seconds = ((timeRemaining % 60000) / 1000).toFixed(0);
            ctaButton.textContent = `Vui lòng chờ ${minutes}m ${seconds}s`;
            
            setTimeout(checkCooldown, 1000); // Update timer every second
        } else {
            ctaButton.classList.remove('disabled');
            ctaButton.style.pointerEvents = 'auto';
            ctaButton.innerHTML = '⭐ Theo dõi + Đánh giá 5 sao ngay! ⭐';
        }
    }

    ctaButton.addEventListener('click', (event) => {
        const lastClickTime = parseInt(localStorage.getItem('laziLastClickTime')) || 0;
        const now = new Date().getTime();

        if (now - lastClickTime > cooldownDuration) {
            const oldViews = currentViews;
            currentViews++;
            localStorage.setItem('laziViews', currentViews);
            localStorage.setItem('laziLastClickTime', now);
            animateValue(currentViewsSpan, oldViews, currentViews, 500);
            checkCooldown(); // Start cooldown immediately
        } else {
            event.preventDefault(); // Prevent navigation
        }
    });

    // Initial check
    checkCooldown();

    // Wish Carousel Logic - No changes needed here
    const wishItems = document.querySelectorAll('.wish-item');
    if (wishItems.length > 0) {
        wishItems[0].style.opacity = '1';
        wishItems[0].style.transform = 'translateY(0)';
    }
});
