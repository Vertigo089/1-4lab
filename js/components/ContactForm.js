export default class ContactForm {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    render() {
        if (!this.container) return;

        this.container.innerHTML = `
            <main>
                <h1 class="title title--main">Обратная связь</h1>

                <form class="contact-form" id="contact-form">

                    <div class="form-group">
                        <label for="fio">ФИО</label>
                        <input type="text" id="fio" name="fio" placeholder="Иванов Иван Иванович" required>
                    </div>

                    <div class="form-group">
                        <label for="desired-date">Желаемая дата связи</label>
                        <input type="date" id="desired-date" name="desired-date" required>
                    </div>

                    <div class="form-group">
                        <label for="email">Электронная почта</label>
                        <input type="email" id="email" name="email" placeholder="example@mail.ru" required>
                    </div>

                    <div class="form-group">
                        <label for="phone">Номер телефона</label>
                        <input type="tel" id="phone" name="phone" maxlength="11" required>
                    </div>

                    <div class="form-group">
                        <label for="photo-upload">Загрузить фотографию</label>
                        <input type="file" id="photo-upload" accept="image/*">
                        <img class="preview js-preview">
                    </div>

                    <div class="form-group">
                        <label for="message">Сообщение (необязательно)</label>
                        <textarea id="message" rows="4" placeholder="Расскажите о вашем проекте"></textarea>
                    </div>

                    <button type="submit" class="submit-btn">Отправить</button>

                </form>

                <div id="modal" class="modal">
                    <div class="modal-content">
                        <span id="close-modal">&times;</span>
                        <h2>Заявка отправлена</h2>
                        <p>Спасибо! Мы свяжемся с вами в ближайшее время.</p>
                    </div>
                </div>
            </main>
        `;

        this.init();
    }

    init() {
        this.fioInput = document.getElementById('fio');
        this.phoneInput = document.getElementById('phone');
        this.dateInput = document.getElementById('desired-date');
        this.photoInput = document.getElementById('photo-upload');
        this.emailInput = document.getElementById('email');
        this.preview = document.querySelector('.js-preview');
        this.form = document.getElementById('contact-form');
        this.modal = document.getElementById('modal');
        this.closeModal = document.getElementById('close-modal');

        this.initFioValidation();
        this.initPhoneValidation();
        this.initDateValidation();
        this.initEmailValidation();
        this.initPhotoPreview();
        this.initModal();
        this.initSubmit();
    }

    initModal() {
        this.closeModal.addEventListener('click', () => this.modal.classList.remove('show'));

        this.modal.addEventListener('click', e => {
            if (e.target === this.modal) this.modal.classList.remove('show');
        });
    }

    initFioValidation() {
        this.fioInput.addEventListener('input', () => {
            this.fioInput.value = this.fioInput.value.replace(/[^А-Яа-яЁё\s]/g, '');
            const reg = /^[А-Яа-яЁё]+\s[А-Яа-яЁё]+\s[А-Яа-яЁё]+$/;
            this.fioInput.style.borderColor = reg.test(this.fioInput.value) ? 'green' : 'red';
        });
    }

    initPhoneValidation() {
        this.phoneInput.addEventListener('input', () => {
            this.phoneInput.value = this.phoneInput.value.replace(/\D/g, '');
            const reg = /^(8\d{10}|7\d{10})$/;
            this.phoneInput.style.borderColor = reg.test(this.phoneInput.value) ? 'green' : 'red';
        });
    }

    initDateValidation() {
        this.dateInput.addEventListener('input', () => {
            const selectedDate = new Date(this.dateInput.value);
            const today = new Date();
            today.setHours(0,0,0,0);
            this.dateInput.style.borderColor = selectedDate >= today ? 'green' : 'red';
        });
    }

    initEmailValidation() {
        const emailRegex = /^[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/;

        this.emailInput.addEventListener('input', () => {
            this.emailInput.style.borderColor = emailRegex.test(this.emailInput.value.trim()) ? 'green' : 'red';
        });
    }

    initPhotoPreview() {
        this.photoInput.addEventListener('change', () => {
            const file = this.photoInput.files[0];

            if (!file) return;

            if (!file.type.startsWith('image/')) {
                alert('Можно загружать только изображения');
                this.photoInput.value = '';
                this.preview.src = '';
                return;
            }

            this.preview.src = URL.createObjectURL(file);
        });
    }

    initSubmit() {
        const emailRegex = /^[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/;

        this.form.addEventListener('submit', e => {
            e.preventDefault();

            const fioValid = /^[А-Яа-яЁё]+\s[А-Яа-яЁё]+\s[А-Яа-яЁё]+$/.test(this.fioInput.value);
            const phoneValid = this.phoneInput.value.length === 11;
            const emailValid = emailRegex.test(this.emailInput.value.trim());

            const selectedDate = new Date(this.dateInput.value);
            const today = new Date();
            today.setHours(0,0,0,0);

            const dateValid = selectedDate >= today;

            if (fioValid && phoneValid && emailValid && dateValid) {
                this.modal.classList.add('show');
                this.form.reset();
            } else {
                alert('Заполните поля правильно');
            }
        });
    }
}