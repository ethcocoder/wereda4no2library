function showSystemSettings() {
    console.log('Show System Settings Modal');
    loadSettings();
}

function loadSettings() {
    fetch('../../api/admin-get-settings.php')
        .then(response => response.json())
        .then(data => {
            if (data.success && data.settings) {
                console.log('System Settings:', data.settings);
                document.getElementById('siteName').value = data.settings.site_name || '';
                document.getElementById('siteDescription').value = data.settings.site_description || '';
                document.getElementById('adminEmail').value = data.settings.admin_email || '';
                document.getElementById('itemsPerPage').value = data.settings.items_per_page || 10;
            } else {
                console.error('API returned an error or no settings:', data.message);
            }
        })
        .catch(error => {
            console.error('Error loading system settings:', error);
        });
}

function saveSettings(e) {
    e.preventDefault();
    
    const settingsData = {
        siteName: document.getElementById('siteName').value,
        siteDescription: document.getElementById('siteDescription').value,
        adminEmail: document.getElementById('adminEmail').value,
        itemsPerPage: parseInt(document.getElementById('itemsPerPage').value)
    };

    const alertEl = document.getElementById('settingsAlert');
    
    fetch('../../api/admin-update-settings.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(settingsData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alertEl.className = 'alert alert-success';
            alertEl.textContent = 'Settings saved successfully!';
            alertEl.classList.remove('d-none');
            setTimeout(() => alertEl.classList.add('d-none'), 3000);
        } else {
            alertEl.className = 'alert alert-danger';
            alertEl.textContent = data.message || 'Failed to save settings.';
            alertEl.classList.remove('d-none');
        }
    })
    .catch(error => {
        console.error('Error saving settings:', error);
        alertEl.className = 'alert alert-danger';
        alertEl.textContent = 'An error occurred while saving settings.';
        alertEl.classList.remove('d-none');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) {
        settingsForm.addEventListener('submit', saveSettings);
    }
});