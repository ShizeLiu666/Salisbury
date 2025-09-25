// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    console.log('页面已加载，准备添加Figma设计内容');
    
    // 页面加载完成后的初始化
    initPage();
    
    // 初始化表单
    initSignupForm();
});

// 初始化页面
function initPage() {
    // 添加页面加载完成的类
    document.body.classList.add('loaded');
    
    console.log('页面初始化完成');
}

// 初始化注册表单
function initSignupForm() {
    const form = document.querySelector('.signup-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(this);
        const data = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            mobile: formData.get('mobile'),
            business: formData.get('business'),
            association: formData.get('association'),
            agree: formData.get('agree')
        };
        
        // 验证必填字段
        if (!data.firstName || !data.lastName || !data.email || !data.mobile || !data.business || !data.association) {
            showNotification('请填写所有必填字段', 'error');
            return;
        }
        
        // 验证邮箱格式
        if (!isValidEmail(data.email)) {
            showNotification('请输入有效的邮箱地址', 'error');
            return;
        }
        
        // 验证同意条款
        if (!data.agree) {
            showNotification('请同意接收邮件', 'error');
            return;
        }
        
        // 提交表单
        submitForm(data);
    });
}

// 提交表单
function submitForm(data) {
    const submitBtn = document.querySelector('.subscribe-btn');
    const originalText = submitBtn.textContent;
    
    // 显示加载状态
    submitBtn.textContent = 'Subscribing...';
    submitBtn.disabled = true;
    
    // 模拟API调用
    setTimeout(() => {
        showNotification('Successfully subscribed to Salisbury+ updates!', 'success');
        
        // 重置表单
        document.querySelector('.signup-form').reset();
        
        // 恢复按钮状态
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        console.log('Form submitted:', data);
    }, 2000);
}

// 验证邮箱格式
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // 添加样式
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '10000',
        maxWidth: '350px',
        opacity: '0',
        transform: 'translateX(100%)',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        fontSize: '14px',
        lineHeight: '1.4'
    });
    
    // 设置颜色
    switch (type) {
        case 'success':
            notification.style.background = '#10b981';
            break;
        case 'error':
            notification.style.background = '#ef4444';
            break;
        default:
            notification.style.background = '#6366f1';
    }
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动移除
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// 通用工具函数 - 节流
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// 通用工具函数 - 防抖
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 页面加载完成后的初始化
window.addEventListener('load', function() {
    // 移除加载动画（如果有的话）
    document.body.classList.remove('loading');
    console.log('所有资源加载完成');
});

// 错误处理
window.addEventListener('error', function(e) {
    console.error('页面错误:', e.error);
});

// 导出函数供其他脚本使用（如果需要）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        throttle,
        debounce
    };
}
