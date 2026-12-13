import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faBoxArchive } from "@fortawesome/free-solid-svg-icons";
import Icon from "../icon/icon.component";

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
                    <a href="#home" title="Back to top"><span className="enfas">raiesbo</span></a>
                </h5>
            </div>
        </footer>
    )
}
