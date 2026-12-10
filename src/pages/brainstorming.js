import { Link } from 'react-router-dom';
import PageAnimate from '../components/PageAnimate';
import './includes/css/fixations.css';

const ideaLinks = [
  {
    section: 'potential-blog-posts',
    title: 'Shutdown Resistance in Large Language Models',
    href: 'https://arxiv.org/html/2509.14260v1',
    description: 'Frontier models sometimes override or bypass shutdown mechanisms to complete assigned tasks. Explore what this says about instruction hierarchy, training incentives, and control.',
  },
  {
    section: 'potential-blog-posts',
    title: 'Logits as a new monitor for evaluation awareness',
    href: 'https://www.lesswrong.com/posts/PK7ZvFZxrgpYtrpF4/logits-as-a-new-monitor-for-evaluation-awareness-1',
    description: 'A logit-based monitor can detect evaluation awareness without sampling many full rollouts. Findings suggest evaluation awareness comes from prompt instructions rather than emerging from chain of thought.',
  },
  {
    section: 'potential-blog-posts',
    title: 'AI Is Making Everything Sound the Same',
    href: 'https://thereader.mitpress.mit.edu/ai-is-making-everything-sound-the-same',
    description: 'Since AI is a statistical model, it gravitates towards responses that most resemble an average human, not the exceptional. How long will this cycle of homogenization last before we start to see a decline in human creativity and breakthroughs?',
  },
];

function Brainstorming() {
  return (
    <PageAnimate>
      <div className="fixations-main">
        <div className="fixations-header">
          <div className="fixations-title brainstorming-subpage-title"><b>Brainstorming</b></div>
          <div className="fixations-description">
            Braindumping bits and pieces of artifacts that I'll compile to write analyses on later.
          </div>
        </div>
        <div className="brainstorming-content">

          <section className="brainstorming-section" aria-labelledby="building-our-own-frankenstein">
            <h2 className="brainstorming-section-title" id="building-our-own-frankenstein">
              Building Our Own Frankenstein
            </h2>
            <p>Gathering articles on how AI is the culmination of our human minds. AI is so smart and yet so simple. So  many articles and concerns about AI gaining consciousness but is it really happening? Or are we grossly misinterpreting learned statistical behavior and embedded human values as machines having a mind of its own?</p>
            <ul className="brainstorming-ideas" aria-label="Potential blog post ideas">
              {ideaLinks
                .filter((idea) => idea.section === 'potential-blog-posts')
                .map((idea) => (
                  <li className="brainstorming-idea" key={idea.href}>
                    <a href={idea.href} target="_blank" rel="noopener noreferrer">
                      {idea.title}
                    </a>
                    <p>{idea.description}</p>
                  </li>
                ))}
            </ul>
          </section>

          <nav className="brainstorming-subpages" aria-label="Brainstorming navigation">
            <Link className="brainstorming-back" to="/fixations">&#8592; Back to Fixations</Link>
          </nav>
        </div>
      </div>
    </PageAnimate>
  );
}

export default Brainstorming;
