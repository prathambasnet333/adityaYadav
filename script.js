        // Initialize Charts
        document.addEventListener('DOMContentLoaded', function() {
            // Frontend Skills Chart
            const frontendCtx = document.getElementById('frontendChart').getContext('2d');
            const frontendChart = new Chart(frontendCtx, {
                type: 'radar',
                data: {
                    labels: ['React', 'Vue.js', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
                    datasets: [{
                        label: 'Proficiency Level',
                        data: [95, 80, 98, 96, 94, 85],
                        backgroundColor: 'rgba(106, 13, 173, 0.2)',
                        borderColor: 'rgba(106, 13, 173, 1)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgba(106, 13, 173, 1)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgba(106, 13, 173, 1)'
                    }]
                },
                options: {
                    scales: {
                        r: {
                            angleLines: {
                                color: 'rgba(0, 0, 0, 0.1)'
                            },
                            grid: {
                                color: 'rgba(0, 0, 0, 0.1)'
                            },
                            pointLabels: {
                                color: 'rgba(106, 13, 173, 1)',
                                font: {
                                    size: 12
                                }
                            },
                            ticks: {
                                backdropColor: 'transparent',
                                color: 'rgba(0, 0, 0, 0.5)',
                                font: {
                                    size: 10
                                }
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            });
            
            // Backend Skills Chart
            const backendCtx = document.getElementById('backendChart').getContext('2d');
            const backendChart = new Chart(backendCtx, {
                type: 'bar',
                data: {
                    labels: ['Node.js', 'Python', 'PHP', 'MySQL', 'MongoDB', 'REST APIs'],
                    datasets: [{
                        label: 'Proficiency Level',
                        data: [90, 85, 75, 88, 82, 92],
                        backgroundColor: [
                            'rgba(138, 43, 226, 0.7)',
                            'rgba(147, 112, 219, 0.7)',
                            'rgba(106, 13, 173, 0.7)',
                            'rgba(75, 0, 130, 0.7)',
                            'rgba(138, 43, 226, 0.7)',
                            'rgba(147, 112, 219, 0.7)'
                        ],
                        borderColor: [
                            'rgba(138, 43, 226, 1)',
                            'rgba(147, 112, 219, 1)',
                            'rgba(106, 13, 173, 1)',
                            'rgba(75, 0, 130, 1)',
                            'rgba(138, 43, 226, 1)',
                            'rgba(147, 112, 219, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            grid: {
                                color: 'rgba(0, 0, 0, 0.1)'
                            },
                            ticks: {
                                color: 'rgba(106, 13, 173, 1)'
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            },
                            ticks: {
                                color: 'rgba(106, 13, 173, 1)'
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            });
            
            // Design Skills Chart
            const designCtx = document.getElementById('designChart').getContext('2d');
            const designChart = new Chart(designCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Design Systems'],
                    datasets: [{
                        label: 'Proficiency Level',
                        data: [92, 85, 88, 82, 90],
                        backgroundColor: [
                            'rgba(106, 13, 173, 0.8)',
                            'rgba(138, 43, 226, 0.8)',
                            'rgba(147, 112, 219, 0.8)',
                            'rgba(75, 0, 130, 0.8)',
                            'rgba(106, 13, 173, 0.8)'
                        ],
                        borderColor: [
                            'rgba(106, 13, 173, 1)',
                            'rgba(138, 43, 226, 1)',
                            'rgba(147, 112, 219, 1)',
                            'rgba(75, 0, 130, 1)',
                            'rgba(106, 13, 173, 1)'
                        ],
                        borderWidth: 2
                    }]
                },
                options: {
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: {
                                color: 'rgba(106, 13, 173, 1)',
                                padding: 20,
                                font: {
                                    size: 12
                                }
                            }
                        }
                    }
                }
            });
            
            // Form submission
            document.getElementById('contactForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Thank you for your message! I will get back to you soon.');
                this.reset();
            });
            
            // Animate timeline items on scroll
            const timelineItems = document.querySelectorAll('.timeline-item');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                    }
                });
            }, { threshold: 0.2 });
            
            timelineItems.forEach(item => {
                observer.observe(item);
            });
            
            // Mobile menu toggle
            const mobileMenuBtn = document.querySelector('.mobile-menu');
            const nav = document.querySelector('nav ul');
            
            mobileMenuBtn.addEventListener('click', function() {
                nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
            });
            
            // Update nav display on window resize
            window.addEventListener('resize', function() {
                if (window.innerWidth > 768) {
                    nav.style.display = 'flex';
                } else {
                    nav.style.display = 'none';
                }
            });
        });