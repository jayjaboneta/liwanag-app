import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'CFD & FRAA Testing — Liwanag',
  description: 'Learn about Cerebral Folate Deficiency and Folate Receptor Alpha Autoantibodies — a treatable condition found in up to 71% of children with ASD.',
};

export default function CFDFRAA() {
  return (
    <>
      <PageHero
        badge="Biomedical"
        title="Cerebral Folate Deficiency &amp; FRAA Testing"
        description="One of the most important — and most overlooked — biomedical findings in autism research. CFD is treatable, and testing is available."
      />

      <section className="page-content">
        <div className="container">
          <div className="page-content-inner">

            <h2>What is Cerebral Folate Deficiency?</h2>
            <p>
              Cerebral Folate Deficiency (CFD) is a condition where the brain does not receive
              enough folate (vitamin B9), even when blood levels of folate appear normal. Folate
              is essential for brain development, neurotransmitter production, and DNA synthesis.
              When the brain is deprived of folate, it can affect speech, motor skills, social
              interaction, and cognitive development.
            </p>
            <p>
              The most common cause of CFD in children with ASD is the presence of Folate Receptor
              Alpha Autoantibodies (FRAAs) — antibodies that block or bind to the folate receptors
              responsible for transporting folate across the blood-brain barrier.
            </p>

            <div className="callout callout-coral">
              <h4>&#128200; Key statistic</h4>
              <p>
                Research by Dr. Richard Frye and colleagues has found that approximately 71% of
                children with ASD test positive for FRAAs. This makes it one of the most prevalent
                treatable biomedical findings in autism.
              </p>
            </div>

            <h2>What are FRAAs?</h2>
            <p>
              Folate Receptor Alpha Autoantibodies (FRAAs) are autoantibodies — meaning the
              body&apos;s immune system mistakenly attacks the folate receptors in the brain. There
              are two types:
            </p>
            <ul>
              <li>
                <strong>Blocking antibodies</strong> &mdash; These prevent folate from binding to
                the receptor, directly blocking folate transport into the brain.
              </li>
              <li>
                <strong>Binding antibodies</strong> &mdash; These bind to the receptor and may
                trigger an immune response that damages the receptor over time.
              </li>
            </ul>
            <p>
              A child may have one or both types. The presence of either type suggests that folate
              is not reaching the brain efficiently, which may contribute to many of the symptoms
              associated with ASD.
            </p>

            <h2>How is CFD/FRAA tested?</h2>
            <p>
              FRAA testing is done through a blood test. The primary lab offering this test is:
            </p>

            <div className="callout callout-teal">
              <h4>&#129514; FRAA testing</h4>
              <p>
                The FRAT&reg; (Folate Receptor Antibody Test) is offered by Iliad Neurosciences
                in the United States. The test measures both blocking and binding antibodies. Your
                developmental pediatrician or functional medicine doctor can order the test kit,
                which is then shipped internationally. Results typically take 2–4 weeks.
              </p>
            </div>

            <h3>Getting tested in the Philippines</h3>
            <p>
              While the FRAT test is not available in Philippine laboratories, several functional
              medicine pediatricians and developmental pediatricians in Metro Manila are familiar
              with the test and can facilitate ordering it from Iliad Neurosciences. The blood
              draw is done locally, and the sample is shipped to the US for analysis.
            </p>
            <p>
              Check our Doctor Directory for practitioners experienced with FRAA testing.
            </p>

            <h2>Treatment: Leucovorin (folinic acid)</h2>
            <p>
              The primary treatment for CFD caused by FRAAs is high-dose leucovorin calcium
              (folinic acid). Unlike regular folic acid, leucovorin can cross the blood-brain
              barrier through an alternative transport mechanism that bypasses the blocked folate
              receptors.
            </p>

            <div className="callout callout-gold">
              <h4>&#128172; Important distinction</h4>
              <p>
                Leucovorin (folinic acid) is different from folic acid and methylfolate
                (5-MTHF). While all are forms of folate, leucovorin specifically has the ability
                to bypass blocked FRAAs and deliver folate to the brain through the reduced
                folate carrier. This must be prescribed and monitored by a qualified physician.
              </p>
            </div>

            <h3>What does the research say?</h3>
            <p>
              Multiple studies, including those by Dr. Richard Frye and Dr. Vincent Ramaekers,
              have shown that leucovorin treatment in children with ASD who test positive for
              FRAAs can lead to improvements in verbal communication, receptive and expressive
              language, attention, and stereotypical behavior. Improvements are often seen within
              3–6 months of starting treatment.
            </p>

            <h3>The role of diet</h3>
            <p>
              Because dairy proteins (casein) have been shown to cross-react with folate receptors,
              many practitioners recommend a dairy-free diet in addition to leucovorin treatment.
              This is one of the scientific rationales behind the GFCFSF (gluten-free, casein-free,
              soy-free) diet commonly recommended for children with ASD and CFD.
            </p>

            <h2>Next steps for parents</h2>
            <ul>
              <li>Talk to your child&apos;s developmental pediatrician about FRAA testing</li>
              <li>If testing is positive, discuss leucovorin treatment options</li>
              <li>Consider implementing a dairy-free diet to reduce FRAA production</li>
              <li>Use the ATEC screener to track your child&apos;s progress over time</li>
              <li>Browse our Research Library for the original studies on CFD and FRAAs</li>
            </ul>

          </div>
        </div>
      </section>
    </>
  );
}
