document.addEventListener('DOMContentLoaded', () => {
    const spinBtn = document.getElementById('spinBtn');
    const arrow = document.getElementById('arrow');
    const popupOverlay = document.getElementById('popupOverlay');
    const resultTitle = document.getElementById('resultTitle');
    const resultText = document.getElementById('resultText');
    const closeBtn = document.getElementById('closeBtn');

    let currentRotation = 0;
    let isSpinning = false;

    // Truth and Dare prompts
    const truths = [
        "What's the most embarrassing thing you've ever done?",
        "Who was your first crush?",
        "What's a secret you've never told anyone?",
        "What's the biggest lie you've ever told?",
        "If you could trade lives with someone in this room, who would it be?",
        "What's your weirdest habit?",
        "Have you ever cheated on a test?",
        "What is the most childish thing you still do?"
    ];

    const dares = [
        "Do 10 pushups right now.",
        "Let someone draw on your face with a pen.",
        "Eat a spoonful of hot sauce.",
        "Speak in an accent for the next 3 rounds.",
        "Do your best dance move right now.",
        "Let the group look through your phone for 1 minute.",
        "Call a random contact and sing Happy Birthday.",
        "Try to lick your elbow."
    ];

    spinBtn.addEventListener('click', () => {
        if (isSpinning) return;
        isSpinning = true;

        // Reset arrow transition for a smooth new spin
        arrow.style.transition = 'transform 3s cubic-bezier(0.25, 0.1, 0.25, 1)';

        // Calculate random rotation
        // Minimum 5 full spins (360 * 5) + random angle
        const spins = 5;
        const randomAngle = Math.floor(Math.random() * 360);
        const totalRotation = currentRotation + (spins * 360) + randomAngle;

        // Ensure it doesn't land exactly on the line (buffer of 5 degrees)
        let finalAngle = totalRotation % 360;
        let adjustedTotalRotation = totalRotation;
        if (finalAngle > 85 && finalAngle < 95) adjustedTotalRotation += 15;
        if (finalAngle > 265 && finalAngle < 275) adjustedTotalRotation += 15;

        currentRotation = adjustedTotalRotation;
        arrow.style.transform = `rotate(${currentRotation}deg)`;

        // Calculate result after animation finishes
        setTimeout(() => {
            // Determine result based on final angle
            // 0-90 is Top (Truth based on SVG initial pointing UP, which is actually 0deg in CSS rotation)
            // Wait, SVG initial state: M12 2L12 22 means pointing UP (12,2 is tip).
            // Rotation 0deg: Points UP. 
            // In our layout, truth-half is top, dare-half is bottom.
            // So -90 to 90 deg (or 270 to 360 and 0 to 90 is Truth)
            // 90 to 270 is Dare.

            const normalizedAngle = currentRotation % 360;
            const isTruth = normalizedAngle > 270 || normalizedAngle < 90;

            showResult(isTruth);
            isSpinning = false;
        }, 3000); // Wait for the transition duration
    });

    function showResult(isTruth) {
        if (isTruth) {
            resultTitle.textContent = "Truth!";
            resultTitle.style.background = "linear-gradient(90deg, #33CCFF, #0099FF)";
            resultTitle.style.webkitBackgroundClip = "text";

            const randomTruth = truths[Math.floor(Math.random() * truths.length)];
            resultText.textContent = randomTruth;
        } else {
            resultTitle.textContent = "Dare!";
            resultTitle.style.background = "linear-gradient(90deg, #FF3366, #FF9933)";
            resultTitle.style.webkitBackgroundClip = "text";

            const randomDare = dares[Math.floor(Math.random() * dares.length)];
            resultText.textContent = randomDare;
        }

        popupOverlay.classList.remove('hidden');
    }

    closeBtn.addEventListener('click', () => {
        popupOverlay.classList.add('hidden');
    });
});
