type Certification = {
    name: string,
    issuer: string,
    // ISO dates (YYYY-MM-DD), as shown on the verification page.
    issued: string,
    // Leave out for certificates that never expire.
    expires?: string,
    // Public verification page, opened in a new tab.
    url: string
};

export default Certification;
