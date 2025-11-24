document.addEventListener('DOMContentLoaded', () => {
    // 1. COUNTDOWN TIMER (Зворотній відлік)
    // ------------------------------------------------
    const timerState = {
        hours: 24,
        minutes: 0,
        seconds: 0
    };

    function updateTimer() {
        // Логіка зменшення часу
        if (timerState.seconds > 0) {
            timerState.seconds--;
        } else {
            if (timerState.minutes > 0) {
                timerState.minutes--;
                timerState.seconds = 59;
            } else {
                if (timerState.hours > 0) {
                    timerState.hours--;
                    timerState.minutes = 59;
                    timerState.seconds = 59;
                } else {
                    // Таймер вийшов - скидаємо або зупиняємо
                    timerState.hours = 23; 
                }
            }
        }

        // Оновлення DOM (додаємо нуль спереду, якщо число < 10)
        document.getElementById('hours').textContent = String(timerState.hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(timerState.minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(timerState.seconds).padStart(2, '0');
    }

    // Запускаємо таймер кожну секунду (1000 мс)
    setInterval(updateTimer, 1000);


    // 2. FETCH JSON & REVIEWS CAROUSEL (Завантаження відгуків)
    // ------------------------------------------------
    async function loadReviews() {
        const container = document.getElementById('reviews-container');
        
        try {
            const response = await fetch('reviews.json');
            if (!response.ok) throw new Error('Помилка завантаження');
            const reviews = await response.json();

            // Очищаємо контейнер (прибираємо спінер)
            container.innerHTML = '';

            reviews.forEach((review, index) => {
                // Створюємо HTML для слайду
                const slideClass = index === 0 ? 'carousel-item active' : 'carousel-item';
                const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
                const verifiedBadge = review.verified ? '<i class="bi bi-patch-check-fill text-primary"></i>' : '';

                const html = `
                    <div class="${slideClass}">
                        <div class="d-flex flex-column align-items-center p-4">
                            <img src="${review.avatar}" class="rounded-circle mb-3 border border-3 border-white shadow" width="80" alt="${review.author}">
                            <blockquote class="blockquote mb-3" style="max-width: 600px;">
                                <p class="fs-5 fst-italic">"${review.text}"</p>
                            </blockquote>
                            <div class="text-warning mb-2">${stars}</div>
                            <footer class="blockquote-footer mt-1 text-dark fw-bold">
                                ${review.author} ${verifiedBadge} <br>
                                <cite title="Role" class="fw-normal text-muted">${review.role}</cite>
                            </footer>
                        </div>
                    </div>
                `;
                container.insertAdjacentHTML('beforeend', html);
            });

        } catch (error) {
            console.error(error);
            container.innerHTML = '<p class="text-danger">Не вдалося завантажити відгуки :(</p>';
        }
    }

    loadReviews();


    // 3. PRICING CALCULATOR (Калькулятор цін)
    // ------------------------------------------------
    const toggle = document.getElementById('pricingToggle');
    const proPrice = document.getElementById('pro-price');
    const periodText = document.querySelector('.pricing-period');

    toggle.addEventListener('change', function() {
        // Додаємо анімацію зникнення
        proPrice.style.opacity = '0';
        
        setTimeout(() => {
            if (this.checked) {
                // Річний план
                const price = proPrice.getAttribute('data-yearly');
                proPrice.textContent = `$${price}`;
                periodText.textContent = '/місяць (при оплаті за рік)';
            } else {
                // Місячний план
                const price = proPrice.getAttribute('data-monthly');
                proPrice.textContent = `$${price}`;
                periodText.textContent = '/місяць';
            }
            // Анімація появи
            proPrice.style.opacity = '1';
        }, 200);
    });


    // 4. FORM VALIDATION (Валідація форми)
    // ------------------------------------------------
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Зупиняємо стандартну відправку
        
        let isValid = true;
        
        // Отримуємо поля
        const email = document.getElementById('emailInput');
        const message = document.getElementById('messageInput');
        const terms = document.getElementById('termsCheck');

        // Валідація Email (простий RegEx)
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            email.classList.add('is-invalid');
            isValid = false;
        } else {
            email.classList.remove('is-invalid');
            email.classList.add('is-valid');
        }

        // Валідація повідомлення
        if (message.value.length < 10) {
            message.classList.add('is-invalid');
            isValid = false;
        } else {
            message.classList.remove('is-invalid');
            message.classList.add('is-valid');
        }

        // Валідація чекбоксу
        if (!terms.checked) {
            terms.classList.add('is-invalid');
            isValid = false;
        } else {
            terms.classList.remove('is-invalid');
        }

        // Якщо все добре
        if (isValid) {
            alert('Дякуємо! Форма успішно відправлена.');
            form.reset();
            // Прибираємо зелені рамки
            [email, message, terms].forEach(el => el.classList.remove('is-valid'));
        }
    });
});