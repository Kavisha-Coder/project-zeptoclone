const locations = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune',
  'Chennai', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Lucknow',
  'Chandigarh', 'Bhopal', 'Indore', 'Nagpur', 'Patna',
  'Goa', 'Kochi', 'Varanasi', 'Surat', 'Coimbatore'
]

function LocationModal({ isOpen, onClose, onSelect }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay show" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>Select Location</h2>
        {locations.map(loc => (
          <div key={loc} className="location-option" onClick={() => onSelect(loc)}>
            {loc}
          </div>
        ))}
      </div>
    </div>
  )
}

export default LocationModal
