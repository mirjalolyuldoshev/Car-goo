const btn = document.querySelector('#btn')

const moveCar = () => {
    const car = document.querySelector('.car')
    let postion = 0

    const animationId = setInterval(moving, 10)

    function moving() {
        if (postion === 1700) {
            clearInterval(animationId)
        }else {
            postion++
            car.style.left = postion + 'px'
        }
    }
}

btn.addEventListener('click', moveCar)