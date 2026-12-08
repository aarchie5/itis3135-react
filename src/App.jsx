import { useState, useEffect } from 'react';

// Import shared components
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

// Import individual page components
import Home from './pages/Home.jsx';
import Introduction from './pages/Introduction.jsx';
import Contract from './pages/Contract.jsx';
import About from './pages/About.jsx';

// Main application component
function App() {
    // Tracks the current page using the URL hash
    const [page, setPage] = useState(window.location.hash || '#/');

    // Updates the current page when navigation changes
    useEffect(() => {
        const handleNavigation = () => {
            setPage(window.location.hash || '#/');
        };

        window.addEventListener('hashchange', handleNavigation);

        return () => {
            window.removeEventListener('hashchange', handleNavigation);
        };
    }, []);

    // Determines which page and title to display
    let content;
    let title;

    switch (page) {
        case '#/introduction':
            content = <Introduction />;
            title = 'Introduction';
            break;

        case '#/contract':
            content = <Contract />;
            title = 'Contract Agreement';
            break;

        case '#/about':
            content = <About />;
            title = 'About';
            break;

        default:
            content = <Home />;
            title = 'Home';
            break;
    }

    // Dynamically updates the browser tab title
    useEffect(() => {
        document.title = `Adaija Archie's Abysmal Anteater || ITIS3135 | ${title}`;
    }, [title]);

    // Displays the shared header, current page, and shared footer
    return (
        <>
            <Header />
            {content}
            <Footer />
        </>
    );
}

export default App;