import { getLumosTeamProfileUrl } from "@/utils/lumosTeamProfile";
import { isPrimarySameTabClick, markLumosAppReturn } from "@/utils/lumosExternalNav";

/** View Profile on Lumos resource cards → lumos.in Leadership & Team (per person when matched) */
export default function LumosProfileLink({ doctor, className, children, onClick, ...props }) {
  const href = getLumosTeamProfileUrl(doctor);

  const handleClick = (e) => {
    if (isPrimarySameTabClick(e)) {
      markLumosAppReturn();
    }
    onClick?.(e);
  };

  return (
    <a href={href} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
