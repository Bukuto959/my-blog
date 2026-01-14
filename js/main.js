// ==================== 主题切换功能 ====================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// 检查本地存储中是否有保存的主题设置
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

// 主题切换事件
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    // 更新按钮图标
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// ==================== 回到顶部功能 ====================
const backToTopButton = document.getElementById('backToTop');

// 监听滚动事件
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

// 点击回到顶部
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== 导航高亮 ====================
const currentPage = window.location.pathname.split('/').pop();
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');

    // 移除所有 active 类
    link.classList.remove('active');

    // 如果是首页（index.html 或空路径）
    if ((currentPage === '' || currentPage === 'index.html') && linkPage === 'index.html') {
        link.classList.add('active');
    }
    // 其他页面
    else if (currentPage === linkPage) {
        link.classList.add('active');
    }
});

// ==================== 文章卡片动画增强 ====================
const postCards = document.querySelectorAll('.post-card');

// 为每个文章卡片添加鼠标进入效果
postCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// ==================== 页面加载动画 ====================
document.addEventListener('DOMContentLoaded', () => {
    // 添加淡入动画
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== 标签点击效果 ====================
const tagItems = document.querySelectorAll('.tag-list li');

tagItems.forEach(tag => {
    tag.addEventListener('click', (e) => {
        // 阻止默认链接行为
        if (e.target.tagName === 'A') {
            e.preventDefault();
        }

        // 添加点击动画
        tag.style.transform = 'scale(0.95)';
        setTimeout(() => {
            tag.style.transform = '';
        }, 150);

        // 这里可以添加标签筛选功能
        console.log('点击了标签:', tag.textContent.trim());
    });
});

console.log('博客功能已加载完成！');
console.log('提示：点击右上角的月亮/太阳图标可以切换主题');
console.log('提示：向下滚动可以看到回到顶部按钮');
