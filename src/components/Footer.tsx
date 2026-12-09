import Link from "next/link";
export default function Footer() {
  return (
    <footer className="site-footer wrap">
      <Link href="/" className="footer-name">
        Suraj Guvaju<span>Software Engineer</span>
      </Link>
      <p>Built with care in Kathmandu.</p>
      <div>
        <Link href="/cv">CV library</Link>
        <Link href="/#projects">Work</Link>
        <a href="#top">Back to top</a>
      </div>
      <span className="footer-copyright">
        © {new Date().getFullYear()} Suraj Guvaju
      </span>
    </footer>
  );
}
