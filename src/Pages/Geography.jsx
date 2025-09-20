import { ResponsiveChoroplethCanvas } from "@nivo/geo";
import worldGeo from "../components/world_countries.json"; // ملف GeoJSON
import { worldCountries } from "../components/data"; // بيانات الدول
import { Box } from "@mui/material";

const MyChoroplethCanvas = () => (
  <ResponsiveChoroplethCanvas
    data={worldCountries}
    features={worldGeo.features}
    margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
    colors="RdBu"
    domain={[0, 1000000]}
    unknownColor="#101b42"
    label="properties.name"
    valueFormat=".2s"
    projectionType="naturalEarth1"
    projectionScale={120}
    projectionTranslation={[0.5, 0.5]}
    projectionRotation={[0, 0, 0]}
    enableGraticule={true}
    graticuleLineWidth={1}
    graticuleLineColor="#790c0c"
    borderColor="#101b42"
    legends={[
      {
        anchor: "bottom-left",
        direction: "column",
        justify: true,
        translateX: 20,
        translateY: -60,
        itemsSpacing: 0,
        itemWidth: 92,
        itemHeight: 18,
        itemDirection: "left-to-right",
        itemOpacity: 0.85,
        symbolSize: 17,
      },
    ]}
  />
);

export default function Geography() {
  return (
    <Box sx={{ height: 500, flex: 1 }}>
      <MyChoroplethCanvas />
    </Box>
  );
}
