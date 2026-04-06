import logo from './logo.svg';
import './App.css';
import gayboi from './gayboi.png';
import clocktower from './clocktower.jpg';

function Hero() {
  const intro = "I am a prospective transfer student from Anaheim, CA currently attending Fullerton College majoring in Architecture. I am actively looking to hone my skills and show my intersection of creativity and complexity through architecture.";

  return (
    <section className='hero'>
      
      <img src={gayboi} alt="Profile of Diego Julio" />
      <p> {intro}</p>
    </section>
  )
}

function Navbar() {
  return (
    <nav className='navbar'>
      <ul>
        <li><a href="#">Diego Julio</a></li>
        <li><a href="https://drive.google.com/file/d/1c1MgZ7yvDoKeJzW4GHnSiZNmB-C_XY6V/view?usp=sharing">C/V</a></li>
        <li><a href="https://www.linkedin.com/in/diego-julio-502340355/">Linkedin</a></li>
        {/* <li><a href='https://www.linkedin.com/in/alberto-julio-759854221/' target='_blank' rel='noopener noreferrer'><FontAwesomeIcon icon={faLinkedin} size="2x" /></a></li> */}
      </ul>
    </nav>
  )
}

function Header() {
  return (
    <header className='header'>
      <></>
    </header>
  )
}

function Footer() {
  return (
    <footer className='footer'>
      <p> Diego Julio</p>
      <p>(714)-812-3867</p>
      <a>dj2340210@gmail.com</a>
    </footer>
  )
}

function Projects () {
    const projectList = [

        {
            title: "Modern Coffee Shop Design",
            description: "Designed a modern coffee shop layout that balanced visual appeal with efficient space planning. Incorporated indoor and outdoor seating, lounge areas, and human-centered design principles to support both social interaction and individual use.",
            link:"https://app.sketchup.com/share/tc/northAmerica/X9Kolvr7pIM?source=web&stoken=MFU1Ac_JwsatJ5WvGDIJlQgclzD2aiJ4hLypoy7n-VVHc27ZwG-Cv-5KFMCZQ0SZ",
        },
        {
            title: "Clock Tower – 3D Modeling",
            description: "Created a detailed 3D clock tower model to study architectural form, proportion, and scale. Applied rendering techniques to strengthen visual presentation and communicate design intent effectively.",
            link: "https://app.sketchup.com/share/tc/northAmerica/X9Kolvr7pIM?source=web&stoken=MFU1Ac_JwsatJ5WvGDIJlQgclzD2aiJ4hLypoy7n-VVHc27ZwG-Cv-5KFMCZQ0SZ",
        },
        {
            title: "3 - Story Residential Building",
            description: "Developed floor plans and elevations for a three-story residential building in AutoCAD. Translated architectural concepts into accurate technical drawings with strong attention to layout, circulation, and vertical planning.",
        },
        {
            title: "College Welcome Center",
            description: "Designed a two-story welcome center for Fullerton College to support a broad range of student services. Integrated key spaces including a bookstore, café, study areas, theater, lobby, and admissions offices to create a functional and student-centered environment.",
            link: "https://app.sketchup.com/share/tc/northAmerica/plQhD3w2hCU?source=web&stoken=wapDdCXDhtQyagKWl_93n7pKEXAK0EisjUOS9hxs0LjOD6sUjsxtuQqx4yryc-0g",
        },
        {
            title: "Malibu Beach House",
            description: "Designed a modern Malibu beach house concept as part of a rebuilding project modeled on post-fire reconstruction in the Palisades. Developed a light-focused floor plan with an open upper level to maximize ocean views and natural light, while placing bedrooms on the lower floor for privacy and functionality.",
            link: "https://app.sketchup.com/share/tc/northAmerica/Q5H5tyNf-u8?source=web&stoken=jZrCN9oFDK66gZcfgUztCseuhnLqRMTdZ3XFdaHqMDNhlIrnEL3ZCljO9h4PBxjA",
        },
        {
            title: "Floor plans (labeled) ",
            description: "Utilizsed AutoCAD to create floor plants and exterior elevators.",
            link: "https://app.sketchup.com/share/tc/northAmerica/Q5H5tyNf-u8?source=web&stoken=jZrCN9oFDK66gZcfgUztCseuhnLqRMTdZ3XFdaHqMDNhlIrnEL3ZCljO9h4PBxjA",
        },
    ];

    return (
        <div className="projects-container">
            <h1>My Projects</h1>
            <div className="projects-grid">
                {projectList.map((project, index) => (
                    <div className="project-card" key={index}>
                        {/* <img src={project.image} alt={project.title} /> */}
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                            View Project
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
}

function App() {
  return (
    <div className="App">
      <Navbar />
      <Header />
      <Hero />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;
