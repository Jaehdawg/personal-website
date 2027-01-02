import Head from "next/head";
import { useState } from "react";

import styles from "../styles/affordability.module.css";

const pillars = [
  {
    id: "healthcare",
    name: "Healthcare",
    title: "Lower the cost of delivering care",
    range: "$200–$400",
    savings: 300,
    actions:
      "Pair direct primary care with comprehensive insurance. Enforce hospital price transparency, help small employers buy coverage together, and extend rural access through telehealth, remote diagnostics and nurse practitioner authority with safeguards. Evaluate site-neutral payments and Medicaid expansion or federally approved coverage alternatives separately.",
    pilot:
      "Build a regional network of local clinics with employer-sponsored memberships, centralized purchasing and privacy-protecting AI for administrative work. Use time-limited rural health funding to test the model, not to promise permanent operating support.",
    guardrail:
      "Measure access, quality, total spending and uncompensated care. Primary care memberships cannot replace comprehensive coverage, and coverage expansion has public budget implications.",
  },
  {
    id: "housing",
    name: "Housing",
    title: "Make it easier to build near jobs",
    range: "$200–$500",
    savings: 350,
    actions:
      "Allow smaller lots, accessory units, duplexes and townhomes where infrastructure can support them. Set predictable permit timelines, encourage modular construction and commercial conversions, and use targeted financing where market-rate construction will not meet household needs.",
    pilot:
      "Pelham or another willing municipality could publish preapproved designs, identify workforce housing sites near jobs and shopping, and coordinate utility and street improvements before projects are approved.",
    guardrail:
      "Track what households actually pay. Check utility, road and school capacity, and involve neighbors early rather than assuming new supply will be affordable on its own.",
  },
  {
    id: "childcare",
    name: "Childcare",
    title: "Treat care as workforce infrastructure",
    range: "$300–$600",
    savings: 450,
    actions:
      "Pool costs across employers, offer care around shift schedules, and build on public pre-K and after-school programs. Consider suitable school or municipal space, targeted tax credits and simpler licensing without weakening safety standards.",
    pilot:
      "Include a shared childcare center in an industrial recruitment package. Start with a shift and location where multiple employers can commit enough demand to support viable operations.",
    guardrail:
      "Track staffed slots, family costs, caregiver wages, reliability and worker retention. The model must work without underpaying staff or compromising child safety.",
  },
  {
    id: "transportation",
    name: "Transportation",
    title: "Make it cheaper to get to work",
    range: "$150–$350",
    savings: 250,
    actions:
      "Connect neighborhoods and employment centers with employer shuttles, regional vanpools, targeted bus routes and on-demand rural service. Shorten trips with job-adjacent housing and mixed-use development. Consider fleet electrification and charging where the operating economics support it.",
    pilot:
      "Run a commuter service for one manufacturing corridor, coordinated with actual shift schedules. Compare participation and cost per rider with the cost of driving alone.",
    guardrail:
      "At 25 miles each way, 240 workdays and an assumed $0.65 per mile, commuting costs $7,800 a year in this example. Cutting the mileage in half saves $3,900 on paper; cash savings depend on which vehicle expenses actually go away.",
  },
  {
    id: "education",
    name: "Higher education",
    title: "Give students ways to earn while learning",
    range: "$100–$300",
    savings: 200,
    actions:
      "Expand dual enrollment, paid apprenticeships, employer-funded degrees and targeted tuition-free technical programs. Make credits transfer reliably, publish program-level employment and earnings data, and test competency-based and AI-assisted instruction where it improves learning.",
    pilot:
      "Have community colleges and employers build a path from dual enrollment to a technical credential, paid apprenticeship and optional employer-funded degree. Start with sectors such as healthcare, automotive, aerospace, energy and advanced manufacturing.",
    guardrail:
      "Track completion, debt, earnings and skill attainment. These are additional choices, not replacements for universities, research or professional education.",
  },
];

const steps = [
  [
    "Establish the baseline",
    "Measure expenses by county and household type, identify barriers, and recruit willing employers, providers and cities.",
  ],
  [
    "Launch regional pilots",
    "Test shared childcare, workforce housing, primary care networks, commuter transportation and paid apprenticeships.",
  ],
  [
    "Measure results",
    "Compare household costs, labor force participation, retention, health outcomes and public spending with a baseline and, where feasible, comparable communities.",
  ],
  [
    "Expand what works",
    "Replicate pilots only where benefits, service quality and net costs hold up.",
  ],
  [
    "Make effective reforms durable",
    "Build proven approaches into the state’s economic development strategy; redesign or end pilots that miss their goals.",
  ],
];

const targets = [
  ["Essential expenses in participating households", "15–20% lower"],
  ["Workforce housing construction in pilot regions", "25% higher"],
  ["Childcare capacity in pilot regions", "30% higher"],
  ["Participating employers’ healthcare costs", "10–15% lower"],
  ["Participating workers’ commuting costs", "20% lower"],
  ["Paid apprenticeship participation", "2× baseline"],
  ["Labor force participation in pilot regions", "+3 percentage points"],
];

const sources = {
  alice: [
    "1",
    "https://unitedforalice.org/Attachments/AllReports/state-of-alice-report-alabama-2026.pdf",
    "United For ALICE · 2026 Alabama financial hardship report (2024 data)",
  ],
  rural: [
    "3",
    "https://www.alabamapublichealth.gov/ruralhealth/at-a-glance.html",
    "Alabama Department of Public Health · Rural health at a glance",
  ],
  cms: [
    "4",
    "https://www.cms.gov/files/document/rural-health-transformation-50-state-spotlights.pdf",
    "CMS · Rural Health Transformation Program, state spotlights",
  ],
  housing: [
    "5",
    "https://www.aces.edu/blog/topics/farm-management/alabama-in-focus-housing-trends/",
    "Alabama Cooperative Extension System · Alabama in Focus: Housing Trends",
  ],
  college: [
    "6",
    "https://governor.alabama.gov/newsroom/2026/10/governor-ivey-announces-additional-alabama-rural-health-transformation-program-grants-totaling-nearly-55-million/",
    "Alabama Governor’s Office · October 2026 rural health grants",
  ],
} as const;

function Ref({ source }: { source: keyof typeof sources }) {
  const [id, , title] = sources[source];
  return (
    <sup>
      {" "}
      <a href={`#source-${id}`} aria-label={`Source: ${title}`}>
        [{id}]
      </a>
    </sup>
  );
}

const context = {
  healthcare: (
    <p>
      State public health data puts about 42% of Alabamians in rural areas and
      reports rural hospitals in 42 of 58 rural counties.
      <Ref source="rural" /> CMS lists roughly $203 million for Alabama in
      FY2026 rural health transformation funding.
      <Ref source="cms" />
    </p>
  ),
  housing: (
    <p>
      Alabama Cooperative Extension reports that about 35–40% of renters spend
      more than 35% of household income on housing.
      <Ref source="housing" />
    </p>
  ),
  education: (
    <p>
      In October 2026 the governor’s office announced $20.6 million for the
      Alabama Community College System’s rural healthcare workforce pipeline.
      <Ref source="college" />
    </p>
  ),
};

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
});
const defaults = {
  income: "80000",
  tax: "25",
  savings: pillars.map(({ savings }) => String(savings)),
};

function HouseholdModel() {
  const [values, setValues] = useState(defaults);
  const monthly = values.savings.reduce(
    (total, value) => total + Math.max(0, Number(value) || 0),
    0
  );
  const annual = monthly * 12;
  const income = Number(values.income);
  const tax = Number(values.tax);
  return (
    <section id="household" className={styles.section}>
      <p className={styles.kicker}>Household economics</p>
      <h2>What could this mean for one family?</h2>
      <p>
        Start with an Alabama household earning $80,000 a year that has expenses
        in all five areas. Change the assumptions to see what happens, or set a
        category to zero if it doesn’t apply.
      </p>
      <div className={styles.model}>
        <fieldset className={styles.inputs}>
          <legend>Illustrative assumptions</legend>
          <label>
            Gross annual income
            <input
              type="number"
              min="0"
              step="any"
              value={values.income}
              onChange={(event) =>
                setValues({ ...values, income: event.target.value })
              }
            />
          </label>
          <label>
            Marginal tax rate (%)
            <input
              type="number"
              min="0"
              max="99.99"
              step="any"
              value={values.tax}
              onChange={(event) =>
                setValues({ ...values, tax: event.target.value })
              }
            />
          </label>
          {pillars.map(({ id, name }, index) => (
            <label key={id}>
              {name} monthly savings
              <input
                type="number"
                min="0"
                step="any"
                value={values.savings[index]}
                onChange={(event) =>
                  setValues({
                    ...values,
                    savings: values.savings.map((value, i) =>
                      i === index ? event.target.value : value
                    ),
                  })
                }
              />
            </label>
          ))}
          <button type="button" onClick={() => setValues(defaults)}>
            Reset example
          </button>
        </fieldset>
        <div
          className={styles.results}
          role="status"
          aria-label="Household scenario results"
        >
          <dl>
            <div>
              <dt>Monthly savings</dt>
              <dd>{dollars.format(monthly)}</dd>
            </div>
            <div>
              <dt>Annual savings</dt>
              <dd>{dollars.format(annual)}</dd>
            </div>
            <div>
              <dt>Share of gross income</dt>
              <dd>
                {income > 0
                  ? percent.format(annual / income)
                  : "Not applicable"}
              </dd>
            </div>
            <div>
              <dt>Equivalent gross raise</dt>
              <dd>
                {values.tax !== "" && tax >= 0 && tax <= 99.99
                  ? dollars.format(annual / (1 - tax / 100))
                  : "Not applicable"}
              </dd>
            </div>
          </dl>
          <p>
            <strong>Scenario, not a forecast.</strong> The model assumes all
            entered savings occur at once and does not deduct program costs, new
            taxes or employer contributions. A shorter commute and cheaper
            housing can also overlap, so avoid counting the same savings twice.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function AlabamaAffordability() {
  return (
    <div className={styles.page}>
      <Head>
        <title>The Alabama Affordability Initiative | Matt Jaeh</title>
        <meta
          name="description"
          content="A discussion draft on lowering household costs in Alabama and testing what could work elsewhere in the United States."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <header className={styles.masthead}>
        <div className={styles.wrap}>
          <a href="/">Matt Jaeh</a>
          <span>Discussion draft</span>
        </div>
      </header>
      <main id="main" className={styles.wrap}>
        <section className={styles.hero} aria-labelledby="initiative">
          <p className={styles.kicker}>
            Economic competitiveness &amp; quality of life
          </p>
          <h1 id="initiative">The Alabama Affordability Initiative</h1>
          <p className={styles.lede}>
            What if Alabama made it easier to raise a family, get to work and
            build a career without asking every pay raise to cover a higher cost
            of living?
          </p>
          <p>
            Healthcare, housing, childcare, transportation and education all
            shape what families can save, who can afford to work and where
            businesses can grow. Alabama can use its relatively low land costs,
            manufacturing base, energy infrastructure and community colleges to
            test ways to improve real purchasing power without holding down
            wages or weakening labor protections.
          </p>
          <nav aria-label="On this page" className={styles.jump}>
            <a href="#priorities">Five priorities</a>
            <a href="#household">Savings model</a>
            <a href="#roadmap">Five-year plan</a>
            <a href="#national">U.S. opportunity</a>
          </nav>
        </section>
        <section className={styles.section} aria-labelledby="baseline">
          <p className={styles.kicker}>The starting point · 2024 data</p>
          <h2 id="baseline">
            45% of Alabama households were below the threshold for basic costs
            <Ref source="alice" />
          </h2>
          <div className={styles.stats}>
            <div>
              <strong>16%</strong>
              <span>Below the federal poverty level · 324,519 households</span>
            </div>
            <div>
              <strong>29%</strong>
              <span>
                Above poverty but below the ALICE Threshold · 587,238 households
              </span>
            </div>
            <div>
              <strong>55%</strong>
              <span>At or above the ALICE Threshold</span>
            </div>
          </div>
          <p>
            United For ALICE’s 2026 report puts the 2024 annual household
            survival budget at <strong>$29,568</strong> for one adult and{" "}
            <strong>$78,636</strong> for two adults with two young children.
            These are basic budgets, not a measure of financial security.
            <Ref source="alice" />
          </p>
        </section>
        <section id="priorities" className={styles.section}>
          <p className={styles.kicker}>Where Alabama can act</p>
          <h2>Five costs that shape a family’s budget</h2>
          <div className={styles.pillars}>
            {pillars.map(
              (
                { id, name, title, range, actions, pilot, guardrail },
                index
              ) => (
                <article key={id} id={id} className={styles.pillar}>
                  <p className={styles.kicker}>
                    Priority {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3>
                    {name} — {title}
                  </h3>
                  {context[id as keyof typeof context]}
                  <p>{actions}</p>
                  <p>
                    <strong>Alabama pilot:</strong> {pilot}
                  </p>
                  <p>
                    <strong>What to watch:</strong> {guardrail}
                  </p>
                  <p className={styles.range}>
                    <strong>{range}/month</strong> illustrative savings target
                    for eligible households with this expense
                  </p>
                </article>
              )
            )}
          </div>
        </section>
        <HouseholdModel />
        <section className={styles.section} id="funding">
          <p className={styles.kicker}>How to pay for it</p>
          <h2>Use existing institutions before creating new programs</h2>
          <p>
            Redirect eligible economic development incentives toward workforce
            housing, childcare and commuting. Use time-limited federal grants
            for startup costs, public-private partnerships for shared
            infrastructure, employer cost-sharing for recurring benefits, and
            municipal land or infrastructure partnerships where they make sense.
            Zoning and permitting reforms can lower barriers without creating
            large recurring programs.
          </p>
          <p>
            Publish who pays and who benefits. Require a fiscal analysis that
            separates household savings, employer contributions, local and state
            costs, and federal funding. Pay for results where feasible; don’t
            count a cost transferred to taxpayers or workers as an efficiency
            gain.
          </p>
        </section>
        <section className={styles.section} id="roadmap">
          <p className={styles.kicker}>Implementation</p>
          <h2>Five years: test, measure, then expand</h2>
          <ol className={styles.roadmap}>
            {steps.map(([title, detail], i) => (
              <li key={title}>
                <span>Year {i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3>What success could look like</h3>
          <p>
            These are proposed targets for evaluation, not projections.
            Calibrate them to local baselines, budgets and capacity before
            launch.
          </p>
          <dl className={styles.targets}>
            {targets.map(([metric, target]) => (
              <div key={metric}>
                <dt>{metric}</dt>
                <dd>{target}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className={styles.section} id="national">
          <p className={styles.kicker}>Beyond Alabama</p>
          <h2>Make worker economics part of U.S. economic development</h2>
          <p>
            Keep counting jobs, wages and private investment. Add measures that
            show whether people are better off: what workers keep after
            essential costs, whether they can get to work, and whether they can
            build savings or change careers.
          </p>
          <p>
            Other states could adapt the pieces that work rather than copying
            one statewide program. Local governments can lead on zoning and
            permits; states and employers can lead on shared services, training
            and credential portability; federal partners can test payment and
            coverage reforms, fund time-limited pilots, and make results
            comparable across states. Dense cities and rural regions should use
            different delivery models and be held to the same standard: lower
            total costs without sacrificing quality or access.
          </p>
          <p className={styles.callout}>
            <strong>Start with one employment corridor.</strong> Bring a willing
            city, employers, a community college and care providers together to
            choose pilots, publish a baseline and agree on what would justify
            expansion.
          </p>
        </section>
        <section
          className={styles.section}
          id="sources"
          aria-labelledby="sources-heading"
        >
          <h2 id="sources-heading">Sources</h2>
          <ul className={styles.sources}>
            {Object.values(sources).map(([id, url, title]) => (
              <li key={id} id={`source-${id}`}>
                <a href={url}>
                  [{id}] {title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
