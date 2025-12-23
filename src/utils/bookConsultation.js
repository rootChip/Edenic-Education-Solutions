export function bookConsultation() {
  if (window.Calendly) {
    window.Calendly.initPopupWidget({
      url: 'https://calendly.com/bakiems/30min'
    });
  }
}
