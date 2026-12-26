import Link from "next/link";

const sections = [
  { title: "SA TAHIMIK NA BAHAGI NG BUHAY", description: "Mga salitang nais kong iwan sa pagitan ng mga araw.", href: "/writings/sa-tahimik-na-bahagi-ng-buhay", language: "TAGALOG" },
  { title: "A QUIET CONVERSATION UNDER AN UMBRELLA", description: "A space for reflections, stories, and conversations.", href: "/writings/a-quiet-conversation-under-an-umbrella", language: "ENGLISH" },
  { title: "LETTERS LEFT BEHIND", description: "Letters, thoughts, and words kept for the moments that need them.", href: "/writings/letters-left-behind", language: "LETTERS" },
];

export default function Home() {
  return <div className="shell">
    <header className="topbar"><Link className="brand" href="/">JENPREFERSTOYOU</Link><nav className="nav">
      <Link href="/">Home</Link><Link href="/publications">Writings</Link><Link href="/archive">Archive</Link><Link href="/search">Search</Link><Link href="/podcast">Podcast</Link><Link href="/she-speaks">She Speaks</Link><Link href="/about">About</Link><Link href="/reader-corner">Reader’s Corner</Link><Link href="/privacy-copyright">Privacy</Link><Link href="/terms">Terms</Link><Link href="/contact">Contact</Link><Link href="/reader">My reading</Link><Link href="/login">Sign in</Link>
    </nav></header>
    <main className="main">
      <section className="hero"><div><div className="eyebrow">A personal library of words and reflections</div>
        <h1>One umbrella.<br/>Many stories.</h1>
        <p className="lead">A quiet corner for writings, reflections, ideas, advocacy, and conversations. Come as you are. Read at your own pace.</p>
        <div className="actions"><Link className="button" href="/publications">Explore the writings</Link><Link className="button secondary" href="/about">Behind the umbrella</Link></div>
        <p className="note">Public reading is open. You do not need an account to explore.</p>
      </div><div className="art-panel"><div><div className="umbrella">☂</div><div className="wordmark">JENPREFERSTOYOU</div><p className="note" style={{textAlign:"center"}}>A space beneath one umbrella.</p></div></div></section>
      <section style={{padding:"30px 0 70px"}}><div className="eyebrow">Explore the publications</div><h2 style={{fontSize:34}}>Words to spend time with</h2><div className="tiles">{sections.map(item=><article className="tile" key={item.href}><div className="status">{item.language}</div><h3>{item.title}</h3><p className="note">{item.description}</p><Link className="button secondary" href={item.href}>Visit section</Link></article>)}</div></section>
    </main>
    <footer className="footer"><span>JENPREFERSTOYOU</span><span>ONE UMBRELLA. DIFFERENT EXPERIENCES.</span></footer>
  </div>;
}
