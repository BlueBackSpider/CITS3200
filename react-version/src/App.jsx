import { useState } from 'react';
import researchers from './data/researchers.json';
import expertiseMapping from './data/researcher-to-expertise.json';
import ResearchNetwork from './components/ResearchNetwork';
import './App.css';

function formatExpertise(value) {
  return value
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function App() {
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(10);
  const [selectedExpertise, setSelectedExpertise] = useState([]);
  const [selectedResearcher, setSelectedResearcher] = useState(null);

  // Combine each researcher with their expertise
  const allResearchers = researchers.map((researcher) => {
    const expertiseInfo = expertiseMapping.find(
      (item) => item.pureID === researcher.pureId
    );

    return {
      ...researcher,
      expertise: expertiseInfo?.expertise || researcher.keywords || []
    };
  });

  // List all expertise areas
  const expertiseOptions = [
  ...new Set(
    allResearchers
      .flatMap((researcher) => researcher.expertise || [])
      .map((item) => item.toLowerCase().trim())
    )
  ]
  .map(formatExpertise)
  .sort((a, b) => a.localeCompare(b));

  // Filter researchers based on the search box
  const filteredResearchers = allResearchers.filter((researcher) => {
    const searchTerm = search.toLowerCase().trim();

    const nameMatches =
      researcher.name?.toLowerCase().includes(searchTerm);

    const expertiseMatches =
      researcher.expertise?.some((item) =>
        item.toLowerCase().includes(searchTerm)
      );

    const keywordMatches =
      researcher.keywords?.some((keyword) =>
        keyword.toLowerCase().includes(searchTerm)
      );

    const matchesSearch =
      !searchTerm ||
      nameMatches ||
      expertiseMatches ||
      keywordMatches;

    const matchesFilters =
      selectedExpertise.length === 0 ||
      selectedExpertise.every((selected) =>
        researcher.expertise?.some(
          (item) =>
            item.toLowerCase().trim() ===
            selected.toLowerCase().trim()
        )
      );

    return matchesSearch && matchesFilters;
  });

  function toggleExpertise(expertise) {
    setSelectedExpertise((current) => {
      if (current.includes(expertise)) {
        return current.filter((item) => item !== expertise);
      }

      return [...current, expertise];
  });

    setVisibleCount(10);
  }

  return (
  <main className="app">

    <header className="site-header">

      <div className="header-inner">

        <div className="logos">
          <img
            src="/images/uwa-logo.svg"
            alt="The University of Western Australia"
          />

          <div className="logo-divider"></div>

          <img
            src="/images/oceans-institute.svg"
            alt="Oceans Institute"
          />
        </div>

        <nav className="navigation">
          <a href="#">About the OI</a>
          <a href="#">Research Priorities</a>
          <a href="#">Partnerships</a>
          <a href="#">Expeditions</a>
          <a href="#">Resources</a>
        </nav>

      </div>

    </header>

    <section
      className="hero"
      style={{
        backgroundImage: `url(${import.meta.env.BASE_URL}images/hero.jpg)`
      }}
    >

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-label">
          OCEANS INSTITUTE
        </p>

        <h1>
          Find an Oceans
          <br />
          Researcher
        </h1>

      </div>

    </section>

    <section className="research-search">

      <div className="search-content">

        <div className="search-heading">
          <p className="section-label">OCEANS INSTITUTE</p>

          <h2>Find a Researcher</h2>

          <p className="search-description">
            Search our researchers by name, expertise or research topic.
          </p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search researchers..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <span className="search-icon">⌕</span>
        </div>

        <div className="results-layout">

          <aside className="filter-sidebar">

            <div className="filter-header">
              <h3>Filter by expertise</h3>

              {selectedExpertise.length > 0 && (
                <button
                  className="clear-filters"
                  type="button"
                  onClick={() => {
                    setSelectedExpertise([]);
                    setVisibleCount(10);
                  }}
                >
                  CLEAR FILTERS
                </button>
              )}
            </div>

            <div className="filter-options">

              {expertiseOptions.map((expertise) => (
                <label className="filter-option" key={expertise}>

                  <input
                    type="checkbox"
                    checked={selectedExpertise.includes(expertise)}
                    onChange={() => toggleExpertise(expertise)}
                  />

                  <span>{expertise}</span>

                </label>
              ))}

            </div>

          </aside>


          <div className="results-column">

            <div className="results-heading">
              <h3>Researchers</h3>

              <p>
                {filteredResearchers.length} researcher
                {filteredResearchers.length !== 1 ? 's' : ''} found
              </p>
            </div>


            <div className="researcher-list">

                {filteredResearchers.length > 0 ? (

                  filteredResearchers
                    .slice(0, visibleCount)
                    .map((researcher) => (

                      <article
                        className="researcher-row"
                        key={researcher.pureId}
                      >

                        <div className="researcher-details">

                          <h3>{researcher.name}</h3>

                          {researcher.expertise?.length > 0 && (
                            <div className="expertise-list">

                              {researcher.expertise.map((item) => (
                                <span key={item}>
                                  {item}
                                </span>
                              ))}

                            </div>
                          )}

                        </div>

                        <button
                          className="profile-link"
                          type="button"
                          onClick={() => setSelectedResearcher(researcher)}
                        >
                          VIEW DETAILS →
                        </button>
                      </article>
                    ))
                    
                ) : (

                  <div className="no-results">
                    <h3>No researchers found</h3>
                    <p>Try another name, expertise area or research topic.</p>
                  </div>
              )}
            </div>


            {visibleCount < filteredResearchers.length && (
              <div className="load-more-container">

                <button
                  className="load-more-button"
                  onClick={() =>
                    setVisibleCount((count) => count + 10)
                  }
                >
                  LOAD MORE
                </button>

              </div>
            )}

          </div>

        </div>

      </div>

    </section>

    <section className="network-section">

      <div className="network-heading">
        <p className="section-label">
          EXPLORE THE NETWORK
        </p>

        <h2>
          Researcher Expertise Network
        </h2>

        <p>
          Explore connections between Oceans Institute
          researchers and areas of expertise.
        </p>
      </div>

      <ResearchNetwork
        researchers={filteredResearchers}
        onResearcherClick={(researcher) =>
          setSelectedResearcher(researcher)
        }
      />

    </section>

    {selectedResearcher && (
      <div
        className="modal-backdrop"
        onClick={() => setSelectedResearcher(null)}
      >
        <div
          className="researcher-modal"
          onClick={(event) => event.stopPropagation()}
        >

          <button
            className="modal-close"
            type="button"
            onClick={() => setSelectedResearcher(null)}
            aria-label="Close researcher details"
          >
            ×
          </button>

          <div className="modal-header">

            {selectedResearcher.photoUrl && (
              <img
                className="researcher-photo"
                src={selectedResearcher.photoUrl}
                alt=""
              />
            )}

            <div>
              <p className="modal-label">OCEANS INSTITUTE RESEARCHER</p>

              <h2>{selectedResearcher.name}</h2>

              {selectedResearcher.titles?.length > 0 && (
                <p className="researcher-title">
                  {selectedResearcher.titles.join(', ')}
                </p>
              )}

              {selectedResearcher.expertise?.length > 0 && (
                <div className="modal-expertise">
                  {selectedResearcher.expertise.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              )}
            </div>

          </div>


          <div className="modal-body">

            {selectedResearcher.sections?.Research && (
              <section className="profile-section">
                <h3>Research</h3>

                <div
                  dangerouslySetInnerHTML={{
                    __html: selectedResearcher.sections.Research
                  }}
                />
              </section>
            )}


            {selectedResearcher.keywords?.length > 0 && (
              <section className="profile-section">
                <h3>Research Keywords</h3>

                <div className="keyword-list">
                  {selectedResearcher.keywords.map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>
              </section>
            )}


            {selectedResearcher.units?.length > 0 && (
              <section className="profile-section">
                <h3>Schools & Institutes</h3>

                <ul>
                  {selectedResearcher.units.map((unit) => (
                    <li key={unit}>{unit}</li>
                  ))}
                </ul>
              </section>
            )}


            {selectedResearcher.emails?.length > 0 && (
              <section className="profile-section">
                <h3>Contact</h3>

                {selectedResearcher.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                  >
                    {email}
                  </a>
                ))}
              </section>
            )}


            {selectedResearcher.portalUrl && (
              <a
                className="uwa-profile-button"
                href={selectedResearcher.portalUrl}
                target="_blank"
                rel="noreferrer"
              >
                VIEW FULL UWA RESEARCH PROFILE →
              </a>
            )}

          </div>

        </div>
      </div>
    )}

  </main>
);
}

export default App;