import objPath from "./RD_1_4W_47R_J_T_B_A1.obj"
import stepPath from "./RD_1_4W_47R_J_T_B_A1.step"
import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["pin1"],
  pin2: ["pin2"]
} as const

export const RD_1_4W_47R_J_T_B_A1 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C433718"
  ]
}}
      manufacturerPartNumber="RD 1/4W 47R J T/B A1"
      footprint="dip2_nosquareplating_w10.3mm_od1.3mm_id0.8mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0, z: -1.2000100000000007 },
      }}
      {...props}
    />
  )
}