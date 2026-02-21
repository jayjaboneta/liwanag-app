import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Doctor Directory — Liwanag',
  description: 'Find developmental pediatricians, functional medicine practitioners, and ASD specialists in the Philippines.',
};

export default function DoctorDirectory() {
  const specialties = [
    {
      type: 'Developmental Pediatrician',
      icon: '🩺',
      bg: 'var(--teal-light)',
      description: 'Specialists who diagnose and manage developmental conditions in children, including ASD. They coordinate therapy plans and monitor developmental progress.',
      whatTheyDo: [
        'Conduct formal ASD assessments (ADOS-2, CARS-2)',
        'Prescribe medications when needed',
        'Coordinate with OT, ST, and SPED teams',
        'Monitor developmental milestones',
      ],
    },
    {
      type: 'Functional Medicine Pediatrician',
      icon: '🧬',
      bg: 'var(--gold-light)',
      description: 'Physicians who look at the root causes of developmental issues through metabolic, nutritional, and immunological testing. They take a biomedical approach alongside conventional medicine.',
      whatTheyDo: [
        'Order FRAA and metabolic testing',
        'Prescribe leucovorin and targeted supplements',
        'Recommend dietary protocols (GFCFSF)',
        'Address gut health, mitochondrial function, and methylation',
      ],
    },
    {
      type: 'Pediatric Neurologist',
      icon: '🧠',
      bg: 'var(--coral-light)',
      description: 'Specialists in brain and nervous system conditions in children. They may be involved when there are seizure concerns, regression, or complex neurological presentations.',
      whatTheyDo: [
        'EEG and neuroimaging when indicated',
        'Seizure management',
        'Evaluation of regression',
        'Mitochondrial dysfunction assessment',
      ],
    },
    {
      type: 'Metabolic Genetics Specialist',
      icon: '🔬',
      bg: '#F3EEFF',
      description: 'Specialists in inborn errors of metabolism and genetic conditions. They can help identify underlying metabolic causes that may contribute to developmental delays.',
      whatTheyDo: [
        'Genetic testing and counseling',
        'Metabolic workup',
        'Identify treatable metabolic conditions',
        'Coordinate with developmental team',
      ],
    },
  ];

  return (
    <>
      <PageHero
        badge="Philippines-focused"
        title="Find the right specialist for your child"
        description="A guide to the types of doctors and specialists who can support your child's ASD journey in the Philippines."
      />

      <section className="page-content">
        <div className="container">
          <div className="page-content-inner">

            <h2>Types of specialists</h2>
            <p>
              Navigating the medical system for your child can be overwhelming. Here&apos;s a guide
              to the different types of specialists you may encounter, what they do, and when you
              might need them.
            </p>

            {specialties.map((spec, i) => (
              <div key={i} style={{ marginTop: 40 }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16
                }}>
                  <div className="dir-avatar" style={{ background: spec.bg, flexShrink: 0 }}>
                    {spec.icon}
                  </div>
                  <h3 style={{ margin: 0 }}>{spec.type}</h3>
                </div>
                <p>{spec.description}</p>
                <ul>
                  {spec.whatTheyDo.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="callout callout-gold" style={{ marginTop: 48 }}>
              <h4>&#128204; Directory coming soon</h4>
              <p>
                We are building a curated directory of specific doctors and clinics in the
                Philippines who are experienced with biomedical approaches to ASD, including
                FRAA testing and leucovorin treatment. Each listing will include location,
                specialties, and what to expect at your first visit. Check back soon.
              </p>
            </div>

            <h2>Where to find specialists</h2>

            <h3>Metro Manila</h3>
            <p>
              The highest concentration of developmental pediatricians and functional medicine
              practitioners is in Metro Manila, with clinics at major hospitals and medical
              centers including St. Luke&apos;s Medical Center (QC and BGC), The Medical City (Pasig),
              Philippine Children&apos;s Medical Center (QC), and Makati Medical Center.
            </p>

            <h3>Outside Metro Manila</h3>
            <p>
              Access to specialists is more limited outside Metro Manila, but growing. Cebu,
              Davao, and Clark have developmental pediatricians. Telemed consultations are
              increasingly available, making it possible to consult with Metro Manila-based
              specialists remotely.
            </p>

            <h2>Tips for your first visit</h2>
            <ul>
              <li>Bring any previous assessment reports, therapy progress notes, and school reports</li>
              <li>Prepare a list of your child&apos;s current medications and supplements</li>
              <li>Note specific concerns and milestones (when they started walking, talking, etc.)</li>
              <li>Ask about FRAA testing if you&apos;re interested in the biomedical approach</li>
              <li>Don&apos;t hesitate to ask questions — you are your child&apos;s best advocate</li>
            </ul>

          </div>
        </div>
      </section>
    </>
  );
}
