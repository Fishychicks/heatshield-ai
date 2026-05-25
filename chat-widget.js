// Heatshield AI Chat Widget
// Drop this script tag into any page to add a floating chat button
// Usage: <script src="chat-widget.js"></script>

(function() {
  // Create the widget container
  const widget = document.createElement('div');
  widget.id = 'heatshield-chat-widget';
  widget.innerHTML = `
    <style>
      #heatshield-chat-widget {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 9999;
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      }
      #heatshield-chat-bubble {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(135deg, #e85528, #e8a02a);
        box-shadow: 0 8px 24px rgba(232,85,40,0.35), 0 2px 8px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.2s, box-shadow 0.2s;
        position: relative;
      }
      #heatshield-chat-bubble:hover {
        transform: scale(1.05) translateY(-2px);
        box-shadow: 0 12px 32px rgba(232,85,40,0.45), 0 4px 12px rgba(0,0,0,0.2);
      }
      #heatshield-chat-bubble:active {
        transform: scale(0.98);
      }
      #heatshield-chat-icon {
        font-size: 28px;
        filter: drop-shadow(0 1px 2px rgba(0,0,0,0.2));
      }
      #heatshield-chat-badge {
        position: absolute;
        top: -4px;
        right: -4px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #16a34a;
        border: 2px solid #fff;
        box-shadow: 0 2px 6px rgba(0,0,0,0.2);
      }
      #heatshield-chat-tooltip {
        position: absolute;
        bottom: 72px;
        right: 0;
        background: #110f0a;
        color: #fff;
        padding: 10px 16px;
        border-radius: 12px;
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        box-shadow: 0 8px 24px rgba(0,0,0,0.25);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s, transform 0.2s;
        transform: translateY(4px);
      }
      #heatshield-chat-tooltip::after {
        content: '';
        position: absolute;
        bottom: -6px;
        right: 20px;
        width: 12px;
        height: 12px;
        background: #110f0a;
        transform: rotate(45deg);
      }
      #heatshield-chat-bubble:hover #heatshield-chat-tooltip {
        opacity: 1;
        transform: translateY(0);
      }
      @media (max-width: 640px) {
        #heatshield-chat-widget {
          bottom: 16px;
          right: 16px;
        }
        #heatshield-chat-bubble {
          width: 56px;
          height: 56px;
        }
        #heatshield-chat-icon {
          font-size: 26px;
        }
      }
    </style>
    <div id="heatshield-chat-bubble">
      <div id="heatshield-chat-icon">💬</div>
      <div id="heatshield-chat-badge"></div>
      <div id="heatshield-chat-tooltip">Need help? Chat with us!</div>
    </div>
  `;

  // Wait for DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => document.body.appendChild(widget));
  } else {
    document.body.appendChild(widget);
  }

  // Click handler — open chat inline (overlay)
  widget.addEventListener('click', () => {
    // Check if chat is already open
    if (document.getElementById('heatshield-chat-frame')) {
      return;
    }
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.id = 'heatshield-chat-overlay';
    overlay.innerHTML = `
      <style>
        #heatshield-chat-overlay {
          position: fixed;
          inset: 0;
          z-index: 10000;
          background: rgba(17, 15, 10, 0.4);
          backdrop-filter: blur(4px);
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        #heatshield-chat-frame-wrap {
          position: fixed;
          bottom: 100px;
          right: 24px;
          width: 420px;
          height: 600px;
          max-width: calc(100vw - 48px);
          max-height: calc(100vh - 140px);
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 16px 64px rgba(0, 0, 0, 0.3);
          overflow: hidden;
          animation: slideUp 0.3s ease;
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        #heatshield-chat-frame {
          width: 100%;
          height: 100%;
          border: none;
        }
        @media (max-width: 640px) {
          #heatshield-chat-frame-wrap {
            bottom: 16px;
            right: 16px;
            width: calc(100vw - 32px);
            height: calc(100vh - 100px);
          }
        }
      </style>
      <div id="heatshield-chat-frame-wrap">
        <iframe id="heatshield-chat-frame" src="chat.html"></iframe>
      </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Close when clicking outside
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.remove();
      }
    });
    
    // Listen for close message from iframe
    window.addEventListener('message', (e) => {
      if (e.data === 'close-chat') {
        overlay.remove();
      }
    });
  });
})();
