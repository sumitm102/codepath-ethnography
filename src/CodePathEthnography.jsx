import React from "react";
import "./CodePath.css";

const CodePathEthnography = () => {
  return (
    <div className="ethnography-site">
      {/* Header: Setting the Stage */}
      <header className="hero-section">
        <h1>CodePath WEB102: A Digital Learning Ecosystem</h1>
        <p className="subtitle">
          An Ethnography of Community, Chaos, and Creative Adaptation
        </p>
      </header>

      {/* Section 1: The Initial Immersion */}
      <section className="scene-one">
        <h2>Mid-September: Entering the Space</h2>

        <div className="grid-container">
          <div className="grid-visual">
            <div className="video-tile-grid">
              {[...Array(100)].map((_, i) => (
                <div key={i} className="tiny-tile" />
              ))}
            </div>
          </div>

          <div className="narration">
            <p>
              The moment I joined, my screen filled with{" "}
              <strong>a mosaic of tiny webcams</strong> with some flickering,
              some perfectly lit, and some completely dark. No one spoke yet,
              but the space was already alive with movement.
            </p>

            <p className="narration-question">
              How does a community form when the “classroom” exists only as
              pixels and quick exchanges?
            </p>

            <p className="narration-answer">
              What looked like chaos was soon revealed to be{" "}
              <strong>a carefully choreographed ecosystem</strong> which is a
              world held together by norms, roles, and the shared urgency of
              wanting to learn and belong.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Multi-Tiered Communication */}
      <section className="scene-two">
        <h2>The Multi-Layered Dialogue</h2>

        <div className="dialogue-panel instructor-layer">
          <div className="character instructor">Instructor (Orchestrator)</div>
          <p>
            “Okay everyone, watch my screen closely. I'm switching from the
            slides to the code editor now.”
          </p>
          <p className="narration-note">
            <strong>The Lecture Layer:</strong> The instructor directs the
            rhythm, jumping between concepts and live coding with the speed of
            someone juggling two realities at once.
          </p>
        </div>

        <div className="dialogue-panel chat-layer">
          <div className="character student-a">Student_1 (Fast-Typer)</div>
          <p>
            “Can someone drop the link to the IDE?”{" "}
            <span className="chat-speed-note">
              — The chat scrolls like a digital heartbeat, faster than anyone
              can fully track.
            </span>
          </p>

          <div className="character student-b">Student_2 (Debugger)</div>
          <p>“I'm getting ‘module not found’ again. Anyone know why?”</p>

          <div className="character ta">TA (Silent Backbone)</div>
          <p>
            “Try using the Q&A tab for tech issues. @Student_2 run
            <code> npm install lucide-react</code>!”
          </p>

          <p className="narration-note">
            <strong>The Chat Layer:</strong> Quick, informal, and relentless.
            Here, students co-construct knowledge in real time, turning
            frustration into collaborative problem-solving.
          </p>
        </div>

        <p className="narration-summary">
          Each layer overlaps and competes for attention. Yet somehow, these
          voices weave together into a coherent learning environment, blending
          industry efficiency with student vulnerability.
        </p>
      </section>

      {/* Section 3: Breakout Rooms */}
      <section className="scene-three">
        <h2>Inside the Breakout Room</h2>

        <div className="breakout-box">
          <div className="dialogue-panel breakout-role">
            <div className="character coder">The Coder (De-facto Leader)</div>
            <p>
              “I’ll share my screen, let’s assign roles. Anyone want to be the
              Note-Taker?”
            </p>
          </div>

          <div className="dialogue-panel breakout-role silent">
            <div className="character silent-student">The Quiet One</div>
            <p className="narration-note">
              <em>
                The silence isn't awkward but expectant. Some hesitate from
                anxiety, others observe closely until they’re ready to jump in.
              </em>
            </p>
          </div>

          <p className="narration-note">
            <strong>Roles and Rituals:</strong> Leadership emerges organically.
            Students switch between humility and confidence quickly, reflecting
            a shared desire to not only complete the task but also uphold group
            equity.
          </p>
        </div>
      </section>

      {/* Section 4: Beyond the Glitches */}
      <section className="scene-four">
        <h2>Beyond the Glitches</h2>

        <p>
          The digital space amplifies everything:{" "}
          <strong>lag becomes a barrier</strong>, notifications become
          distractions, and multitasking becomes a survival skill.
        </p>

        <blockquote className="reflection-quote">
          The quirks of the platform such as silent mics, frozen screens, rapid
          chats create new ways of interacting, new rhythms of learning, and new
          forms of community.
        </blockquote>

        <p className="conclusion">
          What emerges is more than technical knowledge. Students learn how to
          navigate pressure, negotiate roles, and support strangers which are
          skills essential in modern workplaces and digital worlds.
        </p>
      </section>

      {/* Vibe Check */}
      <section className="scene-five">
        <h2>The Vibe Check</h2>

        <div className="vibe-container">
          <p className="vibe-detail">
            Hoodies, gaming chairs, LED lights, and background noise. Students
            bring their full selves to class.
          </p>

          <p className="vibe-detail">
            Yet beneath the casual aesthetic lies ambition. Most students join
            CodePath because they’re hungry for opportunity and community.
          </p>

          <div className="dialogue-panel workplace-mirror">
            <div className="character instructor-mirror">
              Instructor (Connecting Theory to Practice)
            </div>
            <p>
              Coding is collaborative. This back-and-forth mirrors what real
              teams do like meetings, debugging, and quick pivots.
            </p>
          </div>

          <p className="narration-note">
            The course’s rhythm mirrors tech workplaces: fast, unpredictable,
            and deeply collaborative.
          </p>
        </div>
      </section>

      {/* Tensions */}
      <section className="scene-six">
        <h2>Balancing Chaos and Order</h2>

        <div className="tension-container">
          <div className="tension-point">
            <span className="tension-label">The Glitch</span>
            <p>
              Video freezes, audio lags, screens stop sharing. But rather than
              obstacles, these glitches become part of the shared classroom
              ecology.
            </p>
          </div>

          <div className="tension-point">
            <span className="tension-label">Cognitive Overload</span>
            <p>
              Students juggle tabs, chats, and code editors while trying to
              understand new concepts. The mental load is real and visible.
            </p>
          </div>

          <div className="tension-point">
            <span className="tension-label">Breakdowns</span>
            <p>
              Sometimes instructor and TA communication misaligns. Sometimes
              breakout rooms fracture. These moments expose the fragile
              infrastructure supporting large-scale virtual learning.
            </p>
          </div>
        </div>

        <p className="narration-summary">
          Each tension reveals how much effort it takes to maintain a functional
          virtual classroom and how students adapt, improvise, and persist.
        </p>
      </section>

      {/* Final Reflection */}
      <section className="scene-four">
        <h2>The Final Reflection</h2>

        <blockquote className="reflection-quote">
          Community forms not despite the digital format, but through it every
          glitch, every chat message, every shared bug becomes part of the
          story.
        </blockquote>

        <p className="conclusion">
          For many students, CodePath is more than a course. It’s a gateway.
          They are learning to code, but also learning how to communicate,
          coordinate, and thrive in the digitally networked workplaces of the
          future.
        </p>
      </section>

      <footer>
        <p>Ethnography by Sumit Mandal</p>
      </footer>
    </div>
  );
};

export default CodePathEthnography;
