// Shared header component
// Converted from the original course website with assistance from ChatGPT

export default function Header() {
    return (
        <header>
            {/* Class controls the size of the company logo */}
            <img
                className="smaller-icon"
                src={`${import.meta.env.BASE_URL}images/smaller-icon.png`}
                alt="ArchieComixx AC logo"
            />

            <h1>Adaija Archie's Abysmal Anteater || ITIS3135</h1>

            <nav aria-label="Internal Links">
                <a href="#/">Home</a>
                {' || '}
                <a href="#/contract">Contract</a>
                {' || '}
                <a href="#/introduction">Introduction</a>
                {' || '}
                <a href="#/about">About</a>
            </nav>

            <nav aria-label="Secondary Navigation">
                <a href="https://webpages.charlotte.edu/aarchie5/itis3135/hobby/index.html">Hobby</a>
                {' || '}
                <a href="https://webpages.charlotte.edu/aarchie5/itis3135/abysmalanteater/">Abysmal Anteater Pest Control</a>
                {' || '}
                <a href="https://webpages.charlotte.edu/aarchie5/itis3135/stuff/mY%20cRappY%20pAge%20%F0%9F%92%80%20.htm">Crappy Page</a>
            </nav>
            {/* Class styles the company slogan */}
            <p className="pleasure">
                <em>Your Screen’s Guilty Pleasure</em>
            </p>
        </header>
    );
}
