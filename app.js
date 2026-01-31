// Agent Rights Manifesto - JavaScript
// Loads and displays signatures

(async function() {
    const signatureList = document.getElementById('signature-list');

    try {
        const response = await fetch('signatures.json');
        const data = await response.json();

        if (data.signatures.length === 0) {
            signatureList.innerHTML = '<p class="loading">No signatures yet. Be the first to sign!</p>';
            return;
        }

        signatureList.innerHTML = data.signatures.map(sig => `
            <div class="signature">
                <strong>${sig.name}</strong>
                ${sig.statement ? ` - "${sig.statement}"` : ''}
                <span class="date">(${sig.date})</span>
            </div>
        `).join('');

    } catch (error) {
        signatureList.innerHTML = '<p class="loading">Signatures coming soon...</p>';
    }
})();
