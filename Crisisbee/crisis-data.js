/**
 * CrisisBridge Guidance Data Structure
 * This object stores information for different crisis categories.
 * 
 * Each key (e.g., 'mental', 'medical') represents a category.
 * - 'immediateTitle': A short headline for the guidance.
 * - 'actions': A list of steps to take immediately.
 * - 'resources': General suggestions for finding long-term or external help.
 */
const crisisData = {
    mental: {
        immediateTitle: "Immediate Mental Health Support",
        actions: [
            "Take slow, deep breaths (inhale for 4, hold for 4, exhale for 4).",
            "Reach out to a trusted friend or family member right now.",
            "Stay in a safe, quiet environment if possible.",
            "Remove any items that could be used for self-harm."
        ],
        resources: [
            "Local mental health crisis hotlines",
            "Text-based support services",
            "University or workplace counseling centers",
            "Nearby hospital emergency departments"
        ]
    },
    medical: {
        immediateTitle: "Urgent Medical Assistance",
        actions: [
            "Clear the area around the person to prevent further injury.",
            "Check if the person is breathing and conscious.",
            "If there is bleeding, apply firm and steady pressure with a clean cloth.",
            "Do not move the person unless they are in immediate danger (e.g., fire)."
        ],
        resources: [
            "Local emergency emergency services (e.g., 911, 112, 999)",
            "Poison control centers",
            "Nearest 24/7 Urgent Care or ER",
            "On-campus/On-site medical teams"
        ]
    },
    safety: {
        immediateTitle: "Personal Safety and Domestic Support",
        actions: [
            "Identify the quickest exit from your current location.",
            "Find a safe place where the person causing harm cannot reach you.",
            "Keep your phone charged and easily accessible.",
            "Securely notify a trusted contact of your location if safe to do so."
        ],
        resources: [
            "National domestic violence advocacy groups",
            "Local shelters and safe houses",
            "Legal aid services for personal protection",
            "Sexual assault support networks"
        ]
    },
    academic: {
        immediateTitle: "Academic and Student Distress",
        actions: [
            "Step away from your work for at least 15 minutes.",
            "Write down the single most urgent task you need to complete today.",
            "Recognize that one grade or assignment does not define your worth.",
            "Contact your professor or advisor to explain your situation briefly."
        ],
        resources: [
            "Academic advising office",
            "Student health and wellness center",
            "Peer tutoring or support groups",
            "Accessibility and disability services"
        ]
    },
    helping: {
        immediateTitle: "How to Support Someone Else",
        actions: [
            "Listen without judgment and let them speak freely.",
            "Ask directly: 'Are you thinking about hurting yourself?'",
            "Validate their feelings; avoid saying 'it's not that bad.'",
            "Encourage them to seek professional help together."
        ],
        resources: [
            "Bystander intervention training resources",
            "Guides for supporting loved ones with mental illness",
            "Community crisis training centers",
            "Support groups for caregivers and friends"
        ]
    }
};

// Exporting the data so it can be used in other scripts if needed
// (In a simple HTML setup, this would just live in a <script> tag)
console.log("CrisisBridge data structure loaded.");
