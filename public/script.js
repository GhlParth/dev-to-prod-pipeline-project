document.getElementById('statusBtn').addEventListener('click', async () => {
    const statusBox = document.getElementById('statusResult');
    try {
        const response = await fetch('/api/status');
        const data = await response.json();
        
        statusBox.textContent = data.message;
        statusBox.classList.remove('hidden');
    } catch (error) {
        statusBox.textContent = 'Error connecting to API';
        statusBox.style.color = '#ef4444';
        statusBox.style.borderColor = '#ef4444';
        statusBox.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
        statusBox.classList.remove('hidden');
    }
});
