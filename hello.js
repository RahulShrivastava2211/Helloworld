// Function to get the meaning of a name using Behind the Name website
async function getMeaning(name) {
    try {
        const response = await fetch(`https://www.behindthename.com/name/${name.toLowerCase()}`);
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        // Find the h2 with "Meaning & History"
        const h2s = doc.querySelectorAll('h2');
        let meaningText = '';
        for (let h2 of h2s) {
            if (h2.textContent.includes('Meaning & History')) {
                let next = h2.nextElementSibling;
                while (next && next.tagName === 'P') {
                    meaningText += next.textContent.trim() + ' ';
                    next = next.nextElementSibling;
                }
                break;
            }
        }
        return meaningText.trim() || 'Meaning not found on the website.';
    } catch (e) {
        console.error(e);
        return 'Error fetching meaning. Please check your internet connection.';
    }
}

// Create the button
const button = document.createElement('button');
button.textContent = 'Press me';

// Add event listener to the button
button.addEventListener('click', async () => {
    const name = prompt('Enter the name:');
    if (name) {
        const meaning = await getMeaning(name);
        alert(`The meaning of ${name} is: ${meaning}`);
    }
});

// Append the button to the body
document.body.appendChild(button);