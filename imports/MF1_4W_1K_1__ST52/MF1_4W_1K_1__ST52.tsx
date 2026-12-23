import objPath from "./MF1_4W_1K_1__ST52.obj"
import stepPath from "./MF1_4W_1K_1__ST52.step"
import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["pin1"],
  pin2: ["pin2"]
} as const

export const MF1_4W_1K_1__ST52 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C2903245"
  ]
}}
      manufacturerPartNumber="MF1/4W-1K±1%-ST52"
      footprint="dip2_nosquareplating_w10.2mm_od1.4mm_id0.8mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: -0.000012700000070253736, z: -1.3500100000000002 },
      }}
      {...props}
    />
  )
}