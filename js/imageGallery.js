class ImageGallery {
    constructor(config) {
      this.containerId = config.containerId;
      this.images = config.images;
      this.columns = {
        mobile: config.columns?.mobile || 2,    
        tablet: config.columns?.tablet || 4,    
        desktop: config.columns?.desktop || 6   
      };
      this.aspectRatio = config.aspectRatio || 'square';
      this.gap = config.gap || 4;
      this.currentIndex = 0;
      
      // Add unique class name for this gallery instance
      this.galleryClassName = `gallery-${this.containerId}`;
      
      this.init();
      this.setupEventListeners();
    }
  
    init() {
      const container = document.getElementById(this.containerId);
      if (!container) return;
  
      // Create gallery HTML - Note we're using class names now instead of inline styles
      container.innerHTML = `
        <div class="${this.galleryClassName}-container gallery-container">
          <div class="${this.galleryClassName}-grid gallery-grid">
            ${this.createImageElements()}
          </div>
          
          <div id="${this.containerId}-modal" class="gallery-modal">
            <span class="close-button">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </span>
            
            <button class="prev-button">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            
            <img class="modal-image" src="" alt="Modal Image" />
            
            <button class="next-button">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      `;
  
      // Add styles with media queries
      const style = document.createElement('style');
      style.textContent = `
        /* Base styles */
        .${this.galleryClassName}-container {
          padding: 1.5rem 1rem;
        }
        
        .${this.galleryClassName}-grid {
          display: grid;
          gap: ${this.gap}px;
          grid-template-columns: repeat(${this.columns.mobile}, 1fr);
        }
        
        .gallery-modal {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.75);
          align-items: center;
          justify-content: center;
          z-index: 50;
        }
        
        .gallery-modal .modal-image {
          max-width: 90%;
          max-height: 90vh;
          border-radius: 0.5rem;
        }
        
        .gallery-modal svg {
          width: 2rem;
          height: 2rem;
        }
        
        .gallery-modal .close-button {
          position: absolute;
          top: 1rem;
          right: 1rem;
          color: white;
          cursor: pointer;
        }
        
        .gallery-modal .prev-button,
        .gallery-modal .next-button {
          position: absolute;
          color: white;
          padding: 0.5rem;
          border: none;
          background: rgba(0, 0, 0, 0.50);
          cursor: pointer;
        }
        
        .gallery-modal .prev-button {
          left: 1rem;
        }
        
        .gallery-modal .next-button {
          right: 1rem;
        }
        
        /* Tablet */
        @media screen and (min-width: 540px) {
          .${this.galleryClassName}-grid {
            grid-template-columns: repeat(${this.columns.tablet}, 1fr);
          }
          
          .gallery-modal svg {
            width: 2rem;
            height: 2rem;
          }

            .gallery-modal .prev-button,
            .gallery-modal .next-button {
                background: none;
            }
        }
        
        /* Desktop */
        @media screen and (min-width: 768px) {
          .${this.galleryClassName}-grid {
            grid-template-columns: repeat(${this.columns.desktop}, 1fr);
          }
          
          .gallery-modal svg {
            width: 3rem;
            height: 3rem;
          }

            .gallery-modal .prev-button,
            .gallery-modal .next-button {
                background: none;
            }
        }
      `;
      document.head.appendChild(style);
    }
  
    createImageElements() {
      return this.images.map((image, index) => {
        const src = typeof image === 'string' ? image : image.src;
        const alt = typeof image === 'string' ? `Image ${index + 1}` : image.alt;
        
        return `
          <div class="gallery-item" style="
            position: relative;
            ${this.aspectRatio === 'square' ? 'aspect-ratio: 1;' : ''}
            width: 100%;
          ">
            <img
              src="${src}"
              alt="${alt}"
              style="
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 0.5rem;
                cursor: pointer;
              "
              data-index="${index}"
            />
          </div>
        `;
      }).join('');
    }
  
    setupEventListeners() {
      const container = document.getElementById(this.containerId);
      const modal = document.getElementById(`${this.containerId}-modal`);
      
      container.querySelector('.gallery-grid').addEventListener('click', (e) => {
        const img = e.target.closest('img');
        if (img) {
          this.openModal(parseInt(img.dataset.index));
        }
      });
  
      modal.querySelector('.close-button').addEventListener('click', () => this.closeModal());
      modal.querySelector('.prev-button').addEventListener('click', () => this.prevImage());
      modal.querySelector('.next-button').addEventListener('click', () => this.nextImage());
  
      document.addEventListener('keydown', (e) => {
        if (!modal.style.display || modal.style.display === 'none') return;
        
        switch(e.key) {
          case 'ArrowLeft':
            this.prevImage();
            break;
          case 'ArrowRight':
            this.nextImage();
            break;
          case 'Escape':
            this.closeModal();
            break;
        }
      });
    }
  
    openModal(index) {
      this.currentIndex = index;
      const modal = document.getElementById(`${this.containerId}-modal`);
      const modalImage = modal.querySelector('.modal-image');
      const image = this.images[this.currentIndex];
      
      modalImage.src = typeof image === 'string' ? image : image.src;
      modalImage.alt = typeof image === 'string' ? `Image ${this.currentIndex + 1}` : image.alt;
      
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  
    closeModal() {
      const modal = document.getElementById(`${this.containerId}-modal`);
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  
    prevImage() {
      this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
      this.updateModalImage();
    }
  
    nextImage() {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.updateModalImage();
    }
  
    updateModalImage() {
      const modal = document.getElementById(`${this.containerId}-modal`);
      const modalImage = modal.querySelector('.modal-image');
      const image = this.images[this.currentIndex];
      
      modalImage.src = typeof image === 'string' ? image : image.src;
      modalImage.alt = typeof image === 'string' ? `Image ${this.currentIndex + 1}` : image.alt;
    }
  }