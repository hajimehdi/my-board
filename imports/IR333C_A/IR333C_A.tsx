import objPath from "./IR333C_A.obj"
import stepPath from "./IR333C_A.step"
import type { LedProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["cathode","neg"],
  pin2: ["anode","pos"]
} as const

export const IR333C_A = (props: LedProps) => {
  const { name = "LED1", ...restProps } = props

  return (
    <led
      name={name}
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C5130"
  ]
}}
      manufacturerPartNumber="IR333C-A"
      footprint="pinrow2_nosquareplating_od1.8mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0.008003200000087807, y: 0, z: -0.0000109999999997612 },
      }}
      {...restProps}
    />
  )
}