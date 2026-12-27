import { Publication } from "@/types/publication";

const SinglePublication = ({ publications, years, selectedYear, setSelectedYear, activeId, setActiveId }: { publications: Publication[], years: (number | string)[], selectedYear: number | string, setSelectedYear: Function, activeId: number | null, setActiveId: Function }) => {
  return (
    <div className="w-full publication-container">
      <div className="rounded-sm shadow-two dark:bg-transparent">
        <div className="mb-8">
          <div className="year-selector">
            {years.map(year => (
              <button key={year} aria-pressed={selectedYear === year} onClick={() => setSelectedYear(year)} className={`year-btn ${selectedYear === year ? 'active' : ''}`}>{year}</button>
            ))}
          </div>
          <div className="publications-section">
            {publications.filter(t => t.year === selectedYear).sort((a, b) => b.id - a.id).map((t) => (
              <div key={t.id} className={`accordion-item ${activeId === t.id ? 'expanded' : 'collapsed'}`}>
                <button
                  className="accordion-title"
                  aria-expanded={activeId === t.id}
                  aria-controls={`publication-panel-${t.id}`}
                  onClick={() => setActiveId(activeId === t.id ? null : t.id)}
                >
                  <div className="title-and-badge">
                    <span className="title-text">{t.name}</span>
                    <span className="badge">{t.venue}</span>
                    {t.award ? <span className="badge-award">{t.award}</span> : <></>}
                  </div>
                  <span aria-hidden="true" className={`arrow ${activeId === t.id ? 'rotate-180' : ''}`}>▼</span>
                </button>
                <div id={`publication-panel-${t.id}`} className="accordion-content" hidden={activeId !== t.id}>
                  <p>
                    {t.publink && (
                      <a className="publink" href={t.publink} target="_blank" rel="noopener noreferrer">
                        {t.content}
                      </a>
                    )}
                    {!t.publink && t.content && (
                      <span className="text-body-color">{t.content}</span>
                    )}
                    {t.flyer && t.publink && (
                      <>
                        {" | "}
                        <a className="publink" href={t.flyer} target="_blank" rel="noopener noreferrer">
                          View Flyer
                        </a>
                      </>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinglePublication;