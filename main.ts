function turnLeft () {
    fwdMotors.drive(-100, -99, 460)
    fwdMotors.drive(0, 0, 200)
}
function moveHalf () {
    fwdMotors.drive(89, -100, 1100)
    fwdMotors.drive(0, 0, 200)
}
input.onButtonPressed(Button.A, function () {
    move()
    move()
    turnRight()
    turnLeft()
    move()
    move()
})
function turnRight () {
    fwdMotors.drive(100, 99, 460)
    fwdMotors.drive(0, 0, 200)
}
input.onButtonPressed(Button.AB, function () {
	
})
input.onButtonPressed(Button.B, function () {
	
})
function move () {
    fwdMotors.drive(89, -100, 2200)
    fwdMotors.drive(0, 0, 200)
}
fwdMotors.setupDriving(
fwdMotors.leftServo,
fwdMotors.rightServo
)
basic.showLeds(`
    # . . . #
    # . . . #
    . # . # .
    . # . # .
    . . # . .
    `)
