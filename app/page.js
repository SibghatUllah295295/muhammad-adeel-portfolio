const EMAIL = "adeelofficial909@gmail.com";
const PHONE_DISPLAY = "+31 6 57443301";
const WA_LINK =
  "https://wa.me/31657443301?text=" +
  encodeURIComponent("Hello Adeel, I found your portfolio and would like to get in touch.");

const experience = [
  {
    role: "Customer Support & Administrative Assistant",
    org: "VariousLocalRoles",
    place: "Wageningen Area",
    period: "2024 – Present",
    points: [
      "Warmly welcomed visitors and clients, providing accurate information and maintaining a hospitable environment.",
      "Handled phone inquiries and email communications with high customer satisfaction standards.",
      "Supported day-to-day operational logistics, calendar scheduling, and accurate record-keeping in administrative software.",
      "Managed unexpected situations and guest requests calmly and professionally.",
    ],
  },
  {
    role: "Freelance Customer Support & Digital Services Specialist",
    org: "Self-Employed",
    place: "International clients",
    period: "2021 – Present",
    points: [
      "Managed direct client communications, scheduling, and service requests via digital platforms for international clients.",
      "Maintained accurate data entry, document archiving, and reporting using MS Office tools.",
      "Ensured 100% on-time execution of client inquiries, maintaining strict quality and service standards.",
    ],
  },
];

const skills = [
  "Guest Reception & Check-in",
  "Customer Service Excellence",
  "Multiline Phone Switchboard",
  "MS Office & Administration",
  "Schedule & Booking Management",
  "Problem Solving & Adaptability",
  "Attention to Detail",
  "Multitasking Under Pressure",
];

const strengths = [
  {
    title: "Front desk and reception",
    text: "Greeting guests, checking them in, and answering a multiline phone switchboard.",
  },
  {
    title: "Office administration",
    text: "Scheduling, bookings, data entry, document archiving, and reporting in Word, Excel, and Outlook.",
  },
  {
    title: "Client communication",
    text: "Clear, courteous phone and email contact, in professional English.",
  },
];

function WhatsAppIcon({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
      <path d="M16.003 3C8.83 3 3 8.83 3 16c0 2.29.6 4.52 1.74 6.49L3 29l6.68-1.75A12.94 12.94 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16.003 3Zm0 23.7c-1.95 0-3.86-.53-5.53-1.52l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.66 10.66 0 0 1 5.3 16c0-5.9 4.8-10.7 10.7-10.7S26.7 10.1 26.7 16s-4.8 10.7-10.7 10.7Zm5.87-8c-.32-.16-1.9-.94-2.2-1.04-.3-.1-.5-.16-.72.16-.22.32-.83 1.04-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.15-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.62c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="#top">Muhammad Adeel</a>
          <nav aria-label="Main">
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#education">Education</a></li>
              <li><a className="nav-cta" href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="status"><span className="dot" aria-hidden="true" />Open to in-office roles</p>
              <h1>Muhammad Adeel</h1>
              <p className="title">Customer Support &amp; Administrative Professional</p>
              <p className="lead">
                I welcome guests, run the phones, and keep the day&rsquo;s schedule and records in
                order. I&rsquo;m looking for an in-office position in reception, administration, or
                customer services in all over the Netherland.
              </p>
              <div className="actions">
                <a className="btn primary" href={WA_LINK} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
                <a className="btn ghost" href={`mailto:${EMAIL}`}>Send an email</a>
              </div>
            </div>

            <aside className="glance" aria-label="At a glance">
              <img
                className="portrait"
                src="/adeel.jpg"
                alt="Portrait of Muhammad Adeel in a black suit and tie"
                width="483"
                height="573"
              />
              <dl>
                <div><dt>Based in</dt><dd>Wageningen area, Netherlands</dd></div>
                <div><dt>Looking for</dt><dd>Office-based work: reception, admin, customer service</dd></div>
                <div><dt>Experience</dt><dd>Customer support since 2021</dd></div>
                <div><dt>Languages</dt><dd>English (fluent, professional) &middot; Urdu / Punjabi (native)</dd></div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="section" id="about">
          <div className="wrap">
            <h2>About me</h2>
            <div className="about-grid">
              <p className="about-text">
                I work in customer support and office administration, and I&rsquo;ve spent the last
                few years dealing with people directly: at a front desk, on the phone, and by email.
                I stay calm when plans change, I keep accurate records, and I follow through on every
                request. My Bachelor&rsquo;s degree in Information Technology gives me a solid base
                in databases, structured workflows, and clear technical communication.
              </p>
              <ul className="strengths">
                {strengths.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section alt" id="experience">
          <div className="wrap">
            <h2>Work experience</h2>
            <ol className="timeline">
              {experience.map((job) => (
                <li key={job.role}>
                  <div className="job-head">
                    <h3>{job.role}</h3>
                    <p className="period">{job.period}</p>
                  </div>
                  <p className="org">{job.org} <span>|</span> {job.place}</p>
                  <ul>
                    {job.points.map((p) => (<li key={p}>{p}</li>))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="wrap">
            <h2>Skills</h2>
            <ul className="skill-list">
              {skills.map((s) => (<li key={s}>{s}</li>))}
            </ul>
            <div className="tools">
              <div>
                <h3>Customer-focused communication</h3>
                <p>Practical expertise in hospitality etiquette and guest resolution.</p>
              </div>
              <div>
                <h3>MS Office &amp; digital tools</h3>
                <p>Proficient in Word, Excel, Outlook, and administrative booking management tools.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="education">
          <div className="wrap">
            <h2>Education &amp; languages</h2>
            <div className="edu-grid">
              <div className="card">
                <h3>Bachelor of Science in Information Technology (BSIT)</h3>
                <p className="org">Ghazi University <span>|</span> 2021 – 2025</p>
                <p>
                  Strong foundation in database management, structured workflows, systems
                  administration, and technical communication.
                </p>
              </div>
              <div className="card">
                <h3>Languages</h3>
                <ul className="langs">
                  <li><strong>English</strong><span>Fluent (professional)</span></li>
                  <li><strong>Urdu / Punjabi</strong><span>Native</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="wrap contact-grid">
            <div>
              <h2>Let&rsquo;s talk about your office</h2>
              <p className="contact-lead">
                If you have a reception, administration, or customer service vacancy, send me a
                message. WhatsApp is the fastest way to reach me.
              </p>
            </div>
            <ul className="contact-list">
              <li>
                <span>WhatsApp</span>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer">{PHONE_DISPLAY}</a>
              </li>
              <li>
                <span>Email</span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <span>Location</span>
                <p>Wageningen area, Netherlands</p>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <p>&copy; {new Date().getFullYear()} Muhammad Adeel</p>
        </div>
      </footer>

      <a
        className="wa-float"
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Muhammad Adeel on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}
