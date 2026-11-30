import Certification from "../../types/Certification";
import Icon from "../icon/icon.component";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import SectionTitle from "../sectionTitle/sectionTitle.component";

type Props = {
    certifications: Array<Certification>
};

const monthYear = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });
const formatDate = (iso: string) => monthYear.format(new Date(`${iso}T00:00:00Z`));

// A certificate is still valid on its expiry date and expires the day after.
// The site renders in the visitor's browser, so this is checked on every visit, no rebuild needed.
const isExpired = (cert: Certification, now: Date) =>
    cert.expires !== undefined && new Date(`${cert.expires}T23:59:59`) < now;

export default function Certifications({ certifications }: Props) {
    const now = new Date();

    // Current certificates first, expired ones after; the data order is kept within each group.
    const sorted = [...certifications].sort((a, b) => Number(isExpired(a, now)) - Number(isExpired(b, now)));

    return (
        <div className="certs-main" id="certifications">
            <div className="certs-container">
                <div className="section">
                    <SectionTitle sheet="A-03">Certifications</SectionTitle>
                    <ul className="section-content cert-list">
                        {sorted.map((cert) => {
                            const expired = isExpired(cert, now);

                            return (
                                <li key={cert.url} className={expired ? "cert-item expired" : "cert-item"}>
                                    <a href={cert.url} target="_blank" rel="noreferrer" className="cert-link">
                                        <span className="cert-name">
                                            {cert.name}
                                            {expired && <span className="cert-status">Expired</span>}
                                        </span>
                                        <span className="cert-meta">
                                            {cert.issuer} · {formatDate(cert.issued)}
                                            {cert.expires && (expired
                                                ? ` · Expired ${formatDate(cert.expires)}`
                                                : ` · Valid until ${formatDate(cert.expires)}`)}
                                        </span>
                                        <span className="cert-verify">
                                            Verify
                                            <Icon icon={faArrowUpRightFromSquare} />
                                            <span className="visually-hidden"> (opens in a new tab)</span>
                                        </span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    )
}
