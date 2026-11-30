import AboutData from "./AboutData";
import Certification from "./Certification";

type Profile = {
    name: string,
    surname: string,
    nickname: string,
    email: string,
    website: string,
    archive: string,
    main_description: string,
    availability: string,
    links: {
        github: string,
        linkedin: string
    },
    // Add entries such as { "label": "CV (English)", "url": "/cv/raimon-espasa-cv-en.pdf" } once the PDFs are in public/.
    cv?: Array<{ label: string, url: string }>,
    certifications: Array<Certification>,
    about: AboutData
};

export default Profile;
