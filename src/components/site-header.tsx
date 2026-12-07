import Link from "next/link";
const links = [["About","/about"],["Journey","/journey"],["Expertise","/expertise"],["Community","/community"],["Contact","/contact"]];
export function SiteHeader(){return <header className="site-header"><div className="container nav"><Link className="brand" href="/">AMARENDRA <span>PATTNAIK</span></Link><nav className="nav-links" aria-label="Main navigation">{links.map(([label,href])=><Link href={href} key={href}>{label}</Link>)}</nav></div></header>}
