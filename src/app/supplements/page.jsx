import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Supplements & Protocols — Liwanag',
  description: 'Evidence-rated guides to biomedical interventions for ASD — leucovorin, CoQ10, omega-3s, dietary protocols, and more.',
};

export default function Supplements() {
  const supplements = [
    {
      name: 'Leucovorin (Folinic Acid)',
      evidence: 'Strong',
      evidenceClass: 'evidence-strong',
      description: 'The primary treatment for Cerebral Folate Deficiency caused by FRAAs. High-dose leucovorin bypasses blocked folate receptors to deliver folate to the brain.',
      keyStudies: 'Frye et al. (2018) — Randomized, double-blind, placebo-controlled trial showed significant improvements in verbal communication.',
      notes: 'Prescription required. Must be monitored by a physician. Not the same as folic acid or methylfolate.',
    },
    {
      name: 'Sulforaphane (e.g., Avmacol)',
      evidence: 'Moderate',
      evidenceClass: 'evidence-moderate',
      description: 'A compound from broccoli sprouts that has shown improvements in social interaction, behavior, and communication in some studies on ASD.',
      keyStudies: 'Singh et al. (2014) — 18-week RCT showed 34% improvement in ABC scores. Zimmerman et al. (2021) — larger RCT did not meet primary endpoint but showed trends.',
      notes: 'Available as a supplement (Avmacol). Weight-based dosing. Generally well-tolerated.',
    },
    {
      name: 'Omega-3 Fatty Acids (EPA/DHA)',
      evidence: 'Moderate',
      evidenceClass: 'evidence-moderate',
      description: 'Essential fatty acids important for brain development and reducing neuroinflammation. Some studies show benefits for hyperactivity and attention in children with ASD.',
      keyStudies: 'Multiple meta-analyses show modest benefits, particularly for hyperactivity symptoms.',
      notes: 'Look for high-quality fish oil or algal oil supplements. Check for heavy metal testing.',
    },
    {
      name: 'CoQ10 / Ubiquinol',
      evidence: 'Emerging',
      evidenceClass: 'evidence-emerging',
      description: 'Supports mitochondrial function and cellular energy production. Mitochondrial dysfunction has been identified in a subset of children with ASD.',
      keyStudies: 'Gvozdjáková et al. (2014) — showed improvements in communication and other symptoms with CoQ10 supplementation.',
      notes: 'Ubiquinol form is better absorbed than ubiquinone. Often part of a broader mitochondrial support protocol.',
    },
    {
      name: 'Vitamin D3',
      evidence: 'Moderate',
      evidenceClass: 'evidence-moderate',
      description: 'Vitamin D plays a role in brain development, immune regulation, and neuroprotection. Many children with ASD have been found to have low vitamin D levels.',
      keyStudies: 'Saad et al. (2018) — Randomized trial showed significant improvement in ASD symptoms with vitamin D supplementation.',
      notes: 'Check baseline levels before supplementing. Available in liquid and tablet forms in the Philippines.',
    },
    {
      name: 'Methylcobalamin (Vitamin B12)',
      evidence: 'Emerging',
      evidenceClass: 'evidence-emerging',
      description: 'Active form of vitamin B12 that supports methylation, a key biochemical process often impaired in children with ASD.',
      keyStudies: 'Bertoglio et al. (2010) — Open-label study showed improvements in a subset of children. James et al. (2009) — showed improvements in glutathione and methylation markers.',
      notes: 'Sometimes given as subcutaneous injections for better absorption. Oral and sublingual forms also available.',
    },
  ];

  return (
    <>
      <PageHero
        badge="Evidence-rated"
        title="Supplements &amp; Protocols"
        description="Honest, evidence-rated guides to biomedical interventions for ASD — what the research says, what's available in the Philippines, and what to discuss with your doctor."
      />

      <section className="page-content">
        <div className="container">
          <div className="page-content-inner">

            <div className="callout callout-coral">
              <h4>&#9888;&#65039; Important disclaimer</h4>
              <p>
                The information on this page is for educational purposes only and is not a
                substitute for professional medical advice. All supplements and protocols should
                be discussed with and supervised by your child&apos;s physician. Never start, stop,
                or change a supplement without consulting your doctor.
              </p>
            </div>

            <h2>How we rate evidence</h2>
            <p>
              Each supplement is rated based on the quality and quantity of clinical research
              available, specifically in the context of ASD:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 32 }}>
              <span className="evidence-badge evidence-strong">Strong — Multiple RCTs with positive results</span>
              <span className="evidence-badge evidence-moderate">Moderate — Some RCTs or strong observational evidence</span>
              <span className="evidence-badge evidence-emerging">Emerging — Early studies or case reports</span>
              <span className="evidence-badge evidence-limited">Limited — Theoretical basis, minimal clinical data</span>
            </div>

            <h2>Supplements overview</h2>

            {supplements.map((supp, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: 18, padding: '32px 28px',
                border: '1px solid rgba(28,43,74,0.06)', marginTop: 24,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
                  <h3 style={{ margin: 0 }}>{supp.name}</h3>
                  <span className={`evidence-badge ${supp.evidenceClass}`}>{supp.evidence}</span>
                </div>
                <p>{supp.description}</p>
                <p style={{ fontSize: 15, color: 'var(--teal)' }}>
                  <strong>Key research:</strong> {supp.keyStudies}
                </p>
                <p style={{ fontSize: 14, color: 'var(--warm-gray)', marginBottom: 0 }}>
                  <strong>Notes:</strong> {supp.notes}
                </p>
              </div>
            ))}

            <h2 style={{ marginTop: 64 }}>Dietary protocols</h2>

            <h3>GFCFSF Diet (Gluten-Free, Casein-Free, Soy-Free)</h3>
            <p>
              The GFCFSF diet is one of the most widely recommended dietary interventions for
              children with ASD, particularly those with CFD/FRAA. The rationale is threefold:
              dairy proteins (casein) may cross-react with folate receptors, gluten and casein
              peptides may have opioid-like effects in susceptible children, and soy proteins
              are structurally similar to casein.
            </p>

            <div className="callout callout-teal">
              <h4>&#127469;&#127462; Filipino-friendly GFCFSF</h4>
              <p>
                Many traditional Filipino dishes are naturally compatible with the GFCFSF diet —
                sinigang, tinola, adobo (with coconut aminos), nilaga, and mongo soup. Rice is
                naturally gluten-free. Coconut milk is a great dairy substitute for many
                Filipino recipes.
              </p>
            </div>

            <h3>Low-oxalate considerations</h3>
            <p>
              Some practitioners also recommend monitoring oxalate intake, as research suggests
              that a significant percentage of children with ASD may have elevated oxalate levels.
              High-oxalate foods include spinach, sweet potatoes, almonds, and chocolate. Any
              dietary changes should be made gradually and with professional guidance.
            </p>

            <h2>Working with your doctor</h2>
            <p>
              The most effective approach is to work with a qualified physician who can order
              appropriate testing, recommend a personalized protocol, and monitor your child&apos;s
              progress over time. Bring this information to your next appointment as a starting
              point for discussion — not as a self-treatment plan.
            </p>

          </div>
        </div>
      </section>
    </>
  );
}
