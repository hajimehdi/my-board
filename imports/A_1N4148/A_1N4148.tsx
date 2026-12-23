import objPath from "./A_1N4148.obj"
import stepPath from "./A_1N4148.step"
import type { DiodeProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["anode","pos"],
  pin2: ["cathode","neg"]
} as const

export const A_1N4148 = (props: DiodeProps) => {
  const { name = "D1", ...restProps } = props

  return (
    <diode
      name={name}
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C258182"
  ]
}}
      manufacturerPartNumber="1N4148"
      footprint="pinrow2_nosquareplating_p8mm_od1.8mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 180,
        modelOriginPosition: { x: 0.000012699999956566899, y: 0, z: -0.001006999999999536 },
      }}
      {...restProps}
    />
  )
}