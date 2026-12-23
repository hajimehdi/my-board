import objPath from "./ERS1CM471F12OT.obj"
import stepPath from "./ERS1CM471F12OT.step"
import type { CapacitorProps } from "@tscircuit/props"

export const ERS1CM471F12OT = (props: Omit<CapacitorProps, "capacitance">) => {
  const { name = "C1", ...restProps } = props

  return (
    <capacitor
      name={name}
      capacitance="470uF"
      polarized
      supplierPartNumbers={{
  "jlcpcb": [
    "C160146"
  ]
}}
      manufacturerPartNumber="ERS1CM471F12OT"
      footprint="pinrow2_nosquareplating_p3.5mm_od1.6mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 180,
        modelOriginPosition: { x: 0, y: 0, z: -0.000006999999999646178 },
      }}
      {...restProps}
    />
  )
}