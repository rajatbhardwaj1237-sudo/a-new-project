document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.getElementById('cursor-emoji');
    const emojis = ['🤰', '🍔', '🍕', '🍩', '🥤', '🍟'];
    let currentEmojiIndex = 0;

    // Custom Cursor Movement
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Change emoji on click
    document.addEventListener('click', () => {
        currentEmojiIndex = (currentEmojiIndex + 1) % emojis.length;
        cursor.textContent = emojis[currentEmojiIndex];

        // Add a "bounce" effect on click
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        setTimeout(() => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 100);
    });

    // Make elements "run away" from cursor (optional funny effect)
    const cards = document.querySelectorAll('.stat-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const randomX = (Math.random() - 0.5) * 20;
            const randomY = (Math.random() - 0.5) * 20;
            card.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomX}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `translate(0, 0) rotate(0)`;
        });
    });
});
