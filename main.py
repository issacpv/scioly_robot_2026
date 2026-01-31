def turnLeft():
    fwdMotors.drive(41, 49, 2326)
def move_half():
    fwdMotors.drive(86.6, -100, 2072.5)

def on_button_pressed_a():
    turnRight()
    move_half()
    turnLeft()
input.on_button_pressed(Button.A, on_button_pressed_a)

def turnRight():
    fwdMotors.drive(41.6, 50, 772)

def on_button_pressed_ab():
    pass
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def move_one():
    fwdMotors.drive(87, -100, 4145)

def on_button_pressed_b():
    pass
input.on_button_pressed(Button.B, on_button_pressed_b)

basic.show_leds("""
    # . . . #
    # . . . #
    . # . # .
    . # . # .
    . . # . .
    """)
fwdMotors.setup_driving(fwdMotors.left_servo, fwdMotors.right_servo)