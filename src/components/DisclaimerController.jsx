import { useEffect } from 'react';
export default function DisclaimerController() {
  useEffect(() => {
    const modal = document.getElementById('disclaimerModal');
    const checkbox = document.getElementById('acceptDisclaimer');
    const button = document.getElementById('enterWebsite');
    if (!modal || !checkbox || !button) return;
    if (sessionStorage.getItem('psaDisclaimerAccepted') === 'true') modal.style.display = 'none';
    else modal.style.display = 'flex';
    const update = () => { button.disabled = !checkbox.checked; };
    const accept = () => {
      if (!checkbox.checked) return;
      sessionStorage.setItem('psaDisclaimerAccepted', 'true');
      modal.style.display = 'none';
    };
    checkbox.addEventListener('change', update);
    button.addEventListener('click', accept);
    return () => { checkbox.removeEventListener('change', update); button.removeEventListener('click', accept); };
  }, []);
  return null;
}
