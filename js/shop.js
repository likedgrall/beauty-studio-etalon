// Получаем элементы форм и кнопок
const formWrapper = document.querySelector('.form-wrapper');
const registerForm = document.querySelector('.register-form');
const loginForm = document.querySelector('.login-form');
const switchToLoginBtn = document.querySelector('.switch-to-login');
const switchToRegisterBtn = document.querySelector('.switch-to-register');
const closeFormButton = document.querySelector('.close-form-button');

// Функция для переключения на форму входа
function switchToLogin() {
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
}

// Функция для переключения на форму регистрации
function switchToRegister() {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
}

// Функция для скрытия формы
function hideForm() {
    formWrapper.classList.add('hiding');
    setTimeout(() => {
        formWrapper.style.display = 'none';
        formWrapper.classList.remove('hiding');
    }, 300); // Время должно совпадать с длительностью transition в CSS
}

// Добавляем обработчики событий для кнопок переключения
switchToLoginBtn.addEventListener('click', switchToLogin);
switchToRegisterBtn.addEventListener('click', switchToRegister);

// Добавляем обработчик события для кнопки закрытия
closeFormButton.addEventListener('click', hideForm);

// Обновляем существующий обработчик события для form-wrapper
formWrapper.addEventListener('click', (event) => {
    if (event.target === formWrapper) {
        hideForm();
    }
});

// Предотвращаем скрытие формы при клике на сами формы
registerForm.addEventListener('click', (event) => event.stopPropagation());
loginForm.addEventListener('click', (event) => event.stopPropagation());

// Функция для показа формы (добавьте эту функцию, если её еще нет)
function showForm() {
    formWrapper.style.display = 'flex';
    // Используем setTimeout, чтобы дать браузеру время применить стиль display: flex
    setTimeout(() => {
        formWrapper.classList.remove('hiding');
    }, 10);
}

// Пример использования функции showForm (замените на соответствующий триггер в вашем коде)
// document.querySelector('#show-form-button').addEventListener('click', showForm);

// Получаем все кнопки переключения видимости пароля
const togglePasswordButtons = document.querySelectorAll('.toggle-password');

// Функция для переключения видимости пароля
function togglePasswordVisibility(event) {
    const button = event.currentTarget;
    const input = button.previousElementSibling;
    const icon = button.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Добавляем обработчики событий для кнопок переключения видимости пароля
togglePasswordButtons.forEach(button => {
    button.addEventListener('click', togglePasswordVisibility);
});

const loginButton = document.querySelector(".login");
const registerButton = document.querySelector(".register");

// Получаем элементы
const nameInput = document.querySelector('#name-input');
const nameInstruction = document.querySelector("#nameInstruction");
const emailInstruction = document.querySelector("#emailInstuctio");
const passwordInputRegister = document.querySelector('#password-input');
const passwordInstruction = document.querySelector('#passwordInstruction');

// Функция для показа/скрытия инструкции
function toggleInstruction(input, instruction, min, max) {
    console.log(input, instruction)
    // instruction.innerText = 'Имя может содержать от 3 до 10 символов';
    if (input.value.length > max || input.value.length < min) {
        instruction.classList.add('visible');
        //добавить класс кнопке регистрации чтобы она неактивной была
    } else {
        instruction.classList.remove('visible');
    }
}


// Обработчик события ввода
nameInput.addEventListener('input', () => {
    toggleInstruction(nameInput, nameInstruction, 3, 10);
});

passwordInputRegister.addEventListener('input', () => {
    console.log("1")
    toggleInstruction(passwordInputRegister, passwordInstruction, 8, 16);

});


registerButton.onclick = function() {
    if (nameInstruction.classList.contains("visible") || emailInstruction.classList.contains("visible") || passwordInstruction.classList.contains('visible')) {
        console.log("1")
        return
    }
    const userName = nameInput.value;
    const userEmail = document.querySelector("#email-input").value;
    const userPassword = document.querySelector("#password-input").value;
    if (userName == "" || userEmail == "" || userPassword == "") {
        alert("Заполните форму!");
        return
    }

    if (localStorage.getItem(userName)) {
        console.log("ок")
        nameInstruction.innerText = "Это имя уже занято";
        nameInstruction.classList.add('visible');
        
    }
    else {
        for (let i = 0; i < localStorage.length; i++) {
            // Получаем ключ текущего элемента
            const key = localStorage.key(i);
    
            // Получаем значение текущего элемента
            const userObject = JSON.parse(localStorage.getItem(key));

            if (userEmail == userObject.userEmail) {
                emailInstruction.innerText = "Эта почта уже занята";
                emailInstruction.classList.add('visible');
                return
            }
        }
        const newUserObject = {
            userName: userName,
            userEmail: userEmail,
            userPassword: userPassword,
        }
        localStorage.setItem(newUserObject.userName, JSON.stringify(newUserObject))
        alert("Вы успешно зарегистрировались!")
        document.querySelector(".login-form").reset();
        formWrapper.classList.add("hiding");

        // const nameProfile = document.querySelector('#userName')
        // nameProfile = nameInput.innerText;
    }
}

loginButton.onclick = function() {
    const userName = document.querySelector("#login-name").value;
    const userPassword = document.querySelector("#login-password").value;

    if (userName !== "") {
        if (localStorage.getItem(userName)) {
            const userObject = JSON.parse(localStorage.getItem(userName))
            console.log(userObject)
            if (userPassword == userObject.userPassword) {
                alert("Вы успешно вошли!")
                document.querySelector(".login-form").reset();
                formWrapper.classList.add("hiding");
            } else {
                alert("Неправильный пароль")
            }
        } else {
            alert("Пользователь с таким именем не найден")
        }
    } else {
        alert("Введите имя")
    }
}


