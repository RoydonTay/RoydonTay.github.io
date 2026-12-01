export default function Footer() {
  return (
    <footer className="site-footer band--record">
      <div className="container site-footer__inner">
        <div className="site-footer__lead">
          <h2>Reach out to me.</h2>
          <p className="site-footer__note">
            Based in Singapore. Open to AI engineering, machine learning, and applied research
            conversations.
          </p>
        </div>
        <div className="site-footer__actions" aria-label="Footer links">
          <a className="pill record-cta" href="mailto:roydontay21@gmail.com">
            roydontay21@gmail.com
          </a>
          <div className="site-footer__links">
            <a href="https://www.linkedin.com/in/roydon-tay/" target="_blank" rel="noreferrer">
              linkedin
            </a>
            <a href="https://github.com/RoydonTay" target="_blank" rel="noreferrer">
              github
            </a>
          </div>
        </div>
        <div className="site-footer__colophon">
          <p>Roydon Tay Kaiying</p>
        </div>
      </div>
    </footer>
  );
}
