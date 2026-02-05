const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.querySelector('.container');

// For desktop/larger screens
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// For mobile screens (show/hide forms)
const signInMobile = document.getElementById('signInMobile');
const signUpMobile = document.getElementById('signUpMobile');

if (signInMobile && signUpMobile) { // Check if elements exist (they only do on mobile)
    signInMobile.addEventListener('click', () => {
        container.classList.remove("right-panel-active");
    });

    signUpMobile.addEventListener('click', () => {
        container.classList.add("right-panel-active");
    });
}