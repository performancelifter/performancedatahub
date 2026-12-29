"use client";
import { useLanguage } from "./i18n";

function Contact() {
  return (
    <a href="mailto:performancelifter@gmail.com">performancelifter@gmail.com</a>
  );
}

function Owner({ en }: { en: boolean }) {
  return (
    <p>
      Philipp Sebastian Weinhandl
      <br />
      Söding-Sankt Johann, {en ? "Austria" : "Österreich"}
      <br />
      <Contact />
    </p>
  );
}

export function LegalNotice() {
  const en = useLanguage().language === "en";
  return (
    <main className="legal block">
      <article className="wrap">
        <h1>{en ? "Legal notice" : "Impressum"}</h1>
        <h2>{en ? "Media owner and contact" : "Medieninhaber und Kontakt"}</h2>
        <Owner en={en} />
        <h2>{en ? "Media disclosure" : "Offenlegung nach § 25 MedienG"}</h2>
        <p>
          {en
            ? "PerformanceLifter is Philipp Weinhandl’s personal project. He shares his background and app ideas. The blog covers sport scientific topics."
            : "PerformanceLifter ist ein persönliches Projekt von Philipp Weinhandl. Er stellt seinen Werdegang und App-Ideen vor. Im Blog geht es um sportwissenschaftliche Themen."}
        </p>
      </article>
    </main>
  );
}

export function Privacy() {
  const en = useLanguage().language === "en";
  return (
    <main className="legal block">
      <article className="wrap">
        <h1>{en ? "Privacy policy" : "Datenschutzerklärung"}</h1>
        <h2>{en ? "Data controller and contact" : "Verantwortlicher und Kontakt"}</h2>
        <Owner en={en} />
        <h2>{en ? "Visiting this website" : "Besuch der Website"}</h2>
        <p>
          {en
            ? "World4You Internet Services GmbH in Linz, Austria, hosts this website. When you visit, its servers receive your IP address, the requested page, the time of the request and technical details such as your browser type. I rely on my legitimate interest in keeping the website available and secure (Art. 6(1)(f) GDPR)."
            : "Die World4You Internet Services GmbH in Linz, Österreich, hostet diese Website. Beim Aufruf erhält der Server deine IP-Adresse, die angeforderte Seite, den Zeitpunkt der Anfrage und technische Angaben wie den Browsertyp. Die Verarbeitung beruht auf meinem berechtigten Interesse am sicheren und zuverlässigen Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO)."}
        </p>
        <p>
          <a href="https://www.world4you.com/en/hosting/gdpr-hosting">World4You</a>
          {en
            ? " states that it deletes server logs after two weeks."
            : " löscht die Serverprotokolle nach eigenen Angaben nach zwei Wochen."}
        </p>
        <h2>
          {en
            ? "Display preferences and browser storage"
            : "Anzeige und Browserspeicher"}
        </h2>
        <p>
          {en
            ? "When you choose a language or theme, your browser saves the setting locally under performancelifter-language (de or en) or performancelifter-theme (light or dark). The site reads these settings on later visits. You can change them in the header or remove them by clearing site data. There is no automatic expiry."
            : "Wenn du die Sprache oder den Farbmodus wählst, speichert dein Browser die Auswahl lokal unter performancelifter-language (de oder en) bzw. performancelifter-theme (light oder dark). Bei späteren Besuchen liest die Website diese Einstellungen aus. Du kannst sie in der Kopfzeile ändern oder über die Website-Daten im Browser löschen. Es gibt keine automatische Ablauffrist."}
        </p>
        <p>
          {en
            ? "I use these preferences to remember your choices (legitimate interest under Art. 6(1)(f) GDPR). I do not analyse visitor statistics or send newsletters. The website serves fonts and images locally and uses no advertising or analytics cookies."
            : "Mein berechtigtes Interesse ist es, dir die gewählte Ansicht beim nächsten Besuch wieder anzuzeigen (Art. 6 Abs. 1 lit. f DSGVO). Ich werte keine Besucherstatistiken aus und versende keinen Newsletter. Die Website lädt Schriften und Bilder lokal und verwendet keine Werbe- oder Analyse-Cookies."}
        </p>
        <h2>{en ? "Email enquiries" : "Anfragen per E-Mail"}</h2>
        <p>
          {en
            ? "The contact link opens your email app. If you send an email, I use your address, any name you provide and your message to respond. For general questions, my legitimate interest is replying to your enquiry (Art. 6(1)(f) GDPR). Please do not send medical records."
            : "Der Kontaktlink öffnet dein E-Mail-Programm. Wenn du eine E-Mail sendest, verwende ich deine Adresse, gegebenenfalls deinen Namen und deine Nachricht zur Beantwortung. Bei allgemeinen Fragen liegt mein berechtigtes Interesse darin, dein Anliegen zu beantworten (Art. 6 Abs. 1 lit. f DSGVO). Bitte sende keine medizinischen Befunde."}
        </p>
        <p>
          {en
            ? "I need a reply address to respond. I use Gmail (Google Ireland Limited, Ireland). I keep your messages and my replies in Gmail after your enquiry is resolved. I have not set a fixed deletion period."
            : "Für eine Antwort brauche ich eine Rücksendeadresse. Ich nutze Gmail von Google Ireland Limited, Irland. Auch nachdem dein Anliegen erledigt ist, bewahre ich deine Nachrichten und meine Antworten in Gmail auf. Eine feste Löschfrist habe ich bisher nicht festgelegt."}
        </p>
        <p>
          {en
            ? "Google may process data outside the European Economic Area, including in the US. For transfers to certified US recipients such as Google LLC, Google relies on the EU–US Data Privacy Framework. See "
            : "Google kann Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten, auch in den USA. Für Übermittlungen an zertifizierte US-Empfänger wie Google LLC stützt sich Google auf den EU-US-Datenschutzrahmen. Mehr dazu findest du in "}
          <a href={`https://policies.google.com/privacy/frameworks?hl=${en ? "en" : "de"}`}>
            {en ? "Google’s data transfer safeguards" : "Googles Hinweisen zu Datenübermittlungen"}
          </a>.
        </p>
        <h2>{en ? "External links" : "Externe Links"}</h2>
        <p>
          {en
            ? "Social profiles and research sources are linked, not embedded. When you follow a link, the destination’s privacy policy applies."
            : "Social-Media-Profile und Fachquellen sind als Links eingebunden. Wenn du einen Link öffnest, gelten auf der Zielseite die Datenschutzhinweise des jeweiligen Anbieters."}
        </p>
        <h2>{en ? "Your rights" : "Deine Rechte"}</h2>
        <p>
          {en
            ? "Subject to the legal conditions, you can request access, correction, erasure, restriction or portability of your data. You may withdraw consent at any time for the future. Contact me at "
            : "Unter den gesetzlichen Voraussetzungen hast du Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit. Eine erteilte Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen. Schreib dafür an "}
          <Contact />.
        </p>
        <p>
          <strong>
            {en
              ? "You may object to processing based on legitimate interests for reasons relating to your particular situation (Art. 21 GDPR)."
              : "Du kannst einer Verarbeitung aufgrund berechtigter Interessen aus Gründen deiner besonderen Situation widersprechen (Art. 21 DSGVO)."}
          </strong>
        </p>
        <p>
          {en
            ? "You may lodge a complaint with a supervisory authority, including the "
            : "Du kannst dich bei einer Aufsichtsbehörde beschweren, etwa bei der "}
          <a href="https://dsb.gv.at/">
            {en
              ? "Austrian Data Protection Authority"
              : "österreichischen Datenschutzbehörde"}
          </a>
          .
        </p>
      </article>
    </main>
  );
}
