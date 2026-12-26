let velocidadDerecha = 0
let velocidadIzquierda = 0
let correccion = 0
let error = 0
let x = 160
let velocidadBase = 25
maqueenPlusV2.I2CInit()
huskylens.initI2c()
huskylens.initMode(protocolAlgorithm.ALGORITHM_LINE_TRACKING)
basic.pause(1500)
basic.forever(function () {
    huskylens.request()
    if (huskylens.isAppear_s(HUSKYLENSResultType_t.HUSKYLENSResultArrow)) {
        x = huskylens.readArrow_s(Content4.xOrigin)
        error = x - 160
        correccion = error * 0.35
        if (correccion > 18) {
            correccion = 18
        }
        if (correccion < -18) {
            correccion = -18
        }
        velocidadIzquierda = velocidadBase + correccion
        velocidadDerecha = velocidadBase - correccion
        if (velocidadIzquierda < 8) {
            velocidadIzquierda = 8
        }
        if (velocidadDerecha < 8) {
            velocidadDerecha = 8
        }
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, velocidadIzquierda)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Forward, velocidadDerecha)
    } else {
        maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
    }
    basic.pause(80)
})
