export interface Project{
    title: string;
    description: string;
    technologies: string[];
    projectLink: string;
    demoLink: string;
    image: string;
}
export type CertificateIssuerKey =
  | "idp"
  | "coursera"
  | "daad"
  | "udemy"
  | "new-horizons"
  | "linkedin"
  | "github"
  | "atlassian"
  | "servicenow";

export interface Certificate {
  title: string;
  issuer: string;
  issuerKey: CertificateIssuerKey;
  description: string;
  link: string;
}