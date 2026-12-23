import objPath from "./SS12D00G6.obj"
import stepPath from "./SS12D00G6.step"
import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["pin1"],
  pin2: ["pin2"],
  pin3: ["pin3"]
} as const

export const SS12D00G6 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      symbol={
        <symbol>
          <schematicpath points={[{"x":-0.06,"y":-0.12},{"x":-0.06,"y":0},{"x":0.46,"y":0},{"x":0.46,"y":-0.12},{"x":0.34,"y":-0.12},{"x":0.34,"y":-0.06},{"x":0.06,"y":-0.06},{"x":0.06,"y":-0.12},{"x":-0.06,"y":-0.12}]} strokeColor="#880000" />
          <schematicpath points={[{"x":-0.4,"y":-0.18},{"x":-0.42,"y":-0.22}]} strokeColor="#880000" />
          <schematicpath points={[{"x":-0.4,"y":-0.18},{"x":-0.38,"y":-0.22}]} strokeColor="#880000" />
          <schematicpath points={[{"x":0.4,"y":-0.18},{"x":0.38,"y":-0.22}]} strokeColor="#880000" />
          <schematicpath points={[{"x":0.4,"y":-0.18},{"x":0.42,"y":-0.22}]} strokeColor="#880000" />
          <schematicpath points={[{"x":0,"y":-0.18},{"x":-0.02,"y":-0.22}]} strokeColor="#880000" />
          <schematicpath points={[{"x":0,"y":-0.18},{"x":0.02,"y":-0.22}]} strokeColor="#880000" />
          <schematicpath points={[{"x":0.4,"y":-0.38},{"x":0.4,"y":-0.2}]} strokeColor="#880000" />
          <schematicpath points={[{"x":0,"y":-0.4},{"x":0,"y":-0.2}]} strokeColor="#880000" />
          <schematicpath points={[{"x":-0.4,"y":-0.4},{"x":-0.4,"y":-0.2}]} strokeColor="#880000" />
          <schematicpath points={[{"x":0.34,"y":0.2},{"x":-0.2,"y":0.2},{"x":-0.08,"y":0.18}]} strokeColor="#880000" />
          <port name="pin3" pinNumber={3} aliases={["3"]} direction="down" schX={0.4} schY={-0.6} schStemLength={0.2} />
          <port name="pin2" pinNumber={2} aliases={["2"]} direction="down" schX={0} schY={-0.6} schStemLength={0.2} />
          <port name="pin1" pinNumber={1} aliases={["1"]} direction="down" schX={-0.4} schY={-0.6} schStemLength={0.2} />
          <schematiccircle center={{ x: -0.5, y: -0.3 }} radius={0.03} strokeWidth={0.02} color="#880000" isFilled fillColor="#880000" />
          <schematicrect schX={0} schY={0} width={1.2} height={0.8} strokeWidth={0.02} color="#880000" />
          <schematicrect schX={0} schY={0.6} width={0.4} height={0.4} strokeWidth={0.02} color="#880000" />
          <schematictext schX={-0.003} schY={1} text="{NAME}" fontSize={0.2} anchor="bottom_center" />
        </symbol>
      }
      supplierPartNumbers={{
  "jlcpcb": [
    "C50377150"
  ]
}}
      manufacturerPartNumber="SS12D00G6"
      footprint="to220_w6.52mm_od1.52mm_id0.91mm"
      cadModel={{
        objUrl: objPath,
        stepUrl: stepPath,
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0.0001142999999501626, y: -0.0049873000000434375, z: -3.6958109999999995 },
      }}
      {...props}
    />
  )
}