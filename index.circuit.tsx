import { ESP32_S3_WROOM_1_N8R2 } from "./imports/ESP32_S3_WROOM_1_N8R2/ESP32_S3_WROOM_1_N8R2"

export default () => (
  <board width="60mm" height="50mm">
    <net name="GND" isGroundNet />
    <net name="V3_3" isPowerNet />

    {/* ماژول ESP32-S3 در لبه بالای برد تا آنتن WiFi بدون تداخل مس باشد */}
    <ESP32_S3_WROOM_1_N8R2 name="U1" pcbX={0} pcbY={10} />

    {/* خازن‌های دکوپلاژ تغذیه 3.3V نزدیک پایه 2 */}
    <capacitor name="C1" capacitance="10uF" footprint="0805" pcbX={-15} pcbY={17} />
    <capacitor name="C2" capacitance="100nF" footprint="0603" pcbX={-15} pcbY={14} />

    {/* مدار استاندارد Power-On Reset برای پایه EN (طبق دیتاشیت Espressif) */}
    <resistor name="R1" resistance="10k" footprint="0603" pcbX={-15} pcbY={10} />
    <capacitor name="C3" capacitance="1uF" footprint="0603" pcbX={-15} pcbY={7} />

    {/* نشانگر تغذیه 3.3V */}
    <resistor name="R2" resistance="1k" footprint="0603" pcbX={16} pcbY={12} />
    <led name="LED1" color="green" footprint="0603" pcbX={16} pcbY={8} />

    {/* هدر ۶ پین موقت برای تغذیه و پروگرام/دیباگ */}
    <pinheader
      name="J1"
      pinCount={6}
      pitch="2.54mm"
      showSilkscreenPinLabels
      pinLabels={["3V3", "GND", "EN", "IO0", "TX", "RX"]}
      pcbX={0}
      pcbY={-16}
    />

    {/* اتصالات زمین و تغذیه ESP32-S3 (شامل پد حرارتی وسط) */}
    <trace from=".U1 > .pin1" to="net.GND" />
    <trace from=".U1 > .pin40" to="net.GND" />
    <trace from=".U1 > .pin41" to="net.GND" />
    <trace from=".U1 > .pin2" to="net.V3_3" />

    {/* اتصالات دکوپلاژ */}
    <trace from=".C1 > .pin1" to="net.V3_3" />
    <trace from=".C1 > .pin2" to="net.GND" />
    <trace from=".C2 > .pin1" to="net.V3_3" />
    <trace from=".C2 > .pin2" to="net.GND" />

    {/* اتصالات ریست EN */}
    <trace from=".R1 > .pin1" to="net.V3_3" />
    <trace from=".R1 > .pin2" to=".U1 > .pin3" />
    <trace from=".C3 > .pin1" to=".U1 > .pin3" />
    <trace from=".C3 > .pin2" to="net.GND" />

    {/* اتصالات LED تغذیه */}
    <trace from=".R2 > .pin1" to="net.V3_3" />
    <trace from=".R2 > .pin2" to=".LED1 > .anode" />
    <trace from=".LED1 > .cathode" to="net.GND" />

    {/* اتصالات هدر دیباگ */}
    <trace from=".J1 > .pin1" to="net.V3_3" />
    <trace from=".J1 > .pin2" to="net.GND" />
    <trace from=".J1 > .pin3" to=".U1 > .pin3" />
    <trace from=".J1 > .pin4" to=".U1 > .pin27" />
    <trace from=".J1 > .pin5" to=".U1 > .pin37" />
    <trace from=".J1 > .pin6" to=".U1 > .pin36" />
  </board>
)