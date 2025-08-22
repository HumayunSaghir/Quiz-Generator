// Step 4: Show data on display
function showOnDisplay(){
    result = displayQuestionAndGetResult()
    showRoundAndScore(currentRound, currentScore)
}


// Step 5 : Main game controlling function
function startRound(inputValue, result){
    let status = checkEndCondition(currentRound)
    let correctness = compare(result, inputValue)
    
    if(correctness == true){
            currentScore = currentScore + 1
    }

    if(status === true){
        // Game End Code!
        endGame()
        return
    }

    else{

        // Show response on the screen.
        showResponse(correctness)

        // Update the remaining variables
        myInput.value = ""
        currentRound = currentRound + 1

        // Call for displaying next question
        showOnDisplay()
        
    }
}

// Step 6: End your game.
function endGame(){
    // myInput.remove()
    myInput.style.display = 'none'
    // displayQuestion.remove()
    displayQuestion.style.display = 'none'
    // submitButton.remove()
    submitButton.style.display = 'none'
    // roundNumber.remove()
    roundNumber.style.display = 'none'
    // score.remove()
    score.style.display = 'none'

    response.innerText = `GAME HAS BEEN ENDED! Your Score: ${currentScore}`

    // Check if user wants to play again.
    playAgain.innerText = "PlayAgain"
    return
}

// Step 7: Show round and score
function showRoundAndScore(currentRound, currentScore){
    score.innerText = `Current Score: ${currentScore}`
    roundNumber.innerText = `Round Number: ${currentRound}`
}

// Step 8: Show response on the screen
function showResponse(status){
    if(status === true){
        response.innerText = "Correct"
        return
    }
    else{
        response.innerHTML = "Incorrect"
    }

    return
}

// Step 9: Compare input values and result
function compare(result, value){
    if(result == value){
        return true
    }

    return false
}

// Step 10 : Generate operator.
function generateOperator(){
    let min = 1
    let max = 4
    let randNum = Math.floor(Math.random() * (max - min + 1) + min)
    let myChar = undefined

    switch (randNum) {
        case 1:
            myChar = '+'
            break;

        case 2:
            myChar = '-'
            break;

        case 3:
            myChar = '*'
            break;

        case 4:
            myChar = '/'
            break;
    
        default:
            break;
    }

    return myChar
}


// Step 11: Checking game ending condition
function checkEndCondition(currentRound){
    if(currentRound >= 10){
        return true
    }
    else{
        return false
    }
}

// Step 12: Display question and get the result of question
function displayQuestionAndGetResult(){
    // Generate Operator
    let opr =  generateOperator()

    // Show question in the display!
    let min = 1
    let max = 10
    let randNum1 = Math.floor(Math.random() * (max - min + 1) + min)
    let randNum2 = Math.floor(Math.random() * (max - min + 1) + min)

    displayQuestion.innerText = `${randNum1} ${opr} ${randNum2} == ?`
    let myResult = getResult(randNum1, randNum2, opr)

    return myResult

}

// Step 13: Get result function
function getResult(num1, num2, opr){
    let ans = undefined

    switch (opr) {
        case '+':
            ans = num1 + num2
            break;

        case '-':
            ans = num1 - num2
            break;

        case '*':
            ans = num1 * num2
            break;

        case '/':
            ans = num1 / num2
            break;
    
        default:
            break;
    }

    return ans
}


// ---------------------------------------------------------------------------------------------------------------------------------

// Step 1:Target your elements.
let displayQuestion = document.querySelector('.displayQuestion')
let myInput = document.querySelector('.myInput')
let submitButton = document.querySelector('.submitButton')
let roundNumber = document.querySelector('.roundNumber')
let score = document.querySelector('.score')
let form = document.querySelector('form')
let response = document.querySelector('.response')
let playAgain = document.querySelector('.playAgain')

// Step 2:Initialize variables.
let currentRound = 1
let currentScore = 0
let inputValue = undefined
let result = undefined
let opr = undefined
let gameControl = true

// Function calls1
showOnDisplay()

// Step 3 : Add event listner on form
form.addEventListener('submit', function(e){
    e.preventDefault()
    inputValue = parseInt(myInput.value)
    startRound(inputValue, result)
})

// Step 14: Check if user want to play again
playAgain.addEventListener('click', function(){
    response.innerText = ""
    myInput.style.display = 'block'
    displayQuestion.style.display = 'flex'
    submitButton.style.display = 'block'
    roundNumber.style.display = 'block'
    score.style.display = 'block'
    myInput.value = ""

    playAgain.innerHTML = ""
    currentRound = 1
    currentScore = 0
    inputValue = undefined
    result = undefined
    opr = undefined
    opr = undefined
    gameControl = true
    showOnDisplay()
})