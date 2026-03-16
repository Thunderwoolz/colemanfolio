// Adds a subtle scaling effect to text elements when hovered
// and a one-time sequential letter pulse for `.title` on page entry.
(function(){
    const selector = '.maintitle';
    const TRANSITION_MS = 160; // how long each letter stays scaled
    const GRACE_PERIOD = 100;   // delay before the sequence begins
    const LETTER_DELAY = 10;    // stagger between letters

    function applyHoverListeners(){
        const els = document.querySelectorAll(selector);
        els.forEach(el => {
            // Only attach hover listeners to individual letter spans (if already split)
            if (el.dataset.hoverAttached) return;
            const spans = el.querySelectorAll('span');
            if (!spans || spans.length === 0) return;
            spans.forEach(s => {
                if (!s.style.transition) s.style.transition = `transform ${TRANSITION_MS}ms ease`;
                s.addEventListener('mouseenter', () => s.classList.add('hover-grow'));
                s.addEventListener('mouseleave', () => s.classList.remove('hover-grow'));
            });
            el.dataset.hoverAttached = 'true';
        });
    }

    function splitIntoSpans(el){
        // Read the original text, clear the element, then wrap each character
        const text = (el.textContent || '').trimEnd();
        // If there's nothing to do or it's already been split, skip
        if (!text || el.dataset.split === 'true') return;
        el.textContent = '';
        for (let ch of text){
            const span = document.createElement('span');
            // Preserve regular spaces by using a non-breaking space so spacing remains visible
            span.textContent = ch === ' ' ? '\u00A0' : ch;
            span.style.display = 'inline-block';
            span.style.transition = `transform ${TRANSITION_MS}ms ease`;
            el.appendChild(span);
        }
        el.dataset.split = 'true';
    }

    function oneTimeTitlePulse(){
        const titles = document.querySelectorAll('.maintitle');
        if (!titles || titles.length === 0) return;

        titles.forEach(t => splitIntoSpans(t));

        setTimeout(() => {
            titles.forEach(t => {
                const spans = Array.from(t.querySelectorAll('span'));
                spans.forEach((s, i) => {
                    setTimeout(() => {
                        s.classList.add('hover-grow');
                        // trigger reflow for consistent transition start
                        void s.offsetWidth;
                        setTimeout(() => s.classList.remove('hover-grow'), TRANSITION_MS);
                    }, i * LETTER_DELAY);
                });
            });
        }, GRACE_PERIOD);
    }

    function init(){
        applyHoverListeners();
        oneTimeTitlePulse();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();