document.addEventListener('DOMContentLoaded', () => {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const uploadContent = document.querySelector('.upload-zone-content');
    const uploadPreview = document.getElementById('uploadPreview');
    const previewImage = document.getElementById('previewImage');
    const analyzeBtn = document.getElementById('analyzeBtn');

    if (!uploadZone) return;

    // Click to open file picker
    uploadZone.addEventListener('click', () => {
        if (fileInput) fileInput.click();
    });

    // Drag events
    ['dragenter', 'dragover'].forEach(event => {
        uploadZone.addEventListener(event, (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadZone.classList.add('drag-over');
        });
    });

    ['dragleave', 'drop'].forEach(event => {
        uploadZone.addEventListener(event, (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadZone.classList.remove('drag-over');
        });
    });

    uploadZone.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length && fileInput) {
            fileInput.files = files;
            showPreview(files[0]);
            if (analyzeBtn) analyzeBtn.disabled = false;
        }
    });

    // File input change
    if (fileInput) {
        fileInput.addEventListener('change', () => {
            if (fileInput.files && fileInput.files[0]) {
                showPreview(fileInput.files[0]);
                if (analyzeBtn) analyzeBtn.disabled = false;
            }
        });
    }

    // Show preview
    function showPreview(file) {
        if (!file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            if (previewImage && uploadPreview && uploadContent) {
                previewImage.src = e.target.result;
                uploadContent.style.display = 'none';
                uploadPreview.style.display = 'flex';
            }
        };
        reader.readAsDataURL(file);
    }

    // Reset preview when navigating back
    if (uploadContent && uploadPreview) {
        if (!previewImage || !previewImage.src || previewImage.src === window.location.href) {
            uploadContent.style.display = '';
            uploadPreview.style.display = 'none';
        }
    }
});
