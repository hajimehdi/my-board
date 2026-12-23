import objPath from "./CC1H104MC1FD3F6C10MF.obj"
import stepPath from "./CC1H104MC1FD3F6C10MF.step"
import type { CapacitorProps } from "@tscircuit/props"

export const CC1H104MC1FD3F6C10MF = (props: Omit<CapacitorProps, "capacitance">) => {
  const { name = "C1", ...restProps } = props

  return (
    <capacitor
      name={name}
      capacitance="100nF"
      supplierPartNumbers={{
  "jlcpcb": [
    "C254085"
  ]
}}
      manufacturerPartNumber="CC1H104MC1FD3F6C10MF"
      footprint="radial_id1mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0.00012700000002041634, y: 0, z: -0.000006999999999646178 },
      }}
      {...restProps}
    />
  )
}