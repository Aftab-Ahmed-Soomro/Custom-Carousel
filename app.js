const slides = document.querySelectorAll(".slide") // querySelectorAll --> finds all that matches the same class
var counter = 0
// console.log(slides)

slides.forEach((slide, index) => {
    slide.style.left = `${index * 100}%`
})

const slideImage = () => {
    slides.forEach((slide) => {
        slide.style.transform = `translateX(-${counter * 100}%)`
    })
}

const goNext = () => {
    // without looping

    // if (counter < slides.length - 1) {
    //     counter++
    //     slideImage()
    // }

    // with looping

    counter = (counter + 1) % slides.length
    slideImage()
}

const goPrev = () => {
    // with looping

    // if (counter > 0) {
    //     counter--
    //     slideImage()
    // }

    // with looping

    counter = (counter - 1 + slides.length) % slides.length
    slideImage()
}