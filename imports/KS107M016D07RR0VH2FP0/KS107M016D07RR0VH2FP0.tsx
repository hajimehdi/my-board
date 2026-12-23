import objPath from "./KS107M016D07RR0VH2FP0.obj"
import stepPath from "./KS107M016D07RR0VH2FP0.step"
import type { CapacitorProps } from "@tscircuit/props"

export const KS107M016D07RR0VH2FP0 = (props: Omit<CapacitorProps, "capacitance">) => {
  const { name = "C1", ...restProps } = props

  return (
    <capacitor
      name={name}
      capacitance="100uF"
      polarized
      supplierPartNumbers={{
  "jlcpcb": [
    "C43803"
  ]
}}
      manufacturerPartNumber="KS107M016D07RR0VH2FP0"
      footprint="axial_p2mm_od1.3mm_id0.8mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0.006951200000013369, y: 0.001721299999986714, z: -3.5100069999999994 },
      }}
      {...restProps}
    />
  )
}