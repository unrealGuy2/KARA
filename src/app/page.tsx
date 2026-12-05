import {
  approachStages,
  audienceChannels,
  capabilityWorkflows,
  demonstrationsData,
  directSolutions,
  heroData,
  partnershipPackages,
  reasonsToWorkWithKara,
} from "@/data/homepageData";
import { Container } from "@/components/layout/Container/Container";
import { SectionBand } from "@/components/layout/SectionBand/SectionBand";
import { SectionHeader } from "@/components/layout/SectionHeader/SectionHeader";
import { Button } from "@/components/primitives/Button/Button";
import { MonoLabel } from "@/components/primitives/MonoLabel/MonoLabel";
import { CapabilityExplorer } from "@/components/domain/CapabilityExplorer/CapabilityExplorer";
import { DemonstrationGrid } from "@/components/domain/DemonstrationGrid/DemonstrationGrid";
import { EnquiryForm } from "@/components/domain/EnquiryForm/EnquiryForm";
import { EnquiryPathButton } from "@/components/domain/EnquiryForm/EnquiryPathButton";
import { TerrainMesh3D } from "@/components/domain/TerrainMesh3D/TerrainMesh3D";
import styles from "./page.module.scss";

export default function HomePage() {
  return (
    <>
      <SectionBand
        surface="canvas"
        spacing="hero"
        borderBottom
        ariaLabelledBy="hero-heading"
      >
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <div className={styles.heroEyebrow}>
                <span className={styles.heroMarker} aria-hidden="true" />
                <MonoLabel>{heroData.eyebrow}</MonoLabel>
              </div>
              <h1
                id="hero-heading"
                className={styles.heroHeadline}
                aria-label={heroData.headline.join(" ")}
              >
                {heroData.headline.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>
              <p className={styles.heroLead}>{heroData.subheadline}</p>
              <div className={styles.heroActions}>
                <Button href={heroData.primaryCta.href} variant="primary" size="lg">
                  {heroData.primaryCta.label}
                </Button>
                <EnquiryPathButton
                  href={heroData.secondaryCta.href}
                  enquiryType="Direct Project"
                  variant="secondary"
                >
                  {heroData.secondaryCta.label}
                </EnquiryPathButton>
              </div>
              <dl className={styles.heroStrip}>
                <div>
                  <dt>For technical teams</dt>
                  <dd>Project-based delivery support</dd>
                </div>
                <div>
                  <dt>For land-focused organisations</dt>
                  <dd>Analysis, monitoring and GIS systems</dd>
                </div>
              </dl>
            </div>
            <figure className={styles.heroVisual}>
              <TerrainMesh3D variant="hero" />
              <figcaption className={styles.visuallyHidden}>
                {heroData.figure.caption} {heroData.figure.sourceNote}
              </figcaption>
            </figure>
          </div>
        </Container>
      </SectionBand>

      <SectionBand
        surface="subtle"
        spacing="compact"
        borderBottom
        ariaLabelledBy="audience-heading"
      >
        <Container>
          <div className={styles.audienceHeader}>
            <MonoLabel>WHO WE WORK WITH</MonoLabel>
            <h2 id="audience-heading" className={styles.audienceHeading}>
              Geospatial capacity for project teams and organisations working with land.
            </h2>
          </div>
          <div className={styles.audienceGrid}>
            {audienceChannels.map((channel) => (
              <article key={channel.id} className={styles.audienceChannel}>
                <span className={styles.audienceIndex}>{channel.index}</span>
                <h3 className={styles.audienceTitle}>{channel.title}</h3>
                <p className={styles.audienceDescription}>{channel.description}</p>
                <ul className={styles.audienceList}>
                  {channel.organisations.map((organisation) => (
                    <li key={organisation}>{organisation}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </SectionBand>

      <SectionBand
        id="partnerships"
        surface="canvas"
        borderBottom
        ariaLabelledBy="partnerships-heading"
      >
        <Container>
          <SectionHeader
            index="01"
            label="TECHNICAL PARTNERSHIPS"
            title="Additional geospatial delivery capacity, built around your workflow"
            lead="KARA works with geospatial, environmental, engineering and GIS consultancies on scoped technical delivery—behind the scenes, white-label where agreed, or in direct collaboration."
            headingId="partnerships-heading"
          />
          <div className={styles.packageGrid}>
            {partnershipPackages.map((workPackage) => (
              <article key={workPackage.id} className={styles.package}>
                <span className={styles.packageCode}>{workPackage.code}</span>
                <h3 className={styles.packageTitle}>{workPackage.title}</h3>
                <div className={styles.packageDetail}>
                  <h4>Problem addressed</h4>
                  <p>{workPackage.problem}</p>
                </div>
                <div className={styles.packageDetail}>
                  <h4>What KARA does</h4>
                  <p>{workPackage.scope}</p>
                </div>
                <div className={styles.packageDetail}>
                  <h4>Partner receives</h4>
                  <ul>
                    {workPackage.deliverables.map((deliverable) => (
                      <li key={deliverable}>{deliverable}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.packageDetail}>
                  <h4>Workflow fit</h4>
                  <p>{workPackage.workflowFit}</p>
                </div>
                <EnquiryPathButton
                  className={styles.textLink}
                  href="#technical-partnership-form"
                  enquiryType="Technical Partnership"
                  variant="ghost"
                  size="md"
                  showArrow={false}
                >
                  Discuss this support <span aria-hidden="true">→</span>
                </EnquiryPathButton>
              </article>
            ))}
          </div>
        </Container>
      </SectionBand>

      <SectionBand
        id="solutions"
        surface="subtle"
        borderBottom
        ariaLabelledBy="solutions-heading"
      >
        <Container>
          <SectionHeader
            index="02"
            label="DIRECT GEOSPATIAL SOLUTIONS"
            title="Clear spatial outputs for decisions about sites, land and operations"
            lead="Direct project work is scoped to the area, decision, available data and intended use. Each engagement agrees deliverables and limitations before analysis begins."
            headingId="solutions-heading"
          />
          <div className={styles.solutionsList}>
            {directSolutions.map((solution, index) => (
              <article key={solution.id} className={styles.solution}>
                <span className={styles.solutionIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className={styles.solutionMain}>
                  <div className={styles.solutionHeading}>
                    <h3>{solution.title}</h3>
                    {solution.qualification ? (
                      <MonoLabel>{solution.qualification}</MonoLabel>
                    ) : null}
                  </div>
                  <p>{solution.problem}</p>
                </div>
                <div className={styles.solutionOutputs}>
                  <h4>Potential deliverables</h4>
                  <ul>
                    {solution.deliverables.map((deliverable) => (
                      <li key={deliverable}>{deliverable}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.scopeNote}>
            Terrain-based drainage outputs are preliminary screening, not engineering-grade
            flood models or certified flood-risk assessments. Agricultural monitoring is
            developing and scoped project by project; crop diagnosis and yield prediction
            are not offered as verified outputs.
          </p>
        </Container>
      </SectionBand>

      <SectionBand
        id="demonstrations"
        surface="canvas"
        borderBottom
        ariaLabelledBy="demonstrations-heading"
      >
        <Container>
          <SectionHeader
            index="03"
            label="TECHNICAL DEMONSTRATIONS"
            title="Methods and outputs, shown with their limits"
            lead="These are illustrative KARA technical demonstrations. Public datasets are referenced to show possible inputs; the plates do not depict commissioned project work or analyses of real study areas."
            headingId="demonstrations-heading"
          />
          <div className={styles.capabilitiesWrap}>
            <div className={styles.subsectionHeader}>
              <MonoLabel>REPRESENTATIVE WORKFLOWS · SCOPED PER PROJECT</MonoLabel>
            </div>
            <CapabilityExplorer workflows={capabilityWorkflows} />
          </div>
          <div className={styles.subsectionHeader}>
            <MonoLabel>ILLUSTRATIVE PLATES · DATASET REFERENCES</MonoLabel>
          </div>
          <DemonstrationGrid items={demonstrationsData} />
        </Container>
      </SectionBand>

      <SectionBand
        id="about"
        surface="subtle"
        borderBottom
        ariaLabelledBy="about-heading"
      >
        <Container>
          <SectionHeader
            index="04"
            label="HOW WE WORK"
            title="Agreed scope, documented methods, clear handover"
            lead="Project scope, formats, timelines and acceptance criteria are agreed before work begins. The delivery sequence adapts to the analysis or system being commissioned."
            headingId="about-heading"
          />
          <ol className={styles.approachGrid}>
            {approachStages.map((stage) => (
              <li key={stage.step} className={styles.approachItem}>
                <span className={styles.approachStep}>STAGE {stage.step}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </li>
            ))}
          </ol>
          <div className={styles.whyBlock}>
            <div className={styles.whyIntro}>
              <MonoLabel>WHY WORK WITH KARA</MonoLabel>
              <h3>Practical technical support, with the work made clear.</h3>
            </div>
            <ul className={styles.whyList}>
              {reasonsToWorkWithKara.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>
        </Container>
      </SectionBand>

      <SectionBand
        id="contact"
        surface="canvas"
        ariaLabelledBy="contact-heading"
      >
        <Container>
          <SectionHeader
            index="05"
            label="START A CONVERSATION"
            title="A technical partnership or a direct project—start with the work."
            lead="Choose the route that fits. The brief helps define your organisation, location, support needs, deliverables and timing."
            headingId="contact-heading"
          />
          <div className={styles.conversionPaths}>
            <article className={styles.conversionPath}>
              <MonoLabel>FOR TECHNICAL PARTNERS</MonoLabel>
              <h3>Need additional geospatial delivery capacity?</h3>
              <p>Discuss scoped remote sensing, GIS, terrain or monitoring support for your project team.</p>
              <EnquiryPathButton
                href="#technical-partnership-form"
                enquiryType="Technical Partnership"
              >
                Discuss a Technical Partnership
              </EnquiryPathButton>
            </article>
            <article className={styles.conversionPath}>
              <MonoLabel>FOR DIRECT CLIENTS</MonoLabel>
              <h3>Have a land, environmental or spatial technology project?</h3>
              <p>Outline the location, decision and outputs your organisation needs.</p>
              <EnquiryPathButton
                href="#direct-client-form"
                enquiryType="Direct Project"
                variant="secondary"
              >
                Discuss Your Project
              </EnquiryPathButton>
            </article>
          </div>
          <div className={styles.contactFormIntro}>
            <h3>Prepare a project brief</h3>
            <p>
              The form prepares a brief in your browser for review and copying. It does not
              send an enquiry to KARA.
            </p>
          </div>
          <EnquiryForm />
        </Container>
      </SectionBand>
    </>
  );
}
