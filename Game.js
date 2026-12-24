


function StartGame() {

    const bol1 = document.getElementById('boll1')
    const bol2 = document.getElementById('boll2')
    const bol3 = document.getElementById('boll3')

    const randomNumber = Math.random() * 10

    if (randomNumber <= 3) {
        bol1.style.visibility = 'visible'
        console.log(randomNumber + " " + 'card1')


    } else if (randomNumber <= 6) {
        bol2.style.visibility = 'visible'
        console.log(randomNumber + " " + 'card2')
        

    } else {
        bol3.style.visibility = 'visible'
        console.log(randomNumber + " " + 'card3')
    }

    
}



