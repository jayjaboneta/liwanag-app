import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Understanding ASD — Liwanag',
  description: 'Clear, compassionate explanations of autism spectrum disorder — what it is, how it presents, and what it means for your family in the Philippine context.',
};

export default function UnderstandingASD() {
  return (
    <>
      <PageHero
        badge="Learn"
        title="Understanding Autism Spectrum Disorder"
        description="Clear, compassionate explanations of what ASD is, how it presents in children, and what it means for your family — written for Filipino parents."
      />

      <section className="page-content">
        <div className="container">
          <div className="page-content-inner">

            <h2>What is Autism Spectrum Disorder?</h2>
            <p>
              Autism Spectrum Disorder (ASD) is a neurodevelopmental condition that affects how a child
              communicates, interacts with others, and experiences the world. The word &ldquo;spectrum&rdquo;
              reflects the wide range of strengths and challenges that each child with autism experiences
              &mdash; no two children with ASD are alike.
            </p>
            <p>
              ASD is not caused by bad parenting, vaccines, or anything a parent did during pregnancy.
              Current research points to a combination of genetic and environmental factors, many of
              which are still being actively studied.
            </p>

            <div className="callout callout-teal">
              <h4>&#128161; For Filipino families</h4>
              <p>
                In the Philippines, ASD prevalence is estimated at approximately 1 in 100 children.
                Many families face delays in diagnosis due to limited access to developmental
                pediatricians, especially outside Metro Manila. Early identification and intervention
                can make a significant difference.
              </p>
            </div>

            <h2>How ASD presents in children</h2>
            <p>
              Children with ASD may show differences in three main areas: social communication,
              restricted or repetitive behaviors, and sensory processing. These signs often appear
              in the first two to three years of life, though some children may develop typically
              at first and then show a regression.
            </p>

            <h3>Social communication differences</h3>
            <p>
              Children with ASD may have difficulty with eye contact, responding to their name,
              sharing interests or emotions, understanding facial expressions, or engaging in
              back-and-forth conversation. Some children may be nonverbal or have delayed speech,
              while others may speak fluently but struggle with the social use of language.
            </p>

            <h3>Restricted or repetitive behaviors</h3>
            <p>
              This can include repetitive movements (such as hand-flapping or spinning), intense
              focus on specific topics, strong preferences for routines, or difficulty with
              transitions and changes in environment. These behaviors often serve a purpose for the
              child &mdash; they may be self-soothing or help the child process their environment.
            </p>

            <h3>Sensory processing differences</h3>
            <p>
              Many children with ASD experience the world differently through their senses. They may
              be oversensitive to sounds, lights, textures, or tastes, or they may seek out intense
              sensory experiences. Understanding your child&apos;s sensory profile can help you create
              environments where they feel more comfortable.
            </p>

            <h2>Getting a diagnosis in the Philippines</h2>
            <p>
              In the Philippines, ASD is typically diagnosed by a developmental pediatrician, often
              in coordination with other specialists such as psychologists, speech-language
              pathologists, and occupational therapists. The diagnostic process usually involves
              clinical observation, developmental history, and standardized assessment tools.
            </p>

            <div className="callout callout-gold">
              <h4>&#128203; Key assessment tools</h4>
              <p>
                Common tools used in the Philippines include the ADOS-2 (Autism Diagnostic Observation
                Schedule), the CARS-2 (Childhood Autism Rating Scale), and developmental screeners
                like the M-CHAT. The ATEC (Autism Treatment Evaluation Checklist) is also widely used
                to track treatment progress over time — you can use our free ATEC screener tool.
              </p>
            </div>

            <h2>What comes after diagnosis</h2>
            <p>
              Receiving an ASD diagnosis for your child can bring a mix of emotions. Know that a
              diagnosis is not a label — it&apos;s a key that opens doors to understanding, support,
              and appropriate interventions. Here&apos;s what typically comes next:
            </p>
            <ul>
              <li>
                <strong>Therapeutic interventions</strong> &mdash; Speech therapy, occupational therapy,
                and behavioral therapy (such as ABA) are commonly recommended and available in the
                Philippines.
              </li>
              <li>
                <strong>Biomedical evaluation</strong> &mdash; Some families pursue biomedical
                approaches, including testing for conditions like Cerebral Folate Deficiency (CFD)
                and Folate Receptor Alpha Autoantibodies (FRAAs), which are treatable.
              </li>
              <li>
                <strong>Educational planning</strong> &mdash; Working with your child&apos;s school to
                ensure appropriate accommodations and support, including SPED programs.
              </li>
              <li>
                <strong>Nutritional support</strong> &mdash; Many practitioners recommend dietary
                interventions such as the GFCFSF (gluten-free, casein-free, soy-free) diet, along
                with targeted supplementation.
              </li>
            </ul>

            <h2>You are not alone</h2>
            <p>
              The ASD journey can feel isolating, especially in the Philippines where awareness
              and resources are still growing. Liwanag exists to help bridge that gap. Explore our
              guides on specific topics, use our free tools, and know that every step you take to
              understand your child better is a step in the right direction.
            </p>

            <div className="callout callout-coral">
              <h4>&#10084;&#65039; A note from a fellow parent</h4>
              <p>
                This website was built by a parent who has walked this same path. The fear, the
                confusion, the late-night research — we understand. Our goal is to save you time
                and give you the information we wish we had from the start.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
