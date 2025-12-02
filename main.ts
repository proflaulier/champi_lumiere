let strip = neopixel.create(DigitalPin.P0, 30, NeoPixelMode.RGB)
let intensite = 100
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        intensite = Math.constrain(intensite + 1, 0, 255)
    }
    if (input.buttonIsPressed(Button.B)) {
        intensite = Math.constrain(intensite - 1, 0, 255)
    }
    strip.showColor(neopixel.rgb(intensite, intensite, intensite))
})
