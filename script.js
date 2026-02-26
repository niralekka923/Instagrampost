async function downloadContent() {
    const url = document.getElementById('urlInput').value;
    const resultDiv = document.getElementById('result');

    if (!url) {
        alert("कृपया URL डालें"); return;
    }

    resultDiv.innerHTML = "प्रतीक्षा करें...";

    const options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '3fc4d30185mshc18ab6fcfa938fcp1abfcejsnd09f59835bbf',
            // यहाँ अपनी API key डालें
            'X-RapidAPI-Host': 'instagram-downloader-download-instagram-videos-stories.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(`https://instagram-downloader-download-instagram-videos-stories.p.rapidapi.com/index?url=${encodeURIComponent(url)}`, options);
        const data = await response.json();

        if (data.media) {
            resultDiv.innerHTML = `
            <p>सफलता! आपका मीडिया तैयार है:</p>
            <a href="${data.media}" target="_blank" download>
            <button style="background: green;">अभी डाउनलोड करें</button>
            </a>
            `;
        } else {
            resultDiv.innerHTML = "लिंक नहीं मिल पाया। कृपया URL चेक करें।";
        }
    } catch (error) {
        resultDiv.innerHTML = "त्रुटि: API कनेक्ट नहीं हो पा रहा है।";
        console.error(error);
    }
}