

// =====================Menu Sec===================
// const btn = document.querySelector(".menu-toggle")
// const menu = document.querySelector(".mobile-menu")

// btn.addEventListener("click", function () {
//     menu.classList.toggle("hidden")

//     if (btn.classList.contains('closed')) {
//         btn.classList.remove('closed');
//         btn.classList.add('open');
//     }
//     else if (btn.classList.contains('open')) {
//         btn.classList.remove('open');
//         btn.classList.add('closed');
//     }
// })

const sidenav = document.getElementById('sidenav');
const openSideNav = document.getElementById('open-sidenav');
const closeSideNav = document.getElementById('close-sidenav');
// const sidenavList = document.getElementById('sidenav-list');

const toggleBodyScroll = (disable) => {
    document.body.style.overflow = disable ? 'hidden' : 'auto';
};

// sidenavList.addEventListener('click', ()=> {
//     sidenav.classList.remove('translate-x-full');
//     toggleBodyScroll(true);
// })

openSideNav.addEventListener('click', () => {
    sidenav.classList.remove('translate-x-full');
    toggleBodyScroll(true);
})
closeSideNav.addEventListener('click', () => {
    sidenav.classList.add('translate-x-full');
    toggleBodyScroll(false);
})

// ===================Mobile Menu Accordion============

class Accordion {
    constructor(options) {
        this.options = {
            accordionGroup: options.accordionGroup || '.accordions',
            accordion: options.accordion || '.accordion',
            icon: options.icon || '.toggle-icon',
            accordionContent: options.accordionContent || '.content',
            nestedSection: options.nestedSection || '.nested-section',
            nestedContent: options.nestedContent || '.nested-content',
            nestedIcon: options.nestedIcon || '.toggle-nested-icon',
            openIcon: options.openIcon || '+',
            closeIcon: options.closeIcon || '-',
            hiddenClass: options.hiddenClass || 'hidden',
            openedAccordionClass: 'opened',
            openedNestedClass: 'nested-opened'
        };
        this.initialization();
    }

    initialization() {
        const accordions = document.querySelectorAll(this.options.accordionGroup);

        accordions.forEach(accordionGroup => {
            // Handle main accordions
            this.initializeMainAccordions(accordionGroup);

            // Handle nested sections
            this.initializeNestedSections(accordionGroup);
        });
    }

    initializeMainAccordions(accordionGroup) {
        const accordionItems = accordionGroup.querySelectorAll(this.options.accordion);

        accordionItems.forEach(accordion => {
            const toggleIcon = accordion.querySelector(this.options.icon);
            const iconDiv = toggleIcon.querySelector('div');
            const content = accordion.querySelector(this.options.accordionContent);

            toggleIcon.addEventListener('click', () => {
                // Close all other accordions in the group
                accordionItems.forEach(item => {
                    if (item !== accordion) {
                        const otherContent = item.querySelector(this.options.accordionContent);
                        const otherIconDiv = item.querySelector(`${this.options.icon} div`);
                        otherContent.classList.add(this.options.hiddenClass);
                        otherIconDiv.textContent = this.options.openIcon;
                        item.classList.remove(this.options.openedAccordionClass);
                    }
                });

                // Toggle current accordion
                const isOpen = !content.classList.contains(this.options.hiddenClass);
                content.classList.toggle(this.options.hiddenClass);
                iconDiv.textContent = isOpen ? this.options.openIcon : this.options.closeIcon;
                accordion.classList.toggle(this.options.openedAccordionClass);
            });
        });
    }

    initializeNestedSections(accordionGroup) {
        const nestedSections = accordionGroup.querySelectorAll(this.options.nestedSection);

        nestedSections.forEach(section => {
            const toggleIcon = section.querySelector(this.options.nestedIcon);
            const nestedContent = section.nextElementSibling;

            if (toggleIcon && nestedContent) {
                section.addEventListener('click', (e) => {
                    // Prevent triggering parent accordion's click event
                    e.stopPropagation();

                    // Close other nested sections in the same level
                    const siblings = section.parentElement.querySelectorAll(this.options.nestedSection);
                    siblings.forEach(sibling => {
                        if (sibling !== section) {
                            const siblingContent = sibling.nextElementSibling;
                            const siblingIcon = sibling.querySelector(this.options.nestedIcon);
                            if (siblingContent && siblingIcon) {
                                siblingContent.classList.add(this.options.hiddenClass);
                                siblingIcon.textContent = this.options.openIcon;
                                sibling.classList.remove(this.options.openedNestedClass);
                            }
                        }
                    });

                    // Toggle current nested section
                    const isOpen = !nestedContent.classList.contains(this.options.hiddenClass);
                    nestedContent.classList.toggle(this.options.hiddenClass);
                    toggleIcon.textContent = isOpen ? this.options.openIcon : this.options.closeIcon;
                    section.classList.toggle(this.options.openedNestedClass);
                });
            }
        });
    }
}

let accordion = new Accordion({});

// accordion for surgeries

class PageAccordion {
    constructor(options) {
        this.options = {
            accordionGroup: options.accordionGroup || '.page-accordions',
            accordion: options.accordion || '.page-accordion',
            section: options.section || '.page-section',
            icon: options.icon || '.page-toggle-icon',
            content: options.content || '.page-content',
            openIcon: options.openIcon || '+',
            closeIcon: options.closeIcon || '-',
            hiddenClass: options.hiddenClass || 'hidden',
            openedAccordionClass: 'page-opened',
            activeIconClass: 'text-doctor-secondary'
        };
        this.initialization();
    }

    initialization() {
        const accordionGroups = document.querySelectorAll(this.options.accordionGroup);

        accordionGroups.forEach(group => {
            const accordions = group.querySelectorAll(this.options.accordion);

            accordions.forEach(accordion => {
                // Get the toggle icon and content elements
                const section = accordion.querySelector(this.options.section);
                const toggleIcon = accordion.querySelector(this.options.icon);
                const content = accordion.querySelector(this.options.content);

                if (section && toggleIcon && content) {
                    section.addEventListener('click', () => {
                        // Toggle current accordion only
                        const isOpen = !content.classList.contains(this.options.hiddenClass);
                        content.classList.toggle(this.options.hiddenClass);
                        toggleIcon.textContent = isOpen ? this.options.openIcon : this.options.closeIcon;
                        toggleIcon.classList.toggle(this.options.activeIconClass);
                        accordion.classList.toggle(this.options.openedAccordionClass);

                        // Toggle title color
                        const title = section.querySelector('p');
                        if (title) {
                            title.classList.toggle('text-doctor-secondary');
                        }
                    });
                }
            });
        });
    }
}

// Initialize the accordion
document.addEventListener('DOMContentLoaded', () => {
    new PageAccordion({});
});



// Get all video containers
document.querySelectorAll('.video-container').forEach(container => {

    const clickableElements = container.querySelectorAll(
        '.play-overlay, ' +
        '.play-ripple, ' +
        '.play-button'
    );

    const videoOverlay = container.nextElementSibling;
    const closeButton = videoOverlay.querySelector('.close-player');
    const videoElement = videoOverlay.querySelector('.video-element');

    //max-height and max-width
    videoElement.style.maxHeight = '90vh';
    videoElement.style.maxWidht = '90%';

    // Show video overlay
    clickableElements.forEach(element => {
        element.addEventListener('click', () => {
            videoOverlay.classList.remove('hidden');
            document.body.classList.add('no-scroll');
        });
    });

    // Close video overlay
    closeButton.addEventListener('click', () => {
        videoOverlay.classList.add('hidden');
        videoElement.pause();
        document.body.classList.remove('no-scroll');
    });
});
// Load the navbar into all pages
// animation
const textArray = ["We Build.", "We Design.", "We Deliver."];
let index = 0;
let charIndex = 0;
let typingElement = document.getElementById("typing");

function type() {
  if (charIndex < textArray[index].length) {
    typingElement.textContent += textArray[index].charAt(charIndex);
    charIndex++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 2000);
  }
}

function erase() {
  if (charIndex > 0) {
    typingElement.textContent = textArray[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 50);
  } else {
    index = (index + 1) % textArray.length;
    setTimeout(type, 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(type, 1000);
});