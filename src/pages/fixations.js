import './includes/css/fixations.css';
import { Link } from 'react-router-dom';
import PageAnimate from '../components/PageAnimate';

function Fixations() {
  return (
    <PageAnimate>
      <div className="fixations-main">
        <div className="fixations-header">
          <div className="fixations-title"><b>Fixations</b></div>
          <div className="fixations-description">
            Conglomerate of things that I find interesting, and things that I want to remember.
          </div>
        </div>
      <div className="fixations-content">
          <div className="fixations-literature">
            <h3>Intriguing pieces of literature</h3>
              <ul>
                <li>"Security takes many forms. There is the security of knowing one has a statistically smaller chance of getting shot with an arrow. And then there’s the security of knowing that there are people in the world who will care deeply if one is."- <a href="https://www.goodreads.com/en/book/show/56269264-the-dawn-of-everything" target="_blank" rel="noopener noreferrer">David Graeber and David Wengrow, The Dawn of Everything: A New History of Humanity</a> </li>
                <br></br>
                <li>"Empathy and compassion are evolved states of being. They require the mental capacity to step past our most primal urges of being fearful of the unknown." - <a href="https://www.youtube.com/watch?v=5uFwyPP5GOQ" target="_blank" rel="noopener noreferrer">Gov. Pritzker Commencement Address: Kindness is Intelligence</a></li>
                <br></br>
                <li>"The world is very different now. For man holds in his mortal hands the power to abolish all forms of human poverty and all forms of human life." - <a href="https://www.archives.gov/milestone-documents/president-john-f-kennedys-inaugural-address" target="_blank" rel="noopener noreferrer">John F. Kennedy's Inaugural Address</a></li>
                <br></br>
                <li>"We are, in short, motivated as much by internal as by external rewards." - <a href="https://www.goodreads.com/en/book/show/50489349-the-alignment-problem" target="_blank" rel="noopener noreferrer">Brian Christian, The Alignment Problem</a></li>
                <br></br>
                <li>"...it is precisely this knowledge of knowing what to look for in reaching the decision that is the special expertise people have." - <a href="https://www.goodreads.com/en/book/show/50489349-the-alignment-problem" target="_blank" rel="noopener noreferrer">Brian Christian, The Alignment Problem</a></li>

              </ul>
            <h4>Videos:</h4>
              <ul>
                <li><a href="https://www.youtube.com/watch?v=yc4M935AcGU" target="_blank" rel="noopener noreferrer">Why Did Evolution Keep Autism?</a></li>
                <li><a href="https://www.youtube.com/watch?v=j5v8D-alAKE&t=54s" target="_blank" rel="noopener noreferrer">This is why we can't have nice things</a></li>
                <li><a href="https://www.youtube.com/watch?v=FCQS17qoM3c" target="_blank" rel="noopener noreferrer">I fact checked the literacy crisis</a></li>
              </ul>
            <h4>Book Recommendations:</h4>
              <ul>
                <li><a href="https://www.goodreads.com/en/book/show/18373.Flowers_for_Algernon">Flowers for Algernon by Daniel Keyes</a></li>
                <li><a href="https://www.goodreads.com/en/book/show/34051011-pachinko">Pachinko by Min Jin Lee</a></li>
                <li><a href="https://www.goodreads.com/book/show/6969.Emma">Emma by Jane Austen</a></li>
              </ul>

          </div>
          <div className="fixations-new-york">
            <h3>Notable entities in NYC</h3>
            <h4>Places:</h4>
              <ul>
                <li>NYPL Bryant Park</li>
                <li>Grand Central Terminal</li>
                <li>Morgan Library and Museum</li>
                <li>Hunter's Point Park</li>
                <li>WNYC Transmitter Park</li>
                <li>Astoria Park</li>
                <li>Jane's Carousel / Brooklyn Bridge Park Area</li>
                <li>myplasticheart</li>
              </ul>
            <h4>Meals:</h4>
              <ul>
                <li><b>Yemenat</b> ☆ Lamb Haneeth and Rashoosh</li>
                <li><b>Olle</b> ☆ Byeong-uh Jorim</li>
                <li><b>Izakaya Seasun</b> ☆ Matcha Makgeolli</li>
                <li><b>Masa Madre</b> ☆ Weekend tamales</li>
                <li><b>Omusubi Gonbei</b> ☆ Any onigiri</li>
              </ul>

            <h4>Sweets:</h4>
              <ul>
                <li><b>Hana's Gelateria</b> ☆ Jasmine Gelato</li>
                <li><b>Mixue</b> ☆ $1.39 Ice Cream</li>
                <li><b>Auntea Jenny</b> ☆ Egg Tarts</li>
                <li><b>Mimi's Frozen Yogurt</b> ☆ Anything with the pistachio drizzle</li>
                <li><b>Uzuki</b> ☆ Kakegori Ice Cream</li>
              </ul>
        </div>
      </div>
      <nav className="fixations-subpages" aria-label="Fixations sections">
          <Link className="fixations-subpage-link" to="/fixations/brainstorming">
            Brainstorming <span aria-hidden="true">&#8594;</span>
          </Link>
      </nav>
    </div>
    </PageAnimate>
  );
}

export default Fixations;
