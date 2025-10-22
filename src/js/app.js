console.log('app worked');

// Демонстрационный код
document.addEventListener('DOMContentLoaded', function() {
    const app = document.createElement('div');
    app.innerHTML = '<h1>Webpack Project</h1><p>Application is working!</p>';
    document.body.appendChild(app);
});