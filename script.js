// PDF Merger Application
class PDFMerger {
    constructor() {
        this.files = [];
        this.dragCounter = 0;
        this.initializeElements();
        this.bindEvents();
        this.initSortable();
    }

    initializeElements() {
        // Main elements
        this.uploadArea = document.getElementById('uploadArea');
        this.uploadOverlay = document.getElementById('uploadOverlay');
        this.fileInput = document.getElementById('fileInput');
        this.selectFilesBtn = document.getElementById('selectFilesBtn');
        this.filesSection = document.getElementById('filesSection');
        this.filesList = document.getElementById('filesList');
        this.clearFilesBtn = document.getElementById('clearFilesBtn');
        this.mergeBtn = document.getElementById('mergeBtn');
        this.progressSection = document.getElementById('progressSection');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
    }

    bindEvents() {
        // File input events
        this.selectFilesBtn.addEventListener('click', () => this.fileInput.click());
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));

        // Drag and drop events
        this.uploadArea.addEventListener('dragenter', (e) => this.handleDragEnter(e));
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));

        // Button events
        this.clearFilesBtn.addEventListener('click', () => this.clearFiles());
        this.mergeBtn.addEventListener('click', () => this.mergePDFs());

        // Prevent default drag behavior on document
        document.addEventListener('dragenter', (e) => e.preventDefault());
        document.addEventListener('dragover', (e) => e.preventDefault());
        document.addEventListener('drop', (e) => e.preventDefault());
    }

    initSortable() {
        // Initialize SortableJS for smooth drag & drop reordering if available
        if (window.Sortable) {
            this.sortable = new Sortable(this.filesList, {
                animation: 180,
                easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
                ghostClass: 'drag-ghost',
                chosenClass: 'drag-chosen',
                dragClass: 'drag-dragging',
                // Only allow dragging from non-action areas
                handle: '.file-icon, .file-info',
                // Prevent drag start when clicking on buttons/actions
                filter: 'button, .file-action',
                preventOnFilter: true,
                fallbackOnBody: true,
                swapThreshold: 0.65,
                onStart: () => {
                    // Avoid full re-rendering while dragging
                    this.suspendRerender = true;
                },
                onEnd: () => {
                    // Resume re-render after drag with button states refresh
                    this.suspendRerender = false;
                    this.refreshMoveButtonsState();
                },
                onUpdate: () => {
                    // Sync internal array order to DOM order
                    const orderedIds = Array.from(this.filesList.children).map(el => el.dataset.fileId);
                    this.files.sort((a, b) => orderedIds.indexOf(String(a.id)) - orderedIds.indexOf(String(b.id)));
                }
            });
        }
    }

    handleDragEnter(e) {
        e.preventDefault();
        this.dragCounter++;
        this.uploadArea.classList.add('drag-over');
        this.uploadOverlay.classList.add('show');
    }

    handleDragOver(e) {
        e.preventDefault();
    }

    handleDragLeave(e) {
        e.preventDefault();
        this.dragCounter--;
        if (this.dragCounter === 0) {
            this.uploadArea.classList.remove('drag-over');
            this.uploadOverlay.classList.remove('show');
        }
    }

    handleDrop(e) {
        e.preventDefault();
        this.dragCounter = 0;
        this.uploadArea.classList.remove('drag-over');
        this.uploadOverlay.classList.remove('show');

        const files = Array.from(e.dataTransfer.files);
        this.processFiles(files);
    }

    handleFileSelect(e) {
        const files = Array.from(e.target.files);
        this.processFiles(files);
        // Reset input
        e.target.value = '';
    }

    processFiles(files) {
        const pdfFiles = files.filter(file => file.type === 'application/pdf');
        
        if (pdfFiles.length === 0) {
            this.showNotification('Please select only PDF files.', 'error');
            return;
        }

        if (files.length !== pdfFiles.length) {
            this.showNotification('Some files were ignored. Only PDF files are supported.', 'warning');
        }

        // Add new files to the list
        pdfFiles.forEach(file => {
            const fileObj = {
                id: Date.now() + Math.random(),
                file: file,
                name: file.name,
                size: this.formatFileSize(file.size)
            };
            this.files.push(fileObj);
        });

        this.updateUI();
        this.showNotification(`${pdfFiles.length} PDF file(s) added successfully.`, 'success');
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    updateUI() {
        if (this.files.length > 0) {
            this.filesSection.style.display = 'block';
            // Avoid re-rendering while a drag is in progress to keep animations smooth
            if (!this.suspendRerender) {
                this.renderFilesList();
            } else {
                // Update only move buttons state during drag to keep UI accurate
                this.refreshMoveButtonsState();
            }
            this.mergeBtn.disabled = this.files.length < 2;
        } else {
            this.filesSection.style.display = 'none';
            this.mergeBtn.disabled = true;
        }
    }

    renderFilesList() {
        this.filesList.innerHTML = '';
        
        this.files.forEach((fileObj, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item fade-in';
            fileItem.draggable = true;
            fileItem.dataset.fileId = fileObj.id;

            fileItem.innerHTML = `
                <div class="file-icon">📄</div>
                <div class="file-info">
                    <div class="file-name">${fileObj.name}</div>
                    <div class="file-size">${fileObj.size}</div>
                </div>
                <div class="file-actions">
                    <button class="file-action file-move-up" title="Move Up" ${index === 0 ? 'disabled' : ''}>↑</button>
                    <button class="file-action file-move-down" title="Move Down" ${index === this.files.length - 1 ? 'disabled' : ''}>↓</button>
                    <button class="file-action file-remove" title="Remove">✕</button>
                </div>
            `;

            // Add event listeners
            this.addFileItemListeners(fileItem, fileObj.id, index);
            this.filesList.appendChild(fileItem);
        });

        // After (re)render, ensure Sortable recognizes the new DOM
        if (this.sortable) {
            this.sortable.option('disabled', false);
        }
        this.refreshMoveButtonsState();
    }

    addFileItemListeners(fileItem, fileId, index) {
        // Remove file
        const removeBtn = fileItem.querySelector('.file-remove');
        removeBtn.addEventListener('click', () => this.removeFile(fileId));

        // Move up (swap with previous item at click time)
        const moveUpBtn = fileItem.querySelector('.file-move-up');
        moveUpBtn.addEventListener('click', () => {
            const currentIndex = this.files.findIndex(f => String(f.id) === String(fileId));
            if (currentIndex > 0) {
                this.moveFile(currentIndex, currentIndex - 1);
            }
        });

        // Move down (swap with next item at click time)
        const moveDownBtn = fileItem.querySelector('.file-move-down');
        moveDownBtn.addEventListener('click', () => {
            const currentIndex = this.files.findIndex(f => String(f.id) === String(fileId));
            if (currentIndex !== -1 && currentIndex < this.files.length - 1) {
                this.moveFile(currentIndex, currentIndex + 1);
            }
        });
        // Native drag handlers removed; SortableJS manages drag interactions
    }

    removeFile(fileId) {
        this.files = this.files.filter(f => f.id !== fileId);
        this.updateUI();
        this.showNotification('File removed.', 'info');
    }

    moveFile(fromIndex, toIndex) {
        if (fromIndex < 0 || fromIndex >= this.files.length || 
            toIndex < 0 || toIndex >= this.files.length) {
            return;
        }

        const [movedFile] = this.files.splice(fromIndex, 1);
        this.files.splice(toIndex, 0, movedFile);
        // Update DOM directly for smoothness
        const items = Array.from(this.filesList.children);
        const movedEl = items[fromIndex];
        const referenceEl = items[toIndex];
        const movedRectBefore = movedEl ? movedEl.getBoundingClientRect() : null;
        const refRectBefore = referenceEl ? referenceEl.getBoundingClientRect() : null;

        if (movedEl && referenceEl) {
            if (fromIndex < toIndex) {
                referenceEl.after(movedEl);
            } else {
                referenceEl.before(movedEl);
            }
        } else {
            // Fallback: full re-render if DOM mismatch
            this.renderFilesList();
        }

        // FLIP-style animation for smoother swaps
        if (movedEl) {
            const movedRectAfter = movedEl.getBoundingClientRect();
            const deltaY = movedRectBefore ? (movedRectBefore.top - movedRectAfter.top) : 0;
            if (Math.abs(deltaY) > 0) {
                movedEl.style.transition = 'transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1)';
                movedEl.style.transform = `translateY(${deltaY}px)`;
                requestAnimationFrame(() => {
                    movedEl.style.transform = 'translateY(0)';
                    const cleanup = () => {
                        movedEl.style.transition = '';
                        movedEl.style.transform = '';
                        movedEl.removeEventListener('transitionend', cleanup);
                    };
                    movedEl.addEventListener('transitionend', cleanup);
                });
            }
        }
        if (referenceEl) {
            const refRectAfter = referenceEl.getBoundingClientRect();
            const deltaYRef = refRectBefore ? (refRectBefore.top - refRectAfter.top) : 0;
            if (Math.abs(deltaYRef) > 0) {
                referenceEl.style.transition = 'transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1)';
                referenceEl.style.transform = `translateY(${deltaYRef}px)`;
                requestAnimationFrame(() => {
                    referenceEl.style.transform = 'translateY(0)';
                    const cleanupRef = () => {
                        referenceEl.style.transition = '';
                        referenceEl.style.transform = '';
                        referenceEl.removeEventListener('transitionend', cleanupRef);
                    };
                    referenceEl.addEventListener('transitionend', cleanupRef);
                });
            }
        }
        this.refreshMoveButtonsState();
        this.mergeBtn.disabled = this.files.length < 2;
    }

    refreshMoveButtonsState() {
        const items = Array.from(this.filesList.children);
        items.forEach((el, idx) => {
            const upBtn = el.querySelector('.file-move-up');
            const downBtn = el.querySelector('.file-move-down');
            if (upBtn) upBtn.disabled = idx === 0;
            if (downBtn) downBtn.disabled = idx === items.length - 1;
        });
    }

    clearFiles() {
        this.files = [];
        this.updateUI();
        this.showNotification('All files cleared.', 'info');
    }

    async mergePDFs() {
        if (this.files.length < 2) {
            this.showNotification('Please select at least 2 PDF files to merge.', 'error');
            return;
        }

        try {
            this.showProgress('Initializing merge...');
            const pdfDoc = await PDFLib.PDFDocument.create();

            for (let i = 0; i < this.files.length; i++) {
                const fileObj = this.files[i];
                this.updateProgress(
                    `Processing ${fileObj.name}...`,
                    ((i + 1) / this.files.length) * 100
                );

                const arrayBuffer = await this.readFileAsArrayBuffer(fileObj.file);
                const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
                const copiedPages = await pdfDoc.copyPages(pdf, pdf.getPageIndices());
                
                copiedPages.forEach((page) => pdfDoc.addPage(page));
            }

            this.updateProgress('Generating merged PDF...', 100);

            const pdfBytes = await pdfDoc.save();
            this.downloadPDF(pdfBytes, 'merged-document.pdf');

            this.hideProgress();
            this.showNotification('PDFs merged successfully!', 'success');

        } catch (error) {
            console.error('Error merging PDFs:', error);
            this.hideProgress();
            this.showNotification('Error merging PDFs. Please try again.', 'error');
        }
    }

    readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(e);
            reader.readAsArrayBuffer(file);
        });
    }

    downloadPDF(pdfBytes, filename) {
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showProgress(text) {
        this.progressSection.style.display = 'block';
        this.progressText.textContent = text;
        this.progressFill.style.width = '0%';
        this.progressSection.classList.add('fade-in');
    }

    updateProgress(text, percentage) {
        this.progressText.textContent = text;
        this.progressFill.style.width = `${percentage}%`;
    }

    hideProgress() {
        setTimeout(() => {
            this.progressSection.style.display = 'none';
            this.progressSection.classList.remove('fade-in');
        }, 1000);
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type} scale-in`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${this.getNotificationIcon(type)}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close">✕</button>
            </div>
        `;

        // Add styles for notification
        this.addNotificationStyles();

        // Add to document
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        const autoRemove = setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);

        // Manual close
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            clearTimeout(autoRemove);
            this.removeNotification(notification);
        });
    }

    getNotificationIcon(type) {
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };
        return icons[type] || icons.info;
    }

    removeNotification(notification) {
        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    addNotificationStyles() {
        if (document.querySelector('#notification-styles')) return;

        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 1000;
                min-width: 300px;
                background: var(--bg-card);
                backdrop-filter: blur(10px);
                border: 1px solid var(--border-glow);
                border-radius: var(--border-radius-small);
                overflow: hidden;
                transition: all 0.3s ease;
            }

            .notification-success {
                border-left: 4px solid var(--success-color);
            }

            .notification-error {
                border-left: 4px solid var(--error-color);
            }

            .notification-warning {
                border-left: 4px solid #ffa502;
            }

            .notification-info {
                border-left: 4px solid var(--accent-color);
            }

            .notification-content {
                display: flex;
                align-items: center;
                padding: 1rem;
                gap: 0.75rem;
            }

            .notification-icon {
                font-weight: bold;
                font-size: 1.1rem;
            }

            .notification-success .notification-icon {
                color: var(--success-color);
            }

            .notification-error .notification-icon {
                color: var(--error-color);
            }

            .notification-warning .notification-icon {
                color: #ffa502;
            }

            .notification-info .notification-icon {
                color: var(--accent-color);
            }

            .notification-message {
                flex: 1;
                color: var(--text-primary);
            }

            .notification-close {
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                padding: 0.25rem;
                border-radius: 50%;
                transition: all 0.2s ease;
            }

            .notification-close:hover {
                color: var(--text-primary);
                background: rgba(255, 255, 255, 0.1);
            }

            @media (max-width: 480px) {
                .notification {
                    right: 10px;
                    left: 10px;
                    min-width: auto;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PDFMerger();
});

// Add some additional utility functions for enhanced UX
document.addEventListener('DOMContentLoaded', () => {
    // Add loading state management
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
        document.body.classList.add('loading');
        try {
            const response = await originalFetch(...args);
            return response;
        } finally {
            document.body.classList.remove('loading');
        }
    };

    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + O to open files
        if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
            e.preventDefault();
            document.getElementById('fileInput').click();
        }
        
        // Escape to clear selection
        if (e.key === 'Escape') {
            const clearBtn = document.getElementById('clearFilesBtn');
            if (clearBtn && !clearBtn.disabled) {
                clearBtn.click();
            }
        }
    });

    // Add smooth scrolling for better UX
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});