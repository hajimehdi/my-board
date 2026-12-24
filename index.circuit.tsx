import { AO3400A } from "./imports/AO3400A/AO3400A"
import { AO3401A } from "./imports/AO3401A/AO3401A"
import { A_1N4148 } from "./imports/A_1N4148/A_1N4148"
import { A_1N5408 } from "./imports/A_1N5408/A_1N5408"
import { A_1N5819WS } from "./imports/A_1N5819WS/A_1N5819WS"
import { A_1N5822 } from "./imports/A_1N5822/A_1N5822"
import { BC547_TA_RANGE_200_450_ } from "./imports/BC547_TA_RANGE_200_450_/BC547_TA_RANGE_200_450_"
import { BLM18AG601SN1D } from "./imports/BLM18AG601SN1D/BLM18AG601SN1D"
import { CC1H104MC1FD3F6C10MF } from "./imports/CC1H104MC1FD3F6C10MF/CC1H104MC1FD3F6C10MF"
import { ERS1CM471F12OT } from "./imports/ERS1CM471F12OT/ERS1CM471F12OT"
import { IR333C_A } from "./imports/IR333C_A/IR333C_A"
import { KF301_5_0_2P } from "./imports/KF301_5_0_2P/KF301_5_0_2P"
import { KH_6X6X6H_STM } from "./imports/KH_6X6X6H_STM/KH_6X6X6H_STM"
import { KS107M016D07RR0VH2FP0 } from "./imports/KS107M016D07RR0VH2FP0/KS107M016D07RR0VH2FP0"
import { MF1_4W_100K_1__OT26 } from "./imports/MF1_4W_100K_1__OT26/MF1_4W_100K_1__OT26"
import { MF1_4W_1K_1__ST52 } from "./imports/MF1_4W_1K_1__ST52/MF1_4W_1K_1__ST52"
import { MPZ2012S601AT000 } from "./imports/MPZ2012S601AT000/MPZ2012S601AT000"
import { P6KE18A_A0G } from "./imports/P6KE18A_A0G/P6KE18A_A0G"
import { RD_1_4W_47R_J_T_B_A1 } from "./imports/RD_1_4W_47R_J_T_B_A1/RD_1_4W_47R_J_T_B_A1"
import { SI4435DY_UMW_ } from "./imports/SI4435DY_UMW_/SI4435DY_UMW_"
import { SMD1812_300C_30V } from "./imports/SMD1812_300C_30V/SMD1812_300C_30V"
import { SS12D00G6 } from "./imports/SS12D00G6/SS12D00G6"
import { USBLC6_2SC6 } from "./imports/USBLC6_2SC6/USBLC6_2SC6"

/**
 * فاصله مرکز تا مرکز دو ردیف هدر ۲۲ پایه برد ESP32-S3-N16R8:
 * - بردهای دو پورت Type-C کلون رایج بازار: 25.4mm (1.0 inch)
 * - برد اصلی Espressif DevKitC-1: 22.86mm (0.9 inch)
 * قبل از سفارش PCB حتماً برد فیزیکی خودتان را با خط‌کش یا کولیس اندازه بگیرید.
 */
const ESP_ROW_SPACING_MM = 25.4
const ESP_CENTER_Y = 14

export default () => (
  <board width="72mm" height="138mm" borderRadius="5mm" routeRemaining={true}>
    {/* =====================================================================
        0. سوراخ‌های پیچ M2.5 در چهار گوشه برد (مرجع تراز قاب سه‌بعدی OpenSCAD)
       ===================================================================== */}
    <hole diameter="2.7mm" pcbX={-32} pcbY={64.5} />
    <hole diameter="2.7mm" pcbX={32} pcbY={64.5} />
    <hole diameter="2.7mm" pcbX={-32} pcbY={-64.5} />
    <hole diameter="2.7mm" pcbX={32} pcbY={-64.5} />

    {/* =====================================================================
        1. نمایشگر رنگی 2.4 اینچ SPI ILI9341 — نصب روی سمت جلو (FRONT)
           گذرگاه SPI2 اختصاصی و پرسرعت | RESET به SYS_RST | بک‌لایت PWM با AO3401A
       ===================================================================== */}
    <pinheader
      name="J_TFT"
      pinCount={14}
      pitch="2.54mm"
      gender="female"
      pcbX={0}
      pcbY={55.5}
      pcbRotation={180}
      pinLabels={[
        "VCC",
        "GND",
        "CS",
        "RESET",
        "DC",
        "SDI_MOSI",
        "SCK",
        "LED_BL",
        "SDO_MISO",
        "T_CLK",
        "T_CS",
        "T_DIN",
        "T_DO",
        "T_IRQ",
      ]}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.GND",
        pin3: "net.TFT_CS",
        pin4: "net.SYS_RST",
        pin5: "net.TFT_DC",
        pin6: "net.TFT_MOSI",
        pin7: "net.TFT_SCK",
        pin8: "net.TFT_BL",
      }}
    />

    <capacitor
      name="C_TFT"
      capacitance="100nF"
      footprint="0805"
      pcbX={22}
      pcbY={59.5}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.GND",
      }}
    />

    <AO3401A
      name="Q_BL"
      pcbX={-14}
      pcbY={49.5}
      connections={{
        G: "net.TFT_BL_PWM",
        S: "net.V3_3",
        D: "net.TFT_BL",
      }}
    />

    <resistor
      name="R_BL_PU"
      resistance="100k"
      footprint="0805"
      pcbX={-8}
      pcbY={49.5}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.TFT_BL_PWM",
      }}
    />

    {/* هدر تله‌متری I2C ۵ پین (MAX17048 و INA219 به همراه ورودی مستقیم PROBE_IN) */}
    <pinheader
      name="J_TELEM"
      pinCount={5}
      pitch="2.54mm"
      gender="female"
      pcbX={6}
      pcbY={49.5}
      pcbRotation={0}
      pinLabels={["GND", "V3_3", "I2C_SDA", "I2C_SCL", "PROBE_IN"]}
      connections={{
        pin1: "net.GND",
        pin2: "net.V3_3",
        pin3: "net.I2C_SDA",
        pin4: "net.I2C_SCL",
        pin5: "net.PROBE_IN",
      }}
    />

    <pinheader
      name="J_TEMP"
      pinCount={4}
      pitch="2.54mm"
      gender="female"
      pcbX={0}
      pcbY={44.5}
      pcbRotation={0}
      pinLabels={["GND", "V3_3", "I2C_SDA", "I2C_SCL"]}
      connections={{
        pin1: "net.GND",
        pin2: "net.V3_3",
        pin3: "net.I2C_SDA",
        pin4: "net.I2C_SCL",
      }}
    />

    {/* مقاومت‌های Pull-Up خارجی 4.7k گذرگاه I2C روی ریل V3_3 */}
    <resistor
      name="R_I2C_SDA"
      resistance="4.7k"
      footprint="0805"
      pcbX={10}
      pcbY={44.5}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.I2C_SDA",
      }}
    />

    <resistor
      name="R_I2C_SCL"
      resistance="4.7k"
      footprint="0805"
      pcbX={14.5}
      pcbY={44.5}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.I2C_SCL",
      }}
    />

    {/* =====================================================================
        2. سوکت برد 44 پایه ESP32-S3-N16R8 — نصب از پشت برد (BACK)
           - SPI2 اختصاصی نمایشگر: GPIO6 (SCK), GPIO7 (MOSI), GPIO4 (CS), GPIO5 (DC)
           - SPI3 مجزای رادیوها و SD: GPIO12 (SCK), GPIO11 (MOSI), GPIO13 (MISO)
           - جمینگ دوگانه 2.4GHz: NRF1_CS (GPIO14) + NRF2_CS (GPIO1) + مشترک NRF_CE (GPIO18)
           - بی‌سیم دوطرفه SA818/DRA818 و کارتریج: UART ایزوله‌شده با انتخاب‌گر سخت‌افزاری
       ===================================================================== */}
    <pinheader
      name="J_ESP_J3"
      pinCount={22}
      pitch="2.54mm"
      gender="female"
      pcbX={-ESP_ROW_SPACING_MM / 2}
      pcbY={ESP_CENTER_Y}
      pcbRotation={270}
      pinLabels={[
        "GND_J3_1",
        "GPIO43_UART_TX",
        "GPIO44_UART_RX",
        "GPIO1_NRF2_CS",
        "GPIO2_IR_TX",
        "GPIO42_BTN_UP",
        "GPIO41_BTN_DOWN",
        "GPIO40_BTN_LEFT",
        "GPIO39_BTN_RIGHT",
        "GPIO38_BTN_OK",
        "GPIO37_PSRAM",
        "GPIO36_PSRAM",
        "GPIO35_PSRAM",
        "GPIO0_PTT_TRIG",
        "GPIO45_ALERT_PWM",
        "GPIO48_BTN_BACK",
        "GPIO47_IR_RX",
        "GPIO21_SD_CS",
        "GPIO20_USB_DP",
        "GPIO19_USB_DN",
        "GND_J3_2",
        "GND_J3_3",
      ]}
      connections={{
        pin1: "net.GND",
        pin2: "net.UART_TX",
        pin3: "net.UART_RX",
        pin4: "net.NRF2_CS",
        pin5: "net.IR_TX",
        pin6: "net.BTN_UP",
        pin7: "net.BTN_DOWN",
        pin8: "net.BTN_LEFT",
        pin9: "net.BTN_RIGHT",
        pin10: "net.BTN_OK",
        pin14: "net.PTT_TRIG",
        pin15: "net.ALERT_PWM",
        pin16: "net.BTN_BACK",
        pin17: "net.IR_RX",
        pin18: "net.SD_CS",
        pin19: "net.USB_DP",
        pin20: "net.USB_DN",
        pin21: "net.GND",
        pin22: "net.GND",
      }}
    />

    <pinheader
      name="J_ESP_J1"
      pinCount={22}
      pitch="2.54mm"
      gender="female"
      pcbX={ESP_ROW_SPACING_MM / 2}
      pcbY={ESP_CENTER_Y}
      pcbRotation={270}
      pinLabels={[
        "3V3_1",
        "3V3_2",
        "RST",
        "GPIO4_TFT_CS",
        "GPIO5_TFT_DC",
        "GPIO6_TFT_SCK",
        "GPIO7_TFT_MOSI",
        "GPIO15_TFT_BL",
        "GPIO16_CC_CS",
        "GPIO17_CC_GDO0",
        "GPIO18_NRF_CE",
        "GPIO8_I2C_SDA",
        "GPIO3_ONEWIRE",
        "GPIO46_V5_EN",
        "GPIO9_I2C_SCL",
        "GPIO10_BAT_ADC",
        "GPIO11_RF_MOSI",
        "GPIO12_RF_SCK",
        "GPIO13_RF_MISO",
        "GPIO14_NRF1_CS",
        "V5_NC",
        "GND_J1",
      ]}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.V3_3",
        pin3: "net.SYS_RST",
        pin4: "net.TFT_CS",
        pin5: "net.TFT_DC",
        pin6: "net.TFT_SCK",
        pin7: "net.TFT_MOSI",
        pin8: "net.TFT_BL_PWM",
        pin9: "net.CC1101_CS",
        pin10: "net.CC1101_GDO0",
        pin11: "net.NRF_CE",
        pin12: "net.I2C_SDA",
        pin13: "net.ONEWIRE",
        pin14: "net.V5_EN",
        pin15: "net.I2C_SCL",
        pin16: "net.BAT_ADC",
        pin17: "net.RF_MOSI",
        pin18: "net.RF_SCK",
        pin19: "net.RF_MISO",
        pin20: "net.NRF1_CS",
        pin22: "net.GND",
      }}
    />

    {/* =====================================================================
        3. لبه بالا (پشت برد):
           پورت 1-Wire / iButton + گیرنده VS1838B + دو دیود IR 940nm + درایور Q1 + پراب تستر
       ===================================================================== */}
    <pinheader
      name="J_1WIRE"
      pinCount={2}
      pitch="2.54mm"
      gender="male"
      pcbX={-23}
      pcbY={64.5}
      pcbRotation={0}
      pinLabels={["1W_DATA", "GND"]}
      connections={{
        pin1: "net.ONEWIRE",
        pin2: "net.GND",
      }}
    />

    <resistor
      name="R_1W_PU"
      resistance="4.7k"
      footprint="0805"
      pcbX={-23}
      pcbY={59.5}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.ONEWIRE",
      }}
    />

    <pinheader
      name="J_IR_RX"
      pinCount={3}
      pitch="2.54mm"
      gender="female"
      pcbX={-13}
      pcbY={64.5}
      pcbRotation={0}
      pinLabels={["OUT", "GND", "VCC"]}
      connections={{
        pin1: "net.IR_RX",
        pin2: "net.GND",
        pin3: "net.V3_3",
      }}
    />

    <IR333C_A name="D1" pcbX={-4} pcbY={64.5} pcbRotation={0} />
    <IR333C_A name="D2" pcbX={4} pcbY={64.5} pcbRotation={0} />

    <AO3400A
      name="Q1"
      pcbX={13}
      pcbY={64.5}
      pcbRotation={0}
      connections={{
        D: "net.IR_COL",
        G: "net.IR_BASE",
        S: "net.GND",
      }}
    />

    <resistor
      name="R_IR_PD"
      resistance="100k"
      footprint="0805"
      pcbX={13}
      pcbY={60}
      connections={{
        pin1: "net.IR_TX",
        pin2: "net.GND",
      }}
    />

    <pinheader
      name="J_PROBE"
      pinCount={2}
      pitch="2.54mm"
      gender="male"
      pcbX={23}
      pcbY={64.5}
      pcbRotation={0}
      pinLabels={["PROBE_IN", "GND"]}
      connections={{
        pin1: "net.PROBE_IN",
        pin2: "net.GND",
      }}
    />

    <trace from=".D1 > .anode" to="net.V5_AUX" />
    <trace from=".D1 > .cathode" to="net.IR_LED_MID" />
    <trace from=".D2 > .anode" to="net.IR_LED_MID" />
    <trace from=".D2 > .cathode" to="net.IR_LED_CATH" />

    {/* =====================================================================
        4. لبه سمت چپ (پشت برد):
           CC1101 (Sub-GHz) + ماژول بی‌سیم ۱ واتی SA818 (ریل ۴.۰ ولت 1N5408 + خازن 470uF + فیلتر میکروفن)
           + MicroSD + PN532 + کلید PTT/ماشه + هپتیک DRV2605L + مقسم باتری (افقی بدون تداخل)
       ===================================================================== */}
    <pinheader
      name="J_CC1101"
      pinCount={8}
      pitch="2.54mm"
      gender="female"
      pcbX={-31.5}
      pcbY={46}
      pcbRotation={90}
      pinLabels={["GND", "VCC", "GDO0", "CSN", "SCK", "MOSI", "MISO", "GDO2"]}
      connections={{
        pin1: "net.GND",
        pin2: "net.V3_3_RF",
        pin3: "net.CC1101_GDO0",
        pin4: "net.CC1101_CS",
        pin5: "net.RF_SCK",
        pin6: "net.RF_MOSI",
        pin7: "net.RF_MISO",
      }}
    />

    <capacitor
      name="C_CC"
      capacitance="100nF"
      footprint="0805"
      pcbX={-23.5}
      pcbY={50.5}
      connections={{
        pin1: "net.V3_3_RF",
        pin2: "net.GND",
      }}
    />

    <resistor
      name="R_PU_CC"
      resistance="10k"
      footprint="0805"
      pcbX={-23.5}
      pcbY={44.5}
      connections={{
        pin1: "net.V3_3_RF",
        pin2: "net.CC1101_CS",
      }}
    />

    <pinheader
      name="J_RADIO"
      pinCount={8}
      pitch="2.54mm"
      gender="female"
      pcbX={-31.5}
      pcbY={22}
      pcbRotation={90}
      pinLabels={["V_RAD_4V", "GND", "RAD_TX", "RAD_RX", "PTT", "PD_EN", "MIC_FILT", "SPK_OUT"]}
      connections={{
        pin1: "net.V_RAD_4V",
        pin2: "net.GND",
        pin3: "net.RAD_TX",
        pin4: "net.RAD_RX",
        pin5: "net.RAD_PTT",
        pin6: "net.V3_3_RF_SW",
        pin7: "net.RAD_MIC_FILT",
        pin8: "net.RAD_SPK",
      }}
    />

    {/* Pull-Down پایه PD_EN ماژول رادیو + درایور Open-Drain ایزوله‌کننده PTT روی AO3400A */}
    <resistor
      name="R_PD_RAD"
      resistance="10k"
      footprint="0805"
      pcbX={-18}
      pcbY={28}
      connections={{
        pin1: "net.V3_3_RF_SW",
        pin2: "net.GND",
      }}
    />

    <resistor
      name="R_PTT_PD"
      resistance="100k"
      footprint="0805"
      pcbX={-18}
      pcbY={24}
      connections={{
        pin1: "net.PTT_TRIG",
        pin2: "net.GND",
      }}
    />

    <AO3400A
      name="Q_PTT"
      pcbX={-18}
      pcbY={20}
      pcbRotation={0}
      connections={{
        G: "net.PTT_TRIG",
        D: "net.RAD_PTT",
        S: "net.GND",
      }}
    />

    <pinheader
      name="J_AUDIO"
      pinCount={3}
      pitch="2.54mm"
      gender="male"
      pcbX={-23.5}
      pcbY={25}
      pcbRotation={90}
      pinLabels={["MIC_IN", "SPK_OUT", "GND"]}
      connections={{
        pin1: "net.RAD_MIC_RAW",
        pin2: "net.RAD_SPK",
        pin3: "net.GND",
      }}
    />

    <BLM18AG601SN1D
      name="FB_MIC"
      pcbX={-23.5}
      pcbY={32.5}
      connections={{
        pin1: "net.RAD_MIC_RAW",
        pin2: "net.RAD_MIC_FILT",
      }}
    />

    <capacitor
      name="C_MIC"
      capacitance="100pF"
      footprint="0805"
      pcbX={-23.5}
      pcbY={36.5}
      connections={{
        pin1: "net.RAD_MIC_FILT",
        pin2: "net.GND",
      }}
    />

    <A_1N5408
      name="D_RAD_DROP"
      pcbX={-23.5}
      pcbY={11}
      pcbRotation={90}
      connections={{
        A: "net.V_SYS",
        K: "net.V_RAD_4V",
      }}
    />

    <ERS1CM471F12OT
      name="C_RAD"
      pcbX={-23.5}
      pcbY={-2}
      pcbRotation={90}
      connections={{
        pin1: "net.V_RAD_4V",
        pin2: "net.GND",
      }}
    />

    <pinheader
      name="J_SD"
      pinCount={6}
      pitch="2.54mm"
      gender="female"
      pcbX={-31.5}
      pcbY={0}
      pcbRotation={90}
      pinLabels={["GND", "VCC", "MISO", "MOSI", "SCK", "CS"]}
      connections={{
        pin1: "net.GND",
        pin2: "net.V3_3",
        pin3: "net.RF_MISO",
        pin4: "net.RF_MOSI",
        pin5: "net.RF_SCK",
        pin6: "net.SD_CS",
      }}
    />

    <resistor
      name="R_PU_SD"
      resistance="10k"
      footprint="0805"
      pcbX={-23.5}
      pcbY={-9.5}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.SD_CS",
      }}
    />

    <pinheader
      name="J_PN532"
      pinCount={4}
      pitch="2.54mm"
      gender="female"
      pcbX={-31.5}
      pcbY={-14}
      pcbRotation={90}
      pinLabels={["GND", "VCC", "SDA", "SCL"]}
      connections={{
        pin1: "net.GND",
        pin2: "net.V3_3",
        pin3: "net.I2C_SDA",
        pin4: "net.I2C_SCL",
      }}
    />

    <pinheader
      name="J_TRIG"
      pinCount={2}
      pitch="2.54mm"
      gender="male"
      pcbX={-31.5}
      pcbY={-24}
      pcbRotation={90}
      pinLabels={["RAD_PTT", "GND"]}
      connections={{
        pin1: "net.RAD_PTT",
        pin2: "net.GND",
      }}
    />

    <pinheader
      name="J_HAPTIC"
      pinCount={4}
      pitch="2.54mm"
      gender="female"
      pcbX={-31.5}
      pcbY={-34}
      pcbRotation={90}
      pinLabels={["GND", "V3_3", "I2C_SDA", "I2C_SCL"]}
      connections={{
        pin1: "net.GND",
        pin2: "net.V3_3",
        pin3: "net.I2C_SDA",
        pin4: "net.I2C_SCL",
      }}
    />

    {/* مقسم ولتاژ 100K/100K (افقی) + خازن فیلتر 100nF با فاصله ایمن از SW_UP و R_PU_SD */}
    <MF1_4W_100K_1__OT26
      name="R3"
      pcbX={-21.5}
      pcbY={-17}
      pcbRotation={0}
      connections={{
        pin1: "net.VBAT_PROT",
        pin2: "net.BAT_ADC",
      }}
    />

    <MF1_4W_100K_1__OT26
      name="R4"
      pcbX={-21.5}
      pcbY={-23}
      pcbRotation={0}
      connections={{
        pin1: "net.BAT_ADC",
        pin2: "net.GND",
      }}
    />

    <capacitor
      name="C_BAT"
      capacitance="100nF"
      footprint="0805"
      pcbX={-21.5}
      pcbY={-28.5}
      connections={{
        pin1: "net.BAT_ADC",
        pin2: "net.GND",
      }}
    />

    {/* =====================================================================
        5. لبه سمت راست (پشت برد):
           کلید سکوت RF + دو ماژول NRF24L01+PA+LNA (جمینگ دوگانه 2.4GHz)
           + TPS63020 (3.3V) + کلید پاور ماسفتی + MT3608 (5V)
           + ورودی برق 12V ماشین با فیوز 3A PTC + 1N5822 + P6KE18A + باک 3A
       ===================================================================== */}
    <pinheader
      name="J_RF_KILL"
      pinCount={2}
      pitch="2.54mm"
      gender="male"
      pcbX={22.5}
      pcbY={54}
      pcbRotation={90}
      pinLabels={["RF_PWR_IN", "RF_PWR_SW"]}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.V3_3_RF_SW",
      }}
    />

    <pinheader
      name="J_NRF"
      pinCount={8}
      pitch="2.54mm"
      gender="female"
      pcbX={31.5}
      pcbY={45}
      pcbRotation={90}
      pinLabels={["GND", "VCC", "CE", "CSN", "SCK", "MOSI", "MISO", "IRQ"]}
      connections={{
        pin1: "net.GND",
        pin2: "net.V3_3_RF",
        pin3: "net.NRF_CE",
        pin4: "net.NRF1_CS",
        pin5: "net.RF_SCK",
        pin6: "net.RF_MOSI",
        pin7: "net.RF_MISO",
      }}
    />

    <MPZ2012S601AT000
      name="FB_RF"
      pcbX={22.5}
      pcbY={44}
      pcbRotation={90}
      connections={{
        pin1: "net.V3_3_RF_SW",
        pin2: "net.V3_3_RF",
      }}
    />

    <resistor
      name="R_PU_NRF"
      resistance="10k"
      footprint="0805"
      pcbX={22.5}
      pcbY={35}
      connections={{
        pin1: "net.V3_3_RF",
        pin2: "net.NRF1_CS",
      }}
    />

    <pinheader
      name="J_NRF2"
      pinCount={8}
      pitch="2.54mm"
      gender="female"
      pcbX={31.5}
      pcbY={21}
      pcbRotation={90}
      pinLabels={["GND", "VCC", "CE", "CSN", "SCK", "MOSI", "MISO", "IRQ"]}
      connections={{
        pin1: "net.GND",
        pin2: "net.V3_3_RF",
        pin3: "net.NRF_CE",
        pin4: "net.NRF2_CS",
        pin5: "net.RF_SCK",
        pin6: "net.RF_MOSI",
        pin7: "net.RF_MISO",
      }}
    />

    <resistor
      name="R_PU_NRF2"
      resistance="10k"
      footprint="0805"
      pcbX={22.5}
      pcbY={26}
      connections={{
        pin1: "net.V3_3_RF",
        pin2: "net.NRF2_CS",
      }}
    />

    <capacitor
      name="C_NRF2"
      capacitance="100nF"
      footprint="0805"
      pcbX={22.5}
      pcbY={20}
      connections={{
        pin1: "net.V3_3_RF",
        pin2: "net.GND",
      }}
    />

    <KS107M016D07RR0VH2FP0
      name="C1"
      pcbX={22.5}
      pcbY={11}
      pcbRotation={0}
      connections={{
        pin1: "net.V3_3_RF",
        pin2: "net.GND",
      }}
    />

    <CC1H104MC1FD3F6C10MF
      name="C2"
      pcbX={21.5}
      pcbY={-1}
      pcbRotation={0}
      connections={{
        pin1: "net.V3_3_RF",
        pin2: "net.GND",
      }}
    />

    <pinheader
      name="J_TPS63020"
      pinCount={4}
      pitch="2.54mm"
      gender="female"
      pcbX={31.5}
      pcbY={2}
      pcbRotation={90}
      pinLabels={["VIN", "GND_IN", "VOUT_3V3", "GND_OUT"]}
      connections={{
        pin1: "net.V_SYS",
        pin2: "net.GND",
        pin3: "net.V3_3",
        pin4: "net.GND",
      }}
    />

    <SS12D00G6
      name="SW_PWR"
      pcbX={31.5}
      pcbY={-12}
      pcbRotation={90}
      connections={{
        pin1: "net.GND",
        pin2: "net.PWR_GATE",
      }}
    />

    <SI4435DY_UMW_
      name="Q_PWR"
      pcbX={22}
      pcbY={-11.8}
      pcbRotation={0}
      connections={{
        S1: "net.V_SYS_RAW",
        S2: "net.V_SYS_RAW",
        S3: "net.V_SYS_RAW",
        G: "net.PWR_GATE",
        D1: "net.V_SYS",
        D2: "net.V_SYS",
        D3: "net.V_SYS",
        D4: "net.V_SYS",
      }}
    />

    <resistor
      name="R_PWR_PU"
      resistance="100k"
      footprint="0805"
      pcbX={22}
      pcbY={-18}
      connections={{
        pin1: "net.V_SYS_RAW",
        pin2: "net.PWR_GATE",
      }}
    />

    <pinheader
      name="J_MT3608"
      pinCount={4}
      pitch="2.54mm"
      gender="female"
      pcbX={31.5}
      pcbY={-25}
      pcbRotation={90}
      pinLabels={["VIN_PLUS", "VIN_MINUS", "VOUT_5V", "VOUT_GND"]}
      connections={{
        pin1: "net.V5_BOOST_IN",
        pin2: "net.GND",
        pin3: "net.V5_AUX",
        pin4: "net.GND",
      }}
    />

    <AO3401A
      name="Q_V5_P"
      pcbX={23}
      pcbY={-23}
      connections={{
        G: "net.V5_PGATE",
        S: "net.V_SYS",
        D: "net.V5_BOOST_IN",
      }}
    />

    <resistor
      name="R_V5_PU"
      resistance="100k"
      footprint="0805"
      pcbX={23}
      pcbY={-28}
      connections={{
        pin1: "net.V_SYS",
        pin2: "net.V5_PGATE",
      }}
    />

    <pinheader
      name="J_BUCK_5V"
      pinCount={4}
      pitch="2.54mm"
      gender="female"
      pcbX={31.5}
      pcbY={-41}
      pcbRotation={90}
      pinLabels={["VIN_12V", "GND_IN", "VOUT_5V", "GND_OUT"]}
      connections={{
        pin1: "net.DC_PROT_12V",
        pin2: "net.GND",
        pin3: "net.V_EXT_5V",
        pin4: "net.GND",
      }}
    />

    {/* ورودی برق 12 ولت ماشین (ترمینال KF301-5.0-2P با فاصله ایمن از F_DC و پیچ گوشه) + فیوز 3A PTC + 1N5822 + P6KE18A */}
    <KF301_5_0_2P
      name="J_DC_IN"
      pcbX={30.5}
      pcbY={-54.5}
      pcbRotation={90}
      connections={{
        pin1: "net.DC_RAW_12V",
        pin2: "net.GND",
      }}
    />

    <SMD1812_300C_30V
      name="F_DC"
      pcbX={25.5}
      pcbY={-64.2}
      pcbRotation={0}
      connections={{
        pin1: "net.DC_RAW_12V",
        pin2: "net.DC_FUSED_12V",
      }}
    />

    <A_1N5822 name="D_REV" pcbX={24.5} pcbY={-39} pcbRotation={90} />
    <trace from=".D_REV > .anode" to="net.DC_FUSED_12V" />
    <trace from=".D_REV > .cathode" to="net.DC_PROT_12V" />

    <P6KE18A_A0G
      name="D_TVS"
      pcbX={15.5}
      pcbY={-55.5}
      pcbRotation={0}
      connections={{
        A: "net.GND",
        C: "net.DC_PROT_12V",
      }}
    />

    {/* =====================================================================
        6. کانال میانی زیر برد ESP32 (نصب از پشت):
           مقاومت‌های IR + کنترل 5V + درایور بازر/ویبره (با فاصله 7mm برای D_VIB) + Power-Path + انتخاب‌گر UART
       ===================================================================== */}
    <MF1_4W_1K_1__ST52
      name="R1"
      pcbX={0}
      pcbY={39.5}
      pcbRotation={0}
      connections={{
        pin1: "net.IR_TX",
        pin2: "net.IR_BASE",
      }}
    />

    <RD_1_4W_47R_J_T_B_A1
      name="R2"
      pcbX={0}
      pcbY={34}
      pcbRotation={0}
      connections={{
        pin1: "net.IR_LED_CATH",
        pin2: "net.IR_COL",
      }}
    />

    <BC547_TA_RANGE_200_450_
      name="Q_V5_N"
      pcbX={-4}
      pcbY={28.5}
      pcbRotation={0}
      connections={{
        C: "net.V5_PGATE",
        B: "net.V5_NBASE",
        E: "net.GND",
      }}
    />

    <resistor
      name="R_V5_B"
      resistance="1k"
      footprint="0805"
      pcbX={4.5}
      pcbY={28.5}
      connections={{
        pin1: "net.V5_EN",
        pin2: "net.V5_NBASE",
      }}
    />

    <MF1_4W_1K_1__ST52
      name="R5"
      pcbX={0}
      pcbY={23}
      pcbRotation={0}
      connections={{
        pin1: "net.ALERT_PWM",
        pin2: "net.ALERT_BASE",
      }}
    />

    <resistor
      name="R_ALERT_PD"
      resistance="10k"
      footprint="0805"
      pcbX={-7}
      pcbY={17.5}
      connections={{
        pin1: "net.ALERT_PWM",
        pin2: "net.GND",
      }}
    />

    <AO3400A
      name="Q2"
      pcbX={0}
      pcbY={17.5}
      pcbRotation={0}
      connections={{
        D: "net.ALERT_SINK",
        G: "net.ALERT_BASE",
        S: "net.GND",
      }}
    />

    <A_1N4148 name="D_VIB" pcbX={0} pcbY={10.5} pcbRotation={0} />
    <trace from=".D_VIB > .anode" to="net.ALERT_SINK" />
    <trace from=".D_VIB > .cathode" to="net.V3_3" />

    <pinheader
      name="J_ALERT_SEL"
      pinCount={3}
      pitch="2.54mm"
      gender="male"
      pcbX={0}
      pcbY={3.5}
      pcbRotation={0}
      pinLabels={["VIB_MODE", "DRV_COM", "BUZ_MODE"]}
      connections={{
        pin1: "net.VIB_NEG",
        pin2: "net.ALERT_SINK",
        pin3: "net.BUZ_NEG",
      }}
    />

    <pinheader
      name="J_VIB"
      pinCount={2}
      pitch="2.54mm"
      gender="male"
      pcbX={-5.5}
      pcbY={-1.5}
      pcbRotation={0}
      pinLabels={["VIB_POS", "VIB_NEG"]}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.VIB_NEG",
      }}
    />

    <pinheader
      name="J_BUZ"
      pinCount={2}
      pitch="2.54mm"
      gender="male"
      pcbX={5.5}
      pcbY={-1.5}
      pcbRotation={0}
      pinLabels={["BUZ_POS", "BUZ_NEG"]}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.BUZ_NEG",
      }}
    />

    {/* مدار Power-Path دوگانه با دیودهای ۳ آمپر 1N5822 و ماسفت AO3401A */}
    <A_1N5822 name="D_USB_OR" pcbX={0} pcbY={-7} pcbRotation={0} />
    <trace from=".D_USB_OR > .anode" to="net.VUSB_CHG" />
    <trace from=".D_USB_OR > .cathode" to="net.V_SYS_RAW" />

    <A_1N5822 name="D_DC_OR" pcbX={0} pcbY={-13} pcbRotation={0} />
    <trace from=".D_DC_OR > .anode" to="net.V_EXT_5V" />
    <trace from=".D_DC_OR > .cathode" to="net.V_SYS_RAW" />

    <AO3401A
      name="Q_PP"
      pcbX={-5.5}
      pcbY={-18.5}
      pcbRotation={0}
      connections={{
        G: "net.V_EXT_GATE",
        S: "net.V_SYS_RAW",
        D: "net.VBAT_PROT",
      }}
    />

    <resistor
      name="R_PP"
      resistance="100k"
      footprint="0805"
      pcbX={4.5}
      pcbY={-18.5}
      connections={{
        pin1: "net.V_EXT_GATE",
        pin2: "net.GND",
      }}
    />

    <A_1N5819WS name="D_G_USB" pcbX={-5.5} pcbY={-22} pcbRotation={0} />
    <trace from=".D_G_USB > .anode" to="net.VUSB_CHG" />
    <trace from=".D_G_USB > .cathode" to="net.V_EXT_GATE" />

    <A_1N5819WS name="D_G_DC" pcbX={4.5} pcbY={-22} pcbRotation={0} />
    <trace from=".D_G_DC > .anode" to="net.V_EXT_5V" />
    <trace from=".D_G_DC > .cathode" to="net.V_EXT_GATE" />

    {/* انتخاب‌گر ایزولاسیون سخت‌افزاری UART بین بی‌سیم (SA818) و کارتریج (GPS/RFID) */}
    <pinheader
      name="J_UART_TX_SEL"
      pinCount={3}
      pitch="2.54mm"
      gender="male"
      pcbX={-5.5}
      pcbY={-26.5}
      pcbRotation={0}
      pinLabels={["RAD_TX", "ESP_TX", "CART_TX"]}
      connections={{
        pin1: "net.RAD_TX",
        pin2: "net.UART_TX",
        pin3: "net.CART_TX",
      }}
    />

    <pinheader
      name="J_UART_RX_SEL"
      pinCount={3}
      pitch="2.54mm"
      gender="male"
      pcbX={5.5}
      pcbY={-26.5}
      pcbRotation={0}
      pinLabels={["RAD_RX", "ESP_RX", "CART_RX"]}
      connections={{
        pin1: "net.RAD_RX",
        pin2: "net.UART_RX",
        pin3: "net.CART_RX",
      }}
    />

    {/* =====================================================================
        7. اسلات «کارتریج مغناطیسی» ۸ پین (پشت قاب، مناسب Pogo-Pin):
           شامل UART ایزوله‌شده، I2C، 1-Wire، ریل 3.3V و 5V کنترل‌شده
       ===================================================================== */}
    <pinheader
      name="J_CART"
      pinCount={8}
      pitch="2.54mm"
      gender="female"
      pcbX={0}
      pcbY={-32}
      pcbRotation={0}
      pinLabels={[
        "GND_1",
        "V3_3",
        "V5_AUX",
        "CART_TX",
        "CART_RX",
        "I2C_SDA",
        "I2C_SCL",
        "ONEWIRE",
      ]}
      connections={{
        pin1: "net.GND",
        pin2: "net.V3_3",
        pin3: "net.V5_AUX",
        pin4: "net.CART_TX",
        pin5: "net.CART_RX",
        pin6: "net.I2C_SDA",
        pin7: "net.I2C_SCL",
        pin8: "net.ONEWIRE",
      }}
    />

    {/* =====================================================================
        8. مجموعه ۶ کلید گیم‌بوی KH-6X6X6H-STM — نصب روی سمت جلو (FRONT)
           جهت‌نما (D-Pad) سمت چپ + کلیدهای OK (A) و BACK (B) مورب سمت راست
       ===================================================================== */}
    <KH_6X6X6H_STM name="SW_UP" pcbX={-19} pcbY={-38.5} pcbRotation={0} />
    <KH_6X6X6H_STM name="SW_DOWN" pcbX={-19} pcbY={-55.5} pcbRotation={0} />
    <KH_6X6X6H_STM name="SW_LEFT" pcbX={-28.5} pcbY={-47} pcbRotation={90} />
    <KH_6X6X6H_STM name="SW_RIGHT" pcbX={-9.5} pcbY={-47} pcbRotation={90} />

    <KH_6X6X6H_STM name="SW_OK" pcbX={15} pcbY={-40.5} pcbRotation={0} />
    <KH_6X6X6H_STM name="SW_BACK" pcbX={3} pcbY={-45.5} pcbRotation={0} />

    <trace from=".SW_UP > .A" to="net.BTN_UP" />
    <trace from=".SW_UP > .C" to="net.GND" />

    <trace from=".SW_DOWN > .A" to="net.BTN_DOWN" />
    <trace from=".SW_DOWN > .C" to="net.GND" />

    <trace from=".SW_LEFT > .A" to="net.BTN_LEFT" />
    <trace from=".SW_LEFT > .C" to="net.GND" />

    <trace from=".SW_RIGHT > .A" to="net.BTN_RIGHT" />
    <trace from=".SW_RIGHT > .C" to="net.GND" />

    <trace from=".SW_OK > .A" to="net.BTN_OK" />
    <trace from=".SW_OK > .C" to="net.GND" />

    <trace from=".SW_BACK > .A" to="net.BTN_BACK" />
    <trace from=".SW_BACK > .C" to="net.GND" />

    {/* مقاومت‌های Pull-Up خارجی 10k کلیدهای کنترلی در فضای خالی میان D-Pad و زیر کلیدهای OK/BACK */}
    <resistor
      name="R_PU_UP"
      resistance="10k"
      footprint="0805"
      pcbX={-19}
      pcbY={-43.8}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.BTN_UP",
      }}
    />

    <resistor
      name="R_PU_DOWN"
      resistance="10k"
      footprint="0805"
      pcbX={-19}
      pcbY={-50.2}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.BTN_DOWN",
      }}
    />

    <resistor
      name="R_PU_LEFT"
      resistance="10k"
      footprint="0805"
      pcbX={-21.5}
      pcbY={-47}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.BTN_LEFT",
      }}
    />

    <resistor
      name="R_PU_RIGHT"
      resistance="10k"
      footprint="0805"
      pcbX={-16.5}
      pcbY={-47}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.BTN_RIGHT",
      }}
    />

    <resistor
      name="R_PU_OK"
      resistance="10k"
      footprint="0805"
      pcbX={15}
      pcbY={-46}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.BTN_OK",
      }}
    />

    <resistor
      name="R_PU_BACK"
      resistance="10k"
      footprint="0805"
      pcbX={3}
      pcbY={-39.5}
      connections={{
        pin1: "net.V3_3",
        pin2: "net.BTN_BACK",
      }}
    />

    {/* =====================================================================
        9. لبه پایین برد (پشت برد):
           خروجی BadUSB ایزوله با محافظ ESD مدل USBLC6-2SC6 + خازن 100nF + شارژر TP4056 + باتری گوشی
           VBAT_NEG (B-) کاملاً جدا از GND (OUT-) برای حفظ مدار محافظ TP4056
       ===================================================================== */}
    <pinheader
      name="J_USB_EXT"
      pinCount={6}
      pitch="2.54mm"
      gender="female"
      pcbX={-19}
      pcbY={-64.5}
      pcbRotation={0}
      pinLabels={["VBUS_EXT", "USB_DN", "USB_DP", "CC1", "CC2", "GND"]}
      connections={{
        pin1: "net.VUSB_EXT",
        pin2: "net.USB_DN",
        pin3: "net.USB_DP",
        pin4: "net.USB_CC1",
        pin5: "net.USB_CC2",
        pin6: "net.GND",
      }}
    />

    <USBLC6_2SC6
      name="U_ESD"
      pcbX={-3}
      pcbY={-58}
      connections={{
        pin1: "net.USB_DN",
        pin2: "net.GND",
        pin3: "net.USB_DP",
        pin4: "net.USB_DP",
        pin5: "net.VUSB_EXT",
        pin6: "net.USB_DN",
      }}
    />

    <capacitor
      name="C_USB_ESD"
      capacitance="100nF"
      footprint="0805"
      pcbX={-3}
      pcbY={-53.5}
      connections={{
        pin1: "net.VUSB_EXT",
        pin2: "net.GND",
      }}
    />

    <resistor
      name="R_CC1"
      resistance="5.1k"
      footprint="0805"
      pcbX={-8.5}
      pcbY={-59.5}
      connections={{
        pin1: "net.USB_CC1",
        pin2: "net.GND",
      }}
    />

    <resistor
      name="R_CC2"
      resistance="5.1k"
      footprint="0805"
      pcbX={-8.5}
      pcbY={-54.5}
      connections={{
        pin1: "net.USB_CC2",
        pin2: "net.GND",
      }}
    />

    <pinheader
      name="J_TP4056_USB"
      pinCount={2}
      pitch="2.54mm"
      gender="female"
      pcbX={-6}
      pcbY={-64.5}
      pcbRotation={0}
      pinLabels={["USB_IN_5V", "USB_IN_GND"]}
      connections={{
        pin1: "net.VUSB_CHG",
        pin2: "net.GND",
      }}
    />

    <pinheader
      name="J_TP4056_OUT"
      pinCount={2}
      pitch="2.54mm"
      gender="female"
      pcbX={2}
      pcbY={-64.5}
      pcbRotation={0}
      pinLabels={["OUT_PLUS", "OUT_MINUS"]}
      connections={{
        pin1: "net.VBAT_PROT",
        pin2: "net.GND",
      }}
    />

    <pinheader
      name="J_TP4056_IN"
      pinCount={2}
      pitch="2.54mm"
      gender="female"
      pcbX={10}
      pcbY={-64.5}
      pcbRotation={0}
      pinLabels={["B_PLUS", "B_MINUS"]}
      connections={{
        pin1: "net.VBAT_RAW",
        pin2: "net.VBAT_NEG",
      }}
    />

    <pinheader
      name="J_BAT"
      pinCount={2}
      pitch="2.54mm"
      gender="male"
      pcbX={18.5}
      pcbY={-64.5}
      pcbRotation={0}
      pinLabels={["VBAT_RAW", "VBAT_NEG"]}
      connections={{
        pin1: "net.VBAT_RAW",
        pin2: "net.VBAT_NEG",
      }}
    />
  </board>
)