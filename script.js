// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 1. 导航栏切换
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
        });
    }
    
    // 点击导航链接后关闭菜单
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.querySelector('i').classList.add('fa-bars');
            navToggle.querySelector('i').classList.remove('fa-times');
        });
    });
    
    // 2. 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 3. 背景音乐控制
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    
    if (musicBtn && bgMusic) {
        musicBtn.addEventListener('click', function() {
            if (bgMusic.paused) {
                bgMusic.play();
                this.innerHTML = '<i class="fas fa-pause"></i> 暂停音乐';
            } else {
                bgMusic.pause();
                this.innerHTML = '<i class="fas fa-play"></i> 播放音乐';
            }
        });
        
        // 自动播放（需要用户交互）
        document.addEventListener('click', function initAudio() {
            bgMusic.volume = 0.3;
            document.removeEventListener('click', initAudio);
        });
    }
    
    // 4. 进度条
    const progressBar = document.getElementById('progressBar');
    window.addEventListener('scroll', function() {
        if (progressBar) {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";
        }
    });
    
    // 5. 图片放大功能
    const planImage = document.getElementById('planImg');
    const planZoom = document.getElementById('planZoom');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalClose = document.querySelector('.modal-close');
    
    function openModal(imgSrc) {
        modal.style.display = 'flex';
        modalImage.src = imgSrc;
        document.body.style.overflow = 'hidden';
    }
    
    if (planImage && planZoom) {
        planZoom.addEventListener('click', () => openModal(planImage.src));
    }
    
    // 时间轴图片点击放大
    document.querySelectorAll('.timeline-img img').forEach(img => {
        img.addEventListener('click', () => openModal(img.src));
    });
    
    // 作品图片点击放大
    document.querySelectorAll('.work-img img').forEach(img => {
        img.addEventListener('click', () => openModal(img.src));
    });
    
    // 关闭模态框
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // 点击模态框背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // 6. 滚动动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    document.querySelectorAll('.timeline-item, .work-card, .skill-item').forEach(el => {
        observer.observe(el);
    });
    
    // 7. 技能点动画
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const dots = this.querySelectorAll('.level-dot');
            dots.forEach((dot, index) => {
                if (dot.classList.contains('active')) {
                    setTimeout(() => {
                        dot.style.transform = 'scale(1.2)';
                        setTimeout(() => {
                            dot.style.transform = 'scale(1)';
                        }, 300);
                    }, index * 100);
                }
            });
        });
    });
    
    // 8. 页面加载动画
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
});

// 添加一些CSS动画类
const style = document.createElement('style');
style.textContent = `
    .animate {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .loaded .cover-title,
    .loaded .cover-subtitle,
    .loaded .cover-desc,
    .loaded .music-control {
        opacity: 1;
        transform: translateY(0);
    }
    
    body.loaded {
        opacity: 1;
    }
    
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
`;
document.head.appendChild(style);