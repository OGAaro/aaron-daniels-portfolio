export default function Nav() {
  return (
    <nav>
      <a className="nav-logo" href="/" title="Back to ADJR Consulting" style={{ textDecoration: 'none', color: 'inherit' }}>AD<span>.</span></a>
      <ul className="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#certifications">Certifications</a></li>
        <li><a href="/">Consulting</a></li>
      </ul>
    </nav>
  );
}
