import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Research Library — Liwanag',
  description: 'Curated summaries of the most important studies on ASD biomedical interventions, rated by evidence quality.',
};

export default function ResearchLibrary() {
  const studies = [
    {
      category: 'Cerebral Folate Deficiency & FRAAs',
      color: 'var(--coral)',
      papers: [
        {
          title: 'Cerebral Folate Receptor Autoantibodies in Autism Spectrum Disorder',
          authors: 'Frye RE, Sequeira JM, Quadros EV, et al.',
          journal: 'Molecular Psychiatry, 2013',
          evidence: 'Strong',
          evidenceClass: 'evidence-strong',
          summary: 'Found that approximately 71% of children with ASD tested positive for folate receptor autoantibodies (FRAAs). This landmark study established the high prevalence of CFD in autism and laid the groundwork for leucovorin treatment trials.',
        },
        {
          title: 'Folinic Acid Improves Verbal Communication in Children with Autism and Language Impairment',
          authors: 'Frye RE, Slattery J, Delhey L, et al.',
          journal: 'Molecular Psychiatry, 2018',
          evidence: 'Strong',
          evidenceClass: 'evidence-strong',
          summary: 'Randomized, double-blind, placebo-controlled trial of high-dose leucovorin in 48 children with ASD. Significant improvements in verbal communication were observed in the treatment group, particularly in those who tested positive for FRAAs.',
        },
        {
          title: 'Autoantibodies to Folate Receptors in the Cerebral Folate Deficiency Syndrome',
          authors: 'Ramaekers VT, Blau N, Sequeira JM, et al.',
          journal: 'New England Journal of Medicine, 2005',
          evidence: 'Strong',
          evidenceClass: 'evidence-strong',
          summary: 'The foundational paper that identified folate receptor autoantibodies as a cause of cerebral folate deficiency. Demonstrated that leucovorin treatment could normalize CSF folate levels and improve neurological symptoms.',
        },
      ],
    },
    {
      category: 'Sulforaphane',
      color: 'var(--teal)',
      papers: [
        {
          title: 'Sulforaphane Treatment of Autism Spectrum Disorder (ASD)',
          authors: 'Singh K, Connors SL, Macklin EA, et al.',
          journal: 'PNAS, 2014',
          evidence: 'Moderate',
          evidenceClass: 'evidence-moderate',
          summary: 'Randomized, double-blind, placebo-controlled trial of sulforaphane from broccoli sprout extracts in 29 young men with ASD. Found 34% improvement in ABC scores and 17% improvement in SRS scores. Effects reversed upon discontinuation.',
        },
        {
          title: 'Randomized Controlled Trial of Sulforaphane and Metabolite Discovery in Children with ASD',
          authors: 'Zimmerman AW, Singh K, Connors SL, et al.',
          journal: 'Molecular Autism, 2021',
          evidence: 'Moderate',
          evidenceClass: 'evidence-moderate',
          summary: 'Larger RCT (57 children, ages 3–12) using Avmacol. Did not meet primary endpoint (ABC-irritability), but showed trends toward improvement and identified potential urinary biomarkers for treatment response.',
        },
      ],
    },
    {
      category: 'Mitochondrial Dysfunction',
      color: '#7C5CBF',
      papers: [
        {
          title: 'Mitochondrial Dysfunction in Autism Spectrum Disorders',
          authors: 'Rossignol DA, Frye RE.',
          journal: 'Translational Psychiatry, 2012',
          evidence: 'Moderate',
          evidenceClass: 'evidence-moderate',
          summary: 'Comprehensive review finding that approximately 5–30% of children with ASD may have mitochondrial dysfunction. This dysfunction may contribute to the neurological and behavioral features of autism, and targeted treatments (CoQ10, carnitine, B vitamins) may help.',
        },
      ],
    },
    {
      category: 'Dietary Interventions',
      color: 'var(--gold)',
      papers: [
        {
          title: 'Gluten-Free and Casein-Free Dietary Intervention for Autism Spectrum Conditions',
          authors: 'Whiteley P, Haracopos D, Knivsberg AM, et al.',
          journal: 'Frontiers in Human Neuroscience, 2010',
          evidence: 'Moderate',
          evidenceClass: 'evidence-moderate',
          summary: 'Two-year randomized controlled trial of GFCF diet in children with ASD. Found significant improvements in attention, social interaction, and communication in the diet group compared to controls.',
        },
      ],
    },
    {
      category: 'Vitamin D',
      color: 'var(--teal-dark)',
      papers: [
        {
          title: 'Randomized Controlled Trial of Vitamin D Supplementation in Children with ASD',
          authors: 'Saad K, Abdel-Rahman AA, Elserogy YM, et al.',
          journal: 'Journal of Child Psychology and Psychiatry, 2018',
          evidence: 'Moderate',
          evidenceClass: 'evidence-moderate',
          summary: 'RCT of vitamin D3 supplementation (300 IU/kg/day, max 5000 IU) in 109 children with ASD. The treatment group showed significant improvements in CARS, ABC, and SRS scores compared to placebo.',
        },
      ],
    },
  ];

  return (
    <>
      <PageHero
        badge="Evidence-based"
        title="Research Library"
        description="Curated summaries of the most important studies on ASD biomedical interventions — written in plain language for parents, with links to original publications."
      />

      <section className="page-content">
        <div className="container">
          <div className="page-content-inner">

            <div className="callout callout-teal">
              <h4>&#128218; How to use this library</h4>
              <p>
                Each study is summarized in plain language with its evidence rating. These
                summaries are meant to help you have informed conversations with your child&apos;s
                doctor — not to replace professional medical guidance. The evidence ratings reflect
                the study design and quality, not our personal endorsement.
              </p>
            </div>

            {studies.map((category, i) => (
              <div key={i}>
                <h2 style={{ borderBottom: `3px solid ${category.color}`, paddingBottom: 8, display: 'inline-block' }}>
                  {category.category}
                </h2>

                {category.papers.map((paper, j) => (
                  <div key={j} style={{
                    background: '#fff', borderRadius: 18, padding: '28px',
                    border: '1px solid rgba(28,43,74,0.06)', marginTop: 20,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
                      <span className={`evidence-badge ${paper.evidenceClass}`}>{paper.evidence}</span>
                    </div>
                    <h3 style={{ margin: '0 0 8px', fontSize: 19 }}>{paper.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--warm-gray)', marginBottom: 8 }}>
                      {paper.authors}
                    </p>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--teal)', marginBottom: 16 }}>
                      {paper.journal}
                    </p>
                    <p style={{ marginBottom: 0 }}>{paper.summary}</p>
                  </div>
                ))}
              </div>
            ))}

            <div className="callout callout-gold" style={{ marginTop: 48 }}>
              <h4>&#128640; More studies coming</h4>
              <p>
                This library is actively growing. We are adding studies on omega-3 fatty acids,
                probiotics, oxalate metabolism, methylation support, and more. If there&apos;s a
                specific study or topic you&apos;d like us to cover, reach out through our contact page.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
