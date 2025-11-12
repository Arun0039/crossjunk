/**
 * Reads user inputs, generates the Mad Libs story, and displays it.
 */
function generateStory() {
    // 1. Get the values from the input fields
    const adj1 = document.getElementById('adjective1').value;
    const nounPlural = document.getElementById('noun1').value;
    const verbIng = document.getElementById('verbing').value;
    const place = document.getElementById('place').value;

    // Check if any field is empty
    if (!adj1 || !nounPlural || !verbIng || !place) {
        alert("Please fill in all the blanks to generate your story!");
        return; // Stop the function if fields are missing
    }

    // 2. Create the story string using template literals (backticks `)
    const story = `
    Last summer, my friends and I decided to go to a very
    **${adj1}** festival. We packed all of our favorite
    **${nounPlural}** and drove to **${place}**.

    When we got there, everyone was **${verbIng}** loudly
    and having a great time! It was the most fun we’d ever had!
    `;

    // 3. Display the story and hide the input form
    document.getElementById('story-text').innerHTML = story;
    document.getElementById('input-area').classList.add('hidden');
    document.getElementById('story-output').classList.remove('hidden');
}