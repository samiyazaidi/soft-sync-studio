export interface ProfessionalLink {
  id: "email" | "phone";
  label: string;
  /** Text shown to visitors. The phone number itself is never displayed. */
  value: string;
  href: string | null;
}

export const links = {
  professional: [
    { id: "email", label: "Email", value: "query.softsyncstudio@gmail.com", href: "mailto:query.softsyncstudio@gmail.com" },
    { id: "phone", label: "Call us", value: "Tap to call directly", href: "tel:+918791630128" },
  ] satisfies ProfessionalLink[],
};

export const phoneHref = links.professional.find((link) => link.id === "phone")!.href!;
export const emailHref = links.professional.find((link) => link.id === "email")!.href!;
export const emailAddress = links.professional.find((link) => link.id === "email")!.value;
