import objPath from "./P6KE18A_A0G.obj"
import stepPath from "./P6KE18A_A0G.step"
import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["C"],
  pin2: ["A"]
} as const

export const P6KE18A_A0G = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      symbol={
        <symbol>
          <port name="pin2" pinNumber={2} aliases={["A"]} direction="right" schX={0.4} schY={0} schStemLength={0.2} />
          <port name="pin1" pinNumber={1} aliases={["C"]} direction="left" schX={-0.4} schY={0} schStemLength={0.2} />
          <schematicpath points={[{"x":-0.1,"y":0.14},{"x":-0.14,"y":0.18},{"x":-0.1,"y":0.14},{"x":-0.1,"y":-0.14},{"x":-0.06,"y":-0.18},{"x":-0.06,"y":-0.18}]} strokeColor="#880000" />
          <schematicpath points={[{"x":0.2,"y":0},{"x":0.1,"y":0}]} strokeColor="#880000" />
          <schematicpath points={[{"x":-0.1,"y":0},{"x":-0.2,"y":0}]} strokeColor="#880000" />
          <schematicpath svgPath="M 0.1 0.14 L -0.1 0 L 0.1 -0.14 Z" strokeColor="#880000" />
          <schematictext schX={0} schY={0.38} text="{NAME}" fontSize={0.2} anchor="bottom_center" />
        </symbol>
      }
      supplierPartNumbers={{
  "jlcpcb": [
    "C2624719"
  ]
}}
      manufacturerPartNumber="P6KE18A A0G"
      footprint="pinrow2_nosquareplating_p10.4mm_od1.7mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0, z: -1.6000100000000002 },
      }}
      {...props}
    />
  )
}