import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css';

function Home()
{
    return (
        <div>
            <h1>Leonardo da Vinci</h1>
            <ul>
                <li><Link to="/bio">Biography</Link></li>
                <li><Link to="/famous">Most Famous Painting</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
            </ul>
        </div>
    );
}

function Bio()
{
    return (
        <div>
            <h2>Biography</h2>
            <p>
                Leonardo di ser Piero da Vinci (15 April 1452 – 2 May 1519) was an Italian polymath of the Renaissance
                whose areas of interest included invention, drawing, painting, sculpture, architecture, science, music,
                mathematics, engineering, literature, anatomy, geology, astronomy, botany, paleontology, and cartography.
            </p>
            <Link to="/">Back to Home</Link>
        </div>
    );
}

function Famous()
{
    return (
        <div>
            <h2>Most Famous Painting</h2>
            <p>
                The Mona Lisa is a half-length portrait painting by the Italian artist Leonardo da Vinci.
                Considered an archetypal masterpiece of the Italian Renaissance, it has been described as "the best known,
                the most visited, the most written about, the most sung about, the most parodied work of art in the world".
            </p>
            <Link to="/">Back to Home</Link>
        </div>
    );
}

function Gallery()
{
    return (
        <div>
            <h2>Gallery</h2>
            <p>
                Some of Leonardo da Vinci's most famous works include The Last Supper, The Baptism of Christ, The Adoration of the Magi,
                Annunciation, Saint Jerome in the Wilderness, and Lady with an Ermine.
            </p>
            <Link to="/">Back to Home</Link>
        </div>
    );
}

function App()
{
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/bio" element={<Bio />} />
                <Route path="/famous" element={<Famous />} />
                <Route path="/gallery" element={<Gallery />} />
                {}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;