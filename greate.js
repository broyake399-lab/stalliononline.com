 // Smooth scrolling for navigation
        document.querySelectorAll('nav a').forEach( anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Show scroll to top button
        window.onscroll = function() {
            let button = document.getElementById('scroll-to-top');
            if (document.body.scrollTop > 10 || document.documentElement.scrollTop > 50) {
                button.style.display = 'block';
            } else {
                button.style.display = 'none';
            }
        };

        // Scroll to top functionality
        document.getElementById('scroll-to-top').onclick = function() {
            window.scrollTo({top: 0, behavior: 'smooth'});
        };