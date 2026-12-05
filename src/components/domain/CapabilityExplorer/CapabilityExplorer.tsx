"use client";

import { useState } from "react";
import type { CapabilityWorkflow } from "@/data/homepageData";
import { FigurePlate } from "@/components/primitives/FigurePlate/FigurePlate";
import { CartographicPlateVisual } from "@/components/domain/CartographicPlateVisual/CartographicPlateVisual";
import styles from "./CapabilityExplorer.module.scss";

interface CapabilityExplorerProps {
  workflows: CapabilityWorkflow[];
}

export function CapabilityExplorer({ workflows }: CapabilityExplorerProps) {
  const [activeId, setActiveId] = useState<string>(workflows[0]?.id ?? "");
  const active = workflows.find((w) => w.id === activeId) ?? workflows[0];

  if (!active) return null;

  return (
    <div className={styles.explorer}>
      <div className={styles.tabBar} role="tablist" aria-label="Technical workflows">
        {workflows.map((workflow) => {
          const isSelected = workflow.id === active.id;
          return (
            <button
              key={workflow.id}
              type="button"
              role="tab"
              id={`tab-${workflow.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${workflow.id}`}
              className={`${styles.tab} ${isSelected ? styles.tabActive : ""}`}
              onClick={() => setActiveId(workflow.id)}
            >
              <span className={styles.tabCode}>{workflow.code}</span>
              <span className={styles.tabTitle}>{workflow.title}</span>
              <span className={styles.tabDivision}>{workflow.division}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className={styles.panel}
      >
        <div className={styles.specColumn}>
          <div className={styles.panelHeader}>
            <span className={styles.divisionTag}>{active.division}</span>
            <h3 className={styles.panelTitle}>{active.title}</h3>
            <p className={styles.panelSummary}>{active.summary}</p>
          </div>

          <div className={styles.specGroups}>
            <div className={styles.specGroup}>
              <h4 className={styles.specLabel}>01 · Source Inputs</h4>
              <ul className={styles.specList}>
                {active.inputs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.specGroup}>
              <h4 className={styles.specLabel}>02 · Analytical Processing</h4>
              <ul className={styles.specList}>
                {active.methods.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.specGroup}>
              <h4 className={styles.specLabel}>03 · Potential Scoped Deliverables</h4>
              <ul className={styles.specList}>
                {active.outputs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.plateColumn}>
          <FigurePlate
            figureNumber={active.plateFigure}
            title={active.plateTitle}
            metadata={active.plateMeta}
            caption={active.plateCaption}
            sourceNote={active.plateSource}
            surface="dark"
          >
            <CartographicPlateVisual mode={active.plateMode} />
          </FigurePlate>
        </div>
      </div>
    </div>
  );
}
