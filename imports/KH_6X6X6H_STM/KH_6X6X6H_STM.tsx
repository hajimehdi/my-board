import objPath from "./KH_6X6X6H_STM.obj"
import stepPath from "./KH_6X6X6H_STM.step"
import type { PushButtonProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["A"],
  pin2: ["B"],
  pin3: ["C"],
  pin4: ["D"]
} as const

export const KH_6X6X6H_STM = (props: PushButtonProps<typeof pinLabels>) => {
  const { name = "SW1", ...restProps } = props

  return (
    <pushbutton
      name={name}
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C2837532"
  ]
}}
      manufacturerPartNumber="KH-6X6X6H-STM"
      footprint="smdpushbutton4_px8.4mm_py4.5mm_pw2mm_ph1.3mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0.004999999999999893, z: -0.07 },
      }}
      {...restProps}
    />
  )
}