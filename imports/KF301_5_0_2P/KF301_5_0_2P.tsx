import objPath from "./KF301_5_0_2P.obj"
import stepPath from "./KF301_5_0_2P.step"
import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["pin1"],
  pin2: ["pin2"]
} as const

const pinAttributes = {
  pin1: {isPassive: true},
  pin2: {isPassive: true}
} satisfies NonNullable<ChipProps["pinAttributes"]>

export const KF301_5_0_2P = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C474881"
  ]
}}
      manufacturerPartNumber="KF301-5.0-2P"
      footprint="pinrow2_nosquareplating_p5mm_od2.2mm_id1.4mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: -0.1499495999999556, z: -4.950006999999999 },
      }}
      {...props}
    />
  )
}