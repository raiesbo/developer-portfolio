import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faBoxArchive } from "@fortawesome/free-solid-svg-icons";
import Icon from "../icon/icon.component";

const REPOSITORY = "https://github.com/raiesbo/developer-portfolio"

export default function Footer() {
    return (
        <footer className="footer-main">
            <div className="footer-container">
                <div className="icons">
                    <a href="https://github.com/raiesbo" target="_blank" rel="noreferrer" title="GitHub"><Icon icon={faGithub} size="lg" /></a>
                    <a href="https://www.linkedin.com/in/raiesbo/" target="_blank" rel="noreferrer" title="LinkedIn"><Icon icon={faLinkedinIn} size="lg" /></a>
                    <a href="https://archive.raiesbo.com/" target="_blank" rel="noreferrer" title="Archive"><Icon icon={faBoxArchive} /></a>
                </div>
                <h5>
                    Built and Designed with <span>React, Vite, CSS</span> by <br />
                    <a href="#top" title="Back to top"><span className="enfas">raiesbo</span></a>
                </h5>
                <p className="footer-meta">
                    <a href="/how-this-site-runs/">How this site runs</a>
                    {__BUILD_COMMIT__ && (
                        <>
                            {" · "}
                            <a href={`${REPOSITORY}/commit/${__BUILD_COMMIT__}`} target="_blank" rel="noreferrer" title={`Version from ${__BUILD_DATE__}`}>{__BUILD_COMMIT__.slice(0, 7)}</a>
                        </>
                    )}
                </p>
            </div>
        </footer>
    )
}
