document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            const emailInput = document.getElementById('email').value.trim();
            const passwordInput = document.getElementById('password').value;

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(emailInput)) {
                alert('Por favor, insira um e-mail válido.');
                return;
            }

            if (passwordInput.length < 6) {
                alert('A senha deve ter pelo menos 6 caracteres.');
                return;
            }

            console.log('Autenticando usuário no ecommerce-compra-tudo...', { email: emailInput });
            alert('Login efetuado com sucesso!');
        });
    }
});