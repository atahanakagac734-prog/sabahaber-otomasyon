import { Composition } from "remotion";
import { ParaDusuyor } from "./sahneler/ParaDusuyor";
import { ArabaGeciyor } from "./sahneler/ArabaGeciyor";

// SabaHaber icin konuya ozel animasyon sahneleri (1080x1920, 30 fps).
// Hepsi kodla cizilir, disaridan gorsel ya da kredi harcayan arac kullanilmaz.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ParaDusuyor"
        component={ParaDusuyor}
        durationInFrames={75}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ baslik: "Asgari ücret belli oldu" }}
      />
      <Composition
        id="ArabaGeciyor"
        component={ArabaGeciyor}
        durationInFrames={75}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ baslik: "Ferrari'de ayrılık", renk: "#d62020" }}
      />
    </>
  );
};
