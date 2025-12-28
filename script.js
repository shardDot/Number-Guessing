const guessInput = document.querySelector('#guess-input')

guessInput.addEventListener('input', (e) => {
    e.target.value.length > 4 ? e.target.value = 0 : false
})
