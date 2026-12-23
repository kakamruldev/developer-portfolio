import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function Hero({ name, role, tagline, summary }) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-panel">
          <div className="hero-code hero-code-left" aria-hidden="true">
            <code>{`const developer = {
  name: "Kamrul",
  role: "Engineer",
  focus: [
    "Flutter",
    "React",
    "Node.js",
    "TypeScript",
  ],
  tools: [
    "Git",
    "PostgreSQL",
  ],
  build(idea) {
    const plan = design(idea);
    const app = develop(plan);
    const tests = app.test();
    if (!tests.passed) {
      return app.fix(tests);
    }
    return app
      .improve()
      .ship();
  },
};

const projects = [];
ideas.forEach((idea) => {
  projects.push(
    developer.build(idea)
  );
});

function shipProject(project) {
  const review = inspect(project);
  if (review.ready) {
    return deploy(project);
  }
  return revise(project);
}

export default developer;`}</code>
          </div>
          <div className="hero-code hero-code-right" aria-hidden="true">
            <code>{`function createApp(idea) {
  const plan = design(idea);
  const app = develop(plan);
  const tests = app.runTests();
  const result = app.measure();

  if (!tests.passed) {
    return app.fix(tests);
  }

  if (result.isUseful) {
    return app.ship({
      quality: "high",
      users: true,
      secure: true,
    });
  }

  return app.improve();
}

async function learn(skill) {
  await study(skill);
  await practice(skill);
  return learn(nextSkill);
}

while (learning) {
  build();
  improve();
}

app.on("ready", () => {
  launch("portfolio");
});

const workflow = [
  "design",
  "develop",
  "test",
  "ship",
];

workflow.forEach((step) => {
  trackProgress(step);
});`}</code>
          </div>
          <div className="hero-content">
            <img
              className="hero-avatar"
              src={`${import.meta.env.BASE_URL}images/kamrul-hasan-emo.png`}
              alt={name}
            />
            <span className="hero-badge">
              <span className="availability-dot" aria-hidden="true" />
              Available for opportunities · {role}
            </span>
            <h1 className="hero-title">
              Building thoughtful
              <br />
              <span>digital experiences.</span>
            </h1>
            <p className="hero-subtitle">{tagline}</p>
            <p className="hero-summary">{summary}</p>
            <div className="hero-actions">
              <a href="#services" className="btn btn-primary">
                Explore my work
                <ArrowUpRight size={17} />
              </a>
              <a href="#about" className="btn btn-outline">
                A little about me
                <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <div className="hero-caption">
            <span>{name}</span>
            <span>Software engineer · Bangladesh</span>
          </div>
        </div>
        <div className="stack-strip" aria-label="Technology stack">
          <span>Working with</span>
          <span>Flutter</span>
          <span>React</span>
          <span>Node.js</span>
          <span>TypeScript</span>
          <span>PostgreSQL</span>
        </div>
      </div>
    </section>
  );
}
