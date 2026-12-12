/* ==========================================================================
   ShubhInvite — Signature Ornate SVG & High-Res Canvas Art Engine
   Supports 5 Reference Signature Styles + 12 Heritage Frames, 3-Page A5 PDF
   Binary Export & HD Cover PNG Generator (Zero External Libraries!)
   ========================================================================== */

window.ShubhPdfEngine = (function () {
  var CANVAS_W = 1184;
  var CANVAS_H = 1680;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Procedural Intricate Radial Mandala SVG Builder (Matches Navy & Gold Reference) */
  function buildMandalaSvgGroup(cx, cy, outerR, stroke, fillGlow) {
    var parts = [];
    parts.push('<g transform="translate(' + cx + ',' + cy + ')">');
    parts.push('<circle r="' + outerR + '" fill="' + (fillGlow || stroke) + '" fill-opacity="0.06" stroke="' + stroke + '" stroke-width="1.2"/>');
    parts.push('<circle r="' + (outerR * 0.84) + '" fill="none" stroke="' + stroke + '" stroke-width="1" stroke-dasharray="3 3"/>');
    parts.push('<circle r="' + (outerR * 0.64) + '" fill="none" stroke="' + stroke + '" stroke-width="1.2"/>');
    parts.push('<circle r="' + (outerR * 0.44) + '" fill="none" stroke="' + stroke + '" stroke-width="0.9"/>');
    parts.push('<circle r="' + (outerR * 0.24) + '" fill="' + stroke + '" fill-opacity="0.22" stroke="' + stroke + '" stroke-width="1.2"/>');
    parts.push('<circle r="' + (outerR * 0.1) + '" fill="' + stroke + '"/>');

    var petals = 24;
    for (var i = 0; i < petals; i++) {
      var ang = (i * 360) / petals;
      parts.push(
        '<g transform="rotate(' + ang + ')">' +
          '<path d="M 0 ' + (-outerR * 0.26) + ' Q ' + (outerR * 0.08) + ' ' + (-outerR * 0.48) + ' 0 ' + (-outerR * 0.64) + ' Q ' + (-outerR * 0.08) + ' ' + (-outerR * 0.48) + ' 0 ' + (-outerR * 0.26) + ' Z" fill="' + stroke + '" fill-opacity="0.16" stroke="' + stroke + '" stroke-width="0.9"/>' +
          '<path d="M 0 ' + (-outerR * 0.64) + ' Q ' + (outerR * 0.09) + ' ' + (-outerR * 0.84) + ' 0 ' + (-outerR) + ' Q ' + (-outerR * 0.09) + ' ' + (-outerR * 0.84) + ' 0 ' + (-outerR * 0.64) + ' Z" fill="none" stroke="' + stroke + '" stroke-width="1.05"/>' +
          '<circle cx="0" cy="' + (-outerR * 0.78) + '" r="2.2" fill="' + stroke + '"/>' +
          '<circle cx="0" cy="' + (-outerR * 0.94) + '" r="1.6" fill="' + stroke + '"/>' +
        '</g>'
      );
    }
    parts.push('</g>');
    return parts.join("");
  }

  /* Ornate SVG Frame Builder for HTML Card Previews */
  function buildFrameSvg(frameType, accent, accent2, darkBg, pageIdx) {
    var s = accent;
    var s2 = accent2 || accent;

    // 1. SIGNATURE: Royal Navy & Gold Lace Mandala (Ref Image 1)
    if (frameType === "mandala_navy") {
      var topM = buildMandalaSvgGroup(280, 90, 215, s, s2);
      var botM = pageIdx > 0 ? buildMandalaSvgGroup(280, 745, 165, s, s2) : "";
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<defs><clipPath id="cardClipM"><rect x="0" y="0" width="560" height="794"/></clipPath></defs>' +
        '<g clip-path="url(#cardClipM)">' + topM + botM + '</g>' +
        '<path d="M 24 44 L 44 24 L 516 24 L 536 44 L 536 750 L 516 770 L 44 770 L 24 750 Z" fill="none" stroke="' + s + '" stroke-width="1.8"/>' +
        '<path d="M 32 50 L 50 32 L 510 32 L 528 50 L 528 744 L 510 762 L 50 762 L 32 744 Z" fill="none" stroke="' + s + '" stroke-width="0.7" opacity="0.65"/>' +
        '</svg>';
    }

    // 2. SIGNATURE: Obsidian Velvet & Rose-Gold Botanical Foil (Ref Image 2)
    if (frameType === "vintage_foil") {
      var leaves = [];
      for (var k = 0; k < 10; k++) {
        var lx = 40 + k * 52;
        var ly = 36 + (k % 2) * 18;
        leaves.push('<ellipse cx="' + lx + '" cy="' + ly + '" rx="22" ry="9" transform="rotate(' + (k % 2 === 0 ? 28 : -28) + ' ' + lx + ' ' + ly + ')" fill="' + s + '" fill-opacity="0.24" stroke="' + s + '" stroke-width="1"/>');
      }
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="18" y="18" width="524" height="758" fill="none" stroke="' + s + '" stroke-width="1.8"/>' +
        '<rect x="26" y="26" width="508" height="742" fill="none" stroke="' + s + '" stroke-width="0.7" opacity="0.7"/>' +
        '<g opacity="0.9">' + leaves.join("") + '</g>' +
        '<g opacity="0.88" stroke="' + s + '" fill="' + s + '" fill-opacity="0.22">' +
          '<circle cx="54" cy="64" r="24"/><circle cx="54" cy="64" r="13"/><circle cx="104" cy="48" r="16"/>' +
          '<circle cx="506" cy="64" r="24"/><circle cx="506" cy="64" r="13"/><circle cx="456" cy="48" r="16"/>' +
          '<circle cx="54" cy="730" r="20"/><circle cx="506" cy="730" r="20"/>' +
          '<path d="M26 140 Q74 96 130 48 M534 140 Q486 96 430 48" fill="none" stroke-width="1.6"/>' +
        '</g>' +
        '<g transform="translate(280, 68)">' +
          '<circle r="24" fill="' + (darkBg ? "#0D0E12" : "#FFFFFF") + '" stroke="' + s + '" stroke-width="1.6"/>' +
          '<circle r="20" fill="none" stroke="' + s + '" stroke-width="0.8" stroke-dasharray="3 2"/>' +
        '</g>' +
        '</svg>';
    }

    // 3. SIGNATURE: Udaipur Palace Courtyard, Hanging Lanterns & Peacocks (Ref Image 3)
    if (frameType === "palace_peacock") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<defs><linearGradient id="palSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFEBD2" stop-opacity="0.2"/><stop offset="100%" stop-color="#E5A86E" stop-opacity="0.28"/></linearGradient></defs>' +
        '<rect x="0" y="0" width="560" height="794" fill="url(#palSky)"/>' +
        '<!-- Carved Palace Pillars -->' +
        '<rect x="14" y="14" width="32" height="766" fill="#E8C698" fill-opacity="0.45" stroke="' + s2 + '" stroke-width="1.4"/>' +
        '<rect x="514" y="14" width="32" height="766" fill="#E8C698" fill-opacity="0.45" stroke="' + s2 + '" stroke-width="1.4"/>' +
        '<!-- Scalloped Rajasthani Arch -->' +
        '<path d="M 46 210 Q 52 155 96 145 Q 98 104 148 98 Q 168 62 222 68 Q 258 34 280 24 Q 302 34 338 68 Q 392 62 412 98 Q 462 104 464 145 Q 508 155 514 210" fill="none" stroke="' + s2 + '" stroke-width="3"/>' +
        '<path d="M 46 196 Q 60 144 102 135 Q 108 94 154 88 Q 174 52 224 58 Q 258 26 280 16 Q 302 26 336 58 Q 386 52 406 88 Q 452 94 458 135 Q 500 144 514 196" fill="none" stroke="' + s + '" stroke-width="1.2" opacity="0.65"/>' +
        '<!-- Twin Glowing Hanging Brass Lanterns -->' +
        '<g stroke="' + s2 + '" stroke-width="1.4">' +
          '<line x1="92" y1="90" x2="92" y2="162"/><ellipse cx="92" cy="186" rx="14" ry="22" fill="#FDE08D" fill-opacity="0.65"/><circle cx="92" cy="186" r="6" fill="#FFF7D6"/>' +
          '<line x1="468" y1="90" x2="468" y2="162"/><ellipse cx="468" cy="186" rx="14" ry="22" fill="#FDE08D" fill-opacity="0.65"/><circle cx="468" cy="186" r="6" fill="#FFF7D6"/>' +
        '</g>' +
        '<!-- Floral Pillar Garlands -->' +
        '<g fill="' + s + '" opacity="0.78"><circle cx="38" cy="110" r="7"/><circle cx="48" cy="130" r="6"/><circle cx="36" cy="150" r="7"/><circle cx="522" cy="110" r="7"/><circle cx="512" cy="130" r="6"/><circle cx="524" cy="150" r="7"/></g>' +
        '<g fill="#2E6B46" opacity="0.65"><circle cx="48" cy="116" r="5"/><circle cx="512" cy="116" r="5"/><circle cx="42" cy="166" r="5"/><circle cx="518" cy="166" r="5"/></g>' +
        '<!-- Bottom Udaipur Lake Palace Skyline & Balustrade -->' +
        '<path d="M 46 730 L 140 730 L 160 706 L 184 706 L 200 688 L 222 688 L 238 672 L 260 672 L 280 658 L 300 672 L 322 672 L 338 688 L 360 688 L 376 706 L 400 706 L 420 730 L 514 730 L 514 780 L 46 780 Z" fill="' + s2 + '" fill-opacity="0.16"/>' +
        '<rect x="46" y="738" width="468" height="12" fill="#E8C698" fill-opacity="0.55" stroke="' + s2 + '" stroke-width="1"/>' +
        '<!-- Twin Royal Peacock Silhouettes -->' +
        '<g fill="#16504A" opacity="0.82">' +
          '<path d="M 78 738 Q 92 702 114 698 Q 108 718 118 738 Q 96 742 78 738 Z"/><path d="M 86 738 L 54 776 L 96 762 Z"/>' +
          '<path d="M 482 738 Q 468 702 446 698 Q 452 718 442 738 Q 464 742 482 738 Z"/><path d="M 474 738 L 506 776 L 464 762 Z"/>' +
        '</g>' +
        '<!-- Scattered Rose Petals -->' +
        '<g fill="' + s + '" opacity="0.6"><ellipse cx="170" cy="768" rx="6" ry="2.5"/><ellipse cx="240" cy="774" rx="5" ry="2"/><ellipse cx="320" cy="766" rx="6" ry="2.5"/><ellipse cx="390" cy="773" rx="5" ry="2"/></g>' +
        '</svg>';
    }

    // 4. SIGNATURE: Enchanted Watercolor Meadow & Flying Doves (Ref Image 4)
    if (frameType === "watercolor_meadow") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<!-- Top Hanging Eucalyptus Botanical Branches -->' +
        '<g stroke="' + s + '" fill="' + s + '">' +
          '<path d="M 20 0 Q 48 64 96 108 M 90 0 Q 112 52 152 84 M 540 0 Q 512 64 464 108 M 470 0 Q 448 52 408 84" fill="none" stroke-width="1.8" opacity="0.72"/>' +
          '<ellipse cx="48" cy="48" rx="14" ry="6" transform="rotate(35 48 48)" opacity="0.45"/>' +
          '<ellipse cx="78" cy="78" rx="13" ry="5.5" transform="rotate(20 78 78)" opacity="0.45"/>' +
          '<ellipse cx="122" cy="54" rx="12" ry="5" transform="rotate(-25 122 54)" opacity="0.4"/>' +
          '<ellipse cx="512" cy="48" rx="14" ry="6" transform="rotate(-35 512 48)" opacity="0.45"/>' +
          '<ellipse cx="482" cy="78" rx="13" ry="5.5" transform="rotate(-20 482 78)" opacity="0.45"/>' +
          '<ellipse cx="438" cy="54" rx="12" ry="5" transform="rotate(25 438 54)" opacity="0.4"/>' +
        '</g>' +
        '<!-- Flying Watercolor Birds -->' +
        '<g fill="none" stroke="' + s2 + '" stroke-width="1.8" opacity="0.72">' +
          '<path d="M 426 248 Q 442 232 456 244 Q 470 228 484 242"/>' +
          '<path d="M 88 378 Q 102 364 114 374 Q 126 360 138 372"/>' +
        '</g>' +
        '<!-- Rolling Green Watercolor Meadow + White Magnolia Blooms at Bottom -->' +
        '<path d="M 0 710 Q 140 676 280 704 Q 420 678 560 708 L 560 794 L 0 794 Z" fill="' + s + '" fill-opacity="0.22"/>' +
        '<path d="M 0 742 Q 180 716 360 738 Q 470 724 560 740 L 560 794 L 0 794 Z" fill="' + s + '" fill-opacity="0.28"/>' +
        '<g fill="#FFFFFF" fill-opacity="0.88" stroke="' + s + '" stroke-width="0.9">' +
          '<circle cx="56" cy="754" r="18"/><circle cx="96" cy="768" r="15"/>' +
          '<circle cx="504" cy="754" r="18"/><circle cx="464" cy="768" r="15"/>' +
        '</g>' +
        '<rect x="20" y="20" width="520" height="754" fill="none" stroke="' + s + '" stroke-width="1" opacity="0.45"/>' +
        '</svg>';
    }

    // 5. SIGNATURE: Illuminated Peach-Gold Fairy-Light Mughal Arch (Ref Image 5)
    if (frameType === "fairylight_arch") {
      var bulbs = [];
      [[112, 72], [156, 52], [404, 52], [448, 72], [74, 152], [486, 152], [68, 250], [492, 250]].forEach(function (pt) {
        bulbs.push('<line x1="' + pt[0] + '" y1="0" x2="' + pt[0] + '" y2="' + pt[1] + '" stroke="' + s2 + '" stroke-width="0.8" opacity="0.55"/>');
        bulbs.push('<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="13" fill="#FFF4D2" fill-opacity="0.38"/>');
        bulbs.push('<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="4.5" fill="#FFF9E6" stroke="' + s2 + '" stroke-width="0.9"/>');
      });
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<g>' + bulbs.join("") + '</g>' +
        '<!-- Glowing Illuminated Scalloped Mughal Arch -->' +
        '<path d="M 52 746 L 52 215 Q 52 152 118 136 Q 134 72 216 66 Q 254 34 280 24 Q 306 34 344 66 Q 426 72 442 136 Q 508 152 508 215 L 508 746 Z" fill="#FFF8F0" fill-opacity="0.46" stroke="#FFF9EE" stroke-width="6"/>' +
        '<path d="M 52 746 L 52 215 Q 52 152 118 136 Q 134 72 216 66 Q 254 34 280 24 Q 306 34 344 66 Q 426 72 442 136 Q 508 152 508 215 L 508 746 Z" fill="none" stroke="' + s2 + '" stroke-width="2"/>' +
        '<!-- Cascading Blush & Peach Roses -->' +
        '<g opacity="0.86">' +
          '<circle cx="48" cy="76" r="28" fill="#E89E8E"/><circle cx="48" cy="76" r="15" fill="#D47B6A"/>' +
          '<circle cx="96" cy="48" r="22" fill="#F2B8A6"/><circle cx="38" cy="134" r="20" fill="#F4C7B4"/>' +
          '<circle cx="512" cy="76" r="28" fill="#E89E8E"/><circle cx="512" cy="76" r="15" fill="#D47B6A"/>' +
          '<circle cx="464" cy="48" r="22" fill="#F2B8A6"/><circle cx="522" cy="134" r="20" fill="#F4C7B4"/>' +
        '</g>' +
        '<!-- Warm Pillar Candles Bottom Corners -->' +
        '<g opacity="0.85">' +
          '<rect x="34" y="692" width="18" height="58" rx="4" fill="#FFF6E8" stroke="' + s2 + '" stroke-width="1"/>' +
          '<ellipse cx="43" cy="684" rx="4" ry="8" fill="#FFE082"/>' +
          '<rect x="508" y="692" width="18" height="58" rx="4" fill="#FFF6E8" stroke="' + s2 + '" stroke-width="1"/>' +
          '<ellipse cx="517" cy="684" rx="4" ry="8" fill="#FFE082"/>' +
        '</g>' +
        '</svg>';
    }

    // Classic Heritage Frames
    if (frameType === "jharokha") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="16" y="16" width="528" height="762" fill="none" stroke="' + s + '" stroke-width="2.2"/>' +
        '<rect x="24" y="24" width="512" height="746" fill="none" stroke="' + s + '" stroke-width="0.9" stroke-dasharray="4 3"/>' +
        '<path d="M 52 752 L 52 205 Q 52 162 88 150 Q 86 116 124 112 Q 130 80 172 84 Q 190 52 235 64 Q 262 36 280 26 Q 298 36 325 64 Q 370 52 388 84 Q 430 80 436 112 Q 474 116 472 150 Q 508 162 508 205 L 508 752 Z" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<circle cx="34" cy="34" r="6" fill="' + s + '" opacity="0.85"/><circle cx="526" cy="34" r="6" fill="' + s + '" opacity="0.85"/>' +
        '<circle cx="34" cy="760" r="6" fill="' + s + '" opacity="0.85"/><circle cx="526" cy="760" r="6" fill="' + s + '" opacity="0.85"/>' +
        '</svg>';
    }
    if (frameType === "temple") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="14" y="14" width="532" height="766" fill="none" stroke="' + s + '" stroke-width="4.5"/>' +
        '<rect x="24" y="24" width="512" height="746" fill="none" stroke="' + s + '" stroke-width="1.2"/>' +
        '<path d="M24 28 Q 75 64 126 28 Q 177 64 228 28 Q 280 64 332 28 Q 383 64 434 28 Q 485 64 536 28" fill="none" stroke="' + s + '" stroke-width="1.8"/>' +
        '<g fill="' + s + '" opacity="0.85"><ellipse cx="75" cy="51" rx="4.5" ry="10"/><ellipse cx="177" cy="51" rx="4.5" ry="10"/><ellipse cx="280" cy="53" rx="5.5" ry="12"/><ellipse cx="383" cy="51" rx="4.5" ry="10"/><ellipse cx="485" cy="51" rx="4.5" ry="10"/></g>' +
        '<path d="M 24 770 L 24 748 L 195 748 L 210 734 L 228 734 L 242 718 L 260 718 L 272 702 L 288 702 L 300 718 L 318 718 L 332 734 L 350 734 L 365 748 L 536 748 L 536 770 Z" fill="' + s + '" opacity="0.22"/>' +
        '</svg>';
    }
    if (frameType === "sikh") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="18" y="18" width="524" height="758" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<path d="M 48 746 L 48 165 C 48 115, 175 110, 280 42 C 385 110, 512 115, 512 165 L 512 746 Z" fill="none" stroke="' + s + '" stroke-width="1.8"/>' +
        '<line x1="280" y1="20" x2="280" y2="42" stroke="' + s + '" stroke-width="2"/><circle cx="280" cy="22" r="3.5" fill="' + s + '"/>' +
        '</svg>';
    }
    if (frameType === "mughal") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="18" y="18" width="524" height="758" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<path d="M 46 752 L 46 185 Q 46 105 280 40 Q 514 105 514 185 L 514 752 Z" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<path d="M 58 740 L 58 190 Q 58 120 280 56 Q 502 120 502 190 L 502 740 Z" fill="none" stroke="' + s + '" stroke-width="0.8" stroke-dasharray="5 3"/>' +
        '</svg>';
    }
    if (frameType === "alpana") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="14" y="14" width="532" height="766" fill="none" stroke="' + s + '" stroke-width="4"/>' +
        '<rect x="24" y="24" width="512" height="746" fill="none" stroke="' + s2 + '" stroke-width="1.3"/>' +
        '<g fill="none" stroke="' + s + '" stroke-width="1.2" opacity="0.2"><circle cx="280" cy="24" r="90"/><circle cx="280" cy="24" r="64" stroke-dasharray="6 4"/><circle cx="280" cy="770" r="90"/><circle cx="280" cy="770" r="64" stroke-dasharray="6 4"/></g>' +
        '</svg>';
    }
    if (frameType === "paithani") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="0" y="0" width="560" height="22" fill="' + s + '"/><rect x="0" y="772" width="560" height="22" fill="' + s + '"/>' +
        '<rect x="22" y="42" width="516" height="710" fill="none" stroke="' + s + '" stroke-width="1.6"/>' +
        '</svg>';
    }
    if (frameType === "pichwai") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="22" y="22" width="516" height="750" fill="none" stroke="' + s + '" stroke-width="1.5"/>' +
        '<g opacity="0.88"><ellipse cx="280" cy="754" rx="70" ry="16" fill="#2F5A4C" opacity="0.22"/>' +
        '<path d="M280 694 C268 714 268 734 280 746 C292 734 292 714 280 694 Z" fill="' + s2 + '"/>' +
        '<path d="M280 746 C256 736 246 716 256 704 C268 712 274 726 280 746 Z" fill="' + s2 + '" opacity="0.78"/>' +
        '<path d="M280 746 C304 736 314 716 304 704 C292 712 286 726 280 746 Z" fill="' + s2 + '" opacity="0.78"/></g>' +
        '</svg>';
    }
    if (frameType === "artdeco") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<path d="M 48 20 L 512 20 L 512 36 L 528 36 L 528 52 L 540 52 L 540 742 L 528 742 L 528 758 L 512 758 L 512 774 L 48 774 L 48 758 L 32 758 L 32 742 L 20 742 L 20 52 L 32 52 L 32 36 L 48 36 Z" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<rect x="38" y="42" width="484" height="710" fill="none" stroke="' + s + '" stroke-width="0.9"/>' +
        '</svg>';
    }
    if (frameType === "chapel") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="22" y="22" width="516" height="750" fill="none" stroke="' + s2 + '" stroke-width="1.2"/>' +
        '<path d="M 58 736 L 58 210 C 58 106, 158 60, 280 60 C 402 60, 502 106, 502 210 L 502 736" fill="none" stroke="' + s2 + '" stroke-width="1.3" opacity="0.8"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
      '<line x1="34" y1="34" x2="526" y2="34" stroke="' + s2 + '" stroke-width="1.6"/>' +
      '<line x1="34" y1="760" x2="526" y2="760" stroke="' + s2 + '" stroke-width="1.6"/>' +
      '</svg>';
  }

  function renderEventsHtml(events, layout) {
    if (layout === "timeline") {
      return '<div class="c-events-timeline">' + events.map(function (ev) {
        return '<div class="c-tl-row">' +
          '<div class="c-tl-time"><div class="c-tl-date">' + esc(ev.date) + '</div><div class="c-tl-hr">' + esc(ev.time) + '</div></div>' +
          '<div class="c-tl-dotcol"><span class="c-tl-dot"></span></div>' +
          '<div class="c-tl-info"><div class="c-ev-name">' + esc(ev.name) + '</div><div class="c-ev-meta">' + esc(ev.venue) + '</div>' +
          (ev.attire ? '<div class="c-ev-attire">Attire: ' + esc(ev.attire) + '</div>' : '') + '</div></div>';
      }).join("") + '</div>';
    }
    if (layout === "grid") {
      return '<div class="c-events-grid">' + events.map(function (ev, i) {
        return '<div class="c-grid-item">' +
          '<div class="c-grid-idx">0' + (i + 1) + '</div>' +
          '<div class="c-ev-name">' + esc(ev.name) + '</div>' +
          '<div class="c-ev-meta" style="font-weight:600; margin-top:0.6mm;">' + esc(ev.date) + ' &bull; ' + esc(ev.time) + '</div>' +
          '<div class="c-ev-meta" style="margin-top:0.8mm;">' + esc(ev.venue) + '</div>' +
          (ev.attire ? '<div class="c-ev-attire">' + esc(ev.attire) + '</div>' : '') + '</div>';
      }).join("") + '</div>';
    }
    return '<div class="c-events-cards">' + events.map(function (ev) {
      return '<div class="c-ev-card">' +
        '<div class="c-ev-top"><span class="c-ev-name">' + esc(ev.name) + '</span><span class="c-ev-pill">' + esc(ev.date) + '</span></div>' +
        '<div class="c-ev-meta">' + esc(ev.time) + ' &nbsp;&bull;&nbsp; ' + esc(ev.venue) + '</div>' +
        (ev.attire ? '<div class="c-ev-attire">Dress Code: ' + esc(ev.attire) + '</div>' : '') + '</div>';
    }).join("") + '</div>';
  }

  function renderHtmlPages(mountEl, theme, data, unlocked) {
    var blessing = (data.blessing && data.blessing !== window.SHUBH_DEFAULT_DATA.blessing) ? data.blessing : theme.blessing;
    var coverInk = theme.isDarkCover ? theme.inkLight : theme.inkDark;
    var coverTitle = theme.isDarkCover ? theme.accentLight : theme.inkDark;
    var innerInk = theme.isDarkInner ? theme.inkLight : theme.inkDark;
    var innerSurface = theme.isDarkInner ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.84)";
    var innerBorder = theme.isDarkInner ? "rgba(255,255,255,0.2)" : "rgba(197,155,67,0.42)";
    var rsvpInk = theme.isDarkRsvp ? theme.inkLight : theme.inkDark;
    var rsvpSurface = theme.isDarkRsvp ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.86)";
    var rsvpBorder = theme.isDarkRsvp ? "rgba(255,255,255,0.2)" : "rgba(197,155,67,0.42)";

    var f1 = buildFrameSvg(theme.frame, theme.accent, theme.accentLight, theme.isDarkCover, 0);
    var f2 = buildFrameSvg(theme.frame, theme.accent, theme.accentLight, theme.isDarkInner, 1);
    var f3 = buildFrameSvg(theme.frame, theme.accent, theme.accentLight, theme.isDarkRsvp, 2);
    var wm = unlocked ? "" : '<div class="watermark-layer"><div class="watermark-text">SHUBHINVITE PREVIEW</div><div class="watermark-text">UNLOCK TO DOWNLOAD</div></div>';

    var scale = ((data.photoZoom || 100) / 100).toFixed(2);
    var posY = data.photoPosY !== undefined ? data.photoPosY : 35;
    var shape = data.photoShape || "arch";
    var initials = esc((data.brideName || "A")[0] + " & " + (data.groomName || "V")[0]);

    var photoHtml = data.photoDataUrl
      ? '<div class="card-photo-inner shape-' + shape + '"><img src="' + data.photoDataUrl + '" style="object-position:50% ' + posY + '%; transform:scale(' + scale + ');" alt="Couple"/></div>'
      : '<div style="width:26mm; height:26mm; margin:2mm auto; border-radius:50%; border:1.8px solid ' + theme.accent + '; display:flex; align-items:center; justify-content:center; font-family:\'Cormorant Garamond\',serif; font-size:17pt; font-weight:700; color:' + (theme.isDarkCover ? theme.accentLight : theme.accent) + '; background:' + (theme.isDarkCover ? "rgba(0,0,0,0.28)" : "rgba(255,255,255,0.68)") + ';">' + initials + '</div>';

    var topPad = theme.frame === "mandala_navy" ? "36mm 15mm 15mm" : "20mm 15mm 16mm";
    var fontCls = "font-" + theme.font;

    mountEl.innerHTML =
      '<section class="pdf-page ' + fontCls + '" style="background:linear-gradient(160deg,' + theme.bg1 + ' 0%,' + theme.bg2 + ' 100%); color:' + coverInk + '; --card-accent:' + theme.accent + ';">' +
        '<div class="page-layer-frame">' + f1 + '</div>' + wm +
        '<div class="page-content" style="padding:' + topPad + ';">' +
          '<div class="c-blessing" style="color:' + (theme.isDarkCover ? theme.accentLight : theme.accent) + ';">' + esc(blessing) + '</div>' +
          photoHtml +
          '<div>' +
            '<p class="c-host">' + esc(data.hostLine) + '</p>' +
            '<p class="c-invite" style="color:' + (theme.isDarkCover ? theme.accentLight : theme.accent) + ';">' + esc(data.inviteLine) + '</p>' +
            '<h1 class="c-couple" style="color:' + coverTitle + ';">' + esc(data.brideName) + '<br/><span class="c-amp" style="color:' + theme.accent + ';">&amp;</span><br/>' + esc(data.groomName) + '</h1>' +
          '</div>' +
          '<div>' +
            '<div class="c-date-ribbon"><div class="c-date-main" style="color:' + coverTitle + ';">' + esc(data.weddingDate) + '</div><div class="c-date-sub">' + esc(data.weddingTime) + '</div></div>' +
            '<div class="c-venue"><strong style="color:' + coverTitle + ';">' + esc(data.venueName) + '</strong>' + esc(data.venueAddress) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="page-number-tag">Page 01 &bull; Invitation</div>' +
      '</section>' +
      '<section class="pdf-page ' + fontCls + '" style="background:' + theme.innerBg + '; color:' + innerInk + '; --card-accent:' + theme.accent + '; --card-surface:' + innerSurface + '; --card-border:' + innerBorder + '; --card-pill-ink:' + (theme.isDarkInner ? "#161108" : "#FFFFFF") + ';">' +
        '<div class="page-layer-frame">' + f2 + '</div>' + wm +
        '<div class="page-content">' +
          '<div><div class="c-kicker" style="color:' + theme.accent + ';">Celebration Schedule</div><h2 class="c-heading" style="color:' + (theme.isDarkInner ? theme.accentLight : innerInk) + ';">Wedding Festivities</h2><div style="font-size:8.5pt; opacity:0.8;">' + esc(data.brideName + " & " + data.groomName) + '</div></div>' +
          renderEventsHtml(data.events, theme.layout) +
          '<div class="c-venue"><strong style="font-size:9.5pt; color:' + theme.accent + ';">Dress Code</strong>' + esc(data.dressCode) + '</div>' +
        '</div>' +
        '<div class="page-number-tag">Page 02 &bull; Itinerary</div>' +
      '</section>' +
      '<section class="pdf-page ' + fontCls + '" style="background:' + theme.rsvpBg + '; color:' + rsvpInk + '; --card-accent:' + theme.accent + '; --card-surface:' + rsvpSurface + '; --card-border:' + rsvpBorder + ';">' +
        '<div class="page-layer-frame">' + f3 + '</div>' + wm +
        '<div class="page-content">' +
          '<div><div class="c-kicker" style="color:' + (theme.isDarkRsvp ? theme.accentLight : theme.accent) + ';">With Love &amp; Warmth</div><h2 class="c-heading" style="color:' + (theme.isDarkRsvp ? theme.accentLight : rsvpInk) + ';">' + esc(data.rsvpTitle) + '</h2></div>' +
          '<div>' +
            '<div class="c-family-box"><h4 style="color:' + (theme.isDarkRsvp ? theme.accentLight : theme.accent) + ';">' + esc(data.brideName + " " + data.brideSurname) + '</h4><p>' + esc(data.brideParents) + '</p></div>' +
            '<div class="c-family-box"><h4 style="color:' + (theme.isDarkRsvp ? theme.accentLight : theme.accent) + ';">' + esc(data.groomName + " " + data.groomSurname) + '</h4><p>' + esc(data.groomParents) + '</p></div>' +
            '<div class="c-family-box"><h4 style="color:' + (theme.isDarkRsvp ? theme.accentLight : theme.accent) + ';">Venue &amp; Contact</h4><p><strong>' + esc(data.venueName) + '</strong></p><p>' + esc(data.venueAddress) + '</p><p style="margin-top:2mm; font-weight:700;">' + esc(data.rsvpPhone) + '</p></div>' +
          '</div>' +
          '<div><p style="font-size:8.2pt; line-height:1.5; opacity:0.9; max-width:94mm; margin:0 auto 3mm;">' + esc(data.rsvpNote) + '</p><div class="c-hashtag" style="color:' + (theme.isDarkRsvp ? theme.accentLight : rsvpInk) + ';">' + esc(data.hashtag) + '</div></div>' +
        '</div>' +
        '<div class="page-number-tag">Page 03 &bull; RSVP</div>' +
      '</section>';
  }

  /* ========================================================================
     SHARED CANVAS DRAWING PRIMITIVES (Used by PDF, PNG & Video Engine!)
     ======================================================================== */
  function getCanvasFont(fontKey) {
    if (fontKey === "cinzel") return '"Cinzel Decorative", "Cinzel", Georgia, serif';
    if (fontKey === "yeseva") return '"Yeseva One", Georgia, serif';
    if (fontKey === "script") return '"Great Vibes", "Cormorant Garamond", Georgia, serif';
    if (fontKey === "deco") return '"Poiret One", "Plus Jakarta Sans", sans-serif';
    if (fontKey === "editorial") return '"Bodoni Moda", Georgia, serif';
    return '"Playfair Display", Georgia, serif';
  }

  function drawWrappedText(ctx, text, cx, y, maxW, lineH) {
    var words = String(text || "").split(/\s+/);
    var line = "";
    var currY = y;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, cx, currY);
        line = words[i];
        currY += lineH;
      } else {
        line = test;
      }
    }
    if (line) { ctx.fillText(line, cx, currY); currY += lineH; }
    return currY;
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawCanvasMandala(ctx, cx, cy, outerR, color, rotationRad) {
    ctx.save();
    ctx.translate(cx, cy);
    if (rotationRad) ctx.rotate(rotationRad);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;

    ctx.globalAlpha = 0.1;
    ctx.beginPath(); ctx.arc(0, 0, outerR, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.85;
    [1, 0.84, 0.64, 0.44, 0.24].forEach(function (ratio, idx) {
      ctx.lineWidth = idx === 0 ? 3 : 2;
      ctx.beginPath(); ctx.arc(0, 0, outerR * ratio, 0, Math.PI * 2); ctx.stroke();
    });

    var petals = 24;
    for (var i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / petals);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -outerR * 0.24);
      ctx.quadraticCurveTo(outerR * 0.09, -outerR * 0.46, 0, -outerR * 0.64);
      ctx.quadraticCurveTo(-outerR * 0.09, -outerR * 0.46, 0, -outerR * 0.24);
      ctx.globalAlpha = 0.2; ctx.fill(); ctx.globalAlpha = 0.85; ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -outerR * 0.64);
      ctx.quadraticCurveTo(outerR * 0.1, -outerR * 0.84, 0, -outerR);
      ctx.quadraticCurveTo(-outerR * 0.1, -outerR * 0.84, 0, -outerR * 0.64);
      ctx.stroke();

      ctx.beginPath(); ctx.arc(0, -outerR * 0.78, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawCanvasFrame(ctx, theme, isDark, W, H, animTime) {
    var t = animTime || 0;
    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.fillStyle = theme.accent;

    if (theme.frame === "mandala_navy") {
      drawCanvasMandala(ctx, W / 2, H * 0.11, W * 0.39, theme.accent, t * 0.08);
      ctx.lineWidth = 4;
      ctx.strokeRect(42, 42, W - 84, H - 84);
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.65;
      ctx.strokeRect(58, 58, W - 116, H - 116);
      ctx.restore();
      return;
    }

    if (theme.frame === "vintage_foil") {
      ctx.lineWidth = 4;
      ctx.strokeRect(36, 36, W - 72, H - 72);
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.7;
      ctx.strokeRect(52, 52, W - 104, H - 104);
      // Botanical Rose-Gold Clusters
      ctx.globalAlpha = 0.85;
      [[105, 118, 48], [190, 92, 32], [W - 105, 118, 48], [W - 190, 92, 32], [105, H - 118, 40], [W - 105, H - 118, 40]].forEach(function (c) {
        ctx.fillStyle = theme.accent;
        ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.75; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.beginPath(); ctx.arc(c[0], c[1], c[2] * 0.52, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.restore();
      return;
    }

    if (theme.frame === "palace_peacock") {
      // Palace pillars & hanging brass lanterns
      ctx.fillStyle = "rgba(232,198,152,0.48)";
      ctx.fillRect(24, 24, 62, H - 48);
      ctx.fillRect(W - 86, 24, 62, H - 48);
      ctx.strokeStyle = theme.accentLight;
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, W - 48, H - 48);
      // Scalloped arch
      ctx.beginPath();
      ctx.moveTo(86, 380);
      ctx.quadraticCurveTo(86, 170, W / 2, 74);
      ctx.quadraticCurveTo(W - 86, 170, W - 86, 380);
      ctx.stroke();
      // Swaying glowing lanterns
      var sway = Math.sin(t * 2.2) * 10;
      [190, W - 190].forEach(function (lx) {
        ctx.strokeStyle = theme.accentLight; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(lx, 145); ctx.lineTo(lx + sway, 295); ctx.stroke();
        var glow = ctx.createRadialGradient(lx + sway, 330, 8, lx + sway, 330, 68);
        glow.addColorStop(0, "rgba(255,244,195,0.92)"); glow.addColorStop(1, "rgba(255,220,130,0)");
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(lx + sway, 330, 68, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FBE08A"; ctx.beginPath(); ctx.ellipse(lx + sway, 330, 26, 40, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      // Lake Palace + Peacocks at bottom
      ctx.fillStyle = "rgba(200,147,58,0.2)";
      ctx.fillRect(86, H - 140, W - 172, 116);
      ctx.fillStyle = "rgba(22,80,74,0.8)";
      ctx.beginPath(); ctx.arc(170, H - 135, 36, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(W - 170, H - 135, 36, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      return;
    }

    if (theme.frame === "watercolor_meadow") {
      // Soft sage meadow & top foliage
      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.2;
      ctx.beginPath();
      ctx.moveTo(0, H - 190); ctx.quadraticCurveTo(W * 0.28, H - 260, W * 0.5, H - 205);
      ctx.quadraticCurveTo(W * 0.78, H - 255, W, H - 185); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = "#FFFFFF";
      [[110, H - 90, 38], [185, H - 62, 30], [W - 110, H - 90, 38], [W - 185, H - 62, 30]].forEach(function (f) {
        ctx.beginPath(); ctx.arc(f[0], f[1], f[2], 0, Math.PI * 2); ctx.fill();
      });
      // Hanging eucalyptus leaves top
      ctx.strokeStyle = theme.accent; ctx.fillStyle = theme.accent; ctx.lineWidth = 3;
      ctx.globalAlpha = 0.45;
      for (var j = 0; j < 7; j++) {
        ctx.beginPath(); ctx.ellipse(70 + j * 45, 70 + (j % 3) * 28, 28, 12, 0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(W - 70 - j * 45, 70 + (j % 3) * 28, 28, 12, -0.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 0.45;
      ctx.strokeRect(40, 40, W - 80, H - 80);
      ctx.restore();
      return;
    }

    if (theme.frame === "fairylight_arch") {
      // Glowing Mughal Arch + Edison Bulbs + Blush Roses
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(105, H - 105); ctx.lineTo(105, 420);
      ctx.quadraticCurveTo(105, 220, W / 2, 78);
      ctx.quadraticCurveTo(W - 105, 220, W - 105, 420);
      ctx.lineTo(W - 105, H - 105); ctx.closePath();
      ctx.fillStyle = "rgba(255,248,240,0.48)"; ctx.fill();
      ctx.strokeStyle = "#FFF9EE"; ctx.lineWidth = 12; ctx.stroke();
      ctx.strokeStyle = theme.accentLight; ctx.lineWidth = 4; ctx.stroke();

      // Glowing Fairy-Light Bulbs
      [[220, 150], [320, 105], [W - 320, 105], [W - 220, 150], [150, 320], [W - 150, 320]].forEach(function (b, bi) {
        var pulse = 0.72 + 0.28 * Math.sin(t * 3 + bi);
        ctx.strokeStyle = theme.accentLight; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.6;
        ctx.beginPath(); ctx.moveTo(b[0], 0); ctx.lineTo(b[0], b[1]); ctx.stroke();
        var rg = ctx.createRadialGradient(b[0], b[1], 4, b[0], b[1], 46 * pulse);
        rg.addColorStop(0, "rgba(255,250,225,0.95)"); rg.addColorStop(1, "rgba(255,220,165,0)");
        ctx.globalAlpha = 1; ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(b[0], b[1], 46 * pulse, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FFFDF2"; ctx.beginPath(); ctx.arc(b[0], b[1], 9, 0, Math.PI * 2); ctx.fill();
      });

      // Cascading Blush Roses
      [[92, 165, 58], [180, 105, 42], [W - 92, 165, 58], [W - 180, 105, 42]].forEach(function (r) {
        ctx.fillStyle = "#E89E8E"; ctx.globalAlpha = 0.82;
        ctx.beginPath(); ctx.arc(r[0], r[1], r[2], 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#D17A68";
        ctx.beginPath(); ctx.arc(r[0], r[1], r[2] * 0.55, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
      return;
    }

    // Standard Heritage Frames
    ctx.lineWidth = 5; ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.lineWidth = 2; ctx.globalAlpha = 0.72; ctx.strokeRect(54, 54, W - 108, H - 108); ctx.globalAlpha = 1;
    if (theme.frame === "jharokha" || theme.frame === "sikh" || theme.frame === "mughal" || theme.frame === "chapel") {
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(96, H - 84); ctx.lineTo(96, 330);
      ctx.quadraticCurveTo(96, 170, W / 2, 82);
      ctx.quadraticCurveTo(W - 96, 170, W - 96, 330);
      ctx.lineTo(W - 96, H - 84); ctx.closePath(); ctx.stroke();
    } else if (theme.frame === "temple" || theme.frame === "paithani") {
      ctx.fillRect(0, 0, W, 42); ctx.fillRect(0, H - 42, W, 42);
    }
    ctx.restore();
  }

  function loadImageAsync(src) {
    return new Promise(function (resolve) {
      if (!src) { resolve(null); return; }
      var im = new Image();
      im.onload = function () { resolve(im); };
      im.onerror = function () { resolve(null); };
      im.src = src;
    });
  }

  function renderPageCanvas(pageIdx, theme, data, imgObj) {
    var canvas = document.createElement("canvas");
    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    var ctx = canvas.getContext("2d");
    var W = CANVAS_W, H = CANVAS_H, cx = W / 2;
    var displayFont = getCanvasFont(theme.font);
    var sansFont = '"Plus Jakarta Sans", Arial, sans-serif';
    var serifFont = '"Cormorant Garamond", Georgia, serif';

    var grad = ctx.createLinearGradient(0, 0, W * 0.6, H);
    if (pageIdx === 0) { grad.addColorStop(0, theme.bg1); grad.addColorStop(1, theme.bg2); }
    else if (pageIdx === 1) { grad.addColorStop(0, theme.innerBg); grad.addColorStop(1, theme.innerBg); }
    else { grad.addColorStop(0, theme.rsvpBg); grad.addColorStop(1, theme.rsvpBg); }
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    var isDark = pageIdx === 0 ? theme.isDarkCover : (pageIdx === 1 ? theme.isDarkInner : theme.isDarkRsvp);
    var ink = isDark ? theme.inkLight : theme.inkDark;
    var titleCol = isDark ? theme.accentLight : theme.inkDark;
    var accentCol = isDark ? theme.accentLight : theme.accent;

    drawCanvasFrame(ctx, theme, isDark, W, H, 0);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";

    if (pageIdx === 0) {
      var blessing = (data.blessing && data.blessing !== window.SHUBH_DEFAULT_DATA.blessing) ? data.blessing : theme.blessing;
      var topY = theme.frame === "mandala_navy" ? 410 : 195;
      ctx.fillStyle = accentCol; ctx.font = "600 26px " + serifFont;
      ctx.fillText(blessing, cx, topY);

      var nextY = topY + 50;
      if (imgObj) {
        var shape = data.photoShape || "arch";
        var boxW = shape === "circle" ? 280 : (shape === "oval" ? 255 : 275);
        var boxH = shape === "circle" ? 280 : (shape === "square" ? 290 : 330);
        var x = cx - boxW / 2, y = nextY;
        ctx.save();
        ctx.beginPath();
        if (shape === "circle") ctx.arc(cx, y + boxH / 2, boxW / 2, 0, Math.PI * 2);
        else if (shape === "oval") ctx.ellipse(cx, y + boxH / 2, boxW / 2, boxH / 2, 0, 0, Math.PI * 2);
        else if (shape === "square") drawRoundRect(ctx, x, y, boxW, boxH, 32);
        else {
          var r = boxW / 2;
          ctx.moveTo(x, y + boxH - 18); ctx.lineTo(x, y + r); ctx.arc(cx, y + r, r, Math.PI, 0, false);
          ctx.lineTo(x + boxW, y + boxH - 18); ctx.quadraticCurveTo(x + boxW, y + boxH, x + boxW - 18, y + boxH);
          ctx.lineTo(x + 18, y + boxH); ctx.quadraticCurveTo(x, y + boxH, x, y + boxH - 18);
        }
        ctx.closePath();
        ctx.save(); ctx.clip();
        var iw = imgObj.naturalWidth || 400, ih = imgObj.naturalHeight || 480;
        var zoom = (data.photoZoom || 100) / 100;
        var sc = Math.max(boxW / iw, boxH / ih) * zoom;
        var dw = iw * sc, dh = ih * sc;
        var posY = (data.photoPosY !== undefined ? data.photoPosY : 35) / 100;
        ctx.drawImage(imgObj, x + (boxW - dw) / 2, y + (boxH - dh) * posY, dw, dh);
        ctx.restore();
        ctx.strokeStyle = theme.accent; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
        nextY = y + boxH + 46;
      } else {
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, nextY + 75, 72, 0, Math.PI * 2);
        ctx.strokeStyle = theme.accent; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = titleCol; ctx.font = "700 46px " + serifFont;
        ctx.fillText((data.brideName || "A")[0] + " & " + (data.groomName || "V")[0], cx, nextY + 78);
        ctx.restore();
        nextY += 186;
      }

      ctx.fillStyle = ink; ctx.globalAlpha = 0.88; ctx.font = "600 21px " + sansFont;
      nextY = drawWrappedText(ctx, data.hostLine.toUpperCase(), cx, nextY, 800, 30) + 18;
      ctx.globalAlpha = 1; ctx.fillStyle = accentCol; ctx.font = "italic 32px " + serifFont;
      ctx.fillText(data.inviteLine, cx, nextY); nextY += 76;

      var nameSize = theme.font === "script" ? 94 : 72;
      ctx.fillStyle = titleCol; ctx.font = "700 " + nameSize + "px " + displayFont;
      ctx.fillText(data.brideName, cx, nextY); nextY += 62;
      ctx.fillStyle = theme.accent; ctx.font = "italic 50px " + serifFont;
      ctx.fillText("&", cx, nextY); nextY += 62;
      ctx.fillStyle = titleCol; ctx.font = "700 " + nameSize + "px " + displayFont;
      ctx.fillText(data.groomName, cx, nextY);

      var ribY = H - 330;
      ctx.strokeStyle = theme.accent; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(210, ribY - 44); ctx.lineTo(W - 210, ribY - 44); ctx.moveTo(210, ribY + 50); ctx.lineTo(W - 210, ribY + 50); ctx.stroke();
      ctx.fillStyle = titleCol; ctx.font = "700 32px " + displayFont; ctx.fillText(data.weddingDate, cx, ribY - 6);
      ctx.fillStyle = ink; ctx.font = "600 21px " + sansFont; ctx.fillText(data.weddingTime.toUpperCase(), cx, ribY + 26);
      ctx.fillStyle = titleCol; ctx.font = "700 30px " + serifFont; ctx.fillText(data.venueName, cx, H - 210);
      ctx.fillStyle = ink; ctx.globalAlpha = 0.85; ctx.font = "500 21px " + sansFont;
      drawWrappedText(ctx, data.venueAddress, cx, H - 170, 780, 28); ctx.globalAlpha = 1;
    } else if (pageIdx === 1) {
      ctx.fillStyle = accentCol; ctx.font = "700 22px " + sansFont; ctx.fillText("CELEBRATION SCHEDULE", cx, 185);
      ctx.fillStyle = titleCol; ctx.font = "700 56px " + displayFont; ctx.fillText("Wedding Festivities", cx, 248);
      ctx.fillStyle = ink; ctx.globalAlpha = 0.8; ctx.font = "600 24px " + sansFont; ctx.fillText(data.brideName + " & " + data.groomName, cx, 302); ctx.globalAlpha = 1;
      var cardFill = isDark ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.88)";
      var cardStroke = isDark ? "rgba(255,255,255,0.22)" : "rgba(197,155,67,0.45)";
      var y = 372;
      data.events.slice(0, 4).forEach(function (ev) {
        var x = 140, w = W - 280, h = 216;
        ctx.save(); drawRoundRect(ctx, x, y, w, h, 18); ctx.fillStyle = cardFill; ctx.fill(); ctx.strokeStyle = cardStroke; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = theme.accent; ctx.fillRect(x, y + 14, 10, h - 28);
        ctx.textAlign = "left"; ctx.fillStyle = titleCol; ctx.font = "700 36px " + serifFont; ctx.fillText(ev.name, x + 36, y + 54);
        ctx.textAlign = "right"; ctx.fillStyle = accentCol; ctx.font = "700 22px " + sansFont; ctx.fillText(ev.date + "  •  " + ev.time, x + w - 32, y + 54);
        ctx.textAlign = "left"; ctx.fillStyle = ink; ctx.globalAlpha = 0.88; ctx.font = "500 24px " + sansFont; ctx.fillText(ev.venue, x + 36, y + 114);
        if (ev.attire) { ctx.fillStyle = accentCol; ctx.font = "italic 24px " + serifFont; ctx.fillText("Dress Code: " + ev.attire, x + 36, y + 164); }
        ctx.restore();
        y += 248;
      });
      ctx.fillStyle = accentCol; ctx.font = "700 24px " + sansFont; ctx.fillText("DRESS CODE", cx, H - 205);
      ctx.fillStyle = ink; ctx.font = "500 24px " + sansFont; ctx.fillText(data.dressCode, cx, H - 165);
    } else {
      ctx.fillStyle = accentCol; ctx.font = "700 22px " + sansFont; ctx.fillText("WITH LOVE & WARMTH", cx, 185);
      ctx.fillStyle = titleCol; ctx.font = "700 52px " + displayFont; ctx.fillText(data.rsvpTitle, cx, 250);
      var blocks = [
        { title: data.brideName + " " + data.brideSurname, lines: [data.brideParents] },
        { title: data.groomName + " " + data.groomSurname, lines: [data.groomParents] },
        { title: "Venue & Contact", lines: [data.venueName, data.venueAddress, data.rsvpPhone] }
      ];
      var cFill = isDark ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.88)";
      var cStroke = isDark ? "rgba(255,255,255,0.22)" : "rgba(197,155,67,0.45)";
      var by = 360;
      blocks.forEach(function (b, idx) {
        var h = idx === 2 ? 285 : 206, x = 150, w = W - 300;
        ctx.save(); drawRoundRect(ctx, x, by, w, h, 22); ctx.fillStyle = cFill; ctx.fill(); ctx.strokeStyle = cStroke; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = accentCol; ctx.font = "700 36px " + serifFont; ctx.fillText(b.title, cx, by + 60);
        ctx.fillStyle = ink; ctx.font = "500 23px " + sansFont;
        var ly = by + 116;
        b.lines.forEach(function (ln) { ly = drawWrappedText(ctx, ln, cx, ly, w - 80, 32) + 12; });
        ctx.restore();
        by += h + 40;
      });
      ctx.fillStyle = ink; ctx.globalAlpha = 0.88; ctx.font = "500 23px " + sansFont;
      drawWrappedText(ctx, data.rsvpNote, cx, H - 275, 820, 32); ctx.globalAlpha = 1;
      drawRoundRect(ctx, cx - 210, H - 202, 420, 66, 33);
      ctx.strokeStyle = theme.accent; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = titleCol; ctx.font = "700 26px " + sansFont; ctx.fillText(data.hashtag, cx, H - 169);
    }

    ctx.fillStyle = ink; ctx.globalAlpha = 0.5; ctx.font = "600 18px " + sansFont;
    ctx.fillText(["PAGE 01 • INVITATION", "PAGE 02 • ITINERARY", "PAGE 03 • RSVP"][pageIdx], cx, H - 78);
    ctx.globalAlpha = 1;
    return canvas;
  }

  function dataUrlToBytes(url) {
    var b64 = url.split(",")[1];
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function buildMultiPagePdfBlob(jpegs) {
    var enc = new TextEncoder();
    var chunks = [], offsets = [0], totalLen = 0;
    function pushStr(s) { var b = enc.encode(s); chunks.push(b); totalLen += b.length; }
    function pushBytes(u8) { chunks.push(u8); totalLen += u8.length; }
    function startObj(num) { offsets.push(totalLen); pushStr(num + " 0 obj\n"); }

    pushStr("%PDF-1.4\n");
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
    var n = jpegs.length;
    var kids = jpegs.map(function (_, i) { return (3 + i * 3) + " 0 R"; }).join(" ");
    startObj(1); pushStr("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    startObj(2); pushStr("<< /Type /Pages /Kids [" + kids + "] /Count " + n + " >>\nendobj\n");

    var pw = "419.53", ph = "595.28";
    jpegs.forEach(function (item, i) {
      var pObj = 3 + i * 3, cObj = 4 + i * 3, imObj = 5 + i * 3;
      startObj(pObj);
      pushStr("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pw + " " + ph + "] /Resources << /XObject << /Im0 " + imObj + " 0 R >> >> /Contents " + cObj + " 0 R >>\nendobj\n");
      var content = "q\n" + pw + " 0 0 " + ph + " 0 0 cm\n/Im0 Do\nQ\n";
      startObj(cObj); pushStr("<< /Length " + content.length + " >>\nstream\n" + content + "endstream\nendobj\n");
      startObj(imObj);
      pushStr("<< /Type /XObject /Subtype /Image /Width " + item.width + " /Height " + item.height + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + item.bytes.length + " >>\nstream\n");
      pushBytes(item.bytes); pushStr("\nendstream\nendobj\n");
    });

    var xrefPos = totalLen, totalObjs = 2 + n * 3 + 1;
    pushStr("xref\n0 " + totalObjs + "\n0000000000 65535 f \n");
    for (var i = 1; i < offsets.length; i++) pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
    pushStr("trailer\n<< /Size " + totalObjs + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF");
    return new Blob(chunks, { type: "application/pdf" });
  }

  function triggerDownload(blobOrUrl, filename) {
    var a = document.createElement("a");
    var url = blobOrUrl instanceof Blob ? URL.createObjectURL(blobOrUrl) : blobOrUrl;
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    if (blobOrUrl instanceof Blob) setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  async function downloadPdf(theme, data) {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    var imgObj = await loadImageAsync(data.photoDataUrl);
    var jpegs = [0, 1, 2].map(function (idx) {
      var cv = renderPageCanvas(idx, theme, data, imgObj);
      return { width: cv.width, height: cv.height, bytes: dataUrlToBytes(cv.toDataURL("image/jpeg", 0.92)) };
    });
    var blob = buildMultiPagePdfBlob(jpegs);
    var fname = (data.brideName + "-Weds-" + data.groomName + "-" + theme.slug + ".pdf").replace(/[^a-zA-Z0-9._-]/g, "-");
    triggerDownload(blob, fname);
  }

  async function downloadPng(theme, data) {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    var imgObj = await loadImageAsync(data.photoDataUrl);
    var cv = renderPageCanvas(0, theme, data, imgObj);
    var fname = (data.brideName + "-Weds-" + data.groomName + "-Cover-" + theme.slug + ".png").replace(/[^a-zA-Z0-9._-]/g, "-");
    triggerDownload(cv.toDataURL("image/png"), fname);
  }

  return {
    buildFrameSvg: buildFrameSvg,
    renderHtmlPages: renderHtmlPages,
    drawCanvasFrame: drawCanvasFrame,
    drawCanvasMandala: drawCanvasMandala,
    drawWrappedText: drawWrappedText,
    drawRoundRect: drawRoundRect,
    getCanvasFont: getCanvasFont,
    loadImageAsync: loadImageAsync,
    triggerDownload: triggerDownload,
    downloadPdf: downloadPdf,
    downloadPng: downloadPng
  };
})();
