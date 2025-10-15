document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('.booking-form');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(form);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Here you would typically send the data to a server
            // For now, we'll just log it and show a confirmation
            console.log('Booking data:', data);
            alert('Booking submitted successfully! We will contact you soon.');

            // Reset the form
            form.reset();
        });
    });
});
