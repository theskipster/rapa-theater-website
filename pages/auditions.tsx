import { useState } from 'react';
import Layout from '../components/Layout';
import Head from 'next/head';

interface Opening {
  id: string;
  type: 'cast' | 'director' | 'producer';
  title: string;
  show: string;
  description: string;
  dates?: string;
  deadline?: string;
  requirements: string[];
  additionalInfo?: string;
}

export default function Auditions() {
  const [activeTab, setActiveTab] = useState<'all' | 'cast' | 'director' | 'producer'>('all');
  const [selectedOpening, setSelectedOpening] = useState<Opening | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    roleApplied: '',
    experience: '',
    notes: '',
    timeSlot: ''
  });

  const openings: Opening[] = [
    // Cast openings
    {
      id: 'cast-1',
      type: 'cast',
      title: 'Lead Vocalist: Eliza Doolittle (Soprano)',
      show: 'My Fair Lady',
      description: 'We are seeking a versatile actress-singer with strong comedic timing and excellent vocal control. Must be able to transition cleanly from a thick Cockney accent to clear RP English.',
      dates: 'August 15 & 16, 2026 @ 6:30 PM - 9:30 PM',
      requirements: [
        'Prepare 32 bars of a classic musical theater piece (golden age style)',
        'Bring sheet music in your key (accompanist provided)',
        'Be prepared to read selected sides from the script'
      ],
      additionalInfo: 'Age range: 20-30. Vocal range: Soprano (B3 to G5).'
    },
    {
      id: 'cast-2',
      type: 'cast',
      title: 'Supporting Role: Colonel Pickering',
      show: 'My Fair Lady',
      description: 'A distinguished gentleman who serves as Higgins\' companion and protector of Eliza. Requires a strong character actor with warm stage presence and clean diction.',
      dates: 'August 15 & 16, 2026 @ 6:30 PM - 9:30 PM',
      requirements: [
        'Prepare a short comedic monologue (under 2 minutes)',
        'Prepare 16 bars of any classic showtune (baritone/bass)',
        'Cold readings from the script'
      ],
      additionalInfo: 'Age range: 45-70. Vocal range: Baritone (C3 to D4).'
    },
    // Director openings
    {
      id: 'dir-1',
      type: 'director',
      title: 'Artistic Director',
      show: 'Into the Woods',
      description: 'RAPA is seeking a visionary Director to helm our upcoming production of Sondheim\'s Into the Woods. The ideal candidate will have experience directing complex ensemble-based musical theater and a cohesive, imaginative concept for this classic piece.',
      deadline: 'July 25, 2026',
      requirements: [
        'Submit a directing CV/portfolio of past theatrical work',
        'Submit a one-page artistic concept statement detailing your visual and thematic direction for the show',
        'Two professional or community theater references'
      ],
      additionalInfo: 'Audition/interview panel to take place early August.'
    },
    // Producer openings
    {
      id: 'prod-1',
      type: 'producer',
      title: 'Technical Producer & Stage Manager',
      show: 'Hamlet (Winter Showcase)',
      description: 'We are seeking an organized, details-driven Technical Producer to coordinate set construction, lighting designs, sound cues, and run live backstage logistics. This individual will manage tech crews during production weeks.',
      deadline: 'August 1, 2026',
      requirements: [
        'Prior stage management or technical production experience',
        'Strong communication skills and ability to manage scheduling sheets',
        'Basic knowledge of theater lighting and sound boards'
      ],
      additionalInfo: 'Honorarium provided upon successful completion of production run.'
    }
  ];

  const filteredOpenings = openings.filter(
    opening => activeTab === 'all' || opening.type === activeTab
  );

  const handleApplyClick = (opening: Opening) => {
    setSelectedOpening(opening);
    setFormData(prev => ({
      ...prev,
      roleApplied: `${opening.show} - ${opening.title}`
    }));
    setIsModalOpen(true);
    setFormSubmitted(false);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API submission
    console.log('Submitted Application Data:', formData);
    setFormSubmitted(true);
  };

  return (
    <Layout title="Auditions & Openings - RAPA" showFooter={true}>
      <Head>
        <meta name="description" content="Join the spotlight with RAPA. Browse audition slots for cast, director slots, and production producer openings at the Russell Association for the Performing Arts." />
      </Head>

      <div className="auditions-page-wrapper">
        {/* Spotlight Marquee Hero */}
        <section className="auditions-hero">
          <div className="spotlight-overlay" />
          <div className="hero-content-centered">
            <span className="badge-gold">Opportunities</span>
            <h1 className="hero-page-title">Join The Spotlight</h1>
            <p className="hero-page-subtitle">
              We are seeking talented actors, visionary directors, and skilled production crew members to bring our next season to life.
            </p>
          </div>
        </section>

        {/* Filters and Opportunities Section */}
        <section className="openings-section">
          <div className="openings-container">
            
            {/* Filter Tabs */}
            <div className="filter-tabs-wrapper">
              <button 
                onClick={() => setActiveTab('all')} 
                className={`filter-tab ${activeTab === 'all' ? 'active' : ''}`}
              >
                All Openings
              </button>
              <button 
                onClick={() => setActiveTab('cast')} 
                className={`filter-tab ${activeTab === 'cast' ? 'active' : ''}`}
              >
                Cast / Actors
              </button>
              <button 
                onClick={() => setActiveTab('director')} 
                className={`filter-tab ${activeTab === 'director' ? 'active' : ''}`}
              >
                Directors
              </button>
              <button 
                onClick={() => setActiveTab('producer')} 
                className={`filter-tab ${activeTab === 'producer' ? 'active' : ''}`}
              >
                Producers & Crew
              </button>
            </div>

            {/* Listings Grid */}
            <div className="openings-list-grid">
              {filteredOpenings.length > 0 ? (
                filteredOpenings.map(opening => (
                  <div key={opening.id} className="opening-card-box">
                    <div className="card-top-header">
                      <span className={`opening-badge-type type-${opening.type}`}>{opening.type}</span>
                      <span className="opening-show-title">{opening.show}</span>
                    </div>
                    
                    <h3 className="opening-role-title">{opening.title}</h3>
                    <p className="opening-role-desc">{opening.description}</p>
                    
                    {opening.additionalInfo && (
                      <div className="opening-meta-detail">
                        <strong>Details:</strong> <span>{opening.additionalInfo}</span>
                      </div>
                    )}

                    <div className="opening-requirements-block">
                      <h4>Requirements:</h4>
                      <ul>
                        {opening.requirements.map((req, idx) => (
                          <li key={idx}>{req}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="card-bottom-action-panel">
                      {opening.dates && (
                        <div className="date-badge-info">
                          <span>📅 Audition Dates:</span>
                          <p>{opening.dates}</p>
                        </div>
                      )}
                      {opening.deadline && (
                        <div className="date-badge-info">
                          <span>⏳ Submission Deadline:</span>
                          <p>{opening.deadline}</p>
                        </div>
                      )}
                      
                      <button 
                        onClick={() => handleApplyClick(opening)}
                        className="apply-opening-btn-gold"
                      >
                        {opening.type === 'cast' ? 'Book Audition Slot' : 'Apply Now'}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-openings-notice">
                  <p>No active openings found in this category. Check back soon or contact the board to express your interest!</p>
                </div>
              )}
            </div>

          </div>
        </section>

        {/* Preparation Guidelines Section */}
        <section className="preparation-guidelines">
          <div className="prep-container">
            <h2 className="section-title-gold">Audition Preparation & Details</h2>
            <div className="guidelines-grid">
              <div className="guideline-card">
                <h3>🎭 For Actors & Vocalists</h3>
                <p>Please arrive 15 minutes before your scheduled audition time to check in and fill out your performer sheet. Dress in comfortable clothing that allows for movement. Bring a physical copy of your headshot and theater resume if available.</p>
              </div>
              <div className="guideline-card">
                <h3>🎬 For Creative Teams</h3>
                <p>Directors and music directors will submit portfolio pieces and artistic treatment pitches. Following submission, selected candidates will be invited to present their concept pitch to the RAPA Board of Directors during our interview round.</p>
              </div>
              <div className="guideline-card">
                <h3>🔧 For Stage Crews</h3>
                <p>Technical crew opportunities, stage management roles, and crew hands will interview directly with production managers. We provide on-the-job training for set building, lighting transitions, and sound board operations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Beautiful Application Modal overlay */}
        {isModalOpen && selectedOpening && (
          <div className="application-modal-overlay" onClick={() => setIsModalOpen(false)}>
            <div className="modal-card-body" onClick={e => e.stopPropagation()}>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
              
              {!formSubmitted ? (
                <form onSubmit={handleFormSubmit} className="modal-app-form">
                  <div className="modal-header-section">
                    <span className="badge-form-label">{selectedOpening.type} opening</span>
                    <h2>Application Form</h2>
                    <p className="opening-desc-text">Applying for: <strong>{selectedOpening.title}</strong> ({selectedOpening.show})</p>
                  </div>

                  <div className="form-group-row">
                    <div className="form-field">
                      <label htmlFor="fullName">Full Name</label>
                      <input 
                        type="text" 
                        id="fullName" 
                        name="fullName" 
                        value={formData.fullName} 
                        onChange={handleFormChange} 
                        placeholder="Sarah Connor"
                        required 
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="email">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleFormChange} 
                        placeholder="sarah@example.com"
                        required 
                      />
                    </div>
                  </div>

                  <div className="form-group-row">
                    <div className="form-field">
                      <label htmlFor="phone">Phone Number</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleFormChange} 
                        placeholder="(613) 555-0199"
                        required 
                      />
                    </div>

                    {selectedOpening.type === 'cast' ? (
                      <div className="form-field">
                        <label htmlFor="timeSlot">Preferred Audition Slot</label>
                        <select 
                          id="timeSlot" 
                          name="timeSlot" 
                          value={formData.timeSlot} 
                          onChange={handleFormChange} 
                          required
                        >
                          <option value="">Select a time slot...</option>
                          <option value="Aug 15 - 6:30 PM">Aug 15 @ 6:30 PM</option>
                          <option value="Aug 15 - 7:30 PM">Aug 15 @ 7:30 PM</option>
                          <option value="Aug 15 - 8:30 PM">Aug 15 @ 8:30 PM</option>
                          <option value="Aug 16 - 6:30 PM">Aug 16 @ 6:30 PM</option>
                          <option value="Aug 16 - 7:30 PM">Aug 16 @ 7:30 PM</option>
                          <option value="Aug 16 - 8:30 PM">Aug 16 @ 8:30 PM</option>
                        </select>
                      </div>
                    ) : (
                      <div className="form-field">
                        <label htmlFor="timeSlot">Preferred Interview Slot</label>
                        <select 
                          id="timeSlot" 
                          name="timeSlot" 
                          value={formData.timeSlot} 
                          onChange={handleFormChange} 
                          required
                        >
                          <option value="">Select interview availability...</option>
                          <option value="Weekday Evenings">Weekday Evenings (6 PM - 9 PM)</option>
                          <option value="Weekend Mornings">Weekend Mornings (9 AM - 12 PM)</option>
                          <option value="Weekend Afternoons">Weekend Afternoons (1 PM - 5 PM)</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="experience">Theatrical Experience / CV Summary</label>
                    <textarea 
                      id="experience" 
                      name="experience" 
                      value={formData.experience} 
                      onChange={handleFormChange} 
                      rows={3} 
                      placeholder="List past theatrical performances, technical credits, or training..."
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="notes">Additional Comments / Conflicts</label>
                    <textarea 
                      id="notes" 
                      name="notes" 
                      value={formData.notes} 
                      onChange={handleFormChange} 
                      rows={2} 
                      placeholder="Let us know about scheduling conflicts, vocal range, or technical preferences..."
                    />
                  </div>

                  <button type="submit" className="submit-ticket-form-btn">
                    Submit Application
                  </button>
                </form>
              ) : (
                <div className="modal-success-screen">
                  <div className="theatrical-ticket-confirmation">
                    <div className="ticket-header">
                      <h3>RAPA STAGE TICKET</h3>
                      <span className="ticket-stub-no">N°. 178252989</span>
                    </div>
                    <div className="ticket-body">
                      <span className="success-badge-confirm">CONFIRMED</span>
                      <h4>Application Submitted Successfully!</h4>
                      <p className="submission-show">{selectedOpening.show}</p>
                      <p className="submission-role">{selectedOpening.title}</p>
                      <div className="ticket-meta-details">
                        <div>
                          <span>APPLICANT:</span>
                          <strong>{formData.fullName}</strong>
                        </div>
                        <div>
                          <span>SLOT RESERVED:</span>
                          <strong>{formData.timeSlot || 'Pending Review'}</strong>
                        </div>
                      </div>
                    </div>
                    <div className="ticket-footer">
                      <p>Check your email ({formData.email}) for details. Break a leg!</p>
                    </div>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="close-success-btn">
                    Return to Openings
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </Layout>
  );
}
