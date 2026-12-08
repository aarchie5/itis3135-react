// Shared footer component
// Converted from the original course website with assistance from ChatGPT

export default function Footer() {
    return (
        <footer>
            {/* Div and class organize and style the footer navigation */}
            <div className="alt-footer">
                <a href="https://webpages.charlotte.edu/aarchie5/">CLT Web</a>&nbsp;||&nbsp;
                <a href="https://aarchie5.github.io/">GitHub.io</a>&nbsp;||&nbsp;
                <a href="https://github.com/aarchie5">GitHub</a>&nbsp;||&nbsp;
                <a href="https://aarchie5.github.io/itis3135/">GitHub.io ITIS3135</a>&nbsp;||&nbsp;
                <a href="https://webpages.charlotte.edu/aarchie5/itis3135/hobby/">Hobby</a>&nbsp;||&nbsp;
                <a href="https://www.freecodecamp.org/aacompsci">freeCodeCamp</a>&nbsp;||&nbsp;
                <a href="https://www.codecademy.com/profiles/aarchie00">Codecademy</a>&nbsp;||&nbsp;
                <a href="https://www.linkedin.com/in/aarchie15">LinkedIn</a>
            </div>

            <p>
                Designed and Illustrated by <a href="https://webpages.charlotte.edu/aarchie5/archiecomixx.html/">ArchieComixx</a> ©2026,
                Certified in <a href="https://www.freecodecamp.org/certification/aacompsci/responsive-web-design-v9">Responsive Web Design</a>
            </p>

            <p>
                <a href="https://validator.w3.org/">HTML Validation</a>&nbsp;||&nbsp;
                <a href="https://jigsaw.w3.org/css-validator/">CSS Validation</a>
            </p>
        </footer>
    );
}