const imageMap = {};

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.grid-item').forEach(item => {
        const img = item.querySelector('img');
        const onclick = item.getAttribute('onclick');
        
        if (onclick && img) {
            const id = onclick.match(/openPopup\('(.+?)'\)/)[1];
            imageMap[id] = img.src;
        }
    });
});

function openPopup(popupId) {
    const popup = document.getElementById('popup-' + popupId);
    if (popup) {
        popup.style.display = 'flex';
        
        // Find or create an image element in the popup
        const popupContent = popup.querySelector('.popup-content');
        if (popupContent && imageMap[popupId]) {
            // Check if image already exists
            let popupImg = popupContent.querySelector('.popup-image');
            
            if (!popupImg) {
                // Create new image element
                popupImg = document.createElement('img');
                popupImg.className = 'popup-image';
                popupImg.style.maxWidth = '100%';
                popupImg.style.height = 'auto';
                popupImg.style.marginBottom = '20px';
                popupImg.style.borderRadius = '10px';
                
                // Insert image after the close button and before the h2
                const h2 = popupContent.querySelector('h2');
                if (h2) {
                    popupContent.insertBefore(popupImg, h2);
                } else {
                    popupContent.appendChild(popupImg);
                }
            }
            
            // Set the image source
            popupImg.src = imageMap[popupId];
        }
    }
}
