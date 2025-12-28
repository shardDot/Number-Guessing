const gameWrapper = document.querySelector('.game-wrapper')
const startBtn = document.querySelector('#start-btn')

startBtn.addEventListener('click', startGame)

function startGame() {
    const randomNumber = getRandomNumber()
    gameWrapper.innerHTML = `
        <input id="guess-input" type="number" placeholder="..." max="4">
        <button id="submit-btn">Submit</button>
        <p id="status">Let's Go!</p>
    `

    const guessInput = document.querySelector('#guess-input')
    const submitBtn = document.querySelector('#submit-btn')
    const status = document.querySelector("#status")

    guessInput.addEventListener('input', (e) => {
        e.target.value.length > 4 ? e.target.value = 0 : false
    })

    submitBtn.addEventListener('click', () => {
        if(guessInput.value < randomNumber) {
            status.textContent = "O numero eh maior q isso ⬆️"
        }
        else if (guessInput.value > randomNumber) {
            status.textContent = "O numero eh menor q isso ⬇️"
        }
        else {
            status.textContent = "Voce acertou haha! ❤️"
        }

        guessInput.value = ''
    })
}

const getRandomNumber = () => {
    return Math.floor(Math.random() * 100)
}