import { site } from "./site";

/** Text describing the operator in legal documents. */
export const operatorText = site.operatorName
  ? `${site.operatorName}${site.address ? `, ${site.address}, ${site.postalCode} ${site.city}` : ""}${site.nip ? `, NIP ${site.nip}` : ""}`
  : "przedsiębiorca prowadzący Salon Pachinko, którego dane rejestrowe są dostępne w zakładce Kontakt i na miejscu w lokalu";
