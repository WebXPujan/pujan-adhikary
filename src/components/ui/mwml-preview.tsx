import { ReceiptPrinter, type Memory } from "./receipt-printer";

const placeholderPhoto = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="720" height="720" viewBox="0 0 720 720"><rect width="720" height="720" fill="#e8c8b7"/><circle cx="520" cy="180" r="75" fill="#fff1cd"/><path d="M0 460 Q180 250 360 460 T720 430 V720 H0" fill="#9da994"/><path d="M0 570 Q240 420 480 550 T720 540 V720 H0" fill="#6d8272"/><text x="360" y="650" text-anchor="middle" fill="white" font-family="sans-serif" font-size="24">Your photograph goes here</text></svg>')}`;
const sampleMemories: Memory[] = [
  { year: 2022, month: "January", title: "मायाको सुरुवात", message: "तिमी र म, एउटा नयाँ कथा। तिमीसँग हरेक पल मायाले भरियो।",
    lettering: { date: "janavarI 2022", dateLabel: "जनवरी २०२२", title: "dfofsf] ;'/'jft", message: "ltdL / d, Pp6f gofF syf. ltdL;Fu x/]s kn dfofn] el/of].", footer: ";w}F, ltdL / d." },
    photo: placeholderPhoto, photoAlt: "Illustrated landscape placeholder for our first memory" },
  { year: 2023, month: "June", title: "तिमी नै मेरो घर", message: "तिमीसँग हरेक दिन रमाइलो छ। साना पलमा पनि धेरै माया छ।",
    lettering: { date: "jauna 2023", dateLabel: "जुन २०२३", title: "ltdL g} d]/f] 3/", message: "ltdL;Fu x/]s lbg /dfOnf] 5. ;fgf kndf klg w]/} dfof 5.", footer: ";w}F, ltdL / d." },
    photo: placeholderPhoto, photoAlt: "Illustrated landscape placeholder for a day together" },
  { year: 2024, month: "December", title: "सधैँ तिमीसँग", message: "यो साल पनि तिमी र म। हरेक मौसममा तिमीसँग रहने चाहना छ।",
    lettering: { date: "iDsa]mbar 2024", dateLabel: "डिसेम्बर २०२४", title: ";w}F ltdL;Fu", message: "of] ;fn klg ltdL / d. x/]s df};ddf ltdL;Fu /xg] rfxgf 5.", footer: ";w}F, ltdL / d." },
    photo: placeholderPhoto, photoAlt: "Illustrated landscape placeholder for another year together" },
];

export function MwmlPreview() {
  return <><ReceiptPrinter memories={sampleMemories} />
    <p className="receipt-preview-label">MWML · local styling preview · sample data</p></>;
}
