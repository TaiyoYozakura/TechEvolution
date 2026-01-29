// function openPopup(id) {
//     const popup = document.getElementById('popup-' + id);
//     if (popup) {
//         popup.style.display = 'flex';
//     }
// }

function closePopup(id) {
    const popup = document.getElementById('popup-' + id);
    if (popup) {
        popup.style.display = 'none';
    }
}

window.onclick = function(event) {
    if (event.target.classList.contains('popup')) {
        event.target.style.display = 'none';
    }
}