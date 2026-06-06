// components/CostCalculator.tsx
import React, { useState } from 'react';
import { api } from '../api';
import { LayoutGrid, Home, Utensils, DoorOpen, ClipboardList, CheckCircle, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';

export const CostCalculator: React.FC = () => {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState<'Full Home' | 'Kitchen' | 'Wardrobe' | 'False Ceiling'>('Full Home');
  
  // Configurations depending on type
  const [sizeOption, setSizeOption] = useState<string>('2 BHK');
  const [customSqFt, setCustomSqFt] = useState<number>(1000);
  
  // Material Tier
  const [materialTier, setMaterialTier] = useState<'Standard' | 'Premium' | 'Luxury'>('Premium');
  
  // Form submission details
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  
  // States for calculation & loading
  const [loading, setLoading] = useState(false);
  const [calculatedEstimate, setCalculatedEstimate] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Cost Rates (per sq ft or flat per option)
  const calculateCost = () => {
    let area = 0;
    let rate = 0;
    let flatCost = 0;

    if (projectType === 'Full Home') {
      if (sizeOption === '1 BHK') area = 650;
      else if (sizeOption === '2 BHK') area = 950;
      else if (sizeOption === '3 BHK') area = 1300;
      else if (sizeOption === '4 BHK / Villa') area = 2200;
      else area = customSqFt;

      if (materialTier === 'Standard') rate = 450;
      else if (materialTier === 'Premium') rate = 850;
      else rate = 1400; // Luxury
    } 
    else if (projectType === 'Kitchen') {
      if (sizeOption === 'Straight (60 Sq Ft)') area = 60;
      else if (sizeOption === 'L-Shape (90 Sq Ft)') area = 90;
      else if (sizeOption === 'U-Shape (130 Sq Ft)') area = 130;
      else area = 100; // Parallel

      if (materialTier === 'Standard') rate = 1600;
      else if (materialTier === 'Premium') rate = 2600;
      else rate = 4200;
    } 
    else if (projectType === 'Wardrobe') {
      if (sizeOption === '2-Door Wardrobe') flatCost = 28000;
      else if (sizeOption === '3-Door Wardrobe') flatCost = 45000;
      else if (sizeOption === 'Sliding Wardrobe') flatCost = 65000;
      else flatCost = 110000; // Walk-in

      const multipliers = { Standard: 0.85, Premium: 1.0, Luxury: 1.5 };
      flatCost = flatCost * multipliers[materialTier];
    } 
    else if (projectType === 'False Ceiling') {
      if (sizeOption === 'Standard Room') area = 150;
      else if (sizeOption === 'Master Bedroom') area = 240;
      else if (sizeOption === 'Living Room') area = 350;
      else area = customSqFt;

      if (materialTier === 'Standard') rate = 95;
      else if (materialTier === 'Premium') rate = 145;
      else rate = 230;
    }

    const baseCost = flatCost > 0 ? flatCost : area * rate;
    const designFee = Math.round(baseCost * 0.08); // 8% design fee
    const installationFee = Math.round(baseCost * 0.12); // 12% installation
    const total = baseCost + designFee + installationFee;

    return {
      area: area || null,
      baseCost,
      designFee,
      installationFee,
      total,
      breakdown: {
        materials: Math.round(baseCost * 0.8),
        hardware: Math.round(baseCost * 0.2)
      }
    };
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      setErrorMsg('Please enter your name and phone number.');
      return;
    }
    setErrorMsg('');
    setLoading(true);

    const results = calculateCost();

    try {
      // Create CRM lead
      await api.createLead({
        name,
        email,
        phone,
        projectType: `${projectType} (${sizeOption})`,
        estimatedCost: results.total,
        notes: `Estimated material quality: ${materialTier}. Area/Type: ${sizeOption || customSqFt + ' Sq Ft'}. Base Cost breakdown calculated: Materials/Hardware: ₹${results.baseCost}.`
      });

      setCalculatedEstimate(results);
      setStep(5);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit calculation request.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setCalculatedEstimate(null);
    setName('');
    setPhone('');
    setEmail('');
  };

  return (
    <div className="calculator-wizard">
      {/* Wizard Steps indicator */}
      {step <= 4 && (
        <div className="calculator-steps">
          <div className={`calculator-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>1</div>
          <div className={`calculator-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>2</div>
          <div className={`calculator-step ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>3</div>
          <div className={`calculator-step ${step >= 4 ? 'active' : ''}`}>4</div>
        </div>
      )}

      {/* Step 1: Project Type */}
      {step === 1 && (
        <div>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', textAlign: 'center' }}>What space needs designing?</h3>
          <p style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Select the primary space to begin calculating Ujjwal Interior design estimate.</p>
          
          <div className="option-grid">
            <div 
              className={`option-card ${projectType === 'Full Home' ? 'active' : ''}`}
              onClick={() => { setProjectType('Full Home'); setSizeOption('2 BHK'); }}
            >
              <div className="card-icon"><Home size={32} /></div>
              <h4>Full Home</h4>
              <p style={{ fontSize: '0.85rem' }}>Complete residential design</p>
            </div>
            
            <div 
              className={`option-card ${projectType === 'Kitchen' ? 'active' : ''}`}
              onClick={() => { setProjectType('Kitchen'); setSizeOption('L-Shape (90 Sq Ft)'); }}
            >
              <div className="card-icon"><Utensils size={32} /></div>
              <h4>Modular Kitchen</h4>
              <p style={{ fontSize: '0.85rem' }}>Smart modern kitchens</p>
            </div>

            <div 
              className={`option-card ${projectType === 'Wardrobe' ? 'active' : ''}`}
              onClick={() => { setProjectType('Wardrobe'); setSizeOption('3-Door Wardrobe'); }}
            >
              <div className="card-icon"><DoorOpen size={32} /></div>
              <h4>Wardrobe / Storage</h4>
              <p style={{ fontSize: '0.85rem' }}>Custom layouts & cabinets</p>
            </div>
            
            <div 
              className={`option-card ${projectType === 'False Ceiling' ? 'active' : ''}`}
              onClick={() => { setProjectType('False Ceiling'); setSizeOption('Standard Room'); }}
            >
              <div className="card-icon"><LayoutGrid size={32} /></div>
              <h4>False Ceiling</h4>
              <p style={{ fontSize: '0.85rem' }}>Gypsum & wooden panels</p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <button className="btn btn-gold" onClick={handleNext}>
              Next Step <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Size & Layout Configuration */}
      {step === 2 && (
        <div>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', textAlign: 'center' }}>Specify Size & Configuration</h3>
          <p style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Help us understand the layout dimensions of your {projectType}.</p>

          {projectType === 'Full Home' && (
            <div className="option-grid">
              {['1 BHK', '2 BHK', '3 BHK', '4 BHK / Villa', 'Custom'].map((opt) => (
                <div 
                  key={opt}
                  className={`option-card ${sizeOption === opt ? 'active' : ''}`}
                  onClick={() => setSizeOption(opt)}
                >
                  <h4>{opt}</h4>
                  <p style={{ fontSize: '0.85rem' }}>
                    {opt === '1 BHK' && 'Approx. 650 Sq Ft'}
                    {opt === '2 BHK' && 'Approx. 950 Sq Ft'}
                    {opt === '3 BHK' && 'Approx. 1300 Sq Ft'}
                    {opt === '4 BHK / Villa' && 'Approx. 2200 Sq Ft'}
                    {opt === 'Custom' && 'Enter custom size'}
                  </p>
                </div>
              ))}
            </div>
          )}

          {projectType === 'Kitchen' && (
            <div className="option-grid">
              {['Straight (60 Sq Ft)', 'L-Shape (90 Sq Ft)', 'U-Shape (130 Sq Ft)', 'Parallel (100 Sq Ft)'].map((opt) => (
                <div 
                  key={opt}
                  className={`option-card ${sizeOption === opt ? 'active' : ''}`}
                  onClick={() => setSizeOption(opt)}
                >
                  <h4>{opt.split(' (')[0]}</h4>
                  <p style={{ fontSize: '0.85rem' }}>{opt.includes('(') ? opt.substring(opt.indexOf('(')) : ''}</p>
                </div>
              ))}
            </div>
          )}

          {projectType === 'Wardrobe' && (
            <div className="option-grid">
              {['2-Door Wardrobe', '3-Door Wardrobe', 'Sliding Wardrobe', 'Walk-in Closet'].map((opt) => (
                <div 
                  key={opt}
                  className={`option-card ${sizeOption === opt ? 'active' : ''}`}
                  onClick={() => setSizeOption(opt)}
                >
                  <h4>{opt}</h4>
                  <p style={{ fontSize: '0.85rem' }}>
                    {opt === '2-Door Wardrobe' && 'Standard hinged storage'}
                    {opt === '3-Door Wardrobe' && 'Family storage layout'}
                    {opt === 'Sliding Wardrobe' && 'Modern glass/acrylic panels'}
                    {opt === 'Walk-in Closet' && 'Elite customized room storage'}
                  </p>
                </div>
              ))}
            </div>
          )}

          {projectType === 'False Ceiling' && (
            <div className="option-grid">
              {['Standard Room', 'Master Bedroom', 'Living Room', 'Custom'].map((opt) => (
                <div 
                  key={opt}
                  className={`option-card ${sizeOption === opt ? 'active' : ''}`}
                  onClick={() => setSizeOption(opt)}
                >
                  <h4>{opt}</h4>
                  <p style={{ fontSize: '0.85rem' }}>
                    {opt === 'Standard Room' && 'Approx. 150 Sq Ft'}
                    {opt === 'Master Bedroom' && 'Approx. 240 Sq Ft'}
                    {opt === 'Living Room' && 'Approx. 350 Sq Ft'}
                    {opt === 'Custom' && 'Enter custom size'}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Render Custom Sq Ft input if selected */}
          {sizeOption === 'Custom' && (
            <div className="form-group" style={{ maxWidth: '400px', margin: '2rem auto' }}>
              <label className="form-label">Total Floor Area (in Sq Ft)</label>
              <input 
                type="number" 
                className="form-control"
                value={customSqFt}
                onChange={(e) => setCustomSqFt(Number(e.target.value))}
                min="50"
                max="10000"
              />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
            <button className="btn btn-secondary" onClick={handlePrev}>
              <ChevronLeft size={16} /> Back
            </button>
            <button className="btn btn-gold" onClick={handleNext}>
              Next Step <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Material Quality Tier */}
      {step === 3 && (
        <div>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', textAlign: 'center' }}>Choose Design & Material Quality</h3>
          <p style={{ textAlign: 'center', marginBottom: '2.5rem' }}>We offer premium craftsmanship across customizable styling packages.</p>

          <div className="option-grid">
            <div 
              className={`option-card ${materialTier === 'Standard' ? 'active' : ''}`}
              onClick={() => setMaterialTier('Standard')}
            >
              <h4 style={{ color: 'var(--text)' }}>Standard</h4>
              <div className="gold-accent-line" style={{ margin: '0.75rem auto', width: '30px' }}></div>
              <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Elegant solutions using branded commercial MR Plywood, standard hardware, laminate textures.</p>
              <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>Affordable Luxury</span>
            </div>

            <div 
              className={`option-card ${materialTier === 'Premium' ? 'active' : ''}`}
              onClick={() => setMaterialTier('Premium')}
            >
              <h4 style={{ color: 'var(--text)' }}>Premium</h4>
              <div className="gold-accent-line" style={{ margin: '0.75rem auto', width: '30px' }}></div>
              <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>High-grade BWR Marine Plywood, anti-scratch acrylic shutters, soft-closing fittings, and profiles.</p>
              <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>Most Popular</span>
            </div>

            <div 
              className={`option-card ${materialTier === 'Luxury' ? 'active' : ''}`}
              onClick={() => setMaterialTier('Luxury')}
            >
              <h4 style={{ color: 'var(--text)' }}>Luxury Elite</h4>
              <div className="gold-accent-line" style={{ margin: '0.75rem auto', width: '30px' }}></div>
              <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Termite-proof HDMR board, PU polished real wood, high-end quartz countertops, built-in sensor strip lighting.</p>
              <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>World Class Quality</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
            <button className="btn btn-secondary" onClick={handlePrev}>
              <ChevronLeft size={16} /> Back
            </button>
            <button className="btn btn-gold" onClick={handleNext}>
              Next Step <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Contact Details Submission */}
      {step === 4 && (
        <div>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', textAlign: 'center' }}>Secure Your Detailed Quote</h3>
          <p style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Enter your contact details to calculate the pricing breakdown and generate Ujjwal Interior estimate.</p>

          <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: '0 auto' }}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input 
                type="text" 
                required
                className="form-control"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input 
                type="tel" 
                required
                className="form-control"
                placeholder="Enter 10 digit number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address (Optional)</label>
              <input 
                type="email" 
                className="form-control"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {errorMsg && <p style={{ color: 'var(--danger)', fontSize: '0.9rem', marginBottom: '1rem' }}>{errorMsg}</p>}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={handlePrev}>
                <ChevronLeft size={16} /> Back
              </button>
              <button type="submit" className="btn btn-gold" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Calculating...
                  </>
                ) : (
                  <>
                    Calculate Estimate <ClipboardList size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Step 5: Final Estimate Output */}
      {step === 5 && calculatedEstimate && (
        <div style={{ animation: 'scaleIn 0.5s ease forwards' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ color: 'var(--success)', display: 'inline-flex', marginBottom: '1rem' }}>
              <CheckCircle size={56} />
            </div>
            <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Estimate Generated!</h3>
            <p>A detailed quotation sheet has been logged in our system. Ujjwal Interior is preparing your consult.</p>
          </div>

          <div 
            style={{
              background: 'rgba(201,166,107,0.06)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '2.5rem',
              maxWidth: '650px',
              margin: '0 auto 2.5rem auto'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
              <div>
                <span className="gold-accent-text">{projectType} Estimate</span>
                <h4 style={{ fontSize: '1.2rem', marginTop: '0.25rem' }}>Tier: {materialTier} Layout</h4>
              </div>
              {calculatedEstimate.area && (
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Estimated Area</span>
                  <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>{calculatedEstimate.area} Sq Ft</p>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <p>Material & Production Costs</p>
                <p style={{ fontWeight: 500, color: 'var(--text)' }}>₹{calculatedEstimate.baseCost.toLocaleString('en-IN')}</p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <p>Ujjwal Expert Design Fee (8%)</p>
                <p style={{ fontWeight: 500, color: 'var(--text)' }}>₹{calculatedEstimate.designFee.toLocaleString('en-IN')}</p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <p>Delivery & Turnkey Site Installation (12%)</p>
                <p style={{ fontWeight: 500, color: 'var(--text)' }}>₹{calculatedEstimate.installationFee.toLocaleString('en-IN')}</p>
              </div>
              <div 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  borderTop: '2px solid var(--border)', 
                  paddingTop: '1.2rem',
                  marginTop: '0.5rem'
                }}
              >
                <h4 style={{ fontSize: '1.4rem' }}>Total Project Budget</h4>
                <h4 style={{ fontSize: '1.6rem', color: 'var(--secondary)' }}>
                  ₹{calculatedEstimate.total.toLocaleString('en-IN')}*
                </h4>
              </div>
            </div>

            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: '1.4' }}>
              *This calculation is an approximate ballpark estimate based on standard market material rates in Dhanbad, Jharkhand. Actual quotation will depend on exact site dimensions and specialized bespoke adjustments.
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button className="btn btn-gold" onClick={handleReset}>
              Calculate Another Space
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default CostCalculator;
