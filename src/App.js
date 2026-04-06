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
            description: "Created a ",
            link:"https://app.sketchup.com/share/tc/northAmerica/X9Kolvr7pIM?source=web&stoken=MFU1Ac_JwsatJ5WvGDIJlQgclzD2aiJ4hLypoy7n-VVHc27ZwG-Cv-5KFMCZQ0SZ",
        },
        {
            title: "Clock Tower – 3D Modeling",
            description: "Created an end-to-end Spotify mood-based playlist generator",
            link: "https://app.sketchup.com/share/tc/northAmerica/X9Kolvr7pIM?source=web&stoken=MFU1Ac_JwsatJ5WvGDIJlQgclzD2aiJ4hLypoy7n-VVHc27ZwG-Cv-5KFMCZQ0SZ",
        },
        {
            title: "3 - Story Residential Building",
            description: "Long-term startup/passion project, creating video games with my co-founder",
        },
        {
            title: "College Welcome Center",
            description: "I created a college welcome center for Fullerton College with many different rooms including , bookstore, cafe, study areas, theater , lobby , admissions offices I had made it two floors to add extra amount of space and I had also added a lot of windows to let the natural light come in.",
            link: "https://app.sketchup.com/share/tc/northAmerica/plQhD3w2hCU?source=web&stoken=wapDdCXDhtQyagKWl_93n7pKEXAK0EisjUOS9hxs0LjOD6sUjsxtuQqx4yryc-0g",
        },
        {
            title: "Malibu Beach House",
            description: "For the Malibu beach house I was assigned to rebuild and make my own beach house as if I had been making real floor plans to rebuild the houses that had burned down in the Pailsades fire. For my house I wanted to go for a more modern look that has a lot of openings for light and have the top half of the house be open so anyone walking along the beach can look in and on the bottom floor I had placed the bedrooms",
            link: "https://app.sketchup.com/share/tc/northAmerica/Q5H5tyNf-u8?source=web&stoken=jZrCN9oFDK66gZcfgUztCseuhnLqRMTdZ3XFdaHqMDNhlIrnEL3ZCljO9h4PBxjA",
        },
        {
            title: "Floor plans (labeled) ",
            description: "For this project I had to make floor plans along with making exterior elevations in auto cad ",
            link: "https://app.sketchup.com/share/tc/northAmerica/Q5H5tyNf-u8?source=web&stoken=jZrCN9oFDK66gZcfgUztCseuhnLqRMTdZ3XFdaHqMDNhlIrnEL3ZCljO9h4PBxjA",
        },
    ];

    const projectsIntro = "Here is a list of projects that I'm most proud of, ranging from end-to-end full stack development to AI/ML and data science. I’ll be adding more over time.";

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
