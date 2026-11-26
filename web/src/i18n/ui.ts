/**
 * Interface strings (navigation, form chrome, dates). DRAFT French: short, standard UI wording
 * written to make the French build testable. A French speaker at ACM/N.A. Structures must review
 * these along with the page copy before `approved.fr` is switched on.
 */
import type { Locale } from "./config";

type Dict = {
  home: string;
  menu: string;
  startProject: string;
  startProjectCta: string;
  lastUpdated: string;
  breadcrumb: string;
  language: string;
  skip: string;
  footerNav: string;
  submit: string;
  sending: string;
  sentOk: string;
  errorPrefix: string;
  networkError: string;
  formNote: string;
  select: string;
  formHeading: string;
  formLead: string;
  labels: Record<string, string>; // page path -> label
  /** Server validation messages (English message -> localized). */
  serverErrors: Record<string, string>;
  ack: { subject: string; hello: (name: string) => string; review: (sla: string) => string; next: string };
};

const en: Dict = {
  home: "Home",
  menu: "Menu",
  startProject: "Start a Project",
  startProjectCta: "Start a project",
  lastUpdated: "Last updated",
  breadcrumb: "Breadcrumb",
  language: "Language",
  skip: "Skip to content",
  footerNav: "Footer",
  submit: "Submit project",
  sending: "Sending…",
  sentOk: "Thanks. We've got your project. Your regional lead will review the fit and come back to you.",
  errorPrefix: "Error: ",
  networkError: "could not reach the server. Please check your connection and try again.",
  formNote:
    "Submissions go to your regional lead for a fit check against production capacity. We use your details only to respond to this inquiry.",
  select: "Select…",
  formHeading: "The six questions",
  formLead: "Your role, region, scale and timeline. Enough for a straight answer on fit.",
  labels: {},
  serverErrors: {},
  ack: {
    subject: "We have your project: N.A. Structures",
    hello: (n) => `Thanks, ${n}. We've got your project.`,
    review: (sla) => `Your regional lead will review the fit against current production capacity and come back to you${sla ? ` ${sla}` : ""}.`,
    next: "If it's a match, the next step is a first coordination conversation about what you're building.",
  },
};

const fr: Dict = {
  home: "Accueil",
  menu: "Menu",
  startProject: "Démarrer un projet",
  startProjectCta: "Démarrer un projet",
  lastUpdated: "Dernière mise à jour",
  breadcrumb: "Fil d'Ariane",
  language: "Langue",
  skip: "Aller au contenu",
  footerNav: "Pied de page",
  submit: "Soumettre le projet",
  sending: "Envoi en cours…",
  sentOk: "Merci. Nous avons bien reçu votre projet. Votre responsable régional évaluera l'adéquation et vous répondra.",
  errorPrefix: "Erreur : ",
  networkError: "impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
  formNote:
    "Les soumissions sont transmises à votre responsable régional, qui vérifie l'adéquation avec notre capacité de production. Nous utilisons vos coordonnées uniquement pour répondre à cette demande.",
  select: "Sélectionner…",
  formHeading: "Les six questions",
  formLead: "Votre rôle, votre région, l'envergure et l'échéancier. Assez pour une réponse franche sur l'adéquation.",
  labels: {
    "/": "Accueil",
    "/our-method": "Notre méthode",
    "/engineering": "Ingénierie",
    "/manufactured-products": "Produits manufacturés",
    "/floors": "Planchers",
    "/roof": "Toitures",
    "/walls": "Murs",
    "/steel-lumber": "Acier et bois",
    "/projects": "Projets",
    "/markets": "Marchés",
    "/for-whom": "Pour qui",
    "/for-architects": "Pour les architectes",
    "/for-builders": "Pour les entrepreneurs généraux",
    "/for-owners-representatives": "Pour les représentants de propriétaires",
    "/about": "À propos",
    "/start-a-project": "Démarrer un projet",
  },
  serverErrors: {
    "Choose your role.": "Choisissez votre rôle.",
    "Choose a project region.": "Choisissez la région du projet.",
    "Tell us the approximate scale.": "Indiquez l'envergure approximative.",
    "Tell us your target timeline.": "Indiquez l'échéancier visé.",
    "Describe the project type and structural scope.": "Décrivez le type de projet et la portée structurale.",
    "Enter your name.": "Entrez votre nom.",
    "Enter a valid email address.": "Entrez une adresse courriel valide.",
    "Please check the highlighted fields.": "Veuillez vérifier les champs signalés.",
    "Too many submissions. Please try again later.": "Trop de soumissions. Veuillez réessayer plus tard.",
    "We could not verify that you are human. Please reload and try again.": "Nous n'avons pas pu vérifier que vous êtes humain. Rechargez la page et réessayez.",
    "We could not record your project right now. Please try again in a few minutes.": "Nous ne pouvons pas enregistrer votre projet pour le moment. Veuillez réessayer dans quelques minutes.",
  },
  ack: {
    subject: "Nous avons bien reçu votre projet : N.A. Structures",
    hello: (n) => `Merci, ${n}. Nous avons bien reçu votre projet.`,
    review: (sla) => `Votre responsable régional évaluera l'adéquation avec notre capacité de production actuelle et vous répondra${sla ? ` ${sla}` : ""}.`,
    next: "Si le projet convient, la prochaine étape est une première conversation de coordination sur ce que vous construisez.",
  },
};

export const ui = (locale: Locale): Dict => (locale === "fr" ? fr : en);

/** Page label in a locale, falling back to the English label. */
export const pageLabel = (locale: Locale, path: string, fallback: string) => ui(locale).labels[path] ?? fallback;

export const formatDate = (iso: string, locale: Locale) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString(locale === "fr" ? "fr-CA" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** French typography: "31,000" -> "31 000" (no-break space). */
export const localizeNumbers = (s: string, locale: Locale) => (locale === "fr" ? s.replace(/(\d),(\d{3})(?!\d)/g, "$1 $2") : s);
