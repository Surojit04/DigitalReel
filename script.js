// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll animations with professional timing
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for subtle animation
    const animatedElements = document.querySelectorAll('.content-item, .feature-item, .promotional-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Professional button interactions
    const buttons = document.querySelectorAll('.glow-button, .cta-button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add subtle click feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Handle different button types
            if (this.classList.contains('glow-button') || this.classList.contains('cta-button')) {
                handlePurchaseButtonClick(e);
            }
        });
    });

    // Handle purchase button clicks
    function handlePurchaseButtonClick(e) {
        e.preventDefault();
        
        // Show professional purchase modal
        showPurchaseModal();
    }

    // Professional purchase modal
    function showPurchaseModal() {
        const modal = document.createElement('div');
        modal.className = 'purchase-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Complete Your Purchase</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="product-summary">
                        <h4>Viral Reels Mega Bundle</h4>
                        <p>100,000+ Ready-to-Use Viral Reels</p>
                        <div class="price-display">
                            <span class="final-price">₹49</span>
                            <span class="original-price">₹999</span>
                        </div>
                    </div>
                    <div class="payment-form">
                        <input type="email" placeholder="Enter your email" required>
                        <input type="text" placeholder="Enter your name" required>
                        <button class="pay-button">Complete Purchase</button>
                    </div>
                </div>
            </div>
        `;

        // Add professional modal styles
        const style = document.createElement('style');
        style.textContent = `
            .purchase-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            }
            .modal-content {
                background: linear-gradient(135deg, #1a1a2e, #16213e);
                border-radius: 20px;
                padding: 30px;
                max-width: 400px;
                width: 90%;
                border: 2px solid #00ff88;
                box-shadow: 0 20px 40px rgba(0, 255, 136, 0.3);
            }
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }
            .modal-header h3 {
                color: #00ff88;
                margin: 0;
                font-size: 20px;
                font-weight: 700;
            }
            .close-modal {
                background: none;
                border: none;
                color: #ffffff;
                font-size: 24px;
                cursor: pointer;
                padding: 0;
                width: 32px;
                height: 32px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 6px;
                transition: background-color 0.2s ease;
            }
            .close-modal:hover {
                background-color: rgba(255, 255, 255, 0.1);
            }
            .product-summary {
                text-align: center;
                margin-bottom: 20px;
            }
            .product-summary h4 {
                color: #ffffff;
                margin-bottom: 8px;
                font-size: 18px;
                font-weight: 600;
            }
            .product-summary p {
                color: #cccccc;
                margin-bottom: 16px;
                font-size: 14px;
            }
            .final-price {
                font-size: 24px;
                font-weight: 700;
                color: #00ff88;
            }
            .original-price {
                font-size: 16px;
                color: #666666;
                text-decoration: line-through;
                margin-left: 8px;
            }
            .payment-form input {
                width: 100%;
                padding: 12px;
                margin-bottom: 16px;
                border: 1px solid #333;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.1);
                color: #ffffff;
                font-size: 14px;
                transition: border-color 0.2s ease;
            }
            .payment-form input:focus {
                outline: none;
                border-color: #00ff88;
                box-shadow: 0 0 0 3px rgba(0, 255, 136, 0.1);
            }
            .payment-form input::placeholder {
                color: #cccccc;
            }
            .pay-button {
                width: 100%;
                padding: 12px;
                background: linear-gradient(135deg, #00ff88, #00cc6a);
                color: #000;
                border: none;
                border-radius: 8px;
                font-weight: 700;
                cursor: pointer;
                transition: transform 0.2s ease;
                font-size: 14px;
            }
            .pay-button:hover {
                transform: translateY(-2px);
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(modal);

        // Close modal functionality
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });

        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        // Pay button functionality
        const payButton = modal.querySelector('.pay-button');
        payButton.addEventListener('click', () => {
            const email = modal.querySelector('input[type="email"]').value;
            const name = modal.querySelector('input[type="text"]').value;
            
            if (email && name) {
                modal.remove();
                showSuccessMessage();
            } else {
                // Show professional error message
                const inputs = modal.querySelectorAll('input');
                inputs.forEach(input => {
                    if (!input.value) {
                        input.style.borderColor = '#ff6b6b';
                        setTimeout(() => {
                            input.style.borderColor = '#333';
                        }, 2000);
                    }
                });
            }
        });
    }

    // Professional success message
    function showSuccessMessage() {
        const success = document.createElement('div');
        success.className = 'success-message';
        success.innerHTML = `
            <div class="success-content">
                <div class="success-icon">✓</div>
                <h3>Purchase Successful!</h3>
                <p>Your Viral Reels Mega Bundle is ready for download.</p>
                <p>Check your email for access instructions.</p>
                <button class="close-success">Continue</button>
            </div>
        `;

        // Add professional success styles
        const style = document.createElement('style');
        style.textContent = `
            .success-message {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10001;
                animation: fadeIn 0.3s ease;
            }
            .success-content {
                background: linear-gradient(135deg, #1a1a2e, #16213e);
                border-radius: 20px;
                padding: 40px;
                text-align: center;
                border: 2px solid #00ff88;
                box-shadow: 0 20px 40px rgba(0, 255, 136, 0.3);
            }
            .success-icon {
                width: 80px;
                height: 80px;
                background: #00ff88;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 40px;
                color: #000;
                margin: 0 auto 20px;
                animation: bounce 0.6s ease;
            }
            .success-content h3 {
                color: #00ff88;
                margin-bottom: 15px;
                font-size: 20px;
                font-weight: 700;
            }
            .success-content p {
                color: #cccccc;
                margin-bottom: 10px;
                font-size: 14px;
            }
            .close-success {
                background: linear-gradient(135deg, #00ff88, #00cc6a);
                color: #000;
                border: none;
                padding: 12px 30px;
                border-radius: 25px;
                font-weight: 700;
                cursor: pointer;
                margin-top: 20px;
                transition: transform 0.2s ease;
            }
            .close-success:hover {
                transform: translateY(-2px);
            }
            @keyframes bounce {
                0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                40% { transform: translateY(-10px); }
                60% { transform: translateY(-5px); }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(success);

        // Close success message
        const closeBtn = success.querySelector('.close-success');
        closeBtn.addEventListener('click', () => {
            success.remove();
        });
    }

    // Add hover effects to content items
    const contentItems = document.querySelectorAll('.content-item');
    contentItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });

    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #00ff88, #8b5cf6);
        z-index: 1000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    // Update progress bar on scroll
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // Add 3D rotation animation to product box
    const productBox = document.querySelector('.3d-product-box');
    if (productBox) {
        productBox.style.animation = 'rotate3d 8s linear infinite';
    }

    // Add shimmer effect to header
    const header = document.querySelector('.header');
    if (header) {
        header.style.position = 'relative';
        header.style.overflow = 'hidden';
    }

    // Add pulse animation for glow effects
    const glowElements = document.querySelectorAll('.neon-glow');
    glowElements.forEach(element => {
        element.style.animation = 'pulse 3s ease-in-out infinite';
    });

    console.log('Viral Reels Mega Bundle loaded successfully!');
}); 