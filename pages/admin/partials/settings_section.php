<div id="settings-section" class="content-section settings-section container-fluid">
    <h2 class="mb-4">
        <i class="fas fa-cog me-2"></i>
        System Settings
    </h2>
    <div class="card-custom">
        <div class="card-header">
            General Settings
        </div>
        <div class="card-body">
            <form id="settingsForm">
                <div class="mb-3">
                    <label for="siteName" class="form-label">Site Name</label>
                    <input type="text" class="form-control" id="siteName" name="site_name" required>
                </div>
                <div class="mb-3">
                    <label for="siteDescription" class="form-label">Site Description</label>
                    <textarea class="form-control" id="siteDescription" name="site_description" rows="3"></textarea>
                </div>
                <div class="mb-3">
                    <label for="adminEmail" class="form-label">Admin Email</label>
                    <input type="email" class="form-control" id="adminEmail" name="admin_email" required>
                </div>
                <div class="mb-3">
                    <label for="itemsPerPage" class="form-label">Items Per Page</label>
                    <input type="number" class="form-control" id="itemsPerPage" name="items_per_page" min="1" max="100" required>
                </div>
                <div id="settingsAlert" class="alert d-none" role="alert"></div>
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-save me-2"></i>Save Settings
                </button>
            </form>
        </div>
    </div>

    <div class="card-custom mt-4">
        <div class="card-header">
            Database Management
        </div>
        <div class="card-body">
            <button class="btn btn-secondary me-2" onclick="backupDatabase()">
                <i class="fas fa-database me-2"></i>Backup Database
            </button>
            <button class="btn btn-danger" onclick="clearActivityLog()">
                <i class="fas fa-eraser me-2"></i>Clear Activity Log
            </button>
        </div>
    </div>
</div>