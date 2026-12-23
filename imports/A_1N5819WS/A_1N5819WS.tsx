import objPath from "./A_1N5819WS.obj"
import stepPath from "./A_1N5819WS.step"
import type { DiodeProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["cathode","neg"],
  pin2: ["anode","pos"]
} as const

export const A_1N5819WS = (props: DiodeProps) => {
  const { name = "D1", ...restProps } = props

  return (
    <diode
      name={name}
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C191023"
  ]
}}
      manufacturerPartNumber="1N5819WS"
      footprint="diode_p2.3449mm_pw1mm_ph0.7mm_rounded0_cyw3.8449mm_cyh1.8mm_cathodepin1"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0.00011430000006384944, z: 0 },
      }}
      {...restProps}
    />
  )
}