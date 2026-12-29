"use client";
import { useRef } from "react";
import ImagePreview from "./image-preview";
import { PLMark } from "./shared";
import { useLanguage } from "./i18n";

function Diagram({ en }: { en: boolean }) {
  return (
    <>
      <span className="pyramid-head">
        <PLMark />
        {en ? "Goal pyramid" : "Zielsetzungspyramide"}
      </span>
      <svg
        className="pyramid-chart"
        viewBox="0 0 400 340"
        role="img"
        aria-label={
          en
            ? "Visualise training goals, performance testing, focused training, success"
            : "Trainingsziele visualisieren, Leistungsdiagnostik, gezieltes Training, Erfolg"
        }
      >
        <path fill="var(--pl-primary)" d="M200 14 279 144H121Z" />
        <path fill="var(--pl-accent)" d="M117 151H283L314 202H86Z" />
        <path fill="var(--pl-pyramid-test)" d="M82 209H318L349 260H51Z" />
        <path fill="var(--pl-surface-variant)" d="M47 267H353L386 320H14Z" />
        <g
          stroke="var(--pl-on-primary)"
          fill="none"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M190 61h20v12a10 10 0 0 1-20 0ZM190 65h-6q0 12 7 12m19-12h6q0 12-7 12m-9 6v8m-7 0h14" />
        </g>
        <g textAnchor="middle" fontSize="18">
          <text x="200" y="122" fill="var(--pl-on-primary)">
            {en ? "Success" : "Erfolg"}
          </text>
          <text x="200" y="183" fill="var(--pl-on-accent)">
            {en ? "Focused training" : "Gezieltes Training"}
          </text>
          <text x="200" y="241" fill="var(--pl-heading)">
            {en ? "Performance testing" : "Leistungsdiagnostik"}
          </text>
          <text x="200" y="300" fill="var(--pl-heading)">
            {en ? "Visualise training goals" : "Trainingsziele visualisieren"}
          </text>
        </g>
      </svg>
    </>
  );
}
export default function GoalPyramid() {
  const en = useLanguage().language === "en";
  const poster = en ? "/pl/goal-pyramid" : "/pl/zielsetzungspyramide";
  const posterLabel = en ? "View poster" : "Poster ansehen";
  const modal = useRef<HTMLDialogElement>(null);
  return (
    <div>
      <button
        type="button"
        className="pyramid"
        aria-haspopup="dialog"
        aria-label={
          en ? "Enlarge goal pyramid" : "Zielsetzungspyramide vergrößern"
        }
        onClick={() => modal.current?.showModal()}
      >
        <Diagram en={en} />
      </button>
      <ImagePreview
        className="poster-link"
        src={`${poster}.svg`}
        darkSrc={`${poster}-dark.svg`}
        width={1600}
        height={1680}
        label={posterLabel}
        alt={
          en
            ? "Goal pyramid showing goal visualisation, performance testing, focused training and success"
            : "Zielsetzungspyramide mit Visualisierung der Trainingsziele, Leistungsdiagnostik, gezieltem Training und Erfolg"
        }
      >
        {posterLabel}
      </ImagePreview>
      <dialog
        ref={modal}
        className="pyramid-modal"
        aria-label={en ? "Goal pyramid" : "Zielsetzungspyramide"}
      >
        <button
          type="button"
          aria-label={en ? "Close" : "Schließen"}
          onClick={() => modal.current?.close()}
        >
          ×
        </button>
        <Diagram en={en} />
      </dialog>
    </div>
  );
}
