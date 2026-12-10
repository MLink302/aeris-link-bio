import { MEDIA } from "../config/site";

export function OceanBackdrop() {
  return (
    <div className="ocean" aria-hidden="true">
      <img src={`${MEDIA}/playa.jpg`} alt="" fetchPriority="high" />
      <div className="ocean__caustics" />
      <div className="ocean__veil" />
    </div>
  );
}
