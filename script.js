document.addEventListener('DOMContentLoaded', () => {
    console.log("موقع Study With Me | ادرس معي يعمل بكامل طاقته!");

    // تأثير بسيط عند التمرير على الروابط
    const linkItems = document.querySelectorAll('.link-item');
    linkItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.boxShadow = '0 8px 30px rgba(176, 48, 176, 0.3)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)';
        });
    });
});
