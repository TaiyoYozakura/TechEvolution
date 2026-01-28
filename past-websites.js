function openPopup(id) {
    document.getElementById('popup-' + id).style.display = 'flex';
}

function closePopup(id) {
    document.getElementById('popup-' + id).style.display = 'none';
}

// Close popup when clicking outside
window.addEventListener('load', function() {
    document.querySelectorAll('.popup').forEach(popup => {
        popup.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
});