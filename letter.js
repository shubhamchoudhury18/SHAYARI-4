$(document).ready(function () {
  const envelope = $("#envelope");
  const letter = $(".letter");
  const btnOpen = $("#open");
  const btnClose = $("#reset");
  const shayari = $(".shayari");

  let isDragging = false;
  let startY = 0;
  let currentY = 0;
  let translateY = 0;

  
 const text = `Tu chandni si narmi laaye,
Main raat sa dhal jaaun...

Tu chandni si narmi laaye,
Main raat sa dhal jaaun...

Tu muskura de ek pal ko,
Main umar bhar sambhal jaaun...🌙🌸

~CHOUDHURY SHUBHAM 🤗💗`;


  // Typing effect
  function typeText() {
    shayari.text("");
    let i = 0;
    const speed = 78;
    const interval = setInterval(() => {
      shayari.text(text.substring(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, speed);
  }

  // Open envelope
  btnOpen.on("click", function () {
    envelope.addClass("open").removeClass("close");
    letter.css("transform", "translateY(-60px)");
    setTimeout(typeText, 800);
  });

  // Close envelope
  btnClose.on("click", function () {
    envelope.addClass("close").removeClass("open");
    letter.css("transform", "translateY(0)");
    shayari.text("");
    translateY = 0;
  });

  // Helper: safely read current translateY across browsers
  function getCurrentTranslateY(el) {
    const style = window.getComputedStyle(el);
    const t = style.transform || style.webkitTransform || "none";
    if (!t || t === "none") return 0;

    const Matrix = window.DOMMatrix || window.WebKitCSSMatrix || window.MSCSSMatrix;
    try {
      const m = new Matrix(t);
      // DOMMatrix/WebKitCSSMatrix use m42 for translateY; some expose 'f' too
      return (typeof m.m42 === "number") ? m.m42 : (typeof m.f === "number" ? m.f : 0);
    } catch {
      return 0;
    }
  }

  // Drag feature
  letter.on("mousedown", function (e) {
    e.preventDefault();
    isDragging = true;
    startY = e.clientY;
    translateY = getCurrentTranslateY(letter[0]);
  });

  $(document).on("mousemove", function (e) {
    if (!isDragging) return;
    const diffY = e.clientY - startY;
    currentY = translateY + diffY;
    if (currentY > 0) currentY = 0;
    if (currentY < -600) currentY = -600; // adjust this to your letter height if needed
    letter.css("transform", `translateY(${currentY}px)`);
  });

  $(document).on("mouseup mouseleave", function () {
    if (!isDragging) return;
    isDragging = false;
  });
});
