import Image from 'next/image';
import Link from 'next/link';
import Layout from './components/Layout';

export default function Home() {
  return (
    <Layout>
      <section className="home-hero" aria-labelledby="welcome-title">
        <div className="hero-copy">
          <h1 id="welcome-title">Growing in faith.<br />Walking together.</h1>
          <p>A community of Christian students in Pekan, sharing life, opening Scripture, and encouraging one another to follow Jesus.</p>
          <div className="hero-actions">
            <Link className="button-primary" href="/bible-study">Explore Bible study</Link>
            <Link className="text-link" href="#community-moments">See our community</Link>
          </div>
        </div>
        <figure className="hero-photo">
          <Image src="/2026/caroling.jpeg" alt="Caroling gathering shared by Pekan Christian Community" width={1200} height={900} priority sizes="(max-width: 760px) 100vw, 55vw" />
          <figcaption>Sharing the joy of Christmas · Caroling 2026</figcaption>
        </figure>
      </section>

      <section className="welcome-strip" aria-labelledby="belong-title">
        <h2 id="belong-title">A place to belong.<br />A faith to grow in.</h2>
        <div><p>Founded in 2023, PCC brings Christian students together across denominations. We make room for honest questions, shared encouragement, and a deeper relationship with Christ.</p><Link href="/about" className="text-link">Meet Pekan Christian Community</Link></div>
      </section>

      <section className="grow-section" aria-labelledby="grow-title">
        <div className="section-heading"><h2 id="grow-title">Open the Word.<br />Bring your questions.</h2><p>Start on your own, or read with a friend. These guides help you observe the passage, reflect on its meaning, and put faith into practice.</p></div>
        <div className="study-preview">
          <div className="featured-study"><p className="passage-reference">John 15:1–17</p><h3>Remaining in Christ</h3><p>What does it mean to stay close to Jesus in the middle of everyday life? Explore His picture of the vine and branches.</p><Link href="/bible-study#remaining-in-christ" className="button-primary">Open the study guide</Link></div>
          <div className="reading-links"><Link href="/bible-study#learning-to-pray"><span>Matthew 6:5–15</span><h3>Learning to pray</h3><p>A conversation about trust, daily needs, and forgiveness.</p></Link><Link href="/devotion"><span>Our Daily Bread</span><h3>Make space for daily devotion</h3><p>Pause, read, reflect, and pray.</p></Link></div>
        </div>
      </section>

      <section id="community-moments" className="moments-section" aria-labelledby="moments-title">
        <div className="section-heading"><h2 id="moments-title">Faith shared.<br />Memories made.</h2><p>A glimpse of life together. Watch our group caroling video and share in the joy of the season.</p></div>
        <figure className="caroling-video"><video controls playsInline preload="none" poster="/2026/caroling.jpeg" aria-label="Pekan Christian Community group caroling video, 2026"><source src="/2026/carolling.mp4" type="video/mp4" />Your browser does not support video playback. <a href="/2026/carolling.mp4">Open the caroling video</a>.</video><figcaption><strong>Christmas caroling, together</strong><span>PCC community memories · 2026</span><a href="/2026/carolling.mp4" target="_blank" rel="noopener noreferrer">Open video in a new tab</a></figcaption></figure>
        <p className="media-note">The recording is shared as provided. A transcript is not yet available.</p>
        <div className="memory-gallery">
          <Link href="/blogs/a-beacon-of-light-good-friday-gathering"><figure><Image src="/blogs/good-friday.jpg" alt="Photo from PCC’s Good Friday gathering" width={800} height={600} sizes="(max-width: 760px) 100vw, 33vw" /><figcaption>Good Friday gathering<span>Remembering Christ, together</span></figcaption></figure></Link>
          <Link href="/blogs/boardgame-night"><figure><Image src="/blogs/boardgame.jpg" alt="Photo from PCC’s boardgame night" width={800} height={600} sizes="(max-width: 760px) 100vw, 33vw" /><figcaption>Boardgame night<span>Friendship around the table</span></figcaption></figure></Link>
          <Link href="/blogs/christmas-carolling-at-umpsa"><figure><Image src="/blogs/carolling.jpg" alt="Photo from PCC’s caroling night at UMPSA" width={800} height={600} sizes="(max-width: 760px) 100vw, 33vw" /><figcaption>Caroling at UMPSA<span>A look back at Christmas 2023</span></figcaption></figure></Link>
        </div>
      </section>
    </Layout>
  );
}
