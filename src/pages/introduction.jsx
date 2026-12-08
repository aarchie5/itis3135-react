// Introduction page component
// Converted from the original course website with assistance from ChatGPT

export default function Introduction() {
    return (
        <main>
            <h2>Introduction</h2>

            <p>I understand that what I put here is publicly available on the web and I won't put anything here that I don't want the public to see -AA 9/6/26</p>

            {/* Class used to style the h6 display name */}
            <h6 className="display-name">Adaija Archie | Abysmal Anteater</h6>

            <p>Hey there! My name is Adaija and this is my personal introductory page. I'm 25, Alabama born and Florida raised, and love computer science. I hope to use this page to improve my personal HTML skill and express myself in a new way!</p>

            <figure>
                <img
                    src={`${import.meta.env.BASE_URL}images/profile.jpeg`}
                    alt="Photo of myself ATV-ing in December for my birthday."
                />
                <figcaption>"Photo of myself ATV-ing in December for my birthday."</figcaption>
            </figure>

            <ul>
                <li><strong>Personal Background:</strong> I am 25 and moved here right before COVID. I am originally from Florida and desperately miss the lifestyle out there; however, I don’t see myself going back anytime soon. Womp womp!</li>

                <li><strong>Professional Background:</strong> I work as a hiring manager at a popular movie theatre chain here in Charlotte. I have been with them for about five years now, and if all goes well, I intend to use my time with the company to introduce myself to their technical roles once my degree is complete.</li>

                <li><strong>Academic Background:</strong> I began my schooling at CPCC and quickly transferred to UNCC for Computer Science.</li>

                <li><strong>Background in this Subject:</strong> I have no experience when it comes to front end web design; however, the activity from day one was really engaging since I got a glimpse of what it looks like to make a webpage!</li>

                <li><strong>Primary Work Computer:</strong> I typically use my macbook.</li>

                <li><strong>Primary Work Location:</strong> Home.</li>

                <li><strong>Alternate Computer &amp; Location:</strong> Campus computer at UNC Charlotte</li>

                <li>
                    <strong>Courses I’m Taking, &amp; Why:</strong>
                    <ol>
                        <li><strong>ITIS3200 - Intro to Info Security &amp; Privacy:</strong> I've always wanted to learn more about ethical hacking.</li>

                        <li><strong><a href="#/contract">ITIS3135 - Front-End App Development</a>:</strong> Required for degree path.</li>
                    </ol>
                </li>

                <li><strong>Funny/Interesting item to remember me by:</strong> I have been to more countries than US states!</li>

                <li><strong>I’d also like to share:</strong> I looooove my car and absolutely would love to talk car mods with anyone :D</li>
            </ul>

            <blockquote>
                “A diamond is just a lump of coal that did well under pressure.”
                <cite>-Henry Kissinger</cite>
            </blockquote>
        </main>
    );
}