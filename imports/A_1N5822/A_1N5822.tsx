import objPath from "./A_1N5822.obj"
import stepPath from "./A_1N5822.step"
import type { DiodeProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["anode","pos"],
  pin2: ["cathode","neg"]
} as const

export const A_1N5822 = (props: DiodeProps) => {
  const { name = "D1", ...restProps } = props

  return (
    <diode
      name={name}
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C2476"
  ]
}}
      manufacturerPartNumber="1N5822"
      footprint="dip2_w15.24mm_od3mm_id1.7mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 180,
        modelOriginPosition: { x: 0.050787299999996094, y: -0.050800000000009504, z: -0.001006999999999536 },
      }}
      {...restProps}
    />
  )
}