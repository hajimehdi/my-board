import objPath from "./MF1_4W_100K_1__OT26.obj"
import stepPath from "./MF1_4W_100K_1__OT26.step"
import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["pin1"],
  pin2: ["pin2"]
} as const

export const MF1_4W_100K_1__OT26 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C2843019"
  ]
}}
      manufacturerPartNumber="MF1/4W-100K±1%-OT26"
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