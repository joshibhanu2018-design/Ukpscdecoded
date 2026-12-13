import type { ExamInfo, InfoItem } from "@/lib/examInfo";

/** One exam's highlights, eligibility, pattern and syllabus (data in src/lib/examInfo.ts). */

function Items({ items }: { items: InfoItem[] }) {
  return (
    <ul className="mt-2 list-disc space-y-1.5 pl-5">
      {items.map((it, i) => (
        <li key={it.label ?? i}>
          {it.label && <strong className="text-white">{it.label}:</strong>} {it.text}
          {it.sub && (
            <ul className="mt-1 list-[circle] space-y-1 pl-5">
              {it.sub.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

function H({ children }: { children: string }) {
  return <h3 className="mt-6 font-display text-lg font-semibold text-saffron-300">{children}</h3>;
}

export default function ExamDetails({ info }: { info: ExamInfo }) {
  return (
    <section
      id={info.id}
      className="mx-auto max-w-3xl scroll-mt-24 rounded-2xl border border-graphite-800 bg-graphite-900/60 p-5 text-sm leading-relaxed text-graphite-200 sm:p-7"
    >
      <h2 className="font-display text-xl font-bold text-white sm:text-2xl">{info.title}</h2>

      <H>Exam Highlights</H>
      <Items items={info.highlights} />

      <H>Eligibility Criteria</H>
      <Items items={info.eligibility} />

      <H>{info.patternTitle}</H>
      {info.patternIntro && <p className="mt-2">{info.patternIntro}</p>}
      {info.stages.map((st, i) => (
        <div key={st.title || i} className="mt-3">
          {st.title && <h4 className="font-semibold text-white">{st.title}</h4>}
          {st.points && <Items items={st.points} />}
          {st.table && (
            <div className="mt-2 overflow-x-auto rounded-xl border border-graphite-800">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-graphite-800/60 text-white">
                  <tr>
                    {st.table.head.map((h) => (
                      <th key={h} className="px-2 py-2 font-semibold sm:px-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {st.table.rows.map((r) => (
                    <tr key={r.join("|")} className={`border-t border-graphite-800 ${r[0] === "Total" ? "font-semibold text-white" : ""}`}>
                      {r.map((c, j) => (
                        <td key={j} className={`px-2 py-2 align-top sm:px-3 ${j === 0 ? "whitespace-nowrap" : ""}`}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {st.after && <Items items={st.after} />}
        </div>
      ))}

      <H>Key Syllabus Topics</H>
      <Items items={info.syllabus} />

      <H>What Our Course Covers</H>
      <Items items={info.course} />

      <p className="mt-5 text-xs text-graphite-400">
        {info.note ?? "Dates are tentative, as per the UKPSC calendar. Check the official advertisement on psc.uk.gov.in."}
      </p>
    </section>
  );
}
