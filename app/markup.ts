// Page markup for the gender reveal invite. Edit names, dates, programme and menu here.
export const markup = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <symbol id="i-cal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></symbol>
    <symbol id="i-shirt" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3c-.5 2-2 3-4 3s-3.5-1-4-3z"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></symbol>
    <symbol id="i-mic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></symbol>
    <symbol id="i-stop" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></symbol>
    <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></symbol>
    <symbol id="i-send" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 17-3-7z"/></symbol>
    <symbol id="i-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/></symbol>
    <symbol id="i-scale" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 8h16l-2 12H6z"/><path d="M9 4h6v4H9zM12 12v3l2 1"/></symbol>
    <symbol id="i-star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></symbol>
    <symbol id="i-pen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></symbol>
  </defs>
</svg>

<div id="paper" aria-hidden="true"></div>
<div id="wash" aria-hidden="true"></div>
<div id="sky" aria-hidden="true"></div>
<canvas id="fx" aria-hidden="true"></canvas>

<!-- ============ INTRO ============ -->
<div id="intro">
  <img class="fl tl" src="/img/flowers.webp" alt="">
  <img class="fl br" src="/img/flowers.webp" alt="">
  <p class="i-tag">Tolu &amp; Seyi invite you</p>
  <h1 class="i-title">Boy <span class="or">or</span> <em>Girl?</em></h1>
  <p class="i-sub">A little secret is waiting inside.</p>
  <div class="bundle" id="bundle" aria-hidden="true">
    <div class="bals">
      <img class="bal" src="/img/b-sage.webp" alt="">
      <img class="bal" src="/img/b-ivory.webp" alt="">
      <img class="bal" src="/img/b-gold.webp" alt="">
      <img class="bal" src="/img/b-tan.webp" alt="">
    </div>
    <span class="halo"></span>
    <img class="gbox" src="/img/box.webp" alt="">
  </div>
  <div class="shadow" id="shadow"></div>
  <div class="holdwrap" id="hold" role="button" tabindex="0" aria-label="Press and hold to open the invitation">
    <span class="holdbtn">
      <svg class="ring" viewBox="0 0 68 68"><circle class="track" cx="34" cy="34" r="32"/><circle class="prog" id="prog" cx="34" cy="34" r="32"/></svg>
      <svg class="hand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5a1.5 1.5 0 0 1 3 0v5m0-1V4a1.5 1.5 0 0 1 3 0v6m0-3a1.5 1.5 0 0 1 3 0v6c0 4-2.5 7-6.5 7S6 18 4.5 15.5L3 13a1.5 1.5 0 0 1 2.4-1.8L9 14"/></svg>
    </span>
    <span class="holdtxt"><b id="holdB">Press &amp; hold</b><span id="holdS">to let the gift float open</span></span>
  </div>
</div>

<main id="main">

  <!-- HERO -->
  <section id="hero">
    <div class="h-photo">
      <img src="/img/hero.jpg" alt="Tolu and Seyi">
      <div class="h-over">
        <p class="h-kicker">Mum &amp; Dad to be</p>
        <p class="h-names">Tolu <span>&amp;</span> Seyi</p>
        <p class="h-date">16 · 01 · 2027</p>
        <a class="h-btn" href="#story">View invitation <svg><use href="#i-down"/></svg></a>
      </div>
    </div>
    <h1 class="h-title"><span>Boy</span> <span class="or">or</span> <span><em>Girl?</em></span></h1>
    <p class="h-sub">Join us as we find out who is joining our little family.</p>
    <div class="pills">
      <span class="pill"><svg><use href="#i-cal"/></svg>Sat, 16 Jan 2027</span>
      <span class="pill"><svg><use href="#i-clock"/></svg>2:00 PM</span>
      <span class="pill"><svg><use href="#i-pin"/></svg>Lekki, Lagos</span>
    </div>
  </section>

  <!-- OUR STORY -->
  <section id="story">
    <p class="eyebrow rv">Our story</p>
    <h2 class="rv">Two became <em>three</em></h2>
    <div class="story">
      <div class="s-photo rv"><img src="/img/story.jpg" alt="Tolu and Seyi"></div>
      <blockquote class="s-quote card rv">
        <p>"We prayed for you long before we knew your name. Now we're counting the days until we hold you."</p>
        <cite>Tolu &amp; Seyi</cite>
      </blockquote>
    </div>
  </section>

  <!-- DETAILS -->
  <section id="details">
    <p class="eyebrow rv">The party</p>
    <h2 class="rv">Save the <em>date</em></h2>
    <p class="lead rv">Cake, games, and one very big balloon. Come hungry, come curious.</p>
    <div class="count rv">
      <div><b id="cd-d">00</b><small>Days</small></div>
      <div><b id="cd-h">00</b><small>Hours</small></div>
      <div><b id="cd-m">00</b><small>Mins</small></div>
      <div><b id="cd-s">00</b><small>Secs</small></div>
    </div>
    <div class="card rows rv">
      <div class="row"><span class="ico"><svg><use href="#i-cal"/></svg></span><div><small>When</small><b>Saturday, 16 January 2027</b><p>2:00 PM – 6:00 PM</p></div></div>
      <div class="row"><span class="ico"><svg><use href="#i-pin"/></svg></span><div><small>Where</small><b>The Garden Loft</b><p>14 Admiralty Way, Lekki Phase 1, Lagos</p></div></div>
      <div class="row"><span class="ico"><svg><use href="#i-shirt"/></svg></span><div><small>Dress code</small><b>Wear your guess</b><p>Pink for Team Girl, blue for Team Boy. Can't decide? Wear cream.</p><div class="chips"><i style="background:#d7a2ad"></i><i style="background:#93afc8"></i><i style="background:#efe6d8"></i><i style="background:#b38f55"></i></div></div></div>
    </div>
    <div class="btns rv">
      <a class="btn" id="calBtn" target="_blank" rel="noopener"><svg><use href="#i-cal"/></svg>Save the date</a>
      <a class="btn ghost" href="https://maps.google.com/?q=Admiralty+Way+Lekki+Phase+1+Lagos" target="_blank" rel="noopener"><svg><use href="#i-pin"/></svg>Directions</a>
    </div>
  </section>

  <!-- ORDER OF THE DAY -->
  <section id="programme">
    <p class="eyebrow rv">The afternoon</p>
    <h2 class="rv">Order of the <em>day</em></h2>
    <p class="lead rv">Here's how the afternoon will go. The big moment is at 3:45.</p>
    <div class="card tline rv" id="tl">
      <span class="line" id="tlLine"></span>
      <div class="step"><time>2:00<small>PM</small></time><span class="dot"></span><div><b>Arrival &amp; welcome drinks</b><p>Find your seat, grab a Chapman</p></div></div>
      <div class="step"><time>2:30<small>PM</small></time><span class="dot"></span><div><b>Games &amp; fun</b><p>Guess the bump, baby trivia, old wives' tales</p></div></div>
      <div class="step"><time>3:15<small>PM</small></time><span class="dot"></span><div><b>Prayers &amp; words of love</b><p>Blessings from both families</p></div></div>
      <div class="step star"><time>3:45<small>PM</small></time><span class="dot"></span><div><b>The big reveal</b><p>Countdown, smoke and the balloon pop</p></div></div>
      <div class="step"><time>4:00<small>PM</small></time><span class="dot"></span><div><b>Lunch is served</b><p>See the menu below</p></div></div>
      <div class="step"><time>4:45<small>PM</small></time><span class="dot"></span><div><b>Cake &amp; photos</b><p>Cutting the reveal cake, photo booth</p></div></div>
      <div class="step"><time>5:30<small>PM</small></time><span class="dot"></span><div><b>Thank you &amp; goodbyes</b><p>Take home a little sweet treat</p></div></div>
    </div>
  </section>

  <!-- MENU -->
  <section id="menu">
    <p class="eyebrow rv">To eat &amp; drink</p>
    <h2 class="rv">On the <em>menu</em></h2>
    <div class="card menu rv">
      <img class="mfl l" src="/img/flowers.webp" alt=""><img class="mfl r" src="/img/flowers.webp" alt="">
      <p class="mtitle">Menu</p>
      <p class="msub">Saturday · 16 January</p>
      <div class="course"><h4>Small chops</h4><ul>
        <li>Puff-puff &amp; samosa</li><li>Spring rolls<small>with sweet chilli dip</small></li><li>Peppered gizzard &amp; chicken skewers</li></ul></div>
      <div class="course"><h4>Mains</h4><ul>
        <li>Party jollof rice</li><li>Ofada rice<small>with ayamase sauce</small></li><li>Grilled chicken or peppered fish</li></ul></div>
      <div class="course"><h4>Sides</h4><ul>
        <li>Fried plantain</li><li>Moi moi</li><li>Coleslaw</li></ul></div>
      <div class="course"><h4>Something sweet</h4><ul>
        <li>The reveal cake</li><li>Pink &amp; blue cupcakes</li><li>Ice cream</li></ul></div>
      <div class="course"><h4>To drink</h4><ul>
        <li>Chapman &amp; zobo</li><li>Fresh fruit mocktails</li><li>Soft drinks &amp; water</li></ul></div>
      <p class="mnote">Any allergies? Let the hosts know before the day.</p>
    </div>
  </section>

  <!-- RSVP -->
  <section id="rsvp">
    <p class="eyebrow rv">Kindly respond</p>
    <h2 class="rv">Will you <em>be there?</em></h2>
    <p class="lead rv">Please let us know by Saturday, 9 January.</p>
    <div class="card rsvp rv" id="rForm">
      <div class="r-photo"><img src="/img/bump.jpg" alt=""></div>
      <input class="field" id="rName" placeholder="Your full name" autocomplete="name" aria-label="Your full name">
      <div class="r-count"><span>Number of guests</span><div><button type="button" data-d="-1" aria-label="Fewer guests">−</button><b id="rCount">1</b><button type="button" data-d="1" aria-label="More guests">+</button></div></div>
      <div class="r-btns">
        <button class="btn" id="rYes"><svg><use href="#i-check"/></svg>Yes, I'll be there</button>
        <button class="btn ghost" id="rNo">Sorry, I can't make it</button>
      </div>
    </div>
    <div class="card r-done" id="rDone" hidden>
      <span class="r-tick"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></span>
      <b id="rTitle"></b>
      <p id="rMsg"></p>
      <button class="r-edit" id="rEdit">Change my answer</button>
    </div>
  </section>

  <!-- GUESS -->
  <section id="guess">
    <p class="eyebrow rv">Step one</p>
    <h2 class="rv">What's your <em>guess?</em></h2>
    <p class="lead rv">Write your name and pick a team. Your vote unlocks the big reveal.</p>
    <input class="field rv" id="gName" placeholder="Your name" autocomplete="name" aria-label="Your name" style="margin-top:22px">
    <div class="teams rv">
      <button class="team boy" data-team="boy" aria-pressed="false">
        <span class="chk"><svg><use href="#i-check"/></svg></span>
        <img src="/img/boys.webp" alt="">
        <b>Team Boy</b><span id="nBoy">14 votes</span>
      </button>
      <button class="team girl" data-team="girl" aria-pressed="false">
        <span class="chk"><svg><use href="#i-check"/></svg></span>
        <img src="/img/girls.webp" alt="">
        <b>Team Girl</b><span id="nGirl">17 votes</span>
      </button>
    </div>
    <div class="meter rv">
      <div class="bar"><i id="barB"></i><i id="barG"></i></div>
      <div class="mlab"><span id="pB">BOY 45%</span><span id="pG">55% GIRL</span></div>
    </div>
    <p class="voted" id="voted"></p>
  </section>

  <!-- REVEAL -->
  <section id="reveal">
    <p class="eyebrow rv">Step two</p>
    <h2 class="rv">Pop the <em>balloon</em></h2>
    <p class="lead rv">Tap it three times to find out, and see which colour gifts to bring.</p>
    <div class="stage rv" id="stage">
      <div class="lock" id="lock">
        <span class="ico"><svg><use href="#i-lock"/></svg></span>
        <p>Cast your vote first to unlock the reveal.</p>
        <a class="btn ghost" href="#guess" style="min-height:46px;padding:0 20px">Go to voting</a>
      </div>
      <div class="big" id="big" role="button" tabindex="0" aria-label="Pop the balloon">
        <img src="/img/black.webp" alt="Black reveal balloon">
        <span class="q">?</span>
      </div>
      <div class="taps" id="taps"><p>tap, tap… pop!</p><div class="dots"><i></i><i></i><i></i></div></div>
      <div class="result" id="result">
        <img class="rimg" id="rImg" src="" alt="">
        <small>Tolu &amp; Seyi are having a</small>
        <h3 id="rWord"></h3>
        <p id="rLine"></p>
        <span class="verdict" id="verdict" hidden></span>
      </div>
    </div>
  </section>

  <!-- GIFTS -->
  <section id="gifts">
    <p class="eyebrow rv">Step three</p>
    <h2 class="rv">Gifts for <em>baby</em></h2>
    <p class="lead rv" id="palLead">Shopping before the reveal? Soft neutrals are always a safe choice.</p>
    <div class="palette rv" id="palette"><i style="background:#fbf8f1"></i><i style="background:#ece3d3"></i><i style="background:#b9c4ad"></i><i style="background:#d8c3a0"></i></div>
    <p class="palnote rv" id="palNote">Cream · Oat · Sage · Sand</p>
    <div class="gtabs rv" id="gtabs">
      <button class="gtab on" data-cat="all">All gifts</button>
      <button class="gtab" data-cat="essentials">Essentials</button>
      <button class="gtab" data-cat="clothes">Clothing</button>
      <button class="gtab" data-cat="play">Play</button>
    </div>
    <div class="gifts" id="giftList"></div>
    <div class="card cash rv">
      <span class="ico"><svg><use href="#i-heart"/></svg></span>
      <b>Prefer to send a gift?</b>
      <p>Baby fund · Tolu Adebayo · Sample Bank</p>
      <p class="acct">0123 456 789</p>
      <button class="copy" id="copyAcct"><svg><use href="#i-copy"/></svg>Copy number</button>
    </div>
  </section>

  <!-- MESSAGES -->
  <section id="messages">
    <p class="eyebrow rv">Step four</p>
    <h2 class="rv">Words for <em>baby</em></h2>
    <p class="lead rv">A wish, a prayer, some advice. Or record a voice note for baby to hear one day.</p>
    <div class="card rv" style="margin-top:22px">
      <input class="field" id="mName" placeholder="Your name" style="margin-top:0" aria-label="Your name">
      <textarea class="field" id="mText" placeholder="Dear little one…" aria-label="Your message"></textarea>
      <div class="rec">
        <button class="recbtn" id="recBtn" aria-label="Record a voice note"><svg><use href="#i-mic"/></svg></button>
        <div class="rectxt" id="recTxt"><b>Add a voice note</b><br>Tap the mic to record, up to 60 seconds.</div>
      </div>
      <button class="btn send" id="sendMsg"><svg><use href="#i-send"/></svg>Send with love</button>
    </div>
    <div class="wallhead rv"><b>Love notes</b><span>Swipe to read</span></div>
    <div class="wall" id="wall"></div>
  </section>

  <!-- FUN -->
  <section id="fun">
    <p class="eyebrow rv">Just for fun</p>
    <h2 class="rv">Baby <em>predictions</em></h2>
    <div class="fun">
      <div class="card bearcard rv"><img src="/img/bear.webp" alt=""><div><b>Play along</b><p>The closest guesses win a little prize on the day.</p></div></div>
      <div class="card poll rv" data-poll="looks">
        <div class="funh"><span class="ico"><svg><use href="#i-heart"/></svg></span><b>Who will baby look like?</b></div>
        <div class="opts"><button class="opt" data-k="Mum"><i></i><span>Mum</span><em></em></button><button class="opt" data-k="Dad"><i></i><span>Dad</span><em></em></button></div>
      </div>
      <div class="card poll rv" data-poll="hair">
        <div class="funh"><span class="ico"><svg><use href="#i-star"/></svg></span><b>Baby will be born with…</b></div>
        <div class="opts"><button class="opt" data-k="Full hair"><i></i><span>Full hair</span><em></em></button><button class="opt" data-k="No hair"><i></i><span>No hair</span><em></em></button></div>
      </div>
      <div class="card rv">
        <div class="funh"><span class="ico"><svg><use href="#i-scale"/></svg></span><b>Guess the birth weight</b></div>
        <input type="range" class="range" id="wt" min="2" max="5" step="0.1" value="3.4" aria-label="Birth weight guess">
        <div class="rangev"><b id="wtv">3.4 kg</b><span>Slide to guess</span></div>
      </div>
      <div class="card rv">
        <div class="funh"><span class="ico"><svg><use href="#i-pen"/></svg></span><b>Suggest a name</b></div>
        <div class="inline"><input class="field" id="nm" placeholder="e.g. Ife, Tobi…" aria-label="Name suggestion"><button class="btn" id="addNm" aria-label="Add name"><svg><use href="#i-plus"/></svg></button></div>
        <div class="names" id="names"><span>Ayomide</span><span>Tobiloba</span><span>Amara</span><span>Toluwani</span></div>
      </div>
    </div>
  </section>

  <footer>
    <img class="fl3 l" src="/img/flowers.webp" alt=""><img class="fl3 r" src="/img/flowers.webp" alt="">
    <p class="hand">See you there</p>
    <p>With love, Tolu &amp; Seyi · #BabyAdebayo</p>
    <p class="brand">Made with Eventlybuilt</p>
  </footer>
</main>

<div class="toast" id="toast" role="status"></div>
`;
