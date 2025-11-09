import React from 'react'
import './Row.css'

const Row = ({ title, items }) => {
  return (
    <div className="row-section">
      <h2 className="row-title">{title}</h2>

      <div className="row">
        <video className="row-bg-video" autoPlay muted loop playsInline>
          <source src="/RowBgg.mp4" type="video/mp4" />
        </video>
        <div className="row-posters">
          {items.map((project, index) => (
            <div
              key={index}
              className="poster"
              onClick={() => window.open(project.link, '_blank')}
            >
              <img src={project.image} alt={project.name} />

              {/* Overlay with description only */}
              <div className="poster-overlay">
                <p>{project.desc}</p>
              </div>


              <h3 className="poster-name">{project.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Row
