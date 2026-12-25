


function StartGame() {

    const btn = document.getElementById('btn')

    const bol1 = document.getElementById('boll1')
    const bol2 = document.getElementById('boll2')
    const bol3 = document.getElementById('boll3')

    const cup1 = document.getElementById('cup-a')
    const cup2 = document.getElementById('cup-b')
    const cup3 = document.getElementById('cup-c')

    const intro = document.getElementById('intro')

    const winner = document.getElementById('winner')
    const fail = document.getElementById('fail')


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


    intro.innerHTML = 'Choose the cup to see the result'
    btn.style.display = 'none'


    cup1.addEventListener('click', (event) => {
        Animation()

        setTimeout(() => {
            if (randomNumber <= 3) {
                console.log('Your ware right sir')
                winner.style.display = 'flex'
            } else {
                console.log('you are wrong sir')
                fail.style.display = 'flex'
            }
        }, 1800);

    })

    cup2.addEventListener('click', (event) => {
        Animation()

        setTimeout(() => {
            if (randomNumber <= 6 && randomNumber > 3) {
                console.log('Your ware right sir')
                 winner.style.display = 'flex'
            } else {
                console.log('you are wrong sir')
                fail.style.display = 'flex'
            }
        }, 1800);


    })

    cup3.addEventListener('click', (event) => {
        Animation()

        setTimeout(() => {
            if (randomNumber > 6) {
                console.log('Your ware right sir')
                 winner.style.display = 'flex'
            } else {
                console.log('you are wrong sir')
                fail.style.display = 'flex'
            }
        }, 1800);

    })


    function Animation() {
        if (randomNumber <= 3) {
            cup1.classList.add('animate')
        } else if (randomNumber <= 6 && randomNumber > 3) {
            cup2.classList.add('animate')
        } else {
            cup3.classList.add('animate')
        }
    }



}



