let strip: neopixel.Strip = null
let range: neopixel.Strip = null
input.onButtonPressed(Button.A, function () {
    strip.showColor(neopixel.colors(NeoPixelColors.Green))
    led.plot(3, 3)
    record.playAudio(record.BlockingState.Blocking)
    strip.showColor(neopixel.colors(NeoPixelColors.White))
})
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    basic.showString("RECORD IN 3 2 1")
    strip.showColor(neopixel.colors(NeoPixelColors.Blue))
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    record.startRecording(record.BlockingState.Blocking)
    record.setMicGain(record.AudioLevels.High)
    strip.showColor(neopixel.colors(NeoPixelColors.White))
})
input.onLogoEvent(TouchButtonEvent.Released, function () {
    strip.showColor(neopixel.colors(NeoPixelColors.White))
})
input.onButtonPressed(Button.B, function () {
    if (record.audioStatus(record.AudioStatus.Playing)) {
        strip.showColor(neopixel.colors(NeoPixelColors.Yellow))
        basic.showLeds(`
            . . . . .
            . . . . #
            . . . # .
            # . # . .
            . # . . .
            `)
    } else {
        strip.showColor(neopixel.colors(NeoPixelColors.Red))
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            # . . . #
            `)
        music.play(music.stringPlayable("C5 G - - - - - - ", 120), music.PlaybackMode.UntilDone)
    }
    strip.showColor(neopixel.colors(NeoPixelColors.White))
    basic.clearScreen()
})
input.onPinPressed(TouchPin.P1, function () {
    strip.showRainbow(1, 360)
})
basic.forever(function () {
    strip = neopixel.create(DigitalPin.P0, 8, NeoPixelMode.RGB)
    range = strip.range(0, 8)
})
