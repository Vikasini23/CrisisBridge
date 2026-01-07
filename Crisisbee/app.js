/**
 * app.js - CrisisBridge Interaction Logic
 * This script handles clicking buttons and updating the "Help Panel" section.
 */

// 1. Get references to the HTML elements we need
const helpPanel = document.getElementById('help-panel');
const categoryButtons = document.querySelectorAll('#category-nav button');

/**
 * 2. Function to update the Help Panel content
 * WHY CONTEXT-SPECIFIC ACTIONS? 
 * Someone in a medical crisis needs an ER, while someone in an academic crisis 
 * needs an advisor. Tailoring these buttons reduces the time the user spends 
 * filtering out irrelevant options during high stress.
 */
function displayGuidance(categoryKey) {
    const info = crisisData[categoryKey];
    if (!info) return;

    // We initialize the panel with the title
    let htmlContent = `<h3>${info.immediateTitle}</h3><div class="action-button-group">`;

    // 3. GENERATE CONTEXT-SPECIFIC BUTTONS
    // We use a switch or if/else to determine which buttons fit the situation.
    if (categoryKey === 'mental') {
        htmlContent += `
            <a href="tel:988" class="action-btn call-btn"><strong>Call a Crisis Support Line</strong><span>Professional mental health support (988)</span></a>
            <a href="sms:?body=I am having a hard time and need someone to talk to." class="action-btn message-btn"><strong>Message a Trusted Person</strong><span>Sends an encrypted text to your contact</span></a>
            <a href="https://www.google.com/maps/search/mental+health+clinic+near+me" target="_blank" class="action-btn find-btn"><strong>Find Counseling Near Me</strong><span>Locate nearby support centers</span></a>
        `;
    } else if (categoryKey === 'medical') {
        htmlContent += `
            <a href="tel:911" class="action-btn call-btn"><strong>Call 911 Immediately</strong><span>Urgent medical response</span></a>
            <a href="https://www.google.com/maps/search/emergency+room+near+me" target="_blank" class="action-btn find-btn"><strong>Nearest Emergency Room</strong><span>Get directions to the closest ER</span></a>
            <button class="action-btn location-btn" onclick="alert('Coordinate sharing simulation: 40.7128° N, 74.0060° W')"><strong>Share Location with EMS</strong><span>Helps paramedics find you</span></button>
        `;
    } else if (categoryKey === 'safety') {
        htmlContent += `
            <a href="tel:911" class="action-btn call-btn"><strong>Call Emergency Services</strong><span>Immediate police or safety response</span></a>
            <a href="tel:18007997233" class="action-btn safety-btn"><strong>National Safety Hotline</strong><span>Confidential support and advice</span></a>
            <a href="https://www.google.com" class="action-btn exit-btn" style="border-color: #7f8c8d"><strong>Quick Exit</strong><span>Instantly switch to a neutral website (Google)</span></a>
        `;
    } else if (categoryKey === 'academic') {
        htmlContent += `
            <a href="mailto:advisor@university.edu?subject=Urgent: Academic Support Needed" class="action-btn message-btn"><strong>Email Academic Advisor</strong><span>Request an urgent meeting or extension</span></a>
            <a href="#" class="action-btn portal-btn"><strong>Student Wellness Portal</strong><span>Access university counseling resources</span></a>
            <a href="https://www.google.com/search?q=academic+stress+management+tips" target="_blank" class="action-btn find-btn"><strong>Stress Management Guide</strong><span>Techniques for academic pressure</span></a>
        `;
    } else if (categoryKey === 'helping') {
        htmlContent += `
            <a href="tel:911" class="action-btn call-btn"><strong>Call Help for Them</strong><span>If they are in immediate danger</span></a>
            <a href="https://www.google.com/search?q=how+to+help+someone+in+crisis" target="_blank" class="action-btn find-btn"><strong>Bystander Support Guide</strong><span>What to say and how to listen</span></a>
            <a href="sms:?body=Someone I am with needs help. Can you talk?" class="action-btn message-btn"><strong>Consult a Trusted Third Party</strong><span>Get advice on how to handle the situation</span></a>
        `;
    }

    htmlContent += `</div>`;
    helpPanel.innerHTML = htmlContent;

    // PERSISTENCE: Save the user's choice to localStorage
    // This allows the app to remember what the user was looking at if they refresh
    localStorage.setItem('lastSelectedCrisis', categoryKey);
}

// 4. Add "Click" event listeners to all category buttons
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Get the category name from the button's data-category attribute
        const category = button.getAttribute('data-category');

        // Call our function to show the help content
        displayGuidance(category);
    });
});

// 5. RESTORE STATE: On page load, check if there is a saved category
window.addEventListener('DOMContentLoaded', () => {
    const savedCategory = localStorage.getItem('lastSelectedCrisis');

    // If a category was saved previously, display it immediately
    if (savedCategory) {
        displayGuidance(savedCategory);
    }
});

console.log("CrisisBridge app logic initialized with persistence.");
