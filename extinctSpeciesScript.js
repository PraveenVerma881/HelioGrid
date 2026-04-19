
document.addEventListener('DOMContentLoaded', () => {
    // Extinct Species Form Submission
    const extinctForm = document.querySelector('#extinctSpeciesForm');
    const speciesFeedback = document.querySelector('#speciesFeedback');

    if (extinctForm && speciesFeedback) {
        extinctForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(extinctForm);
            const data = Object.fromEntries(formData.entries());
            
            // Basic validation
            if (!data.speciesName || !data.lastSeenYear) {
                speciesFeedback.textContent = 'Please fill in required fields.';
                return;
            }

            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    speciesFeedback.textContent = 'You must be logged in to submit species.';
                    return;
                }

                const response = await fetch('/api/extinct', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(data)
                });

                if (response.ok) {
                    speciesFeedback.textContent = 'Species submitted successfully!';
                    extinctForm.reset();
                } else {
                    const err = await response.json();
                    speciesFeedback.textContent = err.message || 'Submission failed.';
                }
            } catch (err) {
                speciesFeedback.textContent = 'Error connecting to server.';
            }
        });
    }
});
