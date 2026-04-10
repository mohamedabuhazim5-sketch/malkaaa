import { useEffect, useMemo, useState } from "react";
import "./App.css";

const DISPLAY_NAME = "مللك";
const SITE_PASSWORD = "201310";
const ACQUAINTANCE_DATE = "2025-08-27T00:00:00";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: DISPLAY_NAME,
      heroSub: "يا أجمل حاجة حصلتلي في الدنيا كلها ♥️",
      heroText:
        "المكان ده معمول مخصوص ليكي يا مللك... فيه كلام من قلبي، ومشاعر صادقة، وحاجات كتير نفسي توصلك بهدوء وبحب ومن غير أي مبالغة، بس عشان تعرفي مكانك عندي عامل إزاي.",
      meetTitle: "من يوم ما عرفتك ❤️",
      meetDate: "27 / 8 / 2025",
      timerTitle: "من يوم ما دخلتي قلبي ❤️",
      timerText:
        "من اليوم ده وحياتي بقى فيها إحساس مختلف... بقى فيها اسمك، وضحكتك، ووجودك، وكل التفاصيل اللي خلت قلبي متعلق بيكي بالشكل ده.",
      longMessage:
        "يا مللك... أنا مهما حاولت أوصف، مش هعرف أوصل قد إيه وجودك بيفرق معايا. إنتِ مش مجرد شخص عادي في حياتي، إنتِ راحة قلبي، والونس اللي نفسي يفضل معايا، والاسم اللي أول ما بييجي في بالي بيفرض على قلبي شعور جميل جدًا.",
      cuteText:
        "كل الكلام اللي هنا معمول ليكي إنتِ... بحب كبير، وصدق أكبر، وإحساس عمره ما كان عابر.",
      finalText:
        "وفي الآخر أحب أقولك إنك حاجة غالية جدًا عندي، وإن وجودك في حياتي كان من أجمل الحاجات اللي حصلتلي. نفسي دايمًا أشوفك مبسوطة، وأفضل قريب من قلبك، وأكون الشخص اللي يطمنك ويفرحك ويقدّر قيمتك زي ما تستحقي وأكتر ❤️",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "أول بداية",
        image: "/1.jpg",
        date: "27 / 8 / 2025",
        text: "من أول يوم عرفتك فيه، وأنا حسيت إن في حاجة مختلفة جدًا دخلت حياتي مرة واحدة.",
      },
      {
        id: 2,
        title: "ضحكتك",
        image: "/2.jpg",
        date: "أجمل تفصيلة",
        text: "ضحكتك لوحدها كفاية تغيّر يوم كامل وتخلّي كل حاجة أحلى وأخف على القلب.",
      },
      {
        id: 3,
        title: "عيونك",
        image: "/3.jpg",
        date: "نظرة ما تتنسيش",
        text: "في عيونك حكاية هدوء وجمال، وكل مرة ببص فيها بحس إن قلبي وقف عندها ومكملش.",
      },
      {
        id: 4,
        title: "وجودك",
        image: "/4.jpg",
        date: "راحة قلبي",
        text: "وجودك في حياتي فرق جدًا... خلي لكل يوم طعم، ولكل لحظة معنى، ولكل إحساس اسم واحد: مللك.",
      },
      {
        id: 5,
        title: "الونس",
        image: "/5.jpg",
        date: "أحلى إحساس",
        text: "إنتِ الونس اللي الواحد يتمناه، والراحة اللي تيجي من غير كلام، والحب اللي يبان في أبسط التفاصيل.",
      },
      {
        id: 6,
        title: "قلبي ليكي",
        image: "/6.jpg",
        date: "بكل الصدق",
        text: "كل اللي جوايا ناحيتك حقيقي جدًا... حب، تقدير، شوق، ودعوة دايمًا إنك تبقي مبسوطة وفي أحسن حال.",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أول معرفة",
        date: "البداية",
        text: "من أول مرة، كان واضح إنك مش شبه أي حد، وإنك هتفضلي مميزة جدًا جوا قلبي.",
      },
      {
        title: "أول تعلق",
        date: "بعدها بشوية",
        text: "ابتديت أحس إن وجودك مش عادي، وإنك واحدة من أجمل النعم اللي دخلت حياتي.",
      },
      {
        title: "كل يوم بيعدي",
        date: "من ساعتها",
        text: "كل يوم كان بيأكدلي إن مكانك بيكبر أكتر، وإن اسمك بقى ثابت جوا قلبي.",
      },
      {
        title: "النهارده",
        date: "دلوقتي",
        text: "ولحد النهارده، ما زال إحساسي ناحيتك صادق، جميل، ومليان تقدير وحب كبير.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "اسم اللي في قلبي", value: DISPLAY_NAME },
      { title: "تاريخ البداية", value: "27/8/2025" },
      { title: "مكانك", value: "جوه قلبي" },
      { title: "مستوى الحب", value: "∞" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "ضحكتك",
      "عيونك",
      "صوتك",
      "حنانك",
      "قلبك",
      "وجودك",
      "طيبتك",
      "تفاصيلك",
    ],
    []
  );

  const loveParagraphs = useMemo(
    () => [
      "يا مللك... في ناس بتعدي في الحياة مرور عادي، وفي ناس وجودهم بيغيّر حاجات كتير من غير ما يحسّوا، وإنتِ من الناس اللي وجودهم فارق بجد. مجرد وجودك كان بيخليني أهدى، وأحسن، ومبسوط أكتر.",
      "أنا بحب فيكي حاجات كتير قوي، بحب طريقتك، وكلامك، وملامحك، وضحكتك، وحتى التفاصيل الصغيرة اللي ممكن غيري ما ياخدش باله منها... أنا باخد بالي منها كلها، وبحبها كلها.",
      "إنتِ بالنسبة لي مش مجرد اسم جميل، إنتِ إحساس جميل. وكل مرة بفتكرك فيها، بحس إني مبتسم لوحدي، وكأني عايش لحظة حلوة حتى من غير ما تكوني قدامي.",
      "كل اللي أتمناه إنك تفضلي مبسوطة، وإن أي حاجة هنا توصلك بالشكل الصح... إن في قلب بيحبك بصدق، وبيشوفك حاجة مميزة جدًا، وغالية جدًا، وكفاية على القلب والدنيا كلها.",
    ],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date(ACQUAINTANCE_DATE);

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError(`الباسورد غلط يا ${DISPLAY_NAME} 🤍`);
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-stars" aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>

        <div className="loader-circle"></div>

        <h1>جارِ تجهيز أحلى حاجة مخصوص لـ {DISPLAY_NAME} 👑</h1>
        <p className="loader-subtitle">
          شوية كلام من القلب... معمولين ليكي بكل الحب
        </p>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>✦</span>
          <span>❀</span>
          <span>✿</span>
          <span>✨</span>
          <span>❀</span>
          <span>✦</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">👑 رسالة مخصوص عشانك</div>

          <h1>اكتبي كلمة السر يا {DISPLAY_NAME}</h1>

          <p className="password-subtext">
            المكان ده معمول عشانك إنتِ وبس...
            فيه كلام كتير حلو، وذكريات، ومشاعر صادقة،
            وكل حاجة هنا معمولة بحب كبير ليكي.
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتحي الرسالة 👑</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>✦</span>
        <span>❀</span>
        <span>✿</span>
        <span>✨</span>
        <span>❀</span>
        <span>✦</span>
        <span>✿</span>
        <span>✨</span>
      </div>

      <main className="container">
        <section className="opening-note glass">
          <span className="opening-note-badge">✨ أول ما تفتحي</span>
          <h2>أهلًا يا مللك...</h2>
          <p>
            حبيت أول حاجة تشوفيها هنا تكون هادية وجميلة، عشان تعرفي إن كل
            اللي معمول هنا معمول بحب، وإن ليكي مكانة حلوة وكبيرة جدًا في القلب.
          </p>
        </section>

        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">👑 رسالة متكتبة بكل الحب ليكي</span>

            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>

            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                كمّلي للنهاية
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من الحكاية</span>
          </div>

          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة حب</span>
          </div>

          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>صور وذكريات</span>
          </div>

          <div className="stat-card glass">
            <strong>∞</strong>
            <span>حب</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد الحب</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>أغنيتنا</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 كلام من قلبي</span>
          <h2>الكلام اللي نفسي يوصلك</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="extra-love-section">
          {loveParagraphs.map((paragraph, index) => (
            <div className="extra-love-card glass" key={index}>
              <h3>رسالة {index + 1}</h3>
              <p>{paragraph}</p>
            </div>
          ))}
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>حاجات بحبها فيكي</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بفتكرك</h3>
            <ul>
              <li>ببتسم لوحدي</li>
              <li>بحس براحة كبيرة</li>
              <li>بفتكر كل حاجة حلوة</li>
              <li>بشتاق لتفاصيلك</li>
              <li>بفتكر ضحكتك</li>
              <li>وبتأكد إنك مميزة جدًا عندي</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <div>
              <h3>Timeline الحكاية</h3>
              <p>مشوار صغير في الزمن... كبير جدًا في قلبي</p>
            </div>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>6 صور... وكل صورة وراها إحساس</h3>
              <p>ذكريات بسيطة، لكن قيمتها عندي كبيرة جدًا</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card"
                onClick={() => setSelectedCard(card)}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “أجمل الناس هما اللي وجودهم بيهدّي القلب من غير كلام كتير.”
          </div>
          <div className="quote-box">
            “وفي بعض القلوب... يكفي قربها لتصير الدنيا أهدى وأجمل ❤️”
          </div>
          <div className="quote-box">
            “ومن بين كل الوجوه... يبقى وجه واحد قادر يعمل فرق كبير جدًا.”
          </div>
          <div className="quote-box">“لقياكِ فرحة... وفي قربك راحة لا توصف ♥️”</div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <div>
              <h3>جاليري {DISPLAY_NAME}</h3>
              <p>الصور بشكل أكبر وأوضح وأجمل</p>
            </div>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedCard(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section">
          <div className="extra-love-card glass">
            <h3>بحبك</h3>
            <p>
              وبحب فيكي تفاصيل كتير جدًا، وكل يوم بكتشف إن مكانك جوايا أكبر من
              أي كلام.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>وجودك فرق</h3>
            <p>
              وجودك كان وما زال من الحاجات اللي لها أثر حلو جدًا في قلبي وحياتي.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>كلمة أخيرة</h3>
            <p>
              كل حاجة هنا معمولة عشانك إنتِ يا مللك... بكل الحب، والصدق،
              والتقدير.
            </p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <span className="small-badge">🤍 كلمة أخيرة</span>
          <h2>وفي الآخر…</h2>
          <p>{content.finalText}</p>

          <div className="final-promise">
            <p>
              يمكن الكلام ما يعبّرش عن كل اللي جوا القلب،
              لكن أكيد يوصّل حاجة مهمة جدًا...
              إنك غالية،
              ومميزة،
              وليكي مكان كبير وحقيقي جوايا.
            </p>
          </div>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={() => setSelectedCard(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>
              ×
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى مختارة</span>
              <small>{selectedCard.date || "ذكرى جميلة"}</small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}