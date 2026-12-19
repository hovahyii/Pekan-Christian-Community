import Link from 'next/link';
import type { Metadata } from 'next';
import Layout from '../components/Layout';

export const metadata: Metadata = {
  title: 'Bible Study | Pekan Christian Community',
  description: 'Read Scripture with practical study guides, discussion questions, and prayer prompts for individuals and small groups.',
};

const studies = [
  {
    id: 'remaining-in-christ', title: 'Remaining in Christ', passage: 'John 15:1–17',
    introduction: 'Jesus uses the picture of a vine and its branches to describe life with Him. Read the whole passage before considering the questions below.',
    observe: ['Who are the vine, the gardener, and the branches in Jesus’ illustration?', 'What does Jesus repeat about remaining in Him, bearing fruit, and love?'],
    reflect: ['How does the image of a branch challenge self-reliance?', 'How do Jesus’ words about obedience and love fit together in this passage?'],
    practice: 'Choose one way to make room for Scripture and prayer this week, and one concrete way to love someone around you.',
    prayer: 'Ask Jesus to help you depend on Him and to shape your everyday choices with His love.',
  },
  {
    id: 'learning-to-pray', title: 'Learning to pray', passage: 'Matthew 6:5–15',
    introduction: 'In the Sermon on the Mount, Jesus teaches His disciples to pray without performing for others. Read His teaching and the prayer in their wider context.',
    observe: ['What attitudes toward prayer does Jesus warn against?', 'Which requests focus on God, and which address our everyday needs and relationships?'],
    reflect: ['What changes when you approach God as Father rather than as an audience to impress?', 'How does Jesus connect receiving forgiveness with forgiving others?'],
    practice: 'Use the Lord’s Prayer as a framework for your own words: worship, surrender, daily needs, forgiveness, and help against temptation.',
    prayer: 'Bring your real needs to the Father, and ask for help to forgive and to trust Him today.',
  },
  {
    id: 'loving-your-neighbour', title: 'Loving your neighbour', passage: 'Luke 10:25–37',
    introduction: 'A question about eternal life leads to Jesus’ story of a traveller in need. Pay attention to both the conversation and the story.',
    observe: ['What questions does the expert in the law ask Jesus?', 'What does the Samaritan do for the injured man, and what does his care cost him?'],
    reflect: ['How does Jesus’ final question shift the focus from defining a neighbour to becoming one?', 'What boundaries or assumptions might make it difficult for you to show mercy?'],
    practice: 'Identify one person whose need you might otherwise pass by. Choose a safe, practical way to offer help this week.',
    prayer: 'Ask God to give you compassion, wisdom, and willingness to act when someone needs care.',
  },
];

export default function BibleStudy() {
  return <Layout>
    <header className="study-page-header"><h1>Read deeply.<br />Grow together.</h1><p>You don’t need all the answers to begin. Bring a Bible, a curious mind, and a willingness to listen.</p></header>
    <section className="study-method" aria-labelledby="how-to-study"><h2 id="how-to-study">A simple way to study</h2><ol><li><strong>Read</strong><p>Pray for understanding, then read the whole passage slowly.</p></li><li><strong>Observe</strong><p>Notice the speaker, setting, repeated words, and connections.</p></li><li><strong>Reflect</strong><p>Consider the meaning in context before applying it to your life.</p></li><li><strong>Respond</strong><p>Choose a practical next step and bring it to God in prayer.</p></li></ol></section>
    <nav className="study-index" aria-label="Study guides">{studies.map(study => <a key={study.id} href={`#${study.id}`}>{study.title}<span>{study.passage}</span></a>)}</nav>
    <div className="study-guides">{studies.map(study => <article className="study-guide" id={study.id} key={study.id}>
      <p className="passage-reference">{study.passage}</p><h2>{study.title}</h2><p>{study.introduction}</p>
      <a className="text-link" href={`https://www.biblegateway.com/passage/?search=${encodeURIComponent(study.passage)}&version=NIV`} target="_blank" rel="noopener noreferrer">Read {study.passage} on Bible Gateway (NIV)</a>
      <div className="study-questions"><section><h3>Observe the passage</h3><ul>{study.observe.map(question => <li key={question}>{question}</li>)}</ul></section><section><h3>Reflect & discuss</h3><ul>{study.reflect.map(question => <li key={question}>{question}</li>)}</ul></section></div>
      <h3>Put it into practice</h3><p>{study.practice}</p><h3>Prayer prompt</h3><p>{study.prayer}</p>
    </article>)}</div>
    <aside className="study-note"><h2>Keep Scripture at the centre.</h2><p>These are introductory discussion guides, not quotations from Scripture or a substitute for reading the biblical text. Read in context, compare your observations with the passage, and discuss difficult questions with a trusted church leader.</p><Link href="/devotion" className="text-link">Continue with daily devotion</Link></aside>
  </Layout>;
}
